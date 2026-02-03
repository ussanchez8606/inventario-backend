const validarNeumatico = (data) => {
    const {medida, marca, modelo} = data;

    if(!medida || typeof medida !== 'string' || medida.trim() === ''){
        throw new Error('La medida del neumático es obligatoria y debe ser un texto.');
    }
    if(!marca || typeof marca !== 'string' || marca.trim() === ''){
        throw new Error('La marca del neumático es obligatoria y debe ser un texto.');
    }
    if(!modelo || typeof modelo !== 'string' || modelo.trim() === ''){
        throw new Error('El modelo del neumático es obligatorio y debe ser un texto.');
    }
};
module.exports = {validarNeumatico};