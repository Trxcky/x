module.exports = {
    name: 'afk',
    execute(message, args) {
        const sebep = args.join(' ') || 'Sebep belirtilmedi';
        message.reply(`Artık **${sebep}** sebebiyle AFK modundasın.`);
        // Not: Gerçek bir sistem için veritabanı (json veya mongodb) gerekir.
    },
};