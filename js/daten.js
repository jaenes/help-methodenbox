/* =====================================================================
   HeLP-Methodenbox – Inhalte (Prototyp)
   Übertragen aus „Methodenbox HeLP2.0.pdf“. Später kommen diese Daten
   aus der SharePoint-Liste „Methoden“; das Format bleibt gleich.

   Textauszeichnung: **fett**, *kursiv*, Zeilen mit "- " = Aufzählung,
   Leerzeile = neuer Absatz.

   Bewertungsraster:
   - immer 6 Stufen (Sehr gut … Ungenügend)
   - Bereiche "fach" und "methode", jeweils mit Gewicht in Prozent
   - Kriterien haben ein relatives Gewicht innerhalb ihres Bereichs
   - "ref" verweist auf den gemeinsamen Fachkompetenz-Standardblock
   - "pruefen": Hinweis für die Redaktion, was bei der Übertragung
     geändert oder neu formuliert wurde
   ===================================================================== */

window.STUFEN = [
  /* ab: Mindestanteil der festgelegten Inhalte (Prozent) für „Vollständigkeit“; punkte: MSS-Punktebereich (hoch, tief) */
  { nr: 1, name: 'Sehr gut',     farbe: '#CDE5C6', text: '#24502A', ab: 90, punkte: [15, 13] },
  { nr: 2, name: 'Gut',          farbe: '#E1E8BE', text: '#45501F', ab: 80, punkte: [12, 10] },
  { nr: 3, name: 'Befriedigend', farbe: '#F7E7A8', text: '#5B4A0C', ab: 65, punkte: [9, 7] },
  { nr: 4, name: 'Ausreichend',  farbe: '#F5CC9B', text: '#6A3D0B', ab: 50, punkte: [6, 4] },
  { nr: 5, name: 'Mangelhaft',   farbe: '#EDA898', text: '#6B2216', ab: 30, punkte: [3, 1] },
  { nr: 6, name: 'Ungenügend',   farbe: '#E8899A', text: '#661425', ab: 0, punkte: [0, 0] },
];

/* Schwierigkeit – bestimmt die Farbe des Blatts im Kopf der Methodenkarte */
window.NIVEAUS = {
  1: { name: 'Einstieg',        farbe: '#5BD43A' },
  2: { name: 'Fortgeschritten', farbe: '#F5A800' },
  3: { name: 'Anspruchsvoll',   farbe: '#FE0176' },
};

window.KATEGORIEN = {
  produkt:      { name: 'Handlungsprodukt', kurz: 'Produkt',      farbe: '#FE0176' },
  lernen:       { name: 'Lernmethode',      kurz: 'Lernen',       farbe: '#1BA89A' },
  organisation: { name: 'Organisation',     kurz: 'Organisation', farbe: '#5B5BD6' },
};

/* Gemeinsamer Fachkompetenz-Block – gilt für jedes bewertbare Handlungsprodukt */
window.FACH_STANDARD = [
  {
    /* Die Lehrkraft legt die Inhalte fest; bewertet wird, welcher Anteil vollständig und richtig erfasst ist */
    id: 'f-richtigkeit', titel: 'Vollständigkeit der festgelegten Inhalte', prozent: true,
    stufen: [
      '100–90 % der festgelegten Inhalte vollständig und fachlich richtig erfasst',
      '89–80 % der festgelegten Inhalte vollständig und fachlich richtig erfasst',
      '79–65 % der festgelegten Inhalte vollständig und fachlich richtig erfasst',
      '64–50 % der festgelegten Inhalte vollständig und fachlich richtig erfasst',
      '49–30 % der festgelegten Inhalte vollständig und fachlich richtig erfasst',
      'Weniger als 30 % der festgelegten Inhalte erfasst',
    ],
    pruefen: 'Neu: Abstufung nach Anteil der festgelegten Inhalte (90/80/65/50/30 %). Schwellen bitte prüfen.',
  },
  {
    id: 'f-anwendung', titel: 'Anwendung von Fachwissen',
    stufen: [
      'Hervorragende Anwendung von Fachwissen, sehr gut nachvollziehbar',
      'Gute Anwendung von Fachwissen, gut nachvollziehbar',
      'Angemessene Anwendung von Fachwissen, teilweise nachvollziehbar',
      'Mangelhafte Anwendung von Fachwissen, wenig nachvollziehbar',
      'Sehr geringe Anwendung von Fachwissen, kaum nachvollziehbar',
      'Keine Anwendung von Fachwissen erkennbar, nicht nachvollziehbar',
    ],
    pruefen: '„Mangelhaft“ und „Ungenügend“ waren wortgleich – beide Stufen getrennt formuliert.',
  },
  {
    id: 'f-zusammenhaenge', titel: 'Fachspezifische Zusammenhänge',
    stufen: [
      'Sehr hohe Fähigkeit, fachspezifische Zusammenhänge zu erkennen und darzustellen',
      'Hohe Fähigkeit, fachspezifische Zusammenhänge zu erkennen und darzustellen',
      'Angemessene Fähigkeit, fachspezifische Zusammenhänge zu erkennen und darzustellen',
      'Geringe Fähigkeit, fachspezifische Zusammenhänge zu erkennen und darzustellen',
      'Fachspezifische Zusammenhänge werden nur in Ansätzen erkannt und dargestellt',
      'Fachspezifische Zusammenhänge werden nicht erkannt oder dargestellt',
    ],
    pruefen: '„Mangelhaft“ und „Ungenügend“ waren wortgleich – beide Stufen getrennt formuliert.',
  },
  {
    /* Grundsätzlich in jedem Raster: Belege und Quellenangaben (auch KI-Kennzeichnung) */
    id: 'f-quellen', titel: 'Quellen: Belege und Quellenangaben',
    stufen: [
      'Alle übernommenen Informationen mit seriösen, passenden Quellen belegt; Quellen vollständig und einheitlich angegeben (Urheber, Titel, Link, Abrufdatum); KI-Nutzung gekennzeichnet',
      'Fast alle Informationen belegt; Quellen seriös und weitgehend vollständig angegeben',
      'Wichtige Informationen belegt; Quellenangaben teilweise unvollständig oder uneinheitlich',
      'Nur einzelne Quellen angegeben; Seriosität teils fragwürdig, Angaben lückenhaft',
      'Kaum Quellen; übernommene Inhalte größtenteils nicht belegt',
      'Keine Quellen angegeben; übernommene Inhalte nicht gekennzeichnet',
    ],
    pruefen: 'Neu (Dez. 2026): Quellen als fester Bestandteil jedes Rasters. Formulierungen bitte prüfen.',
  },
];

const FACH_ALLE = [
  { ref: 'f-richtigkeit', gewicht: 1 },
  { ref: 'f-anwendung', gewicht: 1 },
  { ref: 'f-zusammenhaenge', gewicht: 1 },
  { ref: 'f-quellen', gewicht: 1 },
];

/* Ausleihbares Material der Schule – wird in Multimedia-Methoden als Tool-Kachel eingeblendet */
const AUSLEIHE_MIKRO = { name: '🎙️ Ansteckmikrofone (2 Sets)', plus: ['Klarer Ton, auch in halligen Räumen', 'Zwei Sprecher:innen gleichzeitig – ideal für Interviews und Dialoge', 'Für Podcast, Erklärvideo und Screencast'], achtung: ['Ausleihe über deine Lehrkraft – rechtzeitig reservieren', 'Vorher Akkus laden und eine Probeaufnahme machen', 'Mikro fest anstecken, damit es nicht an der Kleidung reibt'], tipp: 'Probeaufnahme mit Kopfhörern anhören, bevor ihr richtig loslegt' };
const AUSLEIHE_GREENSCREEN = { name: '🟩 Greenscreen', plus: ['Hintergrund frei wählbar – Grafik, Folie oder ein Ort passend zum Thema', 'Bild in Bild: Du erscheinst vor deiner Präsentation oder deinem Screencast', 'Special Effects, z. B. Wetterbericht, Zeitreise oder Nachrichtenstudio'], achtung: ['Ausleihe über deine Lehrkraft – rechtzeitig reservieren', 'Keine grüne Kleidung tragen', 'Gleichmäßig ausleuchten und ca. 1 m Abstand zum Tuch halten, damit keine Schatten entstehen'], tipp: 'In iMovie (iPad) den Clip auf das Hintergrundbild legen und „Greenscreen/Bluescreen“ wählen' };
const ausleihe = (...tools) => ({ typ: 'tools', titel: 'An der Schule ausleihbar', tools });

window.METHODEN = [
  /* ------------------------------------------------------------ PODCAST */
  {
    id: 'podcast', titel: 'Podcast', untertitel: 'Radio 2.0?', icon: '🎙️', kategorie: 'produkt',
    kurz: 'Ein Thema als Audio-Beitrag aufbereiten – mit Skript, Sprechertraining und Schnitt.',
    eignetSich: 'News, Gesprächssituationen in Fremdsprachen, Grammatik, Diskussions-Situationen, Erklärungen (z. B. Bio/Ethik: Organspende), arbeitsteilige Gruppenarbeit',
    aufwand: 4, niveau: 2, team: { min: 2, max: 4 },
    tags: ['Ansteckmikrofon', 'Audio', 'Sprechen', 'Rhetorik', 'GarageBand', 'Audacity', 'Gruppenarbeit'],
    bloecke: [
      { typ: 'text', text: 'Ob Bill und Tom Kaulitz oder die Geißens – sie alle nehmen mittlerweile ihre eigenen Podcasts auf, und ihre Zuhörerschaft wächst stetig. Der Podcast liegt voll im Trend und eignet sich daher auch als Handlungsprodukt für euch.' },
      { typ: 'text', titel: 'Warum Podcast?', text: 'Er ist immer wieder anhörbar, ermöglicht einen einfachen Zugang mit dem Smartphone und es ist nur wenig technisches Equipment nötig. Durch das eigene Erarbeiten der Inhalte müsst ihr weniger für die Leistungsnachweise lernen – und nebenbei entsteht eine auditive Zusammenfassung und ein Rhetoriktraining.' },
      { typ: 'schritte', titel: 'Wie Podcast?', schritte: [
        { titel: 'Planen und Informieren', text: 'Informiert euch über das Thema und verschafft euch einen Überblick über die verschiedenen Aspekte. Ein sehr gutes Tool hierfür ist eine **Mindmap**. In den Mittelpunkt kommt das Ziel bzw. der Titel eures Podcasts.' },
        { titel: 'Skript erstellen', text: 'Ein Podcast besteht aus Einleitung, Hauptteil und Schluss.\n\n**Einleitung:** Formuliert ein Intro mit Begrüßung, Titel des Podcasts, Titel/Thema der Folge, Teaser und Teilnehmern/Gästen.\n\n**Hauptteil:**\n- Legt die Reihenfolge der Inhalte fest\n- Achtet auf Nachvollziehbarkeit\n- Benutzt abwechslungsreiche Formulierungen (Fragen, Zitate, unterschiedliche Satzanfänge, provokative Aussagen, Witze – nur gute)\n\n**Schluss:** Bedankt euch bei euren Zuhörern und Gästen. Damit die Zuhörer Lust auf mehr bekommen, endet ihr mit einer Frage, einem Appell oder einem Zitat.' },
        { titel: 'Üben und aufnehmen', text: 'Übt euer Skript allein und mit euren Gruppenmitgliedern. Achtet auf folgende Aspekte:\n- Setzt Pausen bewusst ein\n- Sprecht klar und deutlich\n- Spielt mit der Betonung\n- Achtet darauf, dass es sich nicht abgelesen anhört' },
        { titel: 'Postproduktion', text: 'Ein geeignetes Programm ist **GarageBand**, das auf iPads und iPhones vorinstalliert ist. Auch Aufnahmen mit zahlreichen Spuren lassen sich damit zusammenstellen, und es gibt eine große Auswahl an Effekten. Für Android gibt es als Alternative zum Beispiel **Audacity**.' },
      ]},
      { typ: 'tools', titel: 'Tools', tools: [
        { name: 'GarageBand', plus: ['Auf iPad und iPhone vorinstalliert', 'Mehrere Spuren, viele Effekte'], tipp: 'Tutorial über den Link unten' },
        { name: 'Audacity', plus: ['Kostenlos für Windows, Mac, Linux', 'Alternative für Android-Nutzer'] },
      ]},
      { typ: 'tipp', titel: 'Tipps für die Aufnahme', text: '- Sorgt für ein ruhiges Aufnahmeumfeld\n- Legt iPad/iPhone/Mikrofon in die Mitte – mit gleichem Abstand zu allen\n- Testet vorher die Aufnahmequalität' },
      ausleihe(AUSLEIHE_MIKRO),
      { typ: 'links', titel: 'Material', links: [
        { titel: 'GarageBand-Tutorial', url: 'https://qr1.at' },
        { titel: 'Hörspielbox – Themenmusik und Jingles', url: 'https://hoerspielbox.de' },
        { titel: 'Salamisound – Geräusche', url: 'https://www.salamisound.de' },
      ]},
    ],
    verwandt: ['mindmap', 'kanban', 'screencast'],
    raster: {
      gewichte: { fach: 75, methode: 25 },
      kriterien: [
        ...FACH_ALLE,
        { bereich: 'methode', titel: 'Planung und Organisation', gewicht: 1, stufen: [
          'Hervorragende Planung und Organisation, klare Struktur, alle Aufgaben optimal verteilt',
          'Gute Planung und Organisation, klare Struktur, die meisten Aufgaben gut verteilt',
          'Angemessene Planung und Organisation, teilweise unklare Struktur, Aufgaben teilweise ungleich verteilt',
          'Mangelhafte Planung und Organisation, unklare Struktur, Aufgabenverteilung unzureichend',
          'Kaum erkennbare Planung und Organisation, kaum Struktur, Aufgabenverteilung lückenhaft',
          'Keine erkennbare Planung und Organisation, keine Struktur, Aufgabenverteilung fehlt',
        ], pruefen: '„Mangelhaft“ neu formuliert (war wortgleich mit „Ungenügend“).' },
        { bereich: 'methode', titel: 'Nutzung der Podcast-Technik', gewicht: 1, stufen: [
          'Umfangreiche Nutzung der Technik, kreative und innovative Anwendung',
          'Gute Nutzung der Technik, kreative Anwendung',
          'Angemessene Nutzung der Technik, teilweise kreative Anwendung',
          'Mangelhafte Nutzung der Technik, wenig kreative Anwendung',
          'Sehr geringe Nutzung der Technik, keine kreative Anwendung',
          'Keine Nutzung der Technik erkennbar, Aufnahme kaum verwertbar',
        ], pruefen: '„Ungenügend“ neu formuliert.' },
        { bereich: 'methode', titel: 'Kooperation und Kommunikation', gewicht: 1, stufen: [
          'Hervorragende Zusammenarbeit und Kommunikation im Team, alle Mitglieder aktiv beteiligt',
          'Gute Zusammenarbeit und Kommunikation im Team, die meisten Mitglieder aktiv beteiligt',
          'Angemessene Zusammenarbeit und Kommunikation im Team, einige Mitglieder aktiv beteiligt',
          'Mangelhafte Zusammenarbeit und Kommunikation im Team, wenige Mitglieder aktiv beteiligt',
          'Sehr geringe Zusammenarbeit und Kommunikation im Team, kaum aktive Beteiligung',
          'Keine Zusammenarbeit erkennbar, Einzelne erledigen alles',
        ], pruefen: '„Ungenügend“ neu formuliert.' },
        { bereich: 'methode', titel: 'Originalität', gewicht: 1, stufen: [
          'Sehr originell, innovative Ideen und Ansätze, einzigartiger Stil',
          'Originell, kreative Ideen und Ansätze, klarer Stil',
          'Angemessen originell, teilweise kreative Ideen und Ansätze',
          'Wenig originell, wenige kreative Ideen und Ansätze',
          'Kaum Originalität, kaum eigene Ideen',
          'Keine Originalität, keine kreativen Ideen und Ansätze',
        ], pruefen: '„Mangelhaft“ neu formuliert.' },
      ],
    },
  },

  /* ------------------------------------------------------------ SCREENCAST */
  {
    id: 'screencast', titel: 'Screencast', untertitel: 'Erklärvideo 2.0?', icon: '🖥️', kategorie: 'produkt',
    kurz: 'Lösungswege oder Software Schritt für Schritt per Bildschirmaufnahme erklären.',
    eignetSich: 'Komplexe Lösungswege in Mathe, BWL, VWL, Erklärungen zu Software',
    aufwand: 4, niveau: 2, team: { min: 1, max: 4 },
    tags: ['Ansteckmikrofon', 'Greenscreen', 'Video', 'Erklärvideo', 'Bildschirmaufnahme', 'GoodNotes', 'iMovie'],
    bloecke: [
      { typ: 'zitat', text: 'Ein Screencast ist eine Video-Aufzeichnung, die die Abläufe bei der Verwendung von Software am Computer-Bildschirm wiedergibt und gegebenenfalls beschreibt. So, wie ein Screenshot eine einzelne Aufnahme des Bildschirms ist, ist der Screencast eine Folge solcher Bilder.', quelle: 'nach Wikipedia' },
      { typ: 'text', text: 'Ein Screencast eignet sich nicht nur, um Software zu erklären, sondern auch, um **Lösungswege nachvollziehbar** darzustellen.' },
      { typ: 'schritte', titel: 'Worauf du achten solltest', schritte: [
        { titel: 'Aufbau', text: 'Gliedere deinen Screencast wie jedes gute Erklärvideo in **Intro, Erklär-Teil und Schluss**. Entscheide, welche Vorkenntnisse du bei deinen Zuschauern voraussetzt – nicht über-, aber auch nicht unterfordern.' },
        { titel: 'Lesbarkeit und Gestaltung', text: 'Arbeite strukturiert wie eine gute Lehrkraft an der Tafel: ordentliche Handschrift, ausreichende Textgröße, gute Bildqualität. Nutze Farben und Formen, um wichtige Inhalte und Zwischenschritte hervorzuheben. Eine Notiz-App wie **GoodNotes** bietet sich an.' },
        { titel: 'Ton', text: 'Achte auf die Sprechgeschwindigkeit: nicht langweilen, aber auch nicht abhängen. Arbeite in einem ruhigen Umfeld ohne Störgeräusche. Bei handschriftlichen Screencasts nimmst du den Ton am besten **nachträglich** auf – so vermeidest du das Klackern des Stifts.' },
        { titel: 'Speichern', text: 'Speichere deinen Screencast als **MOV- oder MP4-Datei**.' },
      ]},
      { typ: 'tipp', titel: 'Bildschirmaufnahme auf dem iPad aktivieren', text: 'Die Screencast-Funktion ist in jedem Apple-Gerät vorhanden: **Einstellungen → Kontrollzentrum** und über das **+** das Steuerelement **Bildschirmaufnahme** hinzufügen.' },
      ausleihe(AUSLEIHE_MIKRO, AUSLEIHE_GREENSCREEN),
      { typ: 'links', titel: 'Video', links: [
        { titel: 'Video nachträglich mit iMovie vertonen', url: 'https://www.youtube.com/watch?v=l9Ua6VqzGW0' },
      ]},
    ],
    verwandt: ['podcast', 'kanban'],
    raster: {
      gewichte: { fach: 40, methode: 60 },
      kriterien: [
        ...FACH_ALLE,
        { bereich: 'methode', titel: 'Visualisierung', gewicht: 1, stufen: [
          'Optimaler Medieneinsatz, sehr kreativ, sehr gute Lesbarkeit',
          'Angemessener Medieneinsatz, kreativ, gute Lesbarkeit',
          'Akzeptabler Medieneinsatz, teilweise kreativ, ausreichende Lesbarkeit',
          'Wenig Medieneinsatz, wenig kreativ, teilweise gute Lesbarkeit',
          'Kaum Medieneinsatz, kaum kreativ, schlechte Lesbarkeit',
          'Kein Medieneinsatz, keine Kreativität, sehr schlechte Lesbarkeit',
        ]},
        { bereich: 'methode', titel: 'Ton', gewicht: 1, stufen: [
          'Optimale Sprechgeschwindigkeit, sehr deutliche Aussprache, perfekte Lautstärke, hervorragende Betonung',
          'Gute Sprechgeschwindigkeit, deutliche Aussprache, angemessene Lautstärke, gute Betonung',
          'Angemessene Sprechgeschwindigkeit, meist deutliche Aussprache, akzeptable Lautstärke, ausreichende Betonung',
          'Teils zu schnell oder zu langsam, teilweise undeutlich, schwankende Lautstärke, unzureichende Betonung',
          'Meist zu schnell oder zu langsam, oft undeutlich, unangemessene Lautstärke, schwache Betonung',
          'Unangemessenes Tempo, sehr undeutlich, unangemessene Lautstärke, keine Betonung',
        ]},
        { bereich: 'methode', titel: 'Technische Umsetzung', gewicht: 1, stufen: [
          'Hervorragende Bildqualität, keine Störgeräusche',
          'Gute Bildqualität, kaum Störgeräusche',
          'Akzeptable Bildqualität, wenige Störgeräusche',
          'Teilweise gute Bildqualität, einige Störgeräusche',
          'Meist schlechte Bildqualität, viele Störgeräusche',
          'Sehr schlechte Bildqualität, sehr viele Störgeräusche',
        ]},
        { bereich: 'methode', titel: 'Einhalten von Vorgaben', gewicht: 1, stufen: [
          'Termingerechte Abgabe, Zeitvorgabe perfekt eingehalten',
          'Pünktliche Abgabe, Zeitvorgabe weitgehend eingehalten',
          'Akzeptable Abgabe, Zeitvorgabe überwiegend eingehalten',
          'Abgabe knapp verspätet, Zeitvorgabe teilweise eingehalten',
          'Abgabe verspätet, Zeitvorgabe meist nicht eingehalten',
          'Keine termingerechte Abgabe, Zeitvorgabe nicht eingehalten',
        ]},
      ],
      pruefen: 'Raster aus der Methodenbox 1.1 übernommen (Fach 40 %, Methode 60 %); Fachkriterium „Ziel und Sachrichtigkeit“ durch den Standardblock ersetzt.',
    },
  },

  /* ------------------------------------------------------------ POSTER */
  {
    id: 'poster', titel: 'Wissenschaftliches Poster', untertitel: 'Plakat 2.0', icon: '🧪', kategorie: 'produkt',
    kurz: 'Komplexe Inhalte wie auf einem Wissenschaftskongress präsentieren – mit Postersession.',
    eignetSich: 'Die strukturierte, visuelle Aufbereitung komplexer Inhalte; fördert fachliche Vertiefung, Teamarbeit und Präsentationskompetenz',
    aufwand: 5, niveau: 3, team: { min: 2, max: 3 },
    tags: ['Präsentation', 'Kongress', 'PowerPoint', 'Canva', 'A0', 'Gestaltung'],
    bloecke: [
      { typ: 'text', titel: 'Wie du ein überzeugendes Poster für einen Wissenschaftskongress gestaltest', text: 'Kombiniere eine klare Struktur, visuelle Elemente und präzise Inhalte, um deine Forschung wirkungsvoll zu präsentieren.' },
      { typ: 'schritte', titel: 'Schritt für Schritt', schritte: [
        { titel: 'Vorbereitung', text: '- **Zielgruppe:** Wer wird das Poster sehen – Expertinnen oder Laien? Passe die Inhalte an.\n- **Kernbotschaft:** Was sollen die Betrachter in kurzer Zeit verstehen?' },
        { titel: 'Layout und Struktur', text: '- **Titel:** kurz und prägnant\n- **Struktur** wie ein wissenschaftlicher Artikel: Einleitung (Kontext, Fragestellung) – Methoden – Ergebnisse – Diskussion/Schlussfolgerungen\n- **Lesefluss:** von oben links nach unten rechts; nutze Spalten oder Blöcke' },
        { titel: 'Design und visuelle Gestaltung', text: '- **Farben:** einheitlich, kontrastreich, nicht zu bunt\n- **Schriften:** gut lesbar; Titel 80–100 pt\n- **Grafiken und Diagramme:** klar und leicht verständlich\n- **Leerraum:** nicht überladen' },
        { titel: 'Inhalte', text: '- Kurz und prägnant, Bulletpoints helfen\n- Schlüsselwörter hervorheben (fett oder farbig)\n- Mit einer klaren Schlussfolgerung enden' },
        { titel: 'Technische Anforderungen', text: 'Postermaße und Dateiformat vorab klären – **an der BBS II: A0 als PDF**. Alle Bilder und Grafiken mit mindestens **300 dpi**.' },
        { titel: 'Schlussprüfung', text: 'Feedback von Mitschülerinnen und Mitschülern einholen (Inhalt und Gestaltung). Einen **Testdruck** in kleinerer Größe machen.' },
        { titel: 'Druck und Präsentation', text: 'Das Poster kann in der Schule gedruckt werden. Bereitet eine **5–7-minütige Kurzpräsentation** vor. Jede und jeder in der Gruppe übernimmt einen Teil.' },
      ]},
      { typ: 'tools', titel: 'Tools', tools: [
        { name: 'PowerPoint', plus: ['Sehr einfach zu bedienen', 'Postergröße (A0, A1) einstellbar', 'Viele Schulen nutzen es bereits'], achtung: ['Seitenverhältnis (A0 = 84,1 × 118,9 cm) vor dem Gestalten festlegen'], tipp: 'Ideal für schnelle und solide Ergebnisse' },
        { name: 'Canva', plus: ['Kostenlos (mit Education-Account viele Premium-Funktionen)', 'Viele Vorlagen für Poster', 'Läuft im Browser'], achtung: ['Als PDF mit hoher Auflösung (300 dpi) exportieren'], tipp: 'Perfekt für ansprechende Poster mit wenig technischer Hürde' },
      ]},
      { typ: 'text', titel: 'Ablauf des Kongress-Tags', text: 'Der Raum wird zur Posterausstellung. Jede Gruppe hat einen festen Timeslot, in dem sie an ihrem Poster präsentiert. Parallel laufen mehrere Präsentationen; die übrigen Gruppen rotieren, stellen Fragen und geben Feedback über das Formular.' },
      { typ: 'tabelle', kopf: ['Uhrzeit', 'Gruppe A', 'Gruppe B', 'Gruppe C'], zeilen: [
        ['10:00', 'präsentiert', 'besucht Poster', 'besucht Poster'],
        ['10:10', 'besucht Poster', 'präsentiert', 'besucht Poster'],
        ['10:20', 'besucht Poster', 'besucht Poster', 'präsentiert'],
      ]},
    ],
    verwandt: ['kanban', 'scrum', 'mindmap'],
    raster: {
      gewichte: { fach: 40, methode: 60 },
      kriterien: [
        ...FACH_ALLE,
        { bereich: 'methode', titel: 'Gestaltung und Struktur', gewicht: 20, stufen: [
          'Layout professionell, durchdacht, ansprechend; Farben, Grafiken und Schrift optimal gewählt',
          'Gestaltung klar und übersichtlich mit kleineren Mängeln',
          'Gestaltung funktional, aber wenig ansprechend',
          'Unübersichtlich oder gestalterisch unausgewogen',
          'Gestaltung behindert das Verständnis, wirkt lieblos oder überladen',
          'Keine erkennbare Struktur, chaotisches Layout',
        ]},
        { bereich: 'methode', titel: 'Präsentation und Vortrag', gewicht: 30, stufen: [
          'Alle präsentieren sicher, frei und anschaulich; Medien zielgerichtet eingesetzt; sehr gute Verständlichkeit und Präsenz',
          'Freier Vortrag mit kleiner Unsicherheit, gute Verständlichkeit, sinnvolle Arbeitsteilung',
          'Teils abgelesen oder ungleich verteilt, insgesamt verständlich',
          'Vortrag unsicher, teils unverständlich, Beteiligung ungleich verteilt',
          'Kaum vorbereitet, schlecht verständlich, Einzelne dominieren',
          'Kein echter Vortrag erkennbar',
        ]},
        { bereich: 'methode', titel: 'Teamarbeit und Zusammenarbeit', gewicht: 10, stufen: [
          'Sehr gute Koordination, alle gleichermaßen aktiv, Rollen klar verteilt',
          'Gute Zusammenarbeit mit kleinen Unausgewogenheiten',
          'Zusammenarbeit erkennbar, aber teils unausgeglichen',
          'Schwierigkeiten oder unklare Rollenverteilung',
          'Einzelne übernehmen alles oder arbeiten kaum zusammen',
          'Keine Zusammenarbeit sichtbar',
        ]},
      ],
      pruefen: 'Original: „Inhalt & Fachlichkeit (40 %)“ als eigenes Kriterium. Jetzt durch den Fachkompetenz-Standardblock (40 %) ersetzt.',
    },
  },

  /* ------------------------------------------------------------ MINDMAP */
  {
    id: 'mindmap', titel: 'Mindmap', untertitel: 'Strukturiert denken', icon: '🧠', kategorie: 'produkt',
    kurz: 'Themen strukturieren, Vorwissen ordnen und Zusammenhänge sichtbar machen.',
    eignetSich: 'Das Strukturieren und Vernetzen von Themen, das Sammeln und Ordnen von Vorwissen, die Entwicklung von Zusammenhängen sowie die visuelle Klärung komplexer Begriffe und Prozesse',
    aufwand: 3, niveau: 2, team: { min: 1, max: 1 },
    tags: ['Visualisieren', 'Struktur', 'Vorwissen', 'Lernübersicht'],
    bloecke: [
      { typ: 'schritte', titel: 'So gehst du vor', schritte: [
        { titel: 'Thema klären und bewusst setzen', text: 'Formuliere das Thema präzise und schreibe es in die Mitte deines Blattes. Überlege vorab:\n- Was soll ich am Ende verstanden haben?\n- Geht es um Überblick, Vertiefung oder die Vorbereitung einer Präsentation?\n\nEine klare Zielsetzung entscheidet über die Qualität deiner Mindmap.' },
        { titel: 'Struktur selbst entwickeln (Hauptäste)', text: 'Identifiziere die zentralen Aspekte des Themas – sie bilden die Hauptäste. Arbeite nicht mechanisch, sondern reflektiert:\n- Welche Begriffe sind wirklich zentral?\n- Welche Aspekte gehören zusammen?\n- Welche Struktur erscheint logisch?\n\nHier zeigst du fachliche Durchdringung – nicht beim Abschreiben, sondern beim Ordnen.' },
        { titel: 'Inhalte differenzieren (Unteräste)', text: 'Ergänze Details, Beispiele, Definitionen oder Zusammenhänge. Frage dich:\n- Verstehe ich diesen Punkt wirklich?\n- Kann ich ihn erklären?\n- Gibt es ein Beispiel, das ihn verdeutlicht?' },
        { titel: 'Reflexiv überarbeiten', text: 'Ist die Struktur nachvollziehbar? Gibt es Redundanzen oder Lücken? Würde eine andere Anordnung klarer wirken? Optional: Erkläre deine Mindmap einem Lernpartner – Verständlichkeit ist ein Qualitätskriterium.' },
        { titel: 'Strategisch nutzen', text: 'Die Mindmap ist ein Arbeitsinstrument: als Lernübersicht, als Grundlage für eine Präsentation, als Diskussionsstruktur, als Reflexionshilfe. Teilt bei Gruppenarbeit die Hauptäste auf – so wird die Mindmap ein kooperatives Produkt.' },
      ]},
      { typ: 'merke', titel: 'Kompetenzfokus', text: 'Mit einer Mindmap trainierst du:\n- **Fachkompetenz** – Inhalte strukturieren und vernetzen\n- **Methodenkompetenz** – Informationen ordnen und visualisieren\n- **Selbststeuerung** – eigene Lernstruktur entwickeln\n- **Kommunikationskompetenz** – Gedanken erklären und präsentieren' },
    ],
    verwandt: ['podcast', 'lernkarten', 'cornell'],
    raster: {
      gewichte: { fach: 50, methode: 50 },
      kriterien: [
        ...FACH_ALLE,
        { bereich: 'methode', titel: 'Organisation und Ordentlichkeit', gewicht: 1, stufen: [
          'Sehr saubere, ordentliche und klar strukturierte Ausführung',
          'Saubere und ordentliche Ausführung',
          'Überwiegend saubere und ordentliche Ausführung',
          'Teilweise ordentliche Ausführung, einige Unklarheiten',
          'Wenig ordentliche Ausführung, viele Unklarheiten',
          'Sehr unordentliche Ausführung, viele Unklarheiten und Fehler',
        ]},
        { bereich: 'methode', titel: 'Design und Farben', gewicht: 1, stufen: [
          'Farbliche Gestaltung klar unterscheidbar, harmonisch und gut lesbar',
          'Gute farbliche Gestaltung, größtenteils klar unterscheidbar und lesbar',
          'Angemessene farbliche Gestaltung, teils klar unterscheidbar und lesbar',
          'Farben teilweise klar unterscheidbar und lesbar',
          'Farben wenig unterscheidbar und schlecht lesbar',
          'Farben nicht unterscheidbar, widersprüchlich, schlecht lesbar',
        ]},
        { bereich: 'methode', titel: 'Aufbau und Verästelung', gewicht: 1, stufen: [
          'Ideen strahlen klar von der Mitte aus, logisch verzweigt, Vernetzung deutlich sichtbar',
          'Ideen überwiegend von der Mitte ausgehend, größtenteils logisch verzweigt, Vernetzung sichtbar',
          'Ideen teils von der Mitte ausgehend, teilweise logisch verzweigt, einige Vernetzungen',
          'Ideen teilweise von der Mitte ausgehend, wenig Vernetzung',
          'Ideen kaum von der Mitte ausgehend, wenig logisch verzweigt, kaum Vernetzung',
          'Ideen nicht von der Mitte ausgehend, keine logische Verzweigung, keine Vernetzung',
        ]},
        { bereich: 'methode', titel: 'Kreativität und Abbildungen', gewicht: 1, stufen: [
          'Zahlreiche relevante und kreative Abbildungen',
          'Mehrere relevante Abbildungen',
          'Einige relevante Abbildungen',
          'Wenige relevante Abbildungen',
          'Kaum relevante Abbildungen',
          'Keine relevanten Abbildungen',
        ]},
      ],
      pruefen: 'Raster aus der Methodenbox 1.1 übernommen. Dort standen Fach 40 % und Methode 40 % (zusammen 80 %) – auf 50/50 gesetzt. Fachkriterien (Sachrichtigkeit, Tiefe, Beispiele) durch den Standardblock ersetzt.',
    },
  },

  /* ------------------------------------------------------------ LERNÜBERSICHT */
  {
    id: 'lernuebersicht', titel: 'Lernübersicht', untertitel: 'Alles Wichtige auf einen Blick', icon: '🗺️', kategorie: 'lernen', angelegt: '2026-12-02',
    kurz: 'Den Stoff eines Themas selbst ordnen, verdichten und auf einem Blatt visualisieren – ohne KI.',
    eignetSich: 'Die Vorbereitung auf Klassenarbeiten und Klausuren, das Zusammenführen verstreuter Mitschriften, das Wiederholen am Ende einer Unterrichtsreihe',
    aufwand: 3, niveau: 1, team: { min: 1, max: 1 },
    tags: ['Lernübersicht', 'Lernplakat', 'Zusammenfassung', 'Visualisieren', 'Klausurvorbereitung', 'Canva', 'GoodNotes', 'ohne KI'],
    bloecke: [
      { typ: 'text', text: 'Vor einer Klassenarbeit liegt der Stoff oft verstreut im Heft, auf Arbeitsblättern und im Buch. In einer **Lernübersicht** bringst du alles Wichtige zu einem Thema auf **ein einziges Blatt** – geordnet, verdichtet und mit Farben, Symbolen und Skizzen. Das Blatt ist am Ende nur die halbe Miete: Der eigentliche Lerneffekt entsteht, während du entscheidest, was wichtig ist und wie es zusammenhängt.' },
      { typ: 'video', titel: 'So kann eine Lernübersicht entstehen', url: 'https://www.youtube.com/watch?v=0NXnSn7CC-8', untertitel: 'Video: Eine Lernübersicht für die Schule erstellen',
        text: 'Achte im Video darauf: Wie ordnet die Schülerin den Stoff auf dem Blatt an? Welche Gestaltungsmittel nutzt sie, damit sie sich Inhalte merken kann? Notiere drei Ideen, die du übernehmen willst.' },
      { typ: 'achtung', titel: 'Ohne KI', text: 'Erstelle deine Lernübersicht **selbst und ohne KI** – keine Zusammenfassung von ChatGPT, Copilot & Co. und keine KI-generierten Grafiken.\n\nEine KI-Zusammenfassung sieht schnell fertig aus, aber dein Kopf hat dabei nichts gelernt. Das Auswählen, Ordnen und Umformulieren ist genau das Training, auf das es ankommt. Deine Lehrkraft kann dich bitten, deine Übersicht im Gespräch zu erklären.' },
      { typ: 'schritte', titel: 'So gehst du vor', schritte: [
        { titel: 'Material sammeln', text: 'Lege alles zum Thema vor dich: Hefteinträge, Arbeitsblätter, Buchseiten, eigene Notizen. Kläre, **welche Inhalte** in der Klassenarbeit drankommen (Themenliste, Erwartungshorizont, Fragen an die Lehrkraft).', warum: 'Wer weiß, was verlangt wird, kann gezielt auswählen und verschwendet keine Zeit mit Nebensachen.' },
        { titel: 'Thema in die Mitte, Wesentliches herausfiltern', text: 'Schreib das Thema groß auf ein Blatt im **Querformat**. Geh dein Material durch und markiere nur die **Kernbegriffe, Regeln, Definitionen und Zusammenhänge**. Frage dich bei jedem Punkt: Brauche ich das, um das Thema zu verstehen?', warum: 'Verdichten zwingt dich, den Stoff zu durchdenken. Was du selbst ausgewählt hast, behältst du besser als einen abgeschriebenen Text.' },
        { titel: 'Struktur festlegen', text: 'Teile das Blatt in Bereiche – einen pro Unterthema. Nutze **Überschriften, Kästen, Pfeile und Tabellen**, um Zusammenhänge sichtbar zu machen. Wichtig ist nicht Schönheit, sondern dass du die Ordnung erklären kannst.', warum: 'Eine feste räumliche Anordnung hilft dir, Inhalte später wiederzufinden – im Kopf erinnerst du dich oft, *wo* auf dem Blatt etwas stand.' },
        { titel: 'In eigenen Worten schreiben und visualisieren', text: '- Formuliere **in Stichworten und eigenen Worten**, nicht in ganzen abgeschriebenen Sätzen.\n- Lege einen **Farbcode** fest (z. B. Definitionen blau, Beispiele grün, Merkregeln gelb) und halte ihn durch.\n- Ergänze **Symbole, kleine Skizzen und Diagramme**.\n- Wichtige **Zahlen und Formeln groß** hervorheben.', warum: 'Wenn Wort und Bild zusammenkommen, legt dein Gedächtnis zwei Spuren an – das hilft allen Lernenden, nicht nur „visuellen Lerntypen“.' },
        { titel: 'Anwendung ergänzen', text: 'Füge zu jedem Bereich ein **Beispiel oder eine typische Aufgabe** hinzu – am besten aus dem Unterricht oder dem Buch. Rechne bzw. löse sie einmal selbst.', warum: 'In Klassenarbeiten wird oft Anwendung verlangt, nicht nur Theorie. Wer nur Definitionen auswendig lernt, scheitert an der ersten Transferaufgabe.' },
        { titel: 'Mit der Übersicht lernen', text: 'Deck Teile der Übersicht ab und erkläre sie dir selbst laut oder einer Lernpartnerin. Zeichne die Übersicht aus dem Gedächtnis nach und vergleiche. Wiederhole das an mehreren Tagen.', warum: 'Das Blatt allein bringt wenig. Erst das aktive Abrufen aus dem Gedächtnis verankert den Stoff langfristig.' },
      ]},
      { typ: 'tools', titel: 'Werkzeuge', tools: [
        { name: 'Papier und Stifte', plus: ['Kein Gerät nötig, keine Ablenkung', 'Von Hand schreiben unterstützt das Merken', 'A3 im Querformat bietet viel Platz'], achtung: ['Vorher grob skizzieren, wo welcher Bereich hinkommt – sonst wird es eng'], tipp: 'Mit 3–4 Farben auskommen, mehr wird unübersichtlich' },
        { name: 'GoodNotes', plus: ['Handschrift auf dem iPad, beliebig korrigierbar', 'Bereiche lassen sich mit dem Lasso verschieben', 'Leicht als PDF teilen oder abgeben'], achtung: ['Querformat-Papier (A4 oder A3) wählen', 'Nicht in Stickern und Deko versinken'], tipp: 'Eigene Farbpalette mit festem Farbcode anlegen' },
        { name: 'Canva', plus: ['Mit dem Education-Account kostenlos', 'Tabellen, Formen, Pfeile und Symbole schnell eingefügt', 'Sauberes, gut lesbares Ergebnis'], achtung: ['KI-Funktionen (z. B. „Magic Write“, Bildgenerator) nicht nutzen', 'Vorlagen nur als Raster – Inhalte selbst strukturieren'], tipp: 'Format „Präsentation 16:9“ oder A3 quer wählen und als PDF exportieren' },
      ]},
      { typ: 'tipp', titel: 'Checkliste vor der Abgabe', text: '- Steht das Thema klar im Zentrum oder oben?\n- Sind alle festgelegten Inhalte drin – und nichts Überflüssiges?\n- Ist alles in eigenen Worten formuliert?\n- Ist der Farbcode einheitlich und erklärt (kleine Legende)?\n- Gibt es zu jedem Bereich ein Beispiel?\n- Steht unten, woher die Inhalte stammen (Heft, Buch mit Seitenzahl, Website)?\n- Kannst du jeden Teil ohne Spickzettel erklären?' },
    ],
    verwandt: ['mindmap', 'lernkarten', 'cornell'],
    raster: {
      gewichte: { fach: 50, methode: 50 },
      kriterien: [
        ...FACH_ALLE,
        { bereich: 'methode', titel: 'Auswahl und Verdichtung', gewicht: 2, stufen: [
          'Wesentliches treffsicher ausgewählt und konsequent in eigenen Worten verdichtet; nichts Überflüssiges',
          'Wesentliches gut ausgewählt, überwiegend in eigenen Worten verdichtet',
          'Wesentliches erkennbar, teils zu ausführlich oder nah am Ausgangstext',
          'Auswahl lückenhaft oder zu umfangreich, viel abgeschrieben',
          'Kaum Auswahl, überwiegend abgeschrieben',
          'Keine erkennbare Auswahl oder Verdichtung',
        ]},
        { bereich: 'methode', titel: 'Struktur und Anordnung', gewicht: 1, stufen: [
          'Klare, logische Gliederung in Bereiche; Zusammenhänge durch Pfeile, Kästen oder Tabellen sichtbar',
          'Gut gegliedert, Zusammenhänge überwiegend sichtbar',
          'Gliederung erkennbar, Zusammenhänge nur teilweise dargestellt',
          'Gliederung wenig nachvollziehbar, kaum Zusammenhänge',
          'Ungeordnet, Zusammenhänge fehlen',
          'Keine Struktur erkennbar',
        ]},
        { bereich: 'methode', titel: 'Visualisierung', gewicht: 1, stufen: [
          'Einheitlicher, erklärter Farbcode; Symbole, Skizzen und Hervorhebungen unterstützen das Verständnis gezielt',
          'Farben und Symbole sinnvoll und weitgehend einheitlich eingesetzt',
          'Visualisierung vorhanden, aber nicht immer einheitlich oder hilfreich',
          'Wenig Visualisierung oder überwiegend dekorativ',
          'Kaum Visualisierung, Gestaltung lenkt eher ab',
          'Keine Visualisierung',
        ]},
        { bereich: 'methode', titel: 'Lesbarkeit und Sorgfalt', gewicht: 1, stufen: [
          'Durchgehend gut lesbar, sauber und sorgfältig',
          'Gut lesbar und sauber',
          'Überwiegend lesbar, einzelne unordentliche Stellen',
          'Teilweise schwer lesbar',
          'Größtenteils schwer lesbar',
          'Unleserlich',
        ]},
      ],
      pruefen: 'Neue Methode (Dez. 2026). Raster neu formuliert; „Auswahl und Verdichtung“ doppelt gewichtet, weil hier das eigenständige Denken sichtbar wird. Für die Bewertung bietet sich das Mini-Kolloquium an.',
    },
  },

  /* ------------------------------------------------------------ CORNELL */
  {
    id: 'cornell', titel: 'Cornell-Methode', untertitel: 'Wie ein US-Student', icon: '📝', kategorie: 'lernen',
    kurz: 'Aktiv mitschreiben: Notizen, Stichwortspalte und Zusammenfassung auf einer Seite.',
    eignetSich: 'Aktive Mitschriften in Unterricht, Vorträgen und Erklärvideos',
    aufwand: 2, niveau: 1, team: { min: 1, max: 1 },
    tags: ['Mitschrift', 'Notizen', 'GoodNotes', 'Vorlage'],
    bloecke: [
      { typ: 'text', text: 'Wer an amerikanischen Universitäten studiert, begegnet unweigerlich der Cornell-Methode (*Cornell Note Taking System*). Namensgeber der 1949 entstandenen Methode ist Walter Pauk von der Cornell University.' },
      { typ: 'cornell' },
      { typ: 'schritte', titel: 'So funktioniert’s', schritte: [
        { titel: 'Seite aufteilen', text: 'Teilt euren Block mit einem Lineal auf: linke Spalte ca. **6 cm** breit, unterer Bereich ca. **5 cm** hoch. Ganz oben: Datum und Thema/Fach. Mit iPad und GoodNotes findet ihr die Cornell-Vorlage unter den A4-Papieren.' },
        { titel: 'In der Stunde: Notizen', text: 'Notiert im großen Bereich **1. Notizen**. Keine ganzen Sätze! Paraphrasiert, nutzt Abkürzungen und kleine Zeichnungen. Bei einem neuen Thema beginnt eine neue Seite.' },
        { titel: 'Nachbereitung: Cue-Spalte', text: 'In die linke Spalte **2. Cue** kommen die wichtigsten Stichwörter und Fragen, die euch in den Sinn kommen – direkt nach der Stunde als Reflexionsinstrument.' },
        { titel: 'Innerhalb von 24 Stunden: Zusammenfassung', text: 'Fasst in **3. Zusammenfassung** in drei bis vier Sätzen zusammen, worum es auf der Seite geht.' },
        { titel: 'Lernen', text: 'Deckt den Notizbereich ab und versucht, mit euren Cues den Inhalt wieder ins Gedächtnis zu rufen.' },
      ]},
      { typ: 'links', titel: 'Vorlage', links: [
        { titel: 'Cornell-Vorlage (PDF)', url: 'https://karrierebibel.de/wp-content/uploads/2017/01/Cornell-Methode-Vorlage-Cornell-Notes-Template.pdf' },
      ]},
    ],
    verwandt: ['fuenf-schritt', 'lernkarten', 'mindmap'],
    raster: {
      gewichte: { fach: 50, methode: 50 },
      kriterien: [
        ...FACH_ALLE,
        { bereich: 'methode', titel: 'Qualität der Notizen', gewicht: 1, stufen: [
          'Alle wichtigen Punkte sind vollständig und präzise erfasst',
          'Die meisten wichtigen Punkte sind erfasst, einige Details fehlen oder sind unklar',
          'Hauptpunkte erwähnt, aber wichtige Details oder Verbindungen fehlen',
          'Viele zentrale Punkte fehlen, Notizen unvollständig oder oberflächlich',
          'Nur wenige der wichtigsten Themen erwähnt, viele Informationen fehlen',
          'Kaum relevante Inhalte oder unverständlich',
        ], pruefen: 'Im Original standen Inhalte einer bestimmten Stunde („historische Einordnung, Arbeitsteilung, Spezialisierung, unsichtbare Hand“) – allgemein formuliert.' },
        { bereich: 'methode', titel: 'Einhaltung des Cornell-Formats', gewicht: 1, stufen: [
          'Format vollständig eingehalten: klare Notizen, Fragen/Schlüsselwörter und präzise Zusammenfassung',
          'Format weitgehend eingehalten, kleinere Unstimmigkeiten in Struktur oder Formatierung',
          'Format erkennbar, aber oft unklar oder nicht konsequent, z. B. keine klaren Fragen',
          'Format nur teilweise beachtet, viele Elemente fehlen oder sind falsch angewendet',
          'Format kaum eingehalten; Notizen unstrukturiert und schwer nachvollziehbar',
          'Cornell-Format nicht angewendet, keine Struktur erkennbar',
        ]},
        { bereich: 'methode', titel: 'Lesbarkeit und Struktur', gewicht: 1, stufen: [
          'Sehr gut lesbar, klar strukturiert und einfach zu verfolgen',
          'Gut lesbar und strukturiert, kleinere Unstimmigkeiten in der Anordnung',
          'Lesbarkeit teilweise beeinträchtigt, Struktur nicht immer klar',
          'Schwer lesbar, unstrukturiert oder mit vielen Fehlern',
          'Größtenteils unleserlich und unstrukturiert',
          'Komplett unlesbar und unstrukturiert',
        ]},
      ],
      pruefen: 'Original-Fachkriterium „Vollständigkeit (der Notizen zum Video)“ durch den Fachkompetenz-Standardblock ersetzt.',
    },
  },

  /* ------------------------------------------------------------ LERNKARTEN */
  {
    id: 'lernkarten', titel: 'Lernkarten', untertitel: 'Clever wiederholen', icon: '🗂️', kategorie: 'lernen',
    kurz: 'Fachbegriffe und Fakten mit Karteikarten und dem Stapelsystem nachhaltig lernen.',
    eignetSich: 'Fachbegriffe, Vokabeln in Fremdsprachen, Formeln, Definitionen',
    aufwand: 2, niveau: 1, team: { min: 1, max: 1 },
    tags: ['Karteikarten', 'Wiederholen', 'Vokabeln', 'Spacing', 'GoodNotes'],
    bloecke: [
      { typ: 'text', text: 'Das Lernen mit Karteikarten ist eine der am weitesten verbreiteten Lernmethoden: Sie sind leicht zu erstellen, überall dabei und das Lernen damit kann sogar Spaß machen. Leider werden beim Erstellen und Nutzen oft Fehler gemacht. Hier sind 8 Tipps.' },
      { typ: 'schritte', titel: '8 Tipps für perfekte Lernkarten', schritte: [
        { titel: 'Prüfe, ob sich die Inhalte eignen', text: 'Definitionen, Eigenschaften oder Formeln lassen sich gut abbilden – komplexe Zusammenhänge (z. B. ein Betriebsabrechnungsbogen) nicht. Je verschachtelter eine Information, desto weniger eignet sie sich. Dann lieber **Mindmap** oder Loci-Methode.' },
        { titel: 'Halte die Karten kurz und knapp', text: 'Pro Karte **nur ein konkretes Thema**. Je mehr auf einer Karte steht, desto eher verwechselst du Wiedererkennen mit Wissen.' },
        { titel: 'Vermeide reines Abschreiben', text: 'Formuliere jede Karte in **eigenen Worten**. Schon beim Erstellen lernst du – aber nur, wenn du die Inhalte verstehst.' },
        { titel: 'Schreibe die Karten nur für dich', text: 'Niemand sonst muss sie verstehen. Grammatik und Optik sind egal – verrückte Eselsbrücken ausdrücklich erlaubt.' },
        { titel: 'Verwende Farben und Zeichnungen', text: 'Visuelle Reize helfen beim Merken: Farben für Themenbereiche, Skizzen für Eselsbrücken.' },
        { titel: 'Notiere Verweise', text: 'Schreib dazu, wo du im Zweifel weitere Details findest.' },
        { titel: 'Lerne mit Kartenstapeln', text: 'Richtig beantwortet → Karte wandert einen Stapel weiter. Falsch → zurück auf Stapel 1. Stapel 1 täglich, Stapel 2 alle 2 Tage, Stapel 3 alle 3 Tage, Stapel 4 alle 5 Tage. So nutzt du den **Spacing-Effekt**.' },
        { titel: 'Lerne in beide Richtungen', text: 'Mach die Antwort auch mal zur Frage – wo es sinnvoll ist.' },
      ]},
      { typ: 'karte', vorne: 'Wie lautet die erste binomische Formel?', hinten: '(a + b)² = a² + 2ab + b²' },
      { typ: 'tipp', titel: 'Digital lernen', text: 'Du kannst Lernkarten auch digital erstellen, z. B. in **GoodNotes**: Lernsets nach Themen anlegen, fortlaufend ergänzen und mit Mitschülern teilen.' },
      { typ: 'links', titel: 'Material', links: [
        { titel: 'Video: Lernen mit Karteikarten', url: 'https://www.youtube.com/watch?v=v7aynGCMkAM' },
      ]},
    ],
    verwandt: ['mindmap', 'cornell'],
    pruefen: '„Eignet sich für“ war in Pages abgeschnitten („… Fremdsprachen, F“) – ergänzt. Bastelvorlage Lernkartei-Box (S. 13–14) noch als Datei anhängen.',
    raster: null,
  },

  /* ------------------------------------------------------------ 5-SCHRITT */
  {
    id: 'fuenf-schritt', titel: '5-Schritt-Lesemethode', untertitel: 'Texte knacken', icon: '📖', kategorie: 'lernen',
    kurz: 'Längere Texte strukturiert erschließen und das Wesentliche herausarbeiten.',
    eignetSich: 'Die Bearbeitung längerer Texte; hilft bei der Erfassung wesentlicher Inhalte und beim strukturierten Arbeiten',
    aufwand: 2, niveau: 1, team: { min: 1, max: 1 },
    tags: ['Lesen', 'Texte', 'Erschließen', 'Video'],
    bloecke: [
      { typ: 'auftrag', text: '- Schau dir das Erklärvideo an.\n- Notiere währenddessen, was bei der 5-Schritt-Lesemethode nacheinander zu tun ist.' },
      { typ: 'links', titel: 'Erklärvideo', links: [
        { titel: 'Die 5-Schritt-Lesemethode', url: 'https://www.youtube.com/watch?v=W7x1bSR_RKc' },
      ]},
    ],
    verwandt: ['cornell', 'mindmap'],
    pruefen: 'Karte enthält bisher nur Arbeitsauftrag und Video – die fünf Schritte könnten noch ausformuliert werden.',
    raster: null,
  },

  /* ------------------------------------------------------------ KANBAN */
  {
    id: 'kanban', titel: 'Kanban', untertitel: 'Methode', icon: '📋', kategorie: 'organisation',
    kurz: 'Teamaufgaben sichtbar machen: To Do, Doing, Done – auch digital in Teams.',
    eignetSich: 'Selbstorganisiertes Lernen, Organisation von Projekten, Gruppenarbeiten',
    aufwand: 1, niveau: 1, team: { min: 2, max: 5 },
    tags: ['Projekt', 'Teamarbeit', 'Board', 'Teams', 'Agil'],
    bloecke: [
      { typ: 'zitat', text: '„Ich verliere langsam den Überblick bei all den Aufgaben.“\n„Wer macht eigentlich gerade was in unserer Gruppe?“\n„Ich arbeite gleichzeitig an fünf verschiedenen Sachen.“', quelle: 'Kennst du das auch?' },
      { typ: 'text', text: 'Wenn dir solche Gedanken bekannt vorkommen, kann ein **Kanban-Board** die Lösung sein. Kanban ist eine einfache, aber wirkungsvolle Methode, mit der ihr eure Teamarbeit besser organisiert, Aufgaben strukturiert und schneller Ergebnisse erzielt. Kanban wird oft im Rahmen von **Scrum** eingesetzt.' },
      { typ: 'text', titel: 'Woher kommt Kanban?', text: 'Kanban wurde in den 1940er-Jahren vom Autohersteller Toyota entwickelt, um Produktionsprozesse zu verbessern. Der Begriff kommt aus dem Japanischen und bedeutet „Signalkarte“ (*kan* = Signal, *ban* = Karte).' },
      { typ: 'kanban', spalten: [
        { titel: 'To Do', text: 'Alle Aufgaben, die erledigt werden müssen – wie eine To-do-Liste.', karten: ['Skript schreiben', 'Bilder suchen', 'Storyboard zeichnen'] },
        { titel: 'Doing', text: 'Aufgaben, die gerade bearbeitet werden.', karten: ['Material sammeln', 'Video drehen'] },
        { titel: 'Done', text: 'Erst wenn eine Aufgabe wirklich erledigt ist, wandert sie hierher.', karten: ['Thema wählen', 'Recherche'] },
      ]},
      { typ: 'text', titel: 'Beispiel: Ein Erklärvideo erstellen', text: 'Eure Aufgabe ist ein Erklärvideo zur chaotischen Lagerhaltung in Legetechnik. Schreibt alle Teilaufgaben – „Skript schreiben“, „Materialien suchen“, „Storyboard zeichnen“, „Video schneiden“ – auf einzelne Zettel. Macht die Aufgaben so klein, dass eine Person sie schnell erledigen kann. Neue Idee? Neuer Zettel in die To-do-Spalte.' },
      { typ: 'merke', titel: 'Was bringt Kanban?', text: 'Jeder im Team sieht sofort,\n- was noch offen ist,\n- wer gerade woran arbeitet,\n- und was bereits erledigt ist.\n\nDas sorgt für Übersicht und vermeidet Doppelarbeit oder Leerlauf.' },
      { typ: 'tipp', titel: 'Praxistipp', text: 'Legt gemeinsam einen **Höchstwert für die Doing-Spalte** fest. So vermeidet ihr, dass jemand viele Aufgaben beginnt, aber keine zu Ende bringt.' },
      { typ: 'schritte', titel: 'Hands on: Kanban-Board in MS Teams', schritte: [
        { titel: 'Gruppenchat erstellen', text: 'Erstelle in Microsoft Teams einen Gruppenchat mit allen Teammitgliedern.' },
        { titel: 'Erste Nachricht senden', text: 'Ein „Hallo“ reicht – das muss sein, damit der Chat angelegt wird.' },
        { titel: 'App hinzufügen', text: 'Oben im Chat erscheint ein Menü mit „Chat“ und „Freigegeben“. Klicke rechts daneben auf **+**.' },
        { titel: 'Kanban Task Board wählen', text: 'Wähle **Kanban Task Board** aus der Liste der Apps – fertig ist euer digitales Board.' },
      ]},
      { typ: 'links', titel: 'Video', links: [
        { titel: 'Kanban-Board in Teams einrichten', url: 'https://www.youtube.com/watch?v=8ygtITwLuLc' },
      ]},
    ],
    verwandt: ['scrum', 'podcast', 'poster'],
    raster: null,
  },

  /* ------------------------------------------------------------ SCRUM */
  {
    id: 'scrum', titel: 'Scrum', untertitel: 'Agiles Projektmanagement', icon: '🔁', kategorie: 'organisation',
    kurz: 'Große Gruppenprojekte in kurzen Sprints planen, prüfen und nachsteuern.',
    eignetSich: 'Größere Gruppenprojekte über mehrere Wochen, komplexe Aufträge mit vielen Teilaufgaben, Handlungsprodukte, die schrittweise wachsen (z. B. Geschäftskonzept, Marketingkampagne, Eventplanung), arbeitsteilige Gruppenarbeit mit hoher Selbstorganisation',
    aufwand: 4, niveau: 3, team: { min: 4, max: 8 },
    tags: ['Projekt', 'Agil', 'Sprint', 'Backlog', 'User Story', 'Retrospektive'],
    bloecke: [
      { typ: 'text', titel: 'Warum Scrum?', text: 'Ihr behaltet bei großen Aufträgen den Überblick, teilt die Arbeit fair und sichtbar auf, merkt früh, ob ihr auf dem richtigen Weg seid, und organisiert euch selbst, statt auf Ansagen zu warten. Am Ende steht ein fertiges, abgenommenes Lernprodukt – kein „fast fertig“.' },
      { typ: 'rollen', rollen: [
        { titel: 'Product Owner', wer: 'Lehrkraft', text: 'Stellt Lerninhalt und Erwartungen vor, priorisiert und nimmt das Ergebnis ab.' },
        { titel: 'Developer Team', wer: 'Schülerinnen und Schüler', text: 'Planen die Sprints, bearbeiten die Aufgaben und dokumentieren den Fortschritt.' },
        { titel: 'Scrum Master', wer: 'Teammitglied', text: 'Moderiert die Retrospektive und achtet auf den Prozess.' },
      ]},
      { typ: 'schritte', titel: 'Wie Scrum?', schritte: [
        { titel: 'Auftrag verstehen – Product Backlog', text: 'Die Lehrkraft stellt Lerninhalt und Erwartungen vor und legt fest, was wichtig ist. Ihr übersetzt den Auftrag in eine **User Story**: „Als … möchten wir …, damit …“. Dann sammelt ihr alle nötigen Aufgaben in einer Gesamt-To-do-Liste (**Product Backlog**).' },
        { titel: 'Sprint planen – Sprint Planning', text: 'Wählt aus dem Product Backlog die Aufgaben, die ihr im nächsten **Sprint (1–7 Tage)** wirklich schafft – euer **Sprint Backlog**. Schätzt den Aufwand und klärt, wer was übernimmt.' },
        { titel: 'Im Sprint arbeiten', text: 'Bearbeitet die Aufgaben und macht den Fortschritt sichtbar, z. B. mit einem **Kanban-Board**. Eine Aufgabe ist erst fertig, wenn sie wirklich fertig ist – nicht „so gut wie“.' },
        { titel: 'Ergebnis prüfen – Sprint Review (Weekly Meeting)', text: 'Stellt vor, was wirklich fertig ist. Die Lehrkraft nimmt das Ergebnis ab. Unfertiges wandert zurück ins Backlog.' },
        { titel: 'Zusammenarbeit verbessern – Retrospektive', text: 'Schaut auf euren Prozess (nicht auf das Produkt), moderiert vom Scrum Master. Zwei Fragen genügen: **Was lief gut? Was ändern wir im nächsten Sprint?**' },
        { titel: 'Wiederholen bis fertig', text: 'Sprint für Sprint geht es zurück zu Schritt 2, bis euer Lernprodukt vollständig ist. Das abgenommene Ergebnis könnt ihr anderen zur Verfügung stellen.' },
      ]},
      { typ: 'bild', titel: 'Scrum-Prozessdiagramm', src: 'assets/scrum-prozessdiagramm.jpg', alt: 'Scrum-Prozess: Product Backlog, Sprint Planning, Sprint Backlog, Sprint (1–7 Tage) mit Weekly Meeting und Retrospektive, Lernprodukt', pdf: 'assets/scrum-prozessdiagramm.pdf' },
      { typ: 'achtung', titel: 'Typische Stolperfallen', text: '- Plant den Sprint nicht zu voll – lieber weniger und wirklich fertig werden.\n- Einigt euch vorher, woran ihr „fertig“ erkennt.\n- Haltet euer Backlog aktuell.\n- Der Kern von Scrum ist die **Schleife** – kurze Etappen, prüfen, nachsteuern – nicht das einmalige Abhaken einer Liste.' },
    ],
    verwandt: ['kanban', 'poster', 'podcast'],
    raster: null,
  },

  /* ------------------------------------------------------------ LERNPLAKAT */
  {
    id: 'lernplakat', titel: 'Lernplakat', untertitel: 'Das Wichtigste groß an die Wand', icon: '🖍️', kategorie: 'produkt', angelegt: '2026-12-02',
    kurz: 'Die wichtigsten Inhalte eines Themas in Stichpunkten, Bildern und Symbolen auf ein großes Plakat bringen – zum Vorstellen und zum Lernen im Vorbeigehen.',
    eignetSich: 'Ergebnisse sichern, Regeln, Abläufe und Schemata verinnerlichen, Kurzvorträge unterstützen, Galeriegang im Klassenraum, erster Einstieg in die Plakatgestaltung vor Wandzeitung oder wissenschaftlichem Poster',
    aufwand: 2, niveau: 1, team: { min: 1, max: 3 },
    tags: ['Lernplakat', 'Plakat', 'Sicherung', 'Visualisieren', 'Stichpunkte', 'Galeriegang', 'Gestaltung', 'Papier und Stifte'],
    bloecke: [
      { typ: 'text', text: 'Ein **Lernplakat** ist ein großes Merkblatt: Es zeigt die wichtigsten Inhalte eines Themas so, dass man sie **auf einen Blick** erfasst. Dahinter steckt eine einfache Idee: **Was man oft sieht, prägt sich ein.** Hängt das Plakat im Klassenraum, verarbeitest du den Stoff jedes Mal kurz, wenn dein Blick darauf fällt.\n\nDas Lernplakat ist die **einfachste Form** der Plakatmethoden. Wer mehr Text zum Selbstlesen braucht, macht eine **Wandzeitung**; wer Forschungsergebnisse zeigt, ein **wissenschaftliches Poster**.' },
      { typ: 'bild', src: 'assets/lernplakat-wasserkreislauf.webp', alt: 'Lernplakat zum Thema Der Wasserkreislauf: große Überschrift, in der Mitte ein Wassertropfen, darum vier Stationen mit Symbol und Stichpunkt-Linien – Verdunstung (Sonne), Kondensation (Wolke), Niederschlag (Regenwolke), Sammlung (See und Fluss) –, verbunden durch Pfeile im Kreis.', unterschrift: 'Beispiel: Eine große Überschrift, vier Unterthemen mit je einem Symbol, Pfeile für den Zusammenhang, wenige Farben und viel Weißraum.' },
      { typ: 'tabelle', titel: 'Zwei Einsatzarten', kopf: ['', 'Plakat zum Vortrag', 'Plakat zum Selbstlesen (Galeriegang)'], zeilen: [
        ['**Text**', 'Sehr wenig – nur Stichworte, du erklärst den Rest', 'Etwas mehr – die Stichpunkte müssen ohne dich verständlich sein'],
        ['**Lesbar aus**', 'der letzten Reihe', 'ca. 1–2 Metern'],
        ['**Reihenfolge**', 'wie in deinem Vortrag', 'klar erkennbar, z. B. durch Nummern oder Pfeile'],
      ]},
      { typ: 'schritte', titel: 'So gehst du vor', schritte: [
        { titel: 'Inhalt erarbeiten und sammeln', text: 'Sammle Informationen und Bilder aus Heft, Lehrbuch, Fachbüchern oder verlässlichen Internetseiten. Notiere die **Quellen**.', warum: 'Ein Lernplakat sichert, was du verstanden hast. Was du vorher nicht erarbeitet hast, kannst du auf dem Plakat auch nicht sinnvoll verdichten.' },
        { titel: 'Stichpunkte herausschreiben', text: 'Schreibe die wichtigsten Aussagen als **Stichpunkte** heraus – keine ganzen Sätze. Streiche alles, was nicht unbedingt nötig ist.', warum: 'Kurze Stichpunkte liest man im Vorbeigehen. Beim Kürzen entscheidest du, was wirklich wichtig ist – das ist schon Lernen.' },
        { titel: 'In höchstens vier Unterthemen ordnen', text: 'Fasse die Stichpunkte zu **höchstens vier Unterthemen** zusammen und gib jedem eine kurze Unterüberschrift. Lege die Reihenfolge fest.', warum: 'Mehr als vier Blöcke kann das Auge auf einem Plakat kaum unterscheiden. Die Ordnung zeigt, wie die Inhalte zusammenhängen.' },
        { titel: 'Bilder und Symbole auswählen', text: 'Wähle pro Unterthema **ein Bild, eine Skizze oder ein Symbol** mit kurzer Bildunterschrift. Eigene Zeichnungen sind ausdrücklich erwünscht. Fremde Bilder nur mit Quelle.', warum: 'Bilder verankern Inhalte im Gedächtnis und lockern das Plakat auf. Ein gutes Bild versteht man auf einen Blick.' },
        { titel: 'Layout mit Bleistift skizzieren', text: 'Schreibe die **Überschrift groß** oben oder in die Mitte (Unterthemen dann strahlenförmig außen herum). Lege Bilder probeweise auf und skizziere die Aufteilung mit Bleistift und Lineal. Prüfe aus ein paar Schritten Abstand, ob alles lesbar ist.', warum: 'Mit Bleistift kannst du noch verschieben. Ein Entwurf verhindert, dass dir am Ende der Platz ausgeht oder alles in eine Ecke rutscht.' },
        { titel: 'Fertigstellen und aufhängen', text: 'Ziehe alles mit dickem Filzstift nach, klebe die Bilder fest auf und radiere die Hilfslinien weg. Name, Klasse und Quellen auf die Rückseite. Hängt die Plakate dort auf, wo ihr oft hinschaut – und lasst sie **einige Wochen** hängen.', warum: 'Ein sauber fertiges Plakat wirkt und hält. Erst durch das wiederholte Hinsehen entfaltet das Lernplakat seine Wirkung.' },
      ]},
      { typ: 'tipp', titel: 'Gestaltungsregeln', text: '- **Hochformat** für kurze Merksätze, **Querformat** für Abläufe nebeneinander.\n- **Kontrast:** heller Untergrund mit dunklen Stiften oder umgekehrt.\n- **Wenige Farben** (2–3), die zusammenpassen; Leuchtfarben nur für das Allerwichtigste.\n- **Weißraum lassen:** Lieber weniger Inhalt als ein überladenes Plakat.\n- **Blickfang:** eine große Überschrift, ein starkes Bild, Symbole statt Aufzählungszeichen (z. B. Pfeile, Häkchen, Ausrufezeichen).' },
      { typ: 'achtung', titel: 'Typische Fehler', text: '- Ganze Sätze oder abgeschriebene Textabschnitte.\n- Zu viele Unterthemen, Farben oder Schriftarten.\n- Schrift zu klein – aus der Entfernung nicht lesbar.\n- Bilder ohne Bezug, ohne Bildunterschrift oder ohne Quelle.\n- Bleistiftlinien und lose Ecken stehen gelassen.' },
      { typ: 'auftrag', text: '- Erarbeite die Inhalte deines Themas und notiere deine Quellen.\n- Verdichte sie zu Stichpunkten in höchstens vier Unterthemen.\n- Gestalte ein Lernplakat (mind. DIN A3) mit Überschrift, Stichpunkten und mindestens einem Bild oder Symbol pro Unterthema.\n- Stelle dein Plakat kurz vor oder präsentiere es im Galeriegang.' },
      { typ: 'merke', titel: 'Material', text: 'Bunter Plakatkarton oder Papier (DIN A3 oder A2), dicke und dünne Filzstifte, Bleistift, Lineal, Radiergummi, Schere, Kleber, ausgedruckte oder selbst gezeichnete Bilder.' },
      { typ: 'links', titel: 'Zum Weiterlesen', links: [
        { titel: 'Methodenkartei der Uni Oldenburg: Lernplakat', url: 'https://www.methodenkartei.uni-oldenburg.de/methode/lernplakat/' },
        { titel: 'Studyflix: Wie gestalte ich ein Plakat? (Anleitung und Checkliste)', url: 'https://studyflix.de/deutsch/wie-gestalte-ich-ein-plakat-6256?topic_id=284' },
        { titel: 'Studyflix: Wie gestalte ich ein Plakat? (Video, ca. 5 Min.)', url: 'https://studyflix.de/deutsch/wie-gestalte-ich-ein-plakat-6256/video' },
      ]},
    ],
    verwandt: ['wandzeitung', 'poster', 'lernuebersicht'],
    raster: {
      gewichte: { fach: 50, methode: 50 },
      kriterien: [
        ...FACH_ALLE,
        { bereich: 'methode', titel: 'Auswahl und Verdichtung', gewicht: 2, stufen: [
          'Nur das Wesentliche, treffend in Stichpunkten verdichtet; nichts Wichtiges fehlt',
          'Wesentliches gut ausgewählt, Stichpunkte überwiegend knapp',
          'Auswahl erkennbar, stellenweise zu ausführlich oder lückenhaft',
          'Viel Nebensächliches oder ganze Sätze; Wichtiges fehlt teilweise',
          'Kaum verdichtet, abgeschriebener Text',
          'Keine erkennbare Auswahl',
        ]},
        { bereich: 'methode', titel: 'Gliederung und Layout', gewicht: 1, stufen: [
          'Klare Überschrift, höchstens vier sinnvoll geordnete Unterthemen; ausgewogene Aufteilung mit Weißraum',
          'Gut gegliedert, Aufteilung überwiegend ausgewogen',
          'Gliederung erkennbar, Aufteilung teils ungleichmäßig',
          'Gliederung kaum erkennbar, Plakat wirkt überladen oder leer',
          'Ungeordnet, keine Unterthemen erkennbar',
          'Keine Gliederung',
        ]},
        { bereich: 'methode', titel: 'Visualisierung und Lesbarkeit', gewicht: 1, stufen: [
          'Bilder und Symbole unterstützen den Inhalt gezielt, mit Bildunterschrift und Quelle; aus der Entfernung gut lesbar; wenige, stimmige Farben',
          'Passende Bilder; gut lesbar; Farben stimmig',
          'Bilder vorhanden, Bezug nicht immer klar; Lesbarkeit stellenweise eingeschränkt',
          'Kaum Bilder oder ohne Bezug; Schrift oft zu klein; zu viele Farben',
          'Schwer lesbar, keine Visualisierung',
          'Nicht lesbar',
        ]},
      ],
      pruefen: 'Neue Methode (Dez. 2026). Bewusst einfach gehalten (Niveau Einstieg). Bei Vorstellung im Plenum bietet sich das Mini-Kolloquium an.',
    },
  },

  /* ------------------------------------------------------------ FLYER */
  {
    id: 'flyer', titel: 'Flyer', untertitel: 'Informieren auf einem Blatt', icon: '📄', kategorie: 'produkt', angelegt: '2026-12-07',
    kurz: 'Ein Thema für eine bestimmte Zielgruppe auf einem gefalteten DIN-A4-Blatt aufbereiten – verständlich, knapp und so gestaltet, dass man ihn mitnehmen will.',
    eignetSich: 'Kunden- und Patienteninformation, Werbung für Aktionen und Angebote, Elterninformation, Beratung zu Gesundheit und Prävention, Rechte und Pflichten in der Ausbildung – überall, wo Fachwissen bei Laien ankommen soll',
    aufwand: 3, niveau: 2, team: { min: 1, max: 3 },
    tags: ['Flyer', 'Faltblatt', 'Zielgruppe', 'Patienteninformation', 'Elterninformation', 'Werbung', 'Canva', 'Word', 'Gestaltung'],
    bloecke: [
      { typ: 'text', text: 'Flyer liegen überall: in der Arztpraxis, an der Kasse, im Kindergarten. Die meisten wandern ungelesen in den Müll. Ein guter Flyer dagegen sagt in wenigen Sekunden, **worum es geht**, **warum es mich betrifft** und **was ich jetzt tun kann**.\n\nGenau das ist deine Aufgabe: Du bringst Fachwissen aus dem Unterricht so auf ein Blatt, dass eine bestimmte Zielgruppe es versteht und nutzt. Dafür musst du dein Thema gut kennen – denn nur wer es verstanden hat, kann es einfach erklären.' },
      { typ: 'bild', src: 'assets/flyer.webp', alt: 'Vier gefaltete Flyer zum Thema Bluthochdruck: Titelseite „Bluthochdruck – Werte verstehen“ mit blauem Wellenmotiv, aufgeklappte Innenseiten mit den Abschnitten „Zwei Blutdruckwerte“, „Richtig messen“, „Warum messen?“ und „Werte im Blick“.', unterschrift: 'Beispiel: Ein Wickelfalz-Flyer zum Thema Bluthochdruck – außen ein Titel mit einem Satz, innen drei Kernpunkte, je Seite einer.' },
      { typ: 'tabelle', titel: 'Flyer, Plakat oder Wandzeitung?', kopf: ['', 'Plakat', 'Wandzeitung', 'Flyer'], zeilen: [
        ['**Wo?**', 'hängt an der Wand', 'hängt an der Wand', 'wird mitgenommen'],
        ['**Lesedauer**', 'Sekunden im Vorbeigehen', 'mehrere Minuten vor Ort', 'Sekunden für die Titelseite, Minuten zu Hause'],
        ['**Inhalt**', 'eine Botschaft', 'ausführliche Information', 'eine Botschaft außen, Informationen innen, Handlung am Ende'],
        ['**Typischer Fehler**', 'zu viel Text', 'zu wenig Struktur', 'Fachtext statt Zielgruppensprache'],
      ]},
      { typ: 'tabelle', titel: 'Der Seitenplan – sechs Seiten auf einem Blatt', kopf: ['Seite', 'Aufgabe', 'Leitfrage'], zeilen: [
        ['**Titelseite**', 'Aufmerksamkeit wecken', 'Warum sollte meine Zielgruppe den Flyer mitnehmen? Titel, Bild, ein Satz.'],
        ['**Innenseiten (3)**', 'Informieren', 'Was muss die Zielgruppe wissen? Höchstens drei Kernpunkte, je Seite einer.'],
        ['**Klappseite**', 'Vertiefen oder Beispiel zeigen', 'Was ist ein typischer Fall, ein Tipp, eine häufige Frage?'],
        ['**Rückseite**', 'Handlung und Kontakt', 'Was soll die Zielgruppe jetzt tun? Wohin kann sie sich wenden? Quellen und Impressum.'],
      ]},
      { typ: 'text', titel: 'Drei Beispiele', text: '**Einzelhandel**\n- **Lernfeld:** Kaufleute im Einzelhandel, LF 5 Werben und den Verkauf fördern\n- **Zielgruppe:** Kundschaft eines Marktes der Erde GmbH\n- **Titel:** „Regional schmeckt’s besser – unsere Aktionswoche“\n- **Fachkern:** Werbebotschaft, Preisangaben, zulässige Werbeaussagen\n- **Handlung am Ende:** Aktionszeitraum, Coupon\n\n**Gesundheit**\n- **Lernfeld:** Medizinische Fachangestellte, LF 11 Patienten bei der Prävention begleiten\n- **Zielgruppe:** Patientinnen und Patienten im Wartezimmer\n- **Titel:** „Vorsorge: Fünf Minuten, die sich lohnen“\n- **Fachkern:** Vorsorgeangebot, Ablauf, wer es nutzen kann\n- **Handlung am Ende:** Termin vereinbaren\n\n**Soziales**\n- **Lernfeld:** Erzieher/-in, S-SP-4 Bildungsarbeit in den Bildungsbereichen (Sprache)\n- **Zielgruppe:** Eltern einer Kita\n- **Titel:** „Sprechen lernt man beim Spielen“\n- **Fachkern:** Sprachentwicklung, Alltagssituationen zur Förderung\n- **Handlung am Ende:** drei Tipps für zu Hause' },
      { typ: 'schritte', titel: 'So gehst du vor', schritte: [
        { titel: 'Zielgruppe und Ziel festlegen', text: 'Notiere: Wer liest den Flyer? Was weiß diese Person schon? Was soll sie danach wissen oder tun? Lass **Zielgruppe und Pflichtinhalte** von deiner Lehrkraft freigeben.', warum: 'Ein Flyer für alle erreicht niemanden. Wer die Zielgruppe kennt, weiß, welche Wörter, Beispiele und Bilder passen.' },
        { titel: 'Inhalte recherchieren und auswählen', text: 'Sammle Fachwissen aus dem Unterricht und geprüften Quellen. Wähle dann **höchstens drei Kernpunkte** aus. Alles andere streichst du.', warum: 'Auswählen ist die eigentliche Denkleistung. Du musst entscheiden, was für die Zielgruppe wirklich wichtig ist – dafür musst du das Thema verstanden haben.' },
        { titel: 'Dummy falten und Seitenplan machen', text: 'Falte ein leeres DIN-A4-Blatt wie den fertigen Flyer. Beschrifte jede Seite mit ihrer Aufgabe aus dem Seitenplan. Prüfe, in welcher Reihenfolge man die Seiten beim Auffalten sieht.', warum: 'Beim Falten verrutschen Seiten leicht: Die Titelseite landet innen, die Rückseite in der Mitte. Der Dummy verhindert diesen Fehler, bevor du gestaltest.' },
        { titel: 'Texte schreiben', text: 'Schreibe **in eigenen Worten** für deine Zielgruppe: kurze Sätze, Fachwörter erklären oder ersetzen, Zwischenüberschriften, Aufzählungen. Prüfe Zahlen und Aussagen, besonders bei Gesundheit, Preisen und Recht.', warum: 'Laien lesen Flyer nicht Wort für Wort, sondern überfliegen sie. Fehler in Fachangaben können bei Gesundheit oder Werbung echte Folgen haben.' },
        { titel: 'Gestalten', text: 'Lege den Flyer in Canva oder Word mit einer Flyer-Vorlage an. **Höchstens zwei Schriften, Fließtext mindestens 10 pt**, starker Kontrast, genug Rand an den Falzen. Bilder nur mit Erlaubnis oder freier Lizenz, mit Quelle.', warum: 'Gestaltung entscheidet, ob der Flyer überhaupt gelesen wird. Bilder und Texte anderer zu verwenden, ohne zu fragen, verletzt Urheberrechte.' },
        { titel: 'Testen und begründen', text: 'Drucke den Flyer aus, falte ihn und gib ihn jemandem, der zur Zielgruppe passt. Frage: Was hast du verstanden? Was würdest du jetzt tun? Schreibe danach eine **halbe Seite Begründung**: Zielgruppe, Auswahl der Inhalte, Gestaltungsentscheidungen, Änderungen nach dem Test.', warum: 'Ob ein Flyer funktioniert, zeigt erst die Zielgruppe. In der Begründung zeigst du, dass deine Entscheidungen durchdacht sind – und nicht nur aus einer Vorlage stammen.' },
      ]},
      { typ: 'tools', titel: 'Tools', tools: [
        { name: 'Canva', plus: ['Mit dem Education-Account kostenlos', 'Viele Flyer-Vorlagen, auch als Faltflyer', 'Gemeinsames Arbeiten im Team'], achtung: ['KI-Bilder und KI-Texte kennzeichnen'], tipp: 'Vorlage nur als Startpunkt – Farben, Schriften und Aufbau an deine Zielgruppe anpassen.' },
        { name: 'Word', plus: ['Auf allen Schulgeräten vorhanden', 'Flyer-Vorlagen unter „Neu“ suchen', 'Querformat mit drei Spalten genügt'] },
      ]},
      { typ: 'tipp', titel: 'Tipps', text: '- **Titelseite wie ein Schaufenster:** ein Bild, ein Titel, ein Satz – mehr nicht.\n- **Sie oder du?** Sprich deine Zielgruppe so an, wie sie es erwartet.\n- **Aufzählungen statt Absätze:** Drei Punkte liest man, zehn überfliegt man.\n- **Testdruck:** Am Bildschirm wirkt alles größer als auf Papier.' },
      { typ: 'achtung', titel: 'Typische Fehler', text: '- Fachtext aus dem Unterricht kopiert statt für die Zielgruppe geschrieben.\n- Zu viel Inhalt, kein Weißraum.\n- Titelseite falsch platziert, weil kein Dummy gefaltet wurde.\n- Keine Handlung am Ende: Die Leserin weiß nicht, was sie tun soll.\n- Bilder ohne Quelle, Werbeaussagen oder Gesundheitsangaben ungeprüft.' },
      { typ: 'auftrag', text: '- Lege Zielgruppe, Ziel und Pflichtinhalte fest und lass sie freigeben.\n- Recherchiere, wähle höchstens drei Kernpunkte und falte einen Dummy.\n- Gestalte deinen Flyer und teste ihn mit einer Person aus der Zielgruppe.\n- Gib den Flyer als PDF, die halbe Seite Begründung und deine Quellen ab.' },
    ],
    verwandt: ['wandzeitung', 'poster', 'internetrecherche'],
    raster: {
      gewichte: { fach: 75, methode: 25 },
      kriterien: [
        ...FACH_ALLE,
        { bereich: 'methode', titel: 'Zielgruppenbezug und Botschaft', gewicht: 2, stufen: [
          'Botschaft auf der Titelseite sofort klar; Sprache, Beispiele und Bilder passen genau zur Zielgruppe; klare Handlung am Ende',
          'Botschaft klar; Sprache überwiegend zielgruppengerecht; Handlung am Ende vorhanden',
          'Botschaft erkennbar; Sprache teils zu fachlich oder zu allgemein; Handlung angedeutet',
          'Botschaft unscharf; Fachtext ohne Bezug zur Zielgruppe; keine Handlung',
          'Keine Botschaft erkennbar; Zielgruppe nicht berücksichtigt',
          'Kein Zielgruppenbezug, Inhalt unverständlich',
        ]},
        { bereich: 'methode', titel: 'Aufbau und Seitenlogik', gewicht: 1, stufen: [
          'Alle Seiten erfüllen ihre Aufgabe; Reihenfolge beim Auffalten stimmt; höchstens drei klar gegliederte Kernpunkte',
          'Seiten überwiegend passend; Reihenfolge stimmt; Kernpunkte gut gegliedert',
          'Seitenaufgaben teilweise vermischt; Gliederung erkennbar',
          'Seiten ohne klare Aufgabe oder in falscher Reihenfolge; zu viele Punkte',
          'Kaum Struktur; Inhalte zufällig verteilt',
          'Kein Flyer-Aufbau erkennbar',
        ]},
        { bereich: 'methode', titel: 'Gestaltung und Lesbarkeit', gewicht: 1, stufen: [
          'Gut lesbar, klare Hierarchie, Weißraum, höchstens zwei Schriften; alle Bilder passend und mit Quelle',
          'Gut lesbar, Gestaltung stimmig; Bildquellen weitgehend vollständig',
          'Lesbar, aber voll; Gestaltung teils uneinheitlich; einzelne Quellen fehlen',
          'Schwer lesbar (zu klein, zu wenig Kontrast); Bilder ohne Bezug oder ohne Quelle',
          'Kaum lesbar; Gestaltung behindert das Verständnis',
          'Unlesbar oder unvollständig',
        ]},
        { bereich: 'methode', titel: 'Begründung der Entscheidungen', gewicht: 1, stufen: [
          'Zielgruppe, Auswahl, Gestaltung und Änderungen nach dem Test schlüssig begründet',
          'Entscheidungen überwiegend schlüssig begründet; Test ausgewertet',
          'Begründung vorhanden, aber teils allgemein; Test kaum ausgewertet',
          'Begründung oberflächlich; kein Test',
          'Begründung beschreibt nur, was zu sehen ist',
          'Keine Begründung abgegeben',
        ]},
      ],
      pruefen: 'Neue Methodenkarte (Dez. 2026). „Begründung der Entscheidungen“ sichert ab, dass der Flyer nicht nur aus einer Vorlage oder mit KI entstanden ist, und hilft bei Gruppenarbeit, Anteile zu erkennen. Bei Gruppen Mini-Kolloquium zuschalten oder die Begründung einzeln schreiben lassen und „Begründung der Entscheidungen“ auf Einzelbewertung stellen. Bei Werbe- und Gesundheitsflyern fachliche Angaben besonders prüfen.',
    },
  },

  /* ------------------------------------------------------------ WANDZEITUNG */
  {
    id: 'wandzeitung', titel: 'Wandzeitung', untertitel: 'Das Poster zum Selbstlesen', icon: '📰', kategorie: 'produkt',
    kurz: 'Ein Thema so ausführlich aufbereiten, dass sich Betrachter auch ohne Vortrag selbst informieren können.',
    eignetSich: 'Ausführliche Information zu einem Thema, Projektergebnisse und Ausstellungen, Infowände im Klassenraum oder Schulhaus, arbeitsteilige Gruppenarbeit',
    aufwand: 3, niveau: 2, team: { min: 2, max: 5 },
    tags: ['Plakat', 'Ausstellung', 'Gestaltung', 'Gruppenarbeit', 'Layout'],
    bloecke: [
      { typ: 'text', text: 'Ihr habt bestimmt schon einmal ein Poster erstellt. Poster nutzt man meist für kurze Präsentationen – mit großen Überschriften, die auch von hinten lesbar sind. Eine **Wandzeitung** ist ausführlicher: Sie soll Interessierte anlocken und ihnen die Möglichkeit geben, sich **auch ohne euch** zu informieren.' },
      { typ: 'schritte', titel: 'So entsteht eure Wandzeitung', schritte: [
        { titel: 'Vorüberlegungen', text: 'Klärt, welches Thema die Wandzeitung zugänglich machen soll und woher ihr eure Informationen bezieht (Bücher, Internet, Zeitschriften, Unterrichtsaufzeichnungen …).' },
        { titel: 'Material sammeln', text: 'Sammelt alles, was zu eurem Thema passt, und verschafft euch im Team einen Überblick.' },
        { titel: 'Material auswählen', text: 'Sichtet das Material und entscheidet gemeinsam, was hineinkommt. Fotos müssen gut erkennbar, Grafiken aussagekräftig sein, nichts sollte doppelt vorkommen. Nicht alles Gesammelte muss auf die Wandzeitung.' },
        { titel: 'Material aufbereiten', text: 'Hier liegt die Hauptarbeit: Texte zusammenfassen, Überschriften und Stichwörter formulieren, Bilder passend vergrößern oder verkleinern. Zahlen lassen sich oft besser als **Diagramm** zeigen. Entscheidet, ob ihr handschriftlich oder am Computer arbeitet.' },
        { titel: 'Wandzeitung gestalten', text: 'Verschiebt eure Materialien auf einem großen Plakat, bis das Layout stimmt: eine gute Mischung aus Texten, Bildern, Diagrammen und Gestaltungselementen, genug Weißraum, gut lesbare Schrift – aus **ca. 1 m Abstand** muss alles lesbar sein.' },
        { titel: 'Fertigstellen und präsentieren', text: 'Stimmt über den besten Entwurf ab und klebt erst dann alles auf – ordentlich arbeiten! Hängt die Wandzeitung an einer geeigneten Stelle auf und stellt sie der Klasse vor.' },
      ]},
      { typ: 'tabelle', titel: 'Poster oder Wandzeitung?', kopf: ['', 'Poster', 'Wandzeitung'], zeilen: [
        ['Zweck', 'Unterstützt einen kurzen Vortrag', 'Informiert ohne Vortrag'],
        ['Text', 'Wenig, große Schlagworte', 'Ausführlicher, gut gegliedert'],
        ['Lesen aus', 'mehreren Metern', 'ca. 1 m Abstand'],
      ]},
      { typ: 'tipp', titel: 'Tipp', text: 'Plant das Layout erst mit losen Teilen oder einer Skizze. Kleben ist endgültig – Verschieben nicht.' },
    ],
    verwandt: ['lernplakat', 'flyer', 'poster', 'internetrecherche'],
    raster: {
      gewichte: { fach: 75, methode: 25 },
      kriterien: [
        ...FACH_ALLE,
        { bereich: 'methode', titel: 'Sauberkeit und Ästhetik', gewicht: 10, stufen: [
          'Makellos und ästhetisch gestaltet',
          'Sehr ordentlich gestaltet',
          'Vereinzelte Mängel in Sauberkeit und Ästhetik',
          'Einige ästhetische Mängel',
          'Deutliche Mängel in Sauberkeit und Ästhetik',
          'Unordentlich, störend für den Betrachter',
        ]},
        { bereich: 'methode', titel: 'Raumaufteilung und Struktur', gewicht: 10, stufen: [
          'Struktur und Anordnung der Inhalte hervorragend und logisch',
          'Gut gelungene Raumaufteilung, klare und sinnvolle Anordnung',
          'Struktur größtenteils durchdacht, Raum für Verbesserungen',
          'Einige Unstimmigkeiten oder Schwächen in der Struktur',
          'Erhebliche Mängel, Verständlichkeit beeinträchtigt',
          'Unübersichtlich und chaotisch, keine klare Struktur',
        ]},
        { bereich: 'methode', titel: 'Originalität', gewicht: 5, stufen: [
          'Originelle und innovative Ideen',
          'Kreative und einfallsreiche Ideen',
          'Einige originelle Elemente, mehr Kreativität möglich',
          'Vereinzelte Ansätze von Originalität',
          'Deutliche Mängel in der Originalität',
          'Nicht originell, keine eigenen Ideen',
        ]},
      ],
      pruefen: 'Aus Methodenbox 1.1. Fachkriterien „Informationsgehalt“ (35 %) und „Fachliche Richtigkeit“ (40 %) durch den Standardblock ersetzt. „Eignet sich für“ neu formuliert (war vom Podcast kopiert), Aufwand ergänzt.',
    },
  },

  /* ------------------------------------------------------------ PRÄSENTATION */
  {
    id: 'praesentation', titel: 'Präsentation', untertitel: 'PowerPoint & Keynote', icon: '📊', kategorie: 'produkt',
    kurz: 'Inhalte mit Folien anschaulich präsentieren – live oder als vertonte Präsentation.',
    eignetSich: 'Referate, Projektvorstellungen und überall dort, wo Ideen visuell unterstützt werden sollen; Präsentieren ist eine der wichtigsten Fähigkeiten im Berufsleben',
    aufwand: 4, niveau: 2, team: { min: 1, max: 3 },
    tags: ['PowerPoint', 'Keynote', 'Referat', 'Folien', 'Vortrag', 'Schriftgröße', 'Farben'],
    bloecke: [
      { typ: 'text', titel: 'Warum Präsentation?', text: 'Mit Folien zeigst du komplexe Informationen übersichtlich und ansprechend. Grafiken, Diagramme und Bilder helfen dir, dein Publikum zu erreichen und deine Argumente zu verstärken. **PowerPoint** ist die Präsentationssoftware von Microsoft; auf Apple-Geräten ist **Keynote** vorinstalliert – beide funktionieren ähnlich.' },
      { typ: 'tipp', titel: 'Teamarbeit', text: 'Teamarbeit ist möglich und bei großen Themen empfehlenswert. Mit mehr als **drei Personen** wird die Zusammenarbeit an einer Präsentation schwierig.' },
      { typ: 'schritte', titel: 'Vorgehensweise', schritte: [
        { titel: 'Recherche', text: 'Sammle alle notwendigen Informationen und Daten zu deinem Thema.' },
        { titel: 'Gliederung erstellen', text: 'Strukturiere deine Inhalte logisch und übersichtlich.' },
        { titel: 'Folien gestalten', text: 'Halte den Text minimal und nutze Stichpunkte. Setze Bilder, Diagramme und Grafiken ein, um deine Punkte zu unterstreichen. Audio- und Videoelemente kannst du direkt einbinden.' },
        { titel: 'Üben', text: 'Geh die Präsentation mehrmals durch – laut und mit Uhr. So gewinnst du Sicherheit und kannst frei sprechen.' },
        { titel: 'Feedback einholen', text: 'Lass andere deine Folien und deinen Vortrag ansehen und passe sie gegebenenfalls an.' },
      ]},
      { typ: 'text', titel: 'Vertonte Präsentationen', text: 'In PowerPoint und Keynote kannst du deine Präsentation **aufnehmen** – mit Ton und auf Wunsch mit Kamerabild. So ist sie jederzeit abrufbar und du kannst sie deiner Lehrkraft schicken, falls das gefordert ist.' },
      { typ: 'tools', titel: 'Gestaltungsregeln', tools: [
        { name: 'Schrift', plus: ['Serifenlose Schriften (Arial, Calibri, Helvetica)', 'Wenig Text, Stichpunkte statt Sätzen', 'Größen und Farben auf allen Folien einheitlich'], achtung: ['Keine verschnörkelten Zierschriften'] },
        { name: 'Farben', plus: ['Starker Kontrast: dunkel auf hell oder hell auf dunkel', 'Ein Farbschema für die ganze Präsentation', '2–3 Hauptfarben, Abstufungen für Hervorhebungen'], achtung: ['Keine grellen oder sehr gesättigten Hintergründe'], tipp: 'Farben wirken: Blau beruhigt, Rot weckt Aufmerksamkeit, Grün steht für Wachstum.' },
      ]},
      { typ: 'tabelle', titel: 'Schriftgrößen', kopf: ['Element', 'Größe'], zeilen: [
        ['Titel', '36–44 pt'],
        ['Untertitel', '28–32 pt'],
        ['Haupttext', '24–28 pt'],
        ['Aufzählungen', '20–24 pt'],
        ['Quellen, Fußnoten', '12–16 pt'],
      ]},
      { typ: 'links', titel: 'Videos und Ideen', links: [
        { titel: 'Präsentation aufnehmen (Video)', url: 'https://www.youtube.com/watch?v=IafkTcZ16Y4' },
        { titel: 'PPT Schule – Gestaltungsideen', url: 'https://www.tiktok.com/@ppt.schule' },
      ]},
    ],
    verwandt: ['ted-talk', 'elevator-pitch', 'internetrecherche', 'poster'],
    raster: {
      gewichte: { fach: 75, methode: 25 },
      kriterien: [
        ...FACH_ALLE,
        { bereich: 'methode', titel: 'Verbales Verhalten', gewicht: 1, stufen: [
          'Optimales Tempo, sehr deutliche Aussprache, passende Lautstärke, hervorragende Betonung, komplett freier Vortrag',
          'Gutes Tempo, deutliche Aussprache, angemessene Lautstärke, gute Betonung, überwiegend freier Vortrag',
          'Angemessenes Tempo, meist deutlich, akzeptable Lautstärke, ausreichende Betonung, teils freier Vortrag',
          'Teils zu schnell oder zu langsam, teilweise undeutlich, schwankende Lautstärke, teilweise freier Vortrag',
          'Meist zu schnell oder zu langsam, oft undeutlich, schwache Betonung, überwiegend abgelesen',
          'Unangemessenes Tempo, sehr undeutlich, keine Betonung, komplett abgelesen',
        ]},
        { bereich: 'methode', titel: 'Nonverbales Verhalten', gewicht: 1, stufen: [
          'Ständiger Blickkontakt, ausdrucksstarke Mimik und Gestik, ausgezeichnete Körperhaltung, optimal zum Publikum gewandt',
          'Regelmäßiger Blickkontakt, ansprechende Mimik und Gestik, gute Körperhaltung',
          'Teilweise Blickkontakt, akzeptable Mimik und Gestik, ausreichende Körperhaltung',
          'Selten Blickkontakt, wenig Mimik und Gestik, unzureichende Körperhaltung',
          'Kaum Blickkontakt, kaum Mimik und Gestik, schlechte Körperhaltung',
          'Kein Blickkontakt, keine Mimik und Gestik, vom Publikum abgewandt',
        ]},
        { bereich: 'methode', titel: 'Visualisierung', gewicht: 1, stufen: [
          'Optimaler Medieneinsatz, sehr kreativ, Farb- und Schriftregeln perfekt beachtet, hervorragende Zusammenarbeit',
          'Angemessener Medieneinsatz, kreativ, Regeln gut beachtet, gute Zusammenarbeit',
          'Akzeptabler Medieneinsatz, teilweise kreativ, Regeln ausreichend beachtet',
          'Wenig Medieneinsatz, wenig kreativ, Regeln teilweise beachtet',
          'Kaum Medieneinsatz, kaum kreativ, Regeln überwiegend nicht beachtet',
          'Kein Medieneinsatz, keine Kreativität, Regeln nicht beachtet',
        ]},
        { bereich: 'methode', titel: 'Einhalten von Vorgaben', gewicht: 1, stufen: [
          'Termingerecht, Präsentation zum vereinbarten Zeitpunkt, Zeitvorgabe perfekt eingehalten',
          'Pünktlich, Zeitvorgabe weitgehend eingehalten',
          'Geringfügige Verzögerung, Zeitvorgabe überwiegend eingehalten',
          'Knapp verspätet, Zeitvorgabe teilweise eingehalten',
          'Deutlich verspätet, Zeitvorgabe meist nicht eingehalten',
          'Nicht termingerecht oder nicht durchgeführt',
        ]},
      ],
      pruefen: 'Aus Methodenbox 1.1. Fachkriterium „Ziel und Sachrichtigkeit“ durch den Standardblock ersetzt. Link „Präsentieren wie Steve Jobs“ fehlt noch (QR-Code nicht lesbar).',
    },
  },

  /* ------------------------------------------------------------ ELEVATOR PITCH */
  {
    id: 'elevator-pitch', titel: 'Elevator Pitch', untertitel: 'Überzeugen in 60 Sekunden', icon: '🛗', kategorie: 'produkt', angelegt: '2026-12-02',
    kurz: 'Eine Idee, ein Produkt oder dich selbst in höchstens einer Minute auf den Punkt bringen und überzeugen.',
    eignetSich: 'Geschäfts- und Projektideen vorstellen, sich im Bewerbungsgespräch oder Praktikum kurz vorstellen, Ergebnisse von Gruppenarbeiten knapp präsentieren, Standpunkte in Diskussionen vertreten',
    aufwand: 2, niveau: 2, team: { min: 1, max: 1 },
    tags: ['Pitch', 'Präsentation', 'Vortrag', 'Überzeugen', 'Bewerbung', 'Geschäftsidee', 'Rhetorik', 'Kurzvortrag'],
    bloecke: [
      { typ: 'text', text: 'Stell dir vor, du steigst in einen Aufzug – und neben dir steht genau die Person, die über deine Idee entscheidet: die Chefin, ein Investor, die Ausbildungsleitung. Bis die Tür wieder aufgeht, hast du **30 bis 60 Sekunden**. Was sagst du?\n\nGenau das ist ein **Elevator Pitch**: eine kurze, frei gesprochene Präsentation ohne Folien, die neugierig macht und überzeugt. Wer seine Idee in einer Minute erklären kann, hat sie wirklich verstanden.' },
      { typ: 'tabelle', titel: 'Der Aufbau – fünf Bausteine', kopf: ['Baustein', 'Leitfrage', 'Beispiel: Schüler-Café'], zeilen: [
        ['**1. Aufhänger**', 'Womit wecke ich sofort Interesse?', '„Wie viele von euch haben heute schon gefrühstückt?“'],
        ['**2. Problem**', 'Welches Problem oder Bedürfnis gibt es?', '„Jeder Dritte an unserer Schule kommt ohne Frühstück. Der Bäcker ist zehn Minuten entfernt.“'],
        ['**3. Lösung**', 'Was ist meine Idee – in einem Satz?', '„Wir eröffnen ein Schüler-Café in der Pausenhalle, geführt von der Klasse 11b.“'],
        ['**4. Nutzen**', 'Was hat mein Gegenüber davon? Was macht die Idee besonders?', '„Frühstück für 1,50 €, und wir lernen dabei Einkauf, Kalkulation und Marketing in der Praxis.“'],
        ['**5. Aufforderung**', 'Was soll mein Gegenüber jetzt tun?', '„Geben Sie uns den Raum für ein Probehalbjahr – wir legen Ihnen bis Freitag einen Plan vor.“'],
      ]},
      { typ: 'schritte', titel: 'So gehst du vor', schritte: [
        { titel: 'Ziel und Zielperson klären', text: 'Wen willst du überzeugen – und wovon genau? Eine Ausbildungsleiterin interessiert sich für andere Dinge als Mitschüler:innen oder ein Investor. Notiere in **einem Satz**, was am Ende passieren soll.', warum: 'Ein Pitch ohne klares Ziel bleibt eine nette Rede. Erst wenn du weißt, wer zuhört, kannst du die Argumente wählen, die genau diese Person überzeugen.' },
        { titel: 'Kernbotschaft finden', text: 'Fasse deine Idee in **einem einzigen Satz** zusammen, den auch jemand ohne Vorwissen versteht. Streiche Fachbegriffe oder erkläre sie.', warum: 'Wenn deine Zuhörer:innen sich nur einen Satz merken, soll es dieser sein. Kannst du die Idee nicht in einem Satz sagen, ist sie noch nicht fertig gedacht.' },
        { titel: 'Pitch selbst schreiben', text: 'Schreibe deinen Pitch entlang der **fünf Bausteine** – in eigenen Worten und ohne KI. Kurze Sätze, aktive Verben, ein konkretes Beispiel oder eine Zahl. Ziel: **ca. 120–150 Wörter** (≈ 60 Sekunden).', warum: 'Beim Formulieren merkst du, welche Argumente wirklich tragen. Ein selbst geschriebener Pitch klingt nach dir – ein KI-Text fällt beim freien Sprechen und bei der ersten Nachfrage auseinander.' },
        { titel: 'Kürzen', text: 'Lies laut vor und stoppe die Zeit. Zu lang? Streiche alles, was nicht zu Problem, Lösung oder Nutzen beiträgt. Bleib bei **höchstens 60 Sekunden**.', warum: 'Die Zeitgrenze zwingt dich, Wichtiges von Unwichtigem zu trennen – genau das ist die eigentliche Denkleistung.' },
        { titel: 'Frei sprechen üben', text: 'Übe so lange, bis du **ohne Ablesen** sprechen kannst. Höchstens eine Karteikarte mit Stichworten. Nimm dich mit dem Handy oder iPad auf, oder pitche vor einer Lernpartnerin, die die Zeit stoppt und Feedback gibt.', warum: 'Ablesen wirkt unsicher und kostet Blickkontakt. Wer frei spricht, wirkt überzeugt – und überzeugt dadurch andere.' },
        { titel: 'Pitchen und Fragen beantworten', text: 'Stell dich sicher hin, such Blickkontakt, sprich laut und langsam, lächle. Nach dem Pitch kommen oft **Rückfragen** – überlege vorher, welche das sein könnten.', warum: 'Der Pitch öffnet die Tür, das Gespräch danach entscheidet. Wer Rückfragen souverän beantwortet, zeigt, dass mehr hinter der Idee steckt.' },
      ]},
      { typ: 'video', titel: 'Übungstimer: 60 Sekunden Aufzugfahrt', url: 'https://youtu.be/uHc0nIp0JrY', untertitel: 'Video: Elevator Pitch – 60 Sekunden Aufzugfahrt',
        text: 'Starte das Video und halte deinen Pitch, sobald sich die Türen schließen. Die Fahrt dauert genau **60 Sekunden** – beim Gong in Etage 30 solltest du mit deiner Aufforderung fertig sein. Wer beim Öffnen der Tür noch redet, war zu lang.' },
      { typ: 'tipp', titel: 'Tipps für einen starken Auftritt', text: '- **Erster Satz zählt:** Starte mit einer Frage, einer überraschenden Zahl oder einer kurzen Szene – nicht mit „Ähm, also ich möchte heute …“.\n- **Pausen nutzen:** Eine kurze Pause vor der Kernbotschaft macht sie wirkungsvoll.\n- **Körpersprache:** fester Stand, Hände sichtbar, Blickkontakt mit mehreren Personen.\n- **Ein Bild im Kopf:** Ein konkretes Beispiel überzeugt mehr als drei abstrakte Argumente.\n- **Immer mit Aufforderung enden:** Sag klar, was dein Gegenüber jetzt tun soll.' },
      { typ: 'achtung', titel: 'Typische Fehler', text: '- Zu viel Inhalt: Ein Pitch ist kein Referat.\n- Ablesen vom Zettel oder Handy.\n- Fachchinesisch ohne Erklärung.\n- Kein Nutzen für das Gegenüber – nur „ich, ich, ich“.\n- Der Pitch endet einfach, ohne Aufforderung.' },
      { typ: 'auftrag', text: '- Wähle ein Thema (Geschäftsidee, Projektidee, Produkt aus dem Unterricht oder dich selbst für ein Praktikum).\n- Schreibe deinen Pitch mit den fünf Bausteinen.\n- Übe ihn mit dem Aufzug-Video oder einer Stoppuhr, bis du ihn frei in höchstens 60 Sekunden halten kannst.\n- Halte deinen Pitch vor der Klasse und beantworte anschließend eine Rückfrage.' },
    ],
    verwandt: ['ted-talk', 'praesentation', 'podcast'],
    raster: {
      gewichte: { fach: 50, methode: 50 },
      kriterien: [
        ...FACH_ALLE,
        { bereich: 'methode', titel: 'Aufbau und Kernbotschaft', gewicht: 2, stufen: [
          'Alle fünf Bausteine (Aufhänger, Problem, Lösung, Nutzen, Aufforderung) klar erkennbar; Kernbotschaft in einem Satz auf den Punkt',
          'Alle Bausteine vorhanden, Kernbotschaft klar',
          'Die meisten Bausteine vorhanden, Kernbotschaft erkennbar, aber nicht pointiert',
          'Mehrere Bausteine fehlen, Kernbotschaft unscharf',
          'Kaum Struktur, Kernbotschaft nicht erkennbar',
          'Keine Struktur, keine Botschaft',
        ]},
        { bereich: 'methode', titel: 'Überzeugungskraft und Zielgruppenbezug', gewicht: 1, stufen: [
          'Nutzen für die Zielperson überzeugend dargestellt; starker Aufhänger, konkretes Beispiel, klare Aufforderung',
          'Nutzen gut dargestellt, Aufhänger und Aufforderung vorhanden',
          'Nutzen erkennbar, Aufhänger oder Aufforderung schwach',
          'Nutzen kaum erkennbar, wenig Bezug zur Zielperson',
          'Kein Nutzen erkennbar, wirkt beliebig',
          'Nicht überzeugend, kein Zielgruppenbezug',
        ]},
        { bereich: 'methode', titel: 'Zeitrahmen', gewicht: 1, stufen: [
          'Zeitrahmen (max. 60 Sekunden) genau eingehalten und gut genutzt',
          'Zeitrahmen eingehalten',
          'Zeitrahmen knapp überschritten (bis 15 Sekunden) oder deutlich zu kurz',
          'Zeitrahmen deutlich überschritten (bis 30 Sekunden)',
          'Zeitrahmen weit überschritten oder Pitch abgebrochen',
          'Kein Pitch gehalten',
        ]},
        { bereich: 'methode', titel: 'Auftreten und Sprechweise', gewicht: 1, stufen: [
          'Völlig frei gesprochen; sicherer Stand, Blickkontakt, lebendige Stimme, gezielte Pausen',
          'Weitgehend frei; gutes Auftreten, verständliche Sprechweise',
          'Teilweise abgelesen; Auftreten angemessen, Sprechtempo stellenweise zu schnell',
          'Überwiegend abgelesen; unsicheres Auftreten, wenig Blickkontakt',
          'Vollständig abgelesen, kaum verständlich',
          'Kein erkennbares Bemühen um Vortrag',
        ]},
      ],
      pruefen: 'Neue Methode (Dez. 2026). „Aufbau und Kernbotschaft“ doppelt gewichtet. „Auftreten und Sprechweise“ wird automatisch einzeln bewertet. Bei Gruppenarbeit kann jede Person einen Teil pitchen.',
    },
  },

  /* ------------------------------------------------------------ TED TALK */
  {
    id: 'ted-talk', titel: 'TED Talk', untertitel: 'Eine Idee, die sich lohnt', icon: '🎤', kategorie: 'produkt', angelegt: '2026-12-02',
    kurz: 'Eine einzige Idee in 5–8 Minuten frei, persönlich und mitreißend vortragen – mit wenigen Bildern statt vieler Folien.',
    eignetSich: 'Standpunkte und Ideen überzeugend vertreten, Projektergebnisse oder Erfahrungen (z. B. aus dem Praktikum) vorstellen, ein Thema für andere greifbar machen; das Zwischending zwischen Elevator Pitch und klassischer Präsentation',
    aufwand: 3, niveau: 3, team: { min: 1, max: 1 },
    tags: ['TED', 'TEDx', 'Vortrag', 'Rede', 'Storytelling', 'Präsentation', 'Rhetorik', 'Freies Sprechen', 'Bühne'],
    bloecke: [
      { typ: 'text', text: '**TED** steht für *Technology, Entertainment, Design* – eine Konferenz, deren Vorträge unter dem Motto „Ideas worth spreading“ weltweit Millionen Menschen erreichen. Ein TED Talk ist **kein Referat**: Statt möglichst viel Wissen zu präsentieren, stellst du **eine einzige Idee** in den Mittelpunkt und erzählst sie so, dass dein Publikum sie mitnimmt und weitererzählt.\n\nIm Vergleich: Ein **Elevator Pitch** dauert eine Minute und will überzeugen. Eine **Präsentation** informiert ausführlich, meist mit vielen Folien. Ein **TED Talk** liegt dazwischen – **5 bis 8 Minuten**, frei gesprochen, persönlich und mit höchstens ein paar Bildern.' },
      { typ: 'bild', src: 'assets/ted-buehne.webp', alt: 'Ein Redner steht auf einer dunklen Bühne auf einem runden roten Teppich und spricht frei zum Publikum; links leuchten die großen roten Buchstaben TED.', unterschrift: 'Symbolbild: Der rote Teppichkreis ist die typische TED-Bühne – frei sprechen, ohne Pult und ohne Spickzettel.' },
      { typ: 'video', titel: 'Beispiel: ein TEDx-Talk', url: 'https://www.youtube.com/watch?v=Cn2ZqaOduUA', untertitel: 'Video: Bald ersetzt von der KI? – Johannes Hartl, TEDxSalzburg',
        text: 'Achte beim Anschauen nicht nur auf den Inhalt, sondern auf das **Wie**:\n- Wie beginnt der Redner – womit fängt er dein Interesse ein?\n- Was ist seine **eine** zentrale Idee? Formuliere sie in einem Satz.\n- Wo erzählt er persönlich oder mit Beispielen?\n- Wie setzt er Stimme, Pausen, Blick und Bewegung ein?\n- Wie endet der Talk – was sollst du mitnehmen?' },
      { typ: 'tabelle', titel: 'Der Aufbau eines TED Talks', kopf: ['Teil', 'Dauer (ca.)', 'Worum es geht'], zeilen: [
        ['**1. Einstieg**', '30–60 Sek.', 'Eine Frage, eine überraschende Zahl, eine kurze Szene oder ein persönliches Erlebnis – kein „Ich stelle euch heute … vor“.'],
        ['**2. Die Idee**', '30 Sek.', 'Die Kernidee klar in einem Satz aussprechen: Was soll das Publikum am Ende anders sehen?'],
        ['**3. Entfaltung**', '3–5 Min.', 'Die Idee Schritt für Schritt aufbauen: zwei bis drei Gedanken, jeweils mit **Beispiel, Geschichte oder Beleg**. Fachbegriffe erklären, Zusammenhänge zeigen.'],
        ['**4. Wendepunkt**', '30–60 Sek.', 'Der „Aha-Moment“: Was folgt daraus? Was ändert sich, wenn man die Idee ernst nimmt? Auch einen Einwand aufgreifen und beantworten.'],
        ['**5. Schluss**', '30–60 Sek.', 'Zurück zum Einstieg (Kreis schließen), die Idee noch einmal auf den Punkt bringen und mit einem Bild, einer Frage oder einem Aufruf enden.'],
      ]},
      { typ: 'schritte', titel: 'So gehst du vor', schritte: [
        { titel: 'Eine Idee finden', text: 'Wähle ein Thema, das dich wirklich interessiert, und spitze es auf **eine Idee** zu – nicht „Klimawandel“, sondern z. B. „Warum unser Schulweg mehr CO₂ verursacht als die Heizung“. Teste: Kannst du die Idee in **einem Satz** sagen, der neugierig macht?', warum: 'Wer alles sagen will, sagt am Ende nichts. Eine scharf formulierte Idee gibt deinem Talk Richtung – und bleibt beim Publikum hängen.' },
        { titel: 'Recherchieren und belegen', text: 'Sammle Fakten, Beispiele und Zahlen, die deine Idee stützen. Notiere zu jeder Information die **Quelle** (siehe Karte *Internetrecherche*). Prüfe auch Gegenargumente.', warum: 'Eine Idee überzeugt nur, wenn sie trägt. Belege machen deinen Talk glaubwürdig, und wer Einwände kennt, kann sie souverän beantworten.' },
        { titel: 'Den roten Faden bauen', text: 'Ordne deine Gedanken nach den **fünf Teilen** (Tabelle oben). Schreibe Stichworte auf Karteikarten oder ein kurzes Skript – **selbst und ohne KI**. Jede Karte beantwortet: Was soll das Publikum hier verstehen oder fühlen?', warum: 'Der rote Faden entsteht beim Ordnen deiner eigenen Gedanken. Ein KI-Skript klingt glatt, aber nicht nach dir – und du merkst es spätestens, wenn du frei sprechen sollst.' },
        { titel: 'Geschichten und Bilder einbauen', text: 'Ergänze mindestens **ein persönliches Erlebnis oder ein konkretes Beispiel**. Wenn du Folien nutzt: **wenige Bilder, kaum Text** – höchstens eine Folie pro Minute. Ein Gegenstand (Requisite) kann mehr sagen als eine Folie.', warum: 'Menschen merken sich Geschichten und Bilder viel besser als Aufzählungen. Folien sollen deine Worte verstärken, nicht ersetzen.' },
        { titel: 'Frei sprechen üben', text: 'Übe laut, im Stehen, mit Stoppuhr. Nimm dich auf oder trage vor einer Lernpartnerin vor. Ziel: **frei sprechen**, höchstens mit Stichwortkarten. Achte auf Pausen, Blickkontakt und einen festen Stand.', warum: 'Erst beim lauten Üben merkst du, wo der Talk hakt oder zu lang ist. Wer frei spricht, wirkt überzeugt – und gewinnt das Vertrauen des Publikums.' },
        { titel: 'Auf die Bühne', text: 'Markiere einen „roten Punkt“ (Teppich, Klebeband) als Bühne. Halte deinen Talk und beantworte danach **ein bis zwei Fragen** aus dem Publikum.', warum: 'Die kleine Bühne macht den Vortrag zu einem besonderen Moment. Die Fragen zeigen, dass du deine Idee wirklich verstanden hast.' },
      ]},
      { typ: 'tipp', titel: 'Wirkung auf der Bühne', text: '- **Die ersten 10 Sekunden zählen:** Starte direkt mit deinem Einstieg, ohne Begrüßungsfloskeln.\n- **Pausen sind deine Freunde:** Vor und nach wichtigen Sätzen kurz schweigen.\n- **Bewegung mit Absicht:** Steh ruhig, geh nur bei einem neuen Gedanken ein paar Schritte.\n- **Sprich mit Menschen, nicht mit der Wand:** Blickkontakt zu verschiedenen Personen im Raum.\n- **Sei du selbst:** Deine Begeisterung für das Thema ist wichtiger als perfekte Formulierungen.' },
      { typ: 'achtung', titel: 'Typische Fehler', text: '- Zu viele Ideen auf einmal – der Talk wird zum Referat.\n- Folien voller Text, die vorgelesen werden.\n- Auswendig gelernter Text, der monoton heruntergespult wird.\n- Kein persönlicher Bezug, keine Beispiele.\n- Der Schluss verpufft („Ja, das war’s.“).' },
      { typ: 'auftrag', text: '- Finde deine Idee und formuliere sie in einem Satz.\n- Plane deinen Talk mit den fünf Teilen und baue mindestens eine Geschichte oder ein konkretes Beispiel ein.\n- Übe, bis du 5–8 Minuten frei sprechen kannst.\n- Halte deinen Talk und beantworte anschließend Fragen aus dem Publikum.' },
    ],
    verwandt: ['elevator-pitch', 'science-slam', 'praesentation', 'internetrecherche'],
    raster: {
      gewichte: { fach: 50, methode: 50 },
      kriterien: [
        ...FACH_ALLE,
        { bereich: 'methode', titel: 'Kernidee und roter Faden', gewicht: 2, stufen: [
          'Eine klare, prägnante Idee; durchgehend schlüssig aufgebaut von Einstieg bis Schluss; Kreis wird geschlossen',
          'Klare Idee, gut nachvollziehbarer Aufbau',
          'Idee erkennbar, Aufbau stellenweise sprunghaft',
          'Idee unscharf oder mehrere Ideen nebeneinander; roter Faden nur in Ansätzen',
          'Keine erkennbare Idee, ungeordnet',
          'Weder Idee noch Struktur erkennbar',
        ]},
        { bereich: 'methode', titel: 'Einstieg, Beispiele und Storytelling', gewicht: 1, stufen: [
          'Packender Einstieg; persönliche Geschichte oder treffende Beispiele machen die Idee greifbar; starker Schluss',
          'Guter Einstieg und passende Beispiele, Schluss rundet ab',
          'Einstieg und Beispiele vorhanden, aber wenig lebendig',
          'Einstieg schwach, kaum Beispiele',
          'Kein Einstieg, keine Beispiele, Schluss fehlt',
          'Nicht erkennbar',
        ]},
        { bereich: 'methode', titel: 'Auftreten und freies Sprechen', gewicht: 1, stufen: [
          'Völlig frei; sichere Körpersprache, Blickkontakt, lebendige Stimme, gezielte Pausen',
          'Weitgehend frei mit Stichworten; sicheres Auftreten',
          'Teilweise abgelesen; Auftreten angemessen',
          'Überwiegend abgelesen; unsicher, wenig Blickkontakt',
          'Vollständig abgelesen, kaum verständlich',
          'Kein Vortrag erkennbar',
        ]},
        { bereich: 'methode', titel: 'Visualisierung und Zeitrahmen', gewicht: 1, stufen: [
          'Wenige, starke Bilder oder Requisiten verstärken die Idee; Zeitrahmen (5–8 Min.) genau eingehalten',
          'Visualisierung unterstützt gut; Zeitrahmen eingehalten',
          'Visualisierung teils textlastig; Zeit leicht über- oder unterschritten',
          'Folien überladen oder ohne Bezug; Zeit deutlich abweichend',
          'Visualisierung lenkt ab; Zeitrahmen weit verfehlt',
          'Keine sinnvolle Visualisierung, Vortrag abgebrochen',
        ]},
      ],
      pruefen: 'Neue Methode (Dez. 2026). „Kernidee und roter Faden“ doppelt gewichtet. „Auftreten und freies Sprechen“ wird automatisch einzeln bewertet. Für die Fragen nach dem Talk bietet sich das Mini-Kolloquium an.',
    },
  },

  /* ------------------------------------------------------------ NETFLIX-METHODE */
  {
    id: 'netflix', titel: 'Netflix-Methode', untertitel: 'Dein Thema als Serie', icon: '📺', kategorie: 'produkt', angelegt: '2026-12-02',
    kurz: 'Ein Thema wie eine Serie auf einer Streaming-Seite aufbereiten – mit Überblick, Episoden, Trailer, ähnlichen Titeln und Details.',
    eignetSich: 'Abschluss einer Lernsituation, Abläufe und Prozesse in Schritten (z. B. Beschaffung, Pflegeprozess), biblische oder historische Erzählungen, Fallbeispiele, Lernübersichten vor einer Prüfung',
    aufwand: 3, niveau: 1, team: { min: 1, max: 4 },
    tags: ['Netflix', 'Serie', 'Streaming', 'PowerPoint', 'Vorlage', 'Episoden', 'Zusammenfassen', 'Vergleichen', 'Lernsituation'],
    bloecke: [
      { typ: 'text', text: 'Du scrollst durch eine Streaming-App und entscheidest in Sekunden, ob dich eine Serie interessiert. Titel, Kurzbeschreibung, Episoden, Trailer – alles ist so gebaut, dass du schnell verstehst, worum es geht.\n\nGenau das machst du mit deinem Thema: Du verwandelst es in eine Serie. Dafür nutzt du eine **PowerPoint-Vorlage mit fünf Seiten**. Jede Seite verlangt von dir eine andere Denkleistung: **zusammenfassen, gliedern, auf den Punkt bringen, vergleichen und einordnen**.' },
      { typ: 'tabelle', titel: 'Die fünf Seiten der Vorlage', kopf: ['Seite', 'In der Vorlage', 'Das machst du'], zeilen: [
        ['**1. Overview**', 'Titel, Jahr, Altersfreigabe, Beschreibung, „Starring“, „Genre“, „This Show is“', 'Fasse dein Thema in 3–5 Sätzen zusammen. Der Titel ist deine Kernaussage. Statt der Altersfreigabe trägst du Lernfeld oder Lehrjahr ein.'],
        ['**2. Episodes**', 'Staffel mit vier Episoden (Bild, Titel, Beschreibung)', 'Gliedere dein Thema in vier Teile in sinnvoller Reihenfolge. Jede Beschreibung enthält mindestens einen Fachbegriff und erklärt, warum diese Episode wichtig ist. Bei Bedarf und in Rücksprache mit deiner Lehrkraft kannst du diese Seite kopieren und damit mehr Episoden erstellen.'],
        ['**3. Trailers & More**', 'Ein großes Bild oder Video mit Trailer-Titel', 'Ein Bild, ein Zitat oder ein Kurzvideo (max. 60 Sekunden), das neugierig macht und die wichtigste Aussage zeigt.'],
        ['**4. More Like This**', 'Vier ähnliche Titel mit Beschreibung', 'Nenne vier verwandte Themen, Fälle oder Erzählungen und begründe jeweils, was sie mit deinem Thema gemeinsam haben und worin sie sich unterscheiden.'],
        ['**5. Details**', 'Cast, Genres, „This Show is“', '**Cast** = beteiligte Personen, Rollen oder Institutionen. **Genres** = Fachgebiete oder Lernfelder. **This Show is** = drei Eigenschaften deines Themas, jede mit einem Satz begründet.'],
      ]},
      { typ: 'text', titel: 'Drei Beispiele', text: '**Einzelhandel: Beschaffung**\n- **Overview:** „Wer gut vergleicht, kauft günstiger“ – ein Azubi bestellt Ware für eine Aktion\n- **Episodes:** Bezugsquellen finden · Anfrage · quantitativer und qualitativer Angebotsvergleich · Bestellung\n- **More Like This:** Waren annehmen und prüfen · Lagerhaltung · ein Angebotsvergleich aus dem eigenen Betrieb\n- **Cast:** Einkauf, Lieferer, Abteilungsleitung\n\n**Pflege: ein Fall**\n- **Overview:** „Frau B. will nach Hause“ – Pflegeprozess bei einer älteren Patientin nach einem Sturz\n- **Episodes:** Informationen sammeln · Pflegeprobleme und Ziele · Maßnahmen · Evaluation\n- **More Like This:** ein ähnlicher Fall in der ambulanten Pflege · Sturzprophylaxe · Entlassmanagement\n- **Cast:** Patientin, Angehörige, Pflegeteam, Physiotherapie\n\n**Religion: Jona**\n- **Overview:** „Weglaufen klappt nicht“ – ein Prophet flieht vor seinem Auftrag\n- **Episodes:** Der Auftrag · Die Flucht · Im Bauch des Fisches · Ninive und der Streit mit Gott\n- **More Like This:** Ruth · Zachäus · eine heutige Geschichte vom Neuanfang\n- **Cast:** Jona, die Seeleute, die Menschen in Ninive, Gott' },
      { typ: 'schritte', titel: 'So gehst du vor', schritte: [
        { titel: 'Vorlage öffnen und Thema klären', text: 'Lade die Vorlage herunter (Link unten auf dieser Karte). Kläre mit deiner Lehrkraft, welche **Pflichtinhalte** auf jeden Fall vorkommen müssen.', warum: 'Die Vorlage gibt die Form vor, deine Lehrkraft den Inhalt. Wer die Pflichtinhalte kennt, verzettelt sich nicht in der Gestaltung.' },
        { titel: 'Episoden zuerst planen', text: 'Beginne mit **Seite 2**. Teile dein Thema in vier Episoden und lege die Reihenfolge fest. Erst danach schreibst du den Overview.', warum: 'Wer gliedert, muss verstehen, was zusammengehört und was aufeinander aufbaut. Der Overview gelingt leichter, wenn die Teile feststehen.' },
        { titel: 'Texte selbst schreiben', text: 'Ersetze jeden Platzhaltertext durch eigene Sätze. Kein „Lorem ipsum“ darf übrig bleiben. Jede Episode: **2–4 Sätze, mindestens ein Fachbegriff, eine Begründung**.', warum: 'Kurze Texte zwingen dich, das Wichtigste auszuwählen. Genau das wird bewertet – nicht, wie viel du schreibst.' },
        { titel: 'Ähnliche Titel begründen', text: 'Suche für „More Like This“ vier verwandte Themen oder Fälle. Schreibe zu jedem: **Was ist gleich? Was ist anders?**', warum: 'Vergleichen ist die anspruchsvollste Aufgabe in der Vorlage. Hier zeigst du, dass du dein Thema einordnen und übertragen kannst.' },
        { titel: 'Bilder einsetzen', text: 'Ersetze die Platzhalterbilder (siehe Seite „Directions“ in der Vorlage). Nutze **eigene Fotos, Zeichnungen oder Bilder mit freier Lizenz** und gib die Quelle an.', warum: 'Ein passendes Bild unterstützt die Aussage. Fremde Bilder ohne Erlaubnis zu verwenden, verletzt Urheberrechte – auch in der Schule.' },
        { titel: 'Prüfen und vorstellen', text: 'Prüfe deine Seiten mit dem Bewertungsraster. Stelle deine Serie in **3 Minuten** vor und beantworte Rückfragen.', warum: 'Beim Vorstellen merkst du, ob deine Serie ohne Erklärung verständlich ist. Die Rückfragen zeigen, ob du mehr weißt, als auf den Folien steht.' },
      ]},
      { typ: 'tipp', titel: 'Tipps', text: '- **Titel wie eine echte Serie:** kurz, neugierig machend, aber inhaltlich richtig.\n- **„Starring“ sinnvoll nutzen:** Wer sind die wichtigsten Akteure deines Themas?\n- **Folien 2 und 4 sind der Kern:** Hier steckt die meiste Denkarbeit, hier lohnt sich die meiste Zeit.\n- **Trailer optional als Video:** Ein 60-Sekunden-Video kannst du in Folie 3 einbetten.' },
      { typ: 'achtung', titel: 'Typische Fehler', text: '- Platzhaltertext oder „Lorem ipsum“ stehen lassen.\n- Viel Zeit für Bilder, wenig für Inhalte.\n- Episoden ohne Reihenfolge oder ohne Fachbegriffe.\n- „More Like This“ ohne Begründung, nur eine Liste.\n- Bilder ohne Quelle.' },
      { typ: 'auftrag', text: '- Lade die Vorlage und kläre die Pflichtinhalte.\n- Gestalte alle fünf Seiten mit eigenen Texten und Bildern.\n- Begründe in „More Like This“ jede Ähnlichkeit.\n- Stelle deine Serie in 3 Minuten vor und beantworte Rückfragen.\n- Gib die Datei mit Quellenangaben ab.' },
      { typ: 'links', titel: 'Vorlage zum Download', links: [
        { titel: 'Netflix-Vorlage (PowerPoint, 6 Folien)', url: 'https://jaenes.github.io/help-methodenbox/assets/vorlagen/netflix-vorlage.pptx' },
      ]},
      { typ: 'text', text: '*Quelle der Vorlage: EdTechPicks.org*' },
    ],
    verwandt: ['lernuebersicht', 'praesentation', 'mindmap'],
    raster: {
      gewichte: { fach: 75, methode: 25 },
      kriterien: [
        ...FACH_ALLE,
        { bereich: 'methode', titel: 'Gliederung der Episoden', gewicht: 2, stufen: [
          'Vier Episoden in schlüssiger Reihenfolge; jede mit Fachbegriff und Begründung; zusammen ergeben sie das ganze Thema',
          'Vier sinnvolle Episoden, Reihenfolge schlüssig, Fachbegriffe überwiegend vorhanden',
          'Episoden erkennbar, Reihenfolge teilweise beliebig, Begründungen knapp',
          'Episoden überschneiden sich oder fehlen; kaum Fachbegriffe',
          'Episoden ohne erkennbaren Zusammenhang',
          'Keine Gliederung erkennbar oder Platzhalter nicht ersetzt',
        ]},
        { bereich: 'methode', titel: 'Vergleich in „More Like This“', gewicht: 1, stufen: [
          'Vier passende verwandte Themen; Gemeinsamkeiten und Unterschiede jeweils treffend begründet',
          'Passende Themen, Begründungen überwiegend treffend',
          'Themen passend, Begründungen oberflächlich',
          'Themen teils unpassend, kaum Begründung',
          'Nur eine Liste ohne Begründung',
          'Seite nicht bearbeitet',
        ]},
        { bereich: 'methode', titel: 'Verdichtung und Gestaltung', gewicht: 1, stufen: [
          'Overview und Trailer bringen das Thema auf den Punkt; Bilder passend, alle mit Quelle; keine Platzhalter mehr',
          'Gute Verdichtung; Bilder passend, Quellen weitgehend vollständig',
          'Verdichtung erkennbar, stellenweise zu lang; einzelne Quellen fehlen',
          'Texte zu lang oder zu knapp; Bilder ohne Bezug oder ohne Quelle',
          'Kaum eigene Texte; Platzhalter teilweise stehen gelassen',
          'Vorlage weitgehend unverändert',
        ]},
        { bereich: 'methode', titel: 'Vorstellung und Rückfragen', ebene: 'einzeln', gewicht: 1, stufen: [
          'Serie frei und verständlich in 3 Minuten vorgestellt; Rückfragen sicher und fachlich begründet beantwortet',
          'Gut vorgestellt; Rückfragen überwiegend sicher beantwortet',
          'Verständlich vorgestellt, teils abgelesen; Rückfragen teilweise beantwortet',
          'Überwiegend abgelesen; Rückfragen nur oberflächlich beantwortet',
          'Kaum verständlich; Rückfragen kaum beantwortet',
          'Keine Vorstellung',
        ]},
      ],
      pruefen: 'Neue Methode (Dez. 2026), Inhalt und Raster von der Redaktion vorgegeben. Fach 75 % / Methode 25 %.',
    },
  },

  /* ------------------------------------------------------------ SCIENCE SLAM */
  {
    id: 'science-slam', titel: 'Science Slam', untertitel: 'Wissenschaft mit Showeffekt', icon: '🔬', kategorie: 'produkt', angelegt: '2026-12-02',
    kurz: 'Ein wissenschaftliches Thema in 8–10 Minuten verständlich, unterhaltsam und fachlich korrekt auf die Bühne bringen – das Publikum kürt den Sieger.',
    eignetSich: 'Fachthemen aus Gesundheit, Pädagogik, Psychologie und BWL für Laien verständlich machen, Studien und Modelle anschaulich erklären, Unterrichtsreihen mit einem Wettbewerb abschließen',
    aufwand: 3, niveau: 3, team: { min: 1, max: 2 },
    tags: ['Science Slam', 'Wissenschaft', 'Vortrag', 'Wettbewerb', 'Gesundheit', 'Pädagogik', 'Psychologie', 'BWL', 'Storytelling', 'Experiment', 'Humor'],
    bloecke: [
      { typ: 'text', text: 'Bei einem **Science Slam** treten Forschende gegeneinander an: Jede:r hat ein paar Minuten, um das eigene Fachthema so zu erklären, dass auch Laien es verstehen – und dabei bestens unterhalten werden. Erlaubt ist alles, was hilft: Requisiten, Experimente, Zeichnungen, Rollenspiel, Humor. Am Ende entscheidet **das Publikum**, wer gewinnt.\n\nIm Unterschied zum **TED Talk** steht beim Science Slam die **Wissenschaft** im Mittelpunkt: Du erklärst Fakten, Modelle oder Studien – fachlich korrekt, aber so, dass niemand abschaltet.' },
      { typ: 'bild', src: 'assets/science-slam.webp', alt: 'Eine Sprecherin mit Mikrofon zeigt begeistert auf einen dampfenden Glaskolben auf einem Labortisch; im Hintergrund eine Kurve und eine Strukturformel, im Vordergrund das Publikum, links der Schriftzug Science Slam.', unterschrift: 'Symbolbild: Beim Science Slam ist alles erlaubt, was das Publikum zum Staunen bringt – solange die Wissenschaft stimmt.' },
      { typ: 'video', titel: 'Beispiel: „Darm mit Charme“', url: 'https://www.youtube.com/watch?v=MFsTSS7aZ5o', untertitel: 'Video: Giulia Enders – Darm mit Charme (Science Slam Berlin)',
        text: 'Mit diesem Slam wurde Giulia Enders bekannt – aus dem Vortrag wurde später ein Bestseller. Achte beim Anschauen darauf:\n- Mit welchen **Bildern und Vergleichen** macht sie ein „peinliches“ Thema verständlich?\n- Wie baut sie **Humor** ein, ohne dass der Inhalt leidet?\n- Welche **Fachbegriffe** erklärt sie – und wie?\n- Wie hält sie das Publikum bis zum Schluss bei sich?' },
      { typ: 'tabelle', titel: 'Themenideen für deinen Slam', kopf: ['Fach', 'Mögliche Themen'], zeilen: [
        ['**Gesundheit**', 'Was passiert bei einem Herzinfarkt? · Warum Schlaf das beste Medikament ist · Wie das Immunsystem Viren jagt · Was Zucker mit unserem Gehirn macht'],
        ['**Pädagogik**', 'Wie Babys sprechen lernen · Warum Lob nicht gleich Lob ist · Was Kinder beim Spielen lernen · Bindung – das unsichtbare Band'],
        ['**Psychologie**', 'Warum wir prokrastinieren · Wie unser Gedächtnis uns austrickst · Gruppenzwang im Experiment · Warum wir an Vorurteilen festhalten'],
        ['**BWL**', 'Warum Preise auf ,99 enden · Wie Werbung unser Gehirn anspricht · Warum der Supermarkt so aufgebaut ist · Angebot und Nachfrage beim Konzertticket'],
      ]},
      { typ: 'schritte', titel: 'So gehst du vor', schritte: [
        { titel: 'Thema finden und zuspitzen', text: 'Wähle ein wissenschaftliches Thema aus deinem Fach, das dich selbst fasziniert. Spitze es auf **eine Frage** zu, die neugierig macht – z. B. „Warum vergessen wir Namen, aber nie peinliche Momente?“', warum: 'Eine konkrete Frage gibt deinem Slam Spannung: Das Publikum will die Antwort wissen. Ein ganzes Fachgebiet passt nicht in zehn Minuten.' },
        { titel: 'Wissenschaftlich recherchieren', text: 'Suche verlässliche Quellen: Fachbücher, Lehrbuch, seriöse Fachportale, Studien (siehe Karte *Internetrecherche*). Notiere zu jeder Aussage die **Quelle** – daraus entsteht deine **Belegliste**, die du bei der Lehrkraft abgibst. Verstehe das Thema so gut, dass du es einem Kind erklären könntest.', warum: 'Ein Slam darf lustig sein, aber er muss stimmen. Nur wer ein Thema wirklich verstanden hat, kann es einfach erklären – und Rückfragen beantworten.' },
        { titel: 'Übersetzen: Bilder, Vergleiche, Beispiele', text: 'Überlege für jeden Fachbegriff einen **Vergleich aus dem Alltag** (Das Immunsystem ist wie …). Plane ein Beispiel, eine kleine Geschichte oder ein Mini-Experiment. Fachbegriffe verwendest du trotzdem – aber du erklärst sie.', warum: 'Vergleiche verbinden Neues mit Bekanntem. So versteht und behält das Publikum auch komplizierte Zusammenhänge.' },
        { titel: 'Show planen – selbst und ohne KI', text: 'Schreibe deinen Ablauf selbst: **packender Einstieg – Frage – Erklärung in 2–3 Schritten – Aha-Moment – Schluss mit Pointe**. Wähle passende Mittel: Requisiten, Zeichnungen, wenige Folien, eine Mitmach-Aktion fürs Publikum.', warum: 'Humor und Pointen funktionieren nur, wenn sie zu dir passen. Ein selbst entwickelter Ablauf ist der Beweis, dass du das Thema durchdrungen hast.' },
        { titel: 'Proben', text: 'Übe laut, im Stehen, mit Stoppuhr (**8–10 Minuten**). Probe Experimente und Requisiten vorher. Hol dir Feedback: Was war unklar? Wo hat jemand gelacht? Wo hat jemand abgeschaltet?', warum: 'Timing ist beim Slam alles – Pointen, Experimente und Erklärungen müssen sitzen. Feedback zeigt dir, ob Laien wirklich folgen können.' },
        { titel: 'Slammen und Fragen beantworten', text: 'Tritt auf, hab Spaß und nimm das Publikum mit. Danach vergibt das Publikum Punkte (z. B. Wertungskarten 1–10 oder eine Umfrage in Microsoft Forms). Beantworte im Anschluss ein bis zwei **Fachfragen**.', warum: 'Die Publikumswertung macht den Slam zum Erlebnis. Die Fachfragen zeigen, dass hinter der Show echtes Wissen steckt.' },
      ]},
      { typ: 'tipp', titel: 'Tipps für einen starken Slam', text: '- **Fang mit einem Knall an:** eine verblüffende Zahl, eine Alltagsszene oder eine Frage ans Publikum.\n- **Ein Vergleich sagt mehr als drei Fachbegriffe.**\n- **Bezieh das Publikum ein:** Handzeichen, Mitmach-Experiment, kurze Abstimmung.\n- **Humor ja – auf Kosten anderer nein.**\n- **Der Schluss bleibt hängen:** Endet mit einer Pointe oder einem Satz, den alle mitnehmen.' },
      { typ: 'achtung', titel: 'Achtung', text: '- **Sicherheit geht vor:** Experimente nur nach Absprache mit der Lehrkraft und nur, wenn sie ungefährlich sind – keine offenen Flammen, Chemikalien oder Trockeneis ohne Aufsicht.\n- Show ohne Inhalt: Lacher allein ersetzen keine Wissenschaft.\n- Fachlich falsch vereinfacht: Vereinfachen ja, verfälschen nein.\n- Folien voller Text oder vorgelesene Karteikarten.\n- Keine Belegliste: Auch beim Slam musst du belegen können, was du sagst – ohne Belegliste ist der Slam nicht vollständig abgegeben.' },
      { typ: 'auftrag', text: '- Wähle ein wissenschaftliches Thema aus deinem Fach und formuliere eine Leitfrage.\n- Recherchiere mit verlässlichen Quellen und notiere sie.\n- Entwickle einen Slam von 8–10 Minuten mit mindestens einem Vergleich, einem Beispiel und einem Show-Element.\n- Tritt beim Klassen-Slam auf und beantworte die Fachfragen des Publikums.\n- Gib deine **Belegliste** bei der Lehrkraft ab.' },
      { typ: 'merke', titel: 'Belegliste – Pflicht zur Abgabe', text: 'Im Slam selbst nennst du keine Quellen – die Bühne gehört der Show. Deshalb gibst du **vor deinem Auftritt** bei der Lehrkraft eine **Belegliste** ab: ein Verzeichnis aller Quellen, auf die sich deine Aussagen stützen.\n- Jede Quelle mit **Autor, Titel, Jahr** und bei Internetquellen mit **Link und Abrufdatum**\n- Zu jeder Quelle in Stichworten: **Welche Aussage im Slam belegt sie?**\n- Auch Bilder, Grafiken und Videos, die du zeigst, gehören hinein\n\nDie Belegliste fließt in die Bewertung der Quellen ein.' },
    ],
    verwandt: ['ted-talk', 'elevator-pitch', 'poster'],
    raster: {
      gewichte: { fach: 50, methode: 50 },
      kriterien: [
        ...FACH_ALLE,
        { bereich: 'methode', titel: 'Verständlichkeit für Laien', gewicht: 2, stufen: [
          'Komplexes Thema durchgehend verständlich erklärt; treffende Vergleiche und Beispiele; Fachbegriffe sauber eingeführt; fachlich korrekt vereinfacht',
          'Gut verständlich, passende Vergleiche; Fachbegriffe erklärt',
          'Überwiegend verständlich, einzelne Stellen zu fachlich oder zu stark vereinfacht',
          'Für Laien nur teilweise verständlich; Fachbegriffe kaum erklärt',
          'Kaum verständlich oder fachlich verfälscht',
          'Nicht verständlich, kein wissenschaftlicher Kern',
        ]},
        { bereich: 'methode', titel: 'Kreativität und Show-Elemente', gewicht: 1, stufen: [
          'Originelle Idee; Humor, Requisiten, Experiment oder Mitmach-Aktion unterstützen den Inhalt gezielt',
          'Kreative Elemente passend eingesetzt',
          'Einzelne Show-Elemente, Bezug zum Inhalt nicht immer klar',
          'Kaum kreative Elemente, wirkt wie ein Referat',
          'Show-Elemente lenken vom Inhalt ab oder fehlen ganz',
          'Keine erkennbare Gestaltung',
        ]},
        { bereich: 'methode', titel: 'Auftreten und Publikumskontakt', gewicht: 1, stufen: [
          'Frei, lebendig und sicher; Publikum wird einbezogen; Fachfragen souverän beantwortet',
          'Sicheres, weitgehend freies Auftreten; Fragen gut beantwortet',
          'Teilweise abgelesen; Publikumskontakt stellenweise; Fragen teilweise beantwortet',
          'Überwiegend abgelesen, wenig Kontakt; Fragen oberflächlich beantwortet',
          'Unsicher und kaum verständlich; Fragen kaum beantwortet',
          'Kein Auftritt',
        ]},
        { bereich: 'methode', titel: 'Aufbau und Zeitrahmen', gewicht: 1, stufen: [
          'Spannender Bogen von Leitfrage bis Pointe; Zeitrahmen (8–10 Min.) genau eingehalten',
          'Klarer Aufbau; Zeitrahmen eingehalten',
          'Aufbau erkennbar, Schluss schwach; Zeit leicht abweichend',
          'Aufbau sprunghaft; Zeit deutlich abweichend',
          'Kein erkennbarer Aufbau; Zeitrahmen weit verfehlt',
          'Abgebrochen',
        ]},
      ],
      pruefen: 'Neue Methode (Dez. 2026). Die Belegliste (Quellenverzeichnis) wird vor dem Auftritt abgegeben und über das Kriterium „Quellen“ bewertet. Die Publikumswertung ist Teil der Show und fließt nicht in die Note ein. „Auftreten und Publikumskontakt“ wird automatisch einzeln bewertet. Fachfragen nach dem Slam eignen sich als Mini-Kolloquium.',
    },
  },

  /* ------------------------------------------------------------ LÖSUNGSWEG PRÄSENTIEREN */
  {
    id: 'loesungsweg', titel: 'Lösungsweg präsentieren', untertitel: 'Aufgaben aus dem HeLP-Plan gemeinsam sichern', icon: '🧑‍🏫', kategorie: 'lernen', angelegt: '2026-12-19',
    kurz: 'Du erklärst deinen Mitschüler:innen eine Aufgabe aus dem HeLP-Plan: worum es geht, wie man vorgeht, wie die Lösung entsteht und woran man erkennt, dass sie stimmt.',
    eignetSich: 'Sicherung von Arbeitsblättern und Aufgaben aus dem HeLP-Plan, Besprechung von Übungs- und Rechenaufgaben, Fallaufgaben und Textanalysen, Vorbereitung auf Klassenarbeiten – in allen Fächern',
    aufwand: 2, niveau: 2, team: { min: 1, max: 2 },
    tags: ['HeLP-Plan', 'Sicherung', 'Konsolidierung', 'Lösung', 'Lösungsweg', 'Arbeitsblatt', 'Lernen durch Lehren', 'Erklären', 'Verifizieren'],
    bloecke: [
      { typ: 'text', text: 'Im HeLP-Plan arbeitest du viele Aufgaben selbstständig. Damit am Ende **alle** die Inhalte sicher beherrschen, stellst du eine Aufgabe der Klasse vor – nicht als Lösung zum Abschreiben, sondern so, dass deine Mitschüler:innen **den Weg zur Lösung verstehen** und ihn bei der nächsten Aufgabe selbst gehen können.\n\nDabei lernst du selbst am meisten: Wer etwas erklären muss, merkt schnell, wo das eigene Verständnis noch Lücken hat. Das nennt man **Lernen durch Lehren**.' },
      { typ: 'bild', src: 'assets/loesungsweg.webp', alt: 'Ein Schüler steht mit Tablet vor einer großen Tafel und zeigt auf einen Lösungsweg aus drei nummerierten Schritten, die mit Pfeilen zu einem grünen Häkchen führen; links daneben ein Arbeitsblatt mit markierter Zeile. Drei Mitschülerinnen und Mitschüler sitzen davor: einer meldet sich, eine schreibt mit, eine hört zu. Darüber Symbole: Fragezeichen, Glühbirne, Lupe und Buch.', unterschrift: 'Aufgabe zeigen, Schritt für Schritt lösen, Ergebnis prüfen – und die Klasse mitnehmen.' },
      { typ: 'tabelle', titel: 'Der Ablauf auf einen Blick', kopf: ['Schritt', 'Leitfrage', 'So kannst du es sagen'], zeilen: [
        ['**1. Aufgabe nahebringen**', 'Worum geht es, was ist verlangt?', '„In dieser Aufgabe geht es um … Wir sollen … (Operator: berechnen, erläutern, beurteilen …).“'],
        ['**2. Vorwissen klären**', 'Was müssen wir schon können?', '„Was wisst ihr noch über …?“ – „Dafür brauchen wir …“'],
        ['**3. Begriffe klarstellen**', 'Welche Fachbegriffe braucht man?', '„Unter … versteht man …“'],
        ['**4. Herangehensweise erklären**', 'Wie geht man die Aufgabe an – und warum so?', '„Ich bin so vorgegangen, weil …“'],
        ['**5. Lösungsweg zeigen**', 'Welche Schritte führen zum Ergebnis?', '„Zuerst …, dann …, daraus folgt …“'],
        ['**6. Ergebnis prüfen**', 'Woran erkennen wir, dass es stimmt?', '„Ich habe mein Ergebnis überprüft, indem …“'],
        ['**7. Hilfen vorstellen**', 'Was hat beim Lösen geholfen?', '„Geholfen hat mir … (Lehrbuch, Video, Tippkarte, KI …).“'],
      ]},
      { typ: 'schritte', titel: 'So gehst du vor', schritte: [
        { titel: 'Aufgabe nahebringen', text: 'Zeige die Aufgabe (Dokumentenkamera, Tafel oder iPad am Beamer) und erkläre in eigenen Worten, **worum es geht** und **was verlangt ist**. Markiere den **Operator** (z. B. berechne, erläutere, beurteile) und die wichtigsten Angaben.', warum: 'Viele Fehler entstehen, weil die Aufgabe falsch verstanden wird. Wenn alle wissen, was gefragt ist, können sie deinem Lösungsweg folgen.' },
        { titel: 'Vorwissen abklären', text: 'Frage die Klasse, was sie zum Thema schon weiß, oder fasse kurz zusammen, welches Wissen aus früheren Stunden gebraucht wird (z. B. eine Formel, ein Modell, ein Gesetz).', warum: 'Neues Wissen baut auf altem auf. Wer weiß, woran die Aufgabe anknüpft, versteht den Lösungsweg schneller – und du merkst, wo du genauer erklären musst.' },
        { titel: 'Begriffe klarstellen', text: 'Erkläre die Fachbegriffe, die für die Aufgabe wichtig sind – kurz, mit einer Definition und, wenn möglich, einem Beispiel. Schreibe sie sichtbar an.', warum: 'Wenn ein Begriff unklar ist, bleibt die ganze Lösung unverständlich. Gemeinsame Definitionen sorgen dafür, dass alle über dasselbe sprechen.' },
        { titel: 'Herangehensweise erklären', text: 'Bevor du rechnest oder schreibst: Erkläre deine **Strategie**. Wie bist du an die Aufgabe herangegangen? Warum hast du diesen Weg gewählt? Gab es andere Möglichkeiten?', warum: 'Die Herangehensweise lässt sich auf andere Aufgaben übertragen – das Ergebnis nicht. Genau das brauchen deine Mitschüler:innen für die nächste Aufgabe und die Klassenarbeit.' },
        { titel: 'Lösungsweg zeigen', text: 'Zeige die Lösung **Schritt für Schritt** und begründe jeden Schritt. Mach Pausen und frag nach: „Ist das klar?“ Zeig ruhig auch, wo du selbst hängen geblieben bist und wie du weitergekommen bist.', warum: 'Wer nur das Ergebnis sieht, kann es abschreiben, aber nicht nachmachen. Die Zwischenschritte machen den Gedankengang sichtbar – auch die Stolperstellen.' },
        { titel: 'Ergebnis verifizieren', text: 'Zeige, wie man prüft, ob das Ergebnis stimmt: **Probe** rechnen, auf **Plausibilität** prüfen (Kann das sein?), mit dem **Lösungsblatt oder einer Quelle** vergleichen, **typische Fehler** benennen.', warum: 'Ein Ergebnis ist erst sicher, wenn es überprüft ist. Wer Prüfmethoden kennt, findet eigene Fehler – in der Klassenarbeit gibt es kein Lösungsblatt.' },
        { titel: 'Genutzte Hilfen vorstellen', text: 'Sag offen, was dir geholfen hat: Lehrbuch, Erklärvideo, Tippkarte, Mitschüler:in oder KI. Bei KI: Wofür hast du sie genutzt, und wie hast du die Antwort geprüft (siehe Karte *KI-Ergebnisse verifizieren*)?', warum: 'Gute Hilfen helfen auch anderen weiter. Wer offenlegt, was er genutzt hat, arbeitet ehrlich – und zeigt, dass er die Lösung trotzdem selbst verstanden hat.' },
        { titel: 'Verständnis sichern', text: 'Beantworte Fragen der Klasse. Stelle zum Schluss **eine Kontrollfrage** oder eine kleine Variante der Aufgabe, die alle kurz selbst lösen. Alle übernehmen die Lösung in ihre Unterlagen.', warum: 'Erst wenn deine Mitschüler:innen eine ähnliche Aufgabe selbst lösen können, ist die Aufgabe wirklich gesichert.' },
      ]},
      { typ: 'tipp', titel: 'Tipps', text: '- **Erkläre für die Klasse, nicht für die Lehrkraft:** Stell dir vor, jemand hat bei der Aufgabe gefehlt.\n- **Sichtbar machen:** Schreib mit, zeig auf, markiere – Zuhören allein reicht nicht.\n- **Langsam bei den schweren Stellen**, zügig bei dem, was alle können.\n- **Fehler sind erlaubt:** Ein Fehler, den du findest und erklärst, hilft der Klasse mehr als eine glatte Lösung.' },
      { typ: 'achtung', titel: 'Typische Fehler', text: '- Nur das Ergebnis vorlesen, ohne Lösungsweg.\n- Fachbegriffe benutzen, ohne sie zu erklären.\n- Eine Lösung vortragen, die du selbst nicht verstanden hast (z. B. von KI oder abgeschrieben).\n- Das Ergebnis nicht überprüfen.\n- Zu schnell, ohne Rückfragen an die Klasse.' },
      { typ: 'auftrag', text: '- Wähle (oder erhalte) eine Aufgabe aus dem HeLP-Plan und löse sie vollständig.\n- Bereite deine Erklärung nach den sieben Schritten vor (Stichwortzettel genügt).\n- Stelle die Aufgabe der Klasse vor und zeige, wie du dein Ergebnis überprüft hast.\n- Nenne die Hilfen, die du genutzt hast.\n- Sichere das Verständnis mit einer Kontrollfrage oder einer kleinen Variante der Aufgabe.' },
    ],
    verwandt: ['screencast', 'erklaervideo', 'praesentation', 'elevator-pitch', 'ki-verifizieren'],
    raster: {
      gewichte: { fach: 50, methode: 50 },
      kriterien: [
        ...FACH_ALLE,
        { bereich: 'methode', titel: 'Aufgabe, Vorwissen und Begriffe erschließen', gewicht: 1, stufen: [
          'Aufgabe und Operator verständlich erklärt; nötiges Vorwissen gezielt aktiviert; zentrale Begriffe treffend definiert',
          'Aufgabe klar erklärt; Vorwissen und Begriffe überwiegend geklärt',
          'Aufgabe erklärt; Vorwissen oder Begriffe nur teilweise geklärt',
          'Aufgabe nur vorgelesen; Vorwissen und Begriffe kaum geklärt',
          'Aufgabe unklar dargestellt; keine Begriffsklärung',
          'Aufgabe nicht erschlossen',
        ]},
        { bereich: 'methode', titel: 'Herangehensweise und Lösungsweg', gewicht: 2, stufen: [
          'Strategie begründet und übertragbar erklärt; Lösungsweg lückenlos, Schritt für Schritt nachvollziehbar',
          'Strategie erklärt; Lösungsweg gut nachvollziehbar',
          'Strategie angedeutet; Lösungsweg mit kleinen Lücken',
          'Kaum Strategie; Lösungsweg sprunghaft oder schwer nachvollziehbar',
          'Nur Ergebnis ohne erkennbaren Weg',
          'Kein Lösungsweg dargestellt',
        ]},
        { bereich: 'methode', titel: 'Ergebnisse verifizieren und Hilfen offenlegen', gewicht: 1, stufen: [
          'Ergebnis mit passender Methode überprüft (Probe, Plausibilität, Quelle); typische Fehler benannt; genutzte Hilfen offen und reflektiert vorgestellt',
          'Ergebnis überprüft; Hilfen genannt',
          'Überprüfung oberflächlich; Hilfen teilweise genannt',
          'Kaum Überprüfung; Hilfen nicht genannt',
          'Keine Überprüfung',
          'Ergebnis falsch und ungeprüft übernommen',
        ]},
        { bereich: 'methode', titel: 'Verständlichkeit für die Mitschüler:innen', gewicht: 1, stufen: [
          'Klasse durchgehend einbezogen; anschaulich visualisiert; Rückfragen sicher beantwortet; Verständnis mit Kontrollfrage gesichert',
          'Gut verständlich; Klasse einbezogen; Fragen beantwortet',
          'Überwiegend verständlich; wenig Rückbezug zur Klasse',
          'Schwer zu folgen; kaum Visualisierung; Fragen nur teilweise beantwortet',
          'Für die Klasse kaum verständlich',
          'Nicht verständlich',
        ]},
      ],
      pruefen: 'Neue Methode (Dez. 2026) zur Sicherung von HeLP-Plan-Aufgaben. Wird die Präsentation bewertet, bietet sich für Rückfragen das Mini-Kolloquium an. Bei Partnerarbeit „Verständlichkeit für die Mitschüler:innen“ ggf. auf Einzelbewertung stellen.',
    },
  },

  /* ------------------------------------------------------------ ERKLÄRVIDEO */
  {
    id: 'erklaervideo', titel: 'Erklärvideo', untertitel: 'Simple Show & Legetechnik', icon: '🎬', kategorie: 'produkt',
    kurz: 'Ein Fachthema mit gezeichneten Figuren und Symbolen in einem kurzen Video erklären.',
    eignetSich: 'Erklärvideos zu Fachthemen, Präsentationen zu Projekten, Schulungen und Einführungen in neue Themengebiete – überall, wo Komplexes einfach werden soll',
    aufwand: 3, niveau: 2, team: { min: 1, max: 4 },
    tags: ['Ansteckmikrofon', 'Greenscreen', 'Video', 'Legetechnik', 'Simpleshow', 'Storyboard', 'Feynman', 'Skript'],
    bloecke: [
      { typ: 'text', text: 'Bei der **Simple Show** (auch Legetechnik) legst du gezeichnete Figuren, Symbole und Begriffe vor der Kamera aus und erklärst dazu. So werden auch komplexe Themen anschaulich.' },
      { typ: 'tabelle', titel: 'Wie viel Zeit brauche ich?', kopf: ['Arbeitsschritt', 'Zeit'], zeilen: [
        ['Themenrecherche und Skript', '2–4 Stunden'],
        ['Storyboard und Szenen zeichnen', '3–5 Stunden'],
        ['Aufnahme und Bearbeitung', '2–4 Stunden'],
        ['**Insgesamt**', '**etwa 7–13 Stunden**'],
      ]},
      { typ: 'text', titel: 'Warum diese Methode?', text: '- Beim Schreiben des Skripts entdeckst du deine **eigenen Wissenslücken** und schließt sie (Feynman-Methode).\n- Beim Zeichnen prägen sich die Inhalte über einen zweiten Sinneskanal ein (**Dual Coding**).\n- Bei den Dreharbeiten wiederholst du den Stoff mehrmals – ganz nebenbei.' },
      { typ: 'merke', titel: 'Die Feynman-Methode', text: 'Der Physiker und Nobelpreisträger **Richard Feynman** bildete mit Kollegen eine Lerngruppe mit einer Regel: Jeder musste sein Thema erklären – **ohne Fachbegriffe und Fremdwörter**. Versuch es selbst: Erkläre dein Thema so, dass es sogar ein Kindergartenkind versteht. Du merkst schnell, wo du es selbst noch nicht verstanden hast.' },
      { typ: 'schritte', titel: 'Vorgehensweise', schritte: [
        { titel: 'Recherche und Skript', text: 'Recherchiere gründlich und schreibe ein klares, knappes Skript – nach der Feynman-Methode.' },
        { titel: 'Storyboard erstellen', text: 'Skizziere die einzelnen Szenen: Welche Bilder und Texte brauchst du wann? Nutze die Vorlage unten.' },
        { titel: 'Szenen zeichnen', text: 'Gestalte Figuren, Symbole, Pfeile, Sprechblasen, Rechnungen … sei kreativ. Notiere im Storyboard, wann du was legst und was du dazu sagst.' },
        { titel: 'Video aufnehmen', text: 'Filme mit Kamera oder Smartphone von oben. Versuche einen **One-Take** – das spart den Schnitt, und durch die Wiederholungen sitzt der Inhalt noch besser.' },
        { titel: 'Bearbeiten und präsentieren', text: 'Ohne One-Take: schneiden, Texte, Musik und Effekte ergänzen. Dann zeigst du das Video deiner Klasse – und lässt es das Thema für dich erklären.' },
      ]},
      { typ: 'tabelle', titel: 'Storyboard-Vorlage', kopf: ['Szene', 'Inhalt', 'Was ist zu sehen?', 'Audio (Text)', 'Material'], zeilen: [
        ['1', '', '', '', ''], ['2', '', '', '', ''], ['3', '', '', '', ''], ['4', '', '', '', ''],
      ]},
      { typ: 'tabelle', titel: 'Feedback: And the Oscar goes to …', kopf: ['Kriterium (je 1–5 Punkte)', 'Gruppe 1', 'Gruppe 2', 'Gruppe 3', 'Eigenes Video'], zeilen: [
        ['**Aufbau:** Thema genannt? Logischer Verlauf? Angemessene Länge (höchstens 6, am besten 3 Minuten)?', '', '', '', ''],
        ['**Bild und Ton:** Klar erkennbar, ruhig und scharf? Laut und verständlich gesprochen, gut betont?', '', '', '', ''],
        ['**Erklärung:** Verständlich? Fachbegriffe erklärt? Auch ohne Vorwissen verständlich?', '', '', '', ''],
        ['**Präsentationstechnik:** Passende Form, kreative Elemente, unterstützt das Thema?', '', '', '', ''],
        ['**Summe**', '', '', '', ''],
      ]},
      { typ: 'tipp', titel: 'Digitale Alternative', text: 'Auf **simpleshow.com** kannst du nach Anmeldung kostenlos digitale Erklärvideos erstellen. Aber Vorsicht: Die kostenlose Variante ist stark eingeschränkt und lässt dir deutlich weniger kreative Freiheit als Stift und Papier.' },
      ausleihe(AUSLEIHE_MIKRO, AUSLEIHE_GREENSCREEN),
      { typ: 'links', titel: 'Videos', links: [
        { titel: 'Die Feynman-Methode', url: 'https://www.youtube.com/watch?v=ge6u-u-22OM' },
        { titel: 'Erklärvideo in Legetechnik', url: 'https://www.youtube.com/watch?v=pYkrFIxQBIA' },
      ]},
    ],
    verwandt: ['screencast', 'kanban', 'podcast'],
    raster: {
      gewichte: { fach: 75, methode: 25 },
      kriterien: [
        ...FACH_ALLE,
        { bereich: 'methode', titel: 'Aufbau des Videos', gewicht: 1, stufen: [
          'Sehr gut strukturiert, logischer Aufbau',
          'Gut strukturiert, überwiegend logischer Aufbau',
          'Ausreichend strukturiert, teils logischer Aufbau',
          'Teilweise strukturiert, oft unlogischer Aufbau',
          'Schlecht strukturiert, weitgehend unlogischer Aufbau',
          'Kaum Struktur erkennbar, völlig unlogischer Aufbau',
        ]},
        { bereich: 'methode', titel: 'Bild- und Audioqualität', gewicht: 1, stufen: [
          'Hervorragende Bild- und Audioqualität',
          'Gute Bild- und Audioqualität',
          'Ausreichende Bild- und Audioqualität',
          'Teils gute, teils schlechte Bild- und Audioqualität',
          'Meist schlechte Bild- und Audioqualität',
          'Sehr schlechte Bild- und Audioqualität',
        ]},
        { bereich: 'methode', titel: 'Präsentationstechnik und Kreativität', gewicht: 1, stufen: [
          'Sehr kreativ und fesselnd, exzellente Präsentationstechnik',
          'Kreativ und ansprechend, gute Präsentationstechnik',
          'Teilweise kreativ und ansprechend, ausreichende Präsentationstechnik',
          'Wenig kreativ, teils langweilig, einfache Präsentationstechnik',
          'Kaum kreativ, überwiegend langweilig, schlechte Präsentationstechnik',
          'Völlig unkreativ, keine erkennbare Präsentationstechnik',
        ]},
        { bereich: 'methode', titel: 'Länge und Zeitnutzung', gewicht: 1, stufen: [
          'Perfekte Zeitnutzung, optimale Länge',
          'Gute Zeitnutzung, angemessene Länge',
          'Zeitlich ausreichend, teils zu lang oder zu kurz',
          'Zeitlich ungenau, oft zu lang oder zu kurz',
          'Meist deutlich zu lang oder zu kurz',
          'Extrem zu lang oder zu kurz',
        ]},
      ],
      pruefen: 'Aus Methodenbox 1.1. Fachkriterien „Inhaltliche Durchdringung“ und „Erklärqualität“ durch den Standardblock ersetzt.',
    },
  },

  /* ------------------------------------------------------------ INTERNETRECHERCHE */
  {
    id: 'internetrecherche', titel: 'Internetrecherche', untertitel: 'Gezielt suchen, kritisch prüfen', icon: '🔎', kategorie: 'lernen',
    kurz: 'Informationen gezielt finden, Quellen auf Seriosität prüfen und richtig angeben.',
    eignetSich: 'Präsentationen, Facharbeiten, Referate und jede Aufgabe, für die du dir selbstständig Informationen beschaffst',
    aufwand: 2, niveau: 1, team: { min: 1, max: 1 },
    tags: ['Recherche', 'Suchmaschine', 'Quellen', 'Zitieren', 'Google', 'Wikipedia', 'Seriosität'],
    bloecke: [
      { typ: 'text', text: 'Mit einer Internetrecherche beschaffst du dir in allen Fächern selbstständig Informationen. Aber Vorsicht: Im Netz steht auch viel Falsches, Veraltetes und Werbung. Mit ein paar Regeln findest du schnell, was du brauchst – und weißt, ob du dich darauf verlassen kannst.' },
      { typ: 'schritte', titel: 'In fünf Schritten zur guten Quelle', schritte: [
        { titel: 'Suchfrage klären', text: 'Was genau willst du wissen? Formuliere deine Frage und leite daraus 2–4 **Schlagwörter** ab. Suche mit Schlagwörtern, nicht mit ganzen Sätzen.', warum: 'Suchmaschinen vergleichen Wörter, sie verstehen keine Sätze. Füllwörter wie „wie“, „ist“ oder „der“ verwässern die Treffer. Wenige treffende Schlagwörter bringen dich schneller zu passenden Seiten – und eine klare Frage verhindert, dass du dich im Netz verlierst.' },
        { titel: 'Gezielt suchen', text: 'Nutze eine Suchmaschine und die Suchtricks aus der Tabelle unten. **Wikipedia** und die Seiten großer Zeitungen sind ein guter Einstieg – bei Wikipedia lohnt der Blick in die Quellenangaben am Ende des Artikels.', warum: 'Suchtricks filtern unpassende Treffer heraus, bevor du sie lesen musst. Wikipedia gibt einen schnellen Überblick, aber jeder kann dort mitschreiben – die Quellen am Ende des Artikels führen dich zu den Originalen, auf die du dich stützen kannst.' },
        { titel: 'Seriosität prüfen', text: 'Überfliege die Seite und prüfe sie mit der Checkliste unten. Passt sie zu deinem Arbeitsauftrag – oder ist sie zu oberflächlich oder zu ausführlich?', warum: 'Jeder kann alles ins Netz stellen. Wer kein Impressum hat, muss für seine Inhalte nicht geradestehen. Werbung, Fehler und fehlende Daten sind Warnzeichen, dass es der Seite nicht um richtige Informationen geht.' },
        { titel: 'Gegenprüfen', text: 'Verlass dich nie auf eine einzige Quelle. Wichtige Aussagen bestätigst du mit **mindestens zwei unabhängigen Quellen**.', warum: 'Auch seriöse Seiten irren sich oder sind veraltet. Wenn zwei unabhängige Quellen dasselbe sagen, ist eine Aussage viel wahrscheinlicher richtig – und du kannst sie begründet vertreten.' },
        { titel: 'Quellen sichern und angeben', text: 'Speichere Link und **Abrufdatum** und notiere ein paar Stichworte dazu – per Lesezeichen, PDF oder Screenshot. Am Ende gibst du jede Quelle an: Du hast das „geistige Eigentum“ nicht selbst erdacht. **Show some respect!**', warum: 'Webseiten ändern sich oder verschwinden. Mit Link und Abrufdatum belegst du, was zu diesem Zeitpunkt dort stand, und findest es später wieder. Die Quellenangabe schützt dich vor dem Vorwurf des Abschreibens und lässt andere deine Aussagen nachprüfen.' },
      ]},
      { typ: 'achtung', titel: 'Checkliste: Finger weg, wenn …', text: '- alles blinkt wie im Online-Casino oder Werbung überwiegt,\n- es viele Rechtschreib- und Zeichensetzungsfehler gibt,\n- Impressum oder Datenschutzangaben fehlen,\n- nicht erkennbar ist, wer hinter der Seite steckt,\n- kein Datum zu finden ist oder die Informationen veraltet sind.' },
      { typ: 'tabelle', titel: 'Suchtricks', kopf: ['Funktion', 'Beispiel', 'Wirkung'], zeilen: [
        ['Genaue Wortfolge in Anführungszeichen', '"Linktipps Biologie"', 'Nur Seiten, die genau diese Wörter in dieser Reihenfolge enthalten'],
        ['Begriff ausschließen mit Minus', 'Viren -Computer', 'Seiten über Computerviren fallen weg – es bleiben Viren im medizinischen Sinn'],
        ['Entweder-oder mit OR', 'Linktipps Biologie OR Mathe', 'Seiten mit Linktipps zu Biologie oder zu Mathe'],
        ['Nur auf einer Website suchen', 'site:klicksafe.de Viren', 'Nur Treffer innerhalb von klicksafe.de'],
        ['Nach Dateiformat suchen', 'BBS Kaiserslautern filetype:pdf', 'Nur PDF-Dokumente; auch filetype:pptx oder filetype:docx'],
      ]},
      { typ: 'merke', titel: 'So gibst du eine Internetquelle an', text: 'Autor:in (oder Organisation): **Titel der Seite**. Name der Website, Erscheinungsdatum (falls vorhanden). URL (abgerufen am TT.MM.JJJJ).\n\n*Beispiel:* klicksafe: **Computerviren – was ist das?** klicksafe.de. https://www.klicksafe.de/… (abgerufen am 01.12.2026)' },
      { typ: 'tipp', titel: 'Und was ist mit KI?', text: 'Chatbots liefern schnell Antworten – aber nicht immer richtige. Wie du KI-Antworten prüfst, steht auf der Karte **KI-Ergebnisse verifizieren**.' },
    ],
    verwandt: ['ki-verifizieren', 'praesentation', 'wandzeitung'],
    pruefen: 'Aus Methodenbox 1.1 überarbeitet: Suchmaschinentest entfernt, Fehler im OR-Beispiel („Physik“) korrigiert, Quellenangabe-Muster und KI-Verweis ergänzt.',
    raster: null,
  },

  /* ------------------------------------------------------------ KI VERIFIZIEREN */
  {
    id: 'ki-verifizieren', titel: 'KI-Ergebnisse verifizieren', untertitel: 'Vom Prompt zum geprüften Ergebnis', icon: '🤖', kategorie: 'lernen',
    kurz: 'Mit KI arbeiten, ohne ihr blind zu vertrauen: gut fragen, nachschärfen und jede Aussage prüfen.',
    eignetSich: 'Recherchen, Zusammenfassungen, Ideensammlungen und Entwürfe mit KI-Chatbots – überall dort, wo KI-Antworten in deine Arbeit einfließen',
    aufwand: 3, niveau: 2, team: { min: 1, max: 2 },
    tags: ['KI', 'Künstliche Intelligenz', 'Chatbot', 'Copilot', 'ChatGPT', 'Prompt', 'Faktencheck', 'Quellen'],
    bloecke: [
      { typ: 'zitat', text: 'Eine KI klingt immer überzeugt – auch dann, wenn sie sich irrt.', quelle: 'Merksatz' },
      { typ: 'text', text: 'KI-Chatbots formulieren flüssig und schnell. Sie **berechnen wahrscheinliche Antworten** – sie wissen nicht, ob etwas stimmt. Deshalb erfinden sie manchmal Fakten, Zahlen oder sogar Quellen, die es gar nicht gibt („Halluzinationen“). Mit dieser Methode nutzt du KI als Werkzeug und behältst selbst die Verantwortung für dein Ergebnis.' },
      { typ: 'schritte', titel: 'Der Ablauf', schritte: [
        { titel: 'Ziel klären – bevor du die KI fragst', text: 'Was willst du wissen oder erstellen? Was weißt du schon? Notiere 2–3 Punkte, die die Antwort unbedingt enthalten muss. So erkennst du später, ob die KI dein Ziel trifft.', warum: 'Ohne klares Ziel übernimmst du einfach, was die KI liefert. Wenn du vorher weißt, was rein muss, merkst du sofort, wenn etwas fehlt oder die Antwort am Thema vorbeigeht.' },
        { titel: 'Einen guten Prompt schreiben', text: 'Ein guter Prompt hat fünf Bausteine:\n- **Rolle:** Wer soll die KI für dich sein? „Du bist mein Rechercheassistent für Erziehungswissenschaften.“\n- **Kontext:** Wer bist du, woran arbeitest du? „Ich bin in der 12. Klasse des Beruflichen Gymnasiums Gesundheit und Soziales. Wir behandeln gerade die Sprachentwicklung im Kleinkindalter. Die Phasen der Sprachentwicklung kenne ich schon.“\n- **Auftrag:** Was genau willst du herausfinden? „Was sagt die Forschung dazu, wie sich Bildschirmzeit auf die Sprachentwicklung von Kindern unter drei Jahren auswirkt?“\n- **Format:** Wie soll die Antwort aussehen? „In höchstens 8 Stichpunkten. Trenne gesicherte Ergebnisse von offenen Fragen.“\n- **Grenzen:** „Nenne zu jedem Ergebnis die Studie oder Fachquelle mit Autor und Jahr, damit ich sie nachprüfen kann. Wenn du etwas nicht sicher weißt, sag es.“\n\nZusammen ergibt das deinen Prompt. Weitere Recherchefragen nach diesem Muster: „Wie wirkt sich Schichtarbeit auf die Gesundheit von Pflegekräften aus?“ (Gesundheit) oder „Hilft Belohnung beim Lernen – oder schadet sie der Motivation?“ (Psychologie).\n\nLass **persönliche Daten** weg: keine Namen, keine Noten, nichts über Mitschüler:innen, Kinder aus deinem Praktikum oder Patient:innen.', warum: 'Die KI kennt weder dich noch deine Aufgabe. Je genauer du sagst, was du schon weißt und was du herausfinden willst, desto besser passt die Antwort zu deinem Unterricht. Gerade bei Forschungsfragen erfindet KI gern Studien – die Bitte um Autor, Jahr und ehrliche Unsicherheit hilft dir, solche Fehler schneller zu finden.' },
        { titel: 'Iterieren – nachschärfen statt neu anfangen', text: 'Die erste Antwort ist ein Entwurf. Frag gezielt nach:\n- „Erkläre Punkt 3 genauer.“\n- „Gib ein Beispiel aus dem Kita-Alltag.“\n- „Was spricht dagegen?“\n- „Welche deiner Aussagen sind unsicher?“\n\nNotiere dir, welche Prompts dich weitergebracht haben.', warum: 'Die KI erinnert sich im Gespräch an das Vorherige. Gezielte Nachfragen bauen darauf auf und verbessern die Antwort Schritt für Schritt – ein neuer Anlauf beginnt wieder bei null.' },
        { titel: 'Kernaussagen herausziehen', text: 'Schreib die wichtigsten **Behauptungen** aus der Antwort einzeln heraus – besonders Zahlen, Daten, Namen, Definitionen und Quellen. Genau diese prüfst du im nächsten Schritt.', warum: 'Ein flüssiger Text wirkt als Ganzes überzeugend, auch wenn einzelne Aussagen falsch sind. Erst wenn du die Behauptungen einzeln vor dir hast, kannst du sie gezielt prüfen.' },
        { titel: 'Verifizieren – jede Kernaussage prüfen', text: '- **Unabhängige Quellen:** Bestätige jede Aussage mit mindestens **zwei seriösen Quellen außerhalb der KI** (Fachbuch, Unterrichtsmaterial, seriöse Websites – siehe Karte Internetrecherche).\n- **Quellen der KI öffnen:** Gibt es den Artikel, das Buch, den Link wirklich? Steht dort, was die KI behauptet?\n- **Nachrechnen:** Zahlen und Rechenwege selbst prüfen.\n- **Aktualität:** Ist die Information noch aktuell (Gesetze, Preise, Statistiken)?\n- **Gegenprobe:** Frag die KI, was an ihrer Antwort falsch sein könnte. Eine zweite KI, die dasselbe sagt, ist aber **kein Beleg**.', warum: 'KI erfindet manchmal Fakten und sogar Quellen, die es nicht gibt. Nur Belege außerhalb der KI zeigen, ob etwas stimmt. Zwei KIs, die dasselbe sagen, können denselben Fehler gelernt haben.' },
        { titel: 'Dokumentieren und kennzeichnen', text: 'Halte im **Prüfprotokoll** fest, was stimmt und was nicht. Korrigiere Falsches, streiche Unbelegtes. Kennzeichne in deiner Arbeit, wo und wie du KI genutzt hast – so, wie es deine Lehrkraft vorgibt.', warum: 'Du trägst die Verantwortung für deine Arbeit, nicht die KI. Das Protokoll zeigt, dass du geprüft hast, und die Kennzeichnung ist ehrlich gegenüber deiner Lehrkraft – genau wie eine Quellenangabe.' },
      ]},
      { typ: 'tabelle', titel: 'Prüfprotokoll (Vorlage)', kopf: ['Aussage der KI', 'Quelle 1', 'Quelle 2', 'Ergebnis'], zeilen: [
        ['', '', '', '✅ bestätigt · ⚠️ teilweise · ❌ falsch'],
        ['', '', '', ''],
        ['', '', '', ''],
      ]},
      { typ: 'achtung', titel: 'Datenschutz und Regeln', text: '- Nutze nur die KI-Werkzeuge, die eure Schule freigegeben hat, und melde dich mit dem Schulkonto an.\n- Gib **keine persönlichen Daten** ein – weder deine noch die anderer Menschen.\n- Kläre mit deiner Lehrkraft, ob und wie du KI für eine Aufgabe nutzen darfst.' },
      { typ: 'merke', titel: 'Kurz gesagt', text: '**Fragen – nachschärfen – herausziehen – prüfen – kennzeichnen.** Die KI liefert den Entwurf, die Verantwortung für das Ergebnis trägst du.' },
    ],
    verwandt: ['internetrecherche', 'cornell', 'praesentation'],
    raster: {
      gewichte: { fach: 50, methode: 50 },
      kriterien: [
        ...FACH_ALLE,
        { bereich: 'methode', titel: 'Prompt und Iteration', gewicht: 1, stufen: [
          'Prompts enthalten Rolle, Kontext, Auftrag, Format und Grenzen; gezielte, gut dokumentierte Nachfragen',
          'Prompts überwiegend vollständig, sinnvolle Nachfragen',
          'Prompts teilweise präzise, einzelne Nachfragen',
          'Prompts ungenau, kaum Nachfragen',
          'Unklare Prompts, keine Iteration',
          'Kein nachvollziehbarer Prompt',
        ]},
        { bereich: 'methode', titel: 'Verifikation der Aussagen', gewicht: 2, stufen: [
          'Alle Kernaussagen mit mindestens zwei unabhängigen, seriösen Quellen geprüft; Fehler der KI erkannt und korrigiert',
          'Fast alle Kernaussagen geprüft, Quellen überwiegend seriös',
          'Wichtigste Aussagen geprüft, teils nur mit einer Quelle',
          'Nur einzelne Aussagen geprüft, Quellen teils fragwürdig',
          'Kaum geprüft, KI-Aussagen weitgehend ungeprüft übernommen',
          'Keine Prüfung, KI-Antwort ungeprüft übernommen',
        ]},
        { bereich: 'methode', titel: 'Dokumentation und Kennzeichnung', gewicht: 1, stufen: [
          'Vollständiges Prüfprotokoll, KI-Nutzung transparent gekennzeichnet, Quellen korrekt angegeben',
          'Prüfprotokoll und Kennzeichnung weitgehend vollständig',
          'Prüfprotokoll lückenhaft, Kennzeichnung vorhanden',
          'Dokumentation unvollständig, Kennzeichnung ungenau',
          'Kaum Dokumentation, KI-Nutzung kaum gekennzeichnet',
          'Keine Dokumentation, KI-Nutzung nicht gekennzeichnet',
        ]},
      ],
      pruefen: 'Neue Methodenkarte – Inhalt und Raster bitte fachlich prüfen.',
    },
  },
];

/* Beispiel-Reflexionen (später: SharePoint-Liste „Reflexionen“) */
window.BEISPIEL_REFLEXIONEN = [
  { methode: 'podcast', sterne: 5, gut: 'Das Skript vorher zu schreiben hat total geholfen, wir mussten kaum neu aufnehmen.', tipp: 'Nehmt im leeren Klassenraum auf, nicht im Flur.', klasse: 'BG 11a', name: 'Lena M.', datum: '2026-11-12' },
  { methode: 'podcast', sterne: 4, gut: 'GarageBand war einfacher als gedacht.', tipp: 'Jingle früh aussuchen, das dauert sonst ewig.', klasse: 'BG 11a', name: 'Tim K.', datum: '2026-11-13' },
  { methode: 'podcast', sterne: 3, gut: 'Arbeitsteilung hat gut geklappt.', tipp: 'Mehr Zeit für den Schnitt einplanen.', klasse: 'BG 11b', name: 'Aylin S.', datum: '2026-11-20' },
  { methode: 'kanban', sterne: 5, gut: 'Endlich wusste jeder, wer was macht.', tipp: 'Aufgaben wirklich klein schreiben.', klasse: 'BG 11a', name: 'Jonas P.', datum: '2026-10-02' },
  { methode: 'kanban', sterne: 4, gut: 'Das Board in Teams war schnell eingerichtet.', tipp: 'Doing-Limit von 2 pro Person hat bei uns gut funktioniert.', klasse: 'BG 12c', name: 'Mara L.', datum: '2026-10-08' },
  { methode: 'mindmap', sterne: 4, gut: 'Hat mir für die Klausur einen guten Überblick gegeben.', tipp: 'Erst auf Schmierpapier sortieren, dann schön machen.', klasse: 'BG 11b', name: 'Elias W.', datum: '2026-09-15' },
  { methode: 'screencast', sterne: 5, gut: 'Ton nachträglich aufnehmen war der beste Tipp.', tipp: 'Kopfhörer-Mikro benutzen.', klasse: 'BG 12c', name: 'Sophie R.', datum: '2026-11-03' },
  { methode: 'poster', sterne: 4, gut: 'Der Kongress-Tag war richtig cool.', tipp: 'Testdruck in A3 machen, man sieht dann sofort, was zu klein ist.', klasse: 'BG 12c', name: 'Noah B.', datum: '2026-06-20' },
  { methode: 'cornell', sterne: 3, gut: 'Die Zusammenfassung zwingt einen, nochmal nachzudenken.', tipp: 'Am Anfang ist es ungewohnt, durchhalten!', klasse: 'BG 11a', name: 'Hannah F.', datum: '2026-09-28' },
];
