const db = require('../config/db');

exports.kpi = async (_req, res, next) => {
  try {
    const [[totals]] = await db.query(
      'SELECT COALESCE(SUM(quantity),0) AS total_items, COUNT(*) AS total_skus FROM stocks'
    );
    const [[low]] = await db.query(
      'SELECT COUNT(*) AS low_stock FROM stocks WHERE quantity <= minimum_threshold'
    );
    const [[wh]] = await db.query('SELECT COUNT(*) AS active_warehouses FROM warehouses');
    res.json({
      total_items: totals.total_items,
      total_skus: totals.total_skus,
      low_stock: low.low_stock,
      active_warehouses: wh.active_warehouses,
    });
  } catch (e) { next(e); }
};
