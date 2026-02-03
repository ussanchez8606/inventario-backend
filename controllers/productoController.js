const productoService = require('../services/productoService');
const logger = require('../utils/logger');
const crearAlerta = require('../services/alertaService');


//Obtener todos los productos_base
const getAllProductosController  = async (req, resp) =>{
    try {
        const productos = await productoService.getAllProductos(req.query);
        resp.json(productos);
    } catch (error) {
        resp.status(500).json({message: 'Error al intentar obtener los productos', error: error.message});
    }
};

//Crear un producto_base
const postProductoController = async (req, res) =>{
    try {
        const producto = await productoService.createProducto(req.body);
        logger.info(`Usuario ${req.usuario.email} creó producto:
        ID=${producto.id}`);
        res.status(201).json(producto);
    } catch (error) {
        logger.error(`Error al crear producto por Usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar crear un producto', error: error.message});
    }
};

//Actualizar un producto_base
const putProductoController = async (req, res) =>{
    try {
        const id = req.params.id;
        const producto = await productoService.updateProducto(id, req.body);
        logger.info(`Usuario ${req.usuario.email} actualizó el producto con ID=${id}`);
        res.json(producto);
    } catch (error) {
        logger.error(`Error al actualizar producto ID=${req.params.id} por usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intentar actualizar producto', error: error.message});
    }
};

//Eliminar de forma Lógica un producto_base
const deleteProductoController = async (req, res) =>{
    try {
        const id = req.params.id
        await productoService.deleteProducto(id);
        logger.info(`Usuario ${req.usuario.email} Eliminó el producto con ID=${id}`);
        await crearAlerta({
        tipo: 'eliminacion_producto',
        mensaje: `El usuario ${req.usuario.email} eliminó el producto con ID=${id}`,
        nivel: 'critical',
        id_usuario: req.usuario.id,
        rol_destino: 'admin'
    });
        res.json({message: 'Producto eliminado correctamente'});
    } catch (error) {
        logger.error(`Error al eliminar producto ID=${req.params.id} por usuario ${req.usuario.email}: ${error.message}`);
        res.status(500).json({message: 'Error al intantar eliminar un producto', error: error.message});
    }
};

module.exports = {
    getAllProductosController,
    postProductoController,
    putProductoController,
    deleteProductoController
};