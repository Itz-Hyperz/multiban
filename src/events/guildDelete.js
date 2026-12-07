module.exports = async function(client, con, guild) {
    
    con.query(`SELECT * FROM syncedowners WHERE ownerid="${guild.ownerId}" AND guildids LIKE '%${guild.id}%'`, async (err, row) => {
        if(err) throw err;
        if(!row[0]) return;
        let splicedOut = await JSON.parse(row[0].guildids);
        let newSplicedOut = [];
        await splicedOut.forEach(splicedGuild => {
            if(splicedGuild.id == guild.id) return;
            newSplicedOut.push(splicedGuild);
        });
        await con.query(`UPDATE syncedowners SET guildids='${JSON.stringify(newSplicedOut)}' WHERE ownerid="${guild.ownerId}" AND guildids LIKE '%${guild.id}%'`, async (err, row) => {
            if(err) throw err;
        });
    });

    if(client.config.guildLogs == "") return;
    let embed = new client.discord.MessageEmbed()
    .setColor('#041014')
    .setTitle('📤 Guild Left!')
    .setDescription(`**○ Name:** ${guild.name}\n**○ Id:** \`${guild.id}\``)
    .setTimestamp()
    .setFooter({ text: '❤️ MultiBan - ThatGuyHyperz' })
    let channel = await client.channels.cache.get(client.config.guildLogs)
    if(channel != undefined) {
        await channel.send({ embeds: [embed] }).catch(function(e) { if(client?.config?.debugmode) console.log(e) });
    };
};