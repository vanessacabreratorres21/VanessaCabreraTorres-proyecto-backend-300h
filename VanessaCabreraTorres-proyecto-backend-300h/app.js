const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(express.json());

// Conexión a MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ Conexión a MongoDB exitosa'))
.catch(err => console.log('❌ Error de conexión a MongoDB:', err));

// Ruta de prueba
app.get('/ping', (req, res) => {
  res.send('Servidor funcionando correctamente ✅');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
