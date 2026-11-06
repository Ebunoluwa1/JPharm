declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV?: 'development' | 'production' | 'test' | string
    DATABASE_URL?: string
    BETTER_AUTH_SECRET?: string
    BETTER_AUTH_URL?: string
    VERCEL_PROJECT_PRODUCTION_URL?: string
  }
}

declare const NODE_ENV: string | undefined;
