import { envs } from './config/env.js';
import {startServer} from './server/server.js';
/*
Funcion agnostica autocomvocada
Agnostica porque no tiene nombre
Autoconvocada porque se ejecuta con los ultimos
parentesis

Body : (() => {function to call up})()

*/
const main =() =>{
   
    startServer({
        port: envs.PORT,
        publicPath: envs.PUBLIC_PATH
    });
}



((async) => {
    main()
})
()