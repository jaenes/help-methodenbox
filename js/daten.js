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
  { nr: 1, name: 'Sehr gut',     farbe: '#CDE5C6', text: '#24502A' },
  { nr: 2, name: 'Gut',          farbe: '#E1E8BE', text: '#45501F' },
  { nr: 3, name: 'Befriedigend', farbe: '#F7E7A8', text: '#5B4A0C' },
  { nr: 4, name: 'Ausreichend',  farbe: '#F5CC9B', text: '#6A3D0B' },
  { nr: 5, name: 'Mangelhaft',   farbe: '#EDA898', text: '#6B2216' },
  { nr: 6, name: 'Ungenügend',   farbe: '#E8899A', text: '#661425' },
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
    id: 'f-richtigkeit', titel: 'Inhaltliche Richtigkeit und Tiefe',
    stufen: [
      'Inhaltlich vollständig und sehr tiefgehend, keine Fehler',
      'Inhaltlich weitgehend vollständig und tiefgehend, wenige Fehler',
      'Inhaltlich angemessen und ausreichend tiefgehend, einige Fehler',
      'Inhaltlich teilweise unvollständig und oberflächlich, viele Fehler',
      'Inhaltlich unvollständig und sehr oberflächlich, sehr viele Fehler',
      'Kaum fachlich verwertbare Inhalte, Fehler überwiegen',
    ],
    pruefen: '„Ungenügend“ war im Pages-Raster wortgleich mit „Mangelhaft“ – neu formuliert.',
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
];

const FACH_ALLE = [
  { ref: 'f-richtigkeit', gewicht: 1 },
  { ref: 'f-anwendung', gewicht: 1 },
  { ref: 'f-zusammenhaenge', gewicht: 1 },
];

window.METHODEN = [
  /* ------------------------------------------------------------ PODCAST */
  {
    id: 'podcast', titel: 'Podcast', untertitel: 'Radio 2.0?', icon: '🎙️', kategorie: 'produkt',
    kurz: 'Ein Thema als Audio-Beitrag aufbereiten – mit Skript, Sprechertraining und Schnitt.',
    eignetSich: 'News, Gesprächssituationen in Fremdsprachen, Grammatik, Diskussions-Situationen, Erklärungen (z. B. Bio/Ethik: Organspende), arbeitsteilige Gruppenarbeit',
    aufwand: 4, niveau: 2, team: { min: 2, max: 4 },
    tags: ['Audio', 'Sprechen', 'Rhetorik', 'GarageBand', 'Audacity', 'Gruppenarbeit'],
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
    tags: ['Video', 'Erklärvideo', 'Bildschirmaufnahme', 'GoodNotes', 'iMovie'],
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
      { typ: 'links', titel: 'Video', links: [
        { titel: 'Video nachträglich mit iMovie vertonen', url: 'https://www.youtube.com/watch?v=l9Ua6VqzGW0' },
      ]},
    ],
    verwandt: ['podcast', 'kanban'],
    raster: {
      gewichte: { fach: 35, methode: 65 },
      kriterien: [
        ...FACH_ALLE,
        { bereich: 'methode', titel: 'Aufbau des Screencasts', gewicht: 15, stufen: [
          'Logisch und schlüssig aufgebaut mit Einleitung, Hauptteil und Schluss; flüssige Übergänge',
          'Weitgehend logisch aufgebaut; Einleitung, Hauptteil und Schluss vorhanden; Übergänge könnten flüssiger sein',
          'Aufbau im Großen und Ganzen nachvollziehbar, aber verbesserungsfähig; keine Übergänge',
          'Aufbau kaum logisch nachvollziehbar; ein Teil fehlt',
          'Aufbau nicht logisch; mehrere Teile fehlen',
          'Kein Aufbau erkennbar',
        ], pruefen: 'Original hatte 5 Stufen (4–0 Punkte). Stufe „Ungenügend“ ergänzt.' },
        { bereich: 'methode', titel: 'Gestaltung', gewicht: 10, stufen: [
          'Optisch sehr ansprechend, übersichtlich und strukturiert; man findet sich sehr gut zurecht',
          'Optisch ansprechend, übersichtlich und strukturiert; man findet sich gut zurecht',
          'Zufriedenstellend gestaltet, Struktur erkennbar; es hätte mehr Mühe investiert werden können',
          'Unübersichtlich; Struktur nur schwer erkennbar, Zuschauer brauchen Zeit, um zu folgen',
          'Keine gestalterischen Elemente, sehr unübersichtlich; man kann kaum folgen',
          'Inhalte nicht lesbar',
        ], pruefen: 'Original hatte 5 Stufen. Stufe „Ungenügend“ ergänzt.' },
        { bereich: 'methode', titel: 'Ton', gewicht: 20, stufen: [
          'Sprechtempo angemessen, Intonation und Audioqualität sehr gut, keine Störgeräusche',
          'Sprechtempo noch angemessen, Intonation und Audioqualität gut, kaum Störgeräusche',
          'Sprechtempo stellenweise zu schnell oder zu langsam, Audioqualität zufriedenstellend, einzelne Störgeräusche',
          'Sprechtempo zu schnell oder zu langsam, Intonation kaum vorhanden, Audioqualität gerade noch ausreichend, ablenkende Störgeräusche',
          'Sprechtempo viel zu schnell oder zu langsam, Ton viel zu leise oder zu laut',
          'Sehr viele Störgeräusche, Ton kaum verständlich',
        ], pruefen: 'Im Original stand in Spalte „2 Punkte“ versehentlich der Text von „Qualität der Erklärung“. Stufe „Befriedigend“ neu formuliert.' },
        { bereich: 'methode', titel: 'Qualität der Erklärung', gewicht: 20, stufen: [
          'Man versteht direkt, wie die Fragestellung gelöst wird; Lösungsschritte sehr gut nachvollziehbar',
          'Man versteht, wie die Fragestellung gelöst wird; Lösungsschritte nachvollziehbar',
          'Erklärungen in der Regel verständlich; Lösungsschritte nur zum Teil nachvollziehbar',
          'Erklärungen nicht immer verständlich; Lösungsschritte oft nicht nachvollziehbar',
          'Erklärungen kaum verständlich',
          'Der Screencast trägt nicht zum Verständnis bei',
        ], pruefen: 'Stufe 4 im Original abgeschnitten („Lösungsschritte sind oft …“) – ergänzt.' },
      ],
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
      gewichte: { fach: 35, methode: 65 },
      kriterien: [
        ...FACH_ALLE,
        { bereich: 'methode', titel: 'Organisation und Ordentlichkeit', gewicht: 25, stufen: [
          'Sehr sauber und ordentlich; die Hauptidee wird durch Details gestützt, Kategorien sind sinnvoll, der Leser kann folgen',
          'Ziemlich sauber und ordentlich; Kategorien meist sinnvoll, der Leser kann im Allgemeinen folgen',
          'Relativ ordentlich; einige Kategorien nicht sinnvoll, manchmal kann der Leser nicht folgen',
          'Wenig ordentlich; kein erkennbares Muster, eher eine Liste von Gedanken',
          'Kaum lesbar; nur in Ansätzen eine Ordnung erkennbar',
          'Nicht lesbar; keine Logik in den gezeigten Elementen',
        ], pruefen: 'Original hatte 5 Texte für 6 Stufen. Stufe „Mangelhaft“ neu formuliert.' },
        { bereich: 'methode', titel: 'Aufbau und Verästelung', gewicht: 25, stufen: [
          'Strahlt von der Mitte aus; Ideen verzweigen sich logisch, die Vernetzung ist sehr gut sichtbar',
          'Strahlt von einem zentralen Punkt aus; einige Zweige sind nur eine einzelne Linie',
          'Viele Zweige sind eine einzelne Linie oder eine Liste von Wörtern',
          'Nur wenige Ideen verzweigen sich; meist Wortlisten ohne Verbindungen',
          'Keine Ideen verzweigen sich; alle Zweige sind einzelne Linien',
          'Mindmap strahlt nicht von einem zentralen Punkt aus',
        ], pruefen: 'Im Original verrutscht (Texte von „Tiefe/Inhalt“ in dieser Zeile). Neu zugeordnet.' },
        { bereich: 'methode', titel: 'Design: Farben', gewicht: 10, stufen: [
          'Optisch ansprechend; Farben passen gut zusammen, jeder Zweig hat eine eigene Farbe',
          'Einige Farben passen nicht gut zusammen, aber gut lesbar; die meisten Zweige farbig',
          'Teile schwer lesbar; nur einige Zweige farbig oder eintönig',
          'Die meisten Farben passen nicht zusammen, teils schwer lesbar, nicht vollständig gefärbt',
          'Farben widersprüchlich, Karte sehr schwer lesbar',
          'Keine Farbgestaltung',
        ], pruefen: 'Spalten im Original verrutscht – neu zugeordnet, Stufe „Ungenügend“ ergänzt.' },
        { bereich: 'methode', titel: 'Abbildungen und Beispiele', gewicht: 5, stufen: [
          'Viele treffende Abbildungen und Beispiele, die das Verständnis fördern',
          'Einige relevante Abbildungen und Beispiele',
          'Wenige relevante Abbildungen, kaum Beispiele',
          'Kaum relevante Abbildungen oder Beispiele',
          'Abbildungen oder Beispiele nicht treffend',
          'Keine Abbildungen und keine Beispiele',
        ], pruefen: '„Kreativität: Abbildungen“ (5 %) und „Beispiele“ (10 %) zusammengelegt. „Tiefe/Inhalt“ (25 %) steckt jetzt im Fachkompetenz-Block.' },
      ],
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
        { titel: 'Ergebnis prüfen – Sprint Review', text: 'Stellt vor, was wirklich fertig ist. Die Lehrkraft nimmt das Ergebnis ab. Unfertiges wandert zurück ins Backlog.' },
        { titel: 'Zusammenarbeit verbessern – Retrospektive', text: 'Schaut auf euren Prozess (nicht auf das Produkt), moderiert vom Scrum Master. Zwei Fragen genügen: **Was lief gut? Was ändern wir im nächsten Sprint?**' },
        { titel: 'Wiederholen bis fertig', text: 'Sprint für Sprint geht es zurück zu Schritt 2, bis euer Lernprodukt vollständig ist. Das abgenommene Ergebnis könnt ihr anderen zur Verfügung stellen.' },
      ]},
      { typ: 'achtung', titel: 'Typische Stolperfallen', text: '- Plant den Sprint nicht zu voll – lieber weniger und wirklich fertig werden.\n- Einigt euch vorher, woran ihr „fertig“ erkennt.\n- Haltet euer Backlog aktuell.\n- Der Kern von Scrum ist die **Schleife** – kurze Etappen, prüfen, nachsteuern – nicht das einmalige Abhaken einer Liste.' },
    ],
    verwandt: ['kanban', 'poster', 'podcast'],
    pruefen: 'Scrum-Prozessdiagramm (S. 23–24) als Bild oder Poster-PDF anhängen.',
    raster: null,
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
