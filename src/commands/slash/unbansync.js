exports.run = async function(client, con, interaction, data) {
    const userid = interaction.options.getString('userid');

    if (isNaN(userid)) {
        return interaction.reply({ content: 'Invalid User ID.', ephemeral: true });
    }

    let targetUser;
    try {
        targetUser = await client.users.fetch(userid);
    } catch {
        return interaction.reply({ content: 'User ID does not exist.', ephemeral: true });
    }

    con.query(`SELECT * FROM syncedowners WHERE ownerid = ?`, [interaction.user.id], async (err, rows) => {
        if (err) throw err;

        if (!rows[0]) {
            return interaction.reply({ content: 'You have no synced guilds. Use `/settings` first.', ephemeral: true });
        }

        const guildList = JSON.parse(rows[0].guildids || '[]');
        const roleList = JSON.parse(rows[0].roleids || '[]');

        const isOwner = interaction.user.id === interaction.guild.ownerId;
        const hasBanRole = interaction.member.roles.cache.some(role => roleList.includes(role.id));

        if (!isOwner && !hasBanRole && !client.config.botOwners.includes(interaction.user.id)) {
            return interaction.reply({ content: 'You do not have permission to use this command.', ephemeral: true });
        }

        if (guildList.length === 0) {
            return interaction.reply({ content: 'You have no synced guilds.', ephemeral: true });
        }

        await interaction.reply({ content: `Unbanning **${targetUser.tag}** across ${guildList.length} synced guilds...`, ephemeral: true });

        const sleep = ms => new Promise(r => setTimeout(r, ms));
        let success = 0;
        let failed = 0;

        for (const g of guildList) {
            const guild = client.guilds.cache.get(g.id);
            if (!guild) {
                failed++;
                continue;
            }

            try {
                await guild.members.unban(userid, `Synced unban by ${interaction.user.tag}`);
                success++;
            } catch (e) {
                // 10026 = Unknown Ban (already unbanned) — count as success
                if (e.code === 10026) {
                    success++;
                } else {
                    failed++;
                    if (client.config.debugmode) {
                        console.log(`Failed to unban in ${guild.name}:`, e.message);
                    }
                }
            }

            await sleep(1500); // Rate limit protection
        }

        await interaction.followUp({
            content: `Finished.\n✅ Unbanned in: **${success}** guilds\n❌ Failed in: **${failed}** guilds`,
            ephemeral: true
        }).catch(() => {});
    });
};

exports.info = {
    name: 'unbansync',
    description: 'Unban a user across all of your synced guilds.',
    options: [
        {
            name: 'userid',
            description: 'The ID of the user to unban.',
            required: true,
            type: 'STRING'
        }
    ]
};