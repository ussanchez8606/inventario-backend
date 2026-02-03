const {buscarDisponibilidadLote} = require('../services/disponibilidadService');

const postDisponibilidadLoteController = async (req, res) =>{
    try {
        const resultado = await buscarDisponibilidadLote(req.body);
        res.json(resultado);
    } catch (error) {
        res.status(500).json({ message: 'Error al procesar la solicitud', error: error.message });
    }
};

module.exports = {postDisponibilidadLoteController};