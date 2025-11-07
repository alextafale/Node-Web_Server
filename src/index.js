const {envs} = require('./config/env');
const {startServer} = require('./server/server');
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