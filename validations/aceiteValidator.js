const validarAceite = (data) =>{
    const {marca, tipo, viscosidad} = data;

    if(!marca || typeof marca !== 'string' || marca.trim() === ''){
        throw new Error('La marca del aceite es obligatoria y debe ser un texto.');
    }
    if(!tipo || typeof tipo !== 'string' || tipo.trim() === ''){
        throw new Error('El tipo de aceite es obligatorio y debe ser un texto.');
    }
    if(!viscosidad || typeof viscosidad !== 'string' || viscosidad.trim() === ''){
        throw new Error('La viscosidad del aceite es obligatoria y debe ser un texto.');
    }
}; 
module.exports = {validarAceite};