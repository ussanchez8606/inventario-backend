const validarMovimiento = (data) =>{
    const {id_producto, id_deposito, tipo, cantidad, fecha} = data;
    
    if(!id_producto || typeof id_producto !== 'number'){
        throw new Error('El ID del producto es obligatorio y debe ser un número.');
    }
    if(!id_deposito || typeof id_deposito !== 'number'){
        throw new Error('El ID del deposito es obligatorio y debe ser un número.');
    }
    if(!tipo || !['ENTRADA', 'SALIDA'].includes(tipo.toUpperCase())){
        throw new Error('El tipo de movimiento debe ser ENTRADA O SALIDA.');
    }
    if(cantidad == null || typeof cantidad !== 'number' || cantidad <= 0){
        throw new Error('La cantidad debe ser un número positivo.');
    }
    if(!fecha || isNaN(new Date(fecha))){
        throw new Error('La fecha es obligatoria y debe ser válida.');
    }
};
module.exports = { validarMovimiento }