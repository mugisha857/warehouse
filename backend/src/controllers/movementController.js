const db = require('../config/db');

exports.list = async (_req, res, next) => {
  try {
    const [rows] = await db.query(`
      SELECT m.*, s.product_name, s.SKU,
        ws.name AS source_name, wd.name AS destination_name
      FROM stock_movements m
      JOIN stocks s ON s.id=m.stock_id
      LEFT JOIN warehouses ws ON ws.id=m.source_warehouse_id
      LEFT JOIN warehouses wd ON wd.id=m.destination_warehouse_id
      ORDER BY m.timestamp DESC LIMIT 200
    `);
    res.json(rows);
  } catch (e) { next(e); }
};

// Transfer: moves quantity from a source stock row to destination warehouse
// If a stock with same SKU exists at destination, increment; else create new row.
exports.transfer = async (req, res, next) => {
  const conn = await db.getConnection();
  try {
    const { stock_id, destination_warehouse_id, quantity } = req.body;
    const qty = parseInt(quantity, 10);
    if (!stock_id || !destination_warehouse_id || !qty || qty <= 0)
      return res.status(400).json({ error: 'stock_id, destination_warehouse_id and positive quantity required' });

    await conn.beginTransaction();

    const [[src]] = await conn.query('SELECT * FROM stocks WHERE id=? FOR UPDATE', [stock_id]);
    if (!src) throw new Error('Source stock not found');
    if (src.warehouse_id === Number(destination_warehouse_id))
      throw new Error('Source and destination warehouses must differ');
    if (src.quantity < qty) throw new Error('Insufficient quantity at source');

    await conn.query('UPDATE stocks SET quantity = quantity - ? WHERE id=?', [qty, stock_id]);

    const [[dest]] = await conn.query(
      'SELECT * FROM stocks WHERE SKU=? AND warehouse_id=? FOR UPDATE',
      [src.SKU, destination_warehouse_id]
    );

    let destStockId;
    if (dest) {
      await conn.query('UPDATE stocks SET quantity = quantity + ? WHERE id=?', [qty, dest.id]);
      destStockId = dest.id;
    } else {
      const [r] = await conn.query(
        `INSERT INTO stocks (warehouse_id, product_name, SKU, quantity, minimum_threshold, bin_location)
         VALUES (?,?,?,?,?,?)`,
        [destination_warehouse_id, src.product_name, src.SKU, qty, src.minimum_threshold, src.bin_location]
      );
      destStockId = r.insertId;
    }

    await conn.query(
      `INSERT INTO stock_movements (stock_id, source_warehouse_id, destination_warehouse_id, quantity, movement_type)
       VALUES (?,?,?,?, 'TRANSFER')`,
      [stock_id, src.warehouse_id, destination_warehouse_id, qty]
    );

    await conn.commit();
    res.json({ success: true, destination_stock_id: destStockId });
  } catch (e) {
    await conn.rollback();
    next(e);
  } finally { conn.release(); }
};
