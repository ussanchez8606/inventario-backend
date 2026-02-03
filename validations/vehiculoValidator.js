const validarVehiculo = (data) => {
    const {marca, modelo, anio, color, matricula, numero_motor, numero_chasis} = data;

     if(!marca || typeof marca !== 'string' || marca.trim() === ''){
        throw new Error('La marca del vehículo es obligatoria y debe ser un texto.');
    }
     if(!modelo || typeof modelo !== 'string' || modelo.trim() === ''){
        throw new Error('El modelo del vehículo es obligatorio y debe ser un texto.');
    }
     if(!anio || typeof anio !== 'number'){
        throw new Error('El año del vehículo es obligatorio y debe ser un número.');
    }
     if(!color || typeof color !== 'string' || color.trim() === ''){
        throw new Error('El color del vehículo es obligatorio y debe ser un texto.');
    }
     if(!matricula || typeof matricula !== 'string' || matricula.trim() === ''){
        throw new Error('La matrícula del vehículo es obligatoria y debe ser un texto.');
    }
     if(!numero_motor || typeof numero_motor !== 'string' || numero_motor.trim() === ''){
        throw new Error('El número de motor del vehículo es obligatorio y debe ser un texto.');
    }
     if(!numero_chasis || typeof numero_chasis !== 'string' || numero_chasis.trim() === ''){
        throw new Error('El numero de chasis del vehículo es obligatorio y debe ser un texto.');
    }
};
module.exports = {validarVehiculo};