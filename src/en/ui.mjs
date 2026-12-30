// Написи англійською. runs: український уривок між лапками, тегами чи ${} -> англійський (без кінцевих розділових знаків).
// fix: заміни в коді там, де в англійській інший порядок слів або форми. Збірка зупиниться, якщо якогось уривка тут немає.
export const fix = [
  ["const pl = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? b : c;", "const pl = (n, a, b, c) => n === 1 ? a : c;"],
  ["`Вчиш слова ${LEVELS[lvl()]}.`", "`You are learning ${LEVELS[lvl()]} words.`"],
  ["Усі слова ${lv} уже почато. Тепер уроки їх закріплюють.", "You have started all ${lv} words. Now the lessons make them stick."],
  ["За такого темпу всі слова ${lv} пройдеш приблизно за ", "At this pace you will finish all ${lv} words in about "],
  ["Один урок на день, і всі слова ${lv} пройдеш приблизно за ", "One lesson a day, and you will finish all ${lv} words in about "],
  ["`Усі слова ${LEVELS[lvl()]} вже почато. Обрати новий рівень`", "`You have started all ${LEVELS[lvl()]} words. Choose a new level`", true],
  ["Усі слова ${LEVELS[lvl()]} вже почато. Обрати новий рівень", "You have started all ${LEVELS[lvl()]} words. Choose a new level"],
  ["['1-ша', 10], ['2-га', 7], ['3-тя', 5], ['4-та', 3], ['5-та й далі', 1]", "['1st', 10], ['2nd', 7], ['3rd', 5], ['4th', 3], ['5th and later', 1]"],
  ["Не ${esc(ses.typed)}, а ${w.art}", "Not ${esc(ses.typed)}, but ${w.art}"],
  ["Підказка: слова на <b lang=\"de\">-${m[1]}</b> майже завжди <b lang=\"de\">${w.art}</b>.", "Tip: words ending in <b lang=\"de\">-${m[1]}</b> are almost always <b lang=\"de\">${w.art}</b>."],
  ["`Повторювати вивчене з ${LEVELS[lvl() - 1]}`, `нові слова – лише з ${LEVELS[lvl()]}`", "`Keep reviewing ${LEVELS[lvl() - 1]}`, `new words only from ${LEVELS[lvl()]}`"],
  ["toLocaleDateString('uk'", "toLocaleDateString('en-GB'"], ["toLocaleTimeString('uk'", "toLocaleTimeString('en-GB'"],
  ["${/[а-яіїєґ]/i.test(v) ? '#f-uk' : '#f-de'}", "#f-de", true], ["$(/[а-яіїєґ]/i.test(v) ? '#f-uk' : '#f-de')", "$('#f-de')"],
  ["/ти(ся)?(?=[\\s,]|$)/.test(s) ? 'v' : /(ий|ій|на)(,|$)/.test(s) ? 'a' : 'x'", "/^to /.test(s) ? 'v' : 'x'"], ["split(/[^а-яіїєґ’]+/)", "split(/[^a-z’]+/)"],
  ["href=\"manifest.webmanifest\"", "href=\"manifest-en.webmanifest\""], ["<html lang=\"uk\">", "<html lang=\"en\">"],
  ["Застосунок із картками для вивчення німецьких слів з української. 1638 слів A0–C1 у темах, щоденний урок зі сценою про кота, фраза дня, малюнки, артиклі, приклади й озвучення; картки в двох напрямках, вправи «Напиши», «Артиклі», «Речення», «Диктант», сад слів і налаштування. Кремовий фон, темно-зелені кнопки, кіт на підвіконні. German flashcards", "German flashcards for English speakers: 280 B1 words in topics with examples and audio, a daily lesson with a cat story, a phrase of the day, drills and conjunction practice"]
];
export const topics = { b1job: 'Finding a job', b1work: 'At work', b1docs: 'Papers and offices', b1rent: 'Renting a flat', b1doctor: 'At the doctor’s', b1money: 'Money and shopping', b1road: 'Travel and weather', b1tech: 'Tech and internet', b1food: 'Food and home', b1feel: 'Feelings and people', b1news: 'News and society', b1act: 'Decisions', b1cause: 'Causes and effects', b1link: 'Linking words', b1conj: 'Conjunctions' };
export const aims = { work: 'Work', docs: 'Paperwork and daily life', exam: 'Studies and exams', life: 'Talking and free time' };
export const runs = Object.fromEntries(`
Слівце|Slivtse
Німецькі слова на кожен день: картки, вправи й озвучення українською|German words for every day: flashcards, drills and audio
Браузер не дозволяє зберігати дані, тож після закриття сторінки зміни зникнуть|Your browser does not allow saving data, so your changes will be lost when you close the page
Розділи|Sections
Навчання|Learn
Мої слова|My words
Прогрес|Progress
Налаштування|Settings
Нове слово|New word
Слово українською або німецькою|A word in English or German
наприклад, яблуко або|for example, apple or
Код доступу|Access code
Вводиться один раз. Він захищає твій ліміт перекладів|You enter it once. It protects the translation limit
Перекласти й додати|Translate and add
Заповнити вручну|Fill in by hand
Скасувати|Cancel
Артикль|Article
без|none
Німецькою|German
Українською|English
яблуко|apple
Приклад речення (необов’язково|Example sentence (optional
Переклад прикладу (необов’язково|Translation of the example (optional
Яблуко солодке|The apple is sweet
Картинка (необов’язково|Picture (optional
Вибрати|Choose
Вибрати картинку|Choose a picture
Прибрати|Remove
Зберегти|Save
Вставити код прогресу|Paste a progress code
Код, скопійований у налаштуваннях|The code copied in the settings
Поточний прогрес на цьому пристрої буде замінено|Your current progress on this device will be replaced
Замінити|Replace
Помилка в слові|Report a mistake
Що не так?|What is wrong?
Що не так|What is wrong
переклад|translation
приклад|example
артикль|article
інше|other
Як правильно? (необов’язково|What should it be? (optional
Автор отримає слово й твій коментар, але не твоє ім’я|The author will get the word and your comment, but not your name
Надіслати|Send
слово|word
слова|words
слів|words
день|day
дні|days
днів|days
переказувати (гроші); направляти (до лікаря|-
переказувати (гроші|-
що …, то|-
що …, то …; чим …, тим|-
Усі разом|All together
Складні|Difficult
З інших рівнів|From other levels
У цій темі немає іменників|There are no nouns in this topic
У цій темі немає слів для цієї вправи. Спробуй іншу тему|There are no words for this drill in this topic. Try another topic
У цій темі немає слів із прикладами|There are no words with examples in this topic
Правила тут немає, тож запам’ятовуй разом із кольором|There is no rule here, so remember it together with the colour
Знаю|I know it
Ще раз|Again
На цьому пристрої немає німецького голосу. Його можна додати в налаштуваннях системи|This device has no German voice. You can add one in the system settings
Не вдалося озвучити слово|Could not play the word
сніговик|snowman
Діти ліплять сніговика|The children are building a snowman
свічка|candle
Увечері ми запалюємо свічку|In the evening we light a candle
обіцянка собі (на новий рік|(New Year’s) resolution
Моя обіцянка собі: щодня вчити десять слів|My resolution: to learn ten words every day
серпантин|paper streamer
У кімнаті висить різнокольоровий серпантин|Colourful streamers are hanging in the room
салют, феєрверк|fireworks
Опівночі починається салют|The fireworks start at midnight
цокатися, піднімати келихи|to toast, to clink glasses
Ми піднімаємо келихи за новий рік|We are drinking a toast to the new year
талісман, символ удачі|lucky charm
Свинка – символ удачі|The pig is a lucky charm
новий початок|fresh start
Новий рік – це новий початок|The new year is a fresh start
Гарно зустріти Новий рік|A good start to the New Year
З Новим роком|Happy New Year
Новорічне слово дня|New Year’s word of the day
Послухати|Listen
Вивчено на|Learned:
з|of
Тема|Topic
Вибрати теми|Choose topics
Картинка|Picture
знайди малюнок|find the picture
Напиши|Write
слово німецькою|the German word
Артиклі|Articles
чи|or
Речення|Sentences
встав слово|fill the gap
Диктант|Dictation
почуй і напиши|hear and write
Слово дня|Word of the day
Доброго ранку|Good morning
Доброго дня|Good afternoon
Доброго вечора|Good evening
пн|Mo
вт|Tu
ср|We
чт|Th
пт|Fr
сб|Sa
нд|Su
навчання було|studied
нове|new
нові|new
нових|new
Теми|Topics
Додати слово|Add a word
Вправи|Drills
Сполучники|Conjunctions
Твій тиждень|Your week
Правильних відповідей|Correct answers
повторення|review
Автоматичне озвучення|Automatic audio
Озвучення вимкнено|Audio is off
Озвучення ввімкнено|Audio is on
Виправити останню відповідь|Undo the last answer
Завершити навчання|Finish learning
Завершити|Finish
Повільно|Slowly
Послухати ще раз|Listen again
Який артикль?|Which article?
Який артикль|Which article
Далі|Next
Послухай і вибери картинку|Listen and pick the picture
Вибери картинку|Pick the picture
Твоя відповідь|Your answer
Встав слово|Fill the gap
Правильно|Correct
Слово правильне, а артикль|Right word, wrong article
Запам’ятай|Remember
Німецьке слово|German word
слово з артиклем|word with article
німецьке слово|German word
правильно|correct
Зарахувати|Accept
це теж правильно|this is right too
Перевірити|Check
Не знаю|Don’t know
покажу ще раз|will come again
Показати переклад|Show translation
Вже знаю|I know this
спроба|try
Напиши, що чуєш|Write what you hear
Як це читається|How is this pronounced
Які це букви|Which letters are these
Як це українською|What is this in English
Напиши німецькою|Write it in German
Як це німецькою|What is this in German
Торкнися або змахни в будь-який бік|Tap, or swipe either way
Клавіша|Key
Клавіші: ← знаю, → не знаю|Keys: ← I know it, → don’t know
Клавіша: пробіл – переклад|Key: space – translation
Чудово|Excellent
Добре|Well done
Не здавайся|Don’t give up
З першої спроби|First try
Слова з помилками траплятимуться частіше|Words with mistakes will come up more often
Слова з помилками повернуться вже завтра|Words with mistakes will be back tomorrow
Відсотки цих слів сьогодні вже зросли, далі – завтра: вони додаються раз на день|These words have already gained their percentage today. It grows once a day, so more tomorrow
з 1-ї спроби|first try
спроб|tries
Наступний раунд|Next round
На головну|Home
Нічого не знайдено|Nothing found
Тут поки порожньо. Додай перше слово|It’s empty here for now. Add your first word
Пошук слова|Search for a word
Знайти слово або переклад|Find a word or translation
Порядок|Order
як додано|as added
спершу найслабші|weakest first
спершу найкращі|strongest first
Нове слово, ще не вчили|New word, not studied yet
Повторення сьогодні|Review today
Повторення завтра|Review tomorrow
Повторення через|Review in
Закрити|Close
З німецької|From German
З української|From English
Відповідей|Answers
помилок|mistakes
Вже знаю це слово|I already know this word
Змінити|Edit
Видалити|Delete
поспіль|in a row
Твій сад|Your garden
Кожна рослина – це слово: від насінини до квітки. Торкнися, щоб побачити яке|Every plant is a word, from seed to flower. Tap one to see which
Нові|New
Вчу|Learning
Відповіді за тиждень|Answers this week
Як ростуть відсотки|How the percentage grows
Останні 12 тижнів|Last 12 weeks
Календар навчання за 12 тижнів|Learning calendar for 12 weeks
Темніша клітинка – більше карток за день|A darker square means more cards that day
Найскладніші слова|Hardest words
Поки немає. Тут з’являться слова, у яких були помилки|None yet. Words you got wrong will appear here
Повторити складні|Review difficult words
Рівень|Level
Мова|Language
Українська|Українська
Англійською поки є лише рівень B1. Прогрес для кожної мови окремий, він зберігається|English has only level B1 for now. Each language keeps its own progress
Поки доступний лише рівень B1. Інші додамо згодом|Only level B1 is available for now. More levels will follow
Обери рівень, слова якого хочеш учити: зазвичай це наступний після твого. Прогрес інших рівнів зберігається й чекає|Choose the level whose words you want to learn, usually the one after yours. Progress on other levels is kept
Пройти тест на рівень|Take the level test
Навіщо тобі німецька? Ці теми йдуть першими|Why are you learning German? These topics come first
Вимкнена тема зникає з навчання, списків і саду. Її прогрес зберігається: увімкни тему, і все повернеться. Тут теми обраного рівня|A topic you switch off disappears from learning, lists and the garden. Its progress is kept: switch it on again and everything returns
Слів у раунді|Words per round
Ціль: карток на день|Goal: cards per day
Нових слів на день|New words per day
усі|all
Звук|Sound
Озвучувати слова|Read words aloud
німецьке слово звучить само|the German word plays by itself
Швидкість голосу|Voice speed
повільно|slow
звичайно|normal
швидко|fast
Голос|Voice
Послухати приклад|Play a sample
Цей браузер не вміє озвучувати слова|This browser can’t read words aloud
Вигляд|Appearance
світлий|light
темний|dark
як у системі|system
Кіт на підвіконні дивиться на німецьке містечко за вікном|A cat on the windowsill looks at a German town outside
Кіт на картці|Cat on the card
радіє правильним відповідям|happy about correct answers
Вібрація|Vibration
легкий відгук після відповіді|a light buzz after each answer
Іконка на головний екран|Add icon to home screen
Хмара|Cloud:
Зберегти зараз|Save now
Мій прогрес|My progress
Код прогресу допоможе перенести навчання в інший браузер або зберегти копію. Власні фото до слів у нього не входять|A progress code lets you move to another browser or keep a backup. Your own photos are not included
Скопіювати код|Copy code
Вставити код|Paste code
Почати спочатку|Start over
уже є в наборі. Додано до твого навчання|is already in the set. Added to your learning
Тут усі слова тобі вже знайомі|You already know all the words here
уже знайоме|marked as known
Тест|Test
до|up to
Завершити тест|Finish the test
Що означає це слово|What does this word mean
Ти знаєш майже все, що ми спитали. Лишаються рідкісні слова|You know almost everything we asked. Only rare words are left
Слова|Words
ти вже добре знаєш|you already know well
Саме тут починаються незнайомі слова|This is where unknown words begin
Візьмемо найпотрібніші слова й від них підемо далі|We will start with the most useful words
Починаємо зі слів|Starting with
Знайомі слова|Known words
не вчитимемо з нуля: вони прийдуть за тиждень на перевірку|will come back in a week for a check
Незнайомі|Unknown words
підуть у перші раунди|will be in the first rounds
Оцінка приблизна: тест перевіряє лише словник, а не граматику й розмову|This is an estimate: the test checks vocabulary only
Почати з|Start with
Обрати рівень самостійно|Choose the level yourself
З нуля|From zero
ще нічого не знаю|I know nothing yet
вітаюся, знаю цифри й кольори|greetings, numbers and colours
знаю основи|I know the basics
розумію прості фрази|I understand simple phrases
порозуміюся в щоденних справах|I manage everyday matters
і вище|and above
говорю вільно, але бракує слів|I speak freely but lack words
Який у тебе рівень?|What is your level?
Який у тебе рівень|What is your level
Привіт! Який у тебе рівень німецької|Hi! What is your level of German
Слів стало|There are now this many words:
від A0 до C1. Вкажи рівень, і нові слова будуть саме для тебе. Твій прогрес лишається|from A0 to C1. Your progress is kept
Це «Слівце»: німецькі слова на кожен день. Під твій рівень підберемо, з чого почати|This is Slivtse: German words for every day
вчитимеш слова|you will learn
Не знаю – пройти тест на 2&nbsp;хвилини|Not sure – take a 2-minute test
Пізніше|Later
Навіщо тобі німецька|Why are you learning German
Ці теми підуть першими. Можна вибрати кілька або пропустити, а змінити будь-коли в налаштуваннях|These topics will come first. Pick several or skip this. You can change it any time in the settings
Скільки карток на день|How many cards a day
Почати|Start
Пройдено речень|Sentences done
Завершити вправу|Finish the drill
разом|both
Помилка в реченні|Report a mistake in the sentence
Встав сполучник|Fill in the conjunction
Засвоєно речень|Sentences mastered
Повтори правила|Review the rules
Повернути|Undo
Не вдалося відкрити картинку. Спробуй JPG або|Could not open the picture. Try JPG or
вже є у списку|is already in your list
Не впізнаю такого слова. Перевір написання|I don’t recognise this word. Check the spelling
Ліміт перекладів на цей місяць вичерпано. Слово можна додати вручну|This month’s translations are used up. You can add the word by hand
Зараз забагато запитів. Спробуй за хвилину|Too many requests right now. Try again in a minute
Напиши одне слово або коротку фразу|Write one word or a short phrase
Введи код доступу|Enter the access code
Перекладаю|Translating
Код не підходить. Перевір його|The code is wrong. Please check it
Не вдалося перекласти. Перевір інтернет і спробуй ще раз|Could not translate. Check your connection and try again
Додано|Added
Редагувати слово|Edit word
Впиши німецьке слово|Enter the German word
Впиши переклад|Enter the translation
Таке слово вже є у списку|This word is already in your list
У браузері не вистачає місця для цієї картинки. Прибери її або вибери іншу|The browser has no room for this picture. Remove it or choose another one
Зміни збережено|Changes saved
Слово додано|Word added
Напиши, що не так|Tell us what is wrong
Дякуємо! Перевіримо|Thank you! We will check
це речення|this sentence
це слово|this word
Сьогодні вже багато повідомлень. Спробуй завтра|Too many reports today. Try again tomorrow
Не вдалося надіслати. Перевір інтернет і спробуй ще раз|Could not send. Check your connection and try again
Код скопійовано. Збережи його в нотатках або встав в іншому браузері|Code copied. Keep it in your notes or paste it in another browser
Прогрес замінено|Progress replaced
Це не схоже на код прогресу. Скопіюй його повністю|This doesn’t look like a progress code. Copy all of it
Прогрес скинуто|Progress reset
видалено|deleted
Зберігаю|Saving
Збережено о|Saved at
Не вдалося зберегти|Could not save
Прогрес є на цьому пристрої|Your progress is on this device
Хмара Telegram не відповідає. Прогрес збережено на цьому пристрої|The Telegram cloud is not responding. Your progress is saved on this device
Завантажую твій прогрес|Loading your progress
Ця версія Telegram не підтримує хмару. Прогрес є на цьому пристрої|This Telegram version has no cloud. Your progress is on this device
не відповів. Прогрес є на цьому пристрої|did not respond. Your progress is on this device
Ця версія Telegram не вміє додавати іконку|This Telegram version can’t add an icon
Скинути весь прогрес? Слова залишаться|Reset all progress? The words will stay
Скинути|Reset
Скинути відсотки|Reset percentages
Почати з самого початку|Start from the very beginning
Зітре прогрес, налаштування й власні слова. Кіт знову привітається й запитає твій рівень|This erases your progress, settings and own words. The cat will greet you again
Стерти прогрес, налаштування й власні слова та почати з вибору рівня?|Erase progress, settings and own words and start from the beginning?
Стерти прогрес, налаштування й власні слова та почати з вибору рівня|Erase progress, settings and own words and start from the beginning
Стерти все|Erase all
Усе стерто, починаємо з початку|Everything erased, starting afresh
Залиш хоча б одну тему|Keep at least one topic
Вставити в речення|Use in sentences
До сполучників|Back to conjunctions
Вивчити переклад|Learn the meanings
Повторити картки|Review the cards
Спершу картки з перекладом і прикладом, потім ті самі сполучники в реченнях|First cards with the meaning and an example, then the same conjunctions in sentences
Усі сполучники вже знайомі. Тепер закріплюй їх у реченнях|You have met all the conjunctions. Now practise them in sentences
Відкрито речень|Sentences unlocked
Решта відкриється після карток|The rest unlock after the cards
Речень|Sentences
Картки|Cards
слово й переклад|word and meaning
тиждень|week
тижні|weeks
тижнів|weeks
місяць|month
місяці|months
місяців|months
два роки|two years
Без занять пам’ять слабшає. Один урок – і слова почнуть повертатися|Without practice memory fades. One lesson, and the words start coming back
міцно|firm
вчу|learning
Ти вже пам’ятаєш приблизно|You already remember about
На всіх рівнях ти пам’ятаєш приблизно|On all levels you remember about
Попереду рівень|Coming up: level
Продовжити урок|Continue the lesson
пройдено|done
нове слово|new word
нові слова|new words
нових слів|new words
на повторення|to review
сцена|scene
Ще один урок|Another lesson
Урок дня|Lesson of the day
хвилина|minute
хвилини|minutes
хвилин|minutes
Це вже звичка|That’s a habit now
Так тримати|Keep it up
Вправи за темою|Drills by topic
на сьогодні все|done for today
сьогодні|today
пам’ятаєш|remembered
слів знаєш міцно|words firmly known
Скільки слів ти пам’ятаєш – це оцінка: вона зважає на твої відповіді й на те, скільки днів минуло відтоді. «Міцно» означає, що слово не забудеться щонайменше тиждень|The number of words you remember is an estimate based on your answers and the days since then. “Firm” means the word will stay with you for at least a week
Міцні|Firm
Якщо забути вже знайоме слово, воно спершу втрачає 10%. За день слово може додати до 10% у кожному напрямку. Слова на 100% повертаються через 2 тижні, а потім через 1, 2 і 4 місяці|If you forget a word you knew, it first loses 10%. A word can gain up to 10% a day in each direction. Words at 100% come back after 2 weeks, then after 1, 2 and 4 months
Фраза дня|Phrase of the day
Дослівно|Literally
А що це насправді|But what does it mean
Насправді|Meaning
Поділитися|Share
Ця фраза вже є серед твоїх слів|This phrase is already among your words
Додати до моїх слів|Add to my words
Попередня|Previous
Наступна|Next
дослівно|literally
а насправді|but it means
Скопійовано. Встав у чат|Copied. Paste it into a chat
Не вдалося поділитися|Could not share
Фраза серед твоїх слів і прийде в найближчому уроці|The phrase is among your words and will come up in your next lesson
Тут немає слів для уроку. Увімкни теми в налаштуваннях|There are no words for a lesson. Switch on some topics in the settings
Майже|Almost
Урок|Lesson
Вийти з уроку|Leave the lesson
Вийти|Leave
Новий вираз|New phrase
Нові букви|New letters
Запам’ятаю|Got it
Що це означає|What does this mean
Склади речення німецькою|Build the sentence in German
Твоє речення|Your sentence
Майже! Слова ті самі, звичний порядок такий|Almost! Same words, but the usual order is
Правильно так|The right answer
Послухати репліку|Listen to this line
Історія кота Слівка|The story of Slivko the cat
Торкнися підкресленого слова, щоб побачити переклад|Tap an underlined word to see its meaning
Завершити урок|Finish the lesson
Урок пройдено|Lesson complete
Урок пройдено, далі буде легше|Lesson complete, it will get easier
повторено|reviewed
одна сцена|one scene
Нові слова|New words
Варто повторити|Worth another look
Далі в історії|Next in the story
Пн|Mo
Вт|Tu
Ср|We
Чт|Th
Пт|Fr
Сб|Sa
Нд|Su
`.trim().split('\n').map(l => l.split('|')));
// сполучники B1: [значення, де стоїть дієслово]
const END = 'the verb goes to the end', INV = 'the verb comes right after it';
export const links = { obwohl: ['although', END], weil: ['because', END], damit: ['so that (purpose)', END], während: ['while', END], bevor: ['before', END], nachdem: ['after', END],
  deshalb: ['that’s why, so', INV], trotzdem: ['nevertheless, anyway', INV], sondern: ['but (rather), after a negation', 'it corrects what was said after “nicht” or “kein”'] };
