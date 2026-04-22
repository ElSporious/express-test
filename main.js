const express = require('express')
const app = express();
const port = 3000;

app.use(express.json())
// Importar rutas de EndPoint
const rutas_producto = require('./router/productos');
const rutas_producto_db = require('./router/productosDB')
// Vincular el archivo de ruta con una dirección
app.use('/api', rutas_producto);
app.use('/api_db',rutas_producto_db);

// Creación de GET, POST, PUT etc...
app.get('/',(req, res)=>{
    res.send("Realiza petición GET")
})

// Habilitar un Listener (Escuchador)
app.listen(port,()=>{
    console.log("Express funcionando...")
})