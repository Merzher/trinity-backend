export type AppEnvironment = 'local' | 'testnet' | 'staging' | 'production' | 'test';

export type AppConfig = {
  appEnv: AppEnvironment;
  port: number;
  databaseUrl?: string;
  stellarNetwork?: string;
};

const resolveAppEnv = (): AppEnvironment => {
  const value = (process.env.APP_ENV ?? process.env.NODE_ENV ?? 'local').toLowerCase();
  if (value === 'production') return 'production';
  if (value === 'staging') return 'staging';
  if (value === 'testnet') return 'testnet';
  if (value === 'test') return 'test';
  return 'local';
};

export default (): AppConfig => ({
  appEnv: resolveAppEnv(),
  port: Number.parseInt(process.env.PORT ?? '3000', 10),
  databaseUrl: process.env.DATABASE_URL,
  stellarNetwork: process.env.STELLAR_NETWORK,
});
