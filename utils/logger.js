//modulo para registrar log con distintos niveles
const winston = require('winston');

//Path para construir rutas abasolutas a los archivos log
const path = require('path');

//Creamos un logger 
const logger = winston.createLogger({
    //Definimos el nivel minimo de log que se va a registrar
    //info registra también warn y error
    level: 'info',

    //Definimos el formato que tendran los mensajes de log
    format: winston.format.combine(
        
        //Incluimos una marca de tiempo en cada mensaje;
        winston.format.timestamp(),

        //función para formatear cada línea de log
        winston.format.printf(({level, message, timestamp})=> {
            //Ejemplo de salida: [2025-05-25T14:00:00.000Z]
            // INFO:  Usuario creado con éxito
            return `[${timestamp}] ${level.toUpperCase()}: ${message}`;
        })
    ),

    //definimos los transportes: (dode se van a guardar los logs)
   transports: [
  // Solo errores
  new winston.transports.File({
    filename: path.join(__dirname, '../logs/error.log'),
    level: 'error'
  }),

  //Todo (info, warn, error)
  new winston.transports.File({
    filename: path.join(__dirname, '../logs/combine.log')
  })
]
});

module.exports = logger;