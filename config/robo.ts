import { ActivityType } from 'discord.js';
import type { Config } from 'robo.js';

export default <Config>{
	clientOptions: {
		intents: ['Guilds', 'GuildMessages', 'GuildPresences'],
		presence: {
			activities: [
				{
					type: ActivityType.Custom,
					name: '🐟 wahoo',
				},
			],
		},
	},
	plugins: [],
	type: 'robo',
};
