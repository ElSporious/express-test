const express = require('express')
const router = express.Router();

let productos= [
    {id:1,nombre:"papas", precio:1200},
    {id:2,nombre:"lechuga", precio:800},
    {id:3,nombre:"tomate", precio:500},
    {id:4,nombre:"zapallo", precio:600}
]

// Definir las rutas del servicio producto
router.get('/productos', (req,res)=>{
    res.json(productos);
})
router.post('/productos',(req,res)=>{
    const nuevo = req.body;
    productos.push(nuevo);
    res.status(200).json({mensaje:'Producto registrado'});
})
module.exports = router;