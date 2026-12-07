module.exports = async function(client, con, interaction, data) {
    const modal = new client.discord.Modal()
    .setCustomId('removeRoleModal')
    .setTitle('Remove a Role from Sync');

    const uniqueid = new client.discord.TextInputComponent()
    .setCustomId('roleId')
    .setLabel("Input Role ID to Un-Sync.")
    .setStyle('SHORT');

    const one = new client.discord.MessageActionRow().addComponents(uniqueid);

    await modal.addComponents(one);
    await interaction.showModal(modal);
};