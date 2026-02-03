const validarUsuario = (data) =>{
    const {nombre, email, password, rol} = data;

    if(!nombre || typeof nombre !== 'string' || nombre.trim() === ''){
        throw new Error('El nombre es obligatorio y debe ser texto.');
    }
    if (!email || typeof email !== 'string' || !/\S+@\S+\.\S+/.test(email)) {
    throw new Error('El correo es obligatorio y debe tener un formato válido.');
}
if (!password || typeof password !== 'string' || password.length < 6) {
    throw new Error('La contraseña es obligatoria y debe tener al menos 6 caracteres.');
}
if (!rol || !['admin', 'operador'].includes(rol)) {
    throw new Error('El rol debe ser admin u operador.');
}

};
module.exports = {validarUsuario};