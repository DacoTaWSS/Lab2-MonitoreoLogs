const express  = require('express');
const router = express.Router();
const logger  = require('../logger');

//Ruta para listar usuarios
router.get('/',(req,res)=>{
    logger.info('Consulta de lista usuarios');
    res.json([{id:1, nombre:'Luis'},{id:2,nombre:'Juan'}]);
});

//Ruta para obtener un usuario especifico
router.get('/:id',(req,res) =>{
    const userId = req.params.id;
    logger.debug(`Consulta de usuario ID: ${userId}`);
    
    if(isNaN(userId)){
        logger.warn(`ID no valida: ${userId}`);
        return res.status(400).send('ID no valido');
    }

    if (Number(userId) === 999) {
        const error = new Error('Usuario prohibido');
        logger.error(error.message);
        throw error;
    }
    
    res.json({id: userId, nombre: 'Usuario demo'});
});

module.exports = router;