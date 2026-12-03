// Servidor online de Ciudad Libre para alojar en la nube (Render, Railway, etc.)
// El proveedor indica el puerto en la variable de entorno PORT.
const { startServer } = require('./server');
const port = +process.env.PORT || 7777;
startServer(port, m => console.log(new Date().toISOString(), m)).catch(e => { console.error('No se pudo iniciar:', e.message); process.exit(1); });
