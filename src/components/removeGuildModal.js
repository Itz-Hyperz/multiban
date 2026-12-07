module.exports = async function(client, con, interaction, data) {
    let guildId = await interaction.fields.getTextInputValue('guildId');
    guildId = guildId.replaceAll(`'`, ``).replaceAll('"', '').replaceAll("'", "").replaceAll('%', '');
    if(isNaN(guildId)) return interaction.reply({ content: 'Invalid Guild ID. Please make sure you are inputting a valid number.', ephemeral: true }).catch(e => {});

    await con.query(`SELECT * FROM syncedowners WHERE ownerid="${interaction.user.id}" AND guildids LIKE '%${guildId}%'`, async (err, row) => {
        if(err) throw err;
        if(!row[0]) return interaction.reply({ content: 'This guild is not synced. Please contact support if you believe this is an error.', ephemeral: true }).catch(e => {});
        let splicedOut = await JSON.parse(row[0].guildids);
        let newSplicedOut = [];
        await splicedOut.forEach(splicedGuild => {
            if(splicedGuild.id == guildId) return;
            newSplicedOut.push(splicedGuild);
        });
        await con.query(`UPDATE syncedowners SET guildids = ? WHERE ownerid = ?`, [JSON.stringify(newSplicedOut), interaction.user.id], async (err, row) => {
            if(err) throw err;
        });
        await interaction.reply({ content: `Successfully removed synced guild!`, ephemeral: true }).catch(e => {});
    });
};