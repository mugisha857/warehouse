const db = require('../config/db');

exports.list = async (_req, res, next) => {
  try {
    const [rows] = await db.query(`
      SELECT w.*,
        COALESCE(SUM(s.quantity),0) AS used_capacity,
        COUNT(s.id) AS sku_count
      FROM warehouses w
      LEFT JOIN stocks s ON s.warehouse_id = w.id
      GROUP BY w.id
      ORDER BY w.id
    `);
    res.json(rows);
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const { name, location, capacity } = req.body;
    if (!name || !location) return res.status(400).json({ error: 'name and location required' });
    const [r] = await db.query(
      'INSERT INTO warehouses (name, location, capacity) VALUES (?,?,?)',
      [name, location, capacity || 0]
    );
    res.status(201).json({ id: r.insertId, name, location, capacity });
  } catch (e) { next(e); }
};

exports.update = async (req, res, next) => {
  try {
    const { name, location, capacity } = req.body;
    await db.query('UPDATE warehouses SET name=?, location=?, capacity=? WHERE id=?',
      [name, location, capacity, req.params.id]);
    res.json({ updated: true });
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    await db.query('DELETE FROM warehouses WHERE id=?', [req.params.id]);
    res.json({ deleted: true });
  } catch (e) { next(e); }
};
