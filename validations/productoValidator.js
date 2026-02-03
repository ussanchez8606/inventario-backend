const validarProducto = (data) =>{
    const {id_categoria} = data

    if(id_categoria === undefined || typeof id_categoria !== 'number' || isNaN(id_categoria)){
        throw new Error('La categoría es obligatoria y debe ser un número.');
    }
};

module.exports = {validarProducto};