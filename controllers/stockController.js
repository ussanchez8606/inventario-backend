const stockService = require('../services/stockService');
const logger = require('../utils/logger');
const { crearAlerta } = require('../services/alertaService');

//Obtener todos los stock
const getAllStocksController = async (req, res) =>{
    try {
        const stock = await stockService.getAllStocks(req.query);
        
        res.json(stock);
    } catch (error) {
    
        res.status(500).json({message: 'Error al intentar obtner stocks', error: error.message});
    }
};

//Crear stock
const postStockController = async (req, res) =>{
    try {
        const stock = await stockService.createStock(req.body);
        logger.info(`Usuario ${req.usuario.email} creó un stock:
            ID=${stock.id}`);
            if(stock.cantidad < 10){
                await crearAlerta({
                    tipo: 'stock_bajo',
                    mensaje: `El stock del producto ID=${stock.id_producto} es bajo: ${stock.cantidad} unidades`,
                    nivel: 'warning',
                    id_usuario: req.usuario.id,
                    rol_destino: 'admin'
                });
            }
        res.status(201).json(stock);
    } catch (error) {
        logger.error(`Error al crear stock por Usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar crear stock', error: error.message});
    }
};

//Actualizar stock
const putStockController = async (req, res) =>{
    try {
        const id = req.params.id;
        const stock = await stockService.updateStock(id, req.body);
        logger.info(`Usuario ${req.usuario.email} actualizó el stock con ID ${id}`);
        if(stock.cantidad < 10){
                await crearAlerta({
                    tipo: 'stock_bajo',
                    mensaje: `El stock del producto ID=${stock.id_producto} es bajo: ${stock.cantidad} unidades`,
                    nivel: 'warning',
                    id_usuario: req.usuario.id,
                    rol_destino: 'admin'
                });
            }
        

        res.json(stock);
    } catch (error) {
        logger.error(`Error al actualizar stock ID ${req.params.id} por usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar actualizar stock', error: error.message});
    }
};

//Eliminar stock
const deleteStockController = async (req, res) => {
    try {
        const id = req.params.id;
        await stockService.deleteStock(id);
        logger.info(`Usuario ${req.usuario.email} eliminó el stock con ID ${id}`);

        await crearAlerta( {
            tipo: 'eliminacion_stock',
            mensaje: `El usuario ${req.usuario.email} eliminó el stock con ID=${id}`,
            nivel: 'critical',
            id_usuario: req.usuario.id,
            rol_destino: 'admin'
        });
        res.json({message: 'Stock eliminado correctamente'});
    } catch (error) {
        logger.error(`Error al eliminar stock ID ${req.params.id} por usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar elimianr stock', error: error.message});
    }
};

module.exports = {
    getAllStocksController,
    postStockController,
    putStockController,
    deleteStockController
};