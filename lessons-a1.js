/* A1 dersleri.
   Bölüm (section) türleri: text, vocab, table, tip, mistake, examples
   grammar: true olan bölümler "Gramer" sayfasında da listelenir.
   Alıştırma türleri:
     mc     → çoktan seçmeli   { t, q, o:[seçenekler], a: doğru index, ex: açıklama }
     fill   → boşluk doldurma  { t, q: "… ___ …", a:[kabul edilen cevaplar], h: ipucu, ex }
     order  → cümle kurma      { t, w:[kelimeler], a:[doğru cümle(ler)], tr: Türkçesi }
     listen → dinle & yaz      { t, de: okunacak metin, a?:[kabul edilen], p?: talimat, tr }
     art    → artikel seçme    { t, n: isim, a: "der"|"die"|"das", tr } */
window.LESSONS = window.LESSONS || {};

/* ───────────────────────── 1. Alfabe ve telaffuz ───────────────────────── */
window.LESSONS["a1-01"] = {
  minutes: 20,
  goals: [
    "Almanca harflerin nasıl okunduğunu öğrenmek",
    "Türkçe'den farklı okunan harfleri tanımak (z, v, w, ei, ie, sch…)",
    "İsimlerin neden büyük harfle yazıldığını anlamak"
  ],
  intro:
    "Güzel haber: Almanca'nın okunuşu büyük ölçüde <b>yazıldığı gibidir</b> ve Türkçe'de de bulunan <b>ü</b> ve <b>ö</b> sesleri sana hiç zorluk çıkarmayacak. Bu derste sadece Türkçe'den <b>farklı</b> okunan harflere odaklanıyoruz. Her kelimenin yanındaki hoparlör düğmesine basarak dinleyebilirsin.",
  sections: [
    {
      type: "table",
      grammar: true,
      title: "Türkçe'den farklı okunan harfler",
      head: ["Yazılış", "Okunuş", "Örnek", "Anlamı"],
      rows: [
        ["z", "ts", "Zeit (tsayt)", "zaman"],
        ["v", "f", "Vater (fater)", "baba"],
        ["w", "v", "Wasser (vasır)", "su"],
        ["j", "y", "ja (ya)", "evet"],
        ["s + sesli harf", "z", "Sonne (zone)", "güneş"],
        ["ß", "ss", "Straße (ştrase)", "cadde"],
        ["sch", "ş", "Schule (şule)", "okul"],
        ["sp / st (kelime başında)", "şp / şt", "Sport (şport), Stadt (ştat)", "spor, şehir"],
        ["ei", "ay", "drei (dray)", "üç"],
        ["ie", "uzun i", "Liebe (li:be)", "aşk, sevgi"],
        ["eu / äu", "oy", "neu (noy), Häuser (hoyzır)", "yeni, evler"],
        ["ä", "e (açık)", "Käse (keze)", "peynir"],
        ["y", "ü", "Typ (tüp)", "tip"],
        ["qu", "kv", "Quelle (kvele)", "kaynak"]
      ],
      note: "Kelime sonundaki <b>-er</b> genellikle hafif bir \"a / ır\" gibi okunur: <i>Vater</i> → \"fatır\"."
    },
    {
      type: "text",
      grammar: true,
      title: "\"ch\" sesi: iki farklı okunuş",
      html:
        "<p><b>a, o, u, au</b> harflerinden sonra: gırtlaktan, kalın bir <b>\"h\"</b> (Türkçe'deki \"ıhlamur\"daki h'den daha sert): <i>Buch</i> (kitap), <i>acht</i> (sekiz), <i>auch</i> (de/da).</p>" +
        "<p><b>e, i, ä, ö, ü</b> harflerinden ve ünsüzlerden sonra: ince, yumuşak bir <b>\"h/ş\" arası</b> ses: <i>ich</i> (ben), <i>nicht</i> (değil), <i>Milch</i> (süt).</p>" +
        "<p>Ünlüden sonra gelen <b>h</b> okunmaz, sadece önündeki sesliyi uzatır: <i>Sohn</i> (oğul) → \"zo:n\".</p>"
    },
    {
      type: "vocab",
      title: "Dinle ve tekrar et",
      items: [
        { de: "Zeit", tr: "zaman" },
        { de: "Vater", tr: "baba" },
        { de: "Wasser", tr: "su" },
        { de: "Schule", tr: "okul" },
        { de: "Straße", tr: "cadde, sokak" },
        { de: "drei", tr: "üç" },
        { de: "Liebe", tr: "sevgi, aşk" },
        { de: "neu", tr: "yeni" },
        { de: "Buch", tr: "kitap" },
        { de: "ich", tr: "ben" },
        { de: "Käse", tr: "peynir" },
        { de: "Brötchen", tr: "küçük ekmek, poğaça" }
      ]
    },
    {
      type: "tip",
      title: "Türkçe ile karşılaştır",
      html:
        "<ul><li><b>ü, ö, ş(sch)</b> seslerini zaten biliyorsun. Pek çok öğrenci bunlarla zorlanır, sen zorlanmayacaksın.</li>" +
        "<li>Almanca'da <b>\"ı\" harfi yoktur</b>. <i>ich</i> kelimesi \"ıh\" değil, ince bir \"ih\" ile okunur.</li>" +
        "<li>Almanca'da <b>bütün isimler büyük harfle</b> başlar: <i>das Buch, die Schule, der Vater</i>. Bu sayede bir kelimenin isim olduğunu hemen anlarsın.</li></ul>"
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ <i>Zeit</i> → \"zeyt\" &nbsp; ✓ \"tsayt\" &nbsp;(z = ts, ei = ay)</p>" +
        "<p>✗ <i>Vater</i> → \"vater\" &nbsp; ✓ \"fatır\" &nbsp;(v = f)</p>" +
        "<p>✗ <i>Wien</i> → \"wien\" &nbsp; ✓ \"vi:n\" &nbsp;(w = v, ie = uzun i)</p>"
    }
  ],
  summary: [
    "z = <b>ts</b>, v = <b>f</b>, w = <b>v</b>, j = <b>y</b>, sch = <b>ş</b>.",
    "ei = <b>ay</b>, ie = <b>uzun i</b>, eu/äu = <b>oy</b>.",
    "Bütün isimler büyük harfle başlar."
  ],
  exercises: [
    { t: "mc", q: "\"Zeit\" (zaman) kelimesi nasıl okunur?", o: ["zeyt", "tsayt", "zayt", "tseyt"], a: 1, ex: "z = ts, ei = ay → tsayt." },
    { t: "mc", q: "\"Wasser\" (su) kelimesindeki W harfi nasıl okunur?", o: ["w (İngilizce gibi)", "v", "f"], a: 1, ex: "Almanca'da w harfi Türkçe'deki v gibi okunur." },
    { t: "mc", q: "\"Vater\" (baba) kelimesindeki V harfi nasıl okunur?", o: ["v", "f", "w"], a: 1, ex: "v çoğunlukla f gibi okunur: Vater → fatır." },
    { t: "mc", q: "\"ei\" harf grubu nasıl okunur?", o: ["ey", "ay", "i"], a: 1, ex: "ei = ay: drei (dray), mein (mayn)." },
    { t: "mc", q: "\"ie\" harf grubu nasıl okunur?", o: ["ie (ayrı ayrı)", "ay", "uzun i"], a: 2, ex: "ie = uzun i: Liebe (li:be), vier (fi:r)." },
    { t: "mc", q: "\"Schule\" kelimesinin başındaki ses hangisidir?", o: ["s", "ş", "sç"], a: 1, ex: "sch = ş → şule." },
    { t: "mc", q: "\"neu\" (yeni) nasıl okunur?", o: ["noy", "neu", "nev"], a: 0, ex: "eu = oy." },
    { t: "mc", q: "\"ß\" harfi hangi sesi verir?", o: ["b", "ss", "z"], a: 1, ex: "ß = keskin s (ss): Straße → ştrase." },
    { t: "mc", q: "Almanca'da hangi kelimeler her zaman büyük harfle başlar?", o: ["Fiiller", "İsimler", "Sıfatlar"], a: 1, ex: "Bütün isimler büyük harfle yazılır: das Buch, die Zeit." },
    { t: "listen", de: "drei", tr: "üç", p: "Duyduğun kelimeyi yaz." },
    { t: "listen", de: "Schule", tr: "okul", p: "Duyduğun kelimeyi yaz." }
  ]
};

/* ───────────────────────── 2. Selamlaşma ve tanışma ───────────────────────── */
window.LESSONS["a1-02"] = {
  minutes: 25,
  goals: [
    "Günün farklı saatlerinde selam vermek ve vedalaşmak",
    "Kendini tanıtmak: isim, memleket, yaşadığın yer",
    "\"du\" (sen) ile \"Sie\" (siz) arasındaki farkı bilmek"
  ],
  intro:
    "Almanca'da ilk konuşmalar hep aynı kalıplarla başlar. Bu dersteki cümleleri ezberlersen ilk gün kendini tanıtabilirsin. Türkçe'deki <b>sen / siz</b> ayrımı Almanca'da da aynen var: <b>du / Sie</b>.",
  sections: [
    {
      type: "vocab",
      title: "Selamlaşma ve vedalaşma",
      items: [
        { de: "Hallo!", tr: "Merhaba! (samimi)" },
        { de: "Guten Morgen!", tr: "Günaydın!" },
        { de: "Guten Tag!", tr: "İyi günler! / Merhaba! (resmî)" },
        { de: "Guten Abend!", tr: "İyi akşamlar!" },
        { de: "Gute Nacht!", tr: "İyi geceler! (yatmadan önce)" },
        { de: "Tschüss!", tr: "Hoşça kal! (samimi)" },
        { de: "Auf Wiedersehen!", tr: "Görüşmek üzere! (resmî)" },
        { de: "Wie geht's?", tr: "Nasılsın?" },
        { de: "Wie geht es Ihnen?", tr: "Nasılsınız? (resmî)" },
        { de: "Gut, danke!", tr: "İyiyim, teşekkürler!" },
        { de: "Danke!", tr: "Teşekkürler!" },
        { de: "Bitte!", tr: "Lütfen! / Rica ederim!" },
        { de: "Entschuldigung!", tr: "Affedersiniz! / Özür dilerim!" },
        { de: "Freut mich!", tr: "Memnun oldum!" }
      ]
    },
    {
      type: "table",
      grammar: true,
      title: "Kendini tanıtma kalıpları",
      head: ["Soru (du / Sie)", "Cevap", "Türkçesi"],
      rows: [
        ["Wie heißt du? / Wie heißen Sie?", "Ich heiße Ayşe.", "Adın ne? → Adım Ayşe."],
        ["Woher kommst du? / Woher kommen Sie?", "Ich komme aus der Türkei.", "Nerelisin? → Türkiye'denim."],
        ["Wo wohnst du? / Wo wohnen Sie?", "Ich wohne in Istanbul.", "Nerede oturuyorsun? → İstanbul'da oturuyorum."],
        ["Welche Sprachen sprichst du?", "Ich spreche Türkisch und ein bisschen Deutsch.", "Hangi dilleri konuşuyorsun? → Türkçe ve biraz Almanca."]
      ],
      note: "\"Mein Name ist Ayşe.\" (Benim adım Ayşe) da doğrudur ve biraz daha resmîdir."
    },
    {
      type: "text",
      grammar: true,
      title: "du mu, Sie mi?",
      html:
        "<p><b>du</b> = sen. Arkadaşlar, aile, çocuklar ve genelde gençler arasında kullanılır.</p>" +
        "<p><b>Sie</b> = siz (saygı). Tanımadığın yetişkinler, doktor, memur, öğretmen ve iş ortamında kullanılır. <b>Her zaman büyük S</b> ile yazılır.</p>" +
        "<p>Emin değilsen <b>Sie</b> kullan. Karşındaki kişi \"Wir können uns duzen\" (Sen diye konuşabiliriz) derse <b>du</b>'ya geçebilirsin.</p>"
    },
    {
      type: "examples",
      title: "Örnek diyalog",
      items: [
        { de: "Guten Tag! Ich heiße Mehmet. Wie heißen Sie?", tr: "İyi günler! Adım Mehmet. Sizin adınız ne?" },
        { de: "Ich heiße Anna Schmidt. Freut mich!", tr: "Adım Anna Schmidt. Memnun oldum!" },
        { de: "Woher kommen Sie?", tr: "Nerelisiniz?" },
        { de: "Ich komme aus der Türkei, aus Izmir.", tr: "Türkiye'denim, İzmir'den." },
        { de: "Und wo wohnen Sie jetzt?", tr: "Peki şimdi nerede oturuyorsunuz?" },
        { de: "Ich wohne jetzt in Köln.", tr: "Şimdi Köln'de oturuyorum." }
      ]
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ Ich komme aus Türkei. &nbsp; ✓ Ich komme aus <b>der</b> Türkei.<br><small>Türkei kelimesinin artikeli var (die Türkei), bu yüzden \"aus der\" denir. Deutschland gibi çoğu ülkede artikel yoktur: aus Deutschland.</small></p>" +
        "<p>✗ Doktora: \"Wie heißt du?\" &nbsp; ✓ \"Wie heißen Sie?\"</p>"
    }
  ],
  summary: [
    "Selam: <i>Hallo / Guten Tag</i>; veda: <i>Tschüss / Auf Wiedersehen</i>.",
    "Tanışma: <i>Ich heiße … Ich komme aus der Türkei. Ich wohne in …</i>",
    "<b>du</b> = sen, <b>Sie</b> = siz (resmî). Emin değilsen Sie."
  ],
  exercises: [
    { t: "mc", q: "Akşam bir mağazaya girerken nasıl selam verirsin?", o: ["Gute Nacht!", "Guten Abend!", "Guten Morgen!"], a: 1, ex: "Gute Nacht sadece yatmadan önce veda için kullanılır." },
    { t: "fill", q: "Ich ___ Ayşe.", a: ["heiße"], h: "Adım Ayşe.", ex: "heißen → ich heiße." },
    { t: "fill", q: "Ich komme aus ___ Türkei.", a: ["der"], h: "Türkiye'denim.", ex: "die Türkei → aus der Türkei." },
    { t: "mc", q: "Doktora adını sorarken hangisini kullanırsın?", o: ["Wie heißt du?", "Wie heißen Sie?"], a: 1, ex: "Resmî ortamda Sie kullanılır." },
    { t: "order", w: ["Ich", "wohne", "in", "Berlin"], a: ["Ich wohne in Berlin"], tr: "Berlin'de oturuyorum." },
    { t: "order", w: ["Woher", "kommen", "Sie"], a: ["Woher kommen Sie"], tr: "Nerelisiniz?" },
    { t: "mc", q: "\"Tschüss!\" ne demek?", o: ["Teşekkürler!", "Hoşça kal!", "Affedersiniz!"], a: 1, ex: "Tschüss = samimi veda. Resmî vedası: Auf Wiedersehen." },
    { t: "mc", q: "\"Gute Nacht!\" ne zaman söylenir?", o: ["Akşam birine rastlayınca", "Yatmaya giderken / gece vedalaşırken", "Sabah"], a: 1, ex: "Gute Nacht sadece vedalaşırken ya da yatmadan önce söylenir. Akşam selamı: Guten Abend." },
    { t: "fill", q: "Wie geht es ___? – Gut, danke!", a: ["Ihnen"], h: "Nasılsınız? (resmî)", ex: "Wie geht es Ihnen? = Nasılsınız?" },
    { t: "listen", de: "Freut mich!", tr: "Memnun oldum!", p: "Duyduğun ifadeyi yaz." },
    { t: "listen", de: "Ich spreche ein bisschen Deutsch.", tr: "Biraz Almanca konuşuyorum.", p: "Duyduğun cümleyi yaz." }
  ]
};

/* ───────────────────────── 3. Sayılar ───────────────────────── */
window.LESSONS["a1-03"] = {
  minutes: 25,
  goals: [
    "0'dan 100'e kadar saymak",
    "Yaşını söylemek ve sormak",
    "Fiyat sormak ve anlamak"
  ],
  intro:
    "Sayılar her yerde karşına çıkar: telefon numarası, fiyat, saat, adres. Almanca'daki en önemli kural: <b>21'den itibaren birler basamağı önce söylenir</b>. Yani 21 = \"bir ve yirmi\" (<i>einundzwanzig</i>).",
  sections: [
    {
      type: "vocab",
      title: "0 – 12",
      items: [
        { de: "null", tr: "0" }, { de: "eins", tr: "1" }, { de: "zwei", tr: "2" }, { de: "drei", tr: "3" },
        { de: "vier", tr: "4" }, { de: "fünf", tr: "5" }, { de: "sechs", tr: "6" }, { de: "sieben", tr: "7" },
        { de: "acht", tr: "8" }, { de: "neun", tr: "9" }, { de: "zehn", tr: "10" }, { de: "elf", tr: "11" },
        { de: "zwölf", tr: "12" }
      ]
    },
    {
      type: "table",
      grammar: true,
      title: "13 – 100",
      head: ["Sayı", "Almanca", "Not"],
      rows: [
        ["13", "dreizehn", "3 + 10"],
        ["16", "sechzehn", "sechs'teki s düşer!"],
        ["17", "siebzehn", "sieben'deki en düşer!"],
        ["20", "zwanzig", ""],
        ["21", "einundzwanzig", "bir-ve-yirmi"],
        ["30", "dreißig", "ß ile yazılır, -zig değil"],
        ["40", "vierzig", ""],
        ["50", "fünfzig", ""],
        ["60", "sechzig", ""],
        ["70", "siebzig", ""],
        ["80", "achtzig", ""],
        ["90", "neunzig", ""],
        ["100", "(ein)hundert", ""]
      ],
      note: "Kural: <b>birler + und + onlar</b> → 47 = sieben<b>und</b>vierzig, 85 = fünf<b>und</b>achtzig. Hepsi bitişik yazılır."
    },
    {
      type: "examples",
      title: "Günlük hayatta sayılar",
      items: [
        { de: "Wie alt bist du?", tr: "Kaç yaşındasın?" },
        { de: "Ich bin fünfundzwanzig Jahre alt.", tr: "25 yaşındayım." },
        { de: "Was kostet das?", tr: "Bu ne kadar?" },
        { de: "Das kostet drei Euro fünfzig.", tr: "3 euro 50 sent." },
        { de: "Wie ist deine Telefonnummer?", tr: "Telefon numaran ne?" }
      ]
    },
    {
      type: "tip",
      title: "İpucu",
      html:
        "<p>Telefonda <b>zwei</b> ile <b>drei</b> karışmasın diye Almanlar 2 için sık sık <b>zwo</b> der.</p>" +
        "<p>Sayıları ters söylemek ilk başta zor gelir. Alıştırma: gördüğün her plakayı ve fiyatı içinden Almanca oku.</p>"
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ zwanzigeins &nbsp; ✓ einundzwanzig</p>" +
        "<p>✗ sechszehn / siebenzehn &nbsp; ✓ sechzehn / siebzehn</p>" +
        "<p>✗ dreizig &nbsp; ✓ dreißig</p>"
    }
  ],
  summary: [
    "0–12 ezberlenir; 13–19: sayı + zehn (sechzehn, siebzehn).",
    "21'den sonra birler önce: <i>einundzwanzig</i> = bir-ve-yirmi.",
    "<i>Wie alt bist du? – Ich bin … Jahre alt.</i> / <i>Was kostet das?</i>"
  ],
  exercises: [
    { t: "mc", q: "47 nasıl söylenir?", o: ["vierzigsieben", "siebenundvierzig", "siebzigvier"], a: 1, ex: "Önce birler: sieben + und + vierzig." },
    { t: "mc", q: "\"sechzehn\" kaçtır?", o: ["6", "16", "60"], a: 1, ex: "sechs (6) + zehn (10) = sechzehn. sechs'teki s düşer." },
    { t: "mc", q: "30 hangisi?", o: ["dreizig", "dreißig", "dreizehn"], a: 1, ex: "dreizehn = 13." },
    { t: "fill", q: "23 = drei___zwanzig", a: ["und"], h: "Aradaki bağlaç", ex: "dreiundzwanzig" },
    { t: "fill", q: "Wie ___ bist du? – Ich bin 19.", a: ["alt"], h: "Kaç yaşındasın?", ex: "Yaş sorusu: Wie alt bist du? (Kaç yaşındasın?) Cevap: Ich bin … Jahre alt." },
    { t: "mc", q: "\"Ich bin dreißig Jahre alt.\" ne demek?", o: ["13 yaşındayım.", "30 yaşındayım.", "3 yıldır buradayım."], a: 1, ex: "dreißig = 30, Jahre alt = yaşında. (13 = dreizehn)" },
    { t: "order", w: ["Das", "kostet", "zwölf", "Euro"], a: ["Das kostet zwölf Euro"], tr: "Bu 12 euro." },
    { t: "order", w: ["Was", "kostet", "das"], a: ["Was kostet das"], tr: "Bu ne kadar?" },
    { t: "listen", de: "achtundfünfzig", a: ["58", "achtundfünfzig"], tr: "58", p: "Duyduğun sayıyı rakamla yaz." },
    { t: "listen", de: "einundsiebzig", a: ["71", "einundsiebzig"], tr: "71", p: "Duyduğun sayıyı rakamla yaz." },
    { t: "listen", de: "vierundneunzig", a: ["94", "vierundneunzig"], tr: "94", p: "Duyduğun sayıyı rakamla yaz." }
  ]
};

/* ───────────────────────── 4. Artikeller ───────────────────────── */
window.LESSONS["a1-04"] = {
  minutes: 30,
  goals: [
    "der / die / das ile isimlerin cinsiyetini anlamak",
    "Belirsiz artikel: ein / eine",
    "Çoğul yapmanın temel yolları"
  ],
  intro:
    "Türkçe'de isimlerin cinsiyeti yok, Almanca'da ise <b>her ismin bir cinsiyeti</b> var: eril (<b class='g-der'>der</b>), dişil (<b class='g-die'>die</b>), nötr (<b class='g-das'>das</b>). Cinsiyet çoğu zaman mantıkla tahmin edilemez, bu yüzden en önemli kural: <b>Her ismi artikeliyle birlikte öğren.</b> Bu sitede renkler hep aynı: <b class='g-der'>der mavi</b>, <b class='g-die'>die kırmızı</b>, <b class='g-das'>das yeşil</b>.",
  sections: [
    {
      type: "table",
      grammar: true,
      title: "Belirli ve belirsiz artikel",
      head: ["", "Belirli (the)", "Belirsiz (bir)", "Örnek"],
      rows: [
        ["Eril (maskulin)", "<b class='g-der'>der</b>", "ein", "der Tisch / ein Tisch"],
        ["Dişil (feminin)", "<b class='g-die'>die</b>", "eine", "die Lampe / eine Lampe"],
        ["Nötr (neutral)", "<b class='g-das'>das</b>", "ein", "das Buch / ein Buch"],
        ["Çoğul (Plural)", "<b class='g-die'>die</b>", "–", "die Bücher / Bücher"]
      ],
      note: "Çoğulda artikel <b>her zaman die</b>'dir, tekildeki cinsiyet ne olursa olsun."
    },
    {
      type: "table",
      grammar: true,
      title: "Tahmin etmeye yardımcı ekler",
      head: ["Ek / grup", "Artikel", "Örnek"],
      rows: [
        ["-ung, -heit, -keit, -schaft, -ion, -tät", "<b class='g-die'>die</b>", "die Zeitung, die Freiheit, die Station"],
        ["Çoğu -e ile biten isim", "<b class='g-die'>die</b>", "die Lampe, die Woche"],
        ["-chen, -lein (küçültme)", "<b class='g-das'>das</b>", "das Mädchen, das Brötchen"],
        ["-ment, -um", "<b class='g-das'>das</b>", "das Dokument, das Zentrum"],
        ["Günler, aylar, mevsimler", "<b class='g-der'>der</b>", "der Montag, der Mai, der Sommer"],
        ["-er (meslek/kişi), -ling, -ismus", "<b class='g-der'>der</b>", "der Lehrer, der Frühling"]
      ],
      note: "Bunlar kesin kural değil, ama tahminlerinin çoğunun doğru çıkmasını sağlar."
    },
    {
      type: "vocab",
      title: "Temel isimler (tekil → çoğul)",
      items: [
        { de: "der Mann", pl: "die Männer", tr: "adam" },
        { de: "die Frau", pl: "die Frauen", tr: "kadın" },
        { de: "das Kind", pl: "die Kinder", tr: "çocuk" },
        { de: "der Tisch", pl: "die Tische", tr: "masa" },
        { de: "die Tür", pl: "die Türen", tr: "kapı" },
        { de: "das Buch", pl: "die Bücher", tr: "kitap" },
        { de: "der Stuhl", pl: "die Stühle", tr: "sandalye" },
        { de: "die Lampe", pl: "die Lampen", tr: "lamba" },
        { de: "das Fenster", pl: "die Fenster", tr: "pencere" },
        { de: "der Apfel", pl: "die Äpfel", tr: "elma" },
        { de: "die Zeitung", pl: "die Zeitungen", tr: "gazete" },
        { de: "das Mädchen", pl: "die Mädchen", tr: "kız çocuk" },
        { de: "die Wohnung", pl: "die Wohnungen", tr: "daire, ev" },
        { de: "der Lehrer", pl: "die Lehrer", tr: "öğretmen" },
        { de: "das Auto", pl: "die Autos", tr: "araba" },
        { de: "die Stadt", pl: "die Städte", tr: "şehir" },
        { de: "der Tag", pl: "die Tage", tr: "gün" },
        { de: "das Haus", pl: "die Häuser", tr: "ev" }
      ]
    },
    {
      type: "table",
      grammar: true,
      title: "Çoğul nasıl yapılır?",
      head: ["Ek", "Örnek", "Genelde"],
      rows: [
        ["-(e)n", "die Frau → die Frauen", "dişil isimler"],
        ["-e (bazen ¨)", "der Tisch → die Tische, der Stuhl → die Stühle", "eril isimler"],
        ["-er (çoğu zaman ¨)", "das Kind → die Kinder, das Buch → die Bücher", "nötr isimler"],
        ["-s", "das Auto → die Autos", "yabancı kökenli kelimeler"],
        ["değişmez (bazen ¨)", "das Fenster → die Fenster, der Apfel → die Äpfel", "-er, -el, -en ile bitenler"]
      ],
      note: "Türkçe'deki tek bir <b>-ler/-lar</b> eki gibi kesin bir kural yok. Kelimeyi çoğuluyla birlikte öğrenmek en sağlam yoldur."
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ die Mädchen (tekil) &nbsp; ✓ <b class='g-das'>das</b> Mädchen &nbsp;<small>(-chen her zaman das)</small></p>" +
        "<p>✗ ein Lampe &nbsp; ✓ ein<b>e</b> Lampe</p>" +
        "<p>✗ die Buchs &nbsp; ✓ die Bücher <small>(çoğulu her zaman kelimeyle birlikte öğren)</small></p>"
    }
  ],
  summary: [
    "Her isim bir artikelle gelir: <b class='g-der'>der</b>, <b class='g-die'>die</b>, <b class='g-das'>das</b>.",
    "Belirsiz: ein (der, das), eine (die). Çoğulda hep <b>die</b>.",
    "İpucu: -ung, -heit, -keit → die; -chen → das. Çoğulu kelimeyle birlikte öğren."
  ],
  exercises: [
    { t: "art", n: "Tisch", a: "der", tr: "masa" },
    { t: "art", n: "Lampe", a: "die", tr: "lamba" },
    { t: "art", n: "Buch", a: "das", tr: "kitap" },
    { t: "art", n: "Zeitung", a: "die", tr: "gazete" },
    { t: "art", n: "Mädchen", a: "das", tr: "kız çocuk" },
    { t: "art", n: "Montag", a: "der", tr: "pazartesi" },
    { t: "art", n: "Wohnung", a: "die", tr: "daire" },
    { t: "mc", q: "___ Lampe ist neu. (bir lamba)", o: ["Ein", "Eine"], a: 1, ex: "die Lampe → eine Lampe." },
    { t: "fill", q: "Das ist ___ Buch. (bir)", a: ["ein"], h: "das Buch", ex: "das → ein." },
    { t: "mc", q: "Çoğul isimlerin belirli artikeli hangisidir?", o: ["der", "die", "das", "isme göre değişir"], a: 1, ex: "Çoğulda cinsiyet farkı kalmaz: her zaman die. der Tisch → die Tische." },
    { t: "mc", q: "\"das Kind\" kelimesinin çoğulu hangisi?", o: ["die Kinds", "die Kinder", "die Kinden"], a: 1, ex: "Nötr isimlerin çoğu -er ile çoğul yapar: das Kind → die Kinder." },
    { t: "mc", q: "\"Freiheit\" (özgürlük) kelimesinin artikeli büyük ihtimalle hangisi?", o: ["der", "die", "das"], a: 1, ex: "-heit ile biten isimler dişildir." }
  ]
};

/* ───────────────────────── 5. Fiil çekimi ───────────────────────── */
window.LESSONS["a1-05"] = {
  minutes: 30,
  goals: [
    "Şahıs zamirlerini öğrenmek (ich, du, er…)",
    "Düzenli fiilleri şimdiki zamanda çekmek",
    "En önemli iki fiil: sein (olmak) ve haben (sahip olmak)"
  ],
  intro:
    "Almanca'da fiiller, tıpkı Türkçe'deki gibi, <b>kişiye göre ek alır</b>: Türkçe'de çalış-<b>ıyorum</b>, çalış-<b>ıyorsun</b>; Almanca'da arbeit-<b>e</b>, arbeit-<b>est</b>. Bu yapıya zaten alışkınsın!",
  sections: [
    {
      type: "table",
      grammar: true,
      title: "Şahıs zamirleri ve düzenli fiil: wohnen (oturmak)",
      head: ["Zamir", "Türkçe", "Ek", "wohnen"],
      rows: [
        ["ich", "ben", "-e", "ich wohn<b>e</b>"],
        ["du", "sen", "-st", "du wohn<b>st</b>"],
        ["er / sie / es", "o (eril / dişil / nötr)", "-t", "er wohn<b>t</b>"],
        ["wir", "biz", "-en", "wir wohn<b>en</b>"],
        ["ihr", "siz (samimi, çoğul)", "-t", "ihr wohn<b>t</b>"],
        ["sie / Sie", "onlar / siz (resmî)", "-en", "sie wohn<b>en</b>"]
      ],
      note: "Kök + ek: <b>wohn</b>-en → kök \"wohn\". Kök <b>-t / -d</b> ile bitiyorsa araya e girer: du arbeit<b>e</b>st, er arbeit<b>e</b>t."
    },
    {
      type: "table",
      grammar: true,
      title: "sein (olmak) ve haben (sahip olmak) — düzensiz",
      head: ["", "sein", "haben"],
      rows: [
        ["ich", "bin", "habe"],
        ["du", "bist", "hast"],
        ["er / sie / es", "ist", "hat"],
        ["wir", "sind", "haben"],
        ["ihr", "seid", "habt"],
        ["sie / Sie", "sind", "haben"]
      ],
      note: "Bu iki fiil en çok kullanılan fiillerdir ve geçmiş zamanda da gerekecek. Tablonun tamamını ezberle."
    },
    {
      type: "tip",
      title: "Türkçe ile karşılaştır",
      html:
        "<ul><li>Türkçe'de \"Ben öğretmen<b>im</b>\" derken ek kullanırız. Almanca'da ayrı bir fiil gerekir: <i>Ich <b>bin</b> Lehrer.</i></li>" +
        "<li>Meslek söylerken artikel kullanılmaz: <i>Ich bin Lehrer.</i> (✗ ein Lehrer)</li>" +
        "<li>Almanca'da \"-iyor\" için ayrı bir zaman yok: <i>Ich arbeite</i> hem \"çalışırım\" hem \"çalışıyorum\" demektir.</li>" +
        "<li>\"Benim bir arabam var\" → <i>Ich <b>habe</b> ein Auto.</i> (Bende bir araba var.)</li></ul>"
    },
    {
      type: "vocab",
      title: "Sık kullanılan düzenli fiiller",
      items: [
        { de: "wohnen", tr: "oturmak, ikamet etmek" },
        { de: "arbeiten", tr: "çalışmak" },
        { de: "lernen", tr: "öğrenmek" },
        { de: "machen", tr: "yapmak" },
        { de: "spielen", tr: "oynamak" },
        { de: "kommen", tr: "gelmek" },
        { de: "trinken", tr: "içmek" },
        { de: "kochen", tr: "yemek pişirmek" },
        { de: "kaufen", tr: "satın almak" },
        { de: "sagen", tr: "söylemek" }
      ]
    },
    {
      type: "examples",
      title: "Örnek cümleler",
      items: [
        { de: "Ich lerne Deutsch.", tr: "Almanca öğreniyorum." },
        { de: "Du arbeitest viel.", tr: "Çok çalışıyorsun." },
        { de: "Sie ist Ärztin.", tr: "O (kadın) doktor." },
        { de: "Wir haben zwei Kinder.", tr: "İki çocuğumuz var." },
        { de: "Seid ihr müde?", tr: "Yorgun musunuz?" }
      ]
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ Ich bin arbeiten. &nbsp; ✓ Ich arbeite. <small>(\"çalışıyorum\" için sein kullanılmaz)</small></p>" +
        "<p>✗ Er haben ein Auto. &nbsp; ✓ Er <b>hat</b> ein Auto.</p>" +
        "<p>✗ Ich bin ein Student. &nbsp; ✓ Ich bin Student.</p>"
    }
  ],
  summary: [
    "Fiil kişiye göre ek alır: ich -e, du -st, er -t, wir -en, ihr -t, sie -en.",
    "<b>sein</b>: bin, bist, ist, sind, seid, sind. <b>haben</b>: habe, hast, hat…",
    "Almanca'da ayrı \"-iyor\" zamanı yok: <i>Ich arbeite</i> = çalışırım / çalışıyorum."
  ],
  exercises: [
    { t: "fill", q: "Du ___ in Ankara. (wohnen)", a: ["wohnst"], h: "Ankara'da oturuyorsun.", ex: "du → -st." },
    { t: "fill", q: "Wir ___ müde. (sein)", a: ["sind"], h: "Yorgunuz.", ex: "sein çekimi: wir sind (biz …-iz)." },
    { t: "fill", q: "Er ___ ein Auto. (haben)", a: ["hat"], h: "Onun bir arabası var.", ex: "haben düzensizdir: er/sie/es hat." },
    { t: "fill", q: "Ihr ___ Deutsch. (lernen)", a: ["lernt"], h: "Almanca öğreniyorsunuz.", ex: "ihr → -t eki: ihr lernt." },
    { t: "fill", q: "Sie ___ viel. (arbeiten) — o, kadın", a: ["arbeitet"], h: "O çok çalışıyor.", ex: "Kök -t ile bittiği için: arbeit-e-t." },
    { t: "fill", q: "Ich ___ Lehrerin. (sein)", a: ["bin"], h: "Ben öğretmenim.", ex: "sein: ich bin. Meslekte artikel yok: Ich bin Lehrerin." },
    { t: "mc", q: "\"Ben öğrenciyim\" hangisi?", o: ["Ich bin ein Student.", "Ich bin Student.", "Ich habe Student."], a: 1, ex: "Meslek ve statüde artikel kullanılmaz." },
    { t: "mc", q: "\"Şu an Almanca öğreniyorum\" hangisi?", o: ["Ich bin Deutsch lernen.", "Ich lerne jetzt Deutsch.", "Ich lernen jetzt Deutsch."], a: 1, ex: "Almanca'da ayrı bir \"-iyor\" zamanı yok: Ich lerne = öğrenirim / öğreniyorum. Fiil ich ile -e eki alır." },
    { t: "mc", q: "du ___? (sein)", o: ["bist", "ist", "bin"], a: 0, ex: "sein: du bist (sen …-sin)." },
    { t: "order", w: ["Wir", "haben", "zwei", "Kinder"], a: ["Wir haben zwei Kinder"], tr: "İki çocuğumuz var." },
    { t: "listen", de: "Ich bin müde.", tr: "Yorgunum.", p: "Duyduğun cümleyi yaz." }
  ]
};

/* ───────────────────────── 6. Cümle yapısı ve sorular ───────────────────────── */
window.LESSONS["a1-06"] = {
  minutes: 30,
  goals: [
    "Ana cümlede fiilin 2. pozisyon kuralını uygulamak",
    "W-soruları sormak (wer, was, wo…)",
    "Evet/hayır soruları kurmak"
  ],
  intro:
    "Türkçe'de fiil cümlenin <b>sonundadır</b>: \"Ben bugün sinemaya <b>gidiyorum</b>.\" Almanca ana cümlede ise çekimli fiil <b>her zaman 2. sıradadır</b>. Bu, Türkçe konuşanlar için en önemli alışkanlık değişikliği.",
  sections: [
    {
      type: "table",
      grammar: true,
      title: "Fiil 2. pozisyonda (Verb an Position 2)",
      head: ["1. pozisyon", "2. Fiil", "Geri kalan"],
      rows: [
        ["Ich", "<b>gehe</b>", "heute ins Kino."],
        ["Heute", "<b>gehe</b>", "ich ins Kino."],
        ["Ins Kino", "<b>gehe</b>", "ich heute."]
      ],
      note: "1. pozisyonda özne olmayan bir şey (heute, morgen, ins Kino…) varsa, <b>özne fiilden sonra gelir</b>: Heute <b>gehe ich</b>…"
    },
    {
      type: "table",
      grammar: true,
      title: "Soru kelimeleri (W-Fragen)",
      head: ["Almanca", "Türkçe", "Örnek"],
      rows: [
        ["wer", "kim", "Wer ist das?"],
        ["was", "ne", "Was machst du?"],
        ["wo", "nerede", "Wo wohnst du?"],
        ["woher", "nereden", "Woher kommst du?"],
        ["wohin", "nereye", "Wohin gehst du?"],
        ["wann", "ne zaman", "Wann kommst du?"],
        ["wie", "nasıl", "Wie heißt du?"],
        ["warum", "neden", "Warum lernst du Deutsch?"],
        ["wie viel", "ne kadar", "Wie viel kostet das?"]
      ],
      note: "Yapı: <b>Soru kelimesi + fiil + özne + …?</b>"
    },
    {
      type: "text",
      grammar: true,
      title: "Evet / hayır soruları",
      html:
        "<p>Türkçe'de soru için <b>mı/mi</b> ekini kullanırız. Almanca'da ise <b>fiil cümlenin başına geçer</b>:</p>" +
        "<p><i>Du sprichst Deutsch.</i> → <i><b>Sprichst</b> du Deutsch?</i> (Almanca konuşuyor musun?)</p>" +
        "<p><i>Sie kommen aus Izmir.</i> → <i><b>Kommen</b> Sie aus Izmir?</i></p>" +
        "<p>Cevap: <b>Ja</b> (evet), <b>Nein</b> (hayır).</p>"
    },
    {
      type: "examples",
      title: "Örnek cümleler",
      items: [
        { de: "Morgen arbeite ich nicht.", tr: "Yarın çalışmıyorum." },
        { de: "In Berlin wohnt meine Schwester.", tr: "Berlin'de kız kardeşim oturuyor." },
        { de: "Wo ist der Bahnhof?", tr: "Tren istasyonu nerede?" },
        { de: "Wann beginnt der Kurs?", tr: "Kurs ne zaman başlıyor?" },
        { de: "Hast du Zeit?", tr: "Vaktin var mı?" }
      ]
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ Heute ich gehe ins Kino. &nbsp; ✓ Heute <b>gehe ich</b> ins Kino.</p>" +
        "<p>✗ Ich heute ins Kino gehe. &nbsp; ✓ Ich <b>gehe</b> heute ins Kino. <small>(Türkçe gibi fiili sona koyma!)</small></p>" +
        "<p>✗ Du kommst aus Izmir? (sadece tonlamayla) → konuşmada olur ama doğru yapı: <b>Kommst du</b> aus Izmir?</p>"
    }
  ],
  summary: [
    "Ana cümlede çekimli fiil <b>2. sırada</b>: <i>Heute gehe ich…</i>",
    "W-sorusu: soru kelimesi + fiil + özne: <i>Wo wohnst du?</i>",
    "Evet/hayır sorusu: fiil başa: <i>Kommst du?</i>"
  ],
  exercises: [
    { t: "mc", q: "Hangisi doğru?", o: ["Morgen ich arbeite.", "Morgen arbeite ich.", "Morgen ich arbeiten."], a: 1, ex: "Fiil 2. pozisyonda, özne fiilden sonra." },
    { t: "order", w: ["Heute", "gehe", "ich", "ins", "Kino"], a: ["Heute gehe ich ins Kino", "Ich gehe heute ins Kino"], tr: "Bugün sinemaya gidiyorum." },
    { t: "mc", q: "\"Nerede oturuyorsun?\"", o: ["Wo wohnst du?", "Woher wohnst du?", "Wo du wohnst?"], a: 0, ex: "wo = nerede; soru kelimesinden sonra hemen fiil gelir: Wo wohnst du?" },
    { t: "fill", q: "___ kommst du? – Aus Bursa.", a: ["Woher"], h: "Nereden geliyorsun?", ex: "woher = nereden. Cevap aus ile başlıyorsa soru woher'dir." },
    { t: "fill", q: "___ heißt du? – Ich heiße Can.", a: ["Wie"], h: "Adın ne?", ex: "İsim sorarken wie (nasıl) kullanılır: Wie heißt du? (Kelimesi kelimesine: Nasıl adlandırılıyorsun?)" },
    { t: "order", w: ["Sprichst", "du", "Deutsch"], a: ["Sprichst du Deutsch"], tr: "Almanca konuşuyor musun?" },
    { t: "mc", q: "\"warum\" ne demek?", o: ["ne zaman", "neden", "nereye"], a: 1, ex: "warum = neden. (wann = ne zaman, wohin = nereye)" },
    { t: "fill", q: "___ kostet das? – Fünf Euro.", a: ["Was", "Wie viel"], h: "Bu ne kadar?", ex: "\"Was kostet das?\" ve \"Wie viel kostet das?\" ikisi de doğru." },
    { t: "order", w: ["Wann", "beginnt", "der", "Kurs"], a: ["Wann beginnt der Kurs"], tr: "Kurs ne zaman başlıyor?" },
    { t: "mc", q: "Evet/hayır sorusunda fiil nerede olur?", o: ["Başta", "İkinci sırada", "Sonda"], a: 0, ex: "Evet/hayır sorusunda Türkçe'deki mı/mi ekinin yerine fiil başa geçer: Kommst du?" },
    { t: "listen", de: "Wo ist der Bahnhof?", tr: "Tren istasyonu nerede?", p: "Duyduğun soruyu yaz." }
  ]
};

/* ───────────────────────── 7. Akkusativ, nicht & kein ───────────────────────── */
window.LESSONS["a1-07"] = {
  minutes: 35,
  goals: [
    "Akkusativ'i (-i hâli) tanımak: den, einen, keinen",
    "\"kein\" ile \"nicht\" arasındaki farkı bilmek",
    "Kökü değişen fiilleri çekmek (essen, nehmen, sprechen…)"
  ],
  intro:
    "Cümlede bir eylemden etkilenen nesneye Almanca'da <b>Akkusativ</b> denir. Türkçe'deki <b>-i hâline</b> benzer: \"Adam<b>ı</b> görüyorum\" → \"Ich sehe <b>den</b> Mann\". İyi haber: Akkusativ'de <b>sadece eril (der) isimler</b> değişir.",
  sections: [
    {
      type: "table",
      grammar: true,
      title: "Akkusativ: sadece der değişir",
      head: ["", "Nominativ (özne)", "Akkusativ (nesne)"],
      rows: [
        ["<span class='g-der'>der</span> Mann", "der / ein / kein", "<b>den / einen / keinen</b>"],
        ["<span class='g-die'>die</span> Frau", "die / eine / keine", "die / eine / keine"],
        ["<span class='g-das'>das</span> Kind", "das / ein / kein", "das / ein / kein"],
        ["Çoğul", "die / – / keine", "die / – / keine"]
      ],
      note: "Akkusativ alan sık fiiller: <i>haben, brauchen, kaufen, essen, trinken, sehen, nehmen, suchen, möchten</i>."
    },
    {
      type: "tip",
      title: "Türkçe ile karşılaştır",
      html:
        "<ul><li>Türkçe'de belirsiz nesne ek almaz: \"Bir elma yiyorum.\" Almanca'da ise eril nesne <b>ein</b> ile de değişir: <i>Ich esse <b>einen</b> Apfel.</i></li>" +
        "<li>Soru sorarak bul: <b>Wen? / Was?</b> (Kimi? / Neyi?) sorusunun cevabı Akkusativ'dir.</li></ul>"
    },
    {
      type: "table",
      grammar: true,
      title: "kein mi, nicht mi?",
      head: ["Ne zaman?", "Kullan", "Örnek"],
      rows: [
        ["Artikelsiz ya da ein/eine'li isim", "kein", "Ich habe <b>kein</b> Auto. Wir haben <b>keine</b> Zeit."],
        ["Fiil", "nicht", "Ich arbeite heute <b>nicht</b>."],
        ["Sıfat", "nicht", "Das ist <b>nicht</b> gut."],
        ["der/die/das'lı (belirli) isim", "nicht", "Ich sehe den Mann <b>nicht</b>."]
      ],
      note: "kein, ein gibi çekilir: kein / keine / keinen. Türkçe'deki \"yok\" ve \"değil\" ayrımına benzer: \"Arabam <b>yok</b>\" → kein, \"İyi <b>değil</b>\" → nicht."
    },
    {
      type: "table",
      grammar: true,
      title: "Kökü değişen fiiller (sadece du ve er/sie/es)",
      head: ["Mastar", "ich", "du", "er / sie / es"],
      rows: [
        ["essen (yemek)", "esse", "<b>isst</b>", "<b>isst</b>"],
        ["nehmen (almak)", "nehme", "<b>nimmst</b>", "<b>nimmt</b>"],
        ["sprechen (konuşmak)", "spreche", "<b>sprichst</b>", "<b>spricht</b>"],
        ["sehen (görmek)", "sehe", "<b>siehst</b>", "<b>sieht</b>"],
        ["fahren (gitmek, sürmek)", "fahre", "<b>fährst</b>", "<b>fährt</b>"],
        ["schlafen (uyumak)", "schlafe", "<b>schläfst</b>", "<b>schläft</b>"]
      ],
      note: "wir, ihr, sie/Sie formları düzenlidir: wir essen, ihr esst, sie essen."
    },
    {
      type: "vocab",
      title: "Yiyecek ve içecek",
      items: [
        { de: "der Kaffee", tr: "kahve" },
        { de: "der Tee", tr: "çay" },
        { de: "das Wasser", tr: "su" },
        { de: "die Milch", tr: "süt" },
        { de: "das Brot", pl: "die Brote", tr: "ekmek" },
        { de: "der Käse", tr: "peynir" },
        { de: "das Ei", pl: "die Eier", tr: "yumurta" },
        { de: "die Tomate", pl: "die Tomaten", tr: "domates" },
        { de: "das Fleisch", tr: "et" },
        { de: "der Fisch", pl: "die Fische", tr: "balık" },
        { de: "der Reis", tr: "pirinç, pilav" },
        { de: "die Suppe", pl: "die Suppen", tr: "çorba" },
        { de: "brauchen", tr: "ihtiyacı olmak" },
        { de: "Ich möchte …", tr: "… istiyorum (kibar)" }
      ]
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ Ich sehe der Mann. &nbsp; ✓ Ich sehe <b>den</b> Mann.</p>" +
        "<p>✗ Ich habe nicht Auto. &nbsp; ✓ Ich habe <b>kein</b> Auto.</p>" +
        "<p>✗ Er esst. &nbsp; ✓ Er <b>isst</b>.</p>"
    }
  ],
  summary: [
    "Nesne (Akkusativ): sadece eril değişir: der → <b>den</b>, ein → <b>einen</b>.",
    "İsim olumsuzlanırken <b>kein</b>, geri kalan her şeyde <b>nicht</b>.",
    "Bazı fiillerin kökü değişir: du isst, du sprichst, du fährst."
  ],
  exercises: [
    { t: "fill", q: "Ich habe ___ Bruder.", a: ["einen"], h: "Bir erkek kardeşim var. (der Bruder)", ex: "Eril + Akkusativ: ein → einen." },
    { t: "fill", q: "Ich kaufe ___ Tisch.", a: ["den"], h: "Masayı satın alıyorum. (der Tisch)", ex: "der Tisch nesne olunca der → den olur (Akkusativ)." },
    { t: "mc", q: "Ich sehe ___ Frau.", o: ["die", "den", "der"], a: 0, ex: "Dişil isimler Akkusativ'de değişmez." },
    { t: "mc", q: "Arabam yok: Ich habe ___ Auto.", o: ["nicht", "kein", "keinen"], a: 1, ex: "das Auto → kein Auto." },
    { t: "mc", q: "Bugün çalışmıyorum: Ich arbeite heute ___.", o: ["kein", "nicht"], a: 1, ex: "Fiil olumsuzlanıyor → nicht." },
    { t: "fill", q: "Wir haben ___ Zeit.", a: ["keine"], h: "Vaktimiz yok. (die Zeit)", ex: "die Zeit dişil → keine Zeit. İsmi olumsuzlarken kein kullanılır." },
    { t: "fill", q: "Er ___ Brot. (essen)", a: ["isst"], h: "O ekmek yiyor.", ex: "essen kökü değişir: du isst, er isst." },
    { t: "fill", q: "___ du Deutsch? (sprechen)", a: ["Sprichst"], h: "Almanca konuşuyor musun?", ex: "sprechen kökü değişir: du sprichst. Soruda fiil başa geçer." },
    { t: "mc", q: "Brauchst du ___ Stuhl?", o: ["ein", "einen", "eine"], a: 1, ex: "der Stuhl → einen Stuhl." },
    { t: "order", w: ["Ich", "möchte", "einen", "Kaffee"], a: ["Ich möchte einen Kaffee"], tr: "Bir kahve istiyorum." },
    { t: "order", w: ["Ich", "trinke", "keinen", "Tee"], a: ["Ich trinke keinen Tee"], tr: "Çay içmiyorum." },
    { t: "listen", de: "Ich esse keinen Fisch.", tr: "Balık yemiyorum.", p: "Duyduğun cümleyi yaz." }
  ]
};

/* ───────────────────────── 8. Saat ve ayrılabilen fiiller ───────────────────────── */
window.LESSONS["a1-08"] = {
  minutes: 35,
  goals: [
    "Saati sormak ve söylemek (resmî ve günlük)",
    "Günler: am Montag, um 8 Uhr",
    "Ayrılabilen fiillerle günlük rutini anlatmak"
  ],
  intro:
    "Saat söylemenin iki yolu var: resmî (tren, televizyon, randevu) ve günlük konuşma. Türkçe konuşanların en çok yanıldığı nokta: <b>halb neun</b> \"dokuz buçuk\" değil, <b>sekiz buçuk</b> demektir (dokuza yarım saat var).",
  sections: [
    {
      type: "table",
      grammar: true,
      title: "Wie spät ist es? (Saat kaç?)",
      head: ["Saat", "Resmî", "Günlük konuşma"],
      rows: [
        ["8:00", "acht Uhr", "acht"],
        ["8:10", "acht Uhr zehn", "zehn nach acht"],
        ["8:15", "acht Uhr fünfzehn", "Viertel nach acht"],
        ["8:30", "acht Uhr dreißig", "<b>halb neun</b>"],
        ["8:45", "acht Uhr fünfundvierzig", "Viertel vor neun"],
        ["8:50", "acht Uhr fünfzig", "zehn vor neun"],
        ["20:00", "zwanzig Uhr", "acht (abends)"]
      ],
      note: "nach = geçiyor, vor = var, Viertel = çeyrek, halb = yarım (bir <b>sonraki</b> saate)."
    },
    {
      type: "text",
      grammar: true,
      title: "um, am, von … bis",
      html:
        "<p><b>um</b> + saat: <i>Der Kurs beginnt <b>um</b> neun Uhr.</i> (Kurs saat dokuzda başlıyor.)</p>" +
        "<p><b>am</b> + gün / günün bölümü: <i><b>am</b> Montag, <b>am</b> Wochenende, <b>am</b> Abend</i> (ama: <i>in der Nacht</i>).</p>" +
        "<p><b>von … bis</b>: <i>Ich arbeite <b>von</b> acht <b>bis</b> fünf.</i> (Sekizden beşe kadar çalışıyorum.)</p>"
    },
    {
      type: "vocab",
      title: "Günler",
      items: [
        { de: "der Montag", tr: "pazartesi" },
        { de: "der Dienstag", tr: "salı" },
        { de: "der Mittwoch", tr: "çarşamba" },
        { de: "der Donnerstag", tr: "perşembe" },
        { de: "der Freitag", tr: "cuma" },
        { de: "der Samstag", tr: "cumartesi" },
        { de: "der Sonntag", tr: "pazar" },
        { de: "das Wochenende", tr: "hafta sonu" }
      ]
    },
    {
      type: "table",
      grammar: true,
      title: "Ayrılabilen fiiller (trennbare Verben)",
      head: ["Mastar", "Cümlede", "Türkçesi"],
      rows: [
        ["<b>auf</b>stehen", "Ich stehe um sieben Uhr <b>auf</b>.", "Saat yedide kalkıyorum."],
        ["<b>an</b>rufen", "Ich rufe dich morgen <b>an</b>.", "Seni yarın arayacağım."],
        ["<b>ein</b>kaufen", "Wir kaufen am Samstag <b>ein</b>.", "Cumartesi alışveriş yapıyoruz."],
        ["<b>fern</b>sehen", "Er sieht am Abend <b>fern</b>.", "Akşam televizyon izliyor."],
        ["<b>an</b>fangen", "Der Film fängt um acht <b>an</b>.", "Film sekizde başlıyor."],
        ["<b>mit</b>kommen", "Kommst du <b>mit</b>?", "Sen de geliyor musun?"]
      ],
      note: "Çekimli fiil 2. pozisyonda kalır, ön ek (auf, an, ein…) <b>cümlenin en sonuna</b> gider. Ön ek vurgulu okunur: <b>AUF</b>stehen."
    },
    {
      type: "tip",
      title: "Türkçe ile karşılaştır",
      html:
        "<ul><li>\"Sekiz buçuk\" = <b>halb neun</b>. Almanlar bir sonraki saate göre düşünür: dokuzun yarısı.</li>" +
        "<li>Ayrılabilen fiilin ön eki sona gider. Türkçe'de fiil zaten sondadır, bu yüzden bu yapı sana sandığından daha tanıdık gelecek.</li></ul>"
    },
    {
      type: "examples",
      title: "Bir günüm",
      items: [
        { de: "Ich stehe um halb sieben auf.", tr: "Altı buçukta kalkıyorum." },
        { de: "Von neun bis fünf arbeite ich.", tr: "Dokuzdan beşe kadar çalışıyorum." },
        { de: "Am Abend kaufe ich ein.", tr: "Akşam alışveriş yapıyorum." },
        { de: "Um zehn Uhr sehe ich fern.", tr: "Saat onda televizyon izliyorum." }
      ]
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ 8:30 = halb acht &nbsp; ✓ 8:30 = <b>halb neun</b></p>" +
        "<p>✗ Ich aufstehe um sieben. &nbsp; ✓ Ich <b>stehe</b> um sieben <b>auf</b>.</p>" +
        "<p>✗ am acht Uhr &nbsp; ✓ <b>um</b> acht Uhr &nbsp;·&nbsp; ✗ um Montag &nbsp; ✓ <b>am</b> Montag</p>"
    }
  ],
  summary: [
    "<b>halb neun</b> = 8:30 (dokuza yarım var).",
    "<b>um</b> + saat, <b>am</b> + gün.",
    "Ayrılabilen fiil: ön ek sona gider: <i>Ich stehe um 7 auf.</i>"
  ],
  exercises: [
    { t: "mc", q: "\"halb neun\" saat kaç?", o: ["9:30", "8:30", "9:00"], a: 1, ex: "halb neun = dokuza yarım saat var = 8:30." },
    { t: "mc", q: "\"Viertel nach drei\" saat kaç?", o: ["3:15", "2:45", "3:45"], a: 0, ex: "Viertel nach = çeyrek geçiyor: 3:15." },
    { t: "mc", q: "\"Viertel vor zwölf\" saat kaç?", o: ["12:15", "11:45", "12:45"], a: 1, ex: "Viertel vor = çeyrek var: 12'ye çeyrek var = 11:45." },
    { t: "fill", q: "Ich stehe um sieben Uhr ___.", a: ["auf"], h: "Saat yedide kalkıyorum.", ex: "aufstehen ayrılabilen fiil: auf cümlenin sonuna gider." },
    { t: "fill", q: "Wir kaufen am Samstag ___.", a: ["ein"], h: "Cumartesi alışveriş yapıyoruz.", ex: "einkaufen ayrılabilen fiil: ein cümlenin sonuna gider." },
    { t: "fill", q: "___ Montag habe ich Deutschkurs.", a: ["Am"], h: "Pazartesi Almanca kursum var.", ex: "Günlerle am kullanılır: am Montag. Saatle um: um neun Uhr." },
    { t: "fill", q: "Der Kurs beginnt ___ neun Uhr.", a: ["um"], h: "Kurs saat dokuzda başlıyor.", ex: "Saatle um kullanılır: um neun Uhr." },
    { t: "fill", q: "Der Film ___ um acht Uhr an. (anfangen)", a: ["fängt"], h: "Film sekizde başlıyor.", ex: "anfangen kökü değişir: er fängt … an." },
    { t: "order", w: ["Ich", "rufe", "dich", "morgen", "an"], a: ["Ich rufe dich morgen an"], tr: "Seni yarın arayacağım." },
    { t: "order", w: ["Wann", "stehst", "du", "auf"], a: ["Wann stehst du auf"], tr: "Ne zaman kalkıyorsun?" },
    { t: "mc", q: "\"fernsehen\" ne demek?", o: ["uzağa bakmak", "televizyon izlemek", "telefon etmek"], a: 1, ex: "fern (uzak) + sehen (görmek) = televizyon izlemek. Ayrılabilir: Er sieht fern." },
    { t: "listen", de: "Es ist halb drei.", tr: "Saat iki buçuk.", p: "Duyduğun cümleyi yaz." }
  ]
};

/* ───────────────────────── 9. Modal fiiller ───────────────────────── */
window.LESSONS["a1-09"] = {
  minutes: 35,
  goals: [
    "können, müssen, wollen, möchten, dürfen, sollen fiillerini çekmek",
    "Modal fiilli cümle kurmak: ikinci fiil sona gider",
    "\"muss nicht\" ile \"darf nicht\" farkını bilmek"
  ],
  intro:
    "Türkçe'de yeterlilik ya da zorunluluk tek kelimede ek olarak gelir: yüz<b>ebilirim</b>, git<b>meliyim</b>. Almanca'da bunun için ayrı bir <b>modal fiil</b> kullanılır, asıl fiil ise mastar hâlinde <b>cümlenin sonuna</b> gider: <i>Ich <b>kann</b> gut <b>schwimmen</b>.</i>",
  sections: [
    {
      type: "table",
      grammar: true,
      title: "Anlamlar",
      head: ["Modal fiil", "Türkçesi", "Örnek"],
      rows: [
        ["können", "-ebilmek (yetenek, imkân)", "Ich kann Deutsch sprechen."],
        ["müssen", "-mek zorunda olmak", "Ich muss heute arbeiten."],
        ["wollen", "istemek (kararlı)", "Ich will Arzt werden."],
        ["möchten", "istemek (kibar)", "Ich möchte einen Tee trinken."],
        ["dürfen", "izinli olmak, -ebilmek (izin)", "Darf ich hier parken?"],
        ["sollen", "-meli (başkasının isteği, tavsiye)", "Der Arzt sagt, ich soll mehr schlafen."]
      ]
    },
    {
      type: "table",
      grammar: true,
      title: "Çekim",
      head: ["", "können", "müssen", "wollen", "dürfen", "sollen", "möchten"],
      rows: [
        ["ich", "kann", "muss", "will", "darf", "soll", "möchte"],
        ["du", "kannst", "musst", "willst", "darfst", "sollst", "möchtest"],
        ["er / sie / es", "kann", "muss", "will", "darf", "soll", "möchte"],
        ["wir", "können", "müssen", "wollen", "dürfen", "sollen", "möchten"],
        ["ihr", "könnt", "müsst", "wollt", "dürft", "sollt", "möchtet"],
        ["sie / Sie", "können", "müssen", "wollen", "dürfen", "sollen", "möchten"]
      ],
      note: "Dikkat: <b>ich</b> ve <b>er/sie/es</b> formları aynıdır ve ek almaz: ich kann, er kann."
    },
    {
      type: "table",
      grammar: true,
      title: "Cümle yapısı: modal fiil 2., mastar sonda",
      head: ["1. pozisyon", "Modal fiil", "Orta alan", "Mastar (sonda)"],
      rows: [
        ["Ich", "<b>kann</b>", "gut", "<b>schwimmen</b>."],
        ["Heute", "<b>muss</b>", "ich lange", "<b>arbeiten</b>."],
        ["–", "<b>Willst</b>", "du Deutsch", "<b>lernen</b>?"],
        ["Hier", "<b>darf</b>", "man nicht", "<b>rauchen</b>."]
      ],
      note: "<b>man</b> = genel özne (\"insan\", \"biri\"): <i>Hier darf man nicht rauchen.</i> = Burada sigara içilmez."
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p><b>Du musst nicht kommen</b> = Gelmek <b>zorunda değilsin</b>. (\"Gelmemelisin\" değil!)<br><b>Du darfst nicht kommen</b> = Gelmen <b>yasak</b> / gelemezsin.</p>" +
        "<p>✗ Ich muss zu arbeiten. &nbsp; ✓ Ich muss arbeiten. <small>(modal fiilden sonra zu yok)</small></p>" +
        "<p>✗ Er kannt. &nbsp; ✓ Er <b>kann</b>.</p>"
    }
  ],
  summary: [
    "Modal fiil 2. sırada, asıl fiil mastar hâlinde <b>sonda</b>: <i>Ich kann gut schwimmen.</i>",
    "ich ve er formları aynı: ich kann, er kann.",
    "<b>muss nicht</b> = zorunda değil; <b>darf nicht</b> = yasak."
  ],
  exercises: [
    { t: "fill", q: "Ich ___ gut schwimmen. (können)", a: ["kann"], h: "İyi yüzebilirim.", ex: "können: ich kann (ek yok). Asıl fiil (schwimmen) sonda." },
    { t: "fill", q: "Du ___ heute arbeiten. (müssen)", a: ["musst"], h: "Bugün çalışmak zorundasın.", ex: "müssen: du musst." },
    { t: "fill", q: "Er ___ einen Kaffee. (möchten)", a: ["möchte"], h: "O bir kahve istiyor.", ex: "möchten: er möchte (ich ve er aynı)." },
    { t: "fill", q: "Wir ___ Deutsch lernen. (wollen)", a: ["wollen"], h: "Almanca öğrenmek istiyoruz.", ex: "wollen: wir wollen. Asıl fiil (lernen) sonda." },
    { t: "fill", q: "___ ich hier parken? (dürfen)", a: ["Darf"], h: "Buraya park edebilir miyim? (izin)", ex: "İzin sormak için dürfen: Darf ich …? Soruda modal fiil başa geçer." },
    { t: "mc", q: "\"Du musst nicht kommen.\" ne demek?", o: ["Gelmemelisin.", "Gelmek zorunda değilsin.", "Gelemezsin."], a: 1, ex: "nicht müssen = zorunda olmamak. \"Gelmemelisin\" için: Du darfst nicht kommen." },
    { t: "mc", q: "\"Burada sigara içmek yasak.\"", o: ["Hier muss man nicht rauchen.", "Hier darf man nicht rauchen.", "Hier will man nicht rauchen."], a: 1, ex: "nicht dürfen = yasak. (nicht müssen = zorunda değil)" },
    { t: "mc", q: "Ich muss heute lange ___.", o: ["arbeite", "arbeiten", "zu arbeiten"], a: 1, ex: "Modal fiilden sonra mastar gelir, zu kullanılmaz." },
    { t: "mc", q: "Doktor tavsiye ediyor: \"Sie ___ mehr Wasser trinken.\"", o: ["sollen", "wollen", "dürfen"], a: 0, ex: "sollen = başkasının isteği ya da tavsiyesi: Doktor diyor ki …" },
    { t: "order", w: ["Ich", "kann", "heute", "nicht", "kommen"], a: ["Ich kann heute nicht kommen"], tr: "Bugün gelemem." },
    { t: "order", w: ["Willst", "du", "Deutsch", "lernen"], a: ["Willst du Deutsch lernen"], tr: "Almanca öğrenmek istiyor musun?" },
    { t: "listen", de: "Kannst du mir helfen?", tr: "Bana yardım edebilir misin?", p: "Duyduğun soruyu yaz." }
  ]
};

/* ───────────────────────── 10. Aile ve iyelik ───────────────────────── */
window.LESSONS["a1-10"] = {
  minutes: 30,
  goals: [
    "Aile bireylerini Almanca söylemek",
    "İyelik sözcüklerini kullanmak: mein, dein, sein, ihr…",
    "\"sein\" (erkeğin) ile \"ihr\" (kadının) ayrımını yapmak"
  ],
  intro:
    "Türkçe'de \"onun babası\" dediğimizde \"onun\" kimin olduğunu söylemez. Almanca'da söyler: bir erkeğin babası <b>sein Vater</b>, bir kadının babası <b>ihr Vater</b>. İyelik sözcükleri, ein/eine gibi çekilir.",
  sections: [
    {
      type: "vocab",
      title: "Aile",
      items: [
        { de: "der Vater", tr: "baba" },
        { de: "die Mutter", tr: "anne" },
        { de: "die Eltern", tr: "anne-baba, ebeveynler" },
        { de: "der Bruder", pl: "die Brüder", tr: "erkek kardeş, ağabey" },
        { de: "die Schwester", pl: "die Schwestern", tr: "kız kardeş, abla" },
        { de: "die Geschwister", tr: "kardeşler" },
        { de: "der Sohn", pl: "die Söhne", tr: "oğul" },
        { de: "die Tochter", pl: "die Töchter", tr: "kız evlat" },
        { de: "der Großvater", tr: "dede (Opa)" },
        { de: "die Großmutter", tr: "nine, babaanne, anneanne (Oma)" },
        { de: "der Onkel", tr: "amca, dayı, enişte" },
        { de: "die Tante", tr: "hala, teyze, yenge" },
        { de: "verheiratet", tr: "evli" },
        { de: "ledig", tr: "bekâr" }
      ]
    },
    {
      type: "table",
      grammar: true,
      title: "İyelik sözcükleri (Possessivartikel)",
      head: ["Kimin?", "", "der Vater", "die Mutter", "das Kind", "die Eltern"],
      rows: [
        ["ich", "benim", "mein", "meine", "mein", "meine"],
        ["du", "senin", "dein", "deine", "dein", "deine"],
        ["er / es", "onun (eril/nötr)", "sein", "seine", "sein", "seine"],
        ["sie", "onun (dişil)", "ihr", "ihre", "ihr", "ihre"],
        ["wir", "bizim", "unser", "unsere", "unser", "unsere"],
        ["ihr", "sizin (samimi)", "euer", "eure", "euer", "eure"],
        ["sie", "onların", "ihr", "ihre", "ihr", "ihre"],
        ["Sie", "sizin (resmî)", "Ihr", "Ihre", "Ihr", "Ihre"]
      ],
      note: "Akkusativ'de eril isimlerde <b>-en</b> eklenir (ein → einen gibi): <i>Ich besuche mein<b>en</b> Bruder.</i>"
    },
    {
      type: "tip",
      title: "Türkçe ile karşılaştır",
      html:
        "<ul><li>Türkçe akrabalıkta daha ayrıntılıdır: amca ve dayı → <b>Onkel</b>; hala ve teyze → <b>Tante</b>; abla → <b>ältere Schwester</b>.</li>" +
        "<li>\"Onun\" için önce sahibe bak: Ali → <b>sein</b>, Ayşe → <b>ihr</b>. Sonra eşyanın artikeline göre son eki ekle: Ayşe ve <b>ihre</b> Mutter.</li></ul>"
    },
    {
      type: "examples",
      title: "Örnek cümleler",
      items: [
        { de: "Das ist meine Familie.", tr: "Bu benim ailem." },
        { de: "Mein Bruder wohnt in Hamburg.", tr: "Erkek kardeşim Hamburg'da oturuyor." },
        { de: "Ayşe und ihr Mann haben zwei Kinder.", tr: "Ayşe ve kocasının iki çocuğu var." },
        { de: "Ali besucht seine Eltern.", tr: "Ali anne-babasını ziyaret ediyor." },
        { de: "Ist das Ihr Auto?", tr: "Bu sizin arabanız mı?" }
      ]
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ Ayşe und sein Bruder &nbsp; ✓ Ayşe und <b>ihr</b> Bruder</p>" +
        "<p>✗ meine Vater &nbsp; ✓ <b>mein</b> Vater</p>" +
        "<p>✗ eure Vater / euer Mutter &nbsp; ✓ <b>euer</b> Vater / <b>eure</b> Mutter</p>"
    }
  ],
  summary: [
    "mein, dein, sein, ihr, unser, euer, ihr, Ihr: ein gibi çekilir (meine Mutter).",
    "Onun (erkek) → <b>sein</b>; onun (kadın) → <b>ihr</b>.",
    "Akkusativ eril: mein<b>en</b> Bruder."
  ],
  exercises: [
    { t: "fill", q: "Das ist ___ Mutter.", a: ["meine"], h: "Bu benim annem.", ex: "die Mutter dişil → meine Mutter." },
    { t: "mc", q: "Mehmet und ___ Schwester", o: ["sein", "seine", "ihre"], a: 1, ex: "Sahip erkek (sein), isim dişil (die Schwester) → seine." },
    { t: "fill", q: "Ayşe besucht ___ Vater.", a: ["ihren"], h: "Ayşe babasını ziyaret ediyor. (Akkusativ!)", ex: "Sahip kadın → ihr, eril isim Akkusativ → ihren." },
    { t: "mc", q: "Wie heißt ___ Bruder? (senin)", o: ["dein", "deine", "deinen"], a: 0, ex: "der Bruder eril, burada özne (Nominativ) → dein Bruder." },
    { t: "fill", q: "___ Kinder gehen in die Schule.", a: ["Unsere"], h: "Bizim çocuklarımız okula gidiyor.", ex: "Çoğul isim (Kinder) → unser + e = unsere." },
    { t: "fill", q: "Ich liebe ___ Sohn.", a: ["meinen"], h: "Oğlumu seviyorum.", ex: "der Sohn nesne (Akkusativ) → mein + en = meinen Sohn." },
    { t: "mc", q: "Ist das ___ Auto, Herr Yılmaz? (sizin, resmî)", o: ["Ihr", "ihr", "euer"], a: 0, ex: "Resmî \"sizin\" büyük harfle: Ihr. (ihr küçük harfle = onun (kadın) / onların)" },
    { t: "mc", q: "\"die Eltern\" ne demek?", o: ["akrabalar", "anne-baba", "büyükanne ve büyükbaba"], a: 1, ex: "die Eltern = anne ve baba birlikte. Hep çoğul kullanılır." },
    { t: "mc", q: "\"die Tante\" Türkçe'de hangisi olabilir?", o: ["sadece teyze", "hala veya teyze", "kuzen"], a: 1, ex: "Almanca'da amca/dayı ayrımı yok: Onkel. Hala/teyze ayrımı da yok: Tante." },
    { t: "art", n: "Tochter", a: "die", tr: "kız evlat" },
    { t: "order", w: ["Mein", "Bruder", "wohnt", "in", "Hamburg"], a: ["Mein Bruder wohnt in Hamburg"], tr: "Erkek kardeşim Hamburg'da oturuyor." },
    { t: "listen", de: "Ich bin verheiratet und habe zwei Kinder.", tr: "Evliyim ve iki çocuğum var.", p: "Duyduğun cümleyi yaz." }
  ]
};

/* ───────────────────────── 11. Dativ ve edatlar ───────────────────────── */
window.LESSONS["a1-11"] = {
  minutes: 40,
  goals: [
    "Dativ artikellerini öğrenmek: dem, der, dem, den",
    "Her zaman Dativ alan edatlar: aus, bei, mit, nach, seit, von, zu",
    "Dativ zamirleri: mir, dir, ihm…"
  ],
  intro:
    "Dativ, Türkçe'deki <b>-e hâline</b> çok benzer: \"Anne<b>me</b> yardım ediyorum\" → <i>Ich helfe <b>meiner</b> Mutter.</i> \"Bana ait\" → <i>Das gehört <b>mir</b>.</i> Ayrıca bazı edatlardan sonra <b>her zaman</b> Dativ gelir.",
  sections: [
    {
      type: "table",
      grammar: true,
      title: "Dativ artikelleri",
      head: ["", "Nominativ", "Akkusativ", "Dativ"],
      rows: [
        ["Eril", "der / ein", "den / einen", "<b>dem / einem</b>"],
        ["Dişil", "die / eine", "die / eine", "<b>der / einer</b>"],
        ["Nötr", "das / ein", "das / ein", "<b>dem / einem</b>"],
        ["Çoğul", "die", "die", "<b>den</b> (+ isme -n)"]
      ],
      note: "İyelik sözcükleri de aynı ekleri alır: mein<b>em</b> Vater, mein<b>er</b> Mutter, mein<b>en</b> Kinder<b>n</b>."
    },
    {
      type: "table",
      grammar: true,
      title: "Her zaman Dativ alan edatlar",
      head: ["Edat", "Türkçesi", "Örnek"],
      rows: [
        ["aus", "-den (içinden), -li", "Ich komme aus der Türkei."],
        ["bei", "-de, yanında", "Ich wohne bei meinen Eltern. / Er ist beim Arzt."],
        ["mit", "ile", "Ich fahre mit dem Bus."],
        ["nach", "-e (şehir, ülke); sonra", "Ich fliege nach Berlin. / nach dem Essen"],
        ["seit", "-den beri", "Ich lerne seit einem Jahr Deutsch."],
        ["von", "-den, -in", "Das Geschenk ist von meiner Schwester."],
        ["zu", "-e (kişi, yer)", "Ich gehe zum Arzt."]
      ],
      note: "Kaynaşmalar: zu dem = <b>zum</b>, zu der = <b>zur</b>, bei dem = <b>beim</b>, von dem = <b>vom</b>."
    },
    {
      type: "table",
      grammar: true,
      title: "Dativ zamirleri",
      head: ["Nominativ", "Dativ", "Türkçesi"],
      rows: [
        ["ich", "mir", "bana"], ["du", "dir", "sana"], ["er / es", "ihm", "ona"], ["sie", "ihr", "ona"],
        ["wir", "uns", "bize"], ["ihr", "euch", "size"], ["sie", "ihnen", "onlara"], ["Sie", "Ihnen", "size (resmî)"]
      ],
      note: "Dativ alan sık fiiller: <i>helfen</i> (yardım etmek), <i>danken</i> (teşekkür etmek), <i>gehören</i> (ait olmak), <i>gefallen</i> (hoşa gitmek), <i>schmecken</i> (lezzetli gelmek), <i>antworten</i> (cevap vermek)."
    },
    {
      type: "text",
      grammar: true,
      title: "nach mı, zu mu?",
      html:
        "<p><b>nach</b>: artikelsiz şehir ve ülkeler: <i>nach Berlin, nach Deutschland</i>; ve eve: <i>nach Hause</i>.</p>" +
        "<p><b>zu</b>: kişiler ve yerler: <i>zu meiner Mutter, zum Arzt, zur Arbeit</i>.</p>" +
        "<p>Dikkat: <b>zu Hause</b> = evde, <b>nach Hause</b> = eve.</p>"
    },
    {
      type: "tip",
      title: "Türkçe ile karşılaştır",
      html:
        "<ul><li>\"Hoşuma gidiyor\" → <i>Es gefällt <b>mir</b>.</i> İki dilde de \"bana\" (-e hâli) kullanılıyor.</li>" +
        "<li>\"Sana yardım ediyorum\" → <i>Ich helfe <b>dir</b>.</i> (✗ dich)</li>" +
        "<li>\"Otobüs<b>le</b>\" → <i><b>mit</b> dem Bus</i>. Türkçe'deki -le eki Almanca'da mit + Dativ olur.</li></ul>"
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ mit mein Freund &nbsp; ✓ mit mein<b>em</b> Freund</p>" +
        "<p>✗ Ich fahre zu Berlin. &nbsp; ✓ Ich fahre <b>nach</b> Berlin.</p>" +
        "<p>✗ Ich helfe dich. &nbsp; ✓ Ich helfe <b>dir</b>.</p>"
    }
  ],
  summary: [
    "Dativ: der → <b>dem</b>, die → <b>der</b>, das → <b>dem</b>, çoğul → <b>den</b>.",
    "aus, bei, mit, nach, seit, von, zu → her zaman Dativ.",
    "helfen, danken, gehören, gefallen → Dativ: <i>Ich helfe dir.</i>"
  ],
  exercises: [
    { t: "fill", q: "Ich fahre mit ___ Bus.", a: ["dem"], h: "Otobüsle gidiyorum. (der Bus)", ex: "mit her zaman Dativ alır: der Bus → dem Bus." },
    { t: "fill", q: "Ich wohne bei ___ Eltern.", a: ["meinen"], h: "Anne-babamın yanında oturuyorum.", ex: "Çoğul Dativ: meinen." },
    { t: "fill", q: "Ich gehe ___ Arzt.", a: ["zum"], h: "Doktora gidiyorum. (zu + dem)", ex: "Kişiye ve yerlere gitmek: zu + dem = zum Arzt." },
    { t: "mc", q: "Ich fahre ___ Berlin.", o: ["zu", "nach", "bei"], a: 1, ex: "Artikelsiz şehir ve ülkelere nach: nach Berlin." },
    { t: "mc", q: "Ich helfe ___. (sana)", o: ["dich", "dir", "du"], a: 1, ex: "helfen Dativ ister: dir (sana). Türkçe'de de \"sana\" (-e hâli)." },
    { t: "fill", q: "Das Buch gehört ___.", a: ["mir"], h: "Kitap bana ait.", ex: "gehören Dativ ister: mir (bana). Türkçe'de de \"bana ait\"." },
    { t: "mc", q: "Wie gefällt ___ Deutschland? (size, resmî)", o: ["Sie", "Ihnen", "Ihr"], a: 1, ex: "gefallen Dativ ister: Ihnen (size, resmî). \"Hoşunuza gidiyor mu?\"" },
    { t: "fill", q: "Ich komme gerade ___ der Arbeit.", a: ["von"], h: "Şimdi işten geliyorum.", ex: "Bir yerden/kişiden gelmek: von. (aus = bir şeyin içinden, ülke/şehir)" },
    { t: "fill", q: "Wir gehen ___ Hause.", a: ["nach"], h: "Eve gidiyoruz.", ex: "Eve gitmek: nach Hause. Evde olmak: zu Hause." },
    { t: "mc", q: "\"seit\" ne demek?", o: ["-den beri", "-e doğru", "ile"], a: 0, ex: "seit = -den beri: seit zwei Jahren (iki yıldır)." },
    { t: "order", w: ["Ich", "wohne", "seit", "zwei", "Jahren", "in", "Köln"], a: ["Ich wohne seit zwei Jahren in Köln"], tr: "İki yıldır Köln'de oturuyorum." },
    { t: "listen", de: "Das schmeckt mir sehr gut.", tr: "Bu çok lezzetli (bana çok iyi geliyor).", p: "Duyduğun cümleyi yaz." }
  ]
};

/* ───────────────────────── 12. Perfekt ───────────────────────── */
window.LESSONS["a1-12"] = {
  minutes: 40,
  goals: [
    "Konuşmada geçmişi anlatmak: Perfekt",
    "Partizip II yapmak: gemacht, gegessen, eingekauft…",
    "haben mı, sein mi? Doğru yardımcı fiili seçmek"
  ],
  intro:
    "Günlük konuşmada geçmiş zaman için Almanlar çoğunlukla <b>Perfekt</b> kullanır. Türkçe'deki <b>-di'li geçmişe</b> karşılık gelir: \"Dün sinemaya git<b>tim</b>\" → <i>Ich <b>bin</b> gestern ins Kino <b>gegangen</b>.</i> Yapı: <b>haben/sein</b> (2. pozisyon) + <b>Partizip II</b> (sonda).",
  sections: [
    {
      type: "table",
      grammar: true,
      title: "Cümle yapısı",
      head: ["1. pozisyon", "haben / sein", "Orta alan", "Partizip II (sonda)"],
      rows: [
        ["Ich", "<b>habe</b>", "ein Auto", "<b>gekauft</b>."],
        ["Gestern", "<b>bin</b>", "ich ins Kino", "<b>gegangen</b>."],
        ["Was", "<b>hast</b>", "du am Wochenende", "<b>gemacht</b>?"]
      ]
    },
    {
      type: "table",
      grammar: true,
      title: "Partizip II nasıl yapılır?",
      head: ["Tür", "Kural", "Örnekler"],
      rows: [
        ["Düzenli", "ge- + kök + -t", "machen → gemacht, kaufen → gekauft, arbeiten → gearbeitet"],
        ["Düzensiz", "ge- + (değişen) kök + -en", "essen → gegessen, trinken → getrunken, sehen → gesehen, schreiben → geschrieben, sprechen → gesprochen"],
        ["Ayrılabilen", "ön ek + ge + …", "einkaufen → eingekauft, anrufen → angerufen, aufstehen → aufgestanden"],
        ["-ieren", "ge- yok, -t", "telefonieren → telefoniert, studieren → studiert"],
        ["be-, ver-, er-…", "ge- yok", "besuchen → besucht, verstehen → verstanden, bezahlen → bezahlt"]
      ],
      note: "Düzensiz fiillerin Partizip'ini kelimeyle birlikte ezberle. Sözlüklerde hep verilir."
    },
    {
      type: "table",
      grammar: true,
      title: "sein ile Perfekt: hareket ve değişim",
      head: ["Fiil", "Perfekt", "Türkçesi"],
      rows: [
        ["gehen", "ich <b>bin</b> gegangen", "gittim (yürüyerek)"],
        ["kommen", "ich <b>bin</b> gekommen", "geldim"],
        ["fahren", "ich <b>bin</b> gefahren", "gittim (araçla)"],
        ["fliegen", "ich <b>bin</b> geflogen", "uçtum, uçakla gittim"],
        ["aufstehen", "ich <b>bin</b> aufgestanden", "kalktım"],
        ["bleiben", "ich <b>bin</b> geblieben", "kaldım"],
        ["sein", "ich <b>bin</b> gewesen", "bulundum, -dım"],
        ["passieren", "es <b>ist</b> passiert", "oldu, meydana geldi"]
      ],
      note: "Bir yerden bir yere hareket ya da durum değişikliği → <b>sein</b>. Geri kalan fiillerin büyük çoğunluğu → <b>haben</b>."
    },
    {
      type: "tip",
      title: "Türkçe ile karşılaştır",
      html:
        "<ul><li>Partizip cümlenin sonuna gider, tıpkı Türkçe'de fiilin sonda olması gibi: <i>Ich habe gestern Pizza <b>gegessen</b>.</i></li>" +
        "<li><b>sein</b> ve <b>haben</b> için konuşmada da genellikle kısa geçmiş kullanılır: <i>Ich <b>war</b> müde. Ich <b>hatte</b> keine Zeit.</i> (A2'de ayrıntılı göreceğiz.)</li></ul>"
    },
    {
      type: "examples",
      title: "Hafta sonum",
      items: [
        { de: "Am Samstag habe ich eingekauft.", tr: "Cumartesi alışveriş yaptım." },
        { de: "Dann habe ich meine Mutter angerufen.", tr: "Sonra annemi aradım." },
        { de: "Am Sonntag sind wir nach Bonn gefahren.", tr: "Pazar günü Bonn'a gittik." },
        { de: "Wir haben dort Fisch gegessen.", tr: "Orada balık yedik." }
      ]
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ Ich habe nach Hause gegangen. &nbsp; ✓ Ich <b>bin</b> nach Hause gegangen.</p>" +
        "<p>✗ Ich habe gekauft ein Auto. &nbsp; ✓ Ich habe ein Auto <b>gekauft</b>.</p>" +
        "<p>✗ geverstanden &nbsp; ✓ <b>verstanden</b> &nbsp;·&nbsp; ✗ gestudiert &nbsp; ✓ <b>studiert</b></p>"
    }
  ],
  summary: [
    "Perfekt = haben/sein (2.) + Partizip II (sonda).",
    "Partizip: ge-…-t (gemacht) ya da ge-…-en (gegessen); -ieren ve be-/ver- ge- almaz.",
    "Hareket ve değişim fiilleri <b>sein</b> ile: <i>Ich bin gefahren.</i>"
  ],
  exercises: [
    { t: "fill", q: "Ich habe gestern Pizza ___. (essen)", a: ["gegessen"], h: "Dün pizza yedim.", ex: "essen düzensiz: gegessen." },
    { t: "fill", q: "Wir ___ nach Izmir geflogen.", a: ["sind"], h: "İzmir'e uçtuk.", ex: "fliegen hareket bildirir → Perfekt'i sein ile: wir sind geflogen." },
    { t: "fill", q: "Er ___ viel gearbeitet.", a: ["hat"], h: "Çok çalıştı.", ex: "arbeiten hareket bildirmez → haben: er hat gearbeitet." },
    { t: "mc", q: "Ich ___ um 7 Uhr aufgestanden.", o: ["habe", "bin"], a: 1, ex: "aufstehen bir durum değişikliğidir → sein." },
    { t: "mc", q: "\"kaufen\" fiilinin Partizip II'si:", o: ["gekauft", "gekaufen", "kaufte"], a: 0, ex: "Düzenli fiil: ge + kauf + t = gekauft." },
    { t: "mc", q: "\"verstehen\" fiilinin Partizip II'si:", o: ["geversteht", "verstanden", "geverstanden"], a: 1, ex: "ver- ile başlayan fiiller ge- almaz." },
    { t: "fill", q: "Hast du deine Mutter ___? (anrufen)", a: ["angerufen"], h: "Anneni aradın mı?", ex: "Ayrılabilen fiil: an + ge + rufen = angerufen." },
    { t: "fill", q: "Wo ___ du gestern gewesen? (sein)", a: ["bist"], h: "Dün neredeydin?", ex: "sein'in Perfekt'i de sein ile kurulur: du bist gewesen." },
    { t: "mc", q: "\"Dün çok çalıştım.\"", o: ["Ich habe gestern viel gearbeitet.", "Ich bin gestern viel gearbeitet.", "Ich habe gestern viel arbeiten."], a: 0, ex: "arbeiten → haben + gearbeitet. Partizip cümlenin sonunda." },
    { t: "order", w: ["Ich", "habe", "ein", "Auto", "gekauft"], a: ["Ich habe ein Auto gekauft"], tr: "Bir araba aldım." },
    { t: "order", w: ["Gestern", "bin", "ich", "ins", "Kino", "gegangen"], a: ["Gestern bin ich ins Kino gegangen"], tr: "Dün sinemaya gittim." },
    { t: "listen", de: "Was hast du am Wochenende gemacht?", tr: "Hafta sonu ne yaptın?", p: "Duyduğun soruyu yaz." }
  ]
};
