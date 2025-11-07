
import dotenv from 'dotenv';
import envVar from 'env-var';

dotenv.config();

export const envs = {
  PORT: envVar.get('PORT').required().asPortNumber() || 3000,
  PUBLIC_PATH: envVar.get('PUBLIC_PATH').required().asString(),
};

