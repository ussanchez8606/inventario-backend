const movimientoService = require('../services/movimientoService');
const logger = require ('../utils/logger.js');
//Obtener movimientos
const getAllMovimientosController = async (req, res) =>{
    try {
        const movimiento = await movimientoService.getAllMovimientos(req.query);
        res.json(movimiento);
    } catch (error) {
        res.status(500).json({message: 'Error al intentar obtener movimientos', error: error.message});
    }
};

//Crear movimiento
const postMovimientoController = async (req, res) =>{
    try {
        const movimiento = await movimientoService.createMovimiento(req.body, req.usuario.id);
        logger.info(`Usuario ${req.usuario.email} creó un movimiento:
            ID=${movimiento.id}`);
        res.status(201).json(movimiento);
    } catch (error) {
        logger.error(`Error al crear movimiento por Usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar crear movimiento', error: error.message});
    }
};

//Actualizar movimiento

const putMovimientoController = async (req, res) =>{
    try {
        const id = req.params.id;
        const movimiento = await movimientoService.updateMovimiento(id, req.body);
        logger.info(`Usuario ${req.usuario.email} actualizó el movimiento con ID=${id}`);
        res.json(movimiento);
    } catch (error) {
        logger.error(`Error al actualizar movimiento ID=${req.params.id} por usuario ${req.usuario.email}: ${error.message}`);

        res.status(500).json({message: 'Error al intentar actualizar movimiento', error: error.message});
    }
};



module.exports = {
    getAllMovimientosController,
    postMovimientoController,
    putMovimientoController
};