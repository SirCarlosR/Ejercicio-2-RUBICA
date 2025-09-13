const express = require('express');
const app = express();
const port = 3600;

app.use(express.json());

let Frases = [
    {Frase: "1. El tiempo es una cosa muy dura, pero siempre hay algo que puedas hacer con él."},
    {Frase: "2. No importa cuántas veces caigas, lo que importa es cuántas veces te levantas."},
    {Frase: "4. Con gran poder, colleva una gran responsabilidad"},
    {Frase: "En tiempos de crisis, los sabios construyen puentes, mientras que los tontos construyen muros."},
    {Frase: "6. No siempre los más rápidos son los mejores. Lo importante es ser el último en permanecer en pie."},
    {Frase: "7. En tiempos de crisis, los sabios construyen puentes, mientras que los tontos construyen muros."},
    {Frase: "8. Con gran poder, colleva una gran responsabilidad"},
    {Frase: "9. No importa cuántas veces caigas, lo que importa es cuántas veces te levantas."},
    {Frase: "10. El tiempo es una cosa muy dura, pero siempre hay algo que puedas hacer con él."},
];

app.get('/random/quotes', (req, res) => {
    return res.json(Frases);
});

app.get('/random/quotes/random', (req, res) => {
    let eleccion = Math.floor(Math.random() * Frases.length);
    return res.json(Frases[eleccion]);
});

app.post('/random/quotes', (req, res) => {
    const { agregar } = req.body;
    const nuevaFrase = { Frase: agregar };
    Frases.push(nuevaFrase);

    return res.json({mensaje: "Frase agregada correctamente",agregar: Frases});

});


app.listen(port, () => {
  console.log("Ejercicio 2 - Servidor corriendo en puerto: " + port);
});