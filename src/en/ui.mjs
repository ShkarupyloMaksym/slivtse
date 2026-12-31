// Написи англійською. runs: український уривок між лапками, тегами чи ${} -> англійський (без кінцевих розділових знаків).
// fix: заміни в коді там, де в англійській інший порядок слів або форми. Збірка зупиниться, якщо якогось уривка тут немає.
export const fix = [
  ["const pl = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? b : c;", "const pl = (n, a, b, c) => n === 1 ? a : c;"],
  ["Підказка: слова на <b lang=\"de\">-${m[1]}</b> майже завжди <b lang=\"de\">${w.art}</b>.", "Tip: words ending in <b lang=\"de\">-${m[1]}</b> are almost always <b lang=\"de\">${w.art}</b>."],
  ["`Повторювати вивчене з ${LEVELS[lvl() - 1]}`, `нові слова – лише з ${LEVELS[lvl()]}`", "`Keep reviewing ${LEVELS[lvl() - 1]}`, `new words only from ${LEVELS[lvl()]}`"],
  ["toLocaleDateString('uk'", "toLocaleDateString('en-GB'"], ["toLocaleTimeString('uk'", "toLocaleTimeString('en-GB'"],
  ["${/[а-яіїєґ]/i.test(v) ? '#f-uk' : '#f-de'}", "#f-de", true], ["$(/[а-яіїєґ]/i.test(v) ? '#f-uk' : '#f-de')", "$('#f-de')"],
  ["/ти(ся)?(?=[\\s,]|$)/.test(s) ? 'v' : /(ий|ій|на)(,|$)/.test(s) ? 'a' : 'x'", "/^to /.test(s) ? 'v' : 'x'"], ["split(/[^а-яіїєґ’]+/)", "split(/[^a-z’]+/)"],
  ["href=\"manifest.webmanifest\"", "href=\"manifest-en.webmanifest\""], ["<html lang=\"uk\">", "<html lang=\"en\">"],
  ["`Іспит ${LEVELS[lvl()]}`", "`${LEVELS[lvl()]} exam`"], ["`Іспит ${l} складено`", "`${l} exam passed`"], ["`Рівень ${l} пройдено`", "`Level ${l} finished`"], ["`Рівень ${l} складено!`", "`Level ${l} passed!`"],
  ["`Попереду ${[a && lessonsOf(a), b && tests].filter(Boolean).join(' і ')}. ${opt('pace') === 1 ? 'По одному' : `По ${opt('pace')}`} на день – і закінчиш ${finishDay(left.length)}.`", "`${[a && lessonsOf(a), b && tests].filter(Boolean).join(' and ')} to go. ${opt('pace') === 1 ? 'One' : opt('pace')} a day, and you finish on ${finishDay(left.length)}.`"],
  ["`Так ти закінчиш ${LEVELS[lvl()]} ${finishDay(left)}.`", "`This way you finish ${LEVELS[lvl()]} on ${finishDay(left)}.`"],
  ["`Ще ${words(more)} ${pl(more, 'чекає', 'чекають', 'чекають')} на повторення.`", "`${words(more)} still to review.`"],
  ["content=\"uk_UA\"", "content=\"en_GB\""], ["content=\"https://slivtse.pages.dev/\"", "content=\"https://slivtse.pages.dev/en.html\""],
];
export const topics = { b1job: 'Finding a job', b1work: 'At work', b1docs: 'Papers and offices', b1rent: 'Renting a flat', b1doctor: 'At the doctor’s', b1money: 'Money and shopping', b1road: 'Travel and weather', b1tech: 'Tech and internet', b1food: 'Food and home', b1feel: 'Feelings and people', b1news: 'News and society', b1act: 'Decisions', b1cause: 'Causes and effects', b1link: 'Linking words', b1conj: 'Conjunctions', b1env: 'Environment', b1media: 'Film and media', b1hotel: 'Travel and hotels', b1char: 'What are you like?', b1cook: 'Cooking and eating out', b1verb: 'Useful verbs', b1core: 'Core words 1', b1core2: 'Core words 2', b1core3: 'Core words 3', b1link2: 'Words for talking 1', b1link3: 'Words for talking 2', b1noun: 'Key ideas 1', b1noun2: 'Key ideas 2', b1adj: 'What is he like?', b1adj2: 'What is it like?', b1house: 'Things at home', b1office: 'Office and pay', b1people: 'People around you', b1body: 'Body and hospital', b1town: 'In town', b1digital: 'Computer and phone', b1school: 'School and courses', b1food2: 'Kitchen and café', b1free: 'Games, parties, sport', b1nature: 'Nature and animals', b1society: 'State and people', b1do: 'Everyday verbs 1', b1do2: 'Everyday verbs 2', b1do3: 'Everyday verbs 3', b1do4: 'Everyday verbs 4', b1do5: 'Everyday verbs 5', b1do6: 'Everyday verbs 6' };
export const aims = { work: 'Work', docs: 'Paperwork and daily life', exam: 'Studies and exams', life: 'Talking and free time' };
export const runs = Object.fromEntries(`
Запас учителя на цей тиждень|Teacher’s allowance left this week
Торкнися підкресленого, щоб побачити переклад|Tap an underlined word to see its translation
Послухати текст|Listen to the text
Зарахувати|Count it
Листи|Letters
завдання як на іспиті й перевірка|exam-style tasks, checked for you
Свій текст|Your own text
урок зі слів, які в ньому є|a lesson made of the words in it
З учителем|With the teacher
Код для вчителя|Code for the teacher
є|set
немає|not set
Правило з твоєї помилки|A rule from your mistake
Запас учителя на цей тиждень вичерпано. У понеділок буде новий|The teacher has used up this week’s allowance. There will be a new one on Monday
Тут поки немає відповіді німецькою на це завдання|There is no answer in German to this task yet
Учитель не відповів. Перевір інтернет і спробуй ще раз|The teacher did not answer. Check your internet connection and try again
Учитель пояснює помилки, перевіряє листи й перекладає слова. Він працює на платному штучному інтелекті, тому потрібен код: його дає власник застосунку|The teacher explains mistakes, checks letters and translates words. It runs on paid AI, so you need a code: the owner of the app gives it out
Чому|Why
Дивлюся на твою відповідь|Looking at your answer
Твоє речення без помилки|Your sentence without the mistake
Завтра це правило повернеться в уроці|This rule comes back in tomorrow’s lesson
Завдання виконано|Task completed
Побудова тексту|Structure
Граматика й правопис|Grammar and spelling
Завдання такі, як на іспитах Goethe, telc і DTZ. Учитель поставить бали, пояснить помилки й порадить слова|Tasks like those in the Goethe, telc and DTZ exams. The teacher gives you marks, explains your mistakes and suggests words
приблизно|about
чернетка|draft
Залік – від|Pass mark:
Оцінка приблизна: штучний інтелект може помилятися|The mark is approximate: AI can make mistakes
Переклад завдання|Translate the task
Твій лист німецькою|Your letter in German
Учитель читає. Це триває до хвилини|The teacher is reading. This takes up to a minute
Перевіряю|Checking
Лист прочитає штучний інтелект, тож не пиши справжніх адрес і номерів|An AI will read your letter, so do not write real addresses or numbers
На іспиті це був би залік|This would pass the exam
До заліку ще трохи|Not quite a pass yet
Що додасть найбільше балів|What would bring the most points
Твій лист|Your letter
Виправлення|Corrections
Два правила з цього листа повернуться|Two rules from this letter will come back
Одне правило з цього листа повернеться|One rule from this letter will come back
в найближчих уроках|in your next lessons
Слова для цієї теми|Words for this topic
Додати до моїх уроків|Add to my lessons
Виправити й перевірити ще раз|Correct it and check again
Напиши ще трохи: треба приблизно|Write a little more, you need about
Лист перевірено. Відповідь чекає в «Листах|Your letter has been checked. The answer is waiting in “Letters
додано. Вони прийдуть у найближчих уроках|added. They will come up in your next lessons
Почати урок|Start the lesson
Вибери хоча б одне слово|Choose at least one word
Встав текст німецькою: лист, новину чи сторінку книжки. Знайдемо нові для тебе слова й зробимо з них урок|Paste a text in German: a letter, a news story or a page of a book. We will find the words that are new to you and make a lesson out of them
Текст німецькою|Text in German
Знайти слова|Find words
Нових слів тут немає: увесь текст тобі під силу|There are no new words here: you can handle the whole text
Знайомих слів|Words you know
Є в наборі|In the word list
Нові картки|New cards
Учитель вибирає й перекладає решту слів|The teacher is choosing and translating the rest
Перекласти решту слів|Translate the rest
Інший текст|Another text
Встав хоча б одне речення німецькою|Paste at least one sentence in German
Запас перекладів на цей тиждень вичерпано. Слово можна додати вручну|This week’s translations are used up. You can add the word by hand
менше|fewer
знайоме|known
знайомі|known
знайомих|known
Усі слова цього рівня вже переглянуто|You have already gone through all the words of this level
Шлях став коротшим|Your path got shorter
Було|There were
а лишилося|now there are
Знайомі слова прибрано з уроків|The words you know are out of your lessons
Ці слова чекають на тебе в уроках|These words are waiting for you in the lessons
Знайомі слова ми ще перевіримо: по кілька на день, перші – за два тижні. Якщо слово забулося, воно повернеться в навчання|We will still check the words you know: a few a day, the first ones in two weeks. If you have forgotten one, it comes back into your lessons
Дивитися далі|Keep going
Знаєш це слово|Do you know this word
Ні, не знаю|No, I don’t know it
Усе ж знаю|I do know it
Відповідай швидко: переклад побачиш одразу після відповіді|Answer quickly: you will see the translation right after your answer
Частину слів уже знаєш|Know some of these words already
Прибери їх, і шлях стане коротшим|Clear them out and your path gets shorter
усе знайоме|all known
Прибрати знайомі слова|Clear out words you know
Для цього запису ще немає, а голосу на пристрої теж|There is no recording for this yet and no voice on this device
лише в однині|singular only
лише в множині|plural only
множина|plural
Напиши речення, яке чуєш|Write the sentence you hear
Зараз не можу слухати|I can’t listen right now
жіночий|female
чоловічий|male
У діалогах кожен герой говорить своїм голосом|In dialogues every character has their own voice
Голос зараз недоступний, тож замість слуху – звичайні вправи|The voice is not available right now, so here are regular exercises instead
Послухай. Що це означає|Listen. What does it mean
Склади речення, яке чуєш|Build the sentence you hear
Речення німецькою|Sentence in German
речення німецькою|a sentence in German
Показати слова|Show the words
Є неточність|Not quite
Дрібниця: зверни увагу на підкреслене|A small thing: look at the underlined part
Можна й так|You can also say
Напиши речення німецькою|Write the sentence in German
Пропущене слово|Missing word
слово в потрібній формі|the word in the right form
Впиши слово|Type the missing word
Слово те, а форма інша|Right word, different form
Напиши речення|Write the sentence
переклади з української|translate from English
Писати цілі речення|Write whole sentences
в уроках, коли слово вже знайоме|in lessons, once you know the word
Завдання|Task
Оцінка приблизна: тест перевіряє лише слова|The result is approximate: the test only checks words
Не знаю – пройти тест на 2&nbsp;хвилини|Not sure – take a 2&nbsp;minute test
Торкайся слів або тягни їх сюди|Tap the words or drag them here
не на місці|out of place
Усі теми|All topics
урок|lesson
уроки|lessons
уроків|lessons
Фінал рівня|Finish line
Контрольна|Test
Голос не відповідає. Перевір звук на пристрої або спробуй інший браузер|The voice is not responding. Check the sound on your device or try another browser
Я|Me
питання|question
питань|questions
Складено на|Passed with
а треба|you need
за весь рівень|on the whole level
за розділом|on this section
Пройдено|Done
Продовжити|Continue
Перевір увесь рівень|Check the whole level
Перевір розділ|Check this section
Від|From
зараховано. Помилки підуть у повторення|and it counts. Mistakes go to review
Повторення уроку|Lesson review
і|and
на повторення|to review
діалог|a dialogue
близько|about
хв|min
Перейти до|Go to
Повторити слова|Review words
контрольна|test
контрольні|tests
контрольних|tests
Усі теми вимкнено. Увімкни хоча б одну, і тут з’являться уроки|All topics are off. Switch on at least one and lessons will appear here
Увесь шлях пройдено. Слова далі повертатимуться на повторення|You have finished the whole path. Your words will keep coming back for review
Можна йти далі. Вивчене приходитиме на повторення|You can move on. What you know will keep coming back for review
Повторюй, щоб слова не забулися|Keep reviewing so the words stick
Днів поспіль|Days in a row
Німецька|German
До мого уроку|To my lesson
з усіх розділів. Від|from all sections. From
іспит складено, і можна йти на наступний рівень|you pass and can move on to the next level
за словами розділу|on the words of this section
переклад, пропуски, а наприкінці цілі речення|translation, gaps and whole sentences at the end
букви й звуки|letters and sounds
розділ зараховано|the section counts as done
наприкінці діалог|dialogue at the end
Найкращий результат|Best result
Ще не вивчені слова теж будуть: знайомі зарахуємо, а незнайомі лишаться в уроках|Words you have not learned yet are included too: the ones you know will count, the rest will stay in the lessons
Пройти ще раз|Do it again
Скласти наперед|Take it early
Прогрес кожного рівня зберігається|Progress on every level is kept
Почни серію сьогодні|Start a streak today
На сьогодні все|All done for today
Сьогодні|Today
Серію зберігає будь-яке заняття за день. Один пропуск на тиждень її не обриває|Any practice during the day keeps the streak. One missed day a week does not break it
Коли урок уже пройдено, а хочеться ще|When the lesson is done and you want more
Повторити|Review
чекає|is waiting
чекають|are waiting
Зараз нічого не чекає|Nothing is waiting right now
Вправа|Exercise
Тема для вправ|Topic for practice
пропуск|gap
Торкнися, щоб побачити переклад|Tap to see the translation
Зарахувати: теж правильно|Count it: also correct
Далі буде легше|It gets easier
Усе правильно з першої спроби|Everything right the first time
з першої спроби|the first time
Готово|Done
на рівні|on level
За темами|By topic
Спершу найслабші|Weakest first
Спершу найкращі|Strongest first
Моє слово|My word
Помилка|Mistake
Ти пам’ятаєш приблизно|You remember about
Зелений|Green
Синій|Blue
Графіт|Graphite
Скільки уроків на день|Lessons a day
Голос і вправи|Voice and practice
без звуку|muted
Перенести прогрес|Transfer progress
Застосунок|App
Це оцінка: вона зважає на твої відповіді й на те, скільки днів минуло відтоді. «Міцно» – слово не забудеться щонайменше тиждень|This is an estimate based on your answers and the days that have passed since. «Solid» means the word will stay with you for at least a week
Кожне слово рівня|Every word of the level
Що темніший квадрат, то краще ти знаєш слово. Торкнися, щоб побачити яке|The darker the square, the better you know the word. Tap one to see which it is
Навіщо тобі німецька? Ці розділи підуть першими|Why do you need German? These sections go first
Що вчити|What to learn
Вимкнений розділ зникає зі шляху й вправ. Його прогрес зберігається|A section you switch off disappears from the path and practice. Its progress is kept
Тло|Background
Колір|Colour
Слів у раунді вправ і повторень в уроці|Words per practice round and reviews per lesson
Мова перекладів|Translation language
Код прогресу|Progress code
Код переносить навчання в інший браузер або зберігає копію. Власні фото до слів у нього не входять|The code moves your learning to another browser or keeps a copy. Your own photos are not included
Скинути прогрес|Reset progress
слова й налаштування лишаться|words and settings stay
зітре прогрес, налаштування й власні слова|erases progress, settings and your own words
Почати заново|Start over
усього до|up to
підуть у перші уроки|will come in the first lessons
Який у тебе рівень німецької|What is your German level
Німецькі слова щодня|German words every day
Нові слова будуть саме для нього. Твій прогрес лишається|New words will match it. Your progress stays
Обери рівень і подивися свій шлях. Урок почнеш, коли захочеш|Look at your path first and start a lesson when you are ready
речення|sentence
речень|sentences
Повторювати поки нічого. Спершу пройди урок|Nothing to review yet. Do a lesson first
Вчити|Learn it
Діалог|Dialogue
Ще раз те, що не вийшло|Once more, what went wrong
Питання|Question
Майже! Звичний порядок такий|Almost! The usual order is
Розділ зараховано|Section done
Ще трохи|Almost there
Вивчене приходитиме на повторення й далі|What you know will keep coming back for review
позаду|is behind you
Для заліку треба|You need
Помилки прийдуть у найближчих уроках, а контрольну можна перескласти будь-коли|Mistakes will come up in the next lessons, and you can retake the test any time
Повторено|Review done
На сьогодні повторювати більше нічого|Nothing more to review today
Завтра ці слова повернуться на повторення|These words will come back tomorrow
іспит|the exam
контрольна за розділом|the section test
вправа|exercise
вправи|exercises
вправ|exercises
Повторити ще|Review more
Німецькі слова від A0 до C1: короткі уроки, контрольні й повторення саме тоді, коли слово починає забуватися|German words for level B1: short lessons, tests and reviews just when a word starts to fade
Слівце – німецькі слова щодня|Slivtse – German words every day
Короткі уроки від A0 до C1, контрольні після кожного розділу й повторення вчасно|Short lessons, a test after every section and reviews on time
Код, скопійований у «Перенести прогрес|The code copied in «Transfer progress
Слівце|Slivtse
Браузер не дозволяє зберігати дані, тож після закриття сторінки зміни зникнуть|Your browser does not allow saving data, so your changes will be lost when you close the page
Розділи|Sections
Навчання|Learn
Мої слова|My words
Прогрес|Progress
Нове слово|New word
Слово українською або німецькою|A word in English or German
наприклад, яблуко або|for example, apple or
Код доступу|Access code
Вводиться один раз. Він захищає твій ліміт перекладів|You enter it once. It protects the translation limit
Перекласти й додати|Translate and add
Заповнити вручну|Fill in by hand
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
Поточний прогрес на цьому пристрої буде замінено|Your current progress on this device will be replaced
Замінити|Replace
Помилка в слові|Report a mistake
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
Автоматичне озвучення|Automatic audio
Озвучення вимкнено|Audio is off
Озвучення ввімкнено|Audio is on
Назад на один крок|Back one step
Повільно|Slowly
Послухати ще раз|Listen again
Який артикль|Which article
Далі|Next
Послухай і вибери картинку|Listen and pick the picture
Вибери картинку|Pick the picture
Встав слово|Fill the gap
Правильно|Correct
Слово правильне, а артикль|Right word, wrong article
Запам’ятай|Remember
Німецьке слово|German word
слово з артиклем|word with article
німецьке слово|German word
правильно|correct
Перевірити|Check
Не знаю|Don’t know
Показати переклад|Show translation
Вже знаю|I know this
Напиши, що чуєш|Write what you hear
Як це читається|How is this pronounced
Які це букви|Which letters are these
Напиши німецькою|Write it in German
Як це німецькою|What is this in German
Клавіші: ← знаю, → не знаю|Keys: ← I know it, → don’t know
Клавіша: пробіл – переклад|Key: space – translation
Чудово|Excellent
Добре|Well done
Слова з помилками траплятимуться частіше|Words with mistakes will come up more often
Слова з помилками повернуться вже завтра|Words with mistakes will be back tomorrow
Наступний раунд|Next round
Нічого не знайдено|Nothing found
Тут поки порожньо. Додай перше слово|It’s empty here for now. Add your first word
Пошук слова|Search for a word
Знайти слово або переклад|Find a word or translation
Порядок|Order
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
Відповіді за тиждень|Answers this week
Останні 12 тижнів|Last 12 weeks
Календар навчання за 12 тижнів|Learning calendar for 12 weeks
Найскладніші слова|Hardest words
Поки немає. Тут з’являться слова, у яких були помилки|None yet. Words you got wrong will appear here
Повторити складні|Review difficult words
Рівень|Level
Мова|Language
Українська|Українська
Англійською поки є лише рівень B1. Прогрес для кожної мови окремий, він зберігається|English has only level B1 for now. Each language keeps its own progress
Пройти тест на рівень|Take the level test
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
Вібрація|Vibration
легкий відгук після відповіді|a light buzz after each answer
Іконка на головний екран|Add icon to home screen
Зберегти зараз|Save now
Скопіювати код|Copy code
Вставити код|Paste code
Почати спочатку|Start over
уже є в наборі. Додано до твого навчання|is already in the set. Added to your learning
Тут усі слова тобі вже знайомі|You already know all the words here
уже знайоме|marked as known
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
Який у тебе рівень|What is your level
Почати|Start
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
міцно|firm
вчу|learning
На всіх рівнях ти пам’ятаєш приблизно|On all levels you remember about
нове слово|new word
нові слова|new words
нових слів|new words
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
Урок|Lesson
Вийти|Leave
Що це означає|What does this mean
Склади речення німецькою|Build the sentence in German
Твоє речення|Your sentence
Правильно так|The right answer
Послухати репліку|Listen to this line
Торкнися підкресленого слова, щоб побачити переклад|Tap an underlined word to see its meaning
Завершити урок|Finish the lesson
Урок пройдено|Lesson complete
Варто повторити|Worth another look
`.trim().split('\n').map(l => l.split('|')));
// сполучники B1: [значення, де стоїть дієслово]
const END = 'the verb goes to the end', INV = 'the verb comes right after it';
export const links = { obwohl: ['although', END], weil: ['because', END], damit: ['so that (purpose)', END], während: ['while', END], bevor: ['before', END], nachdem: ['after', END],
  deshalb: ['that’s why, so', INV], trotzdem: ['nevertheless, anyway', INV], sondern: ['but (rather), after a negation', 'it corrects what was said after “nicht” or “kein”'] };
