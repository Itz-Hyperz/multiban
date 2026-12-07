module.exports = async function(client, con, guild) {

    con.query(`SELECT * FROM syncedowners WHERE ownerid="${guild.ownerId}"`, async (err, row) => {
        if(err) throw err;
        if(row[0]) return;
        await con.query(`INSERT INTO syncedowners (ownerid, guildids, roleids) VALUES ("${guild.ownerId}", '[]', '[]')`, async (err, row) => {
            if(err) throw err;
        });
    });

    let randomChannel = guild.systemChannel || guild.channels.cache.filter((x) => x.type === 'GUILD_TEXT').random(1)[0];
    if(randomChannel) {
        let welcomeEmbed = new client.discord.MessageEmbed()
        .setColor(client.config.themeColor || '#FFFFFF')
        .setTitle('Thanks for the Invitation!')
        .setURL(client.config.website.domain)
        .setThumbnail(client.user.avatarURL({ dynamic: true }))
        .setDescription(`Hello there, I'm **${client.user.username}**, I link all of your servers together and allow you to ban users across all of them! You can view my commands by using \`/help\`. Only the owner of each server can sync with another server. All guilds are synchronized by 1 owner.`)
        await randomChannel.send({ embeds: [welcomeEmbed] }).catch(e => {});
    };

    if(client.config.guildLogs == "") return;
    let embed = new client.discord.MessageEmbed()
    .setColor('#041014')
    .setTitle('📥 Guild Joined!')
    .setDescription(`**○ Name:** ${guild.name}\n**○ Id:** \`${guild.id}\``)
    .setTimestamp()
    .setFooter({ text: '❤️ MultiBan - ThatGuyHyperz' })
    let channel = await client.channels.cache.get(client.config.guildLogs)
    if(channel != undefined) {
        await channel.send({ embeds: [embed] }).catch(function(e) { if(client?.config?.debugmode) console.log(e) });
    };
}
