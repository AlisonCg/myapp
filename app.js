const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('¡Hola desde feature/saludo!\n'));

app.listen(8080, () => console.log('Example app listening on port 8080!'));
module.exports = app;