//Importamos express
import express from 'express'
//Creamos la aplicacion
const app = express();
//Definimos el puerto
const PORT = 3005;
//creamos una ruta simple
app.get('/', (req,res) => {
    res.send(`Servidor Expess funcinando en el puerto 3005`);
});
//Iniciamos el servidor
app.listen (PORT,() => {
    console.log (`Servidor corriendo en http://localhost:${PORT}`); 
});
//``