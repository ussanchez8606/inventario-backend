const logger = require('../utils/logger');
const usuarioService = require('../services/usuarioService');

//Crear registro de usuario
const postRegistroUsuarioController = async (req, res) =>{
    try {
        const newUser = await usuarioService.register(req.body);
        logger.info(`Usuario registrado con email ${newUser.email}`);
        res.status(201).json(newUser);
    } catch (error) {
        res.status(400).json({ message: 'Error al registrar usuario', error: error.message });
    }
};

//Login de usuario
const postLoginUsuarioController = async (req, res) =>{
    try {
        await new Promise((resolve) => setTimeout(resolve, 2000));

        const loginUser = await usuarioService.login(req.body);
        logger.info(`Usuario con email ${loginUser.email} inició sesión correctamente`);
        res.json(loginUser);
    } catch (error) {
        logger.error (`Fallo en el login: ${error.message}`);
        res.status(400).json({ message: 'Error al iniciar sesión', error: error.message });
    }
};

module.exports = {
    postRegistroUsuarioController,
    postLoginUsuarioController
}