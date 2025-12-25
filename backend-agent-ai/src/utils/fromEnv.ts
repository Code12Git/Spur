import dotenv from 'dotenv';

dotenv.config();

const fromEnv = (env: string): string | undefined => {
  return process.env[env];
};

export default fromEnv;