const validarCategoria = (data) => {
    const {nombre} = data;

    if(!nombre || typeof nombre !== 'string' || nombre.trim()=== ''){
        throw new Error('El nombre de la categoría es obligatorio y debe ser un texto');
        }
    };
    
module.exports = {validarCategoria};