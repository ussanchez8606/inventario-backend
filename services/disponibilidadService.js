const aceiteService = require('./aceiteService');
const neumaticoService = require('./neumaticoService');
const llantaService = require('./llantaService');
const bateriaService = require('./bateriaService');
const vehiculoService = require('./vehiculoService');

const tiposValidos = ['aceite', 'neumatico', 'llanta', 'bateria', 'vehiculo']

const buscarDisponibilidadLote = async (solicitudes) =>{
    if (!Array.isArray(solicitudes) || solicitudes.length === 0) {
    throw new Error('El cuerpo de la solicitud debe ser un arreglo con al menos un ítem.');
}
    const resultados = [];

    for(const item of solicitudes){
        const {tipo, ...filtros} = item;
        try {
            if(!tiposValidos.includes(tipo)){
                throw new Error(`Tipo inválido: ${tipo}. Tipos válidos: ${tiposValidos.join(', ')}`);
            }
            let resultado;

            switch(tipo){
                case 'aceite':
                    resultado = await aceiteService.buscarDisponibilidadAceite(filtros);
                    break;
                case 'neumatico':
                    resultado = await neumaticoService.buscarDisponibilidadNeumatico(filtros);
                    break;
                case 'llanta':
                    resultado = await llantaService.buscarDisponibilidadLlanta(filtros);
                    break;
                case 'bateria':
                    resultado = await bateriaService.buscarDisponibilidadBateria(filtros);
                    break;
                case 'vehiculo':
                    resultado = await vehiculoService.buscarDisponibilidadVehiculo(filtros);
                    break;
                default:
                    throw new Error(`Tipo desconocido: ${tipo}`);                   
            }
            resultados.push({tipo, resultado});
        } catch (error) {
            resultados.push({tipo, error: error.message});
        }
    }
    return resultados;
};


module.exports = {buscarDisponibilidadLote};
