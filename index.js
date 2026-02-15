require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

// Pega o token da variável de ambiente
const token = process.env.TELEGRAM_ATENDIMENTO_BOT_TOKEN;

if (!token) {
  console.error("Erro: a variável TELEGRAM_ATENDIMENTO_BOT_TOKEN não está definida!");
  process.exit(1);
}

// Cria o bot
const bot = new TelegramBot(token, { polling: true });

console.log("Bot de Atendimento AtendaAI iniciado!");

// Mensagem de boas-vindas
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const name = msg.from.first_name || "Cliente";

  bot.sendMessage(chatId, `Olá ${name} 👋\n\nSeja muito bem-vindo(a) ao AtendaAI! 🚀\nSeu acesso já está liberado e você está pronto para começar a receber atendimento automatizado.\n\nSe tiver dúvidas, pode nos chamar aqui mesmo!`);
});

// Exemplo: responder qualquer texto
bot.on('message', (msg) => {
  const chatId = msg.chat.id;

  // Ignora comando /start porque já responde acima
  if (msg.text.toLowerCase() === "/start") return;

  bot.sendMessage(chatId, `Recebi sua mensagem: "${msg.text}".\nUm atendente ou o sistema automático responderá em breve!`);
});
