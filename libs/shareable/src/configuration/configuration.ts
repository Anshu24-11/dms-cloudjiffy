import { EnvironmentEnum } from '@shareable/enum';
import * as process from 'process';

interface SwaggerServer {
  url: string;
  description: string;
}

interface Swagger {
  username?: string;
  password?: string;
  servers?: {
    [EnvironmentEnum.Development]?: SwaggerServer;
    [EnvironmentEnum.Staging]?: SwaggerServer;
    [EnvironmentEnum.Producation]?: SwaggerServer;
  };
}

export interface configurationInterface {
  name: string;
  mode: string;
  apps: {
    admin: { port: string; swagger: Swagger };
    dealer: { port: string; swagger: Swagger };
    manufacturer: { port: string; swagger: Swagger };
  };
  database: {
    type: string;
    host: string;
    port: number;
    username: string;
    password: string;
    database: string;
    synchronize: boolean;
    logging: boolean;
  };
  tokens: {
    jwt: {
      secret: string;
      expiresIn: string;
    };
  };
  smtp: {
    host: string;
    port: number;
    secure: boolean;
    user: string;
    password: string;
    fromName: string;
    fromEmail: string;
  };
  passwordReset: {
    expiryMinutes: number;
    manufacturerFrontendUrl: string;
    dealerFrontendUrl: string;
  };
  whatsapp: {
    phoneNumberId: string;
    accessToken: string;
    apiVersion: string;
  };
  apiKeys: {
    syncApiKey: string;
  };
  aws: {
    s3: {
      bucketName: string;
      region: string;
      accessKeyId: string;
      secretAccessKey: string;
      keyPrefix: string;
      downloadUrlTtlSeconds: number;
    };
  };
}

export const configuration = (): configurationInterface => {
  const appEnv = process.env.APP_MODE;
  return {
    name: process.env.APP_NAME ?? 'DMS_BE',
    mode: appEnv ?? 'development',
    apps: {
      admin: {
        port: process.env.APP_ADMIN_API_PORT ?? '3000',
        swagger: {
          username: process.env.APP_ADMIN_SWAGGER_USERNAME,
          password: process.env.APP_ADMIN_SWAGGER_PASSWORD,
          servers: {
            [EnvironmentEnum.Development]: {
              url: process.env.APP_ADMIN_SWAGGER_DEVELOPMENT_URL as string,
              description: EnvironmentEnum.Development,
            },
          },
        },
      },
      dealer: {
        port: process.env.APP_DEALER_API_PORT ?? '3001',
        swagger: {
          username: process.env.APP_DEALER_SWAGGER_USERNAME,
          password: process.env.APP_DEALER_SWAGGER_PASSWORD,
          servers: {
            [EnvironmentEnum.Development]: {
              url: process.env.APP_DEALER_SWAGGER_DEVELOPMENT_URL as string,
              description: EnvironmentEnum.Development,
            },
          },
        },
      },
      manufacturer: {
        port: process.env.APP_MANUFACTURER_API_PORT ?? '3002',
        swagger: {
          username: process.env.APP_MANUFACTURER_SWAGGER_USERNAME,
          password: process.env.APP_MANUFACTURER_SWAGGER_PASSWORD,
          servers: {
            [EnvironmentEnum.Development]: {
              url: process.env
                .APP_MANUFACTURER_SWAGGER_DEVELOPMENT_URL as string,
              description: EnvironmentEnum.Development,
            },
          },
        },
      },
    },
    tokens: {
      jwt: {
        secret: process.env.TOKEN_JWT_SECRET ?? '',
        expiresIn: process.env.TOKEN_JWT_EXPIRE ?? '1h',
      },
    },

    smtp: {
      host: process.env.SMTP_HOST ?? 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT ?? '465'),
      secure: process.env.SMTP_SECURE === 'true',
      user: process.env.SMTP_USER ?? '',
      password: process.env.SMTP_PASSWORD ?? '',
      fromName: process.env.SMTP_FROM_NAME ?? 'DMS',
      fromEmail: process.env.SMTP_FROM_EMAIL ?? '',
    },

    passwordReset: {
      expiryMinutes: parseInt(
        process.env.PASSWORD_RESET_EXPIRY_MINUTES ?? '15',
      ),
      manufacturerFrontendUrl:
        process.env.PASSWORD_RESET_MANUFACTURER_FRONTEND_URL ?? '',
      dealerFrontendUrl: process.env.PASSWORD_RESET_DEALER_FRONTEND_URL ?? '',
    },

    database: {
      type: process.env.DATABASE_TYPE ?? 'mysql',
      host: process.env.DATABASE_HOST ?? '127.0.0.1',
      port: parseInt(process.env.DATABASE_PORT ?? '3306'),
      username: process.env.DATABASE_USERNAME ?? 'root',
      password: process.env.DATABASE_PASSWORD ?? 'root',
      database: process.env.DATABASE_NAME ?? 'dms_db',
      synchronize: process.env.DATABASE_SYNCHRONIZE === 'true',
      logging: process.env.DATABASE_LOGGING === 'true',
    },
    whatsapp: {
      phoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID ?? '',
      accessToken: process.env.WHATSAPP_ACCESS_TOKEN ?? '',
      apiVersion: process.env.WHATSAPP_API_VERSION ?? 'v22.0',
    },
    apiKeys: {
      syncApiKey: process.env.SYNC_API_KEY ?? '',
    },
    aws: {
      s3: {
        bucketName: process.env.AWS_S3_BUCKET_NAME ?? '',
        region: process.env.AWS_S3_REGION ?? '',
        accessKeyId: process.env.AWS_S3_ACCESS_KEY_ID ?? '',
        secretAccessKey: process.env.AWS_S3_SECRET_ACCESS_KEY ?? '',
        keyPrefix: process.env.AWS_S3_KEY_PREFIX ?? '',
        downloadUrlTtlSeconds: parseInt(
          process.env.AWS_S3_DOWNLOAD_URL_TTL_SECONDS ?? '900',
        ),
      },
    },
  };
};
