require ('dotenv').config();
const express =require('express');
const cors = require('cors');
const sequelize = require('./config/db');
const logger = require('./utils/logger.js');

const app = express();
app.use(cors());
app.use(express.json());

//Cargar relaciones entre modelos
require('./models/associations');

//importar rutas
const almacenRoutes = require('./routes/almacenRoutes');
const depositoRoutes = require('./routes/depositoRoutes');
const productoRoutes = require('./routes/productoRoutes');
const categoriaRoutes = require('./routes/categoriaRoutes');
const aceiteRoutes = require('./routes/aceiteRoutes');
const bateriaRoutes = require('./routes/bateriaRoutes');
const llantaRoutes = require('./routes/llantaRoutes');
const neumaticoRoutes = require('./routes/neumaticoRoutes');
const vehiculoRoutes = require('./routes/vehiculoRoutes.js');
const stockRoutes = require('./routes/stockRoutes');
const movimientoRoutes = require('./routes/movimientoRoutes');
const usuariosRoutes = require('./routes/usuarioRoutes.js');
const disponibilidadRoutes = require('./routes/disponibilidadRoutes.js');
const resumenInventarioRoutes = require('./routes/resumenInventarioRoutes.js');
const alertasRoutes = require('./routes/alertaRoutes.js');

const verificarToken = require('./middlewares/authMiddleware.js');

//Rutas públicas
app.use('/api/usuarios', usuariosRoutes);

//Middleware global para proteger todas las rutas
app.use(verificarToken);

//Rutas protegidas
app.use('/api/almacenes', almacenRoutes);
app.use('/api/depositos', depositoRoutes);
app.use('/api/productos', productoRoutes);
app.use('/api/categorias', categoriaRoutes);
app.use('/api/aceites', aceiteRoutes);
app.use('/api/baterias', bateriaRoutes);
app.use('/api/llantas', llantaRoutes);
app.use('/api/neumaticos', neumaticoRoutes);
app.use('/api/vehiculos', vehiculoRoutes);
app.use('/api/stocks', stockRoutes);
app.use('/api/movimientos', movimientoRoutes);
app.use('/api/disponibilidad', disponibilidadRoutes);
app.use('/api/inventario', resumenInventarioRoutes);
app.use('/api/alertas', alertasRoutes);


app.get('/', (req, res)=>{
    res.send('API INVENTARIO CORRIENDO');
});

// Middleware Global de manejo de errores
app.use((err, req, res, next) => {
    logger.error(`${err.message} - ${req.method} ${req.originalUrl} - ${req.ip}`);
    console.error(err.stack);
    res.status(500).json({ message: 'Error interno del servidor.' });
});

//Probar conexión a base de datos
sequelize.authenticate()
.then(()=> console.log('✅ Conexión con MySQL establecida'))
.catch((err) => console.error('❌ Error conectando a MySQL:', err));

module.exports = app;
