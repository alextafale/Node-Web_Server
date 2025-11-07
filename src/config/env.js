require('dotenv').config();
const {get} = require('env-var');

const envs = {
  PORT: get('PORT').required().asPortNumber() || 3000,
  PUBLIC_PATH: get('PUBLIC_PATH').required().asString(),
};

module.exports = {

    envs,
}

