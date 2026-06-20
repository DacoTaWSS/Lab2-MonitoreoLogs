const fs = require('fs');
const path = require('path');

const today = new Date().toISOString().split('T')[0]; //YYYY-MM-DD
const logFile = path.join(__dirname, '..', 'logs', `application-${today}.log`);

if(!fs.existsSync(logFile)){
    console.log(`No se encontro el archivo de logs para hoy (${today})`);
    process.exit(1);
}

const lines = fs.readFileSync(logFile,'utf-8').trim().split('\n');

console.log('\n Logs de error de hoy: ');
lines.filter(line => line.includes('[ERROR]'))
    .forEach(line => console.log(line));

const hora = '22';
console.log(`\n Logs durante la hora ${hora}h`);
lines.filter(line => line.includes(`T${hora}`))
    .forEach(line => console.log(line));

const ruta = '/users';
const conteo = lines.filter(line => line.includes(ruta)).length;
console.log(`\n La ruta ${ruta} fue accedida ${conteo} veces.` );