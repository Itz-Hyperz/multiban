module.exports = async function(client, con, interaction, data) {
    const modal = new client.discord.Modal()
    .setCustomId('addRoleModal')
    .setTitle('Add a Role ID to Sync');

    const uniqueid = new client.discord.TextInputComponent()
    .setCustomId('roleId')
    .setLabel("Input Role ID to Sync.")
    .setStyle('SHORT');

    const one = new client.discord.MessageActionRow().addComponents(uniqueid);

    await modal.addComponents(one);
    await interaction.showModal(modal);
};