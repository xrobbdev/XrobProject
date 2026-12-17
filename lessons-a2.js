/* A2 dersleri. Biçim için lessons-a1.js dosyasının başındaki açıklamaya bak. */
window.LESSONS = window.LESSONS || {};

/* ───────────────────────── A2-1. Präteritum: war, hatte, konnte ───────────────────────── */
window.LESSONS["a2-01"] = {
  minutes: 30,
  goals: [
    "sein ve haben fiillerinin kısa geçmişini kullanmak: war, hatte",
    "Modal fiillerin geçmişi: konnte, musste, wollte…",
    "Konuşmada hangi fiil için Perfekt, hangisi için Präteritum seçileceğini bilmek"
  ],
  intro:
    "A1'de Perfekt'i öğrendin: <i>Ich habe gegessen.</i> Ama <b>sein</b>, <b>haben</b> ve <b>modal fiiller</b> için Almanlar konuşmada bile genelde kısa geçmişi (Präteritum) kullanır: \"Dün yorgun<b>dum</b>\" → <i>Ich <b>war</b> gestern müde.</i> (\"Ich bin müde gewesen\" doğru ama daha az kullanılır.)",
  sections: [
    {
      type: "table",
      grammar: true,
      title: "sein ve haben: Präteritum",
      head: ["", "sein", "haben"],
      rows: [
        ["ich", "war", "hatte"],
        ["du", "warst", "hattest"],
        ["er / sie / es", "war", "hatte"],
        ["wir", "waren", "hatten"],
        ["ihr", "wart", "hattet"],
        ["sie / Sie", "waren", "hatten"]
      ],
      note: "Şimdiki zamandaki modal fiiller gibi, <b>ich</b> ve <b>er/sie/es</b> formları aynıdır."
    },
    {
      type: "table",
      grammar: true,
      title: "Modal fiiller: Präteritum",
      head: ["Mastar", "ich / er", "du", "wir / sie", "Türkçesi"],
      rows: [
        ["können", "konnte", "konntest", "konnten", "-ebildim"],
        ["müssen", "musste", "musstest", "mussten", "-mek zorunda kaldım"],
        ["wollen", "wollte", "wolltest", "wollten", "istedim"],
        ["dürfen", "durfte", "durftest", "durften", "-ebildim (izin)"],
        ["sollen", "sollte", "solltest", "sollten", "-meliydim"]
      ],
      note: "Geçmişte <b>umlaut düşer</b>: können → k<b>o</b>nnte, müssen → m<b>u</b>sste. <b>möchten</b>'in geçmişi yoktur, yerine <b>wollte</b> kullanılır."
    },
    {
      type: "tip",
      title: "Türkçe ile karşılaştır",
      html:
        "<ul><li>Konuşmada basit kural: <b>sein, haben, modal fiiller → Präteritum</b>, diğer bütün fiiller → Perfekt. <i>Ich <b>war</b> im Urlaub. Ich <b>habe</b> viel <b>gesehen</b>.</i></li>" +
        "<li><b>es gab</b> = vardı: <i>Es gab ein Problem.</i> (Bir sorun vardı.)</li></ul>"
    },
    {
      type: "vocab",
      title: "Zaman ifadeleri",
      items: [
        { de: "gestern", tr: "dün" },
        { de: "vorgestern", tr: "önceki gün" },
        { de: "letzte Woche", tr: "geçen hafta" },
        { de: "letztes Jahr", tr: "geçen yıl" },
        { de: "früher", tr: "eskiden" },
        { de: "damals", tr: "o zamanlar" },
        { de: "als Kind", tr: "çocukken" },
        { de: "vor zwei Jahren", tr: "iki yıl önce" }
      ]
    },
    {
      type: "examples",
      title: "Örnek cümleler",
      items: [
        { de: "Als Kind wollte ich Pilot werden.", tr: "Çocukken pilot olmak istiyordum." },
        { de: "Letzte Woche war ich krank.", tr: "Geçen hafta hastaydım." },
        { de: "Wir hatten keine Zeit.", tr: "Vaktimiz yoktu." },
        { de: "Ich musste lange warten.", tr: "Uzun süre beklemek zorunda kaldım." }
      ]
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ Ich habe gestern müde gewesen. &nbsp; ✓ Ich <b>war</b> gestern müde.</p>" +
        "<p>✗ Ich möchtete … &nbsp; ✓ Ich <b>wollte</b> …</p>" +
        "<p><b>konnte</b> (yapabildim) ≠ <b>könnte</b> (yapabilirdim, kibar rica). Bu ikisini A2-9'da ayrıntılı göreceğiz.</p>"
    }
  ],
  summary: [
    "sein → <b>war</b>, haben → <b>hatte</b>.",
    "Modal fiiller: konnte, musste, wollte, durfte, sollte (umlaut düşer).",
    "Konuşmada: sein/haben/modal → Präteritum, diğer fiiller → Perfekt."
  ],
  exercises: [
    { t: "fill", q: "Gestern ___ ich krank. (sein)", a: ["war"], h: "Dün hastaydım.", ex: "sein'in geçmişi: ich war." },
    { t: "fill", q: "Wir ___ keine Zeit. (haben)", a: ["hatten"], h: "Vaktimiz yoktu.", ex: "haben'in geçmişi: wir hatten." },
    { t: "fill", q: "___ du gestern zu Hause? (sein)", a: ["Warst"], h: "Dün evde miydin?", ex: "sein'in geçmişi: du warst. Soruda fiil başta." },
    { t: "fill", q: "Er ___ nicht kommen. (können)", a: ["konnte"], h: "Gelemedi.", ex: "können'in geçmişi: er konnte (umlaut düşer)." },
    { t: "fill", q: "Ich ___ früh aufstehen. (müssen)", a: ["musste"], h: "Erken kalkmak zorunda kaldım.", ex: "müssen'in geçmişi: ich musste." },
    { t: "mc", q: "Als Kind ___ ich Pilot werden.", o: ["möchtete", "wollte", "mochte"], a: 1, ex: "möchten'in geçmişi yoktur → wollte." },
    { t: "mc", q: "\"Ich war müde.\" ne demek?", o: ["Yorgundum.", "Yorgunum.", "Yorgun olacağım."], a: 0, ex: "war = sein'in geçmişi → yorgundum." },
    { t: "mc", q: "Ihr ___ im Urlaub, oder?", o: ["wart", "wartet", "waren"], a: 0, ex: "sein'in geçmişi: ihr wart." },
    { t: "mc", q: "\"Dün gelemedim.\"", o: ["Ich konnte gestern nicht kommen.", "Ich könnte gestern nicht kommen.", "Ich kann gestern nicht kommen."], a: 0, ex: "konnte = yapabildim (geçmiş). könnte = yapabilirdim (kibar/varsayım)." },
    { t: "order", w: ["Ich", "hatte", "gestern", "keine", "Zeit"], a: ["Ich hatte gestern keine Zeit"], tr: "Dün vaktim yoktu." },
    { t: "order", w: ["Wo", "warst", "du", "gestern"], a: ["Wo warst du gestern"], tr: "Dün neredeydin?" },
    { t: "listen", de: "Das Wetter war sehr schön.", tr: "Hava çok güzeldi.", p: "Duyduğun cümleyi yaz." }
  ]
};

/* ───────────────────────── A2-2. Wechselpräpositionen ───────────────────────── */
window.LESSONS["a2-02"] = {
  minutes: 40,
  goals: [
    "İki hâlli edatları tanımak: in, an, auf, über, unter, vor, hinter, neben, zwischen",
    "Wo? → Dativ, Wohin? → Akkusativ kuralını uygulamak",
    "liegen/legen, stehen/stellen, sitzen/setzen, hängen fiillerini ayırt etmek"
  ],
  intro:
    "Bazı edatlar duruma göre <b>Dativ</b> ya da <b>Akkusativ</b> alır. Soru basit: Bir şey <b>bir yerde mi</b> duruyor (<b>Wo?</b> nerede?), yoksa <b>bir yere mi</b> gidiyor (<b>Wohin?</b> nereye?)",
  sections: [
    {
      type: "table",
      grammar: true,
      title: "Wo? mu, Wohin? mi?",
      head: ["", "Wo? → Dativ (yer, -de)", "Wohin? → Akkusativ (yön, -e)"],
      rows: [
        ["auf", "Das Buch liegt auf <b>dem</b> Tisch.", "Ich lege das Buch auf <b>den</b> Tisch."],
        ["in", "Ich bin <b>im</b> Kino.", "Ich gehe <b>ins</b> Kino."],
        ["an", "Das Bild hängt an <b>der</b> Wand.", "Ich hänge das Bild an <b>die</b> Wand."],
        ["unter", "Die Katze schläft unter <b>dem</b> Bett.", "Die Katze läuft unter <b>das</b> Bett."],
        ["neben", "Die Lampe steht neben <b>dem</b> Sofa.", "Ich stelle die Lampe neben <b>das</b> Sofa."]
      ],
      note: "Dokuz edat: <b>in, an, auf, über, unter, vor, hinter, neben, zwischen</b>. Kaynaşmalar: in dem = <b>im</b>, in das = <b>ins</b>, an dem = <b>am</b>, an das = <b>ans</b>."
    },
    {
      type: "table",
      grammar: true,
      title: "Durum fiili ve hareket fiili",
      head: ["Wo? (durum, Dativ)", "Wohin? (hareket, Akkusativ)", "Türkçesi"],
      rows: [
        ["liegen, lag", "legen, legte", "(yatay) durmak / koymak"],
        ["stehen, stand", "stellen, stellte", "(dik) durmak / koymak"],
        ["sitzen, saß", "(sich) setzen", "oturuyor olmak / oturmak, oturtmak"],
        ["hängen, hing", "hängen, hängte", "asılı durmak / asmak"]
      ],
      note: "Kitap masada <i>liegt</i> (yatay), şişe masada <i>steht</i> (dik)."
    },
    {
      type: "tip",
      title: "Türkçe ile karşılaştır",
      html:
        "<ul><li>Türkçe'deki <b>-de</b> (masa<b>da</b>) → Dativ: <i>auf dem Tisch</i>. Türkçe'deki <b>-e</b> (masa<b>ya</b>) → Akkusativ: <i>auf den Tisch</i>.</li>" +
        "<li>Dikkat: A1'de \"Dativ ≈ -e hâli\" demiştik. O kural fiillerin nesnesi için geçerli (<i>Ich helfe dir</i>). Bu edatlarda ise yön (-e) <b>Akkusativ</b>, yer (-de) <b>Dativ</b>'dir.</li></ul>"
    },
    {
      type: "vocab",
      title: "Ev ve eşyalar",
      items: [
        { de: "der Schrank", pl: "die Schränke", tr: "dolap" },
        { de: "das Bett", pl: "die Betten", tr: "yatak" },
        { de: "das Sofa", pl: "die Sofas", tr: "kanepe" },
        { de: "das Regal", pl: "die Regale", tr: "raf" },
        { de: "der Teppich", pl: "die Teppiche", tr: "halı" },
        { de: "die Wand", pl: "die Wände", tr: "duvar" },
        { de: "die Küche", pl: "die Küchen", tr: "mutfak" },
        { de: "das Bad", pl: "die Bäder", tr: "banyo" },
        { de: "das Wohnzimmer", tr: "oturma odası" },
        { de: "das Schlafzimmer", tr: "yatak odası" },
        { de: "der Kühlschrank", tr: "buzdolabı" },
        { de: "der Schlüssel", tr: "anahtar" }
      ]
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ Ich gehe im Kino. &nbsp; ✓ Ich gehe <b>ins</b> Kino.</p>" +
        "<p>✗ Ich lege das Buch auf dem Tisch. &nbsp; ✓ … auf <b>den</b> Tisch.</p>" +
        "<p>✗ Ich stehe die Flasche in den Kühlschrank. &nbsp; ✓ Ich <b>stelle</b> die Flasche …</p>"
    }
  ],
  summary: [
    "<b>Wo?</b> (nerede, durum) → Dativ; <b>Wohin?</b> (nereye, hareket) → Akkusativ.",
    "liegen/legen, stehen/stellen, sitzen/setzen, hängen.",
    "im = in dem, ins = in das."
  ],
  exercises: [
    { t: "fill", q: "Das Buch liegt auf ___ Tisch.", a: ["dem"], h: "Kitap masanın üstünde duruyor.", ex: "liegen (durum) → Wo? → Dativ: der Tisch → dem Tisch." },
    { t: "fill", q: "Ich lege das Buch auf ___ Tisch.", a: ["den"], h: "Kitabı masanın üstüne koyuyorum.", ex: "legen (hareket) → Wohin? → Akkusativ: der Tisch → den Tisch." },
    { t: "mc", q: "Ich gehe ___ Kino.", o: ["im", "ins"], a: 1, ex: "Hareket (Wohin?) → in das = ins." },
    { t: "mc", q: "Ich bin ___ Kino.", o: ["im", "ins"], a: 0, ex: "Yer (Wo?) → in dem = im." },
    { t: "fill", q: "Das Bild hängt an ___ Wand.", a: ["der"], h: "Resim duvarda asılı. (die Wand)", ex: "hängen (asılı durmak) → Wo? → Dativ: die Wand → der Wand." },
    { t: "fill", q: "Ich hänge das Bild an ___ Wand.", a: ["die"], h: "Resmi duvara asıyorum.", ex: "hängen (asmak, hareket) → Wohin? → Akkusativ: die Wand." },
    { t: "mc", q: "\"Wohin?\" sorusunda bu edatlar hangi hâli alır?", o: ["Dativ", "Akkusativ"], a: 1, ex: "Wohin? (nereye, hareket) → Akkusativ. Wo? (nerede) → Dativ." },
    { t: "mc", q: "\"Kedi kanepenin altında uyuyor.\"", o: ["Die Katze schläft auf dem Sofa.", "Die Katze schläft unter dem Sofa.", "Die Katze schläft unter das Sofa."], a: 1, ex: "unter = altında; uyumak bir durumdur (Wo?) → Dativ: unter dem Sofa." },
    { t: "mc", q: "Ich ___ die Flasche in den Kühlschrank.", o: ["stelle", "stehe"], a: 0, ex: "Hareket → stellen." },
    { t: "art", n: "Schrank", a: "der", tr: "dolap" },
    { t: "order", w: ["Die", "Lampe", "steht", "neben", "dem", "Bett"], a: ["Die Lampe steht neben dem Bett"], tr: "Lamba yatağın yanında duruyor." },
    { t: "listen", de: "Der Schlüssel liegt auf dem Tisch.", tr: "Anahtar masanın üstünde.", p: "Duyduğun cümleyi yaz." }
  ]
};

/* ───────────────────────── A2-3. Nebensätze: weil, dass, wenn ───────────────────────── */
window.LESSONS["a2-03"] = {
  minutes: 40,
  goals: [
    "weil, dass ve wenn ile yan cümle kurmak",
    "Yan cümlede çekimli fiili sona koymak",
    "weil ile denn arasındaki farkı bilmek"
  ],
  intro:
    "Müjde: Almanca yan cümlelerde fiil <b>en sona</b> gider, tıpkı Türkçe'deki gibi! \"Hasta <b>olduğum</b> için evde kalıyorum\" → <i>Ich bleibe zu Hause, weil ich krank <b>bin</b>.</i>",
  sections: [
    {
      type: "table",
      grammar: true,
      title: "Üç önemli bağlaç",
      head: ["Bağlaç", "Türkçesi", "Örnek"],
      rows: [
        ["weil", "çünkü, -dığı için", "Ich lerne Deutsch, weil ich in Deutschland <b>arbeite</b>."],
        ["dass", "-dığını, -ceğini", "Ich glaube, dass er heute <b>kommt</b>."],
        ["wenn", "-se, -dığında", "Wenn ich Zeit <b>habe</b>, <b>besuche</b> ich dich."]
      ],
      note: "Yan cümleden önce her zaman <b>virgül</b> konur."
    },
    {
      type: "table",
      grammar: true,
      title: "Fiil sona: özel durumlar",
      head: ["Durum", "Ana cümlede", "Yan cümlede"],
      rows: [
        ["Ayrılabilen fiil", "Ich stehe früh <b>auf</b>.", "…, weil ich früh <b>aufstehe</b>."],
        ["Modal fiil", "Ich <b>muss</b> arbeiten.", "…, weil ich arbeiten <b>muss</b>."],
        ["Perfekt", "Ich <b>habe</b> viel gelernt.", "…, dass ich viel gelernt <b>habe</b>."]
      ]
    },
    {
      type: "text",
      grammar: true,
      title: "Yan cümle başa gelirse",
      html:
        "<p>Yan cümle bütünüyle <b>1. pozisyon</b> sayılır. Bu yüzden ana cümle doğrudan <b>fiille</b> başlar:</p>" +
        "<p><i>Wenn es regnet, <b>bleiben</b> wir zu Hause.</i> (Yağmur yağarsa evde kalırız.)</p>" +
        "<p>Ortada iki fiil yan yana gelir: <i>…regnet, bleiben…</i>. Bu doğru!</p>"
    },
    {
      type: "text",
      grammar: true,
      title: "weil mi, denn mi?",
      html:
        "<p>İkisi de \"çünkü\" demek ama cümle yapıları farklı:</p>" +
        "<p><b>weil</b> → fiil sona: <i>Ich komme nicht, weil ich krank <b>bin</b>.</i></p>" +
        "<p><b>denn</b> → normal sıra (fiil 2.): <i>Ich komme nicht, denn ich <b>bin</b> krank.</i></p>"
    },
    {
      type: "vocab",
      title: "Faydalı fiiller",
      items: [
        { de: "glauben", tr: "inanmak, sanmak" },
        { de: "denken", tr: "düşünmek" },
        { de: "hoffen", tr: "ummak" },
        { de: "wissen", tr: "bilmek (ich weiß, du weißt)" },
        { de: "sagen", tr: "söylemek" },
        { de: "finden", tr: "bulmak, (fikir) düşünmek" }
      ]
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ …, weil ich bin krank. &nbsp; ✓ …, weil ich krank <b>bin</b>.</p>" +
        "<p>✗ Wenn ich Zeit habe, ich besuche dich. &nbsp; ✓ Wenn ich Zeit habe, <b>besuche ich</b> dich.</p>" +
        "<p>✗ …, weil ich früh stehe auf. &nbsp; ✓ …, weil ich früh <b>aufstehe</b>.</p>"
    }
  ],
  summary: [
    "weil, dass, wenn → çekimli fiil <b>sona</b> gider (Türkçe gibi).",
    "Yan cümle başta ise ana cümle fiille başlar: <i>Wenn …, komme ich.</i>",
    "denn de \"çünkü\" demek ama fiili sona göndermez."
  ],
  exercises: [
    { t: "order", w: ["Ich", "bleibe", "zu", "Hause", "weil", "ich", "krank", "bin"], a: ["Ich bleibe zu Hause, weil ich krank bin"], tr: "Hasta olduğum için evde kalıyorum." },
    { t: "fill", q: "Ich lerne Deutsch, weil ich in Deutschland arbeiten ___. (möchten)", a: ["möchte"], h: "Almanya'da çalışmak istediğim için Almanca öğreniyorum.", ex: "Yan cümlede çekimli fiil (möchte) sona gider." },
    { t: "mc", q: "Ich weiß, dass er heute ___.", o: ["kommt nicht", "nicht kommt"], a: 1, ex: "Yan cümlede çekimli fiil en sondadır." },
    { t: "mc", q: "Wenn ich Zeit habe, ___.", o: ["ich besuche dich", "besuche ich dich"], a: 1, ex: "Yan cümle 1. pozisyonda → ana cümle fiille başlar." },
    { t: "mc", q: "Ich komme nicht, ___ ich bin krank.", o: ["weil", "denn"], a: 1, ex: "Fiil 2. sırada → denn." },
    { t: "fill", q: "Ich glaube, ___ das richtig ist.", a: ["dass"], h: "Bunun doğru olduğunu düşünüyorum.", ex: "dass = -dığını. \"Düşünüyorum ki …\" yapısı." },
    { t: "fill", q: "___ es regnet, bleiben wir zu Hause.", a: ["Wenn"], h: "Yağmur yağarsa evde kalırız.", ex: "wenn = -se, -dığında. Yan cümle başta olduğu için ana cümle fiille başlar: bleiben wir." },
    { t: "fill", q: "Ich bin müde, weil ich früh ___ musste. (aufstehen)", a: ["aufstehen"], h: "Erken kalkmak zorunda kaldığım için yorgunum.", ex: "Modal fiilli yan cümle: mastar (aufstehen) + modal fiil (musste) en sonda." },
    { t: "mc", q: "Rufst du mich an, wenn du ___?", o: ["ankommst", "kommst an"], a: 0, ex: "Yan cümlede ayrılabilen fiil birleşik kalır." },
    { t: "mc", q: "\"weil\" ne demek?", o: ["ama", "çünkü, -dığı için", "eğer"], a: 1, ex: "weil = çünkü / -dığı için. Fiili sona gönderir." },
    { t: "order", w: ["Er", "sagt", "dass", "er", "keine", "Zeit", "hat"], a: ["Er sagt, dass er keine Zeit hat"], tr: "Vakti olmadığını söylüyor." },
    { t: "listen", de: "Ich hoffe, dass es dir gut geht.", tr: "Umarım iyisindir.", p: "Duyduğun cümleyi yaz." }
  ]
};

/* ───────────────────────── A2-4. Dönüşlü fiiller ───────────────────────── */
window.LESSONS["a2-04"] = {
  minutes: 30,
  goals: [
    "Dönüşlü zamirleri öğrenmek: mich, dich, sich, uns, euch",
    "Sık kullanılan dönüşlü fiilleri kullanmak",
    "mich ile mir arasındaki farkı bilmek (Ich wasche mir die Hände)"
  ],
  intro:
    "Türkçe'de dönüşlülük bir ekle yapılır: yıka<b>n</b>mak, giyi<b>n</b>mek, buluş<b>mak</b>. Almanca'da ise fiilin yanına bir <b>dönüşlü zamir</b> gelir: <i>sich waschen</i> (yıkanmak), <i>sich anziehen</i> (giyinmek), <i>sich treffen</i> (buluşmak).",
  sections: [
    {
      type: "table",
      grammar: true,
      title: "Dönüşlü zamirler: sich freuen (sevinmek)",
      head: ["", "Akkusativ", "Dativ", "Örnek"],
      rows: [
        ["ich", "mich", "mir", "Ich freue <b>mich</b>."],
        ["du", "dich", "dir", "Freust du <b>dich</b>?"],
        ["er / sie / es", "sich", "sich", "Er freut <b>sich</b>."],
        ["wir", "uns", "uns", "Wir freuen <b>uns</b>."],
        ["ihr", "euch", "euch", "Ihr freut <b>euch</b>."],
        ["sie / Sie", "sich", "sich", "Sie freuen <b>sich</b>."]
      ],
      note: "Cümlede başka bir nesne varsa <b>Dativ</b> kullanılır: <i>Ich wasche <b>mich</b>.</i> (Yıkanıyorum.) ama <i>Ich wasche <b>mir</b> die Hände.</i> (Ellerimi yıkıyorum.)"
    },
    {
      type: "vocab",
      title: "Sık kullanılan dönüşlü fiiller",
      items: [
        { de: "sich freuen", tr: "sevinmek" },
        { de: "sich waschen", tr: "yıkanmak" },
        { de: "sich anziehen", tr: "giyinmek" },
        { de: "sich ausziehen", tr: "soyunmak" },
        { de: "sich treffen", tr: "buluşmak" },
        { de: "sich fühlen", tr: "hissetmek (kendini)" },
        { de: "sich ausruhen", tr: "dinlenmek" },
        { de: "sich beeilen", tr: "acele etmek" },
        { de: "sich setzen", tr: "oturmak" },
        { de: "sich erinnern an", tr: "hatırlamak" },
        { de: "sich interessieren für", tr: "ilgilenmek" },
        { de: "sich vorstellen", tr: "kendini tanıtmak" }
      ]
    },
    {
      type: "table",
      grammar: true,
      title: "Zamirin yeri",
      head: ["Cümle türü", "Örnek"],
      rows: [
        ["Normal", "Ich <b>ziehe mich</b> schnell an."],
        ["Fiil başta (soru)", "<b>Fühlst</b> du <b>dich</b> gut?"],
        ["Modal fiilli", "Wir müssen <b>uns</b> beeilen."],
        ["Yan cümle", "…, weil ich <b>mich</b> nicht gut <b>fühle</b>."]
      ],
      note: "Dönüşlü zamir genelde çekimli fiilden hemen sonra gelir."
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ Ich freue. &nbsp; ✓ Ich freue <b>mich</b>.</p>" +
        "<p>✗ Ich wasche mich die Hände. &nbsp; ✓ Ich wasche <b>mir</b> die Hände.</p>" +
        "<p>✗ Wir treffen sich. &nbsp; ✓ Wir treffen <b>uns</b>.</p>"
    }
  ],
  summary: [
    "mich, dich, sich, uns, euch, sich.",
    "Başka nesne varsa Dativ: <i>Ich wasche <b>mir</b> die Hände.</i>",
    "Dönüşlü zamir çekimli fiilden hemen sonra gelir."
  ],
  exercises: [
    { t: "fill", q: "Ich freue ___ auf das Wochenende.", a: ["mich"], h: "Hafta sonunu dört gözle bekliyorum.", ex: "sich freuen: ich freue mich." },
    { t: "fill", q: "Wie fühlst du ___?", a: ["dich"], h: "Kendini nasıl hissediyorsun?", ex: "sich fühlen: du fühlst dich." },
    { t: "fill", q: "Wir treffen ___ um acht.", a: ["uns"], h: "Sekizde buluşuyoruz.", ex: "sich treffen: wir treffen uns." },
    { t: "fill", q: "Er wäscht ___ jeden Morgen.", a: ["sich"], h: "Her sabah yıkanıyor.", ex: "er/sie/es için dönüşlü zamir: sich." },
    { t: "mc", q: "Ich wasche ___ die Hände.", o: ["mich", "mir"], a: 1, ex: "Başka bir nesne (die Hände) var → Dativ: mir." },
    { t: "fill", q: "Wir müssen ___ beeilen.", a: ["uns"], h: "Acele etmeliyiz.", ex: "Modal fiilli cümlede dönüşlü zamir modal fiilden sonra gelir: müssen uns beeilen." },
    { t: "mc", q: "\"sich anziehen\" ne demek?", o: ["giyinmek", "soyunmak", "taşınmak"], a: 0, ex: "sich anziehen = giyinmek. sich ausziehen = soyunmak." },
    { t: "fill", q: "Setzen Sie ___ bitte!", a: ["sich"], h: "Lütfen oturun!", ex: "Sie için dönüşlü zamir: sich. Setzen Sie sich!" },
    { t: "mc", q: "Interessierst du dich ___ Fußball?", o: ["für", "an", "auf"], a: 0, ex: "sich interessieren für = -e ilgi duymak. Edat hep für." },
    { t: "order", w: ["Ich", "ziehe", "mich", "schnell", "an"], a: ["Ich ziehe mich schnell an"], tr: "Hızlıca giyiniyorum." },
    { t: "order", w: ["Erinnerst", "du", "dich", "an", "mich"], a: ["Erinnerst du dich an mich"], tr: "Beni hatırlıyor musun?" },
    { t: "listen", de: "Ich freue mich sehr.", tr: "Çok seviniyorum.", p: "Duyduğun cümleyi yaz." }
  ]
};

/* ───────────────────────── A2-5. Komparativ & Superlativ ───────────────────────── */
window.LESSONS["a2-05"] = {
  minutes: 30,
  goals: [
    "Karşılaştırma yapmak: schneller als",
    "Eşitlik: so schnell wie",
    "En üstünlük: am schnellsten; düzensiz formlar (gut, viel, gern)"
  ],
  intro:
    "Türkçe'de \"daha\" ve \"en\" ayrı kelimelerdir. Almanca'da ise sıfata ek gelir: schnell → schnell<b>er</b> (daha hızlı) → am schnell<b>sten</b> (en hızlı). \"-den daha\" için <b>als</b> kullanılır: \"Ali Can'<b>dan</b> daha büyük\" → <i>Ali ist älter <b>als</b> Can.</i>",
  sections: [
    {
      type: "table",
      grammar: true,
      title: "Kural",
      head: ["Sıfat", "Komparativ (daha)", "Superlativ (en)"],
      rows: [
        ["schnell", "schnell<b>er</b>", "am schnell<b>sten</b>"],
        ["billig", "billig<b>er</b>", "am billig<b>sten</b>"],
        ["alt", "<b>ä</b>lter", "am <b>ä</b>lt<b>esten</b>"],
        ["jung", "j<b>ü</b>nger", "am j<b>ü</b>ngsten"],
        ["groß", "gr<b>ö</b>ßer", "am gr<b>ö</b>ßten"],
        ["kalt / warm", "k<b>ä</b>lter / w<b>ä</b>rmer", "am kältesten / am wärmsten"]
      ],
      note: "Tek heceli birçok sıfat umlaut alır. -t, -d, -s, -ß, -z ile bitenlerde Superlativ'e <b>e</b> eklenir: am ält<b>e</b>sten."
    },
    {
      type: "table",
      grammar: true,
      title: "Düzensiz formlar (ezberle)",
      head: ["Sıfat", "Komparativ", "Superlativ", "Türkçesi"],
      rows: [
        ["gut", "besser", "am besten", "iyi"],
        ["viel", "mehr", "am meisten", "çok"],
        ["gern", "lieber", "am liebsten", "seve seve"],
        ["hoch", "höher", "am höchsten", "yüksek"],
        ["nah", "näher", "am nächsten", "yakın"]
      ]
    },
    {
      type: "table",
      grammar: true,
      title: "als mı, wie mi?",
      head: ["Anlam", "Yapı", "Örnek"],
      rows: [
        ["Farklı (-den daha)", "Komparativ + <b>als</b>", "Berlin ist größer <b>als</b> München."],
        ["Eşit (kadar)", "<b>so</b> + sıfat + <b>wie</b>", "Ali ist <b>so</b> alt <b>wie</b> Can."]
      ]
    },
    {
      type: "vocab",
      title: "Sık kullanılan sıfatlar",
      items: [
        { de: "schnell", tr: "hızlı" }, { de: "langsam", tr: "yavaş" },
        { de: "teuer", tr: "pahalı (teurer!)" }, { de: "billig", tr: "ucuz" },
        { de: "groß", tr: "büyük" }, { de: "klein", tr: "küçük" },
        { de: "alt", tr: "yaşlı, eski" }, { de: "jung", tr: "genç" },
        { de: "schön", tr: "güzel" }, { de: "schwer", tr: "zor, ağır" },
        { de: "leicht", tr: "kolay, hafif" }, { de: "laut", tr: "gürültülü, yüksek sesli" }
      ]
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ mehr schön &nbsp; ✓ <b>schöner</b> <small>(Almanca'da \"daha\" için ayrı kelime kullanılmaz)</small></p>" +
        "<p>✗ besser wie du &nbsp; ✓ besser <b>als</b> du</p>" +
        "<p>✗ am bestens &nbsp; ✓ am <b>besten</b></p>"
    }
  ],
  summary: [
    "daha: sıfat + <b>-er</b>; en: <b>am</b> + sıfat + <b>-sten</b>.",
    "-den daha → <b>als</b>; … kadar → <b>so … wie</b>.",
    "Düzensiz: gut → besser, viel → mehr, gern → lieber."
  ],
  exercises: [
    { t: "fill", q: "Berlin ist ___ als München. (groß)", a: ["größer"], h: "Berlin Münih'ten daha büyük.", ex: "groß → größer (umlaut alır)." },
    { t: "fill", q: "Ich trinke ___ Tee als Kaffee. (gern)", a: ["lieber"], h: "Çayı kahveden daha çok severim.", ex: "gern düzensiz: gern → lieber → am liebsten." },
    { t: "mc", q: "Ali ist älter ___ Can.", o: ["als", "wie", "von"], a: 0, ex: "Farklılık (daha …-den) → als." },
    { t: "mc", q: "Ali ist so alt ___ Can.", o: ["als", "wie"], a: 1, ex: "Eşitlik (… kadar) → so … wie." },
    { t: "fill", q: "Dieses Restaurant ist am ___. (gut)", a: ["besten"], h: "Bu restoran en iyisi.", ex: "gut düzensiz: gut → besser → am besten." },
    { t: "mc", q: "\"viel\" kelimesinin Komparativ'i:", o: ["vieler", "mehr", "mehrer"], a: 1, ex: "viel düzensiz: viel → mehr → am meisten." },
    { t: "fill", q: "Im Winter ist es ___ als im Herbst. (kalt)", a: ["kälter"], h: "Kışın sonbahardan daha soğuk.", ex: "kalt → kälter (umlaut alır)." },
    { t: "mc", q: "\"en hızlı\"", o: ["am schnellsten", "am schneller", "das schnellst"], a: 0, ex: "Superlativ: am + sıfat + sten → am schnellsten." },
    { t: "mc", q: "Hangisi doğru?", o: ["Das ist mehr schön.", "Das ist schöner."], a: 1, ex: "Almanca'da \"daha\" için mehr kullanılmaz, sıfat -er eki alır: schöner." },
    { t: "fill", q: "Am ___ esse ich Pizza. (gern)", a: ["liebsten"], h: "En çok pizza yemeyi severim.", ex: "gern → lieber → am liebsten." },
    { t: "order", w: ["Mein", "Bruder", "ist", "jünger", "als", "ich"], a: ["Mein Bruder ist jünger als ich"], tr: "Erkek kardeşim benden küçük." },
    { t: "listen", de: "Heute ist es wärmer als gestern.", tr: "Bugün dünden daha sıcak.", p: "Duyduğun cümleyi yaz." }
  ]
};

/* ───────────────────────── A2-6. Sıfat çekimi ───────────────────────── */
window.LESSONS["a2-06"] = {
  minutes: 45,
  goals: [
    "İsmin önündeki sıfatın neden ek aldığını anlamak",
    "der/die/das'tan sonra sıfat ekleri: -e / -en",
    "ein/eine'den sonra sıfat ekleri: -er / -e / -es / -en"
  ],
  intro:
    "Türkçe'de sıfat hiç değişmez: \"eski ev\", \"eski evde\", \"eski evler\". Almanca'da ise ismin <b>önündeki</b> sıfat ek alır: <i>der alt<b>e</b> Mann, ein alt<b>er</b> Mann, mit dem alt<b>en</b> Mann</i>. Fiilden sonra gelen sıfat ise ek almaz: <i>Der Mann ist <b>alt</b>.</i>",
  sections: [
    {
      type: "table",
      grammar: true,
      title: "der / die / das'tan sonra",
      head: ["", "Eril", "Dişil", "Nötr", "Çoğul"],
      rows: [
        ["Nominativ", "der alt<b>e</b> Mann", "die alt<b>e</b> Frau", "das alt<b>e</b> Haus", "die alt<b>en</b> Leute"],
        ["Akkusativ", "den alt<b>en</b> Mann", "die alt<b>e</b> Frau", "das alt<b>e</b> Haus", "die alt<b>en</b> Leute"],
        ["Dativ", "dem alt<b>en</b> Mann", "der alt<b>en</b> Frau", "dem alt<b>en</b> Haus", "den alt<b>en</b> Leuten"]
      ],
      note: "Kısa kural: Sadece beş yerde <b>-e</b> var (Nominativ tekil + die/das Akkusativ). Geri kalan her yerde <b>‑en</b>."
    },
    {
      type: "table",
      grammar: true,
      title: "ein / eine / kein / mein'den sonra",
      head: ["", "Eril", "Dişil", "Nötr", "Çoğul (kein, mein…)"],
      rows: [
        ["Nominativ", "ein alt<b>er</b> Mann", "eine alt<b>e</b> Frau", "ein alt<b>es</b> Haus", "meine alt<b>en</b> Freunde"],
        ["Akkusativ", "einen alt<b>en</b> Mann", "eine alt<b>e</b> Frau", "ein alt<b>es</b> Haus", "meine alt<b>en</b> Freunde"],
        ["Dativ", "einem alt<b>en</b> Mann", "einer alt<b>en</b> Frau", "einem alt<b>en</b> Haus", "meinen alt<b>en</b> Freunden"]
      ],
      note: "<b>ein</b> cinsiyeti göstermediğinde sıfat gösterir: ein alt<b>er</b> (der → -er), ein alt<b>es</b> (das → -es). Dativ'de her zaman <b>-en</b>."
    },
    {
      type: "vocab",
      title: "Renkler ve özellikler",
      items: [
        { de: "rot", tr: "kırmızı" }, { de: "blau", tr: "mavi" }, { de: "grün", tr: "yeşil" },
        { de: "gelb", tr: "sarı" }, { de: "schwarz", tr: "siyah" }, { de: "weiß", tr: "beyaz" },
        { de: "neu", tr: "yeni" }, { de: "gut", tr: "iyi" }, { de: "warm", tr: "sıcak, ılık" },
        { de: "heiß", tr: "sıcak (çok)" }, { de: "freundlich", tr: "kibar, güler yüzlü" }, { de: "bequem", tr: "rahat" }
      ]
    },
    {
      type: "tip",
      title: "Nasıl öğrenmeli?",
      html:
        "<ul><li>Tabloları ezberlemeye çalışma; kalıplarla öğren: <i>der neue Kollege, eine gute Idee, ein großes Problem, mit dem neuen Auto</i>.</li>" +
        "<li>Emin değilsen <b>‑en</b> de: tablodaki kutuların çoğu -en.</li></ul>"
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ Das Haus ist großes. &nbsp; ✓ Das Haus ist <b>groß</b>. <small>(fiilden sonra ek yok)</small></p>" +
        "<p>✗ ein neue Auto &nbsp; ✓ ein neu<b>es</b> Auto</p>" +
        "<p>✗ mit dem neue Bus &nbsp; ✓ mit dem neu<b>en</b> Bus</p>"
    }
  ],
  summary: [
    "Fiilden sonra gelen sıfat ek almaz: <i>Das Haus ist groß.</i>",
    "der/die/das'tan sonra: Nominativ tekilde ve die/das Akkusativ'de -e, diğer yerlerde -en.",
    "ein'den sonra sıfat cinsiyeti gösterir: ein alt<b>er</b> Mann, ein alt<b>es</b> Haus."
  ],
  exercises: [
    { t: "fill", q: "Der ___ Mann wohnt hier. (alt)", a: ["alte"], h: "Yaşlı adam burada oturuyor.", ex: "der'den sonra Nominativ tekilde -e: der alte Mann." },
    { t: "fill", q: "Ich habe einen ___ Hund. (klein)", a: ["kleinen"], h: "Küçük bir köpeğim var.", ex: "Akkusativ eril: einen + -en → einen kleinen Hund." },
    { t: "fill", q: "Das ist ein ___ Auto. (neu)", a: ["neues"], h: "Bu yeni bir araba.", ex: "ein cinsiyet göstermiyor, sıfat gösterir: das Auto → ein neues Auto." },
    { t: "fill", q: "Sie trägt eine ___ Jacke. (rot)", a: ["rote"], h: "Kırmızı bir ceket giyiyor.", ex: "Dişil Akkusativ: eine + -e → eine rote Jacke." },
    { t: "fill", q: "Er ist ein ___ Lehrer. (gut)", a: ["guter"], h: "O iyi bir öğretmen.", ex: "ein cinsiyet göstermiyor, sıfat gösterir: der Lehrer → ein guter Lehrer." },
    { t: "mc", q: "mit dem ___ Bus", o: ["neue", "neuen", "neuer"], a: 1, ex: "Dativ'de her zaman -en." },
    { t: "mc", q: "Das Haus ist ___.", o: ["groß", "große", "großes"], a: 0, ex: "Fiilden sonra gelen sıfat ek almaz." },
    { t: "fill", q: "Wir wohnen in einer ___ Wohnung. (klein)", a: ["kleinen"], h: "Küçük bir dairede oturuyoruz.", ex: "in + Dativ (Wo?) → einer + -en → in einer kleinen Wohnung." },
    { t: "mc", q: "die ___ Kinder (klein)", o: ["kleine", "kleinen"], a: 1, ex: "Çoğulda der/die/das'tan sonra -en." },
    { t: "mc", q: "Hangisi doğru?", o: ["Das ist ein schöner Tag.", "Das ist ein schöne Tag.", "Das ist ein schönen Tag."], a: 0, ex: "der Tag eril, Nominativ, ein'den sonra → schöner." },
    { t: "order", w: ["Ich", "kaufe", "einen", "neuen", "Computer"], a: ["Ich kaufe einen neuen Computer"], tr: "Yeni bir bilgisayar alıyorum." },
    { t: "listen", de: "Das ist eine gute Idee.", tr: "Bu iyi bir fikir.", p: "Duyduğun cümleyi yaz." }
  ]
};

/* ───────────────────────── A2-7. Emir kipi ───────────────────────── */
window.LESSONS["a2-07"] = {
  minutes: 30,
  goals: [
    "du, ihr ve Sie için emir kipi kurmak",
    "Kökü değişen ve ayrılabilen fiillerde emir",
    "bitte ve mal ile emri yumuşatmak"
  ],
  intro:
    "Türkçe'de \"gel!\", \"gelin!\", \"geliniz!\" diyoruz. Almanca'da da üç form var: <i>Komm!</i> (sen), <i>Kommt!</i> (siz, samimi), <i>Kommen Sie!</i> (siz, resmî). Kibar olmak için hemen her zaman <b>bitte</b> eklenir.",
  sections: [
    {
      type: "table",
      grammar: true,
      title: "Üç form",
      head: ["Kime?", "Nasıl yapılır?", "kommen", "warten", "nehmen"],
      rows: [
        ["du", "du-formundan -st düşer", "Komm!", "Warte!", "Nimm!"],
        ["ihr", "ihr-formu, zamirsiz", "Kommt!", "Wartet!", "Nehmt!"],
        ["Sie", "fiil + Sie", "Kommen Sie!", "Warten Sie!", "Nehmen Sie!"]
      ],
      note: "e → i değişen fiiller du-emrinde de değişir: <i>nimm, iss, sprich, lies, hilf</i>. Ama a → ä değişmez: <i>fahr!, schlaf!</i> (✗ fähr)."
    },
    {
      type: "table",
      grammar: true,
      title: "Özel durumlar",
      head: ["Durum", "du", "ihr", "Sie"],
      rows: [
        ["sein", "Sei ruhig!", "Seid ruhig!", "Seien Sie ruhig!"],
        ["Ayrılabilen fiil", "Ruf mich an!", "Ruft mich an!", "Rufen Sie mich an!"],
        ["Dönüşlü fiil", "Beeil dich!", "Beeilt euch!", "Beeilen Sie sich!"]
      ]
    },
    {
      type: "tip",
      title: "Kibar olmak",
      html:
        "<ul><li><b>bitte</b> neredeyse her emirde kullanılır: <i>Warten Sie bitte hier.</i></li>" +
        "<li><b>mal</b> emri yumuşatır, \"bir\" anlamı katar: <i>Komm mal her!</i> (Bir buraya gel!)</li>" +
        "<li>Resmî bir ricada emir yerine soru daha kibar olur: <i>Können Sie bitte warten?</i> (A2-9'da daha da kibarını göreceğiz.)</li></ul>"
    },
    {
      type: "vocab",
      title: "Talimat dili (kursta, doktorda, iş yerinde)",
      items: [
        { de: "Hören Sie zu!", tr: "Dinleyin!" },
        { de: "Lesen Sie den Text!", tr: "Metni okuyun!" },
        { de: "Schreiben Sie bitte Ihren Namen.", tr: "Lütfen adınızı yazın." },
        { de: "Nehmen Sie Platz!", tr: "Oturun! (Buyurun, oturun.)" },
        { de: "Machen Sie den Mund auf!", tr: "Ağzınızı açın!" },
        { de: "Füllen Sie das Formular aus!", tr: "Formu doldurun!" },
        { de: "Mach dir keine Sorgen!", tr: "Merak etme! / Endişelenme!" },
        { de: "Pass auf!", tr: "Dikkat et!" }
      ]
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ Kommst! / Du komm! &nbsp; ✓ <b>Komm!</b></p>" +
        "<p>✗ Fähr langsam! &nbsp; ✓ <b>Fahr</b> langsam!</p>" +
        "<p>✗ Anruf mich! &nbsp; ✓ <b>Ruf</b> mich <b>an</b>!</p>"
    }
  ],
  summary: [
    "du: <i>Komm!</i>, ihr: <i>Kommt!</i>, Sie: <i>Kommen Sie!</i>",
    "e → i değişir (Nimm!, Sprich!), a → ä değişmez (Fahr!).",
    "Kibar olmak için <b>bitte</b>; resmî ricada soru daha kibar."
  ],
  exercises: [
    { t: "fill", q: "___ bitte langsam! (sprechen, du)", a: ["Sprich"], h: "Lütfen yavaş konuş!", ex: "sprechen: du sprichst → -st düşer → Sprich!" },
    { t: "fill", q: "___ Sie bitte Platz! (nehmen)", a: ["Nehmen"], h: "Lütfen oturun!", ex: "Sie-emri: fiil + Sie → Nehmen Sie!" },
    { t: "fill", q: "___ leise, Kinder! (sein, ihr)", a: ["Seid"], h: "Sessiz olun, çocuklar!", ex: "sein'in ihr-emri: Seid!" },
    { t: "mc", q: "fahren fiilinin du-emri:", o: ["Fähr!", "Fahr!", "Fahrst!"], a: 1, ex: "a → ä değişimi emirde yapılmaz: Fahr!" },
    { t: "mc", q: "\"Beni ara!\"", o: ["Ruf mich an!", "Anruf mich!", "Rufst mich an!"], a: 0, ex: "anrufen ayrılabilen fiil: Ruf … an!" },
    { t: "fill", q: "___ die Tür zu, bitte! (machen, du)", a: ["Mach", "Mache"], h: "Kapıyı kapat lütfen!", ex: "zumachen ayrılabilen fiil: Mach … zu! (Mache da olur.)" },
    { t: "mc", q: "\"Geliniz!\" (resmî)", o: ["Kommt!", "Kommen Sie!", "Komm Sie!"], a: 1, ex: "Resmî emir: fiil + Sie → Kommen Sie!" },
    { t: "fill", q: "___ ruhig, alles ist gut! (sein, du)", a: ["Sei"], h: "Sakin ol, her şey yolunda!", ex: "sein'in du-emri: Sei!" },
    { t: "mc", q: "\"Acele et!\"", o: ["Beeil dich!", "Beeilen dich!", "Beeilst dich!"], a: 0, ex: "sich beeilen, du-emri: Beeil dich!" },
    { t: "order", w: ["Warten", "Sie", "bitte", "hier"], a: ["Warten Sie bitte hier"], tr: "Lütfen burada bekleyin." },
    { t: "order", w: ["Hilf", "mir", "bitte"], a: ["Hilf mir bitte"], tr: "Lütfen bana yardım et." },
    { t: "listen", de: "Mach bitte das Fenster auf!", tr: "Lütfen pencereyi aç!", p: "Duyduğun cümleyi yaz." }
  ]
};

/* ───────────────────────── A2-8. Edatlı fiiller ───────────────────────── */
window.LESSONS["a2-08"] = {
  minutes: 40,
  goals: [
    "Sabit edatla kullanılan fiilleri öğrenmek: warten auf, denken an…",
    "Şeyler için soru: worauf? woran? — kişiler için: auf wen? an wen?",
    "Cevapta darauf, daran gibi kısaltmaları kullanmak"
  ],
  intro:
    "Türkçe'de bazı fiiller belli bir hâl ister: \"otobüs<b>ü</b> beklemek\", \"aile<b>yi</b> düşünmek\", \"köpek<b>ten</b> korkmak\". Almanca'da bunun karşılığı fiile bağlı <b>sabit bir edattır</b>: <i>warten <b>auf</b></i>, <i>denken <b>an</b></i>, <i>Angst haben <b>vor</b></i>. Fiili her zaman edatıyla birlikte öğren.",
  sections: [
    {
      type: "table",
      grammar: true,
      title: "En sık kullanılan edatlı fiiller",
      head: ["Fiil + edat", "Hâl", "Türkçesi", "Örnek"],
      rows: [
        ["warten auf", "Akk", "-i beklemek", "Ich warte auf den Bus."],
        ["denken an", "Akk", "-i düşünmek", "Ich denke an dich."],
        ["sich freuen auf", "Akk", "(gelecek) -i dört gözle beklemek", "Ich freue mich auf den Urlaub."],
        ["sich freuen über", "Akk", "(olan) -e sevinmek", "Ich freue mich über das Geschenk."],
        ["sich interessieren für", "Akk", "-e ilgi duymak", "Er interessiert sich für Musik."],
        ["sprechen über", "Akk", "hakkında konuşmak", "Wir sprechen über das Wetter."],
        ["sich kümmern um", "Akk", "-e bakmak, ilgilenmek", "Sie kümmert sich um die Kinder."],
        ["Angst haben vor", "Dat", "-den korkmak", "Ich habe Angst vor Hunden."],
        ["träumen von", "Dat", "-i hayal etmek", "Ich träume von einem Haus am Meer."],
        ["teilnehmen an", "Dat", "-e katılmak", "Ich nehme an dem Kurs teil."]
      ]
    },
    {
      type: "table",
      grammar: true,
      title: "Soru ve cevap",
      head: ["", "Şey", "Kişi"],
      rows: [
        ["Soru", "<b>Worauf</b> wartest du? (Neyi?)", "<b>Auf wen</b> wartest du? (Kimi?)"],
        ["Cevap", "Auf den Bus. / Ich warte <b>darauf</b>.", "Auf meine Freundin. / Ich warte <b>auf sie</b>."]
      ],
      note: "wo- / da- + edat. Edat sesli harfle başlıyorsa araya <b>r</b> girer: wo<b>r</b>auf, da<b>r</b>an, wo<b>r</b>über. Ama: wofür, dafür, wovon, davon."
    },
    {
      type: "vocab",
      title: "Edatıyla öğren",
      items: [
        { de: "warten auf", tr: "-i beklemek" },
        { de: "denken an", tr: "-i düşünmek" },
        { de: "Angst haben vor", tr: "-den korkmak" },
        { de: "sich kümmern um", tr: "-e bakmak, ilgilenmek" },
        { de: "träumen von", tr: "-i hayal etmek" },
        { de: "sich bewerben um", tr: "-e başvurmak" },
        { de: "fragen nach", tr: "-i sormak" },
        { de: "sich beschweren über", tr: "-den şikâyet etmek" }
      ]
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ Ich warte den Bus. &nbsp; ✓ Ich warte <b>auf</b> den Bus.</p>" +
        "<p>✗ Ich denke über dich. &nbsp; ✓ Ich denke <b>an</b> dich. <small>(über = bir konu hakkında fikir yürütmek)</small></p>" +
        "<p>✗ Auf was wartest du? (konuşmada duyulur) &nbsp; ✓ <b>Worauf</b> wartest du?</p>"
    }
  ],
  summary: [
    "Fiilleri edatlarıyla öğren: warten <b>auf</b>, denken <b>an</b>, Angst haben <b>vor</b>.",
    "Şey için: <b>worauf, woran</b>…; kişi için: <b>auf wen, an wen</b>…",
    "Cevapta: darauf, daran…"
  ],
  exercises: [
    { t: "fill", q: "Ich warte ___ den Bus.", a: ["auf"], h: "Otobüsü bekliyorum.", ex: "warten auf + Akkusativ: auf den Bus." },
    { t: "fill", q: "Denkst du oft ___ deine Familie?", a: ["an"], h: "Aileni sık sık düşünüyor musun?", ex: "denken an + Akkusativ: an deine Familie." },
    { t: "mc", q: "Ich interessiere mich ___ Musik.", o: ["für", "an", "über"], a: 0, ex: "sich interessieren für: für Musik." },
    { t: "fill", q: "Er hat Angst ___ Hunden.", a: ["vor"], h: "Köpeklerden korkuyor.", ex: "Angst haben vor + Dativ: vor Hunden." },
    { t: "mc", q: "Ich freue mich ___ den Urlaub. (henüz gelmedi)", o: ["auf", "über"], a: 0, ex: "Gelecekteki bir şey → auf." },
    { t: "mc", q: "Ich freue mich ___ das Geschenk. (aldım)", o: ["auf", "über"], a: 1, ex: "Olmuş / elde olan bir şey → über." },
    { t: "fill", q: "___ wartest du? – Auf meine Freundin.", a: ["Auf wen"], h: "Kimi bekliyorsun?", ex: "Kişi → auf wen." },
    { t: "mc", q: "\"Worauf wartest du?\" ne sorar?", o: ["Kimi bekliyorsun?", "Neyi bekliyorsun?"], a: 1, ex: "wo(r) + edat şeyler için sorulur: worauf = neyi. Kişi için: auf wen = kimi." },
    { t: "fill", q: "Wir sprechen ___ das Wetter.", a: ["über"], h: "Hava hakkında konuşuyoruz.", ex: "sprechen über + Akkusativ = hakkında konuşmak." },
    { t: "mc", q: "Ich träume ___ einem Haus am Meer.", o: ["von", "über", "auf"], a: 0, ex: "träumen von + Dativ: von einem Haus." },
    { t: "order", w: ["Ich", "kümmere", "mich", "um", "die", "Kinder"], a: ["Ich kümmere mich um die Kinder"], tr: "Çocuklarla ben ilgileniyorum." },
    { t: "listen", de: "Ich warte schon lange auf dich.", tr: "Seni uzun zamandır bekliyorum.", p: "Duyduğun cümleyi yaz." }
  ]
};

/* ───────────────────────── A2-9. Kibar rica: Konjunktiv II ───────────────────────── */
window.LESSONS["a2-09"] = {
  minutes: 35,
  goals: [
    "Kibar rica: Könnten Sie…? Würden Sie…?",
    "İstek ve dilek: Ich hätte gern…, Ich würde gern…",
    "Tavsiye: Du solltest…"
  ],
  intro:
    "Almanca'da kibarlık büyük ölçüde <b>Konjunktiv II</b> ile yapılır. Türkçe'deki \"-ebilir misiniz?\", \"-mek isterdim\", \"-se iyi olurdu\" yapılarına karşılık gelir. Bu birkaç kalıp, resmî dairede, doktorda ve iş yerinde çok işine yarar.",
  sections: [
    {
      type: "table",
      grammar: true,
      title: "Dört önemli form",
      head: ["", "werden → würde", "können → könnte", "haben → hätte", "sein → wäre"],
      rows: [
        ["ich", "würde", "könnte", "hätte", "wäre"],
        ["du", "würdest", "könntest", "hättest", "wär(e)st"],
        ["er / sie / es", "würde", "könnte", "hätte", "wäre"],
        ["wir", "würden", "könnten", "hätten", "wären"],
        ["ihr", "würdet", "könntet", "hättet", "wär(e)t"],
        ["sie / Sie", "würden", "könnten", "hätten", "wären"]
      ],
      note: "Ayrıca: sollen → <b>sollte</b> (tavsiye), mögen → <b>möchte</b> (zaten biliyorsun!)."
    },
    {
      type: "table",
      grammar: true,
      title: "Kullanım kalıpları",
      head: ["Amaç", "Kalıp", "Türkçesi"],
      rows: [
        ["Rica", "<b>Könnten</b> Sie mir bitte helfen?", "Bana yardım edebilir misiniz?"],
        ["Rica", "<b>Würden</b> Sie bitte das Fenster schließen?", "Pencereyi kapatır mısınız?"],
        ["Sipariş", "Ich <b>hätte</b> gern einen Kaffee.", "Bir kahve alabilir miyim?"],
        ["Dilek", "Ich <b>würde</b> gern mehr reisen.", "Daha çok seyahat etmek isterdim."],
        ["Öneri", "Wie <b>wäre</b> es mit Kino?", "Sinemaya ne dersin?"],
        ["Tavsiye", "Du <b>solltest</b> mehr schlafen.", "Daha çok uyumalısın."]
      ]
    },
    {
      type: "tip",
      title: "Türkçe ile karşılaştır",
      html:
        "<ul><li>\"Bir kahve istiyorum\" Türkçe'de normaldir, ama <i>Ich will einen Kaffee</i> Almanca'da kaba durur. <i>Ich hätte gern…</i> ya da <i>Ich möchte…</i> de.</li>" +
        "<li><b>konnte</b> = yapabildim (geçmiş), <b>könnte</b> = yapabilirdim / yapabilir miydiniz (kibar). Tek fark umlaut!</li></ul>"
    },
    {
      type: "vocab",
      title: "Hazır kibar ifadeler",
      items: [
        { de: "Könnten Sie das bitte wiederholen?", tr: "Bunu tekrar edebilir misiniz?" },
        { de: "Könnten Sie bitte langsamer sprechen?", tr: "Daha yavaş konuşabilir misiniz?" },
        { de: "Ich hätte gern einen Termin.", tr: "Bir randevu almak istiyorum." },
        { de: "Hätten Sie kurz Zeit?", tr: "Kısa bir vaktiniz var mı?" },
        { de: "Das wäre sehr nett.", tr: "Çok naziksiniz. (Çok iyi olur.)" },
        { de: "Ich würde gern bezahlen.", tr: "Ödemek istiyorum. (Hesap lütfen.)" }
      ]
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ Ich will einen Kaffee. (kaba) &nbsp; ✓ Ich <b>hätte gern</b> einen Kaffee.</p>" +
        "<p>✗ Konnten Sie mir helfen? (geçmiş!) &nbsp; ✓ <b>Könnten</b> Sie mir helfen?</p>" +
        "<p>✗ Ich würde gern gehen zum Arzt. &nbsp; ✓ Ich würde gern zum Arzt <b>gehen</b>. <small>(mastar sona)</small></p>"
    }
  ],
  summary: [
    "Kibar rica: <i>Könnten Sie …? Würden Sie …?</i>",
    "İstek: <i>Ich hätte gern … / Ich würde gern …</i>",
    "Tavsiye: <i>Du solltest …</i>; öneri: <i>Wie wäre es mit …?</i>"
  ],
  exercises: [
    { t: "fill", q: "___ Sie mir bitte helfen? (können)", a: ["Könnten"], h: "Bana yardım edebilir misiniz?", ex: "können → könnte (Konjunktiv II): Könnten Sie …? = …-ebilir misiniz?" },
    { t: "fill", q: "Ich ___ gern einen Tee. (haben)", a: ["hätte"], h: "Bir çay alabilir miyim?", ex: "Kibar sipariş: Ich hätte gern …" },
    { t: "fill", q: "Ich ___ gern nach Paris fahren. (werden)", a: ["würde"], h: "Paris'e gitmek isterdim.", ex: "Dilek: ich würde gern + mastar (sonda)." },
    { t: "mc", q: "Kafede kibarca sipariş:", o: ["Ich will einen Kaffee.", "Ich hätte gern einen Kaffee.", "Gib mir einen Kaffee."], a: 1, ex: "Ich will … kaba durur. Kibarı: Ich hätte gern … / Ich möchte …" },
    { t: "mc", q: "\"Könnten Sie…?\" ne demek?", o: ["…-ebildiniz mi?", "…-ebilir misiniz?"], a: 1, ex: "könnten (umlautlu) = -ebilir misiniz? (kibar). konnten = -ebildiniz." },
    { t: "fill", q: "Das ___ toll! (sein)", a: ["wäre"], h: "Bu harika olurdu!", ex: "sein → wäre (olurdu)." },
    { t: "mc", q: "Du ___ mehr schlafen. (tavsiye)", o: ["solltest", "sollst", "sollen"], a: 0, ex: "Tavsiye: sollen → solltest (-meli)." },
    { t: "fill", q: "___ du mir das Salz geben? (können)", a: ["Könntest"], h: "Bana tuzu verebilir misin?", ex: "können → könntest (du)." },
    { t: "mc", q: "Wie ___ es mit Kino heute Abend?", o: ["wäre", "würde", "hätte"], a: 0, ex: "Öneri kalıbı: Wie wäre es mit …? (… ne dersin?)" },
    { t: "order", w: ["Würden", "Sie", "bitte", "das", "Fenster", "schließen"], a: ["Würden Sie bitte das Fenster schließen"], tr: "Lütfen pencereyi kapatır mısınız?" },
    { t: "order", w: ["Ich", "würde", "gern", "mehr", "reisen"], a: ["Ich würde gern mehr reisen"], tr: "Daha çok seyahat etmek isterdim." },
    { t: "listen", de: "Könnten Sie das bitte wiederholen?", tr: "Bunu tekrar edebilir misiniz?", p: "Duyduğun soruyu yaz." }
  ]
};

/* ───────────────────────── A2-10. Dolaylı sorular ───────────────────────── */
window.LESSONS["a2-10"] = {
  minutes: 30,
  goals: [
    "Soruyu kibarca dolaylı sormak: Wissen Sie, wo…?",
    "Evet/hayır soruları için ob kullanmak",
    "Dolaylı soruda fiili sona koymak"
  ],
  intro:
    "Yabancı birine doğrudan \"Gar nerede?\" diye sormak yerine \"Garın nerede olduğunu biliyor musunuz?\" demek daha kibardır. Almanca'da da aynı: <i>Wissen Sie, wo der Bahnhof <b>ist</b>?</i> Türkçe'deki gibi fiil yine <b>sona</b> gider.",
  sections: [
    {
      type: "table",
      grammar: true,
      title: "Doğrudan → dolaylı",
      head: ["Doğrudan soru", "Dolaylı soru"],
      rows: [
        ["Wo <b>ist</b> der Bahnhof?", "Wissen Sie, wo der Bahnhof <b>ist</b>?"],
        ["Wann <b>fährt</b> der Zug <b>ab</b>?", "Können Sie mir sagen, wann der Zug <b>abfährt</b>?"],
        ["Wie viel <b>kostet</b> das?", "Ich möchte wissen, wie viel das <b>kostet</b>."],
        ["<b>Kommt</b> er heute?", "Ich weiß nicht, <b>ob</b> er heute <b>kommt</b>."]
      ],
      note: "Soru kelimesi (wo, wann, wie…) bağlaç gibi davranır. Soru kelimesi yoksa (evet/hayır sorusu) <b>ob</b> kullanılır."
    },
    {
      type: "vocab",
      title: "Dolaylı soru başlatan kalıplar",
      items: [
        { de: "Wissen Sie, …?", tr: "… biliyor musunuz?" },
        { de: "Können Sie mir sagen, …?", tr: "Bana … söyleyebilir misiniz?" },
        { de: "Ich möchte wissen, …", tr: "… bilmek istiyorum." },
        { de: "Ich weiß nicht, …", tr: "… bilmiyorum." },
        { de: "Ich frage mich, …", tr: "… merak ediyorum." },
        { de: "Weißt du, ob …?", tr: "…-ip -mediğini biliyor musun?" }
      ]
    },
    {
      type: "tip",
      title: "Türkçe ile karşılaştır",
      html:
        "<ul><li>\"Gelip gelmeyeceğini bilmiyorum\" → <i>Ich weiß nicht, <b>ob</b> er kommt.</i> Türkçe'deki <b>-ip -mediği</b> yapısının karşılığı <b>ob</b>'dur.</li>" +
        "<li><b>ob</b> ile <b>wenn</b>'i karıştırma: <i>wenn</i> = eğer, <i>ob</i> = -ip -mediği.</li></ul>"
    },
    {
      type: "mistake",
      title: "Sık yapılan hatalar",
      html:
        "<p>✗ Wissen Sie, wo ist der Bahnhof? &nbsp; ✓ Wissen Sie, wo der Bahnhof <b>ist</b>?</p>" +
        "<p>✗ Ich weiß nicht, wenn er kommt. &nbsp; ✓ Ich weiß nicht, <b>ob</b> er kommt.</p>" +
        "<p>✗ …, wann der Zug fährt ab. &nbsp; ✓ …, wann der Zug <b>abfährt</b>.</p>"
    }
  ],
  summary: [
    "Dolaylı soruda fiil <b>sona</b> gider: <i>Wissen Sie, wo der Bahnhof ist?</i>",
    "Evet/hayır sorusu dolaylı olunca <b>ob</b>.",
    "ob (-ip -mediği) ≠ wenn (eğer)."
  ],
  exercises: [
    { t: "order", w: ["Wissen", "Sie", "wo", "der", "Bahnhof", "ist"], a: ["Wissen Sie, wo der Bahnhof ist"], tr: "Garın nerede olduğunu biliyor musunuz?" },
    { t: "mc", q: "Können Sie mir sagen, wann der Zug ___?", o: ["fährt ab", "abfährt"], a: 1, ex: "Dolaylı soruda fiil sona gider; ayrılabilen fiil birleşik kalır: abfährt." },
    { t: "fill", q: "Ich weiß nicht, ___ er heute kommt.", a: ["ob"], h: "Bugün gelip gelmeyeceğini bilmiyorum.", ex: "Evet/hayır sorusu dolaylı olunca ob kullanılır (-ip -mediğini)." },
    { t: "mc", q: "Wissen Sie, wie viel ___?", o: ["das kostet", "kostet das"], a: 0, ex: "Dolaylı soruda fiil sona: wie viel das kostet." },
    { t: "fill", q: "Kannst du mir sagen, wie spät es ___?", a: ["ist"], h: "Saatin kaç olduğunu söyleyebilir misin?", ex: "Dolaylı soruda fiil sona: wie spät es ist." },
    { t: "mc", q: "\"ob\" ne zaman kullanılır?", o: ["Dolaylı soru evet/hayır sorusu olduğunda", "Soruda bir soru kelimesi olduğunda", "Bir şart belirtirken"], a: 0, ex: "ob = -ip -mediği. Soru kelimesi (wo, wann…) varsa ob kullanılmaz." },
    { t: "fill", q: "Ich frage mich, ___ das richtig ist.", a: ["ob"], h: "Bunun doğru olup olmadığını merak ediyorum.", ex: "Evet/hayır içeriği (doğru mu?) → ob." },
    { t: "mc", q: "Postaneyi kibarca sor:", o: ["Wissen Sie, wo die Post ist?", "Wissen Sie, wo ist die Post?"], a: 0, ex: "Dolaylı soruda fiil (ist) sona gider." },
    { t: "fill", q: "Weißt du, warum sie so traurig ___?", a: ["ist"], h: "Neden bu kadar üzgün olduğunu biliyor musun?", ex: "Dolaylı soruda fiil sona: warum sie so traurig ist." },
    { t: "mc", q: "Können Sie mir sagen, ___ der Kurs beginnt?", o: ["wann", "ob", "dass"], a: 0, ex: "\"Ne zaman\" soruluyor → wann." },
    { t: "order", w: ["Ich", "weiß", "nicht", "ob", "ich", "Zeit", "habe"], a: ["Ich weiß nicht, ob ich Zeit habe"], tr: "Vaktim olup olmadığını bilmiyorum." },
    { t: "listen", de: "Weißt du, ob der Laden heute offen hat?", tr: "Dükkânın bugün açık olup olmadığını biliyor musun?", p: "Duyduğun soruyu yaz." }
  ]
};
