exports.run = async function(client, con, interaction, data) {
    const userid = interaction.options.getString('userid');
    const reason = interaction.options.getString('reason') || 'No reason provided';

    // Basic validation
    if (isNaN(userid)) {
        return interaction.reply({ content: 'Invalid User ID.', ephemeral: true });
    }

    if (userid === interaction.user.id) {
        return interaction.reply({ content: 'You cannot ban yourself.', ephemeral: true });
    }

    let targetUser;
    try {
        targetUser = await client.users.fetch(userid);
    } catch {
        return interaction.reply({ content: 'User ID does not exist.', ephemeral: true });
    }

    // Get owner's synced data
    con.query(`SELECT * FROM syncedowners WHERE ownerid = ?`, [interaction.user.id], async (err, rows) => {
        if (err) throw err;

        if (!rows[0]) {
            return interaction.reply({ content: 'You have no synced guilds. Use `/settings` first.', ephemeral: true });
        }

        const guildList = JSON.parse(rows[0].guildids || '[]');
        const roleList = JSON.parse(rows[0].roleids || '[]');

        // Permission check: Must be the owner OR have a synced ban role
        const isOwner = interaction.user.id === interaction.guild.ownerId;
        const hasBanRole = interaction.member.roles.cache.some(role => roleList.includes(role.id));

        if (!isOwner && !hasBanRole && !client.config.botOwners.includes(interaction.user.id)) {
            return interaction.reply({ content: 'You do not have permission to use this command.', ephemeral: true });
        }

        if (guildList.length === 0) {
            return interaction.reply({ content: 'You have no synced guilds.', ephemeral: true });
        }

        await interaction.reply({ content: `Banning **${targetUser.tag}** across ${guildList.length} synced guilds...`, ephemeral: true });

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
                await guild.members.ban(userid, {
                    reason: `${reason} | Synced by ${interaction.user.tag}`
                });
                success++;
            } catch (e) {
                failed++;
                if (client.config.debugmode) {
                    console.log(`Failed to ban in ${guild.name}:`, e.message);
                }
            }

            // Rate limit protection
            await sleep(1500);
        }

        await interaction.followUp({
            content: `Finished.\n✅ Banned in: **${success}** guilds\n❌ Failed in: **${failed}** guilds`,
            ephemeral: true
        }).catch(() => {});
    });
};

exports.info = {
    name: 'bansync',
    description: 'Ban a user across all of your synced guilds.',
    options: [
        {
            name: 'userid',
            description: 'The ID of the user to ban.',
            required: true,
            type: 'STRING'
        },
        {
            name: 'reason',
            description: 'The reason for the ban.',
            required: false,
            type: 'STRING'
        }
    ]
};