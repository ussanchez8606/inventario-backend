const Deposito = require ('../models/deposito');
const Almacen = require('../models/almacen');
const {validarDeposito} = require('../validations/depositoValidator');
//Obtener los depositos
const getAllDepositos = async () =>{
    return await Deposito.findAll({
        include: {
            model: Almacen,
            as: 'almacen',
            attributes: ['id','nombre']
        },
        where: {activo: true}
    });
};

//Crear un deposito
const createDeposito = async (data)=>{
    validarDeposito(data);
    return await Deposito.create(data);
};

//Actualizar deposito
const updateDeposito = async (id, data) => {
    const deposito = await Deposito.findOne({
        where: {
            id,
            activo: true
        }
    });
    if(!deposito) throw new Error('Deposito no encontrado');
    validarDeposito(data);
    await deposito.update(data);
    return deposito;
};

//Eliminar un deposisto de forma lógica
const deleteDeposito = async (id) =>{
    const deposito = await Deposito.findOne({
        where: {
            id,
            activo: true
        }
    });
    if(!deposito) throw new Error('Deposito no encontrado');
        await deposito.update({activo: false});
        return deposito;
};

module.exports = {
    getAllDepositos,
    createDeposito,
    updateDeposito,
    deleteDeposito
}