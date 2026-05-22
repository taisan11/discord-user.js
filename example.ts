import { join } from 'node:path';
import { homedir } from 'node:os';
import { Client } from './src';
import { FileStorage } from './src/storage/FileStorage';

const TOKEN = process.env.DISCORD_TOKEN;

if (!TOKEN) {
  console.error('DISCORD_TOKEN environment variable is required');
  process.exit(1);
}

const storage = new FileStorage(join(homedir(), '.discord-user-js', 'auth.json'));

const client = new Client({ storage });

client.on('ready', async (data) => {
  console.log(`Logged in as ${data.user.username} (${data.user.id})`);
  console.log(`Session: ${data.session_id}`);

  const guilds = await client.resources.user.getGuilds();
  console.log(`\nServers (${guilds.length}):`);
  for (const guild of guilds) {
    console.log(`  - ${guild.name} (${guild.id})`);
  }

  console.log(data.country_code)

  console.log('\nListening for messages. Press Ctrl+C to exit.\n');
});

client.on('messageCreate', (data) => {
  const author = data.author?.global_name ?? data.author?.username ?? 'unknown';
  const channel = data.channel_id;
  client.resources.channels.get(data.channel_id).then(channelData => {
    console.log(`Channel name: ${channelData.name}`);
  }).catch(() => {
    console.log(`Channel ID: ${channel}`);
  });
  const guild = data.guild_id ? ` (guild: ${data.guild_id})` : '';
  const content = data.content ?? '[no content]';

  console.log(`[${author} in ${channel}${guild}] ${content}`);
});

client.on('disconnected', ({ code, reason }) => {
  if (code !== 1000) {
    console.error(`Disconnected unexpectedly: ${code} ${reason}`);
    process.exit(1);
  }
});

process.on('SIGINT', async () => {
  console.log('\nShutting down...');
  await client.disconnect();
  process.exit(0);
});

await client.loginWithToken(TOKEN);
