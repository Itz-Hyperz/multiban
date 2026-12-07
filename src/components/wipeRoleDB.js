module.exports = async function(client, con, interaction, data) {
    await con.query(`UPDATE syncedowners SET roleids = '[]' WHERE ownerid="${interaction.user.id}"`, async (err, row) => {
        if(err) throw err;
        await interaction.reply({ content: 'Successfully wiped the role database.', ephemeral: true }).catch(e => {});
    });
};