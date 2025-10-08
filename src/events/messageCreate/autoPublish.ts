import { ChannelType, Message } from 'discord.js';

export default async (message: Message) => {
	if (message.channel.type !== ChannelType.GuildAnnouncement) return;

	if (!message.crosspostable) return;

	await message.crosspost();
};
