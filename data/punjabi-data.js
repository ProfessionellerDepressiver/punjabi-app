// Punjabi Lern-App – Kompletter Level-0-bis-Malwai-Datensatz
// Keine externen Abhaengigkeiten; wird direkt vor dem Hauptskript in index.html geladen.

window.PUNJABI_DATA = {
  GURMUKHI_STAGES: [
    {
      id: 1,
      title: "Stufe 1: Kehle & Start",
      subtitle: "6 Basis-Zeichen – sofort erste echte Wörter lesen",
      groupInfo: "Kehl-Laute (ganz hinten im Mund) + r und l. Jeder Konsonant hat automatisch ein kurzes 'a' dabei!",
      chars: [
        { char: "ਕ", latin: "k", name: "Kakka", tone: "→", aspirated: false, mouth: "Weiches, unbehauchtes K hinten am Gaumen (kein Luftstoß!).", mnemonic: "Sieht aus wie ein kleiner Schlüssel/Haken – K wie Klinke." },
        { char: "ਖ", latin: "kh", name: "Khakha", tone: "→", aspirated: true, mouth: "Hand vor den Mund halten: Deutlicher Luftstoß beim K-H!", mnemonic: "Offener Bogen oben – hier pustet die Luft durch (Kh!)." },
        { char: "ਗ", latin: "g", name: "Gagga", tone: "→", aspirated: false, mouth: "Normales deutsches G wie in 'Garten'.", mnemonic: "Wie ein großes G mit Dach und senkrechtem Ständer." },
        { char: "ਘ", latin: "gh (k↘)", name: "Ghagga", tone: "↘", aspirated: false, mouth: "Punjabi-Geheimnis: Klingt am Wortanfang wie ein K mit TIEFEM Ton (nicht wie 'gh')!", mnemonic: "Hat drei kleine Täler unten – erinnert an den tiefen Ton ↘." },
        { char: "ਰ", latin: "r", name: "Rara", tone: "→", aspirated: false, mouth: "Leicht gerolltes Zungenspitzen-R.", mnemonic: "Einfacher kleiner Riegel/Haken – R wie Riegel." },
        { char: "ਲ", latin: "l", name: "Lalla", tone: "→", aspirated: false, mouth: "Klares deutsches L wie in 'Lampe'.", mnemonic: "Zwei runde Loops nebeneinander – L wie Loop." }
      ],
      words: [
        { pa: "ਕਰ", latin: "kar", de: "mach / tu" },
        { pa: "ਘਰ", latin: "ghar (k↘ar)", de: "Zuhause / Haus" },
        { pa: "ਰਗ", latin: "rag", de: "Ader / Nerv" },
        { pa: "ਕਲ", latin: "kal", de: "morgen / gestern" }
      ]
    },
    {
      id: 2,
      title: "Stufe 2: Lippen & erste 3 Vokale",
      subtitle: "Lippenlaute + langes aa, kurzes i, langes ee",
      groupInfo: "Alle 5 Konsonanten entstehen an den Lippen. Wichtig: Das kurze 'i' (ਿ) steht LINKS vor dem Buchstaben, wird aber DANACH gesprochen!",
      chars: [
        { char: "ਪ", latin: "p", name: "Pappa", tone: "→", aspirated: false, mouth: "Unbehauchtes P mit geschlossenen Lippen (wie im Italienischen).", mnemonic: "Sieht aus wie ein offenes U mit Deckel – P wie Pokal." },
        { char: "ਫ", latin: "ph", name: "Phapha", tone: "→", aspirated: true, mouth: "Kräftiges P mit Luftstoß (P+H, im Alltag manchmal fast wie F).", mnemonic: "Hat eine kleine Schleife rechts – dort zischt die Luft raus." },
        { char: "ਬ", latin: "b", name: "Babba", tone: "→", aspirated: false, mouth: "Normales deutsches B wie in 'Ball'.", mnemonic: "Wie ein Bauch mit Dach – B wie Bauch." },
        { char: "ਭ", latin: "bh (p↘)", name: "Bhabba", tone: "↘", aspirated: false, mouth: "Am Wortanfang gesprochen wie P mit TIEFEM Ton (Tiefton-Regel!).", mnemonic: "Wie eine kleine Welle nach unten – tiefer Ton ↘." },
        { char: "ਮ", latin: "m", name: "Mamma", tone: "→", aspirated: false, mouth: "Klares deutsches M mit geschlossenen Lippen.", mnemonic: "Wie ein eckiges M ohne Deckel – M wie Mauer." },
        { char: "ਅ", latin: "a", name: "Aira", tone: "→", aspirated: false, mouth: "Vokalträger für 'a' am Wortanfang (z. B. ਅ + ਾ = aa).", mnemonic: "Sieht aus wie eine umgedrehte 3 mit Stütze – Anfangs-A." },
        { char: "ਾ", latin: "aa", name: "Kanna (Vokal)", tone: "→", aspirated: false, mouth: "Langes, offenes A wie in 'Vater'. Steht rechts neben dem Konsonanten.", mnemonic: "Ein kurzer senkrechter Balken rechts – zieht das A lang." },
        { char: "ਿ", latin: "i", name: "Sihari (Vokal)", tone: "→", aspirated: false, mouth: "Kurzes I wie in 'Mitte'. Steht LINKS, klingt aber NACH dem Konsonanten!", mnemonic: "Ein Regenschirm von links – kurzes i." },
        { char: "ੀ", latin: "ee", name: "Bihari (Vokal)", tone: "→", aspirated: false, mouth: "Langes I wie in 'Biene'. Steht rechts neben dem Konsonanten.", mnemonic: "Ein Regenschirm von rechts – langes ee." }
      ],
      words: [
        { pa: "ਮਾਰ", latin: "maar", de: "schlag / triff" },
        { pa: "ਕਾਲਾ", latin: "kaala", de: "schwarz" },
        { pa: "ਫਲ", latin: "phal", de: "Frucht / Ergebnis" },
        { pa: "ਬਾਈ", latin: "bai", de: "Bro / Bruder (Malwai)" }
      ]
    },
    {
      id: 3,
      title: "Stufe 3: Zähne & S / H",
      subtitle: "Weiche Zahnlaute – jetzt liest du schon 'dil' & 'naam'!",
      groupInfo: "Zungenspitze drückt sanft von innen gegen die oberen Schneidezähne (viel weicher als deutsches T/D).",
      chars: [
        { char: "ਤ", latin: "t", name: "Tatta", tone: "→", aspirated: false, mouth: "Weiches, unbehauchtes T direkt an den Zähnen.", mnemonic: "Wie eine kleine 3 unter dem Dach – T wie Treppe." },
        { char: "ਥ", latin: "th", name: "Thatha", tone: "→", aspirated: true, mouth: "Weiches T an den Zähnen + deutlicher Luftstoß.", mnemonic: "Ähnlich wie ਖ, aber oben geschlossen – Vorsicht Verwechslungsgefahr!" },
        { char: "ਦ", latin: "d", name: "Dadda", tone: "→", aspirated: false, mouth: "Weiches D an den Zähnen.", mnemonic: "Sieht aus wie ein kleines d mit geradem Dach – D wie Dach." },
        { char: "ਧ", latin: "dh (t↘)", name: "Dhadda", tone: "↘", aspirated: false, mouth: "Am Wortanfang gesprochen wie weiches T mit TIEFEM Ton!", mnemonic: "Runder Bogen wie ein tiefer Kessel – Tiefton ↘." },
        { char: "ਨ", latin: "n", name: "Nanna", tone: "→", aspirated: false, mouth: "Normales deutsches N an den Zähnen.", mnemonic: "Ein einzelner Bogen wie ein kleines n unter dem Strich." },
        { char: "ਸ", latin: "s", name: "Sassa", tone: "→", aspirated: false, mouth: "Stimmloses, scharfes S wie in 'Straße'.", mnemonic: "Geschlossenes ਮ-Dach – S wie Schlange im Haus." },
        { char: "ਹ", latin: "h", name: "Haha", tone: "↗", aspirated: false, mouth: "Am Wortanfang ein H; in der Wortmitte/am Ende erzeugt es oft einen HOHEN Ton ↗!", mnemonic: "Offener Haken nach links – H wie Haken." }
      ],
      words: [
        { pa: "ਦਿਲ", latin: "dil", de: "Herz" },
        { pa: "ਨਾਮ", latin: "naam", de: "Name / Ruf" },
        { pa: "ਸਿਰ", latin: "sir", de: "Kopf" },
        { pa: "ਦਮ", latin: "dam", de: "Kraft / Atem" }
      ]
    },
    {
      id: 4,
      title: "Stufe 4: Gaumen & 4 Vokale",
      subtitle: "tsch/dsch-Laute + u, oo, e, o",
      groupInfo: "Diese Reihe liegt am harten Gaumen. Die Vokale ੇ und ੋ sitzen oben wie kleine Antennen.",
      chars: [
        { char: "ਚ", latin: "ch", name: "Chacha", tone: "→", aspirated: false, mouth: "Unbehauchtes 'tsch' wie in 'Cello'.", mnemonic: "Kleiner Stuhl unter dem Dach – Ch wie Chair." },
        { char: "ਛ", latin: "chh", name: "Chhachha", tone: "→", aspirated: true, mouth: "Kräftiges 'tsch' mit deutlichem Luftstoß.", mnemonic: "Zwei runde Bögen mit Stiel – wie ein Schirm (Chhatri)." },
        { char: "ਜ", latin: "j", name: "Jajja", tone: "→", aspirated: false, mouth: "Stimmhaftes 'dsch' wie in 'Dschungel' oder engl. 'Jeans'.", mnemonic: "Wie ein eleganter Anker – J wie Jackpot." },
        { char: "ਝ", latin: "jh (ch↘)", name: "Jhajja", tone: "↘", aspirated: false, mouth: "Am Wortanfang wie 'tsch' mit TIEFEM Ton!", mnemonic: "Zickzack-Haken nach unten – Tiefton ↘." },
        { char: "ੁ", latin: "u", name: "Aunkar (Vokal)", tone: "→", aspirated: false, mouth: "Kurzes U wie in 'Mutter'. Ein Strich UNTER dem Konsonanten.", mnemonic: "Ein Strich unten = kurzes u." },
        { char: "ੂ", latin: "oo", name: "Dulainkar (Vokal)", tone: "→", aspirated: false, mouth: "Langes U wie in 'Schuh'. Zwei Striche UNTER dem Konsonanten.", mnemonic: "Zwei Striche unten = langes oo." },
        { char: "ੇ", latin: "e", name: "Lavan (Vokal)", tone: "→", aspirated: false, mouth: "Langes E wie in 'See'. Ein schräger Strich OBEN.", mnemonic: "Eine Antenne nach oben = E." },
        { char: "ੋ", latin: "o", name: "Hora (Vokal)", tone: "→", aspirated: false, mouth: "Langes O wie in 'Boot'. Gebogene Antenne OBEN.", mnemonic: "Offener Haken oben = O." }
      ],
      words: [
        { pa: "ਸੋਚ", latin: "soch", de: "Gedanke / Denkweise" },
        { pa: "ਲੋਕ", latin: "lok", de: "Leute / Menschen" },
        { pa: "ਚੋਬਰ", latin: "chobar", de: "junger starker Mann" },
        { pa: "ਕੁਝ", latin: "kujh", de: "etwas" }
      ]
    },
    {
      id: 5,
      title: "Stufe 5: Zunge zurück! (Retroflex)",
      subtitle: "Der typisch indisch-punjabische Klang",
      groupInfo: "Zungenspitze nach hinten ans Gaumendach rollen! Das unterscheidet diese 5 Zeichen klar von der Zahn-Reihe aus Stufe 3.",
      chars: [
        { char: "ਟ", latin: "ṭ", name: "Tainka", tone: "→", aspirated: false, mouth: "Hartes T mit nach hinten gerollter Zungenspitze.", mnemonic: "Sieht aus wie eine nach hinten gerollte Zunge – Retroflex!" },
        { char: "ਠ", latin: "ṭh", name: "Thatha", tone: "→", aspirated: true, mouth: "Gerolltes T + kräftiger Luftstoß (wie in 'Theth').", mnemonic: "Ein runder Kreis – voller Luft für das ṭh!" },
        { char: "ਡ", latin: "ḍ", name: "Dadda", tone: "→", aspirated: false, mouth: "Hartes D mit zurückgerollter Zunge.", mnemonic: "Wie eine kleine 3 mit Haken – hartes D wie in 'Dar' (Angst)." },
        { char: "ਢ", latin: "ḍh (ṭ↘)", name: "Dhadda", tone: "↘", aspirated: false, mouth: "Gerolltes T mit TIEFEM Ton am Wortanfang.", mnemonic: "Sieht fast aus wie ਵ, hat aber eine kleine Schleife unten links." },
        { char: "ਣ", latin: "ṇ", name: "Nana", tone: "→", aspirated: false, mouth: "N mit zurückgerollter Zunge (kommt nie am Wortanfang vor).", mnemonic: "Drei Bögen unter dem Dach – das gerollte N." }
      ],
      words: [
        { pa: "ਡਰ", latin: "dar", de: "Angst" },
        { pa: "ਸਾਡਾ", latin: "saada", de: "unser" },
        { pa: "ਠੇਠ", latin: "theth", de: "echt / unverfälscht" },
        { pa: "ਅਣਖ", latin: "ankh", de: "Stolz / Ehre" }
      ]
    },
    {
      id: 6,
      title: "Stufe 6: Fließlaute & Rest-Vokale",
      subtitle: "Jetzt kannst du 'Dil da ni maada' selbst lesen!",
      groupInfo: "Die letzten Grundzeichen plus die Doppel-Vokale ai (ੈ) und au (ੌ). Im Malwai klingt ਵ oft fast wie ein weiches B.",
      chars: [
        { char: "ਯ", latin: "y", name: "Yayya", tone: "→", aspirated: false, mouth: "Wie deutsches J in 'Jahr' (z. B. Yaar = Freund).", mnemonic: "Sieht aus wie ein geschwungenes Y – Y wie Yaar!" },
        { char: "ਵ", latin: "v / w", name: "Vavva", tone: "→", aspirated: false, mouth: "Weiches W/V (im Malwai-Dialekt oft fast wie B).", mnemonic: "Schlankes offenes Dreieck – V wie Vibe." },
        { char: "ੜ", latin: "ṛ", name: "Rara (gerollt)", tone: "→", aspirated: false, mouth: "Zunge zurückrollen und einmal kurz nach vorne schnippen (zwischen R und D).", mnemonic: "Wie ein 3er-Schnipser – klingt wie in 'maada' (schlecht)." },
        { char: "ੳ", latin: "u/o-Träger", name: "Ura", tone: "→", aspirated: false, mouth: "Vokalträger nur für u (ਉ), oo (ਊ) und o (ਓ) am Wortanfang.", mnemonic: "Oben offen wie eine Schale – hält u und o." },
        { char: "ੲ", latin: "i/e-Träger", name: "Iri", tone: "→", aspirated: false, mouth: "Vokalträger nur für i (ਇ), ee (ਈ) und e (ਏ) am Wortanfang.", mnemonic: "Sieht aus wie eine kleine Flagge – hält i und e." },
        { char: "ੈ", latin: "ai", name: "Dulavan (Vokal)", tone: "→", aspirated: false, mouth: "Breites Ä/Ai wie in 'Bär' oder 'Vairi'. Zwei schräge Striche oben.", mnemonic: "Zwei Antennen oben = breites ai." },
        { char: "ੌ", latin: "au", name: "Kanaura (Vokal)", tone: "→", aspirated: false, mouth: "Offenes O/Au wie in 'Maut' oder 'Shauk'. Doppelhaken oben.", mnemonic: "Zwei gebogene Haken oben = au." }
      ],
      words: [
        { pa: "ਯਾਰ", latin: "yaar", de: "enger Freund / Bro" },
        { pa: "ਮੌਤ", latin: "maut", de: "Tod" },
        { pa: "ਵੈਰੀ", latin: "vairi", de: "Feind / Hater" },
        { pa: "ਮਾੜਾ", latin: "maada", de: "schlecht" },
        { pa: "ਆਲਾ", latin: "aala", de: "Malwai für 'wala' (aus/mit)" }
      ]
    },
    {
      id: 7,
      title: "Stufe 7: Feinschliff & Song-Slang",
      subtitle: "Doppelung (Addak), Nasale & Lehnlaute (sh, z, f)",
      groupInfo: "Der kleine Bogen ੱ (Addak) verdoppelt den NÄCHSTEN Buchstaben und macht Wörter wie 'Jatt' oder 'Sach' richtig knackig.",
      chars: [
        { char: "ੱ", latin: "Doppelung", name: "Addak", tone: "→", aspirated: false, mouth: "Verdoppelt den folgenden Konsonanten (macht ihn kurz & druckvoll).", mnemonic: "Kleines U oben – wie ein Sprungbrett zum nächsten Buchstaben." },
        { char: "ੰ", latin: "n/m (nasal)", name: "Tippi", tone: "→", aspirated: false, mouth: "Nasaler Klang (wie 'ng' oder 'n' in 'Pind' / 'Punjab').", mnemonic: "Kleiner Bogen/Hut oben – klingt durch die Nase." },
        { char: "ਂ", latin: "n (nasal)", name: "Bindi", tone: "→", aspirated: false, mouth: "Nasaler Punkt bei langen Vokalen (z. B. ਹਾਂ = haan, ਮੈਂ = main).", mnemonic: "Ein einzelner Punkt oben – Nasen-Punkt." },
        { char: "ਸ਼", latin: "sh", name: "Sassa Pair Bindi", tone: "→", aspirated: false, mouth: "Deutsches 'sch' wie in 'Schule' (ਸ + Punkt unten).", mnemonic: "S mit Punkt unten = Sh (wie in Shauk)." },
        { char: "ਜ਼", latin: "z", name: "Jajja Pair Bindi", tone: "→", aspirated: false, mouth: "Stimmhaftes S/Z wie in 'Sonne' oder 'Zindagi' (ਜ + Punkt unten).", mnemonic: "J mit Punkt unten = Z." },
        { char: "ਖ਼", latin: "kh (rau)", name: "Khakha Pair Bindi", tone: "→", aspirated: true, mouth: "Raues CH wie in 'Bach' (Urdu/Persische Lehnwörter).", mnemonic: "Kh mit Punkt unten = tiefes Bach-ch." },
        { char: "ਫ਼", latin: "f", name: "Phapha Pair Bindi", tone: "→", aspirated: false, mouth: "Klares deutsches F wie in 'Fokus' (ਫ + Punkt unten).", mnemonic: "Ph mit Punkt unten = F." }
      ],
      words: [
        { pa: "ਸੱਚ", latin: "sach", de: "Wahrheit" },
        { pa: "ਜੱਟ", latin: "jatt", de: "Jatt (Tradition/Identität)" },
        { pa: "ਪਿੰਡ", latin: "pind", de: "Dorf / Heimatdorf" },
        { pa: "ਪੰਜਾਬ", latin: "Punjab", de: "Punjab" },
        { pa: "ਜ਼ਿੰਦਗੀ", latin: "zindagi", de: "Leben" },
        { pa: "ਸ਼ੌਕ", latin: "shauk", de: "Leidenschaft / Stil" }
      ]
    }
  ],

  LAGA_MATRA: [
    { id: "mukta", mark: "", name: "Mukta (kein Zeichen)", latinSuffix: "a", pos: "Inhärent", de: "Kurzes unbetontes 'a' – steckt automatisch in jedem nackten Konsonanten.", example: "ਕ = ka" },
    { id: "kanna", mark: "ਾ", name: "Kanna", latinSuffix: "aa", pos: "Rechts", de: "Langes, offenes 'aa' wie in 'Vater'.", example: "ਕਾ = kaa" },
    { id: "sihari", mark: "ਿ", name: "Sihari", latinSuffix: "i", pos: "Links (!)", de: "Kurzes 'i' wie in 'Mitte'. Wird LINKS geschrieben, aber DANACH gesprochen!", example: "ਕਿ = ki" },
    { id: "bihari", mark: "ੀ", name: "Bihari", latinSuffix: "ee", pos: "Rechts", de: "Langes 'ee' wie in 'Biene'.", example: "ਕੀ = kee" },
    { id: "aunkar", mark: "ੁ", name: "Aunkar", latinSuffix: "u", pos: "Unten", de: "Kurzes 'u' wie in 'Mutter'.", example: "ਕੁ = ku" },
    { id: "dulainkar", mark: "ੂ", name: "Dulainkar", latinSuffix: "oo", pos: "Unten", de: "Langes 'oo' wie in 'Schuh'.", example: "ਕੂ = koo" },
    { id: "lavan", mark: "ੇ", name: "Lavan", latinSuffix: "e", pos: "Oben", de: "Langes 'e' wie in 'See'.", example: "ਕੇ = ke" },
    { id: "dulavan", mark: "ੈ", name: "Dulavan", latinSuffix: "ai", pos: "Oben", de: "Breites 'ä/ai' wie in 'Bär'.", example: "ਕੈ = kai" },
    { id: "hora", mark: "ੋ", name: "Hora", latinSuffix: "o", pos: "Oben", de: "Langes 'o' wie in 'Boot'.", example: "ਕੋ = ko" },
    { id: "kanaura", mark: "ੌ", name: "Kanaura", latinSuffix: "au", pos: "Oben", de: "Offenes 'au/o' wie in 'Maut'.", example: "ਕੌ = kau" }
  ],

  MUHARNI_CONSONANTS: [
    { char: "ਕ", latin: "k" },
    { char: "ਖ", latin: "kh" },
    { char: "ਗ", latin: "g" },
    { char: "ਚ", latin: "ch" },
    { char: "ਜ", latin: "j" },
    { char: "ਤ", latin: "t" },
    { char: "ਦ", latin: "d" },
    { char: "ਨ", latin: "n" },
    { char: "ਪ", latin: "p" },
    { char: "ਬ", latin: "b" },
    { char: "ਮ", latin: "m" },
    { char: "ਰ", latin: "r" },
    { char: "ਲ", latin: "l" },
    { char: "ਸ", latin: "s" },
    { char: "ਵ", latin: "v" }
  ],

  SENTENCE_CARDS: [
    {
      id: "s1", category: "Überlebens-Punjabi",
      pa: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਜੀ", latin: "Sat Sri Akal ji", de: "Hallo / Guten Tag (höflich)",
      grammarNote: "Standard-Begrüßung im Punjabi. Das '-ji' am Ende zeigt Respekt.",
      words: [
        { pa: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ", latin: "Sat Sri Akal", lit: "Wahrheit ist der zeitlose Gott", role: "Traditionelle Begrüßung (immer passend)" },
        { pa: "ਜੀ", latin: "ji", lit: "verehrt / höflich", role: "Respekt-Partikel (für Ältere & Fremde)" }
      ]
    },
    {
      id: "s2", category: "Überlebens-Punjabi",
      pa: "ਕਿੱਦਾਂ ਬਾਈ, ਸਭ ਠੀਕ ਐ?", latin: "Kiddan bai, sabh theek ai?", de: "Wie läuft's Bro, alles gut?",
      grammarNote: "Echtes Alltags-/Malwai-Punjabi! 'ਐ' (ai) ist die gesprochene Kurzform von 'ਹੈ' (hai).",
      words: [
        { pa: "ਕਿੱਦਾਂ", latin: "kiddan", lit: "wie?", role: "Umgangssprache für 'kiven'" },
        { pa: "ਬਾਈ", latin: "bai", lit: "Bruder / Bro", role: "Typisch Malwai (statt 'bhai')" },
        { pa: "ਸਭ", latin: "sabh", lit: "alles", role: "Pronomen" },
        { pa: "ਠੀਕ", latin: "theek", lit: "gut / in Ordnung", role: "Adjektiv" },
        { pa: "ਐ", latin: "ai", lit: "ist", role: "Verb am Satzende (SOV), Kurzform von hai" }
      ]
    },
    {
      id: "s3", category: "Überlebens-Punjabi",
      pa: "ਮੇਰਾ ਨਾਮ ਨਿਕੋ ਹੈ", latin: "Mera naam Niko hai", de: "Mein Name ist Niko",
      grammarNote: "SOV-Satzbau: 'Mein Name Niko ist' – das Verb 'hai' steht ganz hinten.",
      words: [
        { pa: "ਮੇਰਾ", latin: "mera", lit: "mein (männlich)", role: "Possessivpronomen (passt sich 'naam' an)" },
        { pa: "ਨਾਮ", latin: "naam", lit: "Name", role: "Substantiv (männlich)" },
        { pa: "ਨਿਕੋ", latin: "Niko", lit: "Niko (dein Name)", role: "Eigenname" },
        { pa: "ਹੈ", latin: "hai", lit: "ist", role: "Verb am Satzende (SOV)" }
      ]
    },
    {
      id: "s4", category: "Überlebens-Punjabi",
      pa: "ਮੈਨੂੰ ਪੰਜਾਬੀ ਸਮਝ ਨਹੀਂ ਆਈ", latin: "Mainnu Punjabi samajh nahi aayi", de: "Ich habe das Punjabi nicht verstanden",
      grammarNote: "Wörtlich: 'Mir Punjabi Verstehen nicht kam'. 'ਮੈਨੂੰ' bedeutet 'mir'.",
      words: [
        { pa: "ਮੈਨੂੰ", latin: "mainnu", lit: "mir", role: "Dativ-Subjekt (typisch bei Verstehen/Mögen)" },
        { pa: "ਪੰਜਾਬੀ", latin: "Punjabi", lit: "Punjabi", role: "Substantiv" },
        { pa: "ਸਮਝ", latin: "samajh", lit: "Verständnis", role: "Substantiv (weiblich)" },
        { pa: "ਨਹੀਂ", latin: "nahi", lit: "nicht", role: "Verneinung (vor dem Verb)" },
        { pa: "ਆਈ", latin: "aayi", lit: "kam", role: "Verb am Satzende (weiblich wegen samajh)" }
      ]
    },
    {
      id: "s5", category: "Überlebens-Punjabi",
      pa: "ਮੈਂ ਪੰਜਾਬੀ ਸਿੱਖਦਾ ਹਾਂ", paFemale: "ਮੈਂ ਪੰਜਾਬੀ ਸਿੱਖਦੀ ਹਾਂ",
      latin: "Main Punjabi sikhda haan", latinFemale: "Main Punjabi sikhdi haan",
      de: "Ich lerne Punjabi",
      grammarNote: "Geschlechts-Regel: Männer sagen 'sikhda' (-da), Frauen sagen 'sikhdi' (-di)!",
      words: [
        { pa: "ਮੈਂ", latin: "main", lit: "ich", role: "Subjekt" },
        { pa: "ਪੰਜਾਬੀ", latin: "Punjabi", lit: "Punjabi", role: "Objekt (steht VOR dem Verb!)" },
        { pa: "ਸਿੱਖਦਾ", paFemale: "ਸਿੱਖਦੀ", latin: "sikhda", latinFemale: "sikhdi", lit: "lernend", role: "Partizip (männlich -da / weiblich -di)" },
        { pa: "ਹਾਂ", latin: "haan", lit: "bin", role: "Hilfsverb am Satzende (SOV)" }
      ]
    },
    {
      id: "s6", category: "Überlebens-Punjabi",
      pa: "ਥੋੜ੍ਹਾ ਹੌਲੀ ਬੋਲੋ ਜੀ", latin: "Thoda hauli bolo ji", de: "Bitte sprich etwas langsamer",
      grammarNote: "Sehr nützlich im Gespräch! 'ਬੋਲੋ' ist die höfliche Befehlsform.",
      words: [
        { pa: "ਥੋੜ੍ਹਾ", latin: "thoda", lit: "ein bisschen", role: "Adverb" },
        { pa: "ਹੌਲੀ", latin: "hauli", lit: "langsam / leise", role: "Adverb" },
        { pa: "ਬੋਲੋ", latin: "bolo", lit: "sprechen Sie", role: "Höflicher Imperativ am Ende" },
        { pa: "ਜੀ", latin: "ji", lit: "bitte / höflich", role: "Respekt-Partikel" }
      ]
    },
    {
      id: "s7", category: "Familie & Alltag",
      pa: "ਮੈਂ ਘਰ ਜਾਂਦਾ ਹਾਂ", paFemale: "ਮੈਂ ਘਰ ਜਾਂਦੀ ਹਾਂ",
      latin: "Main ghar jaanda haan", latinFemale: "Main ghar jaandi haan",
      de: "Ich gehe nach Hause",
      grammarNote: "Achte auf 'ਘਰ' (Tiefton k↘ar) und die Endung -da / -di am Verb!",
      words: [
        { pa: "ਮੈਂ", latin: "main", lit: "ich", role: "Subjekt" },
        { pa: "ਘਰ", latin: "ghar (k↘ar)", lit: "Haus / nach Hause", role: "Ort (Tiefton bei ਘ)" },
        { pa: "ਜਾਂਦਾ", paFemale: "ਜਾਂਦੀ", latin: "jaanda", latinFemale: "jaandi", lit: "gehend", role: "Verb-Stamm + Geschlecht" },
        { pa: "ਹਾਂ", latin: "haan", lit: "bin", role: "Hilfsverb am Satzende" }
      ]
    },
    {
      id: "s8", category: "Familie & Alltag",
      pa: "ਤੁਹਾਡਾ ਪਿੰਡ ਕਿਹੜਾ ਹੈ?", latin: "Tuhada pind kehda hai?", de: "Welches ist dein/euer Heimatdorf?",
      grammarNote: "Im Malwai wird 'ਤੁਹਾਡਾ' (tuhada) fast immer zu 'ਥੋਡਾ' (thoda) verkürzt!",
      words: [
        { pa: "ਤੁਹਾਡਾ", latin: "tuhada (Malwai: thoda)", lit: "euer / Ihr", role: "Höfliches Possessivpronomen" },
        { pa: "ਪਿੰਡ", latin: "pind", lit: "Dorf / Heimatdorf", role: "Zentrales Kulturwort im Punjab" },
        { pa: "ਕਿਹੜਾ", latin: "kehda", lit: "welches?", role: "Fragewort (steht vor dem Verb)" },
        { pa: "ਹੈ", latin: "hai", lit: "ist", role: "Verb am Satzende" }
      ]
    },
    {
      id: "s9", category: "Familie & Alltag",
      pa: "ਮੇਰੇ ਯਾਰ ਘਰ ਵਿੱਚ ਹਨ", latin: "Mere yaar ghar vich han", de: "Meine Freunde sind im Haus",
      grammarNote: "Postpositions-Regel: 'ਵਿੱਚ' (in) steht NACH 'ਘਰ' (Haus) → 'Haus in'!",
      words: [
        { pa: "ਮੇਰੇ", latin: "mere", lit: "meine (Plural)", role: "Possessivpronomen Plural" },
        { pa: "ਯਾਰ", latin: "yaar", lit: "enge Freunde", role: "Substantiv" },
        { pa: "ਘਰ", latin: "ghar", lit: "Haus", role: "Substantiv vor Postposition" },
        { pa: "ਵਿੱਚ", latin: "vich (Malwai: 'ch)", lit: "in", role: "Postposition (steht immer DANACH!)" },
        { pa: "ਹਨ", latin: "han (gesprochen: ne)", lit: "sind", role: "Verb Plural am Satzende" }
      ]
    },
    {
      id: "s10", category: "Familie & Alltag",
      pa: "ਉਹ ਮੇਰਾ ਪੱਕਾ ਯਾਰ ਹੈ", latin: "Oh mera pakka yaar hai", de: "Er ist mein bester / echter Freund",
      grammarNote: "'ਪੱਕਾ' (pakka) heißt wörtlich 'fest/gekocht/echt' – 'pakka yaar' = echter Bruder fürs Leben.",
      words: [
        { pa: "ਉਹ", latin: "oh", lit: "er / sie / das", role: "Pronomen (geschlechtsneutral!)" },
        { pa: "ਮੇਰਾ", latin: "mera", lit: "mein", role: "Possessivpronomen" },
        { pa: "ਪੱਕਾ", latin: "pakka", lit: "echt / fest / loyal", role: "Adjektiv" },
        { pa: "ਯਾਰ", latin: "yaar", lit: "Freund", role: "Substantiv" },
        { pa: "ਹੈ", latin: "hai", lit: "ist", role: "Verb am Satzende" }
      ]
    },
    {
      id: "s11", category: "Essen & Unterwegs",
      pa: "ਇੱਕ ਕੱਪ ਚਾਹ ਦਿਓ ਜੀ", latin: "Ik cup chaah deyo ji", de: "Bitte geben Sie mir eine Tasse Chai",
      grammarNote: "Achte auf 'ਚਾਹ' (chaah): Das ਹ am Ende macht den Ton hoch (↗)!",
      words: [
        { pa: "ਇੱਕ", latin: "ik", lit: "eins / eine", role: "Zahlwort (mit Addak ੱ)" },
        { pa: "ਕੱਪ", latin: "cup", lit: "Tasse", role: "Lehnwort aus dem Englischen" },
        { pa: "ਚਾਹ", latin: "chaah ↗", lit: "Tee / Chai", role: "Substantiv (Hochton durch ਹ)" },
        { pa: "ਦਿਓ", latin: "deyo", lit: "geben Sie", role: "Höflicher Imperativ" },
        { pa: "ਜੀ", latin: "ji", lit: "bitte", role: "Respekt-Partikel" }
      ]
    },
    {
      id: "s12", category: "Essen & Unterwegs",
      pa: "ਮੈਂ ਰੋਟੀ ਖਾਂਦਾ ਹਾਂ", paFemale: "ਮੈਂ ਰੋਟੀ ਖਾਂਦੀ ਹਾਂ",
      latin: "Main roti khaanda haan", latinFemale: "Main roti khaandi haan",
      de: "Ich esse Brot / Essen",
      grammarNote: "'ਰੋਟੀ' (Fladenbrot) steht im Punjabi oft für 'eine ganze Mahlzeit'.",
      words: [
        { pa: "ਮੈਂ", latin: "main", lit: "ich", role: "Subjekt" },
        { pa: "ਰੋਟੀ", latin: "roti", lit: "Brot / Mahlzeit", role: "Objekt (vor dem Verb)" },
        { pa: "ਖਾਂਦਾ", paFemale: "ਖਾਂਦੀ", latin: "khaanda", latinFemale: "khaandi", lit: "essend", role: "Verb (behauchtes ਖ 💨)" },
        { pa: "ਹਾਂ", latin: "haan", lit: "bin", role: "Hilfsverb am Satzende" }
      ]
    },
    {
      id: "s13", category: "Essen & Unterwegs",
      pa: "ਮੈਨੂੰ ਪਾਣੀ ਚਾਹੀਦਾ ਹੈ", latin: "Mainnu paani chahida hai", de: "Ich brauche Wasser",
      grammarNote: "'ਚਾਹੀਦਾ ਹੈ' bedeutet 'wird gebraucht' und steht immer mit 'ਮੈਨੂੰ' (mir).",
      words: [
        { pa: "ਮੈਨੂੰ", latin: "mainnu", lit: "mir", role: "Dativ-Subjekt" },
        { pa: "ਪਾਣੀ", latin: "paani", lit: "Wasser", role: "Substantiv (gerolltes ਣ!)" },
        { pa: "ਚਾਹੀਦਾ", latin: "chahida", lit: "benötigt", role: "Modal-Konstruktion" },
        { pa: "ਹੈ", latin: "hai", lit: "ist", role: "Hilfsverb am Ende" }
      ]
    },
    {
      id: "s14", category: "Essen & Unterwegs",
      pa: "ਕਿਤਾਬ ਮੇਜ਼ ਤੇ ਪਈ ਹੈ", latin: "Kitaab mez te payi hai", de: "Das Buch liegt auf dem Tisch",
      grammarNote: "Noch eine Postposition: 'ਮੇਜ਼ ਤੇ' = 'Tisch auf' (= auf dem Tisch).",
      words: [
        { pa: "ਕਿਤਾਬ", latin: "kitaab", lit: "Buch", role: "Substantiv (weiblich)" },
        { pa: "ਮੇਜ਼", latin: "mez", lit: "Tisch", role: "Substantiv (mit ਜ਼ = z)" },
        { pa: "ਤੇ", latin: "te", lit: "auf", role: "Postposition (steht DANACH)" },
        { pa: "ਪਈ", latin: "payi", lit: "liegend", role: "Zustandsverb (weiblich wegen kitaab)" },
        { pa: "ਹੈ", latin: "hai", lit: "ist", role: "Hilfsverb" }
      ]
    },
    {
      id: "s15", category: "Malwai & Song-Vibe",
      pa: "ਦਿਲ ਦਾ ਨੀ ਮਾੜਾ", latin: "Dil da ni maada", de: "Kein schlechtes Herz / Im Herzen nicht schlecht",
      grammarNote: "Paradebeispiel für Malwai: 'ਨੀ' (ni) statt 'ਨਹੀਂ' (nahi), und 'ਦਾ' (da) = 'des / von'.",
      words: [
        { pa: "ਦਿਲ", latin: "dil", lit: "Herz", role: "Substantiv" },
        { pa: "ਦਾ", latin: "da", lit: "des / von", role: "Postposition (Genitiv, steht DANACH)" },
        { pa: "ਨੀ", latin: "ni", lit: "nicht", role: "Malwai-Kurzform von ਨਹੀਂ (nahi)" },
        { pa: "ਮਾੜਾ", latin: "maada", lit: "schlecht / schwach", role: "Adjektiv (mit geschnipptem ੜ)" }
      ]
    },
    {
      id: "s16", category: "Malwai & Song-Vibe",
      pa: "ਮੈਂ ਸੱਚ ਬੋਲਦਾ ਹਾਂ", paFemale: "ਮੈਂ ਸੱਚ ਬੋਲਦੀ ਹਾਂ",
      latin: "Main sach bolda haan", latinFemale: "Main sach boldi haan",
      de: "Ich sage die Wahrheit",
      grammarNote: "Häufiges Song-Motiv! 'ਸੱਚ' (sach) hat ein Addak (ੱ) für knackigen Druck auf das 'ch'.",
      words: [
        { pa: "ਮੈਂ", latin: "main", lit: "ich", role: "Subjekt" },
        { pa: "ਸੱਚ", latin: "sach", lit: "Wahrheit", role: "Objekt (mit Addak ੱ)" },
        { pa: "ਬੋਲਦਾ", paFemale: "ਬੋਲਦੀ", latin: "bolda", latinFemale: "boldi", lit: "sprechend", role: "Verb + Geschlecht" },
        { pa: "ਹਾਂ", latin: "haan", lit: "bin", role: "Hilfsverb" }
      ]
    },
    {
      id: "s17", category: "Malwai & Song-Vibe",
      pa: "ਸਾਨੂੰ ਕਿਸੇ ਦਾ ਡਰ ਨੀ", latin: "Saanu kise da darr ni", de: "Wir haben vor niemandem Angst",
      grammarNote: "'ਸਾਨੂੰ' = uns; 'ਕਿਸੇ ਦਾ' = irgendjemandes; 'ਡਰ' = Angst (mit Retroflex ਡ).",
      words: [
        { pa: "ਸਾਨੂੰ", latin: "saanu", lit: "uns", role: "Dativ-Pronomen" },
        { pa: "ਕਿਸੇ", latin: "kise", lit: "irgendjemandem", role: "Indefinitpronomen" },
        { pa: "ਦਾ", latin: "da", lit: "von", role: "Postposition" },
        { pa: "ਡਰ", latin: "darr", lit: "Angst", role: "Substantiv (Retroflex ਡ)" },
        { pa: "ਨੀ", latin: "ni", lit: "nicht", role: "Malwai-Verneinung" }
      ]
    },
    {
      id: "s18", category: "Malwai & Song-Vibe",
      pa: "ਸਾਡਾ ਵਕਤ ਜ਼ਰੂਰ ਆਊਗਾ", latin: "Saada waqt zaroor aauga", de: "Unsere Zeit wird sicher kommen",
      grammarNote: "Malwai-Zukunft! Statt Lehrbuch 'ਆਵੇਗਾ' (aavega) singt und spricht man 'ਆਊਗਾ' (aauga).",
      words: [
        { pa: "ਸਾਡਾ", latin: "saada", lit: "unser", role: "Possessivpronomen" },
        { pa: "ਵਕਤ", latin: "waqt", lit: "Zeit", role: "Substantiv (sehr häufig in Songs)" },
        { pa: "ਜ਼ਰੂਰ", latin: "zaroor", lit: "sicher / bestimmt", role: "Adverb (mit ਜ਼ = z)" },
        { pa: "ਆਊਗਾ", latin: "aauga", lit: "wird kommen", role: "Malwai-Futur (statt aavega)" }
      ]
    },
    {
      id: "s19", category: "Malwai & Song-Vibe",
      pa: "ਲੋਕ ਗੱਲਾਂ ਕਰਦੇ ਨੇ", latin: "Lok gallan karde ne", de: "Die Leute reden (über einen)",
      grammarNote: "'ਗੱਲ' = Sache/Wort, Plural 'ਗੱਲਾਂ' (gallan) = Gerede/Gespräche. 'ਨੇ' (ne) = gesprochene Form für 'ਹਨ' (sind).",
      words: [
        { pa: "ਲੋਕ", latin: "lok", lit: "Leute", role: "Subjekt Plural" },
        { pa: "ਗੱਲਾਂ", latin: "gallan", lit: "Gerede / Worte", role: "Objekt Plural" },
        { pa: "ਕਰਦੇ", latin: "karde", lit: "machend (Plural)", role: "Verb-Partizip" },
        { pa: "ਨੇ", latin: "ne", lit: "sind", role: "Gesprochenes Hilfsverb Plural" }
      ]
    },
    {
      id: "s20", category: "Malwai & Song-Vibe",
      pa: "ਮੈਂ ਆਵਦੇ ਰਾਹ ਤੇ ਚੱਲਦਾ ਹਾਂ", paFemale: "ਮੈਂ ਆਵਦੇ ਰਾਹ ਤੇ ਚੱਲਦੀ ਹਾਂ",
      latin: "Main aavde raah te chalda haan", latinFemale: "Main aavde raah te chaldi haan",
      de: "Ich gehe meinen eigenen Weg",
      grammarNote: "Echtes Theth Malwai: 'ਆਵਦੇ' (aavde) statt Lehrbuch 'ਆਪਣੇ' (apne = eigen)!",
      words: [
        { pa: "ਮੈਂ", latin: "main", lit: "ich", role: "Subjekt" },
        { pa: "ਆਵਦੇ", latin: "aavde", lit: "eigenen", role: "Malwai für 'apne'" },
        { pa: "ਰਾਹ", latin: "raah ↗", lit: "Weg / Pfad", role: "Substantiv (Hochton durch ਹ)" },
        { pa: "ਤੇ", latin: "te", lit: "auf", role: "Postposition" },
        { pa: "ਚੱਲਦਾ", paFemale: "ਚੱਲਦੀ", latin: "chalda", latinFemale: "chaldi", lit: "gehend", role: "Verb + Geschlecht" },
        { pa: "ਹਾਂ", latin: "haan", lit: "bin", role: "Hilfsverb" }
      ]
    }
  ],

  MALWAI_VOCAB: [
    { id: "v1", pa: "ਦਿਲ", latin: "dil", de: "Herz", tag: "Kernwort", example: "ਦਿਲ ਸਾਫ਼ ਹੈ (Das Herz ist rein)" },
    { id: "v2", pa: "ਯਾਰ", latin: "yaar", de: "enger Freund / Bro", tag: "Kernwort", example: "ਪੱਕੇ ਯਾਰ (loyale Freunde)" },
    { id: "v3", pa: "ਪਿੰਡ", latin: "pind", de: "Dorf / Heimatdorf", tag: "Kultur", example: "ਮੇਰਾ ਪਿੰਡ (mein Heimatdorf)" },
    { id: "v4", pa: "ਸੱਚ", latin: "sach", de: "Wahrheit", tag: "Kernwort", example: "ਸੱਚ ਬੋਲ (sag die Wahrheit)" },
    { id: "v5", pa: "ਗੱਲ", latin: "gall", de: "Sache / Wort / Punkt", tag: "Kernwort", example: "ਇੱਕ ਗੱਲ ਸੁਣ (hör mal eine Sache)" },
    { id: "v6", pa: "ਨਾਮ", latin: "naam", de: "Name / Ruf / Legende", tag: "Kernwort", example: "ਨਾਮ ਚੱਲਦਾ (der Name hat Gewicht)" },
    { id: "v7", pa: "ਮੌਤ", latin: "maut", de: "Tod", tag: "Song-Vibe", example: "ਮੌਤ ਦਾ ਡਰ ਨੀ (keine Angst vor dem Tod)" },
    { id: "v8", pa: "ਮਾੜਾ", latin: "maada", de: "schlecht / schwach", tag: "Malwai", example: "ਮਾੜਾ ਟਾਈਮ (schlechte Zeiten)" },
    { id: "v9", pa: "ਲੋਕ", latin: "lok", de: "Leute / Gesellschaft", tag: "Kernwort", example: "ਲੋਕ ਕੀ ਕਹਿਣਗੇ (was werden die Leute sagen)" },
    { id: "v10", pa: "ਡਰ", latin: "darr", de: "Angst", tag: "Song-Vibe", example: "ਡਰ ਨੀ ਲੱਗਦਾ (ich habe keine Angst)" },
    { id: "v11", pa: "ਅਣਖ", latin: "ankh", de: "Stolz / Ehre / Rückgrat", tag: "Song-Vibe", example: "ਅਣਖ ਨਾਲ ਜੀਣਾ (mit Ehre leben)" },
    { id: "v12", pa: "ਚੋਬਰ", latin: "chobar", de: "junger, starker Mann", tag: "Malwai", example: "ਪਿੰਡ ਦਾ ਚੋਬਰ (junger Mann aus dem Dorf)" },
    { id: "v13", pa: "ਵੈਰੀ", latin: "vairi", de: "Feind / Hater / Gegner", tag: "Song-Vibe", example: "ਵੈਰੀ ਸੜਦੇ ਨੇ (die Hater sind neidisch)" },
    { id: "v14", pa: "ਸ਼ੌਕ", latin: "shauk", de: "Leidenschaft / Stil / Hobby", tag: "Kultur", example: "ਵੱਡੇ ਸ਼ੌਕ (große Leidenschaften)" },
    { id: "v15", pa: "ਜ਼ਿੰਦਗੀ", latin: "zindagi", de: "Leben", tag: "Kernwort", example: "ਜ਼ਿੰਦਗੀ ਛੋਟੀ ਹੈ (das Leben ist kurz)" },
    { id: "v16", pa: "ਰੁਤਬਾ", latin: "rutba", de: "Status / Ansehen / Rang", tag: "Song-Vibe", example: "ਉੱਚਾ ਰੁਤਬਾ (hohes Ansehen)" },
    { id: "v17", pa: "ਹਿਸਾਬ", latin: "hisaab", de: "Rechnung / Maß / Art", tag: "Kernwort", example: "ਆਵਦੇ ਹਿਸਾਬ ਨਾਲ (auf eigene Art)" },
    { id: "v18", pa: "ਤਰੱਕੀ", latin: "tarakki", de: "Aufstieg / Fortschritt / Erfolg", tag: "Song-Vibe", example: "ਤਰੱਕੀ ਵੇਖ ਕੇ (wenn man den Aufstieg sieht)" },
    { id: "v19", pa: "ਫੁਕਰਾ", latin: "fukra", de: "Angeber / Blender", tag: "Slang", example: "ਫੁਕਰਾ ਬੰਦਾ (ein Blender)" },
    { id: "v20", pa: "ਰੀਸ", latin: "rees", de: "Nachahmung / Konkurrenz", tag: "Malwai", example: "ਕੋਈ ਰੀਸ ਨੀ (unvergleichlich)" },
    { id: "v21", pa: "ਬਾਈ", latin: "bai", de: "Bruder / Kumpel (Malwai)", tag: "Malwai", example: "ਹਾਂਜੀ ਬਾਈ (ja Bro)" },
    { id: "v22", pa: "ਆਲਾ", latin: "aala", de: "aus / mit / -er (Malwai für wala)", tag: "Malwai", example: "ਮੂਸੇ ਆਲਾ (der aus Moosa)" },
    { id: "v23", pa: "ਠੇਠ", latin: "theth", de: "echt / pur / unverfälscht", tag: "Malwai", example: "ਠੇਠ ਪੰਜਾਬੀ (pures, echtes Punjabi)" },
    { id: "v24", pa: "ਮਿੱਤਰਾਂ", latin: "mitran", de: "Freunde / wir (oft poetisch für 'ich')", tag: "Song-Vibe", example: "ਮਿੱਤਰਾਂ ਦਾ ਨਾਮ (mein/unser Name)" },
    { id: "v25", pa: "ਕੱਲਾ", latin: "kalla", de: "allein (Kurzform von ikalla)", tag: "Malwai", example: "ਕੱਲਾ ਹੀ ਕਾਫ਼ੀ (allein schon genug)" },
    { id: "v26", pa: "ਜ਼ੋਰ", latin: "zor", de: "Kraft / Macht / Druck", tag: "Song-Vibe", example: "ਪੂਰਾ ਜ਼ੋਰ ਲਾਉਣਾ (volle Kraft geben)" },
    { id: "v27", pa: "ਲਾਰਾ", latin: "laara", de: "leeres Versprechen / Ausrede", tag: "Slang", example: "ਲਾਰੇ ਨਾ ਲਾ (mach keine leeren Versprechen)" },
    { id: "v28", pa: "ਰੱਬ", latin: "rabb", de: "Gott / Schöpfer", tag: "Kultur", example: "ਰੱਬ ਰਾਖਾ (Gott schütze dich)" },
    { id: "v29", pa: "ਮਿਹਨਤ", latin: "mehnat", de: "harte Arbeit / Fleiß", tag: "Kernwort", example: "ਮਿਹਨਤ ਰੰਗ ਲਿਆਉਂਦੀ (harte Arbeit zahlt sich aus)" },
    { id: "v30", pa: "ਵਕਤ", latin: "waqt", de: "Zeit / Epoche", tag: "Kernwort", example: "ਵਕਤ ਬਦਲਦਾ ਹੈ (Zeiten ändern sich)" },
    { id: "v31", pa: "ਕਿਸਮਤ", latin: "kismat", de: "Schicksal / Glück", tag: "Kernwort", example: "ਕਿਸਮਤ ਦਾ ਖੇਲ (Spiel des Schicksals)" },
    { id: "v32", pa: "ਜਿਗਰ", latin: "jigar", de: "Mut / Herzblut (wörtl. Leber)", tag: "Song-Vibe", example: "ਜਿਗਰੇ ਆਲਾ (jemand mit echtem Mut)" },
    { id: "v33", pa: "ਸੋਚ", latin: "soch", de: "Denkweise / Mindset", tag: "Kernwort", example: "ਉੱਚੀ ਸੋਚ (hohes/weites Denken)" },
    { id: "v34", pa: "ਭਰੋਸਾ", latin: "bharosa", de: "Vertrauen", tag: "Kernwort", example: "ਰੱਬ ਤੇ ਭਰੋਸਾ (Vertrauen in Gott)" },
    { id: "v35", pa: "ਇੱਜ਼ਤ", latin: "izzat", de: "Respekt / Würde", tag: "Kultur", example: "ਇੱਜ਼ਤ ਕਮਾਉਣੀ (sich Respekt verdienen)" },
    { id: "v36", pa: "ਰਾਹ", latin: "raah ↗", de: "Weg / Pfad", tag: "Kernwort", example: "ਸਿੱਧਾ ਰਾਹ (der gerade Weg)" },
    { id: "v37", pa: "ਗੀਤ", latin: "geet", de: "Lied / Song", tag: "Kernwort", example: "ਨਵਾਂ ਗੀਤ (ein neuer Song)" },
    { id: "v38", pa: "ਬੋਲ", latin: "bol", de: "Worte / Lyrics / Versprechen", tag: "Song-Vibe", example: "ਗੀਤ ਦੇ ਬੋਲ (die Zeilen des Songs)" },
    { id: "v39", pa: "ਬੰਦਾ", latin: "banda", de: "Mensch / Typ / Kerl", tag: "Kernwort", example: "ਚੰਗਾ ਬੰਦਾ (ein guter Mensch)" },
    { id: "v40", pa: "ਸਿਰ", latin: "sir", de: "Kopf / Verantwortung", tag: "Kernwort", example: "ਸਿਰ ਉੱਚਾ (Kopf hoch / stolz)" }
  ],

  MALWAI_CHEATSHEET: [
    { standard: "ਤੁਹਾਡਾ (tuhada)", malwai: "ਥੋਡਾ (thoda)", de: "euer / dein (höflich)", tip: "In Malwa verschmelzen tu+ha fast immer zu th." },
    { standard: "ਭਾਈ (bhai)", malwai: "ਬਾਈ (bai)", de: "Bruder / Bro", tip: "Standard-Anrede in Malwa und fast jedem Song." },
    { standard: "ਵਾਲਾ (wala)", malwai: "ਆਲਾ (aala)", de: "der aus / der mit (-er)", tip: "Das w fällt weg: Moose Wala → Moose Aala." },
    { standard: "ਆਵੇਗਾ (aavega)", malwai: "ਆਊਗਾ (aauga)", de: "wird kommen", tip: "-vega wird im Malwai-Futur zu -uga verkürzt." },
    { standard: "ਮਿਲੇਗੀ (milegi)", malwai: "ਮਿਲੂਗੀ (milugi)", de: "wird bekommen / treffen", tip: "-egi wird im Malwai zu -ugi." },
    { standard: "ਆਪਣਾ (apna)", malwai: "ਆਵਦਾ (aavda)", de: "eigen", tip: "Eines der deutlichsten Malwai-Erkennungszeichen!" },
    { standard: "ਨਹੀਂ (nahi)", malwai: "ਨੀ (ni)", de: "nicht", tip: "Kurz und rhythmisch in Songs: 'dil da ni maada'." },
    { standard: "ਵਿੱਚ (vich)", malwai: "'ਚ ('ch)", de: "in", tip: "Wird direkt ans Wort gehängt: pind 'ch = im Dorf." },
    { standard: "ਕਿਵੇਂ (kiven)", malwai: "ਕਿੱਦਾਂ (kiddan)", de: "wie?", tip: "Alltags-Standard für 'Wie geht's?'" },
    { standard: "ਤੁਹਾਨੂੰ (tuhanu)", malwai: "ਥੋਨੂੰ (thonu)", de: "euch / Ihnen", tip: "Gleiche Verkürzung wie bei tuhada → thoda." },
    { standard: "ਕਰਦਾ ਹਾਂ (karda haan)", malwai: "ਕਰਦਾ ਆਂ (karda aan)", de: "ich mache", tip: "Das h in 'haan' fällt beim schnellen Sprechen weg." },
    { standard: "ਇਕੱਲਾ (ikalla)", malwai: "ਕੱਲਾ (kalla)", de: "allein", tip: "Das kurze i am Anfang wird verschluckt." }
  ],

  MINIMAL_PAIRS: [
    { id: "mp1", cat: "Behaucht vs. Unbehaucht", tip: "Halte die Hand vor den Mund: Bei ਖ (khal) spürst du einen klaren Luftstoß 💨.", a: { pa: "ਕਲ", latin: "kal", de: "morgen / gestern", markers: "→" }, b: { pa: "ਖਲ", latin: "khal", de: "Haut / Schale", markers: "💨" } },
    { id: "mp2", cat: "Mittelton vs. Tiefton", tip: "ਘਰ beginnt mit einem TIEFEN Ton (↘) wie ein tiefes 'k', NICHT wie ein deutsches 'g'!", a: { pa: "ਕਰ", latin: "kar", de: "tu / mach", markers: "→" }, b: { pa: "ਘਰ", latin: "ghar (k↘ar)", de: "Haus / Zuhause", markers: "↘" } },
    { id: "mp3", cat: "Behaucht vs. Unbehaucht", tip: "ਪ ist glatt und weich; ਫ (phul) explodiert mit Luft 💨.", a: { pa: "ਪੁਲ", latin: "pul", de: "Brücke", markers: "→" }, b: { pa: "ਫੁੱਲ", latin: "phull", de: "Blume", markers: "💨" } },
    { id: "mp4", cat: "Mittelton vs. Tiefton", tip: "ਘੋੜਾ startet tief (↘) und steigt leicht an – ein Klassiker für Töne!", a: { pa: "ਕੋੜਾ", latin: "koda", de: "Peitsche / bitter", markers: "→" }, b: { pa: "ਘੋੜਾ", latin: "ghoda (k↘oda)", de: "Pferd", markers: "↘" } },
    { id: "mp5", cat: "Mittelton vs. Hochton", tip: "Das ਹ am Wortende drückt den Ton von ਚਾ (chaa) hörbar nach OBEN (↗)!", a: { pa: "ਚਾ", latin: "chaa", de: "Vorfreude / Lust", markers: "→" }, b: { pa: "ਚਾਹ", latin: "chaah", de: "Tee / Chai", markers: "↗" } },
    { id: "mp6", cat: "Behaucht vs. Unbehaucht", tip: "Zunge an den Zähnen: ਤ ohne Luft, ਥ mit spürbarem Hauch 💨.", a: { pa: "ਤਲ", latin: "tal", de: "Boden / Fläche", markers: "→" }, b: { pa: "ਥਲ", latin: "thal", de: "Wüste / Land", markers: "💨" } },
    { id: "mp7", cat: "Behaucht vs. Unbehaucht", tip: "ਪਲ (Moment) ohne Luftstoß vs. ਫਲ (Frucht) mit Luftstoß 💨.", a: { pa: "ਪਲ", latin: "pal", de: "Moment / Augenblick", markers: "→" }, b: { pa: "ਫਲ", latin: "phal", de: "Frucht", markers: "💨" } },
    { id: "mp8", cat: "Mittelton vs. Tiefton", tip: "ਭਾਰ klingt am Anfang wie ein tiefes 'p↘aar', nicht wie ein weiches b.", a: { pa: "ਪਾਰ", latin: "paar", de: "jenseits / hinüber", markers: "→" }, b: { pa: "ਭਾਰ", latin: "bhaar (p↘aar)", de: "Gewicht / Last", markers: "↘" } },
    { id: "mp9", cat: "Mittelton vs. Tiefton", tip: "ਧਨ startet tief (t↘an) an den Zähnen.", a: { pa: "ਤਨ", latin: "tan", de: "Körper", markers: "→" }, b: { pa: "ਧਨ", latin: "dhan (t↘an)", de: "Reichtum / Geld", markers: "↘" } },
    { id: "mp10", cat: "Zahn-D vs. Retroflex-D", tip: "ਦ liegt weich an den Zähnen, ਡ rollt die Zungenspitze weit nach hinten!", a: { pa: "ਦਲ", latin: "dal", de: "Gruppe / Team", markers: "→" }, b: { pa: "ਡਰ", latin: "dar", de: "Angst", markers: "👅" } },
    { id: "mp11", cat: "Behaucht vs. Unbehaucht", tip: "ਕੰਨ ohne Luftstoß, ਖੰਡ mit Hauch 💨 beim K.", a: { pa: "ਕੰਨ", latin: "kann", de: "Ohr", markers: "→" }, b: { pa: "ਖੰਡ", latin: "khand", de: "Zucker", markers: "💨" } },
    { id: "mp12", cat: "Mittelton vs. Hochton", tip: "Das ਹ am Ende hebt die Stimme deutlich an (↗) – vergleiche ਕਾ mit ਕਾਹ!", a: { pa: "ਰਾ", latin: "raa", de: "Ton / Silbe", markers: "→" }, b: { pa: "ਰਾਹ", latin: "raah", de: "Weg / Pfad", markers: "↗" } },
    { id: "mp13", cat: "Mittelton vs. Tiefton", tip: "ਝੱਲ beginnt mit tiefem 'tsch↘' statt neutralem 'tsch'.", a: { pa: "ਚੱਲ", latin: "chall", de: "geh / los", markers: "→" }, b: { pa: "ਝੱਲ", latin: "jhall (ch↘all)", de: "ertrage / halte aus", markers: "↘" } },
    { id: "mp14", cat: "Kurz vs. Doppelt (Addak)", tip: "Das Addak (ੱ) hält den Konsonanten kurz fest – wie zwischen 'satt' und 'Saat'.", a: { pa: "ਪਤਾ", latin: "pata", de: "Adresse / Wissen", markers: "→" }, b: { pa: "ਪੱਤਾ", latin: "patta", de: "Blatt", markers: "⚡" } }
  ],

  MINI_DIALOGUES: [
    {
      id: "d1",
      title: "1. Begrüßung & Kennenlernen",
      level: "Level 0 • Alltag",
      lines: [
        { speaker: "A", pa: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਬਾਈ!", latin: "Sat Sri Akal bai!", de: "Hallo Bro!" },
        { speaker: "B", pa: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਜੀ, ਕਿੱਦਾਂ?", latin: "Sat Sri Akal ji, kiddan?", de: "Hallo, wie läuft's?" },
        { speaker: "A", pa: "ਵਧੀਆ ਬਾਈ! ਤੇਰਾ ਨਾਮ ਕੀ ਐ?", latin: "Vadiya bai! Tera naam ki ai?", de: "Super Bro! Wie heißt du?" },
        { speaker: "B", pa: "ਮੇਰਾ ਨਾਮ ਨਿਕੋ ਐ। ਮੈਂ ਜਰਮਨੀ ਤੋਂ ਹਾਂ।", latin: "Mera naam Niko ai. Main Germany ton haan.", de: "Mein Name ist Niko. Ich bin aus Deutschland." },
        { speaker: "A", pa: "ਵਾਹ! ਤੂੰ ਪੰਜਾਬੀ ਬੋਲਦਾ ਐਂ?", latin: "Waah! Tu Punjabi bolda ain?", de: "Wow! Du sprichst Punjabi?" },
        { speaker: "B", pa: "ਹਾਂਜੀ, ਮੈਂ ਹੌਲੀ-ਹੌਲੀ ਸਿੱਖ ਰਿਹਾ ਹਾਂ।", latin: "Haanji, main hauli-hauli sikh riha haan.", de: "Ja, ich lerne es langsam Schritt für Schritt." }
      ]
    },
    {
      id: "d2",
      title: "2. Chai bestellen",
      level: "Level 0 • Unterwegs",
      lines: [
        { speaker: "A", pa: "ਬਾਈ ਜੀ, ਦੋ ਕੱਪ ਚਾਹ ਦਿਓ।", latin: "Bai ji, do cup chaah deyo.", de: "Bruder, bitte zwei Tassen Chai." },
        { speaker: "B", pa: "ਠੀਕ ਐ ਜੀ, ਮਿੱਠਾ ਕਿੰਨਾ ਪਾਵਾਂ?", latin: "Theek ai ji, mitha kinna paavaan?", de: "Okay, wie viel Zucker soll rein?" },
        { speaker: "A", pa: "ਮਿੱਠਾ ਘੱਟ ਰੱਖਿਓ ਜੀ।", latin: "Mitha ghatt rakhyo ji.", de: "Bitte wenig Zucker." },
        { speaker: "B", pa: "ਨਾਲ ਕੁਝ ਖਾਣਾ ਐ?", latin: "Naal kujh khaana ai?", de: "Möchtest du etwas dazu essen?" },
        { speaker: "A", pa: "ਨਹੀਂ ਬਾਈ, ਬੱਸ ਚਾਹ ਹੀ ਚਾਹੀਦੀ ਐ।", latin: "Nahi bai, bass chaah hi chahidi ai.", de: "Nein Bro, ich brauche nur den Chai." },
        { speaker: "B", pa: "ਲਓ ਜੀ, ਗਰਮ-ਗਰਮ ਚਾਹ।", latin: "Lao ji, garam-garam chaah.", de: "Bitteschön, ganz heißer Chai." }
      ]
    },
    {
      id: "d3",
      title: "3. Über das Heimatdorf (Pind)",
      level: "Level 0 • Kultur",
      lines: [
        { speaker: "A", pa: "ਥੋਡਾ ਪਿੰਡ ਕਿਹੜਾ ਐ ਬਾਈ?", latin: "Thoda pind kehda ai bai?", de: "Welches ist dein Heimatdorf, Bro?" },
        { speaker: "B", pa: "ਮੇਰਾ ਪਿੰਡ ਮਾਲਵੇ ਵਿੱਚ ਐ।", latin: "Mera pind Malwe vich ai.", de: "Mein Dorf liegt in Malwa." },
        { speaker: "A", pa: "ਮਾਲਵੇ ਦੀ ਪੰਜਾਬੀ ਬਹੁਤ ਠੇਠ ਹੁੰਦੀ ਐ!", latin: "Malwe di Punjabi bahut theth hundi ai!", de: "Das Punjabi aus Malwa ist richtig echt/unverfälscht!" },
        { speaker: "B", pa: "ਹਾਂਜੀ, ਅਸੀਂ 'ਵਾਲਾ' ਨੂੰ 'ਆਲਾ' ਕਹਿੰਦੇ ਆਂ।", latin: "Haanji, asi 'wala' nu 'aala' kehnde aan.", de: "Ja genau, wir sagen 'aala' statt 'wala'." },
        { speaker: "A", pa: "ਹੁਣ ਮੈਨੂੰ ਗੀਤਾਂ ਦੇ ਬੋਲ ਸਮਝ ਆਉਂਦੇ ਨੇ!", latin: "Hun mainnu geetan de bol samajh aunde ne!", de: "Jetzt verstehe ich die Songzeilen!" },
        { speaker: "B", pa: "ਬਹੁਤ ਵਧੀਆ, ਮਿਹਨਤ ਜਾਰੀ ਰੱਖ!", latin: "Bahut vadiya, mehnat jaari rakh!", de: "Sehr stark, mach weiter mit der harten Arbeit!" }
      ]
    },
    {
      id: "d4",
      title: "4. Über Punjabi-Musik sprechen",
      level: "Level 0 • Musik & Malwai",
      lines: [
        { speaker: "A", pa: "ਤੈਨੂੰ ਪੰਜਾਬੀ ਗੀਤ ਪਸੰਦ ਨੇ?", latin: "Tainu Punjabi geet pasand ne?", de: "Magst du Punjabi-Songs?" },
        { speaker: "B", pa: "ਹਾਂਜੀ, ਮੈਨੂੰ ਸਿੱਧੂ ਦੇ ਗੀਤ ਬਹੁਤ ਪਸੰਦ ਨੇ।", latin: "Haanji, mainnu Sidhu de geet bahut pasand ne.", de: "Ja, ich mag Sidhus Songs richtig gerne." },
        { speaker: "A", pa: "ਉਹਦੇ ਬੋਲ ਬਹੁਤ ਸੱਚੇ ਤੇ ਡੂੰਘੇ ਨੇ।", latin: "Ohde bol bahut sache te doonghe ne.", de: "Seine Texte sind sehr wahrhaftig und tiefgründig." },
        { speaker: "B", pa: "ਮੈਂ ਹਰ ਰੋਜ਼ ਨਵੇਂ ਸ਼ਬਦ ਸਿੱਖਦਾ ਹਾਂ।", latin: "Main har roz nave shabad sikhda haan.", de: "Ich lerne jeden Tag neue Wörter." },
        { speaker: "A", pa: "ਥੋੜ੍ਹੇ ਟਾਈਮ 'ਚ ਤੂੰ ਸਭ ਸਮਝ ਜਾਏਂਗਾ!", latin: "Thode time 'ch tu sabh samajh jaayenga!", de: "In kurzer Zeit wirst du alles verstehen!" },
        { speaker: "B", pa: "ਧੰਨਵਾਦ ਬਾਈ, ਸਾਡਾ ਟਾਈਮ ਜ਼ਰੂਰ ਆਊਗਾ!", latin: "Dhanvaad bai, saada time zaroor aauga!", de: "Danke Bro, unsere Zeit wird sicher kommen!" }
      ]
    }
  ],

  SHADOWING_DRILLS: [
    {
      id: "sh1",
      pa: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਬਾਈ, ਸਭ ਠੀਕ ਐ?",
      latin: "Sat Sri Akal bai, sabh theek ai?",
      de: "Hallo Bro, alles gut?",
      focus: "Weiches 't' in Sat, natürlicher Malwai-Rhythmus am Ende ('ai').",
      breakdown: ["ਠੀਕ ਐ? (theek ai?)", "ਸਭ ਠੀਕ ਐ? (sabh theek ai?)", "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਬਾਈ (Sat Sri Akal bai)", "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਬਾਈ, ਸਭ ਠੀਕ ਐ?"]
    },
    {
      id: "sh2",
      pa: "ਦਿਲ ਦਾ ਨੀ ਮਾੜਾ, ਸੱਚ ਬੋਲਦਾ ਹਾਂ।",
      latin: "Dil da ni maada, sach bolda haan.",
      de: "Kein schlechtes Herz, ich sage die Wahrheit.",
      focus: "Geschnipptes 'ੜ' in maada und knackiges Doppel-ch in sach.",
      breakdown: ["ਬੋਲਦਾ ਹਾਂ (bolda haan)", "ਸੱਚ ਬੋਲਦਾ ਹਾਂ (sach bolda haan)", "ਦਿਲ ਦਾ ਨੀ ਮਾੜਾ (dil da ni maada)", "ਦਿਲ ਦਾ ਨੀ ਮਾੜਾ, ਸੱਚ ਬੋਲਦਾ ਹਾਂ।"]
    },
    {
      id: "sh3",
      pa: "ਮੈਂ ਘਰ ਜਾਂਦਾ ਹਾਂ, ਥੋੜ੍ਹਾ ਟਾਈਮ ਲੱਗੂਗਾ।",
      latin: "Main ghar jaanda haan, thoda time lagguga.",
      de: "Ich gehe nach Hause, es wird etwas dauern.",
      focus: "Tiefton bei ਘਰ (k↘ar) und Malwai-Zukunft lagguga.",
      breakdown: ["ਲੱਗੂਗਾ (lagguga)", "ਥੋੜ੍ਹਾ ਟਾਈਮ ਲੱਗੂਗਾ (thoda time lagguga)", "ਮੈਂ ਘਰ ਜਾਂਦਾ ਹਾਂ (main ghar jaanda haan)", "ਮੈਂ ਘਰ ਜਾਂਦਾ ਹਾਂ, ਥੋੜ੍ਹਾ ਟਾਈਮ ਲੱਗੂਗਾ।"]
    },
    {
      id: "sh4",
      pa: "ਸਾਨੂੰ ਕਿਸੇ ਦਾ ਡਰ ਨੀ, ਸਾਡਾ ਵਕਤ ਆਊਗਾ।",
      latin: "Saanu kise da darr ni, saada waqt aauga.",
      de: "Wir haben vor niemandem Angst, unsere Zeit wird kommen.",
      focus: "Zurückgerolltes ਡ in darr und langes oo in aauga.",
      breakdown: ["ਆਊਗਾ (aauga)", "ਸਾਡਾ ਵਕਤ ਆਊਗਾ (saada waqt aauga)", "ਸਾਨੂੰ ਕਿਸੇ ਦਾ ਡਰ ਨੀ (saanu kise da darr ni)", "ਸਾਨੂੰ ਕਿਸੇ ਦਾ ਡਰ ਨੀ, ਸਾਡਾ ਵਕਤ ਆਊਗਾ।"]
    },
    {
      id: "sh5",
      pa: "ਇੱਕ ਕੱਪ ਗਰਮ ਚਾਹ ਦਿਓ ਜੀ, ਮਿੱਠਾ ਘੱਟ ਰੱਖਿਓ।",
      latin: "Ik cup garam chaah deyo ji, mitha ghatt rakhyo.",
      de: "Bitte eine Tasse heißen Chai, mit wenig Zucker.",
      focus: "Hochton bei ਚਾਹ (↗) vs. Tiefton bei ਘੱਟ (k↘att)!",
      breakdown: ["ਘੱਟ ਰੱਖਿਓ (ghatt rakhyo)", "ਮਿੱਠਾ ਘੱਟ ਰੱਖਿਓ (mitha ghatt rakhyo)", "ਇੱਕ ਕੱਪ ਗਰਮ ਚਾਹ ਦਿਓ ਜੀ", "ਇੱਕ ਕੱਪ ਗਰਮ ਚਾਹ ਦਿਓ ਜੀ, ਮਿੱਠਾ ਘੱਟ ਰੱਖਿਓ।"]
    }
  ],

  CONFUSABLE_GROUPS: [
    { id: "cg1", title: "ਖ (kh) vs. ਥ (th)", chars: ["ਖ", "ਥ"], tip: "ਖ ist oben OFFEN (Luft entweicht), ਥ hat oben eine geschlossene Querlinie!" },
    { id: "cg2", title: "ਵ (v) vs. ਢ (ḍh↘)", chars: ["ਵ", "ਢ"], tip: "ਵ ist schlank und glatt; ਢ hat unten links eine kleine Schleife." },
    { id: "cg3", title: "ਮ (m) vs. ਸ (s)", chars: ["ਮ", "ਸ"], tip: "ਮ ist oben OFFEN, ਸ hat oben einen geschlossenen Deckel!" },
    { id: "cg4", title: "ਘ (gh↘) vs. ਪ (p)", chars: ["ਘ", "ਪ"], tip: "ਪ hat einen glatten Bogen; ਘ hat eine Delle/Welle in der Mitte (Tiefton ↘)." },
    { id: "cg5", title: "ਟ (ṭ) vs. ਠ (ṭh💨)", chars: ["ਟ", "ਠ"], tip: "ਟ ist offen wie eine gerollte Zunge, ਠ ist ein geschlossener Kreis voller Luft." },
    { id: "cg6", title: "ਦ (d) vs. ਢ (ḍh↘)", chars: ["ਦ", "ਢ"], tip: "ਦ hat nur einen einfachen Haken; ਢ ist breiter mit Schleife." }
  ]
};
