const express = require('express');
const route = express.Router();
const db = require('../dataBase/db');
const router = require('./productos');

// Creación de EndPoint
router.get('/productos_db', async(req,res)=>{
    try {
        const [lista] = await db.query("SELECT * FROM PRODUCTOS");
        res.json(lista);
    } catch (error) {
        res.status(500).json({mensaje:"Error al leer: "+error})
    }
})

router.post('/productos_db', async(req,res)=>{
    try {
        const { nombre, precio } =req.body;
        const sql = "INSERT INTO PRODUCTOS(nombre, precio) VALUES(?,?)";
        const [resultado] = await db.execute(sql,[nombre,precio]);
        res.status(200).json({id:resultado.insertId,nombre,precio})
    } catch (error) {
        res.status(500).json({mensaje:"Error al postear: "+error})
    }
})
module.exports=router;