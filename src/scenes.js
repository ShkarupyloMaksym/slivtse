/* ---------- історія кота Слівка: діалог наприкінці розділу ---------- */
// # рівень | назва | слова рівня, які варто вивчити перед сценою. Далі репліки: S – Слівко, M – його подруга Міла, інші – з емодзі.
// [слово|переклад] можна натиснути. Рядок «?» – питання, перша відповідь правильна.
const SCENES = `
# A0 | Перше «привіт» | Hallo, Ich heiße, Ich komme aus
S: [Hallo|привіт]! [Ich heiße|мене звати] Slivko.
M: Hallo, Slivko! Ich heiße Mila.
S: [Ich komme aus|я з] der Ukraine. [Und du?|а ти?]
M: Ich komme aus Köln.
? Звідки Міла? | З Кельна | З України | З Берліна
# A0 | Добрий ранок | Guten Morgen, danke, Mir geht es gut
👵 Oma Inge: [Guten Morgen|доброго ранку], Slivko!
S: Guten Morgen! [Wie geht’s?|як справи?]
👵 Oma Inge: [Danke|дякую], [mir geht es gut|у мене все добре]. Und dir?
S: Super! [Es gibt|є] Milch!
? Чому Слівко радий? | Є молоко | Прийшла Міла | Сьогодні неділя
# A0 | Три яблука | Apfel, bitte, rot, grün
S: Guten Tag! Drei [Äpfel|яблука], [bitte|будь ласка].
👩‍🌾 Verkäuferin: [Rot oder grün?|червоні чи зелені?]
S: [Rot|червоні], bitte. Und eine [Banane|банан].
👩‍🌾 Verkäuferin: Das macht [zwei|два] Euro.
? Які яблука бере Слівко? | Червоні | Зелені | Жовті
# A0 | Скільки тобі років? | drei, sieben, achtzig
👦 Tim: [Wie alt bist du|скільки тобі років], Slivko?
S: Ich bin [drei|три]. Und du?
👦 Tim: Ich bin [sieben|сім]!
S: Und Oma Inge?
👦 Tim: Oma ist [achtzig|вісімдесят]!
? Скільки років Тімові? | Сім | Три | Вісімдесят
# A0 | Старе фото | Mama, Papa, Baby, nein
S: Das ist meine [Mama|мама]. Und das ist mein [Papa|тато].
M: Und wer ist das? Das [Baby|немовля]?
S: [Nein|ні]! [Das bin ich!|це я!]
M: Oh! Du bist [klein|маленький] und [orange|помаранчевий].
? Хто на фото маленький? | Сам Слівко | Мама | Міла
# A0 | Тепле молоко | Ich möchte, ja, bitte
🧑‍🍳 Kellner: Guten Tag! Einen [Kaffee|кава]?
S: Nein, danke. [Ich möchte|я хочу] eine [Milch|молоко], bitte.
🧑‍🍳 Kellner: [Warm|тепле]?
S: [Ja|так], bitte! Und eine Banane für Mila.
? Що замовив Слівко для себе? | Тепле молоко | Каву | Холодний чай
# A0 | Субота чи неділя | Samstag, Sonntag, Bis bald
M: Slivko, [am Samstag ins Kino?|у суботу в кіно?]
S: Oh, am Samstag [kommt Oma|прийде бабуся]. [Am Sonntag?|у неділю?]
M: Ja, Sonntag ist gut!
S: Super! [Bis bald|до зустрічі]!
? Коли вони йдуть у кіно? | У неділю | У суботу | У п’ятницю
# A0 | Де туалет? | Entschuldigung, Wo ist, Ich verstehe nicht
S: [Entschuldigung|перепрошую], [wo ist|де] die Toilette?
👨 Mann: [Geradeaus|прямо] und dann links.
S: [Ich verstehe nicht|я не розумію]. [Noch einmal, bitte|ще раз, будь ласка]!
👨 Mann: Geradeaus und dann [links|ліворуч].
S: Ah! Danke!
? Куди йти Слівкові? | Прямо, потім ліворуч | Прямо, потім праворуч | Назад
# A0 | У зоопарку | Elefant, Löwe, Katze, grau
S: [Schau|дивись], ein [Elefant|слон]! Er ist [grau|сірий].
M: Und das ist ein [Löwe|лев]!
S: Ein Löwe? Das ist eine [Katze|кішка]!
M: Ja. Eine [sehr große|дуже велика] Katze.
? Що Слівко каже про лева? | Що це кішка | Що він сірий | Що він малий
# A0 | День народження | Alles Gute, blau, gelb
👵 Oma Inge: [Alles Gute|усього найкращого] zum Geburtstag, Slivko!
S: Danke, Oma! [Was ist das?|що це?]
👵 Oma Inge: Ein [Ball|м’яч] [für dich|для тебе]!
S: Oh! Er ist [blau|синій] und [gelb|жовтий]!
? Якого кольору подарунок? | Синьо-жовтий | Червоний | Зелений
# A1 | Нова квартира | Wohnung, Küche, Fenster, Schlüssel
👩 Frau Berg: Das ist die [Wohnung|квартира]: zwei [Zimmer|кімнати], [Küche|кухня], Bad.
S: Und wo ist das [Fenster|вікно]? Das ist sehr [wichtig|важливо]!
👩 Frau Berg: Hier. Es ist groß.
S: Perfekt! Ich nehme die Wohnung!
👩 Frau Berg: Gut. Hier ist der [Schlüssel|ключ].
? Що для Слівка найважливіше? | Вікно | Кухня | Ванна
# A1 | Навіщо котові стіл? | Bett, Tisch, Stuhl, Sofa
M: Was [brauchst du|тобі потрібно]? Ein [Bett|ліжко]?
S: Nein, ich schlafe auf dem [Sofa|диван].
M: Einen [Tisch|стіл] und einen [Stuhl|стілець]?
S: Einen Tisch. Da [liege ich|я лежу] gern.
? Для чого Слівкові стіл? | Щоб на ньому лежати | Щоб за ним їсти | Щоб працювати
# A1 | П’ять банок риби | Fisch, Kasse, bar, teuer
S: Entschuldigung, wo ist die [Kasse|каса]?
🧑‍💼 Verkäufer: Hier. Fünf Dosen [Fisch|риба]. Zahlen Sie [bar|готівкою]?
S: Ja. Was [kostet|коштує] das?
🧑‍💼 Verkäufer: Zwanzig Euro.
S: Oh, das ist [teuer|дорого]! [Dann nur vier|тоді лише чотири], bitte.
? Чому Слівко бере менше риби? | Дорого | Він не голодний | Немає місця
# A1 | Кіт у лікаря | Arzt, Bauch, müde, Fieber
👨‍⚕️ Arzt: Guten Tag! [Was tut weh?|що болить?]
S: Mein [Bauch|живіт]. Und ich bin so [müde|втомлений].
👨‍⚕️ Arzt: Haben Sie [Fieber|температура]?
S: Nein. Aber ich habe [gestern|вчора] zehn Fische [gegessen|з’їв].
👨‍⚕️ Arzt: Aha! Heute nur Tee, bitte!
? Що порадив лікар? | Пити лише чай | Лежати в ліжку | Їсти рибу
# A1 | Потяг до Берліна | Zug, Gleis, Fahrkarte, schnell
S: Entschuldigung, wo fährt der [Zug|потяг] nach Berlin?
👮‍♀️ Schaffnerin: [Gleis|колія] fünf. Schnell, er fährt [in zwei Minuten|за дві хвилини]!
S: Aber ich habe noch keine [Fahrkarte|квиток]!
👮‍♀️ Schaffnerin: Dann nehmen Sie [den nächsten Zug|наступний потяг]. Er fährt um drei.
? Чому Слівко не їде зараз? | Не має квитка | Шукає колію | Потяг запізнився
# A1 | Домашнє завдання | Lehrer, Hausaufgabe, Unterricht, Fehler
👩‍🏫 Lehrerin: Der [Unterricht|урок] beginnt. Slivko, wo ist deine [Hausaufgabe|домашнє завдання]?
S: Ein [Hund|собака] hat sie [gefressen|з’їв].
👩‍🏫 Lehrerin: [Das glaube ich nicht|я в це не вірю].
S: Gut. Ich habe [auf ihr geschlafen|на ньому спав]. Aber sie hat keinen [Fehler|помилка]!
? Що сталося з домашнім завданням? | Слівко на ньому спав | Його з’їв собака | Він його забув
# A1 | Погана погода | Wetter, Regen, Park, warm
M: Gehen wir in den [Park|парк]?
S: Das [Wetter|погода] ist schlecht. Da ist so viel [Regen|дощ]!
M: Ich habe einen [Regenschirm|парасолька].
S: Und ich habe ein [warmes|тепле] Sofa. [Komm du zu mir!|краще ти приходь до мене!]
? Що пропонує Слівко? | Лишитися вдома | Піти з парасолькою | Почекати до завтра
# A1 | Подарунок для Міли | feiern, Geschenk, einladen, Buch
M: Ich [feiere|святкую] am Samstag und [lade dich ein|запрошую тебе]!
S: Danke! Was für ein [Geschenk|подарунок] möchtest du?
M: Kein Geschenk. Nur gute Musik.
S: Super! Dann [singe ich|я заспіваю] für dich!
M: Oh... Ich möchte [lieber|краще] ein Buch.
? Чому Міла передумала? | Не хоче, щоб Слівко співав | Любить читати | Скасувала свято
# A1 | Перша робота | Chef, Beruf, Arbeit, schlafen
👨‍💼 Chef: Was ist Ihr [Beruf|професія]?
S: Ich bin [Kater|кіт].
👨‍💼 Chef: Und was [können Sie|ви вмієте]?
S: [Schlafen|спати], essen und Mäuse [fangen|ловити].
👨‍💼 Chef: Mäuse? Sehr gut! Die [Arbeit|робота] beginnt morgen!
? Чому начальник узяв Слівка? | Він ловить мишей | Він багато спить | Він смачно готує
# A1 | Лист додому | Brief, Freund, lustig, glücklich
S: Mila, ich schreibe einen [Brief|лист] an meine Mama.
M: Was schreibst du?
S: „Die Stadt ist schön und die Leute sind [lustig|веселі].“
M: Und was noch?
S: „Ich habe [Freunde|друзі] und bin [glücklich|щасливий]. Aber [schick mir bitte|пришли мені, будь ласка] deinen Fisch!“
? За чим сумує Слівко? | За маминою рибою | За старим домом | За друзями
# A2 | Нічна біганина | Nachbar, sich beschweren, eigentlich, schenken
👴 Herr Weber: Ich bin Ihr [Nachbar|сусід] und ich muss mich [beschweren|скаржитися]!
S: Oh! Bin ich zu laut?
👴 Herr Weber: Sie [laufen|бігаєте] um drei Uhr nachts durch die Wohnung.
S: [Eigentlich|узагалі-то] schlafe ich um drei. Das ist mein Ball.
👴 Herr Weber: Dann [schenken|подаруйте] Sie den Ball bitte jemandem!
? Що заважає сусідові? | Нічна біганина | Гучна музика | Сміття на сходах
# A2 | Де мій ключ? | verlieren, sich erinnern, zuletzt, Hals
S: Mila, ich habe meinen Schlüssel [verloren|загубив]!
M: Wo warst du [zuletzt|востаннє]?
S: Ich kann mich nicht [erinnern|пригадати].
M: Und was hängt da an deinem [Hals|шия]?
S: Oh. [Endlich|нарешті]! Da ist er ja!
? Де був ключ? | На шиї в Слівка | У Міли | У дверях
# A2 | Перша співбесіда | sich bewerben, Stelle, Erfahrung, fleißig
👩‍💼 Chefin: Warum [bewerben|претендуєте] Sie sich bei uns?
S: Die [Stelle|посада] gefällt mir. Und das Büro hat viel Sonne.
👩‍💼 Chefin: Haben Sie [Erfahrung|досвід]?
S: Ja, drei Jahre auf dem Sofa. Ich bin sehr [fleißig|старанний].
👩‍💼 Chefin: Wir rufen Sie [wahrscheinlich|мабуть] an.
? Що каже начальниця наприкінці? | Що вони, мабуть, зателефонують | Що Слівка взяли | Що посади вже немає
# A2 | Гострий суп | probieren, scharf, Löffel, voll
M: Möchtest du meine Suppe [probieren|скуштувати]?
S: Mmm... Hilfe! Sie ist so [scharf|гострий]!
M: [Komisch|дивно]. Das war doch nur ein [Löffel|ложка] Chili.
S: Ein [voller|повна] Löffel?! Milch! Ich brauche Milch!
? Чому Слівко просить молока? | Суп надто гострий | Суп надто солоний | Суп холодний
# A2 | Пересадка в Бремені | Verspätung, verpassen, umsteigen, Anschluss
📢 Ansage: Der Zug nach Bremen hat zwanzig Minuten [Verspätung|запізнення].
S: Oh nein! Dann [verpasse|пропущу] ich meinen [Anschluss|пересадка]!
🧔 Mann: Wo müssen Sie [umsteigen|пересідати]?
S: In Bremen. Ich habe dort nur zehn Minuten.
🧔 Mann: Keine Angst. Der andere Zug kommt auch [zu spät|запізно].
? Чому чоловік спокійний? | Другий потяг теж запізнюється | Він не поспішає | Він їде машиною
# A2 | Кіт у зубного | Zahnarzt, Schmerz, wehtun, Süßigkeiten
S: Ich gehe nicht gern zum [Zahnarzt|зубний лікар]. Ich habe Angst.
👩‍⚕️ Zahnärztin: Seit wann haben Sie [Schmerzen|біль]?
S: Seit gestern. Wird es sehr [wehtun|боліти]?
👩‍⚕️ Zahnärztin: Nein, gar nicht.
S: Super! Bekomme ich danach [Süßigkeiten|солодощі]?
👩‍⚕️ Zahnärztin: Nein! [Genau deshalb|саме через це] sind Sie hier.
? Через що болить зуб? | Через солодощі | Через лід | Через рибу
# A2 | Приїжджає мама | schmutzig, putzen, Keller, überall
M: Morgen kommt deine Mutter! Hier ist alles [schmutzig|брудний]!
S: Keine Sorge, ich [putze|прибираю] gleich die Küche.
M: Und den [Keller|підвал]?
S: Meine Mutter geht nicht in den Keller.
M: Slivko, deine Mutter geht [überall|усюди] hin.
? Чого боїться Міла? | Мама перевірить усе | Мама запізниться | Мама втомиться
# A2 | Похід у гори | Rucksack, Himmel, Berg, Gewitter
M: Hast du alles im [Rucksack|рюкзак]?
S: Ja: Fisch, Käse und ein [Kissen|подушка].
M: Und die Jacke? Der [Himmel|небо] ist so dunkel.
S: Auf dem [Berg|гора] scheint [bestimmt|напевно] die Sonne.
M: Hörst du das? Da kommt schon das [Gewitter|гроза]!
? Чого Слівко не взяв? | Куртки | Риби | Подушки
# A2 | Сорочка для кота | Hemd, passen, ändern, kostenlos
S: Das [Hemd|сорочка] [passt|пасує, підходить] mir leider nicht.
🧑‍💼 Verkäufer: Ist es zu klein?
S: Nein. Es hat keinen Platz für den [Schwanz|хвіст].
🧑‍💼 Verkäufer: Wir können es [ändern|перешити, змінити]. Das ist [kostenlos|безкоштовно].
? Що не так із сорочкою? | Немає місця для хвоста | Вона замала | Вона задорога
# A2 | Чудова новина | Nachricht, anbieten, wirklich, Vertrag
M: Da ist eine [Nachricht|повідомлення] für dich!
S: „Lieber Herr Slivko, wir möchten Ihnen die Stelle [anbieten|запропонувати].“
M: [Wirklich|справді]? Du hast die Arbeit!
S: Jetzt brauche ich nur noch einen [Vertrag|договір] und ein Kissen.
M: Und einen [Wecker|будильник]!
? Що сталося? | Слівка беруть на роботу | Слівко виграв приз | Слівко переїжджає
# B1 | Кіт шукає квартиру | Besichtigung, Lärm, Nebenkosten, Kaution
👩‍💼 Maklerin: Willkommen zur [Besichtigung|огляд житла]! Die Wohnung ist hell und ruhig.
S: Ruhig? Und was ist das für ein [Lärm|шум]?
👩‍💼 Maklerin: Nur die Straßenbahn. Dafür sind die [Nebenkosten|комунальні витрати] niedrig.
S: Und die [Kaution|застава]?
👩‍💼 Maklerin: Drei Monatsmieten. Und hier ist der Blick aus dem Fenster.
S: Moment, gegenüber wohnt ja meine Freundin Mila! Ich nehme die Wohnung!
? Чому Слівко погодився? | Навпроти живе подруга | Там тихо | Мала застава
# B1 | Останні десять хвилин | Unterlagen, Stempel, zuständig, Frist
👩‍💻 Beamtin: Haben Sie alle [Unterlagen|документи] dabei?
S: Ja: Mietvertrag, Ausweis und ein Foto von mir als Baby.
👩‍💻 Beamtin: Das Foto brauche ich nicht. Aber hier fehlt ein [Stempel|печатка].
S: Und wer ist dafür [zuständig|відповідальний]?
👩‍💻 Beamtin: Mein Kollege im dritten Stock. Die [Frist|строк] endet heute um zwölf.
S: Es ist zehn vor zwölf! Ich renne!
? Чому Слівко біжить? | Строк спливає за десять хвилин | Він забув фото | Колега вже пішов додому
# B1 | Прогалина в резюме | Lebenslauf, Fähigkeit, zuverlässig, Probezeit
👨‍💼 Chef: In Ihrem [Lebenslauf|резюме] fehlen sechs Monate.
S: Da habe ich geschlafen. Sehr [gründlich|ґрунтовно].
👨‍💼 Chef: Und welche [Fähigkeiten|здібності] bringen Sie mit?
S: Ich bin [zuverlässig|надійний]: Um sechs Uhr wecke ich jeden. Auch sonntags.
👨‍💼 Chef: Das ist gut. Die [Probezeit|випробувальний термін] dauert drei Monate.
? Чим Слівко переконав начальника? | Завжди всіх будить о шостій | Має великий досвід | Знає чотири мови
# B1 | Робочий день кота | Besprechung, erledigen, Feierabend, Überstunde
👩‍🦰 Kollegin: Kommst du mit in die [Besprechung|нарада]?
S: Wie lange dauert sie?
👩‍🦰 Kollegin: Zwei Stunden. Danach müssen wir noch alles [erledigen|зробити, виконати].
S: Und wann ist [Feierabend|кінець робочого дня]?
👩‍🦰 Kollegin: Theoretisch um fünf. Aber alle machen [Überstunden|понаднормова робота].
S: Ich bin ein sehr theoretischer Kater.
? Що має на увазі Слівко? | Він піде додому о п’ятій | Він лишиться до ночі | Він не прийде на нараду
# B1 | П’ятий стрибок | Knie, verschreiben, Salbe, Krankenkasse
👨‍⚕️ Arzt: Ihr [Knie|коліно] ist ganz dick. Was ist passiert?
S: Ich bin vom Schrank gesprungen. Zum fünften Mal.
👨‍⚕️ Arzt: Ich [verschreibe|призначаю] Ihnen eine [Salbe|мазь].
S: Bezahlt das die [Krankenkasse|лікарняна каса]?
👨‍⚕️ Arzt: Ja. Aber den sechsten Sprung bezahlen Sie selbst!
? За що Слівко платитиме сам? | За шостий стрибок | За мазь | За прийом у лікаря
# B1 | Затор із коровами | Stau, Umleitung, abbiegen, Geduld
S: Seit einer Stunde stehen wir im [Stau|затор]!
M: Hab [Geduld|терпіння]. Es gibt eine [Umleitung|об’їзд] durch das Dorf.
S: Gut, wir können hier [abbiegen|повернути]!
M: Slivko, alle anderen hatten [dieselbe Idee|та сама ідея].
S: Jetzt stehen wir wieder im Stau. Aber diesmal mit Kühen.
? Чим закінчився об’їзд? | Ще одним затором | Поломкою авта | Зустріччю з поліцією
# B1 | Пиріг із тунцем | peinlich, Rücksicht, verzeihen, Streit
👴 Herr Weber: Seit einer Woche singt jemand nachts auf dem Dach!
S: Das ist mir sehr [peinlich|соромно, незручно]. Das war ich.
👴 Herr Weber: Nehmen Sie bitte mehr [Rücksicht|зважання на інших]!
S: Können Sie mir [verzeihen|пробачити]? Ich habe Kuchen gebacken.
👴 Herr Weber: Was für einen?
S: Thunfischkuchen.
👴 Herr Weber: Dann lieber der [Streit|сварка].
? Чому сусід не хоче миритися? | Через пиріг із тунцем | Через гучну музику | Через старий борг
# B1 | Чорний екран | Bildschirm, Ladegerät, Störung, einschalten
S: Mila, mein [Bildschirm|екран] ist schwarz!
M: Hast du das [Ladegerät|зарядка] angeschlossen?
S: Ja. Vielleicht ist das eine [Störung|збій]?
M: Kannst du den Laptop noch einmal [einschalten|увімкнути]?
S: Habe ich schon dreimal versucht!
M: Slivko... Du sitzt auf dem Laptop.
? У чому була проблема? | Слівко сидів на ноутбуці | Не було струму | Зламалася зарядка
# B1 | Збори мешканців | Mieter, Mehrheit, ablehnen, Entscheidung
👩 Frau Berg: Mein Vorschlag: keine Haustiere mehr im Treppenhaus.
👴 Herr Weber: Ich bin dafür!
S: Moment! Ich bin kein Haustier. Ich bin [Mieter|орендар].
👩 Frau Berg: Wer möchte den Vorschlag [ablehnen|відхилити]? Oh, das ist die [Mehrheit|більшість].
S: Eine kluge [Entscheidung|рішення].
? Чим закінчилися збори? | Пропозицію відхилили | Тварин заборонили | Збори перенесли
# B1 | Дзвінок від мами | Heimweh, vermissen, sich verlassen, stolz
📞 Mama: Na, mein Kleiner, hast du [Heimweh|туга за домом]?
S: Manchmal. Am meisten [vermisse|сумую за] ich deine Suppe.
📞 Mama: Und hast du [inzwischen|тим часом] Freunde?
S: Ja! Auf Mila kann ich mich immer [verlassen|покластися].
📞 Mama: Ich bin so [stolz|гордий] auf dich! Die Suppe schicke ich per Post.
? Що пришле мама? | Суп | Листа | Гроші
# B2 | Розмова про підвищення | Beförderung, verhandeln, belastbar, Zeitdruck
👩‍💼 Chefin: Herr Slivko, wir denken über Ihre [Beförderung|підвищення] nach.
S: Wunderbar. Dann würde ich gern über mein Gehalt [verhandeln|вести переговори].
👩‍💼 Chefin: Sind Sie denn auch [belastbar|витривалий]? Hier herrscht ständig [Zeitdruck|брак часу].
S: Ich habe neun Leben. Acht davon sind noch frei.
👩‍💼 Chefin: Das nenne ich Reserven.
? Чим Слівко доводить свою витривалість? | Жартом про дев’ять життів | Дипломом | Досвідом на старій роботі
# B2 | Хто заплатить за ремонт? | Schimmel, undicht, offensichtlich, Eigentümer
S: In der Küche ist [Schimmel|цвіль], und das Fenster ist [undicht|нещільне].
🧔 Hausverwalter: Sie lüften [offensichtlich|очевидно] zu wenig.
S: Ich? Ich sitze jeden Tag stundenlang am offenen Fenster!
🧔 Hausverwalter: Hm. Dann liegt es wohl doch an der [Dämmung|утеплення].
S: Schön. Und die Rechnung schicken Sie bitte an den [Eigentümer|власник].
? Кому Слівко просить надіслати рахунок? | Власникові | Собі | Страховій
# B2 | Небезпечна кігтеточка | reklamieren, Nachweis, Rückerstattung, angemessen
S: Ich möchte diesen Kratzbaum [reklamieren|подати рекламацію].
👩‍💼 Verkäuferin: Was ist denn der Grund?
S: Er ist nach zwei Tagen umgekippt. Mit mir ganz oben.
👩‍💼 Verkäuferin: Oje! Haben Sie einen [Nachweis|підтвердження] über den Kauf?
S: Hier. Ich hätte gern eine volle [Rückerstattung|повернення грошей].
👩‍💼 Verkäuferin: Das ist absolut [angemessen|справедливо, доречно].
? Що сталося з кігтеточкою? | Перекинулася разом зі Слівком | Не підійшла за кольором | Прийшла без деталей
# B2 | Кіт і довкілля | verschwenden, Klimawandel, überzeugend, nachhaltig
M: Warum [verschwendest|марнуєш] du so viel Strom? Überall brennt Licht!
S: Ich sehe auch im Dunkeln. Das Licht ist für die Gäste.
M: Welche Gäste? Denk doch mal an den [Klimawandel|зміна клімату]!
S: Das ist [überzeugend|переконливо]. Ab heute lebe ich [nachhaltig|ощадливо для довкілля].
M: Und wie?
S: Ich schlafe noch mehr.
? Як Слівко вирішив берегти довкілля? | Більше спати | Їздити велосипедом | Не їсти м’яса
# B2 | Завтра іспит | Vorlesung, Begriff, Zusammenfassung, durchfallen
M: Wie war die [Vorlesung|лекція]?
S: Lang. Ich habe nur einen [Begriff|поняття] verstanden: „Pause“.
M: Und wenn du morgen [durchfällst|не складеш іспит]?
S: Katzen fallen immer auf die Füße.
M: Hier ist meine [Zusammenfassung|конспект]. Aber lern sie bitte nicht nur [auswendig|напам’ять]!
? Чим допомогла Міла? | Дала свій конспект | Склала іспит за нього | Порадила не хвилюватися
# B2 | Квіти від Бруно | beleidigt, nachdenklich, eifersüchtig, sich versöhnen
M: Warum redest du nicht mit mir? Bist du [beleidigt|ображений]?
S: Nein. Ich bin nur [nachdenklich|задумливий].
M: Du bist [eifersüchtig|ревнивий]! Weil mir Kater Bruno Blumen gebracht hat.
S: Blumen kann man nicht einmal essen.
M: Komm, wir sollten uns [versöhnen|помиритися]. Ich teile meinen Fisch mit dir.
? Чому Слівко мовчав? | Він ревнує | Він захворів | Він забув слова
# B2 | Нова справа | Ehrenamt, ermutigen, Flüchtling, auswendig
👩‍🦳 Leiterin: Warum interessieren Sie sich für ein [Ehrenamt|волонтерська робота]?
S: Als ich hier ankam, haben mich viele Menschen [ermutigt|підбадьорили].
👩‍🦳 Leiterin: Sie könnten [Flüchtlingen|біженцям] beim Ausfüllen von Formularen helfen.
S: Gern. Ich kenne jedes Formular [auswendig|напам’ять]. Leider.
? Чим Слівко допомагатиме? | Розбиратися з формулярами | Готувати їжу | Збирати речі
# B2 | Без сніданку | nüchtern, Betäubung, Nebenwirkung, unerträglich
👩‍⚕️ Ärztin: Morgen müssen Sie bitte [nüchtern|натще] kommen.
S: Ohne Frühstück? Das ist ja [unerträglich|нестерпно]!
👩‍⚕️ Ärztin: Sie bekommen eine [Betäubung|анестезія], deshalb geht es nicht anders.
S: Und gibt es [Nebenwirkungen|побічні дії]?
👩‍⚕️ Ärztin: Man schläft danach zwei Stunden.
S: Das ist keine Nebenwirkung. Das ist mein Alltag.
? Що засмутило Слівка? | Не можна снідати | Анестезія | Довгий сон
# B2 | Заборона засмагати | Hausordnung, Einspruch, vorübergehend, grundsätzlich
👴 Herr Weber: Laut [Hausordnung|правила будинку] ist das Sonnen auf dem Dach verboten!
S: Seit wann denn?
👴 Herr Weber: Seit gestern. Ich habe es selbst dazugeschrieben.
S: Dann lege ich [Einspruch|заперечення, скарга] ein!
👴 Herr Weber: [Grundsätzlich|загалом, у принципі] verstehe ich Sie ja. Das Verbot gilt auch nur [vorübergehend|тимчасово]: bis mein Liegestuhl da ist.
? Чого насправді хоче сусід? | Теж засмагати на даху | Щоб Слівко з’їхав | Щоб заплатили штраф
# B2 | Майже громадянин | Einbürgerung, beherrschen, zögern, Bearbeitung
👨‍💻 Beamter: Sie möchten also die [Einbürgerung|набуття громадянства]. [Beherrschen|володієте] Sie die Sprache?
S: Ja. Nur beim Dativ [zögere|вагаюся] ich manchmal.
👨‍💻 Beamter: Das tun wir alle. Die [Bearbeitung|опрацювання] dauert acht Monate.
S: Kein Problem. Warten ist mein größtes Talent.
? Скільки чекати відповіді? | Вісім місяців | Вісім тижнів | Рік
# C1 | Обід із колегою | in Kauf nehmen, halt, sich wehren, doch
👩‍🦰 Kollegin: Und? Hast du die Wohnung genommen?
S: Ja. Sie liegt zwar am Stadtrand, aber das [nehme ich in Kauf|мирюся з цим].
👩‍🦰 Kollegin: Und die Nachbarn?
S: Feiern jede Nacht. Der Makler meinte nur: Das ist [halt|ну вже] so.
👩‍🦰 Kollegin: Willst du dich nicht [wehren|чинити опір]?
S: [Doch|навпаки, хочу]. Ich feiere mit.
? Як Слівко вирішив проблему? | Святкує разом із сусідами | Викликав поліцію | Знову переїхав
# C1 | Залізна логіка | auf der Hand liegen, zutreffend, in Anbetracht, einleuchten
👩‍💼 Chefin: Sie möchten also schon wieder mehr Gehalt.
S: Die Gründe [liegen auf der Hand|очевидні]: Seit ich hier bin, gibt es keine Mäuse mehr.
👩‍💼 Chefin: Das ist [zutreffend|слушно]. Aber ohne Mäuse brauche ich auch keinen Kater.
S: [In Anbetracht|зважаючи на] dieser Logik ziehe ich mein Argument zurück.
👩‍💼 Chefin: Das [leuchtet mir ein|мені зрозуміло].
? Чому Слівко забрав свій аргумент? | Аргумент обернувся проти нього | Начальниця образилася | Мишей знову побільшало
# C1 | Лист від управителя | Bezug nehmen, verstoßen, von wegen
S: „Wir [nehmen Bezug auf|посилаємося на] Ihr nächtliches Miauen.“
M: Oh. Und weiter?
S: „Damit [verstoßen Sie gegen|порушуєте] die Hausordnung.“
M: [Von wegen|аякже]! Du miaust doch gar nicht.
S: Eben. Das ist kein Miauen. Ich singe.
? На що скаржиться управитель? | На нічне нявчання | На сміття | На борги
# C1 | Кіт у студії | Standpunkt, differenziert, Behauptung, fragwürdig
🎤 Moderatorin: Herr Slivko, was ist Ihr [Standpunkt|позиція] zum Thema Hund?
S: Man muss das [differenziert|виважено] betrachten. Es gibt auch kleine Hunde.
🎤 Moderatorin: Kritiker sagen, Sie hätten einfach Angst.
S: Diese [Behauptung|твердження] ist höchst [fragwürdig|сумнівне].
S: Aber der Hund da hinten ist [angeleint|на повідці], oder?
? Що видає страх Слівка? | Питання про повідець | Він утік зі студії | Він довго мовчить
# C1 | Похід попри дощ | Bock haben, überreden, ausgerechnet, na und
M: Hast du [Bock|охота, бажання] auf Wandern?
S: Nein. Aber du wirst mich [sowieso|усе одно] [überreden|умовити].
M: Stimmt. Wir gehen [auf eigene Faust|самотужки], ganz ohne Gruppe.
S: Und [ausgerechnet|саме, як на зло] heute soll es regnen!
M: [Na und|ну то й що]? Du hast doch ein Fell!
? Чому Міла не боїться дощу за Слівка? | У нього є хутро | Вона взяла намет | Прогноз помилився
# C1 | Антикризовий план | unter Druck stehen, Maßnahmen ergreifen, den Überblick behalten, ehe
👨‍💼 Chef: Wir [stehen unter Druck|під тиском]. Die Zahlen sind miserabel.
S: Dann müssen wir [Maßnahmen ergreifen|ужити заходів]. Erstens: Mittagspause.
👨‍💼 Chef: Mittagspause?!
S: Mit vollem Bauch kann man besser [den Überblick behalten|тримати все під контролем].
👨‍💼 Chef: Und zweitens?
S: [Ehe|перш ніж] wir zu zweitens kommen: noch eine Pause.
? Який план у Слівка? | Робити перерви | Звільнити людей | Змінити назву фірми
# C1 | Невдалий комплімент | unter vier Augen, aus Versehen, im Nachhinein, Fettnäpfchen
M: Können wir kurz [unter vier Augen|віч-на-віч] reden?
S: Oh. In welches [Fettnäpfchen|незручна ситуація] bin ich diesmal getreten?
M: Du hast meine Oma „gut erhalten“ genannt.
S: Das war [aus Versehen|ненароком]! [Im Nachhinein|заднім числом] klingt es noch schlimmer.
M: Ihr hat es gefallen. Sie will dich [unbedingt|неодмінно] wiedersehen.
? Як бабуся сприйняла слова Слівка? | Їй сподобалося | Вона образилася | Вона не почула
# C1 | Податок на рибу | profitieren, geschweige denn, beruhen, sich beteiligen
👩‍💻 Journalistin: Wer [profitiert|має вигоду] von der neuen Fischsteuer?
S: Niemand, [geschweige denn|а тим паче] die Katzen.
👩‍💻 Journalistin: Der Minister sagt, sie [beruht|ґрунтується] auf mehreren Studien.
S: An denen kein einziger Kater [beteiligt|залучений] war!
? Що обурює Слівка? | Котів ніхто не спитав | Риба подешевшала | Журналістка запізнилася
# C1 | Мама в гостях | nach wie vor, beharren, sich heraushalten, gönnen
🐈 Mama: Du bist [nach wie vor|досі] viel zu dünn!
S: Mama, der Arzt sieht das anders.
🐈 Mama: Ich [beharre|наполягаю] auf meiner Meinung. Iss!
S: Mila, sag doch auch mal was!
M: Aus Familiensachen will ich mich [heraushalten|не втручатися].
S: Na gut. Man muss sich ja auch mal etwas [gönnen|дозволити собі].
? Чим закінчилася суперечка? | Слівко сів їсти | Мама поїхала | Міла стала на його бік
# C1 | Рік по тому | in Vergessenheit geraten, allmählich, im Großen und Ganzen, letztendlich
M: Weißt du noch, wie du ohne ein Wort Deutsch hier ankamst?
S: Das wird nie [in Vergessenheit geraten|забутися]. Ich wollte einen Tisch reservieren und habe „Fisch“ gesagt.
M: Und heute?
S: Heute reserviere ich beides. [Allmählich|поступово] wurde es leichter.
M: Und hat sich die Mühe [letztendlich|зрештою] gelohnt?
S: [Im Großen und Ganzen|загалом] ja. Jedes einzelne Wort.
? Що колись наплутав Слівко? | Сказав «риба» замість «стіл» | Сів не на той потяг | Запізнився на рік
`.trim().split(/^# /m).slice(1).map(s => {
  const l = s.trim().split('\n'), [lv, title, words] = l[0].split(' | '), [q, ...opts] = l.at(-1).slice(2).split(' | ');
  return { lv, title, words: words.split(', '), lines: l.slice(1, -1).map(x => { const i = x.indexOf(': '), [who, ...n] = x.slice(0, i).split(' '); return { who, name: n.join(' '), de: x.slice(i + 2) }; }), q, opts };
});
