const r = require('express').Router();
const c = require('../controllers/stockController');
r.get('/', c.all);
r.get('/low', c.lowStock);
r.get('/warehouse/:id', c.byWarehouse);
r.post('/', c.create);
r.put('/:id', c.update);
r.delete('/:id', c.remove);
module.exports = r;
