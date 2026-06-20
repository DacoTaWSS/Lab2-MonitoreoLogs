const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const logger = require('../logger');

router.get('/resumen', (req, res) => {
    const logsDir = path.join(__dirname, '../logs');

    try {
        if (!fs.existsSync(logsDir)) {
            return res.status(404).json({ error: 'El directorio /logs no existe' });
        }
        const archivos = fs.readdirSync(logsDir);

        if (archivos.length === 0) {
            return res.status(200).json({ INFO: 0, ERROR: 0, WARN: 0, DEBUG: 0 });
        }

        const archivoMasReciente = archivos
            .map(archivo => ({
                nombre: archivo,
                rutaCompleta: path.join(logsDir, archivo),
                stat: fs.statSync(path.join(logsDir, archivo))
            }))

            .filter(item => item.stat.isFile())
            .sort((a, b) => b.stat.mtime - a.stat.mtime)[0];
        if (!archivoMasReciente) {
            return res.status(200).json({ INFO: 0, ERROR: 0, WARN: 0, DEBUG: 0 });
        }
        const contenido = fs.readFileSync(archivoMasReciente.rutaCompleta, 'utf-8');
        const lineas = contenido.split('\n');
        const resumen = {
            INFO: 0,
            ERROR: 0,
            WARN: 0,
            DEBUG: 0
        };
        lineas.forEach(linea => {
            if (!linea.trim()) return;

            const lineaMayuscula = linea.toUpperCase();

            if (lineaMayuscula.includes('INFO')) {
                resumen.INFO++;
            } else if (lineaMayuscula.includes('ERROR')) {
                resumen.ERROR++;
            } else if (lineaMayuscula.includes('WARN')) {
                resumen.WARN++;
            } else if (lineaMayuscula.includes('DEBUG')) {
                resumen.DEBUG++;
            }
        });
        res.json(resumen);
    } catch (error) {
        logger.error(`Error al procesar el resumen de logs: ${error.message}`);
        res.status(500).send('Error interno al generar el resumen');
    }
});
module.exports = router;