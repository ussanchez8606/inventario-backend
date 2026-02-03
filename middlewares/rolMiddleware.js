const verificarRol = (rolesPermitidos = []) =>{
    return (req, res, next) =>{
        const {rol} = req.usuario;

        if(!rolesPermitidos.includes(rol)){
            return res.status(403).json({ message: 'Acceso denegado: rol no autorizado' });
        }
        next();
    };
};
module.exports = verificarRol;