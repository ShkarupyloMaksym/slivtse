/* ---------- вправа «Сполучники» ---------- */
// [що означає, де стоїть дієслово]. Пояснення показуємо після відповіді – до правильного слова й до вибраного помилково
const END = 'дієслово стоїть у кінці', INV = 'одразу після нього йде дієслово';
const LINKS = {
  obwohl: ['хоча', END], weil: ['тому що', END], damit: ['щоб (мета)', END], 'während': ['поки, у той час як', END], bevor: ['перш ніж', END], nachdem: ['після того як', END],
  deshalb: ['тому', INV], trotzdem: ['попри це, все одно', INV], sondern: ['а, але (після заперечення)', 'виправляє сказане після «nicht» чи «kein»'],
  dennoch: ['проте, все ж', INV], folglich: ['отже, як наслідок', INV], andernfalls: ['інакше, в іншому разі', INV], hingegen: ['натомість (протиставлення)', 'стоїть у середині речення, після того, кого чи що протиставляють'],
  sofern: ['за умови, що', END], indem: ['тим, що; у такий спосіб, що', END], sodass: ['так що (наслідок)', END],
  'je … desto': ['що …, то … (або: чим …, тим …)', 'після «je» дієслово в кінці, а після «desto» + прикметник – одразу дієслово'], 'weder … noch': ['ні …, ні …', 'заперечує обидві частини, тож «nicht» уже не потрібне'],
  'sowohl … als auch': ['як …, так і …', 'стверджує обидві частини'], 'zwar … aber': ['хоч і …, але …', 'після «aber» порядок слів звичайний'],
  wenngleich: ['хоча (книжне)', END], zumal: ['тим паче що', END], wohingegen: ['тоді як, натомість', END], ehe: ['перш ніж', END], sosehr: ['хоч би як', END],
  infolgedessen: ['унаслідок цього', INV], nichtsdestotrotz: ['попри все, проте', INV], insofern: ['у цьому сенсі, тому', INV],
  vorausgesetzt: ['за умови, що', 'після нього кома й звичайне речення або «dass» із дієсловом у кінці'], 'es sei denn': ['хіба що', 'після нього кома й звичайне речення: дієслово на другому місці'], 'geschweige denn': ['а тим паче, не кажучи вже про', 'стоїть після заперечення й додає ще сильніше «ні»']
};
const PAIRS = ['je … desto', 'weder … noch', 'sowohl … als auch', 'zwar … aber'];
// рівень | речення | правильне слово | хибні варіанти | переклад. Хибні дібрано так, щоб вони не підходили за змістом або за місцем дієслова
const CONJ = `
B1|Er geht zur Arbeit, ___ er krank ist.|obwohl|weil,damit,trotzdem|Він іде на роботу, хоча хворіє.
B1|___ es stark regnet, gehen wir spazieren.|obwohl|damit,trotzdem,deshalb|Хоча йде сильний дощ, ми йдемо гуляти.
B1|Sie kauft das Kleid, ___ es zu teuer ist.|obwohl|damit,trotzdem,sondern|Вона купує сукню, хоча та надто дорога.
B1|Er ist noch müde, ___ er neun Stunden geschlafen hat.|obwohl|damit,trotzdem,deshalb|Він досі сонний, хоча спав дев’ять годин.
B1|___ er kein Geld hat, fährt er in den Urlaub.|obwohl|damit,deshalb,sondern|Хоча в нього немає грошей, він їде у відпустку.
B1|Wir haben das Spiel verloren, ___ wir gut gespielt haben.|obwohl|damit,trotzdem,sondern|Ми програли матч, хоча грали добре.
B1|Sie versteht alles, ___ sie erst ein Jahr Deutsch lernt.|obwohl|damit,deshalb,sondern|Вона все розуміє, хоча вчить німецьку лише рік.
B1|Ich bin krank, ___ bleibe ich zu Hause.|deshalb|weil,obwohl,trotzdem|Я хворію, тому залишаюся вдома.
B1|Der Bus kam nicht, ___ sind wir zu Fuß gegangen.|deshalb|weil,trotzdem,damit|Автобус не приїхав, тому ми пішли пішки.
B1|Morgen habe ich eine Prüfung, ___ muss ich heute lernen.|deshalb|trotzdem,weil,bevor|Завтра в мене іспит, тому сьогодні мені треба вчитися.
B1|Das Auto ist kaputt, ___ fahren wir mit dem Zug.|deshalb|obwohl,trotzdem,nachdem|Машина зламана, тому ми їдемо потягом.
B1|Sie möchte in Deutschland arbeiten, ___ lernt sie Deutsch.|deshalb|damit,weil,trotzdem|Вона хоче працювати в Німеччині, тому вчить німецьку.
B1|Ich habe kein Brot mehr, ___ gehe ich einkaufen.|deshalb|trotzdem,weil,sondern|У мене закінчився хліб, тому я йду по покупки.
B1|Er isst kein Fleisch, ___ bestellt er nur Gemüse.|deshalb|obwohl,trotzdem,während|Він не їсть м’яса, тому замовляє лише овочі.
B1|Sie ist müde, ___ geht sie zum Kurs.|trotzdem|obwohl,weil,deshalb|Вона втомлена, але все одно йде на курс.
B1|Es ist sehr kalt, ___ trägt er keine Jacke.|trotzdem|deshalb,obwohl,damit|Дуже холодно, а він усе одно без куртки.
B1|Die Wohnung ist klein, ___ kostet sie viel.|trotzdem|deshalb,weil,obwohl|Квартира маленька, а проте коштує багато.
B1|Wir haben viel geübt, ___ haben wir verloren.|trotzdem|deshalb,obwohl,nachdem|Ми багато тренувалися, а проте програли.
B1|Das Essen war nicht gut, ___ hat er alles gegessen.|trotzdem|deshalb,weil,sondern|Їжа була несмачна, але він усе одно все з’їв.
B1|Sie hat wenig Zeit, ___ hilft sie mir immer.|trotzdem|deshalb,obwohl,damit|У неї мало часу, але вона все одно завжди мені допомагає.
B1|Ich höre den Wecker, ___ stehe ich nicht auf.|trotzdem|deshalb,obwohl,bevor|Я чую будильник, але все одно не встаю.
B1|Ich lerne Deutsch, ___ ich in Berlin arbeiten möchte.|weil|deshalb,damit,trotzdem|Я вчу німецьку, бо хочу працювати в Берліні.
B1|Sie kommt heute nicht, ___ sie krank ist.|weil|obwohl,deshalb,damit|Вона сьогодні не прийде, бо хворіє.
B1|___ der Zug Verspätung hatte, kamen wir zu spät.|weil|obwohl,deshalb,damit|Ми спізнилися, бо потяг прибув із затримкою.
B1|Wir bleiben zu Hause, ___ es stark regnet.|weil|obwohl,damit,deshalb|Ми залишаємося вдома, бо йде сильний дощ.
B1|Er ist traurig, ___ sein Hund gestorben ist.|weil|obwohl,damit,trotzdem|Він сумує, бо помер його собака.
B1|Ich kann nicht schlafen, ___ die Nachbarn so laut sind.|weil|obwohl,damit,deshalb|Я не можу заснути, бо сусіди дуже шумлять.
B1|___ ich kein Geld dabeihabe, kann ich nicht bezahlen.|weil|obwohl,damit,trotzdem|Я не можу заплатити, бо не маю із собою грошей.
B1|Ich schreibe es auf, ___ ich es nicht vergesse.|damit|weil,obwohl,deshalb|Я це запишу, щоб не забути.
B1|Sprich bitte lauter, ___ alle dich verstehen.|damit|obwohl,nachdem,deshalb|Говори, будь ласка, голосніше, щоб усі тебе зрозуміли.
B1|Wir beeilen uns, ___ wir den Zug nicht verpassen.|damit|obwohl,nachdem,trotzdem|Ми поспішаємо, щоб не запізнитися на потяг.
B1|Er spart Geld, ___ seine Kinder studieren können.|damit|obwohl,nachdem,deshalb|Він заощаджує, щоб його діти могли навчатися в університеті.
B1|Mach das Fenster zu, ___ es nicht kalt wird.|damit|obwohl,nachdem,sondern|Зачини вікно, щоб не стало холодно.
B1|Ich gebe dir meine Nummer, ___ du mich anrufen kannst.|damit|obwohl,nachdem,trotzdem|Я дам тобі свій номер, щоб ти мені телефонував.
B1|___ das Baby schlafen kann, machen wir das Licht aus.|damit|obwohl,nachdem,deshalb|Щоб малюк міг заснути, ми вимикаємо світло.
B1|___ ich koche, deckt er den Tisch.|während|deshalb,trotzdem,sondern|Поки я готую, він накриває на стіл.
B1|Telefonier bitte nicht, ___ du Auto fährst.|während|nachdem,obwohl,damit|Не розмовляй, будь ласка, по телефону, коли ведеш машину.
B1|___ die Kinder schlafen, lese ich ein Buch.|während|deshalb,trotzdem,sondern|Поки діти сплять, я читаю книжку.
B1|___ wir im Urlaub waren, hat unser Nachbar die Blumen gegossen.|während|damit,deshalb,trotzdem|Поки ми були у відпустці, наш сусід поливав квіти.
B1|Er hat angerufen, ___ wir gegessen haben.|während|damit,deshalb,trotzdem|Він телефонував, коли ми їли.
B1|___ sie arbeitet, ist ihr Sohn im Kindergarten.|während|nachdem,deshalb,sondern|Поки вона працює, її син у садочку.
B1|Wasch dir die Hände, ___ du isst.|bevor|nachdem,obwohl,deshalb|Помий руки, перш ніж їсти.
B1|___ ich ins Bett gehe, putze ich mir die Zähne.|bevor|nachdem,damit,trotzdem|Перш ніж лягти спати, я чищу зуби.
B1|Lies den Vertrag genau, ___ du ihn unterschreibst.|bevor|nachdem,obwohl,deshalb|Уважно прочитай договір, перш ніж підписувати.
B1|Mach das Licht aus, ___ du gehst.|bevor|nachdem,obwohl,trotzdem|Вимкни світло, перш ніж іти.
B1|___ wir nach Deutschland kamen, haben wir in Kyjiw gelebt.|bevor|damit,deshalb,trotzdem|Перш ніж приїхати до Німеччини, ми жили в Києві.
B1|Ruf mich bitte an, ___ du kommst.|bevor|nachdem,obwohl,deshalb|Зателефонуй мені, будь ласка, перш ніж прийти.
B1|___ ich gegessen habe, trinke ich einen Kaffee.|nachdem|damit,deshalb,trotzdem|Після їжі я п’ю каву.
B1|___ er die Prüfung bestanden hatte, feierte er mit Freunden.|nachdem|damit,obwohl,deshalb|Склавши іспит, він святкував із друзями.
B1|Wir gingen nach Hause, ___ der Film zu Ende war.|nachdem|damit,obwohl,deshalb|Ми пішли додому, коли фільм закінчився.
B1|___ sie den Brief gelesen hatte, weinte sie.|nachdem|damit,deshalb,trotzdem|Прочитавши листа, вона заплакала.
B1|___ wir eingekauft haben, kochen wir zusammen.|nachdem|damit,deshalb,sondern|Після покупок ми разом готуємо.
B1|Er war sehr müde, ___ er zehn Stunden gearbeitet hatte.|nachdem|damit,obwohl,deshalb|Він був дуже втомлений, пропрацювавши десять годин.
B1|Das ist kein Tee, ___ Kaffee.|sondern|obwohl,deshalb,weil|Це не чай, а кава.
B1|Er kommt nicht heute, ___ morgen.|sondern|trotzdem,deshalb,während|Він прийде не сьогодні, а завтра.
B1|Wir fahren nicht mit dem Auto, ___ mit dem Zug.|sondern|deshalb,obwohl,damit|Ми їдемо не машиною, а потягом.
B1|Sie ist nicht meine Schwester, ___ meine Cousine.|sondern|trotzdem,weil,damit|Вона мені не рідна сестра, а двоюрідна.
B1|Ich trinke keinen Alkohol, ___ nur Wasser.|sondern|obwohl,weil,bevor|Я не п’ю алкоголю, а лише воду.
B1|Der Kurs beginnt nicht um acht, ___ um neun.|sondern|deshalb,trotzdem,nachdem|Курс починається не о восьмій, а о дев’ятій.
B1|Er hat nicht angerufen, ___ eine Nachricht geschrieben.|sondern|damit,weil,obwohl|Він не зателефонував, а написав повідомлення.
B2|Die Kritik war hart, ___ gab sie nicht auf.|dennoch|folglich,obwohl,sofern|Критика була жорстка, проте вона не здалася.
B2|Das Projekt ist riskant, ___ wollen wir es versuchen.|dennoch|folglich,andernfalls,indem|Проєкт ризикований, проте ми хочемо спробувати.
B2|Alle Argumente sprachen dagegen, ___ stimmte er zu.|dennoch|folglich,sodass,andernfalls|Усі аргументи були проти, проте він погодився.
B2|Er hatte kaum Erfahrung, ___ bekam er die Stelle.|dennoch|folglich,sofern,andernfalls|Він майже не мав досвіду, проте отримав посаду.
B2|Der Eingriff verlief gut, ___ muss der Patient noch eine Woche bleiben.|dennoch|folglich,andernfalls,indem|Операція пройшла добре, проте пацієнт має залишитися ще на тиждень.
B2|Die Mieten steigen, ___ ziehen immer mehr Menschen in die Stadt.|dennoch|folglich,andernfalls,sodass|Оренда дорожчає, проте дедалі більше людей переїжджає до міста.
B2|Der Vertrag wurde nie unterschrieben, ___ ist er ungültig.|folglich|dennoch,sofern,andernfalls|Договір так і не підписали, отже, він недійсний.
B2|Die Nachfrage ist gesunken, ___ wird weniger produziert.|folglich|dennoch,andernfalls,sofern|Попит знизився, отже, виробляють менше.
B2|Er hat die Frist versäumt, ___ wurde sein Antrag abgelehnt.|folglich|dennoch,andernfalls,indem|Він пропустив термін, отже, його заяву відхилили.
B2|Der Angeklagte war im Ausland, ___ kann er nicht der Täter sein.|folglich|dennoch,andernfalls,sofern|Обвинувачений був за кордоном, отже, не може бути злочинцем.
B2|Die Fabrik wurde geschlossen, ___ ist die Luft dort sauberer.|folglich|dennoch,andernfalls,sodass|Фабрику закрили, отже, повітря там чистіше.
B2|Zwei Kollegen sind krank, ___ verschiebt sich die Besprechung.|folglich|dennoch,andernfalls,indem|Двоє колег хворіють, отже, нарада переноситься.
B2|Mein Bruder ist sehr ordentlich, ich ___ lasse alles liegen.|hingegen|folglich,andernfalls,sofern|Мій брат дуже охайний, я натомість усе розкидаю.
B2|Im Norden regnet es oft, im Süden ___ scheint meist die Sonne.|hingegen|folglich,sofern,sodass|На півночі часто дощить, на півдні натомість здебільшого світить сонце.
B2|Die Älteren lesen Zeitung, die Jüngeren ___ informieren sich online.|hingegen|folglich,andernfalls,indem|Старші читають газети, молодші натомість дізнаються новини онлайн.
B2|Das erste Angebot war teuer, das zweite ___ klang vernünftig.|hingegen|folglich,andernfalls,sofern|Перша пропозиція була дорога, друга натомість звучала розумно.
B2|Obst wird teurer, die Preise für Gemüse ___ sinken.|hingegen|folglich,sodass,sofern|Фрукти дорожчають, ціни на овочі натомість падають.
B2|Früher schrieb man Briefe, heute ___ schickt man kurze Nachrichten.|hingegen|sofern,andernfalls,indem|Раніше писали листи, сьогодні натомість надсилають короткі повідомлення.
B2|Der Vertrag ist gültig, ___ beide Seiten unterschreiben.|sofern|obwohl,folglich,andernfalls|Договір дійсний за умови, що підпишуть обидві сторони.
B2|Wir grillen am Samstag, ___ das Wetter mitspielt.|sofern|sodass,dennoch,folglich|У суботу ми смажимо м’ясо на грилі, якщо дозволить погода.
B2|___ Sie keine Fragen mehr haben, beenden wir die Sitzung.|sofern|folglich,dennoch,indem|Якщо у вас більше немає запитань, ми завершуємо засідання.
B2|Die Reise wird erstattet, ___ Sie rechtzeitig stornieren.|sofern|sodass,andernfalls,dennoch|Кошти за подорож повернуть за умови, що ви вчасно її скасуєте.
B2|Homeoffice ist möglich, ___ der Chef zustimmt.|sofern|sodass,folglich,dennoch|Працювати з дому можна за умови, що погодиться начальник.
B2|___ nichts dazwischenkommt, bin ich um sechs da.|sofern|indem,andernfalls,folglich|Якщо нічого не завадить, я буду о шостій.
B2|Man spart Energie, ___ man das Licht ausschaltet.|indem|obwohl,dennoch,folglich|Енергію заощаджують, вимикаючи світло.
B2|Sie verbessert ihr Deutsch, ___ sie täglich Podcasts hört.|indem|obwohl,folglich,dennoch|Вона поліпшує свою німецьку, щодня слухаючи подкасти.
B2|Er löste das Problem, ___ er den Computer neu startete.|indem|obwohl,folglich,andernfalls|Він розв’язав проблему, перезапустивши комп’ютер.
B2|___ wir weniger Fleisch essen, schützen wir das Klima.|indem|dennoch,folglich,obwohl|Споживаючи менше м’яса, ми захищаємо клімат.
B2|Sie beruhigte das Kind, ___ sie ihm ein Lied vorsang.|indem|sodass,andernfalls,folglich|Вона заспокоїла дитину, заспівавши їй пісню.
B2|Die Firma senkt die Kosten, ___ sie Abläufe vereinfacht.|indem|obwohl,folglich,dennoch|Фірма знижує витрати, спрощуючи процеси.
B2|Es war sehr laut, ___ ich nichts verstehen konnte.|sodass|indem,folglich,sofern|Було дуже гучно, так що неможливо було нічого зрозуміти.
B2|Der Zug hatte Verspätung, ___ wir den Anschluss verpassten.|sodass|indem,obwohl,folglich|Потяг запізнився, так що ми не встигли на пересадку.
B2|Er sprach undeutlich, ___ niemand ihn verstand.|sodass|sofern,indem,dennoch|Він говорив нерозбірливо, так що ніхто його не зрозумів.
B2|Sie hat die Datei gelöscht, ___ wir von vorn anfangen mussten.|sodass|indem,sofern,folglich|Вона видалила файл, так що нам довелося починати спочатку.
B2|Die Straße war gesperrt, ___ wir einen Umweg fahren mussten.|sodass|indem,sofern,dennoch|Дорогу перекрили, так що нам довелося їхати в об’їзд.
B2|Der Akku war leer, ___ ich dich nicht anrufen konnte.|sodass|indem,sofern,folglich|Акумулятор розрядився, так що зателефонувати тобі було неможливо.
B2|Bitte zahlen Sie bis Freitag, ___ entstehen zusätzliche Kosten.|andernfalls|folglich,indem,sofern|Сплатіть, будь ласка, до п’ятниці, інакше виникнуть додаткові витрати.
B2|Wir müssen jetzt los, ___ verpassen wir den Flug.|andernfalls|folglich,sofern,sodass|Нам треба вже йти, інакше ми запізнимося на літак.
B2|Speichern Sie die Datei, ___ gehen die Daten verloren.|andernfalls|folglich,sofern,indem|Збережіть файл, інакше дані буде втрачено.
B2|Du musst dich entschuldigen, ___ redet sie nie wieder mit dir.|andernfalls|folglich,sodass,indem|Тобі треба вибачитися, інакше вона більше ніколи з тобою не говоритиме.
B2|Nehmen Sie das Medikament regelmäßig, ___ wirkt es nicht.|andernfalls|folglich,sofern,sodass|Приймайте ліки регулярно, інакше вони не подіють.
B2|Melden Sie den Schaden sofort, ___ zahlt die Versicherung nicht.|andernfalls|folglich,indem,sofern|Повідомте про збитки негайно, інакше страхова не заплатить.
B2|___ länger ich hier wohne, ___ besser gefällt es mir.|je … desto||Що довше я тут живу, то більше мені подобається.
B2|___ mehr du übst, ___ sicherer wirst du.|je … desto||Що більше ти тренуєшся, то впевненіше почуваєшся.
B2|___ später es wird, ___ leerer sind die Straßen.|je … desto||Що пізніше, то порожніші вулиці.
B2|___ höher der Preis ist, ___ geringer ist die Nachfrage.|je … desto||Що вища ціна, то менший попит.
B2|___ älter er wird, ___ gelassener reagiert er.|je … desto||Що старшим він стає, то спокійніше реагує.
B2|___ früher wir buchen, ___ günstiger ist der Flug.|je … desto||Що раніше ми забронюємо, то дешевший переліт.
B2|Wir wissen nichts von ihm: Er hat ___ angerufen ___ geschrieben.|weder … noch||Ми нічого про нього не знаємо: він ні телефонував, ні писав.
B2|Ich bin Vegetarierin und esse ___ Fleisch ___ Fisch.|weder … noch||Я вегетаріанка й не їм ні м’яса, ні риби.
B2|Das Hotel war enttäuschend: Es gab ___ warmes Wasser ___ Internet.|weder … noch||Готель розчарував: не було ні теплої води, ні інтернету.
B2|Sie ist ganz allein gekommen: ___ ihr Mann ___ ihre Kinder waren dabei.|weder … noch||Вона прийшла зовсім сама: не було ні її чоловіка, ні дітей.
B2|Leider haben wir heute ___ Zeit ___ Geld für ein Restaurant.|weder … noch||На жаль, сьогодні в нас немає ні часу, ні грошей на ресторан.
B2|Mir gefällt die Wohnung nicht: Sie ist ___ hell ___ ruhig.|weder … noch||Мені не подобається квартира: вона ні світла, ні тиха.
B2|Sie ist zweisprachig und spricht ___ Deutsch ___ Ukrainisch.|sowohl … als auch||Вона двомовна й говорить як німецькою, так і українською.
B2|Das Buch ist sehr beliebt: Es gefällt ___ Kindern ___ Erwachsenen.|sowohl … als auch||Книжка дуже популярна: вона подобається як дітям, так і дорослим.
B2|Der Kurs ist sehr flexibel: Er findet ___ morgens ___ abends statt.|sowohl … als auch||Курс дуже гнучкий: він проходить як уранці, так і ввечері.
B2|Er ist vielseitig und arbeitet ___ als Lehrer ___ als Übersetzer.|sowohl … als auch||Він різнобічний і працює як учителем, так і перекладачем.
B2|Das Hotel liegt ideal: ___ der Strand ___ die Altstadt sind ganz nah.|sowohl … als auch||Готель розташований ідеально: і пляж, і старе місто зовсім поруч.
B2|Wir sind sehr zufrieden: ___ der Preis ___ die Qualität stimmen.|sowohl … als auch||Ми дуже задоволені: нас влаштовує як ціна, так і якість.
B2|Ich habe ___ wenig Zeit, ___ ich helfe dir gern.|zwar … aber||У мене хоч і мало часу, але я охоче тобі допоможу.
B2|Die Wohnung ist ___ klein, ___ wir fühlen uns dort wohl.|zwar … aber||Квартира хоч і маленька, але нам там добре.
B2|Er ist ___ streng, ___ die Schüler mögen ihn.|zwar … aber||Він хоч і суворий, але учні його люблять.
B2|Das Auto ist ___ alt, ___ es fährt noch gut.|zwar … aber||Машина хоч і стара, але ще добре їздить.
B2|Der Film war ___ lang, ___ ich fand ihn spannend.|zwar … aber||Фільм був хоч і довгий, але захопливий.
B2|Sie hat ___ Angst vor dem Fliegen, ___ sie reist sehr viel.|zwar … aber||Вона хоч і боїться літати, але дуже багато подорожує.
C1|Der Roman ist lesenswert, ___ er einige Längen hat.|wenngleich|zumal,infolgedessen,ehe|Роман вартий уваги, хоча місцями затягнутий.
C1|___ die Zeit knapp war, wurde alles fertig.|wenngleich|infolgedessen,nichtsdestotrotz,geschweige denn|Хоча часу було обмаль, усе встигли.
C1|Sie nahm das Angebot an, ___ sie Zweifel hatte.|wenngleich|zumal,nichtsdestotrotz,insofern|Вона прийняла пропозицію, хоча мала сумніви.
C1|Er blieb höflich, ___ ihn die Frage sichtlich ärgerte.|wenngleich|zumal,infolgedessen,geschweige denn|Він лишався ввічливим, хоча питання його помітно сердило.
C1|Die Methode ist wirksam, ___ sie sehr teuer ist.|wenngleich|zumal,ehe,infolgedessen|Метод дієвий, хоча дуже дорогий.
C1|Ich bleibe heute zu Hause, ___ es auch noch regnet.|zumal|wenngleich,infolgedessen,ehe|Сьогодні я залишуся вдома, тим паче що ще й дощить.
C1|Du solltest hingehen, ___ der Eintritt frei ist.|zumal|wenngleich,nichtsdestotrotz,ehe|Тобі варто піти, тим паче що вхід вільний.
C1|Das Angebot ist ideal, ___ wir keinen Makler bezahlen müssen.|zumal|wenngleich,infolgedessen,es sei denn|Пропозиція ідеальна, тим паче що не треба платити рієлторові.
C1|Wir nehmen lieber den Zug, ___ das Parken dort teuer ist.|zumal|wenngleich,insofern,nichtsdestotrotz|Ми краще поїдемо потягом, тим паче що паркування там дороге.
C1|Der Plan überzeugt niemanden, ___ die Zahlen nicht stimmen.|zumal|wenngleich,ehe,infolgedessen|План нікого не переконує, тим паче що цифри неправильні.
C1|Meine Schwester liebt Großstädte, ___ ich lieber auf dem Land lebe.|wohingegen|zumal,ehe,infolgedessen|Моя сестра любить великі міста, тоді як я радше живу в селі.
C1|Im Süden wird viel gebaut, ___ im Osten Wohnungen leer stehen.|wohingegen|ehe,infolgedessen,es sei denn|На півдні багато будують, тоді як на сході квартири стоять порожні.
C1|Er spart jeden Cent, ___ seine Frau gern Geld ausgibt.|wohingegen|ehe,insofern,geschweige denn|Він заощаджує кожен цент, тоді як його дружина любить витрачати гроші.
C1|Früher rauchte jeder Zweite, ___ es heute nur noch jeder Fünfte tut.|wohingegen|ehe,infolgedessen,es sei denn|Раніше курив кожен другий, тоді як сьогодні – лише кожен п’ятий.
C1|Die Mieten steigen weiter, ___ die Löhne kaum wachsen.|wohingegen|ehe,infolgedessen,geschweige denn|Оренда далі дорожчає, тоді як зарплати майже не ростуть.
C1|Wir essen im Garten, ___, es regnet.|es sei denn|zumal,wenngleich,infolgedessen|Ми їмо в саду, хіба що піде дощ.
C1|Ich bin um acht da, ___, der Zug hat Verspätung.|es sei denn|wohingegen,zumal,geschweige denn|Я буду о восьмій, хіба що потяг запізниться.
C1|Rufen Sie mich nicht an, ___, es ist wirklich dringend.|es sei denn|infolgedessen,ehe,wenngleich|Не телефонуйте мені, хіба що це справді терміново.
C1|Der Kurs findet statt, ___, es melden sich zu wenige an.|es sei denn|zumal,insofern,sosehr|Курс відбудеться, хіба що запишеться замало людей.
C1|Er geht nie ans Telefon, ___, seine Mutter ruft an.|es sei denn|wohingegen,infolgedessen,ehe|Він ніколи не бере слухавку, хіба що телефонує його мама.
C1|Er kann kein Ei kochen, ___ ein ganzes Menü.|geschweige denn|es sei denn,insofern,infolgedessen|Він не зварить навіть яйця, а тим паче цілого меню.
C1|Ich habe kaum Zeit zum Schlafen, ___ zum Lesen.|geschweige denn|es sei denn,insofern,wenngleich|Мені ледве вистачає часу на сон, не кажучи вже про читання.
C1|Sie spricht kein Wort Englisch, ___ Französisch.|geschweige denn|sosehr,es sei denn,ehe|Вона не знає жодного слова англійською, а тим паче французькою.
C1|Niemand wusste davon, ___ die Presse.|geschweige denn|infolgedessen,wohingegen,ehe|Ніхто про це не знав, а тим паче преса.
C1|Das Geld reicht nicht für die Miete, ___ für einen Urlaub.|geschweige denn|es sei denn,infolgedessen,sosehr|Грошей не вистачає на оренду, не кажучи вже про відпустку.
C1|Die Straße war überflutet, ___ fiel der Unterricht aus.|infolgedessen|nichtsdestotrotz,wenngleich,zumal|Вулицю затопило, унаслідок цього заняття скасували.
C1|Die Firma verlor ihren größten Kunden, ___ musste sie Stellen streichen.|infolgedessen|nichtsdestotrotz,wohingegen,ehe|Фірма втратила найбільшого клієнта, унаслідок цього довелося скорочувати людей.
C1|Er hatte die Frist übersehen, ___ verlor er den Anspruch.|infolgedessen|nichtsdestotrotz,zumal,es sei denn|Він проґавив строк, унаслідок цього втратив право на виплату.
C1|Der Server war überlastet, ___ ließen sich die Seiten nicht öffnen.|infolgedessen|nichtsdestotrotz,ehe,geschweige denn|Сервер був перевантажений, унаслідок цього сторінки не відкривалися.
C1|Es hatte wochenlang nicht geregnet, ___ stiegen die Preise für Gemüse.|infolgedessen|nichtsdestotrotz,sosehr,wenngleich|Тижнями не було дощу, унаслідок цього подорожчали овочі.
C1|Denk gut nach, ___ du unterschreibst.|ehe|zumal,wohingegen,infolgedessen|Добре подумай, перш ніж підписувати.
C1|___ ich es vergesse: Deine Mutter hat angerufen.|ehe|wenngleich,infolgedessen,nichtsdestotrotz|Перш ніж я забуду: телефонувала твоя мама.
C1|Es dauerte Stunden, ___ endlich Hilfe kam.|ehe|zumal,wenngleich,insofern|Минули години, перш ніж нарешті прийшла допомога.
C1|Geh nach Hause, ___ es dunkel wird.|ehe|wohingegen,wenngleich,es sei denn|Іди додому, перш ніж стемніє.
C1|___ wir anfangen, möchte ich alle begrüßen.|ehe|sosehr,infolgedessen,nichtsdestotrotz|Перш ніж почати, я хочу всіх привітати.
C1|___ ich mich auch bemühte, es klappte nicht.|sosehr|zumal,infolgedessen,ehe|Попри всі мої старання, нічого не виходило.
C1|___ er sie auch mag, heiraten will er nicht.|sosehr|infolgedessen,ehe,insofern|Хоч би як вона йому подобалася, одружуватися він не хоче.
C1|___ wir dich vermissen, du musst deinen Weg gehen.|sosehr|zumal,nichtsdestotrotz,geschweige denn|Хоч би як ми за тобою сумували, ти маєш іти своїм шляхом.
C1|___ ich deine Hilfe schätze, das schaffe ich allein.|sosehr|infolgedessen,ehe,es sei denn|Хоч би як я ціную твою допомогу, з цим я впораюся без неї.
C1|Er gab es nicht zu, ___ man ihn auch drängte.|sosehr|insofern,infolgedessen,geschweige denn|Він не зізнавався, хоч би як на нього тиснули.
C1|Wir fahren am Samstag, ___, das Wetter bleibt schön.|vorausgesetzt|wenngleich,zumal,infolgedessen|Ми поїдемо в суботу за умови, що погода буде гарна.
C1|Das klappt bestimmt, ___, alle helfen mit.|vorausgesetzt|geschweige denn,zumal,ehe|Це точно вийде за умови, що всі допоможуть.
C1|Du bekommst das Geld zurück, ___, du hast die Quittung noch.|vorausgesetzt|wohingegen,infolgedessen,wenngleich|Тобі повернуть гроші за умови, що в тебе є чек.
C1|Sie können früher gehen, ___, dass die Arbeit fertig ist.|vorausgesetzt|infolgedessen,zumal,ehe|Ви можете піти раніше за умови, що робота готова.
C1|Das Haus ist ein Schnäppchen, ___, das Dach ist dicht.|vorausgesetzt|zumal,ehe,geschweige denn|Будинок – вигідна покупка за умови, що дах не протікає.
C1|Er kennt die Stadt gut, ___ ist er der ideale Begleiter.|insofern|nichtsdestotrotz,wenngleich,zumal|Він добре знає місто, тож у цьому сенсі він ідеальний супутник.
C1|Niemand wurde verletzt, ___ hatten wir Glück.|insofern|nichtsdestotrotz,zumal,ehe|Ніхто не постраждав, у цьому сенсі нам пощастило.
C1|Die Regeln gelten für alle, ___ gibt es keine Ausnahme.|insofern|nichtsdestotrotz,wohingegen,wenngleich|Правила діють для всіх, тому винятків немає.
C1|Wir haben nichts bezahlt, ___ können wir uns nicht beschweren.|insofern|nichtsdestotrotz,ehe,zumal|Ми нічого не заплатили, тому не можемо скаржитися.
C1|Beide Seiten gaben nach, ___ war das Treffen ein Erfolg.|insofern|nichtsdestotrotz,wenngleich,geschweige denn|Обидві сторони поступилися, у цьому сенсі зустріч була успішна.
C1|Das Wetter war furchtbar, ___ hatten wir viel Spaß.|nichtsdestotrotz|infolgedessen,wenngleich,zumal|Погода була жахлива, проте нам було дуже весело.
C1|Der Weg ist steil, ___ lohnt sich die Wanderung.|nichtsdestotrotz|infolgedessen,wohingegen,ehe|Шлях крутий, проте похід того вартий.
C1|Sie war erkältet, ___ hielt sie den Vortrag.|nichtsdestotrotz|insofern,infolgedessen,wenngleich|Вона була застуджена, проте виступила з доповіддю.
C1|Die Kritiken waren schlecht, ___ war der Saal voll.|nichtsdestotrotz|infolgedessen,zumal,es sei denn|Відгуки були погані, проте зала була повна.
C1|Es gibt noch viele Fragen, ___ fangen wir heute an.|nichtsdestotrotz|infolgedessen,ehe,wenngleich|Питань іще багато, проте ми починаємо сьогодні.
`.trim().split('\n').map(s => { const [l, de, word, bad, uk] = s.split('|'); return { l, de, word, all: bad ? [word, ...bad.split(',')] : PAIRS, uk }; });
// номер речення – його місце в списку, за ним зберігається прогрес, тому нові речення додаємо лише в кінець
let conj = null;
const conjOn = () => lvl() > 2;
// на B2 і C1 можна взяти й речення попереднього рівня або все разом
const conjSets = () => lvl() === 3 ? ['B1'] : [LEVELS[lvl() - 1], LEVELS[lvl()], 'all'];
const conjSet = () => conjSets().includes(opt('conj')) ? opt('conj') : LEVELS[lvl()];
const conjAll = () => CONJ.map((c, i) => i).filter(i => conjSet() === 'all' ? LEVELS.indexOf(CONJ[i].l) <= lvl() : CONJ[i].l === conjSet());   // «разом» – до свого рівня включно
const strength = i => S.cj?.[i] || 0;            // скільки разів поспіль правильно, 0..3
// Спершу картка з перекладом і прикладом, потім речення: питаємо лише сполучники, які людина вже бачила на картці (або вже ставила правильно)
const linkWord = k => S.words.find(w => w.de === k && meta(w));
const linkWords = () => [...new Set(conjAll().map(i => CONJ[i].word))].map(linkWord).filter(Boolean);
const met = k => { const w = linkWord(k); return !w || w.n > 0 || CONJ.some((c, i) => c.word === k && strength(i) > 0); };
const conjPool = () => conjAll().filter(i => met(CONJ[i].word));
const low1 = (s, de) => de.startsWith('___') ? s[0].toUpperCase() + s.slice(1) : s;
function conjShow(next) {
  ses = null; quiz = null; les = null; conj = next;
  if (view() !== 'learn') location.hash = '#learn';
  render(); $('#focus')?.focus({ preventScroll: true }); scrollTo(0, 0);
}
const conjHub = () => conjShow({ hub: true });
// картки: спершу нові сполучники, а коли всі знайомі – ті, що знаєш найгірше
function conjLearn() {
  const all = linkWords(), neu = all.filter(w => !met(w.de)), size = opt('round');
  const pick = neu.length ? neu.slice(0, size < 10 ? size : 12) : mix(all, w => pct(w) / 25).slice(0, size);
  if (pick.length) begin('cards', pick, true);
}
// речення, де й хибні варіанти вже знайомі, йдуть раніше
function conjSent() {
  const pick = mix(conjPool(), i => strength(i) + (CONJ[i].all.every(met) ? 0 : .7)).slice(0, opt('round'));
  if (!pick.length) return conjHub();
  conjShow({ q: pick.map(i => ({ i })), ids: pick, bad: [], ok: 0, open: false, typed: '' });
}
function conjHome() {
  const l = linkWords(), neu = l.filter(w => !met(w.de)).length, n = conjPool().length, all = conjAll().length;
  const learn = main => `<button class="btn ${main ? '' : 'quiet'} big" data-act="conjLearn">${neu ? `1. Вивчити переклад: ${neu}` : 'Повторити картки'}</button>`;
  const sent = main => `<button class="btn ${main ? '' : 'quiet'} big" data-act="conjSent" ${n ? '' : 'disabled'}>${neu ? '2. ' : ''}Вставити в речення</button>`;
  return `<section class="links"><div class="lt"><h1 id="focus" tabindex="-1">Сполучники</h1><button class="ic" data-act="conjStop" aria-label="На головну" title="На головну">${CROSS}</button></div>
${lvl() > 3 ? seg('conj', conjSet(), conjSets().map(k => [k, k === 'all' ? 'разом' : k])) : ''}
<p class="lead soft">${neu ? 'Спершу картки з перекладом і прикладом, потім ті самі сполучники в реченнях.' : 'Усі сполучники вже знайомі. Тепер закріплюй їх у реченнях.'}</p>
<div class="steps">${neu ? learn(true) + sent(false) : sent(true) + learn(false)}</div><p class="note">${n < all ? `Відкрито речень: ${n} з ${all}. Решта відкриється після карток.` : `Речень: ${all}.`}</p>
<ul class="tough">${l.map(w => `<li>${rowBtn(w)}</li>`).join('')}</ul></section>`;
}
function conjPick(word) {
  if (!conj || conj.open || !conj.q.length) return;
  const { i, again } = conj.q[0], good = word === CONJ[i].word, l = today(), date = day();
  conj.open = true; conj.typed = word;
  S.log[date] = { ...l, r: l.r + 1 };
  if (good) conj.ok++; else if (!conj.bad.includes(i)) conj.bad.push(i);
  if (!again || !good) S.cj = { ...S.cj, [i]: good ? Math.min(3, strength(i) + 1) : 0 };
  save(); buzz(good); render(); if (TTS && !mute) say(whole1(CONJ[i]), true);
  $('#go')?.focus({ preventScroll: true }); whole();
}
// речення повністю, для голосу й переказу про помилку
const whole1 = c => { const p = c.word.split(' … '); let k = 0; return c.de.replace(/___/g, () => low1(p[k] ?? '', k++ ? '' : c.de)); };
function conjNext() {
  if (!conj?.open) return;
  const c = conj.q.shift();
  if (conj.typed !== CONJ[c.i].word) conj.q.splice(Math.min(3, conj.q.length), 0, { i: c.i, again: true });   // помилку повторюємо ще в цьому раунді
  conj.open = false; render(); $('#focus')?.focus({ preventScroll: true }); scrollTo(0, 0);
}
const rule = (w, bad) => `<p class="rule ${bad ? 'bad' : ''}"><b lang="de">${w}</b> – ${LINKS[w][0]}; ${LINKS[w][1]}.</p>`;
function conjView() {
  if (conj.hub) return conjHome();
  if (!conj.q.length) return conjEnd();
  const { i } = conj.q[0], c = CONJ[i], o = conj.open, good = conj.typed === c.word, parts = c.word.split(' … '), n = conj.ids.length;
  conj.q[0].opts ||= shuffle([...c.all]);
  let k = 0;
  const line = c.de.split('___').map(esc).join('\0').replace(/\0/g, () => `<span class="hole ${o ? 'on' : ''}">${o ? low1(parts[k], k++ ? '' : c.de) : '&nbsp;'.repeat(parts.length > 1 ? 5 : 9)}</span>`);
  return `<section class="study drill conj"><div class="top"><div class="track" role="progressbar" aria-label="Пройдено речень" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${conj.ok}"><i style="width:${conj.ok / n * 100}%"></i></div><span>${conj.ok} з ${n}</span><button class="ic" data-act="conjStop" aria-label="Завершити вправу" title="Завершити">${CROSS}</button></div>
${deck('card', `${o ? `<div class="corner"><button class="ic flag" data-act="bug" data-id="c${i}" aria-label="Помилка в реченні" title="Помилка в реченні">${FLAG}</button></div>` : ''}<div id="focus" tabindex="-1"><p class="ask">Встав сполучник · ${c.l}</p><p class="line" lang="de">${line}</p>${o ? `<p class="soft">${esc(c.uk)}</p>${TTS ? `<button class="say" data-act="conjSay">${SOUND}Послухати</button>` : ''}` : ''}</div>${o ? `<div class="ans" tabindex="-1"><p class="verdict ${good ? '' : 'bad'}" role="status">${good ? 'Правильно!' : `Твоя відповідь: <s lang="de">${esc(conj.typed)}</s>`}</p>${rule(c.word)}${good ? '' : rule(conj.typed, true)}</div>` : ''}`)}
<div class="acts ${o ? '' : 'by-gap'}">${o ? '<button class="btn one" data-act="conjNext" id="go">Далі</button>' : conj.q[0].opts.map(w => `<button class="btn quiet" data-act="conjPick" data-id="${w}" lang="de">${low1(w, w.includes('…') ? '' : c.de)}</button>`).join('')}</div></section>`;
}
function conjEnd() {
  const n = conj.ids.length, first = n - conj.bad.length, words = [...new Set(conj.bad.map(i => CONJ[i].word))], pool = conjAll(), firm = pool.filter(i => strength(i) > 1).length;
  return `<section class="end"><div class="hello">${catSit()}<p class="bubble" lang="de">${first >= n * .8 ? 'Super gemacht!' : first >= n * .5 ? 'Gut gemacht!' : 'Nicht aufgeben!'}</p></div>
<h1 id="focus" tabindex="-1">Сполучники</h1><p class="lead soft">З першої спроби – ${first} з ${n}. Засвоєно речень: ${firm} з ${pool.length}.</p>
${words.length ? `<div class="box rules"><h2>Повтори правила</h2>${words.map(w => rule(w)).join('')}</div>` : ''}
<div class="row"><button class="btn" data-act="conjSent">Наступний раунд</button><button class="btn quiet" data-act="conjStop">До сполучників</button></div></section>`;
}
