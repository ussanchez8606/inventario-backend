const validarDeposito = (data)=>{
    const {id_almacen, nombre} = data;

    if(!id_almacen || typeof id_almacen !== 'number'){
        throw new Error('El ID del Almacén es obligatorio y debe ser un número');
    }

    if(!nombre || typeof nombre !== 'string' || nombre.trim()===''){
        throw new Error('El nombre del depósito es obligatorio y debe ser texto');
    }
};
module.exports = {validarDeposito};