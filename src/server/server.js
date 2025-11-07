import express from 'express';
import path from 'path';

const startServer = (options) => {

    const {port,publicPath='public'} = options;
    const app = express();

    //Usar middleware de express para servir contenido estatico
    app.use(express.static(path.join(process.cwd(), publicPath)))


    // Middleware para rutas no encontradas (catch-all)
    app.use((req, res, next) => {
        if (req.method === 'GET' && !req.path.includes('.')) {
            const indexPath = path.resolve(process.cwd(), publicPath, 'index.html');
            res.sendFile(indexPath);
        } else {
            next();
        }
    });

app.listen(port, () => {
    console.log(`Servidor iniciado en http://localhost:${port}`);
});

}
export {startServer};