/* ---------- фраза дня: ідіоми, які кіт розуміє дослівно ---------- */
// вираз | дослівно | що це насправді | приклад | переклад прикладу | малюнок
// Малюнок: тло, потім предмети від найдальшого: «емодзі,x,y,розмір[,поворот]», «c:настрій[,x,y,масштаб]» – кіт, «%назва[,x,y,масштаб,поворот]» – намальоване нижче
const IDIOMS = `
Tomaten auf den Augen haben|мати помідори на очах|не бачити очевидного|Da steht es doch! Hast du Tomaten auf den Augen?|Та ось же написано! Невже не бачиш?|#fbe0a6 c:yes 🍅,83,50,34 🍅,114,50,34
Schwein haben|мати свиню|мати щастя|Der Zug hatte Verspätung, da haben wir Schwein gehabt.|Потяг запізнився, тож нам пощастило.|#f8dcd2 🍀,176,48,36 c:yes,10 🐷,146,112,68
einen Kater haben|мати кота|мати похмілля|Am ersten Januar hat die halbe Stadt einen Kater.|Першого січня пів міста з похмілля.|#d8ebee 🍾,30,106,48,-14 c:no,46,4 %ice,101,25 🥂,170,108,40
reinen Tisch machen|зробити чистий стіл|усе з’ясувати й почати з чистого аркуша|Lass uns endlich reinen Tisch machen.|Давай нарешті все з’ясуємо.|#e2edd9 c:yes,42,-10 %table 🧽,64,92,30,-10 ✨,150,86,28
nur Bahnhof verstehen|розуміти лише «вокзал»|нічогісінько не розуміти|Er redet über Technik, und ich verstehe nur Bahnhof.|Він говорить про техніку, а я нічогісінько не розумію.|#cfe3f0 🚂,148,108,74 ❓,28,56,40,-12 c:no,12 ❓,132,40,28,14
jemandem die Daumen drücken|тиснути комусь великі пальці|тримати за когось кулаки|Morgen ist die Prüfung? Ich drücke dir die Daumen!|Завтра іспит? Тримаю за тебе кулаки!|#fdeccb 👍,30,86,48,-14 c:yes 👍,170,86,48,14
auf dem Schlauch stehen|стояти на шлангу|не могти второпати, «тупити»|Sag das noch mal, ich stehe auf dem Schlauch.|Скажи ще раз, бо до мене не доходить.|#cfe6e4 %hose c:no,40,-8 💧,184,122,22
ins Fettnäpfchen treten|наступити в мисочку з жиром|бовкнути зайве, осоромитися|Mit dieser Frage ist er voll ins Fettnäpfchen getreten.|З цим питанням він добряче осоромився.|#fbd9a0 c:no,40,-8 %bowl,117,112
Da steppt der Bär|там ведмідь танцює степ|там гуляють на повну|Komm mit auf die Party, da steppt der Bär!|Ходімо на вечірку, там буде гаряче!|#e7def0 %disco c:yes,-4 🐻,146,104,80 🎵,110,40,28,-12 🎶,184,40,28,12
die Katze aus dem Sack lassen|випустити кішку з мішка|розкрити таємницю|Jetzt lass die Katze aus dem Sack: Wohin fahren wir?|Та розкривай уже таємницю: куди ми їдемо?|#e2edd9 c:yes,42,-8 %sack
Schmetterlinge im Bauch haben|мати метеликів у животі|бути закоханим|Wenn sie ihn sieht, hat sie Schmetterlinge im Bauch.|Коли вона його бачить, у неї метелики в животі.|#f8dcd2 c:yes 🦋,99,104,34 🦋,34,52,28,-16 🦋,168,40,30,14 🦋,178,98,22,-8
die Nase voll haben|мати повний ніс|бути ситим по горло|Ich habe die Nase voll von diesem Regen.|Цей дощ мені вже в печінках сидить.|#d8ebee 🌧️,32,44,44 c:no 🧻,99,64,26 🌧️,170,44,44
jemandem einen Bären aufbinden|прив’язати комусь ведмедя|навішати комусь локшини на вуха|Glaub ihm nicht, er will dir nur einen Bären aufbinden.|Не вір йому, він просто вішає тобі локшину на вуха.|#fdeccb c:no,26 🧸,140,108,60,10 %rope
um den heißen Brei herumreden|говорити довкола гарячої каші|ходити околяса|Red nicht um den heißen Brei herum!|Не ходи околяса!|#f7ddb8 c:idle,30 🍲,156,112,56 ♨️,156,54,30 💬,28,50,34
zwei Fliegen mit einer Klappe schlagen|убити двох мух однією мухобійкою|убити двох зайців одним пострілом|Mit dem Rad schlage ich zwei Fliegen mit einer Klappe.|З велосипедом я вбиваю двох зайців одним пострілом.|#e2edd9 c:yes,22 %swat,150,120,1,18 %fly,150,40 %fly,176,58
Das ist mir Wurst|це мені ковбаса|мені байдуже|Pizza oder Nudeln, das ist mir Wurst.|Піца чи макарони – мені байдуже.|#f8dcd2 c:idle %wurst,99,64
Alles hat ein Ende, nur die Wurst hat zwei|усе має кінець, лише ковбаса має два|усе колись закінчується|Schade, aber alles hat ein Ende, nur die Wurst hat zwei.|Шкода, але все колись закінчується.|#fbe0a6 c:no,42,-4 %wurst,99,106,2.1 1️⃣,20,120,26 2️⃣,180,120,26
einen Frosch im Hals haben|мати жабу в горлі|захрипнути|Entschuldigung, ich habe einen Frosch im Hals.|Перепрошую, щось у горлі дере.|#cfe6e4 c:no 🐸,99,76,34
den Nagel auf den Kopf treffen|влучити цвяхові в голову|влучити в саму точку|Mit dieser Antwort triffst du den Nagel auf den Kopf.|Такою відповіддю ти влучаєш у саму точку.|#d8ebee c:yes,14 %nail,154,126 🔨,164,58,48,-20 ✨,132,72,22
auf Wolke sieben schweben|ширяти на хмарі номер сім|бути на сьомому небі|Seit der Hochzeit schweben sie auf Wolke sieben.|Від самого весілля вони на сьомому небі.|#cfe3f0 ☁️,34,40,40 c:yes,42,-10 %cloud ❤️,170,44,28
ein Auge zudrücken|заплющити одне око|пробачити, удати, що не бачиш|Heute drücke ich noch einmal ein Auge zu.|Сьогодні я ще раз удам, що нічого не бачу.|#fdeccb c:idle %wink
jemandem auf den Keks gehen|іти комусь по печиву|діяти комусь на нерви|Dieser Lärm geht mir auf den Keks.|Цей шум діє мені на нерви.|#fbd9a0 🔊,26,58,34 c:no,42,-12 🍪,82,124,40 🍪,120,124,40
Da liegt der Hund begraben|там похований собака|ось де собака заритий|Der Akku ist leer. Da liegt also der Hund begraben!|Акумулятор порожній. Ось де собака заритий!|#e2edd9 c:idle,8 %grave 🦴,152,116,30,-20
Das ist nicht mein Bier|це не моє пиво|це не моя справа|Wer das bezahlt, ist nicht mein Bier.|Хто за це платить – не моя справа.|#fbe0a6 c:idle,16 🍺,154,106,64 %no,154,84
jemanden auf den Arm nehmen|взяти когось на руки|жартувати, глузувати з когось|Willst du mich auf den Arm nehmen?|Ти що, глузуєш із мене?|#f8dcd2 c:yes,24 💪,150,116,74 🐭,142,58,36
Eulen nach Athen tragen|носити сов до Афін|возити дрова до лісу|Dem Bäcker Brot schenken? Das heißt Eulen nach Athen tragen.|Дарувати пекареві хліб? Це як возити дрова до лісу.|#cfe3f0 🏛️,156,92,62 c:yes,4 🦉,99,118,34 🦉,130,120,28 🦉,176,40,24
seinen Senf dazugeben|додати свою гірчицю|вставити свої п’ять копійок|Er muss immer seinen Senf dazugeben.|Він завжди мусить вставити свої п’ять копійок.|#d8ebee c:yes,16 🌭,156,116,54 %mustard,150,66,1,24
die beleidigte Leberwurst spielen|грати ображену ліверну ковбасу|дутися|Spiel nicht die beleidigte Leberwurst!|Годі дутися!|#f7ddb8 %wurst,100,86,2.6,90 c:no,56,14,.72 💢,150,34,30
Da haben wir den Salat|ось і маємо салат|от тобі й маєш!|Der Strom ist weg. Da haben wir den Salat!|Світло зникло. От тобі й маєш!|#e2edd9 c:no,42,4 🥗,99,130,64 🥬,99,34,38,-8
jemandem reinen Wein einschenken|налити комусь чистого вина|сказати комусь усю правду|Ich muss dir reinen Wein einschenken.|Я мушу сказати тобі всю правду.|#f8dcd2 c:idle,8 🍾,140,60,46,-128 🍷,166,118,46
aus einer Mücke einen Elefanten machen|робити з комара слона|робити з мухи слона|Mach doch aus einer Mücke keinen Elefanten!|Не роби з мухи слона!|#cfe6e4 c:no,-8 🐘,148,112,86 🦟,104,44,26
den Kopf in den Sand stecken|встромити голову в пісок|ховати голову в пісок|Steck jetzt nicht den Kopf in den Sand!|Не ховай тепер голову в пісок!|#cfe3f0 ☀️,170,36,34 %tailup %sand 🦀,166,118,26
das fünfte Rad am Wagen sein|бути п’ятим колесом у возі|бути зайвим|Bei den beiden bin ich das fünfte Rad am Wagen.|З ними двома я п’яте колесо до воза.|#fdeccb 🚗,58,106,84 c:no,104,20,.8 %wheel,118,112
kalte Füße bekommen|дістати холодні ноги|злякатися й передумати|Kurz vor der Hochzeit bekam er kalte Füße.|Перед самим весіллям він злякався й передумав.|#cfe3f0 ❄️,30,48,32 c:no,42,-6 🧊,84,124,32 🧊,117,124,32 ❄️,172,70,26
mit jemandem Pferde stehlen können|могти красти з кимось коней|іти з кимось у розвідку|Mit ihr kann man Pferde stehlen.|З нею можна в розвідку йти.|#e7def0 🌙,172,34,30 🐎,140,108,72 c:yes,-2 %mask,55,38
ein Brett vor dem Kopf haben|мати дошку перед лобом|не бачити найпростішого|Natürlich! Ich hatte ein Brett vor dem Kopf.|Звісно! Голова зовсім не варила.|#cfe6e4 c:no %board
Schnee von gestern sein|бути вчорашнім снігом|бути давно неактуальним|Der Streit? Das ist doch Schnee von gestern.|Та сварка? Це вже давно в минулому.|#cfe3f0 ❄️,28,40,26 c:idle,14 ⛄,154,112,72 📅,150,34,28
zusammenhalten wie Pech und Schwefel|триматися разом, як смола й сірка|бути нерозлийвода|Die zwei halten zusammen wie Pech und Schwefel.|Вони нерозлийвода.|#fbd9a0 c:yes,-2,6,.9 g:yes,88,6,.9 ❤️,99,36,26
Hummeln im Hintern haben|мати джмелів у попі|не всидіти на місці|Sitz still! Hast du Hummeln im Hintern?|Сиди спокійно! Шило в тебе, чи що?|#fbe3a8 c:no,30,-3 🐝,150,104,34 🐝,176,72,26,-20 🐝,146,58,22,16
die Kirche im Dorf lassen|залишити церкву в селі|не перебільшувати|Lass die Kirche im Dorf, so schlimm ist es nicht.|Не перебільшуй, усе не так погано.|#cfe6e4 🏡,30,110,40 ⛪,154,108,76 c:yes,34
Äpfel mit Birnen vergleichen|порівнювати яблука з грушами|порівнювати непорівнюване|Du vergleichst Äpfel mit Birnen.|Ти порівнюєш непорівнюване.|#e2edd9 c:idle,42,-4 %scale 🍎,46,76,34 🍐,152,76,34
auf großem Fuß leben|жити на великій нозі|жити на широку ногу|Seit dem Lottogewinn leben sie auf großem Fuß.|Після виграшу в лотерею вони живуть на широку ногу.|#fbe0a6 👣,150,106,76 c:yes,10,10 %crown,66,21 💰,28,120,28
jemandem den Wind aus den Segeln nehmen|забрати комусь вітер із вітрил|обеззброїти когось|Mit einem Lächeln nahm sie ihm den Wind aus den Segeln.|Усмішкою вона його обеззброїла.|#cfe3f0 💨,28,48,38 ⛵,150,106,78 c:yes,12 %sea
im Eimer sein|бути у відрі|зламатися, піти прахом|Mein Handy ist im Eimer.|Моєму телефону гаплик.|#d8ebee c:no,42,-8 %bucket 📱,150,116,34,24
unter die Haube kommen|потрапити під чепець|одружитися|Endlich kommt auch mein Bruder unter die Haube.|Нарешті й мій брат одружується.|#f8dcd2 💍,28,62,34 c:yes %bonnet 💐,160,112,48
jemandem Löcher in den Bauch fragen|пропитати комусь дірки в животі|замучити когось питаннями|Die Kinder fragen mir Löcher in den Bauch.|Діти замучили мене питаннями.|#fdeccb ❓,30,56,38,-12 c:no %holes ❓,168,50,42,12 ❔,178,110,28,-8
Krokodilstränen weinen|плакати крокодилячими сльозами|удавати, що плачеш|Das sind doch nur Krokodilstränen.|Та це ж крокодилячі сльози.|#cfe6e4 c:no,8 💧,49,58,18 💧,81,58,18 🐊,152,112,74 💧,132,78,16
jemanden auf die Palme bringen|загнати когось на пальму|розлютити когось|Dieser Lärm bringt mich auf die Palme!|Цей шум доводить мене до сказу!|#cfe3f0 🌴,132,112,112 c:no,84,-6,.62 💢,166,30,28 🔊,30,108,44
einen Vogel haben|мати пташку|бути несповна розуму|Im Winter in kurzer Hose? Du hast wohl einen Vogel!|Узимку в шортах? Та чи ти при своєму розумі?|#fbd9a0 c:idle,42,18 🐦,99,36,36 🎵,150,40,24,12
die Ohren steif halten|тримати вуха рівно|триматися, не занепадати духом|Halt die Ohren steif, bald ist Wochenende!|Тримайся, скоро вихідні!|#e2edd9 c:yes,42,20 %ears 💪,168,112,44
Haare auf den Zähnen haben|мати волосся на зубах|бути гострим на язик|Vorsicht, die Chefin hat Haare auf den Zähnen.|Обережно, начальниця гостра на язик.|#e7def0 c:yes %teeth ✂️,168,110,40
Den Letzten beißen die Hunde|останнього кусають собаки|останньому завжди найгірше|Beeil dich, den Letzten beißen die Hunde!|Поквапся, бо останньому завжди найгірше!|#fdeccb c:no,70,-2 🐕,30,114,56 💨,176,110,30
sich zum Affen machen|робити з себе мавпу|клеїти дурня|Für die Kinder mache ich mich gern zum Affen.|Заради дітей я залюбки клею дурня.|#fbe3a8 c:yes,2 🐵,146,102,74 🍌,176,40,34,-20
ein Wolf im Schafspelz|вовк в овечій шкурі|небезпечна людина, що вдає добру|Trau ihm nicht, er ist ein Wolf im Schafspelz.|Не вір йому, це вовк в овечій шкурі.|#cfe6e4 🐑,150,112,78 c:no,2 🐺,176,72,34
in den sauren Apfel beißen|вкусити кисле яблуко|зробити неприємне, бо треба|Wir müssen in den sauren Apfel beißen und zahlen.|Нічого не вдієш, доведеться заплатити.|#e2edd9 c:no 🍏,99,72,38 🍋,170,110,40
Perlen vor die Säue werfen|кидати перли перед свиньми|метати бісер перед свиньми|Guter Wein für ihn? Das sind Perlen vor die Säue.|Добре вино для нього? Це бісер перед свиньми.|#f8dcd2 c:yes,-2 %pearls 🐖,154,114,64
nicht alle Tassen im Schrank haben|мати не всі чашки в шафі|не мати клепки в голові|Der hat doch nicht alle Tassen im Schrank!|У нього точно клепки бракує!|#d8ebee c:no,6 %shelf ☕,132,58,26 ☕,166,96,26 ❔,166,58,24
etwas durch die Blume sagen|сказати щось крізь квітку|м’яко натякнути|Sie hat es ihm durch die Blume gesagt.|Вона м’яко йому на це натякнула.|#f8dcd2 c:yes 🌻,99,68,46 💬,164,44,36
Da lachen ja die Hühner|з цього навіть кури сміються|курям на сміх|Zehn Euro für ein Wasser? Da lachen ja die Hühner!|Десять євро за воду? Курям на сміх!|#fbe0a6 c:yes,34 🐔,28,112,46 🐔,166,112,46 😂,166,56,28
wo sich Fuchs und Hase gute Nacht sagen|де лис і заєць бажають одне одному на добраніч|у глушині|Er wohnt dort, wo sich Fuchs und Hase gute Nacht sagen.|Він живе в глушині, де Макар телят не пас.|#cfe3f0 🌙,100,32,30 🌲,14,96,50 🌲,186,96,50 c:yes,40,30,.7 🦊,46,114,46 🐰,154,114,46
einen Ohrwurm haben|мати хробачка у вусі|не могти позбутися мелодії|Seit heute Morgen habe ich einen Ohrwurm.|Від самого ранку в голові крутиться мелодія.|#e7def0 🎶,30,52,36,-10 c:idle 🐛,138,26,32,-20 🎵,170,72,30,12
jemandem einen Korb geben|дати комусь кошик|дати комусь гарбуза|Er wollte tanzen, aber sie gab ihm einen Korb.|Він хотів танцювати, а вона дала йому гарбуза.|#fbd9a0 c:no,10 🧺,152,114,64 💔,152,52,30
das Geld zum Fenster hinauswerfen|викидати гроші у вікно|викидати гроші на вітер|Noch ein Auto? Du wirfst das Geld zum Fenster hinaus!|Ще одне авто? Ти викидаєш гроші на вітер!|#cfe3f0 %window c:yes,2 💶,142,50,28,-14 💶,170,80,26,12 💶,148,108,24,30
Morgenstund hat Gold im Mund|ранкова година має золото в роті|хто рано встає, тому Бог дає|Steh auf! Morgenstund hat Gold im Mund.|Вставай! Хто рано встає, тому Бог дає.|#fbe0a6 🌅,38,60,58 c:yes,50 %gold ⏰,176,112,38
den Bock zum Gärtner machen|зробити цапа садівником|пустити цапа в город|Er verwaltet die Kasse? Da macht man den Bock zum Gärtner!|Він відповідає за касу? Це ж пустити цапа в город!|#e2edd9 c:no,-4 🐐,150,106,74 🥕,108,122,30 🥬,186,122,28
ein alter Hase sein|бути старим зайцем|бути дуже досвідченим|Frag Karin, sie ist ein alter Hase.|Спитай Карін, вона в цьому собаку з’їла.|#fdeccb c:yes,4 🐇,150,110,72 👓,164,68,34 🎓,164,42,28
einen Zahn zulegen|додати зуб|піддати ходу|Leg mal einen Zahn zu, der Bus kommt gleich!|Піддай ходу, автобус от-от буде!|#cfe6e4 💨,24,100,34 c:yes,44 🦷,168,90,48 ➕,150,44,22
etwas auf die lange Bank schieben|посунути щось на довгу лавку|відкладати на потім|Schieb den Zahnarzt nicht auf die lange Bank!|Не відкладай зубного на потім!|#e2edd9 %bench c:idle,4,-14 📁,130,92,34 📁,166,92,34
jemandem aufs Dach steigen|залізти комусь на дах|насварити когось|Passiert das noch einmal, steigt dir der Chef aufs Dach.|Якщо це повториться, начальник тобі всипле.|#cfe3f0 🏠,100,120,88 c:no,64,-8,.6 💢,150,34,28
aus allen Wolken fallen|упасти з усіх хмар|бути приголомшеним|Als sie das hörte, fiel sie aus allen Wolken.|Почувши це, вона була приголомшена.|#cfe3f0 ☁️,36,42,56 ☁️,164,42,56 ☁️,100,28,48 c:no,52,24,.8 💨,52,112,24,-90 💨,150,112,24,-90
Öl ins Feuer gießen|лити олію у вогонь|підливати олії у вогонь|Sag lieber nichts, du gießt nur Öl ins Feuer.|Краще мовчи, ти лише підливаєш олії у вогонь.|#fbd9a0 c:no,2 🔥,152,116,56 %oil,146,52,1,-60
den Faden verlieren|загубити нитку|збитися з думки|Moment, jetzt habe ich den Faden verloren.|Стривай, у мене думка загубилася.|#f8dcd2 %thread c:no,20 🧶,164,114,50
jemandem nicht das Wasser reichen können|не могти подати комусь води|і близько не дорівнятися до когось|Beim Kochen kann ihr keiner das Wasser reichen.|На кухні з нею ніхто не зрівняється.|#cfe6e4 c:no,6 🥛,150,116,50 👑,150,54,34
sich freuen wie ein Schneekönig|радіти, як сніговий король|радіти, як дитина|Er freut sich wie ein Schneekönig.|Він радіє, як мала дитина.|#cfe3f0 ❄️,28,48,30 c:yes,42,12 %crown,99,23 ❄️,172,60,34 ❄️,160,112,24
eine lange Leitung haben|мати довгий дріт|повільно розуміти|Heute habe ich eine lange Leitung.|Сьогодні до мене все довго доходить.|#fdeccb %cable c:idle,34 📞,170,60,38 💡,24,50,30
Hahn im Korb sein|бути півнем у кошику|бути єдиним чоловіком серед жінок|Im Tanzkurs ist er Hahn im Korb.|На танцях він єдиний хлопець серед дівчат.|#fbe0a6 c:idle,2 🐓,148,82,50 🧺,148,116,56 🐔,184,118,26
mit Kanonen auf Spatzen schießen|стріляти з гармати по горобцях|перестаратися через дрібницю|Ein Anwalt für so was? Das heißt mit Kanonen auf Spatzen schießen.|Адвокат через таке? Це стріляти з гармати по горобцях.|#e2edd9 c:yes,-2 %cannon,118,112 🐦,176,44,24
sich mit fremden Federn schmücken|прикрашатися чужим пір’ям|привласнювати чужі заслуги|Das war meine Idee! Er schmückt sich mit fremden Federn.|Це була моя ідея! Він привласнює чужі заслуги.|#cfe6e4 🦚,150,104,74 c:yes,10,16 %feathers,66,22
den Gürtel enger schnallen|затягнути пасок тугіше|затягнути паски|Diesen Monat müssen wir den Gürtel enger schnallen.|Цього місяця доведеться затягнути паски.|#fbd9a0 c:no %belt 💸,168,54,38
die Flinte ins Korn werfen|кинути рушницю в збіжжя|скласти зброю, здатися|Wirf nicht gleich die Flinte ins Korn!|Не здавайся одразу!|#fbe3a8 c:no,2 🌾,128,112,50 🌾,158,114,56 🌾,186,112,48 %gun,150,66,1,24
jemandem Honig um den Bart schmieren|мастити комусь медом бороду|підлещуватися|Er schmiert dem Chef Honig um den Bart.|Він підлещується до начальника.|#fbe0a6 🍯,30,112,48 c:yes,38 %honey 🐝,160,44,26
wie ein Fisch im Wasser|як риба у воді|почуватися у своїй стихії|In Berlin fühlt sie sich wie ein Fisch im Wasser.|У Берліні вона як риба у воді.|#cfe3f0 c:yes,8,-2 🐟,154,72,46 %sea ⚪,176,44,10 ⚪,168,30,7
jemanden an der Nase herumführen|водити когось за ніс|дурити когось|Sie führt uns alle an der Nase herum.|Вона всіх нас водить за ніс.|#f8dcd2 c:no,10 %leash 🐭,166,108,56
sich etwas hinter die Ohren schreiben|записати собі щось за вухами|зарубати собі на носі|Schreib dir das hinter die Ohren!|Зарубай собі це на носі!|#e7def0 c:idle ✏️,146,34,42,-10 📝,168,110,42
Stille Wasser sind tief|тихі води глибокі|у тихому болоті чорти водяться|Er redet wenig, aber stille Wasser sind tief.|Він говорить мало, але в тихому болоті чорти водяться.|#cfe6e4 c:idle,40,-6 %sea 🐙,150,122,34 🐟,40,124,20
die Sau rauslassen|випустити свиню|відриватися на повну|Am Wochenende lassen wir die Sau raus!|На вихідних відірвемося на повну!|#f8dcd2 %gate c:yes,-4 🐖,154,112,66 🎉,176,44,32
schlafen wie ein Murmeltier|спати, як бабак|спати, як убитий|Er schläft wie ein Murmeltier.|Він спить, як бабак.|#d8ebee 🌙,30,46,32 c:yes,24,14 %blanket 💤,150,46,36
etwas in den falschen Hals bekommen|дістати щось не в те горло|зрозуміти не так і образитися|Er hat meinen Witz in den falschen Hals bekommen.|Він не так зрозумів мій жарт і образився.|#fbd9a0 🦒,154,110,84 c:no,2 💬,104,36,32
Das ist ein Katzensprung|це котячий стрибок|це зовсім поруч, рукою подати|Bis zum Bahnhof ist es nur ein Katzensprung.|До вокзалу рукою подати.|#cfe6e4 %jump c:yes,56,2,.72 🏠,24,112,42 🚉,176,112,42
für die Katz sein|бути для кішки|бути марним|Die ganze Arbeit war für die Katz.|Уся робота – коту під хвіст.|#fdeccb 📚,32,112,46 c:yes 🎁,164,112,46 ❤️,150,44,24
Katz und Maus spielen|грати в кішку й мишу|гратися в кота й мишу|Er spielt mit der Polizei Katz und Maus.|Він грається з поліцією в кота й мишу.|#e2edd9 c:yes,2 🐁,150,114,48 🧀,182,118,28 💨,120,112,22
Nachts sind alle Katzen grau|уночі всі кішки сірі|у темряві різниці не видно|Nimm die billige Lampe, nachts sind alle Katzen grau.|Бери дешевшу лампу, уночі всі кішки сірі.|#3c5078 🌙,164,42,36 ⭐,30,34,16 ⭐,130,26,12 g:idle,36
wie Hund und Katze sein|бути як собака з кішкою|постійно сваритися|Die beiden sind wie Hund und Katze.|Вони живуть як кіт із собакою.|#f8dcd2 c:no,-2 🐶,150,104,72 ⚡,104,48,32
Da beißt sich die Katze in den Schwanz|тут кішка кусає себе за хвіст|це зачароване коло|Ohne Job keine Wohnung, ohne Wohnung kein Job: Da beißt sich die Katze in den Schwanz.|Без роботи немає житла, без житла немає роботи – зачароване коло.|#fbd9a0 %ring c:no,52,8,.8
Übung macht den Meister|вправа робить майстра|усе приходить із практикою|Nur Mut, Übung macht den Meister!|Сміливіше, усе приходить із практикою!|#e2edd9 🏆,154,110,62 c:yes,8,10 🎓,64,32,44
grün hinter den Ohren sein|бути зеленим за вухами|бути ще зеленим, недосвідченим|Er ist noch grün hinter den Ohren.|Він іще зовсім зелений.|#cfe6e4 🌿,60,34,38,-24 🌿,140,34,38,24 c:idle 🌱,168,112,40
jemandem steht das Wasser bis zum Hals|комусь вода по шию|хтось у великій скруті|Der Firma steht das Wasser bis zum Hals.|Фірма ледь тримається на плаву.|#cfe3f0 c:no,42,6 %flood 🦆,162,82,34
blaumachen|робити синє|прогулювати|Bei dem Wetter mache ich heute blau.|За такої погоди я сьогодні прогуляю.|#a9cbe0 ☀️,168,38,36 c:yes,30 🕶️,87,56,56 🏖️,160,112,58
ins Schwarze treffen|влучити в чорне|влучити в яблучко|Mit diesem Geschenk triffst du ins Schwarze.|Такий подарунок – просто в яблучко.|#fbe0a6 c:yes,2 🎯,152,102,74
die Weisheit mit Löffeln gegessen haben|наїстися мудрості ложками|вважати себе найрозумнішим|Er glaubt, er hat die Weisheit mit Löffeln gegessen.|Він думає, що найрозумніший.|#e7def0 📚,32,112,44 c:yes,38,10 🥄,132,82,44,-40 🎓,94,32,42
`.trim().split('\n').map(l => { const [de, lit, uk, ex, exUk, art] = l.split('|'); return { de, lit, uk, ex, exUk, art }; });
const PROP = (() => {
  const W = '#fffdf8', K = '#22332b', O = '#ec8a3c', G = '#1f4d3a', L = '#5c9a68', R = '#b23f3b', B = '#2b6596', Y = '#f6c65b', A = '#8fc1e4', N = '#8a5a34', N2 = '#6b4226';
  const p = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`, l = (d, s, w, x = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`, c = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`, r = (x, y, w, h, q, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
  const cup = (x, y) => r(x - 9, y - 8, 18, 15, 5, W) + l(`M${x + 9} ${y - 4}q7 3 0 7`, W, 3);
  return {
    ice: p('M-24 9C-26-5-14-13 0-13s26 8 24 22z', A) + p('M-24 9c2-8 8-12 14-13-5 5-6 9-6 13z', '#fff8') + p('M-6-13l-4-8h20l-4 8z', B),
    table: r(10, 88, 180, 12, 5, N) + r(10, 88, 180, 5, 3, '#a9713f') + r(24, 100, 10, 34, 2, N2) + r(166, 100, 10, 34, 2, N2),
    hose: l('M-6 120C24 102 40 126 70 120s50-6 74-1 40-10 62-32', '#2c6a50', 12) + l('M-6 117C24 99 40 123 70 117', '#7bb388', 3) + p('M178 88l22-15 9 13-21 14z', O),
    bowl: '<ellipse cx="0" cy="4" rx="27" ry="13" fill="#4a8cc4"/><ellipse cx="0" cy="-1" rx="27" ry="9" fill="#2b6596"/><ellipse cx="0" cy="-1" rx="22" ry="6.500" fill="#f6dc8b"/>' + p('M-15-4c-1-12 4-19 15-19s15 7 14 18c-8 5-21 5-29 1z', '#f3ab64') + l('M-7-13v5M0-15v6M7-13v5', '#b8611f', 2) + c(24, -14, 3, '#f6dc8b') + c(-27, -11, 2.4, '#f6dc8b'),
    disco: l('M100 0v14', K, 2) + c(100, 28, 15, '#b9c6da') + l('M85 28h30M88 20h24M88 36h24M100 13v30M93 14q-5 14 0 28M107 14q5 14 0 28', W, 1.4) + l('M74 18l-9-4M72 32l-10 2M126 18l9-4M128 32l10 2', Y, 3),
    sack: p('M54 134c-10-30 2-50 14-60 20 9 42 9 62 0 12 10 24 30 14 60z', '#c9a36a') + p('M62 80c22 12 52 12 74 0l-3-9c-20 9-48 9-68 0z', '#a9834c') + l('M66 100q6 12 2 26M130 98q-7 12-2 28', '#a9834c', 3) + r(88, 96, 24, 18, 3, '#e3c58f'),
    rope: l('M66 88q22 14 46 6t44-10', N, 4) + l('M124 100q16 10 32 0', N, 4),
    swat: r(-3, -46, 6, 50, 3, N2) + r(-17, -84, 34, 40, 6, R) + l('M-8-78v28M0-78v28M8-78v28M-12-72h24M-12-64h24M-12-56h24', W, 1.6),
    fly: `<ellipse cx="-6" cy="-5" rx="7" ry="4" fill="#fff" opacity=".9" transform="rotate(30 -6 -5)"/><ellipse cx="6" cy="-5" rx="7" ry="4" fill="#fff" opacity=".9" transform="rotate(-30 6 -5)"/><ellipse rx="5" ry="7" fill="${K}"/>` + c(0, -8, 4, K) + l('M-9 9q-6 6-14 3', K, 1.4, 'stroke-dasharray="1 4"'),
    wurst: l('M-26-4q26 16 52 0', '#8a3b22', 19) + l('M-26-4q26 16 52 0', '#b9542f', 14) + l('M-22-7q22 12 40 2', '#e08a5e', 3) + p('M-35-7l-8-5 1 9-5 7 10-3zM35-7l8-5-1 9 5 7-10-3z', '#8a3b22'),
    nail: r(-4, -40, 8, 42, 2, '#7d93a1') + r(-12, -46, 24, 8, 3, '#5d7280') + r(-28, 0, 56, 12, 3, N),
    cloud: p('M40 122c-16 0-22-12-14-22 4-6 12-8 18-6 4-14 26-18 36-8 8-10 30-10 38 0 12-8 30-2 34 10 12-2 22 6 20 16-1 7-8 10-14 10z', W) + `<text x="100" y="118" text-anchor="middle" font-size="24" font-weight="800" fill="${B}">7</text>`,
    wink: r(74, 28, 19, 20, 9, '#ec9a4e') + l('M75 40q8 6 16 0', K, 3.6),
    grave: p('M112 128c4-22 18-30 40-30s38 8 42 30z', N) + p('M112 128c4-22 18-30 40-30-14 6-20 14-22 30z', '#a9713f') + r(148, 46, 8, 54, 2, N2) + p('M126 46h48l9 11-9 11h-48z', '#c98f55') + `<text x="149" y="64" text-anchor="middle" font-size="16">🐾</text>`,
    no: l('M-26 26L26-26', R, 8) + `<circle r="36" fill="none" stroke="${R}" stroke-width="8"/>`,
    mustard: r(-9, -30, 18, 34, 5, Y) + p('M-7-30l4-13h6l4 13z', '#d9a23a') + r(-9, -20, 18, 11, 0, W) + l('M-1 -44q-6 -8 2 -14', '#d9a23a', 0),
    tailup: l('M112 72C134 44 118 26 140 14', '#e08a3e', 13) + p('M52 112c-4-40 18-62 46-62s46 24 42 62z', '#ec9a4e') + p('M104 51c26 4 40 28 36 61h-18c4-26-2-48-18-61z', '#cf7027', 'opacity=".3"') + l('M66 78l12 3M62 90l12 1M130 80l-10 3', '#b8611f', 4) + r(58, 98, 24, 16, 8, '#f3ab64') + r(110, 98, 24, 16, 8, '#f3ab64'),
    sand: p('M-4 134V110c30-14 60-14 100-6s70 2 108-6v36z', '#ecd29a') + p('M28 112c14-12 54-12 72 0 8 6-80 8-72 0z', '#dcbd7c') + c(30, 122, 2, '#c9a968') + c(120, 122, 2, '#c9a968') + c(144, 116, 1.6, '#c9a968'),
    wheel: `<circle r="30" fill="none" stroke="${K}" stroke-width="13"/><circle r="22" fill="#cdd6da"/><circle r="6" fill="${K}"/>` + l('M0-18V-9M0 18V9M-18 0h9M18 0H9', '#7d93a1', 5),
    mask: p('M-33-8c12-8 22-4 33 0 11-4 21-8 33 0 2 10-6 18-16 18-8 0-12-6-17-10-5 4-9 10-17 10-10 0-18-8-16-18z', K) + '<ellipse cx="-16" cy="0" rx="6" ry="5" fill="#fff"/><ellipse cx="16" cy="0" rx="6" ry="5" fill="#fff"/>' + c(-14, 1, 2.6, K) + c(18, 1, 2.6, K),
    board: r(38, 20, 122, 25, 4, '#c98f55') + r(38, 20, 122, 7, 4, '#dba96f') + l('M50 36h34M96 38h40M112 32h34', '#a9713f', 2) + c(46, 32, 2.6, N2) + c(152, 32, 2.6, N2) + l('M80 54q4-4 8 0M110 54q4-4 8 0', K, 0),
    scale: l('M100 124V60', N2, 7) + r(78, 120, 44, 9, 3, N2) + l('M42 62h116', N2, 6) + c(100, 60, 7, Y) + l('M42 62l-18 28h40zM158 62l-18 28h40z', N, 1.8) + p('M20 90h48c-3 12-10 16-24 16s-21-4-24-16zM132 90h48c-3 12-10 16-24 16s-21-4-24-16z', Y),
    crown: p('M-22 8V-14l11 9L0-18l11 13 11-9V8z', Y) + r(-22, 4, 44, 7, 2, '#d9a23a') + c(0, -18, 3, R) + c(-22, -14, 2.6, B) + c(22, -14, 2.6, B) + c(0, 7.500, 2.4, R),
    sea: p('M-4 108q13-9 26 0t26 0 26 0 26 0 26 0 26 0 26 0 26 0v30H-4z', '#4a8cc4', 'opacity=".88"') + l('M14 122q8-5 16 0M104 120q8-5 16 0M168 124q8-5 16 0', W, 2.4, 'opacity=".7"'),
    bucket: p('M56 76h88l-10 56H66z', '#9fb4c0') + p('M118 76h26l-10 56h-20z', '#0002') + '<ellipse cx="100" cy="76" rx="44" ry="8" fill="none" stroke="#7d93a1" stroke-width="5"/>' + l('M60 96h80', '#7d93a1', 3) + l('M56 78C40 120 60 128 70 122', '#7d93a1', 0),
    bonnet: '<path d="M50 60C36 22 62-4 99-4s63 26 49 64c-4 6-12 4-12-2 6-30-8-48-37-48S56 28 62 58c0 6-8 8-12 2z" fill="#fffdf8" stroke="#e4dcc8" stroke-width="2"/>' + l('M50 52q-6 6 0 12M148 52q6 6 0 12M54 28q-8 0-8 8M144 28q8 0 8 8M76 6q-6-4-10 2M122 6q6-4 10 2', '#e4dcc8', 3) + l('M60 64q18 16 34 8M138 64q-18 16-34 8', '#f3b7a6', 4) + p('M99 74l-14-8v16zM99 74l14-8v16z', '#e2705f'),
    holes: [[92, 86, 8], [110, 98, 6], [90, 106, 5], [106, 80, 4]].map(([x, y, q]) => c(x, y, q, '#b8611f') + c(x, y + 1, q * .72, '#fdeccb')).join(''),
    ears: p('M62 42C52 8 58-14 68-16c10 4 16 26 16 46zM136 42c10-34 4-56-6-58-10 4-16 26-16 46z', '#ec9a4e') + p('M66 34c-4-20-2-36 3-40 5 6 8 22 8 36zM132 34c4-20 2-36-3-40-5 6-8 22-8 36z', '#f3b7a6') + l('M58 40 60-6M140 40l-2-46', N, 4) + l('M52 14l14-2M134 12l14 2', W, 5),
    teeth: p('M78 48h42c2 14-8 22-21 22s-23-8-21-22z', '#6b2a24') + r(80, 48, 38, 10, 2, W) + l('M89.500 48v10M99 48v10M108.500 48v10', '#e4dcc8', 1.4) + l('M82 57q-3 6-1 10M86 58q0 6-3 10M92 58q1 6-1 10M97 58q-1 6 1 10M103 58q2 5 0 10M108 58q0 6 3 9M113 58q2 5 1 10', N2, 1.9),
    pearls: [[96, 78], [106, 68], [118, 64], [129, 70], [100, 122], [110, 118], [122, 122]].map(([x, y]) => c(x, y, 5, W) + c(x - 1.500, y - 1.500, 1.6, '#cfe0ea')).join(''),
    shelf: r(112, 28, 82, 96, 5, N) + r(118, 34, 70, 84, 2, N2) + r(116, 70, 74, 6, 1, '#a9713f') + r(116, 108, 74, 6, 1, '#a9713f') + cup(133, 62) + cup(133, 100),
    window: r(118, 12, 78, 104, 4, N) + r(125, 19, 64, 90, 1, '#e6f1e4') + r(112, 112, 90, 9, 2, '#a9713f') + p('M125 109V94c20-12 44-10 64-2v17z', L),
    gold: r(93, 47, 28, 14, 3, '#d9a23a') + p('M93 47h28l-4 6H97z', '#f9e08a') + l('M126 44l6-4M128 53h7M126 61l6 4', Y, 3),
    bench: r(-6, 96, 212, 11, 4, '#c98f55') + r(-6, 96, 212, 4, 2, '#dba96f') + r(16, 106, 9, 28, 2, N) + r(92, 106, 9, 28, 2, N) + r(172, 106, 9, 28, 2, N),
    oil: r(-11, -26, 22, 40, 6, '#e7c85a') + r(-5, -40, 10, 15, 2, L) + r(-11, -14, 22, 14, 0, W) + p('M-3 -46c4 6 5 8 5 10a5 5 0 0 1-10 0c0-2 1-4 5-10z', '#e7c85a'),
    thread: l('M70 60C110 30 100 100 128 88s6-52 24-40 8 40 12 56', R, 3.6),
    cable: l('M174 76C196 112 150 126 128 118S96 86 72 104 34 130 16 112 40 70 26 56', K, 4.500),
    cannon: p('M-34-22l58-24 12 26-58 26z', '#3c4a5a') + p('M20-46l8-3 14 30-7 3z', K) + l('M-6-4h-34', N2, 7) + `<circle cx="-8" cy="4" r="17" fill="none" stroke="${N}" stroke-width="6"/>` + l('M-8-12v32M-24 4h32M-19-7l22 22M3-7l-22 22', N, 2.6) + c(54, -48, 7, K) + l('M40-30l8 4M34-42l4-8', O, 3),
    feathers: [[-20, B, -34], [-7, L, -12], [7, O, 12], [20, R, 34]].map(([x, f, a]) => `<g transform="translate(${x} 20) rotate(${a})">${p('M0 0C-9-14-7-32 0-42 7-32 9-14 0 0z', f)}${c(0, -28, 3.6, Y)}${l('M0 2V-36', '#0003', 1.6)}</g>`).join(''),
    belt: p('M66 92c20 8 46 8 66 0v13c-20 8-46 8-66 0z', N2) + r(90, 92, 19, 20, 3, Y) + r(94, 97, 11, 10, 1, N2) + l('M56 88l-9-5M54 98H44M142 88l9-5M144 98h10', K, 3),
    gun: r(-4, -52, 8, 60, 3, '#7d93a1') + p('M-6 4h12l5 34H-9z', N) + r(-5, -62, 10, 11, 3, '#c98f55') + l('M6 8q9 3 4 12', K, 2.6),
    honey: p('M80 48c6-6 32-6 38 0 4 6 2 12-2 13 0 6-6 7-7 1-3 8-9 8-10 1-3 6-9 5-9-1-6 2-14-6-10-14z', '#f0b32e') + p('M99 45.500l-3.500-4h7z', R) + l('M88 55q5 4 9 0M101 55q5 4 9 0', '#8a5a1c', 2.2) + c(90, 50, 1.8, '#fff9'),
    leash: `<circle cx="67" cy="55" r="6" fill="none" stroke="#d9a23a" stroke-width="3.500"/>` + l('M72 58C100 92 120 100 146 98', N, 3),
    gate: [116, 130, 144, 158, 172, 186].map(x => p(`M${x - 5} 118V62l5-8 5 8v56z`, '#dba96f')).join('') + r(108, 74, 92, 6, 2, '#c98f55') + r(108, 100, 92, 6, 2, '#c98f55'),
    blanket: p('M-4 134V92c30-14 60-16 90-10s80 6 118-4v56z', '#4a8cc4') + p('M-4 92c30-14 60-16 90-10s80 6 118-4v12c-38 10-88 10-118 4S26 90-4 104z', W) + [[24, 116], [64, 112], [104, 118], [144, 114], [182, 112]].map(([x, y]) => c(x, y, 5, A)).join(''),
    jump: l('M36 92C56 20 144 20 166 90', G, 3.500, 'stroke-dasharray="2 9"'),
    ring: l('M156 38A62 62 0 0 1 128 124M44 100A62 62 0 0 1 66 16', O, 12) + p('M118 112l4 22 20-12zM78 26l-6-22-18 14z', O) + l('M156 38l1 1M44 100l-1-1', '#b8611f', 12),
    flood: p('M-4 72q13-8 26 0t26 0 26 0 26 0 26 0 26 0 26 0 26 0v66H-4z', '#4a8cc4', 'opacity=".8"') + l('M16 92q8-5 16 0M150 104q8-5 16 0M34 116q8-5 16 0', W, 2.6, 'opacity=".7"')
  };
})();
const GRAY = s => s.replaceAll('#ec9a4e', '#9aa7ad').replaceAll('#b8611f', '#5d6b73').replaceAll('#cf7027', '#6f7f88').replaceAll('#fbdcb8', '#e8edef').replaceAll('#e08a3e', '#8b989f').replaceAll('#f3ab64', '#b4bfc4');
const catBody = mood => `<g class="kitty ${mood}">${catSit(mood).replace(hat() || '<!>', '').replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`;
function idiomPic(i) {
  const [bg, ...l] = IDIOMS[i].art.split(' ');
  return picBox(`<rect width="200" height="130" fill="${bg}"/>` + l.map(t => {
    const [k, ...v] = t.split(','), [x, y, s, a = 0] = v.map(Number);
    if (k[0] === '%') return v.length ? `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s || 1})">${PROP[k.slice(1)]}</g>` : PROP[k.slice(1)];
    if (/^[cg]:/.test(k)) { const g = catBody(k.slice(2)); return `<g transform="translate(${x || 42} ${v.length > 1 ? y : -3}) scale(${s || .98})">${k[0] === 'g' ? GRAY(g) : g}</g>`; }
    return `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" ${a ? `transform="rotate(${a} ${x} ${y - s / 3})"` : ''}>${k}</text>`;
  }).join(''));
}

// щодня інша фраза, для всіх однакова; попередні можна погортати
const DAY1 = Date.UTC(2026, 11, 30);
const phraseNo = () => { const d = date(); return Math.max(0, Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - DAY1) / 864e5)); };
const idiomNo = n => n % IDIOMS.length;
function phraseCard() {
  const n = phraseNo(), x = IDIOMS[idiomNo(n)];
  return `<button class="wod phrase" data-act="phrase" data-id="${n}">${cover(idiomPic(idiomNo(n)))}<span><small>Фраза дня</small><strong lang="de">${esc(x.de)}</strong><span>Дослівно: ${esc(x.lit)}</span><em>А що це насправді?</em></span></button>`;
}
const phraseWord = n => S.words.find(w => w.id === 'p' + idiomNo(n) || full(w) === IDIOMS[idiomNo(n)].de);
function openPhrase(n) {
  const d = $('#info'), now = phraseNo(); n = Math.min(now, Math.max(0, +n || 0));
  const x = IDIOMS[idiomNo(n)], turnTo = (k, t) => k >= 0 && k <= now ? `<button class="btn quiet" data-act="phrase" data-id="${k}">${t}</button>` : '';
  d.innerHTML = `<button class="ic x" data-act="close-info" aria-label="Закрити">${CROSS}</button>${cover(idiomPic(idiomNo(n)), 'wide')}
<p class="soft where">Фраза дня · ${date(n - now).toLocaleDateString('uk', { day: 'numeric', month: 'long' })}</p><h2 id="it" lang="de">${esc(x.de)}</h2>
<p class="lit"><b>Дослівно:</b> ${esc(x.lit)}</p><p class="lit"><b>Насправді:</b> ${esc(x.uk)}</p>
<div class="quote"><p class="ex" lang="de">${esc(x.ex)}</p><p class="soft">${esc(x.exUk)}</p></div>${TTS ? `<div class="says"><button class="say" data-act="phraseSay">${SOUND}Послухати</button></div>` : ''}
<button class="btn one" data-act="phraseShare">Поділитися</button>${phraseWord(n) ? `<p class="note">${TICK}${phraseWord(n).n ? 'Ця фраза вже є серед твоїх слів.' : 'Фраза серед твоїх слів і прийде в найближчому уроці.'}</p>` : '<button class="btn quiet one" data-act="phraseLearn">Додати до моїх слів</button>'}
${now ? `<div class="row">${turnTo(n - 1, 'Попередня')}${turnTo(n + 1, 'Наступна')}</div>` : ''}`;
  d.dataset.id = n;
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}
const phraseSay = n => { const x = IDIOMS[idiomNo(n)]; say(`${x.de}. ${x.ex}`); };
async function phraseShare(n) {
  const x = IDIOMS[idiomNo(n)], text = `«${x.de}» – дослівно «${x.lit}», а насправді: ${x.uk}.`, url = new URL(LANG === 'uk' ? './' : 'en.html', location.origin + location.pathname).href;
  if (can('6.1')) try { return TGA.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`); } catch {}
  if (navigator.share) try { return await navigator.share({ text, url }); } catch (e) { if (e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(`${text} ${url}`); toast('Скопійовано. Встав у чат.'); } catch { toast('Не вдалося поділитися.'); }
}
// фраза стає звичайною карткою серед «Моїх слів»
function phraseLearn(n) {
  const i = idiomNo(n), { de, uk, ex, exUk } = IDIOMS[i];
  if (!phraseWord(n)) { added({ id: 'p' + i, art: '', de, uk, ex, exUk, ...blank() }); save(); refresh(); }
  openPhrase(n);
}
