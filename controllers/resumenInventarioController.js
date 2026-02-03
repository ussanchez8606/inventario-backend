const {getResumenInventario} = require('../services/resumenInventarioService');

const getResumenController = async (req, res) => {
    try {
        const resumen = await getResumenInventario();
        res.json(resumen);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener el resumen', error: error.message });
    }
};
module.exports = {getResumenController};
