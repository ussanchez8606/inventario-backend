const Alerta = require('../models/alerta');

// Obtener alertas por rol y estado (leídas o no)
const getAlertasController = async (req, res) => {
  try {
    const rol = req.usuario.rol;
    const { leido } = req.query; // mejor usar query (?leido=false) que body

    const condiciones = {
      where: {
        rol_destino: rol,
        ...(leido !== undefined
          ? { leido: leido === 'true' }
          : { leido: false })
      },
      order: [['fecha', 'DESC']]
    };

    const alertas = await Alerta.findAll(condiciones);
    res.json(alertas);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener alertas', error: error.message });
  }
};

// Marcar una alerta como leída
const marcarAlertaComoLeida = async (req, res) => {
  try {
    const id = req.params.id;
    const alerta = await Alerta.findByPk(id);

    if (!alerta) {
      return res.status(404).json({ message: 'Alerta no encontrada' });
    }

    alerta.leido = true;
    await alerta.save();

    res.json({ message: 'Alerta marcada como leída' });
  } catch (error) {
    res.status(500).json({ message: 'Error al marcar alerta como leída', error: error.message });
  }
};

// Marcar todas las alertas del usuario como leídas
const marcarTodasComoLeidas = async (req, res) => {
  try {
    const { id: id_usuario, rol } = req.usuario;

    const [totalAfectadas] = await Alerta.update(
      { leido: true },
      {
        where: {
          id_usuario,
          rol_destino: rol,
          leido: false
        }
      }
    );

    res.json({
      message: `Se marcaron ${totalAfectadas} alertas como leídas`
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al marcar alertas', error: error.message });
  }
};

module.exports = {
  getAlertasController,
  marcarAlertaComoLeida,
  marcarTodasComoLeidas
};
