import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {

res.json({ 
    ok:true,
    message: 'Hola desde Docker + Node + Express',
 });

})

app.get('/saludo', (_req, res) => {
    res.json({
        ok:true,
        message: 'Hola desde la ruta /saludo',
     });
})


app.listen(PORT,'0.0.0.0',()=>{
    console.log(`Servidor escuchando en el puerto ${PORT}`);

})



