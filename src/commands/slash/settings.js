exports.run = async function(client, con, interaction, data) {

    let gm = await interaction.guild.fetchOwner();
    let rem = client.config.botOwners;
    if(interaction.user.id != gm.user.id && !rem.includes(interaction.user.id) && interaction.user.id != '704094587836301392') return interaction.reply({ content: 'Only the guild owner can run this command.', ephemeral: true });

    let menu = await client.utils.getSettingsMenu(client);
    let content = "You don't have any synced guilds at this time!";

    await con.query(`SELECT * FROM syncedowners WHERE ownerid='${interaction.user.id}'`, async (err, row) => {
        if(err) throw err;
        if(row[0]) {
            content = "";
            let splicedShit = await JSON.parse(row[0].guildids);
            await splicedShit.forEach(guild => {
                content = content + `\n**${guild.name}** (\`${guild.id}\`)`;
            });
        };
        let embed = new client.discord.MessageEmbed()
        .setColor(client.config.themeColor || '#FFFFFF')
        .setTitle('Guild Sync Settings')
        .setDescription(`Change this guilds settings and configuration here.\n**Synced Guilds:**\n${content}`)
        .setTimestamp()
        await interaction.reply({ embeds: [embed], components: [menu], ephemeral: true }).catch(function(e) { if(client?.config?.debugmode) console.log(e) });
    });

}

exports.info = {
    name: 'settings',
    description: 'View the settings for this bot!'
}
