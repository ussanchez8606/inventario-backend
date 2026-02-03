const Vehículo = require('../models/vehiculo');
const vehiculoService = require('../services/vehiculoService');
const logger = require('../utils/logger');

//Obtener vehículo
const getAllVehiculosController = async (req, res) => {
    try {
        const vehiculo = await vehiculoService.getAllVehiculos(req.query);
        res.json(vehiculo);
    } catch (error) {
        res.status(500).json({message: 'Error al intentar obtener Vehículos', error: error.message});
    }
};

//Crear Vehículo
const postVehiculoController = async (req, res) =>{
    try {
        const vehiculo = await vehiculoService.createVehiculo(req.body);
        logger.info(`Usuario ${req.usuario.email} creó vehículo:
        ID=${vehiculo.id_producto}`);
        res.status(201).json(vehiculo);
    } catch (error) {
        logger.error(`Error al crear vehículo por Usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar crear Vehículo', error: error.message});
    }
};

//Acttualizar vehículo
const putVehiculoController = async (req, res) => {
    try {
        const id = req.params.id;
        const vehiculo = await vehiculoService.updateVehiculo(id, req.body);
        logger.info(`Usuario ${req.usuario.email} actualizó el vehículo con ID=${id}`);
        res.json(vehiculo);
    } catch (error) {
        logger.error(`Error al actualizar vehículo ID=${req.params.id} por usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar actualizar Vehículo', error: error.message});
    }
};

//Eliminar vehículo
const deleteVehiculoController = async (req, res) => {
    try {
        const id = req.params.id;
        await vehiculoService.deleteVehiculo(id);
        logger.info(`Usuario ${req.usuario.email} Eliminó el vehículo con ID=${id}`);
        res.json({ message: 'Vehículo eliminado correctamente'});
    } catch (error) {
        logger.error(`Error al eliminar vehículo ID=${req.params.id} por usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar eliminar Vehículo', error: error.message});
    }
};

const getDisponibilidadVehiculoController = async (req, res) =>{
    try {
        const resultado = await vehiculoService.buscarDisponibilidadVehiculo(req.body);
        res.json(resultado);
    } catch (error) {
    res.status(404).json({ message: error.message });
}
};

module.exports = {
    getAllVehiculosController,
    postVehiculoController,
    putVehiculoController,
    deleteVehiculoController,
    getDisponibilidadVehiculoController
};

