const db = require('../config/db');

exports.all = async (_req, res, next) => {
  try {
    const [rows] = await db.query(`
      SELECT s.*, w.name AS warehouse_name, w.capacity AS warehouse_capacity
      FROM stocks s JOIN warehouses w ON w.id = s.warehouse_id
      ORDER BY s.id DESC
    `);
    res.json(rows);
  } catch (e) { next(e); }
};

exports.byWarehouse = async (req, res, next) => {
  try {
    const [rows] = await db.query(
      `SELECT s.*, w.name AS warehouse_name FROM stocks s
       JOIN warehouses w ON w.id=s.warehouse_id
       WHERE warehouse_id=? ORDER BY product_name`,
      [req.params.id]);
    res.json(rows);
  } catch (e) { next(e); }
};

exports.lowStock = async (_req, res, next) => {
  try {
    const [rows] = await db.query(`
      SELECT s.*, w.name AS warehouse_name FROM stocks s
      JOIN warehouses w ON w.id=s.warehouse_id
      WHERE s.quantity <= s.minimum_threshold
      ORDER BY (s.quantity - s.minimum_threshold) ASC
    `);
    res.json(rows);
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const { warehouse_id, product_name, SKU, quantity, minimum_threshold, bin_location } = req.body;
    if (!warehouse_id || !product_name || !SKU)
      return res.status(400).json({ error: 'warehouse_id, product_name, SKU required' });
    const [r] = await db.query(
      `INSERT INTO stocks (warehouse_id, product_name, SKU, quantity, minimum_threshold, bin_location)
       VALUES (?,?,?,?,?,?)`,
      [warehouse_id, product_name, SKU, quantity||0, minimum_threshold||0, bin_location||null]
    );
    if (quantity > 0) {
      await db.query(
        `INSERT INTO stock_movements (stock_id, destination_warehouse_id, quantity, movement_type)
         VALUES (?,?,?, 'IN')`,
        [r.insertId, warehouse_id, quantity]
      );
    }
    res.status(201).json({ id: r.insertId });
  } catch (e) { next(e); }
};

exports.update = async (req, res, next) => {
  try {
    const { product_name, SKU, quantity, minimum_threshold, bin_location } = req.body;
    await db.query(
      `UPDATE stocks SET product_name=?, SKU=?, quantity=?, minimum_threshold=?, bin_location=? WHERE id=?`,
      [product_name, SKU, quantity, minimum_threshold, bin_location, req.params.id]
    );
    res.json({ updated: true });
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    await db.query('DELETE FROM stocks WHERE id=?', [req.params.id]);
    res.json({ deleted: true });
  } catch (e) { next(e); }
};
