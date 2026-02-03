const jwt = require('jsonwebtoken');

const verificarToken = (req, res, next) => {
    const header = req.headers['authorization'];

    //Verificar que el header este presente y comience con Bearer
    if(!header || !header.startsWith('Bearer ')){
        return res.status(401).json({message: 'Token no proporcionado' });
    }
    
    const token = header.split(' ')[1]; //obtener el token

    try {
        //Verificar el token con la clave secreta
        const decoded = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256']});
        req.usuario = {
            id: decoded.id,
            email: decoded.email,
            rol: decoded.rol
        }; 
        next();
    } catch (error) {
        res.status(401).json({ message: 'Token inválido o expirado' });
    }

};

module.exports = verificarToken;