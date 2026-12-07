const _config = {
  // Client Settings (REQUIRED)
  token: 'YOUR_BOT_TOKEN', // The token from your Discord Dev Portal
  themeColor: '#FFFFFF', // The color of the theme for the bot (hex code)
  aboutServer: "YOUR_BOT_DESCRIPTION", // A brief description of your community (Not Required)
  date_format: 'MM-DD-YYYY HH:mm', // The date format for the bot

  // Application Settings (REQUIRED)
  cliThemeColor: 'blue', // The theme color for the main logger (blue, red, green, yellow, magenta)
  port: '5097', // The port for the bot to listen on
  debugmode: true, // Toggles the logging of errors and excess information

  // MySQL Settings (REQUIRED)
  database: {
    host: 'localhost', // The IP of your SQL Server
    user: 'root', // The username for your SQL Server
    password: '', // The password for of the user for your SQL Server
    database: 'multiban', // The database designated for the bot
  },

  botOwners: ['704094587836301392', 'YOUR_USER_ID_HERE'], // The owner Ids of the bot (can add staff members)

  guildLogs: 'YOUR_CHANNEL_ID', // The ID of the channel to log guild creations/deletions

  // Slash Commands Settings
  commands: {
    ephemeral: false, // Will make most slash commands ephemeral (Recommended: false)
  },

  // Presence Settings (REQUIRED)
  presence: {
    name: 'Guilds: {guilds}',
    type: 'COMPETING',
    status: 'dnd',
  },
};

module.exports = _config;
