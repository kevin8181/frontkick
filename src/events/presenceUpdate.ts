import { ChannelType, Presence } from 'discord.js';
import { env } from '@/env';

export default async (
	oldPresence: Presence | undefined,
	newPresence: Presence,
) => {
	// this is only here to make oldPresence not be an unused local
	oldPresence ??= newPresence;

	if (newPresence.userId !== env.USER_ID_SIDEKICK) return;

	const channel = await newPresence.client.channels.fetch(
		env.CHANNEL_ID_UPTIME,
	);

	if (!channel || channel.type !== ChannelType.GuildAnnouncement) return;

	const emoji = newPresence.status === 'online' ? '🟢' : '🔴';

	await channel.send(
		`${emoji} <@${newPresence.userId}> status changed to \`${newPresence.status}\`.`,
	);
};
