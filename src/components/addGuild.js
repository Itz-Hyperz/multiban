module.exports = async function(client, con, interaction, data) {
    const modal = new client.discord.Modal()
    .setCustomId('addGuildModal')
    .setTitle('Add a Guild ID to Sync');

    const uniqueid = new client.discord.TextInputComponent()
    .setCustomId('guildId')
    .setLabel("Input Server ID to Sync.")
    .setStyle('SHORT');

    const one = new client.discord.MessageActionRow().addComponents(uniqueid);

    await modal.addComponents(one);
    await interaction.showModal(modal);
};