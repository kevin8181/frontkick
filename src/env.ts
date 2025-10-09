import z from 'zod';

const envSchema = z.object({
	DISCORD_CLIENT_ID: z.string(),
	DISCORD_TOKEN: z.string(),
	DISCORD_DEBUG_CHANNEL_ID: z.string(),

	USER_ID_SIDEKICK: z.string(),
	CHANNEL_ID_UPTIME: z.string(),
});

export const env = envSchema.parse(process.env);