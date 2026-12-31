/* ---------- форми слів, як у підручнику: der Fall (¨-e), das Blut (Sg.), erfinden (hat erfunden) ---------- */
// Множина. Рядок – закінчення та слова, яким воно потрібне. Sg. – лише однина, Pl. – лише множина, «=» – форма цілком.
const PLURAL = new Map(`
-en Herausforderung Voraussetzung Entwicklung Verantwortung Auswirkung Umgebung Gewohnheit Erfahrung Bewerbung Besprechung Fähigkeit Weiterbildung Frist Bescheinigung Genehmigung Unterschrift Gebühr Behandlung Entzündung Nebenwirkung Überweisung Verletzung Kaution Heizung Besichtigung Prüfung Vorlesung Fachrichtung Zusammenfassung Zuneigung Regierung Wahl Nachricht Gesellschaft Verspätung Abfahrt Umleitung Sehenswürdigkeit Dichtung Lösung Meinung Ausbildung Anmeldung Staatsangehörigkeit Kreuzung Rechnung Ermäßigung Landschaft Ausstellung Hochzeit Möglichkeit Entscheidung Absicht Arbeitszeit Probezeit Schicht Leistung Versicherung Mahnung Steuererklärung Forschung Hoffnung Geschwindigkeit Zutat Quittung Lieferung Verbindung Störung Erfindung Unterhaltung Beziehung Veranstaltung Mehrheit Ansicht Erwartung Anforderung Beförderung Kündigungsfrist Elternzeit Krankmeldung Berufserfahrung Vollmacht Einbürgerung Meldebescheinigung Bearbeitung Vereinbarung Betäubung Heilung Belastung Abrechnung Hausordnung Dämmung Gliederung Schlussfolgerung Erleichterung Rückerstattung Anschaffung Einstellung Überschwemmung Verschmutzung Handlung Eigenschaft Ungerechtigkeit Bedrohung Auseinandersetzung Gepflogenheit Vergütung Belegschaft Abmahnung Abfindung Ausschreibung Geschäftsführung Einverständniserklärung Veranlagung Begabung Redewendung Abneigung Dämmerung Ausgrenzung Berichterstattung Verschwörung Entschädigung Zeit Wohnung Bett Tür Arbeit Hemd Krankheit Ohr Schmerz Frau Bär Elefant Uhr Herz U-Bahn Bäckerei Bibliothek Rezeption Qualifikation Autobahn Datei Leitung Sanierung Behauptung Fabrik Temperatur Gefahr Zeitschrift Sendung Werbung Aussicht Gegend Botschaft Portion Mahlzeit Benachrichtigung Inflation Nachzahlung Buchhaltung Stimmung Aufführung Handschrift Darstellung Anwendung Fernbedienung Bedienungsanleitung Scheidung Beerdigung Generation Verwandtschaft Anbindung Auswertung Messung Wechselwirkung Fragestellung Gesetzmäßigkeit Wahrscheinlichkeit Enthüllung Aufmachung Resonanz Konjunktur Subvention Insolvenz Ratenzahlung Verschuldung Anspielung Wahrnehmung Hemmung Bestechung Rückmeldung Straßenbahn Welt Postleitzahl Antwort Student Zeitung Einladung Mensch Automat Information Ahnung Situation Zahl Notiz Person Mannschaft Kultur Tour Tourist Universität Motor Qualität Reinigung Art Bedeutung Bedingung Entfernung Erinnerung Erklärung Freiheit Freundschaft Gelegenheit Pflicht Richtung Schwierigkeit Sicherheit Unterstützung Vorstellung Wahrheit Polizist Typ Nerv Stirn Erkältung Diät Operation Patient Untersuchung Bewegung Geburt Abteilung Bestätigung Geldautomat Gewerkschaft Kündigung Tätigkeit Vertretung Einleitung Professor Übung Übersetzung Wiederholung Wissenschaft Überschrift Ausfahrt Feuerwehr Insekt Staat Diskussion Flucht Religion Tradition Versammlung Vorschrift Region Minderheit Technik Überraschung Verabredung Abwechslung Angewohnheit Aufmerksamkeit Aufregung Bequemlichkeit Enttäuschung Geschwindigkeitsbegrenzung Kleinigkeit Last Nachbarschaft Reaktion Überzeugung Unsicherheit Verzweiflung Wirklichkeit Haftpflichtversicherung Lohnabrechnung Klassenfahrt Fahrgemeinschaft Fahrkartenautomat Reklamation Lieferzeit Bahn Bank Herr Million Ordnung Form Kritik Position Aktion Funktion Organisation Autor Partei Präsident Fleck
-n Ursache Überstunde Behörde Krankenkasse Miete Steckdose Note Umfrage Fahrkarte Schöpfkelle Steckdosenleiste Fuge Wäscheklammer Nervensäge Angsthase Stelle Kunde Treppe Hausaufgabe Ampel Haltestelle Baustelle Speisekarte Gabel Größe Wolke See Eintrittskarte Nachbar Ausnahme Folge Maßnahme Geburtsurkunde Salbe Sprechstunde Spritze Decke Fremdsprache Aussprache Sorge Laune Strecke Grenze Panne Zwiebel Tüte Ausgabe Ernte Zeuge Grundlage Beilage Rate Dürre Niederlage Kehrseite Auflage Rücklage Schnittstelle Tücke Leseratte Woche Küche Kartoffel Hose Jacke Familie Schwester Straße Sonne Katze Blume Auge Apotheke Schule Sprache Sache Seife Schere Brücke Insel Pflanze Geschichte Banane Birne Erdbeere Kirsche Zitrone Mandarine Traube Melone Tomate Gurke Karotte Aubergine Junge Tante Ente Hase Löwe Affe Biene Lampe Kommode Waschmaschine Toilette Suppe Schokolade Mütze Socke Tasche Brille Nase Stunde Minute Kollege Pause Frage Name Adresse Nummer Kasse Tasse Flasche Pfanne Schüssel Mode Ecke Tankstelle Kirche Reise Zusage Absage Stärke Branche Taste Soße Fliese Garantie Energie Rolle Bühne Küste Fähre Rundreise Bohne Speise Vorspeise Quelle Umgangssprache Reichweite Aktie Ware Pleite Geschmackssache Ehe Gemeinde Sackgasse Fußgängerzone Hypothese Stichprobe Masche Stellungnahme Ausrede Zielgruppe Rendite Zugabe Vorlage Macke Aussage Anfrage Vorname Familienname Aufgabe Klasse Ende Wochenende Gruppe Mitte Halle Dusche Maschine Briefmarke Farbe Idee Seite Reihe Menge Lüge Tablette Grippe Feier Postkarte Torte Garage Chance Freude Gedanke Hälfte Höhe Regel Reihenfolge Stimme Tatsache Badewanne Batterie Dose Kerze Kiste Klingel Leiter Schachtel Spülmaschine Zahnbürste Cousine Neffe Nichte Lippe Muskel Schulter Träne Wunde Notaufnahme Auszubildende Abgeordnete Beamte Erwachsene Jugendliche Bekannte Kantine Karriere Kopie Kreditkarte Rente Summe Visitenkarte Lehre Methode Muttersprache Tabelle Volkshochschule Drogerie Einbahnstraße Jugendherberge Kneipe Kurve Fliege Mücke Wiese Wettervorhersage Demokratie Krise Strafe Rede Industrie Rufnummer Büchse Kanne Marmelade Scheibe Fantasie Oper Puppe Runde Serie Mühe Faustregel Sekunde Karte Dame Interesse Liste Linie Lage Marke Weise Studie Steuer Fussel
-e Vorurteil Vorteil Fortschritt Nachweis Vorstellungsgespräch Rezept Haushalt Gesetz Flüchtling Gleis Scharnier Sieb Unterschied Ziel Ausweis Termin Erdgeschoss Weg Getränk Angebot Anruf Gerät Berg Tier Verein Geschenk Wettbewerb Nachteil Zweck Feierabend Betrieb Werkzeug Bescheid Flur Teppich Bildschirm Ladegerät Auftritt Krieg Gericht Ausmaß Anteil Bestandteil Überblick Begriff Schwerpunkt Zugriff Schadstoff Sachverhalt Zwiespalt Vorbehalt Anreiz Wackelkontakt Dickicht Gerücht Brennpunkt Monat Jahr Brief Geburtstag Tisch Brot Fisch Frühstück Preis Schuh Freund Hund Bein Beruf Witz Fest Schiff Schirm Pferd Pfirsich Salat Pilz Montag Dienstag Mittwoch Donnerstag Freitag Samstag Sonntag Schwein Schaf Schmetterling Regal Schreibtisch Herd Handschuh Haar Wind Meer Frühling Herbst Tag Stift Formular Gewürz Zelt Führerschein Netz Grundstück Rohstoff Rabatt Standpunkt Aspekt Gift Inhalt Roman Gedicht Aufenthalt Rückweg Charakter Teig Essig Lebensmittelgeschäft Nachtisch Netzwerk Gewinn Verlust Kredit Sonderangebot Regisseur Jahrhundert Ersatzteil Versuch Stadtteil Vorort Radweg Treffpunkt Fachgebiet Konzern Meisterwerk Antrieb Tiefpunkt Urteil Tatort Bahnsteig Flugzeug Urlaub Ort Geburtsort Gespräch Beispiel Text Kurs Bleistift Papier Film Wein Bier Geschäft Ding Stück Rest Paket Paar Medikament Konzert Instrument Klavier Programm Projekt Besuch Produkt Augenblick Bereich Durchschnitt Erfolg Gefühl Gegenteil Kompromiss Schritt Sinn Vergleich Feuerzeug Ehepaar Dieb Friseur Bericht Dokument Urlaubstag Abschnitt Referat Zertifikat Bürgersteig Fahrzeug Blitz Haustier Mond Stein Stern Konflikt Verbot Kommentar Notruf System Imbiss Feiertag Rekord Sieg Spielzeug Talent Aufstieg Austausch Elternabend Gutschein Abend Vormittag Mittag Nachmittag Moment Problem Teil Telefon Spiel Grad Tor Kontakt Punkt Recht Wert Kreis Gebiet Modell Prozent König Werk
- Arbeitgeber Aufenthaltstitel Vermieter Dübel Krümel Untersetzer Fettnäpfchen Draufgänger Rücken Schlüssel Keller Fehler Koffer Löffel Messer Teller Drucker Gewitter Einkommen Stempel Knie Kissen Mieter Handwerker Makler Verbraucher Nebel Schatten Zuschauer Bürger Eigentümer Vorhaben Verbrechen Anliegen Quereinsteiger Aktenzeichen Muskelkater Abstecher Schnäppchen Ladenhüter Guthaben Einzelgänger Zimmer Fenster Kuchen Lehrer Stiefel Zettel Ananas Mädchen Onkel Sessel Spiegel Fernseher Wohnzimmer Schlafzimmer Pullover Finger Winter Sommer Computer Gürtel Fußgänger Gebäude Doppelzimmer Reiseführer Bewerber Kennzeichen Reifen Untermieter Kumpel Schauspieler Künstler Titel Artikel Schriftsteller Gebirge Abenteuer Nutzer Betrüger Empfänger Unternehmen Gemälde Zuhörer Stecker Verfahren Schalter Kabel Hersteller Pendler Verkehrsmittel Anwohner Straftäter Schreiben Ansprechpartner Fahrer Ausländer Absender Schüler Kugelschreiber Leben Brötchen Verkäufer Partner Kalender Körper Theater Rätsel Mitarbeiter Rentner Zweifel Hausmeister Mülleimer Pflaster Waschmittel Wecker Enkel Einwohner Bürgermeister Kellner Metzger Politiker Sänger Teilnehmer Wissenschaftler Opfer Täter Knochen Krankenwagen Arbeitnehmer Ordner Kapitel Semester Schaufenster Hügel Ufer Rechner Lautsprecher Schnitzel Gegner Märchen Spieler Weltmeister Vergnügen Nachmieter Steuerberater Knöllchen Meter Rahmen Wagen Lebensmittel Alter
¨-e Zusammenhang Vorwurf Eindruck Widerspruch Vertrag Antrag Abschluss Sehnsucht Unterkunft Ausflug Abfluss Zollstock Dickkopf Hals Unfall Zahnarzt Aufzug Wand Kühlschrank Umzug Satz Angst Flug Ankunft Strand Ausgang Anschluss Fluss Einfluss Lebenslauf Betriebsrat Notfall Verband Betrag Umstand Anlass Führungskraft Fachkraft Stundenlohn Zuschuss Einspruch Ausschlag Rohrbruch Fahrgast Vorrat Umsatz Engpass Werdegang Tarifvertrag Rechtsanspruch Kluft Aufschwung Missstand Stuhl Schrank Sohn Bahnhof Zug Stadt Baum Arzt Kopf Hand Fuß Traum Wunsch Spaß Topf Markt Rucksack Hauptstadt Zahn Vorschlag Kuh Maus Frosch Vorhang Saft Rock Bauch Platz Eingang Nacht Supermarkt Anzug Knopf Reisepass Stadtplan Parkplatz Anhang Abfall Einwand Brand Sturm Kanal Zoll Gast Beitrag Auszug Dauerauftrag Entwurf Speicherplatz Durchbruch Trugschluss Absatz Überschuss Mindestlohn Nachlass Abflug Pass Raum Auskunft Plan Kunst Ball Flohmarkt Fahrplan Fall Grund Zufall Zustand Briefumschlag Koch Rechtsanwalt Haut Sucht Anwalt Auftrag Lohn Vortrag Bauernhof Hof Hauptbahnhof Innenstadt Spielplatz Turm Kofferraum Spaziergang Einbruch Tanz Vorfall Mietvertrag Hausarzt Impfpass Zuschlag Anfang Gruß Schluss Kraft Kampf Stand Einsatz
-s Stau Fazit Auto Mama Papa Oma Opa Baby Sofa Balkon Kaffee Tee Restaurant T-Shirt Schal Hotel Park Chef Akku Budget Ticket Taxi Handy Hobby Kino Party Foto Job Reisebüro Tipp Training Krimi Büro Team Interview Cousin Detail Fundbüro Streik Video Dessert Kakao Abo Shitstorm Radio Test Saison Brokkoli
¨-er Fach Wald Amt Dach Ehrenamt Stichwort Ohrwurm Bad Fahrrad Buch Handtuch Mann Huhn Haus Mund Land Glas Rathaus Passwort Holz Drehbuch Dorf Wort Schwimmbad Schloss Kaufhaus Loch Taschentuch Treppenhaus Krankenhaus Wörterbuch Motorrad Parkhaus Gras Tal Bundesland Streichholz Irrtum Pfand Volk Gott Gehalt Denkmal
¨ Schaden Laden Vogel Mangel Apfel Mutter Vater Bruder Tochter Flughafen Mantel Magen Garten Boden Hafen Kindergarten Briefkasten Hammer Nagel Ofen
-er Lied Trinkgeld Bußgeld Ei Kleid Kind Gesicht Bild Vorbild Licht Mitglied Feld Schild
-se Bedürfnis Erlaubnis Zeugnis Ereignis Erkenntnis Zugeständnis Kürbis Bus Erlebnis Geheimnis Missverständnis Gefängnis Einverständnis Gedächtnis Ergebnis
-nen Freundin
¨-en Werkstatt
-ten Altbau
Sg. Verhalten Einsamkeit Rücksicht Umwelt Bevölkerung Gleichberechtigung Zusammenarbeit Vorfahrt Auswahl Einarbeitung Begeisterung Kinderbetreuung Einwanderung Genesung Erschöpfung Zuversicht Obdachlosigkeit Ausbeutung Post Vollzeit Teilzeit Mülltrennung Halbpension Öffentlichkeit Wirtschaft Konkurrenz Erziehung Versorgung Meinungsbildung Schwarzarbeit Reizüberflutung Bewährung Heimat Polizei Kleidung Freizeit Musik Natur Vergangenheit Schuld Besserung Ernährung Politik Gewalt Landwirtschaft Dankbarkeit Selbstständigkeit Schwindel Nachhilfe Hitze Vorsorge Tragweite Schadenfreude Hetze Wäsche Nachfrage Erde Erbe Ausdauer Streit Unterricht Geschirr Verdacht Datenschutz Fingerspitzengefühl Zusammenhalt Rückhalt Milch Verkehr Mais Knoblauch Januar Februar März April Mai Juni Juli August September Oktober November Dezember Reis Salz Schmuck Naturschutz Schutz Benzin Mehl Bedarf Selbstwertgefühl Untersuchungshaft Notwehr Sport Stress Alltag Beginn Pech Blut Abitur Sand Asyl Honig Humor Klatsch Bauchgefühl Tod Klimawandel Fieber Gemüse Husten Schnupfen Himmel Frieden Schimmel Wandel Nieselregen Lampenfieber Wasser Käse Wetter Regen Zucker Donner Pfeffer Eis Katzensprung Strom Geschmack Umgang Zeitdruck Blutdruck Nachwuchs Wohlstand Windkraft Ausstoß Luft Wohnraum Gänsehaut Betrug Fußball Lust Zukunft Staub Überfluss Aufwand Vertrauen Vielfalt Geduld Müll Gepäck Krimskrams Bammel Durst Schnee Lärm Sperrmüll Heimweh Kindheit Pflege Vorwissen Mitleid Armut Auslastung Wohlbefinden Geborgenheit Wehmut Groll Fernweh Heißhunger Kulanz Wucher Teilhabe Fleisch Obst Hunger Appetit Artenvielfalt Quatsch Zoff Trauer Pubertät Halbwissen Flair Gespür Gelassenheit Norden Süden Osten Westen Internet Glück Ruhe Gesundheit Langeweile Mut Jugend Schlaf Personal Handgepäck Kälte Wärme Hackfleisch Sahne Ehrlichkeit Hektik Respekt Zufriedenheit Zuverlässigkeit Englisch Dank Arbeitsklima Unbehagen Butter Klima Quark Service Ausland Handel Kleingeld Geld Zeitgeist Bargeld Kindergeld Verständnis Publikum
Pl. Kenntnisse Ersparnisse Nebenkosten Schulden Eltern Geschwister Schwiegereltern Leute Möbel Ferien Kosten Daten Kopfhörer Heizkosten Großeltern Unterlagen Beschwerden Verwandten Zinsen Abwehrkräfte Unannehmlichkeiten Umgangsformen Süßigkeiten Klamotten
=Studien Studium
=Stipendien Stipendium
=Praktika Praktikum
=Konten Konto
=Girokonten Girokonto
=Daten Datum
=Themen Thema
=Firmen Firma
=Praxen Praxis
=Museen Museum
=Zentren Zentrum
=Viren Virus
=Gymnasien Gymnasium
=Stadien Stadion
=Risiken Risiko
=Fachleute Fachmann
=Stockwerke Stock
=Ratschläge Rat
`.trim().split('\n').flatMap(l => { const [k, ...w] = l.split(' '); return w.map(x => [x, k]); }));
// голосний, який отримує умлаут: останній a, o, u кореня (у «au» – перший)
function umlaut(s) {
  const m = [...s.matchAll(/au|[aouAOU]/g)].at(-1);
  return m ? s.slice(0, m.index) + ({ a: 'ä', o: 'ö', u: 'ü', A: 'Ä', O: 'Ö', U: 'Ü', au: 'äu' }[m[0]]) + s.slice(m.index + m[0].length) : s;
}
// уся форма множини: die Fälle; порожньо, якщо множини немає
function plural(de) {
  const k = PLURAL.get(de);
  if (!k || /^(Sg|Pl)/.test(k)) return '';
  if (k[0] === '=') return k.slice(1);
  const e = k.replace(/^¨?-?/, '');
  return (k[0] === '¨' ? umlaut(/e[lnr]$/.test(de) ? de.slice(0, -2) : de) + (/e[lnr]$/.test(de) ? de.slice(-2) : '') : de) + e;
}

// Неправильні дієслова: основа – він робить, робив, зробив. Решту утворюємо за правилом.
const IRREG = Object.fromEntries(`
backen backt backte gebacken|beginnen beginnt begann begonnen|beißen beißt biss gebissen|biegen biegt bog gebogen|bieten bietet bot geboten|binden bindet band gebunden|bitten bittet bat gebeten|bleiben bleibt blieb geblieben|braten brät briet gebraten|brechen bricht brach gebrochen|brennen brennt brannte gebrannt|bringen bringt brachte gebracht
denken denkt dachte gedacht|dürfen darf durfte gedurft|empfehlen empfiehlt empfahl empfohlen|essen isst aß gegessen|fahren fährt fuhr gefahren|fallen fällt fiel gefallen|fangen fängt fing gefangen|finden findet fand gefunden|fliegen fliegt flog geflogen|fliehen flieht floh geflohen|frieren friert fror gefroren
geben gibt gab gegeben|gedeihen gedeiht gedieh gediehen|gehen geht ging gegangen|gelingen gelingt gelang gelungen|gelten gilt galt gegolten|genießen genießt genoss genossen|geschehen geschieht geschah geschehen|gewinnen gewinnt gewann gewonnen|gießen gießt goss gegossen|gleichen gleicht glich geglichen|greifen greift griff gegriffen
haben hat hatte gehabt|halten hält hielt gehalten|hängen hängt hing gehangen|hauen haut haute gehauen|heben hebt hob gehoben|heißen heißt hieß geheißen|helfen hilft half geholfen|kennen kennt kannte gekannt|klingen klingt klang geklungen|kommen kommt kam gekommen|können kann konnte gekonnt
laden lädt lud geladen|lassen lässt ließ gelassen|laufen läuft lief gelaufen|leiden leidet litt gelitten|leihen leiht lieh geliehen|lesen liest las gelesen|liegen liegt lag gelegen|lügen lügt log gelogen|meiden meidet mied gemieden|messen misst maß gemessen|mögen mag mochte gemocht|müssen muss musste gemusst|nehmen nimmt nahm genommen|nennen nennt nannte genannt
raten rät riet geraten|reißen reißt riss gerissen|reiten reitet ritt geritten|rennen rennt rannte gerannt|riechen riecht roch gerochen|rufen ruft rief gerufen|scheiden scheidet schied geschieden|scheinen scheint schien geschienen|schieben schiebt schob geschoben|schießen schießt schoss geschossen|schlafen schläft schlief geschlafen|schlagen schlägt schlug geschlagen|schließen schließt schloss geschlossen|schneiden schneidet schnitt geschnitten|schreiben schreibt schrieb geschrieben|schreien schreit schrie geschrien|schweigen schweigt schwieg geschwiegen|schwimmen schwimmt schwamm geschwommen|schwinden schwindet schwand geschwunden
sehen sieht sah gesehen|sein ist war gewesen|singen singt sang gesungen|sinken sinkt sank gesunken|sitzen sitzt saß gesessen|sollen soll sollte gesollt|sprechen spricht sprach gesprochen|springen springt sprang gesprungen|stehen steht stand gestanden|stehlen stiehlt stahl gestohlen|steigen steigt stieg gestiegen|sterben stirbt starb gestorben|stinken stinkt stank gestunken|stoßen stößt stieß gestoßen|streichen streicht strich gestrichen|streiten streitet stritt gestritten
tragen trägt trug getragen|treffen trifft traf getroffen|treiben treibt trieb getrieben|treten tritt trat getreten|trinken trinkt trank getrunken|trügen trügt trog getrogen|tun tut tat getan|vergessen vergisst vergaß vergessen|verlieren verliert verlor verloren|wachsen wächst wuchs gewachsen|wägen wägt wog gewogen|waschen wäscht wusch gewaschen|weichen weicht wich gewichen|weisen weist wies gewiesen|wenden wendet wandte gewandt|werben wirbt warb geworben|werden wird wurde geworden|werfen wirft warf geworfen|wiegen wiegt wog gewogen|winden windet wand gewunden|wissen weiß wusste gewusst|wollen will wollte gewollt|zeihen zeiht zieh geziehen|ziehen zieht zog gezogen|zwingen zwingt zwang gezwungen
`.trim().split(/\n|\|/).map(l => { const [k, ...v] = l.split(' '); return [k, v]; }));
// префікси, що відокремлюються; довші – перші
const PARTS = 'auseinander entgegen zusammen dahinter hinweg vorweg voraus vorbei zurecht zugute herbei heraus herein herum herunter hervor hinaus hinein hinzu kennen schief schwarz zurück weiter klar krank drauf dazu fern fest frei hoch inne raus rein statt teil voll wohl weg weh auf aus bei dar ein her hin los mit nach um vor zu ab an durch wider'.split(' ').sort((a, b) => b.length - a.length);
// ті самі літери, але це не префікс або він не відокремлюється
const WHOLE = /^(antworten|einigen|reinigen|wehren|teilen|umarmen|umgehen|widerlegen|widerrufen|widersprechen|beichten|vollziehen|hinter\p{Ll}+)$/u;
const GLUED = /^(be|emp|ent|er|ge|hinter|miss|über|unter|ver|voll|wieder|wider|zer|um(?=armen|gehen))/;
const OWN_GE = /^(erben|enden|ernten|beugen)$/;       // починаються, як префікс, але мають звичайне ge-
const WEAK_TOO = /^(verwenden|verhängen)$/;      // схожі на неправильні, але правильні
// минулий час із sein: рух і зміна стану
const IST = /^(abbiegen|abfahren|abhauen|ablaufen|abreisen|abstürzen|anbrennen|angehen|ankommen|auffallen|aufstehen|auftauchen|auftauen|auftreten|aufwachen|aufwachsen|ausfallen|ausflippen|ausgehen|auskommen|ausrasten|aussteigen|aussterben|ausweichen|begegnen|bleiben|draufkommen|durchdrehen|durchfallen|durchsickern|einfallen|eingehen|einschlafen|einspringen|einsteigen|einziehen|entgegenkommen|entgehen|entstehen|erfolgen|erscheinen|fahren|fallen|fliegen|fliehen|folgen|gedeihen|gehen|gelingen|geschehen|hereinfallen|hinauslaufen|joggen|klarkommen|klettern|kommen|landen|laufen|loswerden|mitkommen|passieren|reisen|reiten|rennen|scheitern|schiefgehen|schwarzfahren|schwimmen|sein|sinken|springen|steigen|sterben|stürzen|tauchen|treten|umsteigen|umziehen|unterliegen|verjähren|verlaufen|verschwinden|verstummen|verzweifeln|vorbeikommen|wachsen|wandern|weggehen|werden|zugutekommen|zurechtkommen|zustoßen)$/;
// [він робить, він робив, частка префікса, дієприкметник]
function conjugate(v) {
  if (v === 'reinhängen') return ['hängt', 'hängte', 'rein', 'reingehängt'];
  const p = !WHOLE.test(v) && !IRREG[v] && PARTS.find(x => v.startsWith(x) && /^.{2,}(en|ern|eln|un)$/.test(v.slice(x.length)));
  if (p) { const [a, b, , c] = conjugate(v.slice(p.length)); return [a, b, p, p + c]; }
  if (IRREG[v]) { const [a, b, c] = IRREG[v]; return [a, b, '', c]; }
  const g = !OWN_GE.test(v) && v.match(GLUED)?.[0], rest = g && v.slice(g.length);
  if (rest && !WEAK_TOO.test(v) && IRREG[rest]) { const [a, b, c] = IRREG[rest]; return [g + a, g + b, '', g + c.replace(/^ge/, '')]; }
  if (rest && !WEAK_TOO.test(v) && GLUED.test(rest) && !/ieren$/.test(rest)) { const q = rest.match(GLUED)[0], r = IRREG[rest.slice(q.length)]; if (r) return [g + q + r[0], g + q + r[1], '', g + q + r[2].replace(/^ge/, '')]; }   // miss-ver-stehen
  const stem = v.replace(/(?<=e[lr])n$|en$/, ''), e = /([td]|[^aeiouäöülrhmn][mn]|chn)$/.test(stem) ? 'e' : '';
  return [stem + e + 't', stem + e + 'te', '', (g || /ieren$/.test(v) ? '' : 'ge') + stem + e + 't'];
}
const MODAL = /^(können|müssen|wollen|dürfen|sollen|mögen)$/;
const verbLike = w => isVerb(w) || /^(sich )?(\p{Ll}*tun|sein)$/u.test(w.de);
// вираз із дієсловом: лише «hat gestanden», бо решту видно поруч. Рух і зміна стану залежать від усього виразу
const NOFORM = /^(hin- und hergerissen|um ehrlich zu sein)$/, IST_ALL = /(geraten|treten|stoßen|gehen|fallen|laufen|sein|(?<!be)kommen)$/;
const phraseForm = w => !doing(w) || NOFORM.test(w.de) ? '' : w.de === 'sich scheiden lassen' ? 'hat sich scheiden lassen' : `${IST_ALL.test(w.de) ? 'ist' : 'hat'} ${conjugate(w.de.split(' ').at(-1))[3]}`;
// що написати в дужках після слова; у власних слів це поле може прийти разом із перекладом
function formOf(w) {
  if (w.fm !== undefined) return w.fm;
  const i = /^b\d+$/.test(w.id) ? +w.id.slice(1) : -1;
  if (!START[i] || START[i][1] !== w.de) return '';
  if (w.art) { const k = PLURAL.get(w.de) || ''; return k[0] === '=' ? k.slice(1) : k; }
  if (/ /.test(bare(w))) return phraseForm(w);
  if (!verbLike(w)) return '';
  const v = bare(w), [a, b, , c] = conjugate(v);
  return MODAL.test(v) ? `${a}, ${b}` : v === w.de ? `${IST.test(v) ? 'ist' : 'hat'} ${c}` : `hat sich ${c}`;
}
// повний рядок для вікна слова: множина цілком або три форми дієслова
function formsLine(w) {
  const f = formOf(w);
  if (!f || w.fm !== undefined || !w.art && / /.test(bare(w))) return '';
  if (w.art) return f === 'Sg.' ? 'лише в однині' : f === 'Pl.' ? 'лише в множині' : `множина: <b lang="de">die ${esc(plural(w.de))}</b>`;
  const v = bare(w), [a, b, p] = conjugate(v), s = v === w.de ? '' : ' sich', end = p ? ' ' + p : '';
  return MODAL.test(v) ? '' : `<b lang="de">${esc(a + s + end)} · ${esc(b + s + end)} · ${esc(f)}</b>`;
}
const formsHtml = w => { const f = formOf(w); return f ? ` <span class="fm" lang="de">(${esc(f)})</span>` : ''; };

/* ---------- рід не як в українській ---------- */
let odd = () => null, oddHtml = () => '';
//<лише українською
// Рід видно з першого слова перекладу: або це сам іменник, або прикметник, що з ним узгоджений. Повертає [переклад, рід українського, рід німецького], якщо вони різні.
const HERS = /^(осінь|ніч|сіль|мить|любов|кров|річ|піч|подорож|зустріч|смерть|молодь|пам’ять|тінь|вісь|ціль|участь|мати|деталь|модель|північ|повінь|мазь|неприязнь|галузь|автомагістраль|роль|відстань|пані|\p{Ll}+(ість|адь|повідь))$/u;
const rodOf = t => {
  const n = t.split(' ')[0];
  if (/^(колега|шибайголова|рукою|той|ворота|дідусь і)/.test(t)) return '';
  if (/^(меню|інтерв’ю|таксі|хобі|повітря)$/.test(n) || /([нтлдзчжсш])\1я$|стя$|’я$/.test(n) && !/^(сім’я|стаття|суддя)$/.test(n)) return 'воно';
  if (/^(батько|тато|дядько|собака|суддя|гість)$/.test(n)) return 'він';
  return HERS.test(n) || /[ая]$/.test(n) ? 'вона' : /[оеє]$/.test(n) ? 'воно' : /[иіїю]$/.test(n) ? '' : 'він';
};
odd = w => {
  if (!w.art || !meta(w) || PLURAL.get(w.de) === 'Pl.') return null;
  const t = w.uk.replace(/\s*\([^)]*\)/g, '').split(/[;,]/)[0].trim(), a = rodOf(t.toLowerCase()), b = { der: 'він', die: 'вона', das: 'воно' }[w.art];
  return a && a !== b ? [t, a, b] : null;
};
oddHtml = w => { const o = odd(w); return o ? `<p class="odd">${esc(o[0])} – ${o[1]}, а <span lang="de" class="${w.art}">${esc(w.de)}</span> – ${o[2]}</p>` : ''; };
//>
