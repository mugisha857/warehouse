const r = require('express').Router();
const c = require('../controllers/movementController');
r.get('/', c.list);
r.post('/transfer', c.transfer);
module.exports = r;
