const r = require('express').Router();
const c = require('../controllers/dashboardController');
r.get('/kpi', c.kpi);
module.exports = r;
