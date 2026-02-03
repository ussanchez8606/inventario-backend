const validarStock = (data) =>{
    const {id_producto, id_deposito, cantidad} = data;

    if(!id_producto || typeof id_producto !== 'number'){
        throw new Error('El ID del producto es obligatorio y debe ser un número.');
    }
    if(!id_deposito || typeof id_deposito !== 'number'){
        throw new Error('El ID del depósito es obligatorio y debe ser un número.');
    }
    if(cantidad === undefined || typeof cantidad !== 'number' || cantidad < 0){
        throw new Error('La cantidad es obligatoria y no puede ser negativa.');
    }
};
module.exports = {validarStock};

