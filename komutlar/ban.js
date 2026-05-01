module.exports = {
    name: 'ban',
    execute(message, args) {
        if (!message.member.permissions.has('BanMembers')) return message.reply('Yetkin yok!');
        const user = message.mentions.users.first();
        if (user) {
            const member = message.guild.members.resolve(user);
            member.ban().then(() => message.reply(`${user.tag} yasaklandı.`));
        }
    },
};