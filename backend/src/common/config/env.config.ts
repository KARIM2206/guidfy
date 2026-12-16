export interface AppEnvConfig {
  nodeEnv: string;
  port: number;
  databaseUrl: string;
  jwtSecret: string;
  allowedOrigins: string[];
  aiServiceUrl: string;
  internalApiToken: string;
  clientUrl: string;
}

export const loadEnvConfig = (): AppEnvConfig => {
  const allowedOrigins = (
    process.env.ALLOWED_ORIGINS || 'http://localhost:3000,http://localhost:5000'
  )
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  return {
    nodeEnv: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.PORT || '8000', 10),
    databaseUrl: process.env.DATABASE_URL || '',
    jwtSecret: process.env.JWT_SECRET || '',
    allowedOrigins,
    aiServiceUrl: process.env.AI_SERVICE_URL || 'http://127.0.0.1:4000',
    internalApiToken: process.env.INTERNAL_API_TOKEN || '',
    clientUrl: process.env.CLIENT_URL || 'http://localhost:3000',
  };
};
