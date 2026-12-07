module.exports = async function(client, con, interaction, data) {
    let guildId = await interaction.fields.getTextInputValue('guildId');
    guildId = guildId.replaceAll(`'`, ``).replaceAll('"', '').replaceAll("'", "").replaceAll('%', '');
    if(isNaN(guildId)) return interaction.reply({ content: 'Invalid Guild ID. Please make sure you are inputting a valid number.', ephemeral: true }).catch(e => {});

    await con.query(`SELECT * FROM syncedowners WHERE ownerid="${interaction.user.id}" AND guildids LIKE '%${guildId}%'`, async (err, row) => {
        if(err) throw err;
        if(row[0]) return interaction.reply({ content: 'This guild is already synced. Please contact support if you believe this is an error.', ephemeral: true }).catch(e => {});
        let guild = await client.guilds.cache.get(guildId).catch(e => {});
        if(!guild) return interaction.reply({ content: 'Unable to find a guild with that ID. Please make sure the bot is in the guild you are trying to sync.', ephemeral: true }).catch(e => {});
        con.query(`SELECT * FROM syncedowners WHERE ownerid="${interaction.user.id}"`, async (err, row) => {
            if(err) throw err;
            if(!row[0]) {
                await con.query(`INSERT INTO syncedowners (ownerid, guildids, roleids) VALUES ("${interaction.user.id}", '[]', '[]')`, async (err, row) => {
                    if(err) throw err;
                });
            };
            let splicedOut = await JSON.parse(row[0].guildids || '[]');
            guild.name = guild.name.replaceAll(`'`, ``).replaceAll('"', '').replaceAll("'", "").replaceAll('%', '');
            let newSplicedOut = [];
            newSplicedOut.push({ 'name': guild.name, 'id': guild.id });
            await splicedOut.forEach(splicedGuild => {
                if(splicedGuild.id == guild.id) return;
                newSplicedOut.push(splicedGuild);
            });
            await con.query(`UPDATE syncedowners SET guildids = ? WHERE ownerid = ?`, [JSON.stringify(newSplicedOut), interaction.user.id], async (err, row) => {
                if(err) throw err;
            });
            await interaction.reply({ content: `Successfully added synced guild **${guild.name}** (${guild.id})!`, ephemeral: true }).catch(e => {});
        });
    });
};