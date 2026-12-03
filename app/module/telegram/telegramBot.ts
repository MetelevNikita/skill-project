import { Bot, InlineKeyboard, Keyboard } from "grammy";

declare global {
  var telegramBot: Bot | undefined;
}




const keyboardStart = new Keyboard()
.text('Мои задачи')
.text('Мои статусы')
.text('Назад')
.persistent()
.placeholder('Выберите...')


const keyboardHelp = new Keyboard()
.text('Правила бота')
.text('О боте')
.text('Назад')
.persistent()
.placeholder('Выберите...')
.row()

export function startBot() {
  const keyboard = new Keyboard()
  .text("Начать")
  .text("Помощь")
  .row()
  .persistent()
  .placeholder('Выберите...')



  const token = process.env.TOKEN_TG;

  if (!token) {
    throw new Error(`error start program - Bot is empty`);
  }

  console.log("token", token);

  if (!globalThis.telegramBot) {
    globalThis.telegramBot = new Bot(token);

    globalThis.telegramBot.command("start", async (ctx) => {
      await ctx.reply("Добро пожаловать в бота Skill", {
        reply_markup: keyboard,
      });
    });

  

    globalThis.telegramBot.command('start', async (ctx) => {
     await ctx.reply('Добро пожаловть в проект Skill', {
        reply_markup: keyboard
      })
    })

  
    //
    
    globalThis.telegramBot.on("message", async (ctx) => {
      const startAnswers = ctx.message.text

      switch (startAnswers) {
        case "Начать":
          await ctx.reply('Меню пользователя', {reply_markup: keyboardStart})
          break
        case "Помощь":
          await ctx.reply('Помощь', {reply_markup: keyboardHelp})
          break
        case "Назад":
          await ctx.reply('Главное меню', {reply_markup: keyboard})
          break
        case "О боте":
          await ctx.reply('Данный бот создан для отслеживания заявок на создании обучений в тренинговом центре Skill')
          break
        case "Помощь":
          await ctx.reply('Вы можете отслеживать статус ваших заявок в разделе Меню пользователя (Мои задачи)')
          break

      }
    });
  }
  return globalThis.telegramBot;
}

