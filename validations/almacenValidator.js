const validarAlmacen = (data) =>{
        const {nombre, direccion, telefono} = data;

        if(!nombre || typeof nombre !== 'string' || nombre.trim() === ''){
            throw new Error('El nombre del almacén es obligatorio y debe ser un texto');
        }

        if(!direccion || typeof direccion !== 'string' || direccion.trim() === ''){
            throw new Error('La dirección del almacén es obligatoria y debe ser un texto');
        }

        if(!telefono || typeof telefono !== 'string' || telefono.trim() === ''){
            throw new Error('El teléfono del almacén es obligatorio y debe ser un texto');
        }
};

module.exports = {validarAlmacen};