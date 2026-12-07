import { Bot, InlineKeyboard, Keyboard } from "grammy";

declare global {
  var telegramBot: Bot | undefined;
}


//keyboard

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


// inline


const helpKeyboard = new InlineKeyboard()
.text('Контакты', 'contacts')
.text('Пожелания по работе приложения', 'helper')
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
          await ctx.reply('Данный бот создан для отслеживания заявок на создании обучений в тренинговом центре Skill', {
            reply_markup: helpKeyboard
          })
          break
        case "Правила бота":
          await ctx.reply('Вы можете отслеживать статус ваших заявок в разделе Меню пользователя (Мои задачи)')
          break
      }
    });

    
    //


    globalThis.telegramBot.on('callback_query:data', async (ctx) => {
      console.log('answer btns ', ctx.update.callback_query.data)
 
      const text = ctx.update.callback_query.data

      switch (text) {
        case "contacts":
          await ctx.answerCallbackQuery()
          await ctx.reply(
            `📞<b>Руководитель проекта</b>\n8(989)000-00-00\n&#9997;<a href="https://t.me/NikitaMetelev">@NikitaMetelev</a>\n\n` +
            `📞<b>Технический специалист</b>\n8(989)000-00-00\n&#9997;<a href="https://t.me/NikitaMetelev">@NikitaMetelev</a>`,
            { parse_mode: 'HTML' }
          )
          break

        default:
          await ctx.answerCallbackQuery()
          return
      }
    })



    //
  }
  return globalThis.telegramBot;
}

