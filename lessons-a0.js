/* A0: Hazırlık dersleri (A1'den önce). Biçim için lessons-a1.js dosyasının başındaki açıklamaya bak.
   summary: ders sonunda gösterilen kısa özet (3–4 madde). */
window.LESSONS = window.LESSONS || {};

/* ───────────────────────── A0-1. Almanca'ya ilk bakış ───────────────────────── */
window.LESSONS["a0-01"] = {
  minutes: 15,
  goals: [
    "Almanca'nın Türkçe'ye göre neresi kolay, neresi zor, görmek",
    "Derslerde neyi nasıl çalışacağını bilmek",
    "Bu sitedeki renkleri ve yazı tiplerini tanımak"
  ],
  intro:
    "Almanca, Türkçe konuşanlar için sanıldığından daha erişilebilir bir dil. Aynı Latin alfabesini kullanır, Türkçe'deki <b>ü</b> ve <b>ö</b> seslerini içerir ve Türkçe gibi <b>hâl ekleri</b> olan bir dildir. Bu ilk derste hiçbir şeyi ezberlemen gerekmiyor: sadece ne öğreneceğine kuşbakışı bakıyoruz.",
  sections: [
    {
      type: "table",
      title: "Türkçe konuşan biri için kolay olanlar",
      head: ["Konu", "Neden kolay?", "Örnek"],
      rows: [
        ["Okunuş", "Kelimeler çoğunlukla yazıldığı gibi okunur.", "<i>Mama, Hotel, Problem</i>"],
        ["ü, ö sesleri", "Türkçe'de zaten var; çoğu öğrenci bunlarla zorlanır, sen zorlanmazsın.", "<i>über, schön</i>"],
        ["Hâl ekleri", "Türkçe'deki -i, -e, -in hâllerinin Almanca karşılıkları var.", "<i>den Mann</i> = adamı"],
        ["Yan cümleler", "Yan cümlede fiil sona gider, tıpkı Türkçe'deki gibi.", "<i>…, weil ich müde bin</i> = yorgun olduğum için"],
        ["sen / siz", "Türkçe'deki saygı ayrımı Almanca'da da var.", "<i>du</i> / <i>Sie</i>"]
      ]
    },
    {
      type: "table",
      title: "Alışman gerekenler",
      head: ["Konu", "Ne demek?", "Örnek"],
      rows: [
        ["Artikeller", "Her ismin bir cinsiyeti var: der, die, das. Türkçe'de böyle bir şey yok.", "<i>der Tisch, die Tür, das Buch</i>"],
        ["Fiil 2. sırada", "Ana cümlede fiil sonda değil, ikinci sırada durur.", "<i>Ich <b>lerne</b> heute Deutsch.</i>"],
        ["Büyük harf", "Bütün isimler büyük harfle yazılır.", "<i>das <b>B</b>uch, die <b>S</b>chule</i>"],
        ["Bazı sesler", "z, v, w, ei, ie, ch Türkçe'den farklı okunur.", "<i>Zeit</i> = \"tsayt\""]
      ]
    },
    {
      type: "text",
      title: "Nasıl çalışmalı?",
      html:
        "<p><b>1. Her gün az ama düzenli.</b> Haftada bir kez iki saat yerine, her gün 15–20 dakika çok daha etkilidir.</p>" +
        "<p><b>2. Sesli tekrar et.</b> Her kelimenin yanındaki hoparlöre bas, dinle ve <b>yüksek sesle</b> tekrar et. Ağız kasların da öğrenmeli.</p>" +
        "<p><b>3. İsimleri artikeliyle öğren.</b> \"Tisch = masa\" değil, \"<b>der</b> Tisch = masa\". Sonradan artikel eklemek çok daha zordur.</p>" +
        "<p><b>4. Kartları kullan.</b> Açtığın her dersin kelimeleri \"Kartlar\" bölümüne eklenir. Her gün birkaç dakika kart tekrarı yap.</p>" +
        "<p><b>5. Hata yapmaktan korkma.</b> Testlerde yanlış yapmak öğrenmenin bir parçası. Yanlışlarının açıklamasını oku ve testi tekrar çöz.</p>"
    },
    {
      type: "tip",
      title: "Bu sitede renkler ve yazılar",
      html:
        "<ul><li><span lang='de'>Almanca metinler bu tırnaklı (serif) yazı tipiyle</span> yazılır, Türkçe açıklamalar ise bu düz yazı tipiyle. Böylece hangi dilin hangisi olduğunu hemen görürsün.</li>" +
        "<li>Artikeller hep aynı renktedir: <b class='g-der'>der</b> mavi, <b class='g-die'>die</b> kırmızı, <b class='g-das'>das</b> yeşil.</li>" +
        "<li>Sarı işaret, sıradaki dersini gösterir.</li></ul>"
    },
    {
      type: "examples",
      title: "İlk Almanca cümlelerin",
      items: [
        { de: "Hallo!", tr: "Merhaba!" },
        { de: "Ich lerne Deutsch.", tr: "Almanca öğreniyorum." },
        { de: "Das ist einfach.", tr: "Bu kolay." }
      ]
    }
  ],
  summary: [
    "Almanca'da okunuş çoğunlukla düzenlidir; <b>ü</b> ve <b>ö</b> sana tanıdık.",
    "En büyük yenilik: her ismin bir <b>artikeli</b> (der / die / das) vardır.",
    "Ana cümlede fiil <b>ikinci</b> sıradadır; yan cümlede ise Türkçe'deki gibi <b>sonda</b>.",
    "Her gün kısa ve sesli çalış; isimleri artikeliyle öğren."
  ],
  exercises: [
    { t: "mc", q: "Almanca'da isimler nasıl yazılır?", o: ["Her zaman küçük harfle", "Her zaman büyük harfle başlar", "Türkçe'deki gibi"], a: 1, ex: "das Buch, die Schule: bütün isimler büyük harfle başlar." },
    { t: "mc", q: "\"der, die, das\" nedir?", o: ["Soru kelimeleri", "Artikeller: ismin cinsiyetini gösterir", "Sayılar"], a: 1 },
    { t: "mc", q: "Almanca ana cümlede çekimli fiil hangi sıradadır?", o: ["Birinci", "İkinci", "Her zaman en sonda"], a: 1, ex: "Ich lerne heute Deutsch: fiil (lerne) ikinci sırada." },
    { t: "mc", q: "Türkçe'deki \"sen / siz\" ayrımının Almanca karşılığı:", o: ["ich / wir", "du / Sie", "er / sie"], a: 1 },
    { t: "mc", q: "Yeni bir isim öğrenirken en iyi yol hangisi?", o: ["Sadece anlamını ezberlemek", "Artikeliyle birlikte öğrenmek: der Tisch", "Çoğulunu sonra öğrenmek"], a: 1 },
    { t: "mc", q: "Hangisi daha etkili?", o: ["Haftada bir gün 2 saat", "Her gün 15–20 dakika"], a: 1 },
    { t: "listen", de: "Ich lerne Deutsch.", tr: "Almanca öğreniyorum.", p: "Duyduğun cümleyi yaz." }
  ]
};

/* ───────────────────────── A0-2. Zaten bildiğin kelimeler ───────────────────────── */
window.LESSONS["a0-02"] = {
  minutes: 15,
  goals: [
    "Türkçe'de de kullanılan Almanca kökenli kelimeleri tanımak",
    "Uluslararası kelimeleri Almanca telaffuzuyla söylemek",
    "İlk artikellerini fark etmek"
  ],
  intro:
    "Daha ilk dersten önce yüzlerce Almanca kelime biliyorsun! Bazıları Türkçe'ye doğrudan Almanca'dan geçmiş (<b>otoban</b> ← <i>Autobahn</i>), bazıları ise dünyanın her yerinde kullanılan uluslararası kelimeler (<i>Hotel, Taxi, Telefon</i>). Bu derste onları Almanca okunuşlarıyla dinleyeceksin.",
  sections: [
    {
      type: "table",
      title: "Türkçe'ye Almanca'dan geçmiş kelimeler",
      head: ["Türkçe", "Almanca", "Not"],
      rows: [
        ["otoban", "<span class='g-die'>die</span> Autobahn", "Auto (araba) + Bahn (yol)"],
        ["şalter", "<span class='g-der'>der</span> Schalter", "Almanca'da ayrıca \"gişe\" demektir"],
        ["dübel", "<span class='g-der'>der</span> Dübel", ""],
        ["fön", "<span class='g-der'>der</span> Föhn", "Asıl anlamı: Alplerden esen sıcak rüzgâr"],
        ["aysberg", "<span class='g-der'>der</span> Eisberg", "Eis (buz) + Berg (dağ)"],
        ["şnitzel", "<span class='g-das'>das</span> Schnitzel", ""]
      ]
    },
    {
      type: "vocab",
      title: "Uluslararası kelimeler",
      items: [
        { de: "das Hotel", tr: "otel" },
        { de: "das Taxi", tr: "taksi" },
        { de: "das Telefon", tr: "telefon" },
        { de: "die Musik", tr: "müzik" },
        { de: "der Bus", tr: "otobüs" },
        { de: "das Radio", tr: "radyo" },
        { de: "die Pizza", tr: "pizza" },
        { de: "der Computer", tr: "bilgisayar" },
        { de: "das Internet", tr: "internet" },
        { de: "die Bank", tr: "banka (ve: bank)" },
        { de: "die Polizei", tr: "polis" },
        { de: "das Problem", tr: "problem, sorun" },
        { de: "die Familie", tr: "aile" },
        { de: "der Tee", tr: "çay" },
        { de: "der Kaffee", tr: "kahve" },
        { de: "die Schokolade", tr: "çikolata" }
      ]
    },
    {
      type: "tip",
      title: "Dinlerken dikkat et",
      html:
        "<ul><li>Kelime tanıdık olsa da okunuşu farklı olabilir: <i>Polizei</i> → \"politsay\", <i>Familie</i> → \"familye\", <i>Musik</i> → \"muzik\".</li>" +
        "<li>Her ismin önündeki <b>der / die / das</b>'a şimdiden dikkat et. Bunları A1'de ayrıntılı öğreneceksin; şimdilik sadece kulağın alışsın.</li></ul>"
    }
  ],
  summary: [
    "Türkçe'de <b>otoban, şalter, dübel, fön</b> gibi Almanca kökenli kelimeler var.",
    "Uluslararası kelimeler (<i>Hotel, Taxi, Telefon</i>) Almanca'da da kullanılır, ama okunuşları farklı olabilir.",
    "Her isim bir artikelle gelir: <i>das Hotel, die Musik, der Bus</i>."
  ],
  exercises: [
    { t: "mc", q: "Türkçe \"otoban\" kelimesi hangi Almanca kelimeden gelir?", o: ["die Autobahn", "das Auto", "die Bahn"], a: 0 },
    { t: "mc", q: "\"Polizei\" nasıl okunur?", o: ["polizey", "politsay", "polisey"], a: 1, ex: "z = ts, ei = ay." },
    { t: "mc", q: "\"Eisberg\" kelimesindeki \"Eis\" ne demek?", o: ["buz", "dağ", "deniz"], a: 0 },
    { t: "art", n: "Hotel", a: "das", tr: "otel" },
    { t: "art", n: "Musik", a: "die", tr: "müzik" },
    { t: "art", n: "Bus", a: "der", tr: "otobüs" },
    { t: "listen", de: "Taxi", tr: "taksi", p: "Duyduğun kelimeyi yaz." },
    { t: "listen", de: "Familie", tr: "aile", p: "Duyduğun kelimeyi yaz." }
  ]
};

/* ───────────────────────── A0-3. Harflerin adları ve heceleme ───────────────────────── */
window.LESSONS["a0-03"] = {
  minutes: 20,
  goals: [
    "Almanca harflerin adlarını söylemek",
    "Adını ve soyadını Almanca hecelemek",
    "Türkçe'ye özgü harfleri (ç, ş, ğ, ı) Almanca anlatmak"
  ],
  intro:
    "Almanya'da resmî dairede, doktorda ya da telefonda sık sık şu soruyu duyacaksın: <i>Wie schreibt man das?</i> (Bu nasıl yazılıyor?) Bu derste harflerin adlarını öğrenip <b>kendi adını hecelemeyi</b> çalışıyoruz. (Harflerin kelime içindeki okunuşunu A1'in ilk dersinde ayrıntılı göreceğiz.)",
  sections: [
    {
      type: "table",
      title: "Harflerin adları",
      head: ["Harf", "Adı (okunuş)", "Harf", "Adı (okunuş)"],
      rows: [
        ["A", "a", "N", "en"],
        ["B", "be", "O", "o"],
        ["C", "tse", "P", "pe"],
        ["D", "de", "Q", "ku"],
        ["E", "e", "R", "er"],
        ["F", "ef", "S", "es"],
        ["G", "ge", "T", "te"],
        ["H", "ha", "U", "u"],
        ["I", "i", "V", "fau"],
        ["J", "yot", "W", "ve"],
        ["K", "ka", "X", "iks"],
        ["L", "el", "Y", "üpsilon"],
        ["M", "em", "Z", "tset"]
      ],
      note: "Ayrıca: <b>Ä</b> (e), <b>Ö</b> (ö), <b>Ü</b> (ü) ve <b>ß</b> (es-tset). Dikkat: <b>V</b> \"fau\", <b>W</b> \"ve\" ve <b>J</b> \"yot\" diye okunur."
    },
    {
      type: "table",
      title: "Türkçe harfleri nasıl anlatırsın?",
      head: ["Harf", "Almanca söyleyiş", "Türkçesi"],
      rows: [
        ["ç", "C mit Häkchen", "çengelli C"],
        ["ş", "S mit Häkchen", "çengelli S"],
        ["ğ", "G mit Bogen", "kavisli G"],
        ["ı", "I ohne Punkt", "noktasız I"],
        ["İ", "I mit Punkt", "noktalı büyük İ"]
      ],
      note: "Pek çok resmî sistemde bu harfler yazılamaz ve <b>c, s, g, i</b> olarak kaydedilir. Belgelerinde adının nasıl yazıldığına bak ve hep aynı yazımı kullan."
    },
    {
      type: "examples",
      title: "Örnek diyalog",
      items: [
        { de: "Wie heißen Sie?", tr: "Adınız ne?" },
        { de: "Mein Name ist Yılmaz.", tr: "Adım Yılmaz." },
        { de: "Wie schreibt man das?", tr: "Bu nasıl yazılıyor?" },
        { de: "Ypsilon, I ohne Punkt, L, M, A, Z.", tr: "Y, noktasız ı, L, M, A, Z." },
        { de: "Können Sie das bitte buchstabieren?", tr: "Lütfen heceler misiniz?" }
      ]
    },
    {
      type: "tip",
      title: "Pratik öneri",
      html:
        "<p>Adını ve soyadını bir kâğıda yaz, harf harf Almanca söyleyerek <b>her gün bir kez</b> tekrar et. Resmî bir randevudan önce bunu ezbere bilmek çok rahatlatır.</p>"
    }
  ],
  summary: [
    "Dikkat edilecek harf adları: <b>V = fau</b>, <b>W = ve</b>, <b>J = yot</b>, <b>Z = tset</b>, <b>Y = üpsilon</b>.",
    "Türkçe harfler: ç = <i>C mit Häkchen</i>, ş = <i>S mit Häkchen</i>, ğ = <i>G mit Bogen</i>, ı = <i>I ohne Punkt</i>.",
    "\"Wie schreibt man das?\" sorusuna hazır ol: adını hecelemeyi çalış."
  ],
  exercises: [
    { t: "mc", q: "\"V\" harfinin Almanca adı nedir?", o: ["ve", "fau", "fe"], a: 1 },
    { t: "mc", q: "\"W\" harfinin Almanca adı nedir?", o: ["ve", "dabılyu", "fau"], a: 0 },
    { t: "mc", q: "\"J\" harfinin Almanca adı nedir?", o: ["je", "yot", "cey"], a: 1 },
    { t: "mc", q: "\"ş\" harfini nasıl anlatırsın?", o: ["S mit Häkchen", "S ohne Punkt", "Sch"], a: 0 },
    { t: "mc", q: "\"Wie schreibt man das?\" ne demek?", o: ["Bu ne demek?", "Bu nasıl yazılıyor?", "Bunu kim yazdı?"], a: 1 },
    { t: "fill", q: "Können Sie das bitte ___?", a: ["buchstabieren"], h: "Lütfen heceler misiniz?" },
    { t: "listen", de: "Wie schreibt man das?", tr: "Bu nasıl yazılıyor?", p: "Duyduğun soruyu yaz." }
  ]
};

/* ───────────────────────── A0-4. İlk cümleler ───────────────────────── */
window.LESSONS["a0-04"] = {
  minutes: 20,
  goals: [
    "Hemen kullanabileceğin 15 temel ifadeyi öğrenmek",
    "Anlamadığında bunu kibarca söyleyebilmek",
    "Bir kelimenin anlamını Almanca sorabilmek"
  ],
  intro:
    "Gramer bilmeden de iletişim kurabilirsin. Aşağıdaki ifadeleri <b>kalıp olarak</b> ezberle: her birini dinle, yüksek sesle tekrar et. Özellikle \"Anlamıyorum\" ve \"Daha yavaş lütfen\" cümleleri, Almanca konuşulan her ortamda en çok işine yarayacak cümleler.",
  sections: [
    {
      type: "vocab",
      title: "Temel kelimeler",
      items: [
        { de: "ja", tr: "evet" },
        { de: "nein", tr: "hayır" },
        { de: "bitte", tr: "lütfen / buyurun / rica ederim" },
        { de: "danke", tr: "teşekkürler" },
        { de: "Danke schön!", tr: "Çok teşekkürler!" },
        { de: "Entschuldigung!", tr: "Affedersiniz! / Özür dilerim!" },
        { de: "Hilfe!", tr: "İmdat!" },
        { de: "okay", tr: "tamam" }
      ]
    },
    {
      type: "vocab",
      title: "Anlamadığında",
      items: [
        { de: "Ich verstehe nicht.", tr: "Anlamıyorum." },
        { de: "Noch einmal, bitte.", tr: "Bir kez daha, lütfen." },
        { de: "Langsam, bitte.", tr: "Yavaş, lütfen." },
        { de: "Ich spreche ein bisschen Deutsch.", tr: "Biraz Almanca konuşuyorum." },
        { de: "Sprechen Sie Englisch?", tr: "İngilizce konuşuyor musunuz?" },
        { de: "Was bedeutet das?", tr: "Bu ne demek?" },
        { de: "Wie sagt man das auf Deutsch?", tr: "Bunu Almanca nasıl söylersin?" },
        { de: "Wo ist die Toilette?", tr: "Tuvalet nerede?" }
      ]
    },
    {
      type: "text",
      title: "\"bitte\" neden bu kadar önemli?",
      html:
        "<p><i>bitte</i> Almanca'nın en kullanışlı kelimesidir. Duruma göre farklı anlamlar taşır:</p>" +
        "<p><b>Bir şey isterken:</b> <i>Ein Wasser, bitte.</i> (Bir su, lütfen.)<br><b>Bir şey verirken:</b> <i>Bitte!</i> (Buyurun!)<br><b>Teşekküre cevap:</b> <i>Danke! – Bitte!</i> (Teşekkürler! – Rica ederim!)<br><b>Anlamadığında:</b> <i>Bitte?</i> (Efendim?)</p>"
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ \"Ich nicht verstehe.\" &nbsp; ✓ <i>Ich verstehe nicht.</i> <small>(fiil önce, nicht sonra)</small></p>" +
        "<p>✗ Teşekküre karşılık susmak. &nbsp; ✓ <i>Bitte!</i> ya da <i>Gern geschehen!</i> (Rica ederim!)</p>"
    }
  ],
  summary: [
    "<i>Ich verstehe nicht. Noch einmal, bitte. Langsam, bitte.</i>: anlamadığında bu üç cümle seni kurtarır.",
    "<i>bitte</i> = lütfen, buyurun, rica ederim, efendim?",
    "Bir kelimeyi sormak için: <i>Was bedeutet das?</i>"
  ],
  exercises: [
    { t: "mc", q: "\"Anlamıyorum.\"", o: ["Ich verstehe nicht.", "Ich nicht verstehe.", "Ich spreche nicht."], a: 0 },
    { t: "mc", q: "Birisi \"Danke!\" dedi. Ne cevap verirsin?", o: ["Bitte!", "Danke!", "Nein!"], a: 0 },
    { t: "mc", q: "\"Was bedeutet das?\" ne demek?", o: ["Bu ne kadar?", "Bu ne demek?", "Bu nerede?"], a: 1 },
    { t: "fill", q: "Noch einmal, ___.", a: ["bitte"], h: "Bir kez daha, lütfen." },
    { t: "fill", q: "Wo ist die ___?", a: ["Toilette"], h: "Tuvalet nerede?" },
    { t: "order", w: ["Ich", "spreche", "ein", "bisschen", "Deutsch"], a: ["Ich spreche ein bisschen Deutsch"], tr: "Biraz Almanca konuşuyorum." },
    { t: "order", w: ["Wie", "sagt", "man", "das", "auf", "Deutsch"], a: ["Wie sagt man das auf Deutsch"], tr: "Bunu Almanca nasıl söylersin?" },
    { t: "listen", de: "Langsam, bitte.", tr: "Yavaş, lütfen.", p: "Duyduğun ifadeyi yaz." }
  ]
};

/* ───────────────────────── A0-5. Gramer terimleri ───────────────────────── */
window.LESSONS["a0-05"] = {
  minutes: 25,
  goals: [
    "Derslerde geçen gramer terimlerinin Türkçe karşılıklarını bilmek",
    "Bir cümlede isim, fiil, sıfat ve zamiri ayırt etmek",
    "Almanca'daki dört hâlin Türkçe hâllerle bağlantısını görmek"
  ],
  intro:
    "Derslerde \"Akkusativ\", \"Partizip\" ya da \"çekim\" gibi kelimelerle karşılaşacaksın. Bunlar korkutucu görünebilir ama çoğu, okulda Türkçe dersinde öğrendiğin kavramların Almanca adları. Bu sayfa bir <b>sözlük</b> gibi: şimdi bir kez oku, ilerde takıldığında geri dön. (Hepsi \"Gramer\" sayfasında da var.)",
  sections: [
    {
      type: "table",
      grammar: true,
      title: "Sözcük türleri",
      head: ["Terim (Almanca)", "Türkçesi", "Ne işe yarar?", "Örnek"],
      rows: [
        ["Nomen / Substantiv", "isim (ad)", "Varlıkları adlandırır; Almanca'da büyük harfle yazılır.", "<i>der Tisch, die Liebe</i>"],
        ["Artikel", "tanımlık", "İsmin önünde durur, cinsiyetini gösterir.", "<i>der, die, das, ein, eine</i>"],
        ["Verb", "fiil (eylem)", "Ne yapıldığını söyler.", "<i>lernen, kommen</i>"],
        ["Adjektiv", "sıfat", "İsmi niteler.", "<i>groß, schön</i>"],
        ["Pronomen", "zamir", "İsmin yerini tutar.", "<i>ich, du, er</i>"],
        ["Präposition", "edat", "Yer, zaman, yön ilişkisi kurar.", "<i>in, mit, nach</i>"],
        ["Konjunktion", "bağlaç", "Cümleleri bağlar.", "<i>und, aber, weil</i>"]
      ]
    },
    {
      type: "table",
      grammar: true,
      title: "Cümle ve fiil terimleri",
      head: ["Terim", "Türkçesi", "Örnek"],
      rows: [
        ["Subjekt", "özne (işi yapan)", "<i><b>Ich</b> lerne.</i>"],
        ["Objekt", "nesne (işten etkilenen)", "<i>Ich lerne <b>Deutsch</b>.</i>"],
        ["Infinitiv", "mastar (-mek, -mak)", "<i>lernen</i> = öğrenmek"],
        ["Stamm", "kök", "<i><b>lern</b>en</i>"],
        ["Endung", "ek", "<i>lern<b>e</b>, lern<b>st</b></i>"],
        ["Konjugation", "çekim (fiile kişi eki getirme)", "<i>ich lerne, du lernst</i>"],
        ["Singular / Plural", "tekil / çoğul", "<i>das Buch / die Bücher</i>"],
        ["Präsens / Perfekt", "şimdiki / geçmiş zaman", "<i>ich lerne / ich habe gelernt</i>"]
      ]
    },
    {
      type: "table",
      grammar: true,
      title: "Hâller (Kasus): Türkçe'yle bağlantı",
      head: ["Almanca hâl", "Türkçe'deki yakın karşılığı", "Soru", "Örnek"],
      rows: [
        ["Nominativ", "yalın hâl (özne)", "Wer? Was? (kim? ne?)", "<i><b>Der Mann</b> kommt.</i> = Adam geliyor."],
        ["Akkusativ", "belirtme hâli (-i)", "Wen? Was? (kimi? neyi?)", "<i>Ich sehe <b>den Mann</b>.</i> = Adam<b>ı</b> görüyorum."],
        ["Dativ", "yönelme hâli (-e)", "Wem? (kime?)", "<i>Ich helfe <b>dem Mann</b>.</i> = Adam<b>a</b> yardım ediyorum."],
        ["Genitiv", "tamlayan hâli (-in)", "Wessen? (kimin?)", "<i>das Auto <b>des Mannes</b></i> = adam<b>ın</b> arabası"]
      ],
      note: "Türkçe'de hâl, ismin sonundaki ekle gösterilir (adam<b>ı</b>, adam<b>a</b>). Almanca'da ise genelde <b>artikel değişir</b> (der → den → dem). Mantık aynı, yeri farklı."
    },
    {
      type: "tip",
      title: "Endişelenme",
      html:
        "<p>Bu terimlerin hepsini şimdi ezberlemen gerekmiyor. Derslerde her terim ilk kez geçtiğinde yeniden açıklanacak. Takıldığında bu sayfaya ya da <b>Gramer</b> sayfasına dön.</p>"
    }
  ],
  summary: [
    "<b>Nomen</b> = isim, <b>Verb</b> = fiil, <b>Adjektiv</b> = sıfat, <b>Pronomen</b> = zamir.",
    "<b>Konjugation</b> = fiil çekimi: <i>ich lerne, du lernst</i>, tıpkı Türkçe'deki <i>öğreniyor-um, öğreniyor-sun</i> gibi.",
    "Hâller: Nominativ (yalın), Akkusativ (-i), Dativ (-e), Genitiv (-in). Almanca'da hâli çoğunlukla <b>artikel</b> gösterir."
  ],
  exercises: [
    { t: "mc", q: "\"Verb\" ne demek?", o: ["isim", "fiil", "sıfat"], a: 1 },
    { t: "mc", q: "\"Ich lerne Deutsch.\" cümlesinde özne (Subjekt) hangisi?", o: ["Ich", "lerne", "Deutsch"], a: 0 },
    { t: "mc", q: "\"Ich lerne Deutsch.\" cümlesinde fiil hangisi?", o: ["Ich", "lerne", "Deutsch"], a: 1 },
    { t: "mc", q: "\"schön\" hangi sözcük türü?", o: ["Nomen (isim)", "Verb (fiil)", "Adjektiv (sıfat)"], a: 2 },
    { t: "mc", q: "\"Infinitiv\" Türkçe'de neye karşılık gelir?", o: ["mastar (-mek, -mak)", "geçmiş zaman", "çoğul"], a: 0 },
    { t: "mc", q: "Akkusativ, Türkçe'deki hangi hâle benzer?", o: ["-i hâli (belirtme)", "-e hâli (yönelme)", "-de hâli (bulunma)"], a: 0, ex: "Adamı görüyorum → Ich sehe den Mann." },
    { t: "mc", q: "Dativ, Türkçe'deki hangi hâle benzer?", o: ["-i hâli", "-e hâli", "-den hâli"], a: 1, ex: "Adama yardım ediyorum → Ich helfe dem Mann." },
    { t: "mc", q: "Almanca'da isimler hangi harfle başlar?", o: ["küçük", "büyük"], a: 1 }
  ]
};
