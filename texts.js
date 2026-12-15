/* Bot messages in Uzbek (first), English and Russian. Kind words only. */
'use strict';
const T = {
  uz: {
    hello: n => `Salom, ${n}! ❄️ Bu Snow Duel: Yangi yil qor jangi.\n\nOrqaga torting, qo‘yib yuboring, qor to‘pi uchadi. Botga qarshi, bitta telefonda ikki kishi yoki do‘stingiz bilan jonli o‘ynang.`,
    play: '▶️ O‘ynash', challenge: '⚔️ Do‘stni chaqirish', daily: '📅 Kunlik sinov',
    help: 'Buyruqlar:\n/play: o‘yinni ochish\n/duel: guruhda yoki chatda duelga chaqirish\n/top: shu guruhning yil reytingi\n/daily: bugungi qor sinovi\n\nIstalgan chatda @{bot} deb yozing va duel taklifini yuboring.',
    duelGroup: n => `❄️ ${n} qor jangiga chaqiryapti! Birinchi bosgan raqib bo‘ladi.`,
    duelPrivate: 'Do‘stingizni chaqirish uchun pastdagi tugmani bosing va chatni tanlang.',
    duelInline: n => `❄️ ${n} sizni Snow Duel’ga chaqiryapti! Qor to‘pingizni tayyorlang.`,
    join: '⚔️ Duelga kirish',
    inlineT: 'Qor dueliga chaqirish', inlineD: 'Bosing: do‘stingiz bilan jonli qor jangi',
    dailyInlineT: 'Bugungi qor sinovi', dailyMsg: (t, m, md, g) => `📅 ${t}\n❄️ ${m}: ${md}\n🎯 ${g}\n\nBajara olasanmi?`,
    result: (w, l, a, b) => `🏆 ${w} ${l}ni ${a}:${b} hisobida yutdi! Ajoyib jang bo‘ldi ❄️`,
    resultInline: (w, l, a, b) => `❄️ Snow Duel: ${w} ${a}:${b} ${l}\n🏆 ${w} yutdi! Yana bir bor?`,
    rematch: '🔁 Yana bir bor',
    top: (y) => `🏆 Shu guruhning ${y}-yil reytingi`, topEmpty: 'Bu guruhda hali duel bo‘lmagan. /duel bilan boshlang!', w: 'g‘', l: 'm',
    groupOnly: 'Bu buyruq guruhlarda ishlaydi.',
    storyFoot: 'Snow Duel’da o‘ynash'
  },
  en: {
    hello: n => `Hi, ${n}! ❄️ This is Snow Duel, a New Year snowball fight.\n\nPull back, let go, and your snowball flies. Play the bot, two players on one phone, or a friend live.`,
    play: '▶️ Play', challenge: '⚔️ Challenge a friend', daily: '📅 Daily challenge',
    help: 'Commands:\n/play: open the game\n/duel: challenge someone in a group or chat\n/top: this group’s leaderboard for the year\n/daily: today’s snow challenge\n\nType @{bot} in any chat to send a duel invite.',
    duelGroup: n => `❄️ ${n} wants a snowball fight! The first to tap is the rival.`,
    duelPrivate: 'Tap the button below and pick a chat to challenge a friend.',
    duelInline: n => `❄️ ${n} challenges you to Snow Duel! Get your snowball ready.`,
    join: '⚔️ Join the duel',
    inlineT: 'Challenge to a snow duel', inlineD: 'Tap: a live snowball fight with your friend',
    dailyInlineT: 'Today’s snow challenge', dailyMsg: (t, m, md, g) => `📅 ${t}\n❄️ ${m}: ${md}\n🎯 ${g}\n\nCan you do it?`,
    result: (w, l, a, b) => `🏆 ${w} beat ${l} ${a}:${b}! What a fight ❄️`,
    resultInline: (w, l, a, b) => `❄️ Snow Duel: ${w} ${a}:${b} ${l}\n🏆 ${w} won! Rematch?`,
    rematch: '🔁 Rematch',
    top: (y) => `🏆 This group’s leaderboard for ${y}`, topEmpty: 'No duels in this group yet. Start one with /duel!', w: 'W', l: 'L',
    groupOnly: 'This command works in groups.',
    storyFoot: 'Play Snow Duel'
  },
  ru: {
    hello: n => `Привет, ${n}! ❄️ Это Snow Duel, новогодняя битва снежками.\n\nОттяни назад, отпусти, и снежок полетит. Играй с ботом, вдвоём на одном телефоне или с другом онлайн.`,
    play: '▶️ Играть', challenge: '⚔️ Вызвать друга', daily: '📅 Вызов дня',
    help: 'Команды:\n/play: открыть игру\n/duel: вызвать на дуэль в группе или чате\n/top: рейтинг группы за год\n/daily: снежный вызов дня\n\nНапиши @{bot} в любом чате, чтобы отправить вызов.',
    duelGroup: n => `❄️ ${n} зовёт на битву снежками! Кто первый нажмёт, тот соперник.`,
    duelPrivate: 'Нажми кнопку ниже и выбери чат, чтобы вызвать друга.',
    duelInline: n => `❄️ ${n} вызывает тебя на Snow Duel! Лепи снежок.`,
    join: '⚔️ Принять вызов',
    inlineT: 'Вызвать на снежную дуэль', inlineD: 'Нажми: живая битва снежками с другом',
    dailyInlineT: 'Снежный вызов дня', dailyMsg: (t, m, md, g) => `📅 ${t}\n❄️ ${m}: ${md}\n🎯 ${g}\n\nСможешь?`,
    result: (w, l, a, b) => `🏆 ${w} победил(а) ${l} со счётом ${a}:${b}! Отличный бой ❄️`,
    resultInline: (w, l, a, b) => `❄️ Snow Duel: ${w} ${a}:${b} ${l}\n🏆 Победа: ${w}! Реванш?`,
    rematch: '🔁 Реванш',
    top: (y) => `🏆 Рейтинг группы за ${y} год`, topEmpty: 'В этой группе ещё не было дуэлей. Начни с /duel!', w: 'П', l: 'П-',
    groupOnly: 'Эта команда работает в группах.',
    storyFoot: 'Играть в Snow Duel'
  }
};
T.ru.l = 'Пор';
T.ru.w = 'Поб';
/* daily reminders, the on/off switch and the owner's numbers */
Object.assign(T.uz, {
  remDaily: (t, m, g) => `❄️ Bugungi qor sinovi tayyor!\n\n📅 ${t}\n✨ ${m}\n🎯 ${g}\n\nBir raund o‘ynab ko‘rasizmi?`,
  remRival: n => `⚔️ ${n} bilan oxirgi jangingiz esingizdami? Qor to‘plari sovib qoldi. Revansh qilamizmi?`,
  remItems: '🎩 Kiyimxonada Yangi yil qalpoqlari, sharflar va qor izlari sizni kutyapti. Bir raund o‘ynab, qor odamingizni bezating!',
  remCount: n => `🎄 Yangi yilgacha ${n} kun qoldi! Bayramdan oldin qor jangiga bir chiqib keling.`,
  remNewYear: '🎆 Yangi yil muborak! Bugun qor jangi uchun eng zo‘r kun.',
  remFriend: '⚔️ Do‘stni chaqirish', remOff: '🔕 Eslatmalarni o‘chirish', remOn: '🔔 Eslatmalarni yoqish',
  offDone: '🔕 Kunlik eslatmalar o‘chirildi. Qayta yoqish uchun /reminders deb yozing.',
  onDone: '🔔 Kunlik eslatmalar yoqildi. Kuniga bir martadan ko‘p yozmayman. O‘chirish uchun /stop.',
  needStart: 'Avval /start bosing, keyin eslatmalarni yoqa olaman.',
  myId: id => `Sizning Telegram ID raqamingiz: ${id}`,
  ownerOnly: 'Bu buyruq faqat o‘yin egasi uchun.',
  stats: c => `📊 Snow Duel statistikasi\n\n▶️ Botda Start bosganlar: ${c.started}\n🎮 Kamida bir marta o‘ynaganlar: ${c.played}\n👥 Jami ko‘rilgan odamlar: ${c.total}\n\n🟢 Bugun: ${c.today} (yangi: ${c.newToday}, o‘ynagan: ${c.playedToday})\n📅 Oxirgi 7 kun: ${c.week}\n🗓 Oxirgi 30 kun: ${c.month}\n⚡ Hozir o‘yinda: ${c.now} · ⚔️ jonli duellar: ${c.duels}\n\n🔔 Eslatma oladi: ${c.remind} · 🔕 o‘chirgan: ${c.off} · ⛔ botni bloklagan: ${c.blocked}\n💾 Saqlash: ${c.store === 'upstash' ? 'Upstash (doimiy)' : 'fayl (server qayta ishga tushganda noldan boshlanadi)'}`,
  remTest: 'Sinov eslatmasi (faqat sizga):'
});
Object.assign(T.en, {
  remDaily: (t, m, g) => `❄️ Today’s snow challenge is ready!\n\n📅 ${t}\n✨ ${m}\n🎯 ${g}\n\nUp for one round?`,
  remRival: n => `⚔️ Remember your last fight with ${n}? The snowballs are getting cold. Rematch?`,
  remItems: '🎩 New Year hats, scarves and snow trails are waiting in the wardrobe. Play a round and dress up your snowman!',
  remCount: n => `🎄 ${n} days until New Year! Time for a snowball fight before the party.`,
  remNewYear: '🎆 Happy New Year! Today is the best day for a snowball fight.',
  remFriend: '⚔️ Challenge a friend', remOff: '🔕 Turn off reminders', remOn: '🔔 Turn on reminders',
  offDone: '🔕 Daily reminders are off. Type /reminders to turn them back on.',
  onDone: '🔔 Daily reminders are on. I write at most once a day. Type /stop to turn them off.',
  needStart: 'Press /start first, then I can turn reminders on.',
  myId: id => `Your Telegram ID is: ${id}`,
  ownerOnly: 'This command is only for the game’s owner.',
  stats: c => `📊 Snow Duel numbers\n\n▶️ Pressed Start in the bot: ${c.started}\n🎮 Played at least once: ${c.played}\n👥 All people seen: ${c.total}\n\n🟢 Today: ${c.today} (new: ${c.newToday}, played: ${c.playedToday})\n📅 Last 7 days: ${c.week}\n🗓 Last 30 days: ${c.month}\n⚡ In the game right now: ${c.now} · ⚔️ live duels: ${c.duels}\n\n🔔 Get reminders: ${c.remind} · 🔕 turned off: ${c.off} · ⛔ blocked the bot: ${c.blocked}\n💾 Saved in: ${c.store === 'upstash' ? 'Upstash (kept for good)' : 'a file (starts from zero when the server restarts)'}`,
  remTest: 'Test reminder (only to you):'
});
Object.assign(T.ru, {
  remDaily: (t, m, g) => `❄️ Снежный вызов дня готов!\n\n📅 ${t}\n✨ ${m}\n🎯 ${g}\n\nСыграем раунд?`,
  remRival: n => `⚔️ Помнишь последний бой с ${n}? Снежки остывают. Реванш?`,
  remItems: '🎩 В гардеробе ждут новогодние шапки, шарфы и снежные следы. Сыграй раунд и наряди своего снеговика!',
  remCount: n => `🎄 До Нового года ${n} дн.! Самое время для битвы снежками.`,
  remNewYear: '🎆 С Новым годом! Сегодня лучший день для битвы снежками.',
  remFriend: '⚔️ Вызвать друга', remOff: '🔕 Выключить напоминания', remOn: '🔔 Включить напоминания',
  offDone: '🔕 Ежедневные напоминания выключены. Напиши /reminders, чтобы включить снова.',
  onDone: '🔔 Ежедневные напоминания включены. Пишу не чаще раза в день. Выключить: /stop.',
  needStart: 'Сначала нажми /start, потом я смогу включить напоминания.',
  myId: id => `Твой Telegram ID: ${id}`,
  ownerOnly: 'Эта команда только для владельца игры.',
  stats: c => `📊 Статистика Snow Duel\n\n▶️ Нажали Start в боте: ${c.started}\n🎮 Сыграли хотя бы раз: ${c.played}\n👥 Всего людей: ${c.total}\n\n🟢 Сегодня: ${c.today} (новых: ${c.newToday}, сыграли: ${c.playedToday})\n📅 За 7 дней: ${c.week}\n🗓 За 30 дней: ${c.month}\n⚡ Сейчас в игре: ${c.now} · ⚔️ живых дуэлей: ${c.duels}\n\n🔔 Получают напоминания: ${c.remind} · 🔕 выключили: ${c.off} · ⛔ заблокировали бота: ${c.blocked}\n💾 Хранилище: ${c.store === 'upstash' ? 'Upstash (навсегда)' : 'файл (обнуляется при перезапуске сервера)'}`,
  remTest: 'Тестовое напоминание (только тебе):'
});
for (const l of ['uz', 'en', 'ru']) T[l].help += { uz: '\n\n/stop: kunlik eslatmalarni o‘chirish\n/reminders: eslatmalarni yoqish', en: '\n\n/stop: turn off daily reminders\n/reminders: turn them back on', ru: '\n\n/stop: выключить напоминания\n/reminders: включить снова' }[l];
/* sharing: snowball walls, group snow fights */
Object.assign(T.uz, {
  wallHit: (n, p, w) => `❄️ ${n} qor odamingizga qor otdi (kuch ${p})!${w ? `\n💌 «${w}»` : ''}`,
  wallPiece: '⛄ Va qor odamingizga yangi bezak qo‘shdi!',
  wallOpen: '🧱 Devorimni ochish',
  fightStart: n => `⚔️ ${n} 24 soatlik guruh qor jangini boshladi!\n\nBosing va jamoaga qo‘shiling: ❄ Ko‘klar yoki 🔥 Qizillar. Har bir o‘yiningiz jamoangizga ochko qo‘shadi.`,
  fightJoin: '⚔️ Jangga qo‘shilish',
  fightInlineT: 'Guruh qor jangi (24 soat)', fightInlineD: 'Hamma ikki jamoaga bo‘linadi, ochkolar qo‘shiladi',
  fightPrivate: 'Guruh qor jangi guruhda boshlanadi. Pastdagi tugmani bosing va guruhni tanlang, yoki botni guruhga qo‘shib /snowfight yozing.',
  fightEnd: (w, a, b, mvp) => w < 0 ? `⚔️ Guruh qor jangi tugadi: durrang ${a}:${b}! Ikkala jamoa ham zo‘r edi ❄️` : `🏆 Guruh qor jangi tugadi! ${w === 0 ? '❄ Ko‘klar' : '🔥 Qizillar'} yutdi, ${a}:${b}.${mvp ? `\n⭐ Eng zo‘r o‘yinchi: ${mvp}` : ''}\n\nYangi jang uchun /snowfight`,
  fightCmd: 'guruh qor jangi (24 soat)'
});
Object.assign(T.en, {
  wallHit: (n, p, w) => `❄️ ${n} threw a snowball at your snowman (power ${p})!${w ? `\n💌 “${w}”` : ''}`,
  wallPiece: '⛄ And added a new piece to your snowman!',
  wallOpen: '🧱 Open my wall',
  fightStart: n => `⚔️ ${n} started a 24-hour group snow fight!\n\nTap to join a team: ❄ Blue or 🔥 Red. Every match you play adds points to your team.`,
  fightJoin: '⚔️ Join the fight',
  fightInlineT: 'Group snow fight (24 hours)', fightInlineD: 'Everyone splits into two teams, scores add up',
  fightPrivate: 'A group snow fight starts in a group. Tap the button below and pick a group, or add the bot to a group and type /snowfight.',
  fightEnd: (w, a, b, mvp) => w < 0 ? `⚔️ The group snow fight is over: a draw, ${a}:${b}! Both teams were great ❄️` : `🏆 The group snow fight is over! ${w === 0 ? '❄ Blue' : '🔥 Red'} won ${a}:${b}.${mvp ? `\n⭐ Best player: ${mvp}` : ''}\n\nNew fight: /snowfight`,
  fightCmd: 'group snow fight (24 hours)'
});
Object.assign(T.ru, {
  wallHit: (n, p, w) => `❄️ ${n} бросил снежок в твоего снеговика (сила ${p})!${w ? `\n💌 «${w}»` : ''}`,
  wallPiece: '⛄ И добавил твоему снеговику новое украшение!',
  wallOpen: '🧱 Открыть мою стену',
  fightStart: n => `⚔️ ${n} начинает групповую снежную битву на 24 часа!\n\nНажми и вступай в команду: ❄ Синие или 🔥 Красные. Каждый матч приносит очки твоей команде.`,
  fightJoin: '⚔️ В бой',
  fightInlineT: 'Групповая снежная битва (24 часа)', fightInlineD: 'Все делятся на две команды, очки складываются',
  fightPrivate: 'Групповая битва начинается в группе. Нажми кнопку ниже и выбери группу, или добавь бота в группу и напиши /snowfight.',
  fightEnd: (w, a, b, mvp) => w < 0 ? `⚔️ Групповая битва окончена: ничья ${a}:${b}! Обе команды молодцы ❄️` : `🏆 Групповая битва окончена! Победили ${w === 0 ? '❄ Синие' : '🔥 Красные'}, ${a}:${b}.${mvp ? `\n⭐ Лучший игрок: ${mvp}` : ''}\n\nНовая битва: /snowfight`,
  fightCmd: 'групповая снежная битва (24 часа)'
});
for (const l of ['uz', 'en', 'ru']) T[l].help += { uz: '\n/snowfight: guruhda 24 soatlik jamoaviy qor jangi', en: '\n/snowfight: a 24-hour team snow fight in a group', ru: '\n/snowfight: командная битва на 24 часа в группе' }[l];
/* chat fun: snowball rally in any chat, daily snow fortune */
Object.assign(T.uz, {
  sbStart: n => `❄️ ${n} bu chatga qor to‘pi otdi!\n\nKim qaytarib otishga jur’at etadi? 👇`,
  sbBack: '❄️ Qaytarib otish', sbPlay: '▶️ Snow Duel o‘ynash',
  sbOver: '❄️ Bu qor jangi tugadi. Yangisini yuboring!',
  sbWait: 'Oxirgi bo‘lib siz otdingiz. Kimdir qaytarib otishini kuting! 😄',
  sbOwn: 'Bu sizning qor to‘pingiz. Do‘stlaringiz qaytarib otishini kuting! 😄',
  sbFlying: 'Qor to‘pi hali havoda... ❄️', sbSomeone: 'qor odam',
  sbFirst: a => `💥 ${a} qor to‘pini ushlab, darhol qaytarib otdi!`,
  sbHit: [
    (a, b) => `💥 ${a} ${b}ning shapkasiga aniq tegizdi!`,
    (a, b) => `💥 ${a} ${b}ning sharfiga tegizdi. Hamma yoq qor!`,
    (a, b) => `💥 Nishonga! ${a} ${b}ning burniga tegizdi.`,
    (a, b) => `💥 ${a} ${b}ga a’lo zarba berdi!`,
    (a, b) => `💥 ${b} o‘girilgan zahoti ${a}ning qor to‘pi tegdi!`
  ],
  sbMiss: [
    (a, b) => `💨 ${a} ${b}ga bir qor parchasi farq bilan tegizolmadi!`,
    (a, b) => `💨 ${b} egilib qoldi, ${a}ning qor to‘pi yonidan uchib o‘tdi.`,
    a => `💨 ${a} juda baland otdi. Qor to‘pi endi tomda.`
  ],
  sbOdd: [
    a => `🐦 ${a}ning qor to‘pi kaptarga tegdi. Kaptar sog‘, faqat hayron.`,
    a => `⛄ ${a} adashib qor odamga tegizdi va undan uzr so‘radi.`,
    a => `🔥 ${a}ning qor to‘pi havoda erib ketdi. Bayram ruhi juda kuchli!`,
    a => `🎄 ${a}ning qor to‘pi archaga ilinib qoldi.`
  ],
  sbToastHit: '💥 Tegdi!', sbToastMiss: '💨 Tegmadi!', sbToastOdd: '😄 Voy!',
  sbRally: (n, lines, best, h, over) => `❄️ Shu chatdagi qor jangi\n🔁 Otishlar: ${n}\n\n${lines.join('\n')}${best ? `\n\n🏆 Eng mergan: ${best} (${h} ta zarba)` : ''}${over ? '\n\n🎉 Qor tugadi! Hammaga rahmat, zo‘r o‘yin bo‘ldi.' : '\n\nNavbat sizda, qaytarib oting 👇'}`,
  sbInlineT: '❄️ Bu chatga qor to‘pi otish', sbInlineD: 'Hamma bir bosishda qaytarib ota oladi',
  sbPrivate: 'Qor to‘plari do‘stlar bilan chatda yaxshi uchadi. Tugmani bosing va chat yoki guruhni tanlang 👇', sbPick: '❄️ Chatni tanlash',
  sbCmd: 'chatga qor to‘pi otish',
  ftCard: (n, f, c, num, p) => `🔮 ${n} uchun bugungi qor fol\n\n✨ ${f}\n\n🎨 Omadli rang: ${c}\n🍀 Omadli raqam: ${num}\n❄️ Bugungi qor to‘pi kuchi: ${p}%\n\nErtaga yangi fol keladi.`,
  ftGet: '🔮 O‘z folingni bilish', ftShare: '📤 Folimni ulashish', ftPlay: '▶️ O‘ynash',
  ftInlineT: '🔮 Bugungi qor folim', ftInlineD: 'Yangi yil uchun iliq fol, har kuni yangisi', ftCmd: 'bugungi Yangi yil foling',
  ftColors: ['muzday ko‘k', 'olcha qizil', 'archa yashil', 'qor oq', 'oltin', 'kumush', 'mandarin rang', 'tungi binafsha'],
  ftList: [
    'Kutgan xabaringiz Yangi yildan oldin keladi.',
    'Hozir kimdir sizni tabassum bilan eslayapti.',
    'Keyingi qor to‘pingiz to‘g‘ri nishonga uchadi.',
    'Bu haftada kichik bir syurpriz yashiringan. Ko‘zingizni ochiq tuting.',
    'Yangi yildan oldin kamida bir marta yuzingiz og‘riguncha kulasiz.',
    'Eski do‘stingiz tez orada sizni eslaydi.',
    'Bugun uzoq vaqtdan beri qoldirib kelayotgan ishni boshlash uchun yaxshi kun.',
    'Yaxshiligingiz sizga qor to‘pidek kattalashib qaytadi.',
    'Issiq choy va yaxshi xabar yo‘lda.',
    'Yutishni kutmagan duelingizda g‘alaba qozonasiz.',
    'Kelasi yil uzoq eslab yuradigan safar olib keladi.',
    'Kimdir sizdan maslahat so‘raydi va bu unga juda yordam beradi.',
    'Omad harakat qilganlarni yaxshi ko‘radi. Yana bitta qor to‘pi oting.',
    'Shu hafta qilgan tilagingiz ushalish ehtimoli katta.',
    'Yangi yil dasturxoningizda kutganingizdan bitta ko‘proq quvnoq yuz bo‘ladi.',
    'Qor sirringizni saqlaydi. Tilak qiling va hech kimga aytmang.'
  ]
});
Object.assign(T.en, {
  sbStart: n => `❄️ ${n} threw a snowball into this chat!\n\nWho’s brave enough to throw it back? 👇`,
  sbBack: '❄️ Throw it back', sbPlay: '▶️ Play Snow Duel',
  sbOver: '❄️ This snowball fight is over. Send a new one!',
  sbWait: 'You threw last. Wait for someone to throw it back! 😄',
  sbOwn: 'This is your snowball. Wait for your friends to throw it back! 😄',
  sbFlying: 'The snowball is still in the air... ❄️', sbSomeone: 'the snowman',
  sbFirst: a => `💥 ${a} caught the snowball and threw it straight back!`,
  sbHit: [
    (a, b) => `💥 ${a} hit ${b} right on the hat!`,
    (a, b) => `💥 ${a} got ${b} in the scarf. Snow everywhere!`,
    (a, b) => `💥 Bullseye! ${a} hit ${b} on the nose.`,
    (a, b) => `💥 ${a} landed a perfect shot on ${b}!`,
    (a, b) => `💥 ${b} turned around just in time to get hit by ${a}!`
  ],
  sbMiss: [
    (a, b) => `💨 ${a} missed ${b} by one snowflake!`,
    (a, b) => `💨 ${b} ducked, and ${a}’s snowball flew right past.`,
    a => `💨 ${a} threw too high. The snowball is on the roof now.`
  ],
  sbOdd: [
    a => `🐦 ${a}’s snowball hit a pigeon. The pigeon is fine, just surprised.`,
    a => `⛄ ${a} hit a snowman by mistake and said sorry to it.`,
    a => `🔥 ${a}’s snowball melted in the air. Too much New Year spirit!`,
    a => `🎄 ${a}’s snowball got stuck in the New Year tree.`
  ],
  sbToastHit: '💥 Hit!', sbToastMiss: '💨 Missed!', sbToastOdd: '😄 Oops!',
  sbRally: (n, lines, best, h, over) => `❄️ Snowball fight in this chat\n🔁 Throws: ${n}\n\n${lines.join('\n')}${best ? `\n\n🏆 Best shot: ${best} (${h} ${h === 1 ? 'hit' : 'hits'})` : ''}${over ? '\n\n🎉 The snow ran out! Good game, everyone.' : '\n\nYour turn, throw it back 👇'}`,
  sbInlineT: '❄️ Throw a snowball into this chat', sbInlineD: 'Everyone can throw it back with one tap',
  sbPrivate: 'Snowballs fly best in a chat with friends. Tap the button and pick a chat or group 👇', sbPick: '❄️ Pick a chat',
  sbCmd: 'throw a snowball into a chat',
  ftCard: (n, f, c, num, p) => `🔮 ${n}’s snow fortune for today\n\n✨ ${f}\n\n🎨 Lucky color: ${c}\n🍀 Lucky number: ${num}\n❄️ Snowball power today: ${p}%\n\nA new fortune comes tomorrow.`,
  ftGet: '🔮 Get your own fortune', ftShare: '📤 Share my fortune', ftPlay: '▶️ Play',
  ftInlineT: '🔮 My snow fortune for today', ftInlineD: 'A kind New Year fortune, new every day', ftCmd: 'your New Year fortune for today',
  ftColors: ['icy blue', 'cranberry red', 'pine green', 'snow white', 'golden', 'silver', 'tangerine orange', 'night purple'],
  ftList: [
    'A message you’ve been waiting for will come before New Year.',
    'Someone is thinking about you with a smile right now.',
    'Your next snowball will fly straight and true.',
    'A small surprise is hiding in this week. Keep your eyes open.',
    'You’ll laugh until your cheeks hurt at least once before New Year.',
    'An old friend will remember you soon.',
    'Today is a good day to start the thing you keep putting off.',
    'Your kindness will come back to you, bigger, like a snowball rolling downhill.',
    'A warm cup of tea and good news are on their way.',
    'You’ll win a duel you didn’t expect to win.',
    'Next year brings a trip you’ll remember for a long time.',
    'Someone will ask for your advice, and it will really help them.',
    'Luck likes people who try. Throw one more snowball.',
    'A wish you make this week has a good chance to come true.',
    'Your New Year table will have one more happy face than you expect.',
    'The snow keeps your secret safe. Make a wish and tell no one.'
  ]
});
Object.assign(T.ru, {
  sbStart: n => `❄️ ${n} запускает снежок в этот чат!\n\nКто рискнёт бросить обратно? 👇`,
  sbBack: '❄️ Бросить обратно', sbPlay: '▶️ Играть в Snow Duel',
  sbOver: '❄️ Эта битва закончилась. Отправь новый снежок!',
  sbWait: 'Последний бросок твой. Подожди, пока кто-то бросит обратно! 😄',
  sbOwn: 'Это твой снежок. Подожди, пока друзья бросят его обратно! 😄',
  sbFlying: 'Снежок ещё летит... ❄️', sbSomeone: 'снеговик',
  sbFirst: a => `💥 ${a} ловит снежок и сразу бросает обратно!`,
  sbHit: [
    (a, b) => `💥 ${a} → ${b}: прямо в шапку!`,
    (a, b) => `💥 ${a} → ${b}: точно в шарф, снег повсюду!`,
    (a, b) => `💥 ${a} → ${b}: в яблочко, прямо в нос!`,
    (a, b) => `💥 ${a} → ${b}: идеальный бросок!`,
    (a, b) => `💥 ${a} → ${b}: попадание со спины!`
  ],
  sbMiss: [
    (a, b) => `💨 ${a} → ${b}: мимо на одну снежинку!`,
    (a, b) => `💨 ${a} → ${b}: ловкий уклон, снежок пролетает мимо.`,
    a => `💨 ${a}: слишком высоко, снежок теперь на крыше.`
  ],
  sbOdd: [
    a => `🐦 ${a}: снежок попадает в голубя. Голубь цел, просто удивлён.`,
    a => `⛄ ${a}: снежок попадает в снеговика. Придётся извиниться.`,
    a => `🔥 ${a}: снежок тает в воздухе. Слишком много новогоднего настроения!`,
    a => `🎄 ${a}: снежок застревает в ёлке.`
  ],
  sbToastHit: '💥 Попадание!', sbToastMiss: '💨 Мимо!', sbToastOdd: '😄 Упс!',
  sbRally: (n, lines, best, h, over) => `❄️ Битва снежками в этом чате\n🔁 Бросков: ${n}\n\n${lines.join('\n')}${best ? `\n\n🏆 Самый меткий: ${best} (попаданий: ${h})` : ''}${over ? '\n\n🎉 Снег закончился! Спасибо всем, было здорово.' : '\n\nТвоя очередь, бросай обратно 👇'}`,
  sbInlineT: '❄️ Бросить снежок в этот чат', sbInlineD: 'Каждый может бросить обратно одним нажатием',
  sbPrivate: 'Снежки лучше летают в чате с друзьями. Нажми кнопку и выбери чат или группу 👇', sbPick: '❄️ Выбрать чат',
  sbCmd: 'бросить снежок в чат',
  ftCard: (n, f, c, num, p) => `🔮 Снежное предсказание на сегодня: ${n}\n\n✨ ${f}\n\n🎨 Счастливый цвет: ${c}\n🍀 Счастливое число: ${num}\n❄️ Сила снежка сегодня: ${p}%\n\nНовое предсказание завтра.`,
  ftGet: '🔮 Узнать своё предсказание', ftShare: '📤 Поделиться предсказанием', ftPlay: '▶️ Играть',
  ftInlineT: '🔮 Моё снежное предсказание на сегодня', ftInlineD: 'Доброе новогоднее предсказание, каждый день новое', ftCmd: 'новогоднее предсказание на сегодня',
  ftColors: ['ледяной голубой', 'клюквенный красный', 'еловый зелёный', 'снежно-белый', 'золотой', 'серебряный', 'мандариновый', 'ночной фиолетовый'],
  ftList: [
    'Сообщение, которого ты ждёшь, придёт ещё до Нового года.',
    'Кто-то прямо сейчас вспоминает тебя с улыбкой.',
    'Твой следующий снежок полетит точно в цель.',
    'На этой неделе спрятан маленький сюрприз. Смотри внимательно.',
    'До Нового года ты хотя бы раз будешь смеяться до слёз.',
    'Старый друг скоро о тебе вспомнит.',
    'Сегодня хороший день, чтобы начать то, что давно откладываешь.',
    'Твоя доброта вернётся к тебе, как снежный ком, только больше.',
    'Тёплый чай и хорошие новости уже в пути.',
    'Ты выиграешь дуэль, в которой не ждёшь победы.',
    'Следующий год принесёт поездку, которую ты долго будешь вспоминать.',
    'Кто-то попросит у тебя совета, и это очень поможет.',
    'Удача любит тех, кто пробует. Брось ещё один снежок.',
    'Желание, загаданное на этой неделе, имеет все шансы сбыться.',
    'За новогодним столом будет на одно счастливое лицо больше, чем ты ждёшь.',
    'Снег сохранит твой секрет. Загадай желание и никому не говори.'
  ]
});
for (const l of ['uz', 'en', 'ru']) T[l].help += { uz: '\n/snowball: istalgan chatga qor to‘pi otish\n/fortune: bugungi Yangi yil foling', en: '\n/snowball: throw a snowball into any chat\n/fortune: your New Year fortune for today', ru: '\n/snowball: бросить снежок в любой чат\n/fortune: новогоднее предсказание на сегодня' }[l];
for (const [l, tip] of [['uz', '\n\n🎁 Yangi: /fortune bugungi qor folingizni ko‘rsatadi, /snowball esa istalgan chatga qor to‘pi otadi.'], ['en', '\n\n🎁 New: /fortune shows your snow fortune for today, and /snowball throws a snowball into any chat.'], ['ru', '\n\n🎁 Новое: /fortune покажет снежное предсказание на сегодня, а /snowball бросит снежок в любой чат.']]) { const h = T[l].hello; T[l].hello = n => h(n) + tip; }
function lang(code) { code = String(code || '').toLowerCase(); return code.startsWith('ru') || code === 'be' || code === 'kk' ? 'ru' : code.startsWith('en') ? 'en' : 'uz'; }
function tx(l) { return T[l] || T.en; }
module.exports = { T, lang, tx };
