const Alerta = require('../models/alerta');

/**
 * Crea una alerta interna en la tabla `alertas`
 * @param {Object} datos
 * @param {string} datos.tipo - Tipo de alerta (ej. 'stock_bajo')
 * @param {string} datos.mensaje - Descripción de la alerta
 * @param {string} [datos.nivel='info'] - Nivel de alerta ('info', 'warning', 'critical')
 * @param {number} datos.id_usuario - ID del usuario que genera la alerta
 * @param {string} datos.rol_destino - Rol destinatario ('admin' o 'operador')
 */
const crearAlerta = async ({ tipo, mensaje, nivel = 'info', id_usuario, rol_destino }) => {
  await Alerta.create({
    tipo,
    mensaje,
    nivel,
    id_usuario,
    rol_destino
  });
};

module.exports = {
  crearAlerta
};

