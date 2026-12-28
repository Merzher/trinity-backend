import * as Joi from 'joi';

export const envValidationSchema = Joi.object({
  APP_ENV: Joi.string().valid('local', 'testnet', 'staging', 'production', 'test').optional(),
  NODE_ENV: Joi.string()
    .valid('development', 'test', 'production')
    .default('development'),
  PORT: Joi.number().port().default(3000),
  DATABASE_URL: Joi.string().uri({ scheme: ['postgres', 'postgresql'] }).optional(),
  DB_SSL: Joi.boolean().truthy('true').falsy('false').default(false),
  DB_LOGGING: Joi.boolean().truthy('true').falsy('false').default(false),
  JWT_SECRET: Joi.string().min(16).optional(),
  CORS_ORIGINS: Joi.string().optional(),
  STELLAR_NETWORK: Joi.string().valid('testnet', 'mainnet', 'futurenet', 'local').optional(),
  STELLAR_NETWORK_PASSPHRASE: Joi.string().optional(),
  STELLAR_RPC_URL: Joi.string().uri().optional(),
  STELLAR_HORIZON_URL: Joi.string().uri().optional(),
  CONTRACT_IDS: Joi.string().optional(),
  EXPLORER_BASE_URL: Joi.string().uri().optional(),
  QUEUE_URL: Joi.string().uri().optional(),
  AI_PROVIDER_API_KEY: Joi.string().optional(),
}).unknown(true);
