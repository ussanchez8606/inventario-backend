const validarBateria = (data) => {
    const {marca, modelo, amperaje, voltaje} = data;

    if(!marca || typeof marca !== 'string' || marca.trim() === ''){
        throw new Error('La marca de la batería es obligatoria y debe ser un texto.');
    }
    if(!modelo || typeof modelo !== 'string' || modelo.trim() === ''){
        throw new Error('El modelo de la batería es obligatorio y debe ser un texto.');
    }
    if(!amperaje || typeof amperaje !== 'string' || amperaje.trim() === ''){
        throw new Error('El amperaje de la batería es obligatorio y debe ser un texto.');
    }
    if(!voltaje || typeof voltaje !== 'string' || voltaje.trim() === ''){
        throw new Error('El voltaje de la batería es obligatorio y debe ser un texto.');
    }
};
module.exports = {validarBateria};