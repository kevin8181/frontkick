export {}
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NODE_OPTIONS: string;
      DISCORD_CLIENT_ID: string;
      DISCORD_TOKEN: string;
      SIDEKICK_USER_ID: string;
      CHANNEL_ID_UPTIME: string;
    }
  }
}