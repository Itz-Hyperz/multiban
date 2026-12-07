module.exports = async function(client, con, interaction, data) {
    let roleId = await interaction.fields.getTextInputValue('roleId');
    roleId = roleId.replaceAll(`'`, ``).replaceAll('"', '').replaceAll("'", "").replaceAll('%', '');
    if(isNaN(roleId)) return interaction.reply({ content: 'Invalid Role ID. Please make sure you are inputting a valid number.', ephemeral: true }).catch(e => {});

    await con.query(`SELECT * FROM syncedowners WHERE ownerid="${interaction.user.id}" AND roleids LIKE '%${roleId}%'`, async (err, row) => {
        if(err) throw err;
        if(row[0]) return interaction.reply({ content: 'This role is already synced. Please contact support if you believe this is an error.', ephemeral: true }).catch(e => {});
        con.query(`SELECT * FROM syncedowners WHERE ownerid="${interaction.user.id}"`, async (err, row) => {
            if(err) throw err;
            let splicedOut = await JSON.parse(row[0].roleids || '[]');
            let newSplicedOut = [];
            newSplicedOut.push(`${roleId}`);
            await splicedOut.forEach(splicedRoles => {
                if(splicedRoles == roleId) return;
                newSplicedOut.push(splicedRoles);
            });
            await con.query(`UPDATE syncedowners SET roleids = ? WHERE ownerid = ?`, [JSON.stringify(newSplicedOut), interaction.user.id], async (err, row) => {
                if(err) throw err;
            });
            await interaction.reply({ content: `Successfully added synced role <@&${roleId}> (\`${roleId}\`)!`, ephemeral: true }).catch(e => {});
        });
    });
};