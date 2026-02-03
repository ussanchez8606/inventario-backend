const validarLlanta = (data) => {
    const {medida, tipo, marca, modelo, orificios, separacion, rodado} = data;

    if(!medida || typeof medida !== 'string' || medida.trim() === ''){
        throw new Error('La medida de la llanta es obligatoria y debe ser un texto.');
    }
    if(!tipo || typeof tipo !== 'string' || tipo.trim() === ''){
        throw new Error('El tipo de llanta es obligatorio y debe ser un texto.');
    }
    if(!marca || typeof marca !== 'string' || marca.trim() === ''){
        throw new Error('La marca de la llanta es obligatoria y debe ser un texto.');
    }
    if(!modelo || typeof modelo !== 'string' || modelo.trim() === ''){
        throw new Error('El modelo de la llanta es obligatorio y debe ser un texto.');
    }
    if(!orificios || typeof orificios !== 'number'){
        throw new Error('Los orificios de la llanta son obligatorios y deben ser un número.');
    }
    if(!separacion || typeof separacion !== 'string' || separacion.trim() === ''){
        throw new Error('La separación entre orificios  de la llanta es obligatoria y debe ser un texto.');
    }
    if(!rodado || typeof rodado !== 'string' || rodado.trim() === ''){
        throw new Error('El rodado de la llanta es obligatorio y debe ser un texto.');
    }
};

module.exports = { validarLlanta };

