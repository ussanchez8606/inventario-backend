const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/usuario');
const validarUsuario = require('../validations/usuarioValidator');


//Registrar usuario
const register = async (data) =>{
    validarUsuario(data);
    const {nombre, primer_apellido, segundo_apellido, email, password, rol} = data;

//Verificar si el usuario ya existe
const existe = await Usuario.findOne({where: {email}});
if(existe) throw new Error('El email ya esta registrado');

//Encriptar contraseña
const hasedPassword = await bcrypt.hash(password, 10);

//Crear usuario
const nuevoUsuario = await Usuario.create({
    nombre,
    primer_apellido,
    segundo_apellido,
    email,
    password: hasedPassword,
    rol: rol //Por defecto operador
});
    return {
        id: nuevoUsuario.id,
        nombre,
        primer_apellido,
        segundo_apellido,
        email,
        rol: nuevoUsuario.rol
    }
};

//Iniciar sesión
const login = async(data) =>{
    const {email, password} = data;

    //Buscar usuario
    const usuario = await Usuario.findOne({where: {email}});
    if(!usuario) throw new Error('Usuario no encontrado');

    //comparar contraseñas
    const esValida = await bcrypt.compare(password, usuario.password);
    if(!esValida) throw new Error('Contraseña incorrecta');

    //Generar Token
    const token = jwt.sign({
        id: usuario.id,
        rol: usuario.rol,
        email: usuario.email
    },
    process.env.JWT_SECRET,
    {expiresIn: '2h'}
);
return {
    token,
    usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        primer_apellido: usuario.primer_apellido,
        segundo_apellido: usuario.segundo_apellido,
        email,
        rol: usuario.rol
    }
};
};
module.exports = {
    register,
    login
};

