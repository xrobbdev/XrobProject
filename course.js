/* Kurs haritası: A0 (hazırlık) → B2.
   Bir ünitenin içeriği lessons-*.js dosyalarında aynı id ile varsa ünite otomatik olarak açılır. */
window.COURSE = {
  levels: [
    {
      id: "A0",
      title: "A0 · Hazırlık",
      desc: "Hiç Almanca bilmeyenler için: dilin Türkçe'ye göre nasıl çalıştığı, harfler, ilk cümleler ve derslerde geçen gramer terimleri.",
      units: [
        { id: "a0-01", de: "Deutsch – ein erster Blick", tr: "Almanca'ya ilk bakış" },
        { id: "a0-02", de: "Wörter, die du schon kennst", tr: "Zaten bildiğin kelimeler" },
        { id: "a0-03", de: "Buchstaben & Buchstabieren", tr: "Harflerin adları ve heceleme" },
        { id: "a0-04", de: "Erste Sätze", tr: "İlk cümleler: hayat kurtaran ifadeler" },
        { id: "a0-05", de: "Grammatik-Wörter", tr: "Gramer terimleri sözlüğü" }
      ]
    },
    {
      id: "A1",
      title: "A1 · Başlangıç",
      desc: "Kendini tanıtma, sayılar, temel cümle yapısı ve günlük hayatın en sık kullanılan ifadeleri.",
      units: [
        { id: "a1-01", de: "Das Alphabet & Aussprache", tr: "Alfabe ve telaffuz", ready: true },
        { id: "a1-02", de: "Begrüßung & sich vorstellen", tr: "Selamlaşma ve tanışma", ready: true },
        { id: "a1-03", de: "Zahlen", tr: "Sayılar, yaş ve fiyatlar", ready: true },
        { id: "a1-04", de: "Artikel: der, die, das", tr: "Artikeller ve çoğul", ready: true },
        { id: "a1-05", de: "Verben im Präsens: sein & haben", tr: "Fiil çekimi (şimdiki zaman)", ready: true },
        { id: "a1-06", de: "Satzbau & Fragen", tr: "Cümle yapısı ve soru sorma", ready: true },
        { id: "a1-07", de: "Akkusativ, nicht & kein", tr: "Akkusativ (-i hâli) ve olumsuzluk", sum: "den/einen, kein/nicht farkı, yiyecek-içecek kelimeleri." },
        { id: "a1-08", de: "Uhrzeit & trennbare Verben", tr: "Saat, gün ve ayrılabilen fiiller", sum: "Wie spät ist es? aufstehen, einkaufen, anrufen." },
        { id: "a1-09", de: "Modalverben", tr: "Modal fiiller (können, müssen, wollen…)", sum: "Yapabilmek, zorunda olmak, istemek; fiilin cümle sonuna gitmesi." },
        { id: "a1-10", de: "Familie & Possessivartikel", tr: "Aile ve iyelik (mein, dein…)", sum: "Benim, senin, onun: mein, dein, sein, ihr…" },
        { id: "a1-11", de: "Dativ & Präpositionen", tr: "Dativ (-e hâli) ve edatlar", sum: "mit, bei, nach, zu, von, aus; dem/der/dem." },
        { id: "a1-12", de: "Das Perfekt", tr: "Geçmiş zaman (Perfekt)", sum: "Ich habe gemacht / ich bin gegangen." }
      ]
    },
    {
      id: "A2",
      title: "A2 · Temel",
      desc: "Geçmişten bahsetme, sebep belirtme, karşılaştırma ve günlük işleri tek başına halletme.",
      units: [
        { id: "a2-01", de: "Präteritum: war, hatte, konnte", tr: "sein, haben ve modal fiillerin geçmişi", sum: "Konuşmada en sık kullanılan geçmiş formlar." },
        { id: "a2-02", de: "Wechselpräpositionen", tr: "İki hâlli edatlar (in, auf, an…)", sum: "Wo? → Dativ, Wohin? → Akkusativ." },
        { id: "a2-03", de: "Nebensätze: weil, dass, wenn", tr: "Yan cümleler: çünkü, -dığı, -ise", sum: "Fiil sona gider — tıpkı Türkçe gibi!" },
        { id: "a2-04", de: "Reflexive Verben", tr: "Dönüşlü fiiller (sich freuen…)", sum: "mich, dich, sich…" },
        { id: "a2-05", de: "Komparativ & Superlativ", tr: "Karşılaştırma: daha, en", sum: "schneller als, am schnellsten." },
        { id: "a2-06", de: "Adjektivdeklination", tr: "Sıfat çekimi (temel)", sum: "ein guter Mann, die gute Frau." },
        { id: "a2-07", de: "Imperativ", tr: "Emir kipi", sum: "Komm! Kommen Sie! Kommt!" },
        { id: "a2-08", de: "Verben mit Präpositionen", tr: "Edatlı fiiller", sum: "warten auf, denken an, sich interessieren für." },
        { id: "a2-09", de: "Höflich bitten: würde, könnte", tr: "Kibar rica: Konjunktiv II", sum: "Könnten Sie mir helfen? Ich würde gern…" },
        { id: "a2-10", de: "Indirekte Fragen", tr: "Dolaylı sorular (ob, wo, wann…)", sum: "Weißt du, wo der Bahnhof ist?" }
      ]
    },
    {
      id: "B1",
      title: "B1 · Orta",
      desc: "Akıcı günlük iletişim, iş ve resmî konular, görüş bildirme ve hikâye anlatma.",
      units: [
        { id: "b1-01", de: "Präteritum aller Verben", tr: "Yazı dilindeki geçmiş zaman", sum: "ging, kam, sah — hikâye ve haber dili." },
        { id: "b1-02", de: "Relativsätze", tr: "İlgi cümleleri (der, die, das…)", sum: "Der Mann, der dort steht…" },
        { id: "b1-03", de: "Passiv", tr: "Edilgen yapı", sum: "Das Haus wird gebaut." },
        { id: "b1-04", de: "Infinitiv mit zu", tr: "zu + mastar", sum: "Ich habe keine Zeit, Deutsch zu lernen." },
        { id: "b1-05", de: "Plusquamperfekt & nachdem", tr: "Miş'li geçmiş ve sıralama", sum: "Nachdem ich gegessen hatte…" },
        { id: "b1-06", de: "Konjunktiv II", tr: "Dilek ve şart: -seydi, -saydı", sum: "Wenn ich Zeit hätte, würde ich…" },
        { id: "b1-07", de: "Genitiv", tr: "Tamlayan hâli (-in)", sum: "das Auto des Mannes, wegen des Wetters." },
        { id: "b1-08", de: "Futur I", tr: "Gelecek zaman", sum: "Ich werde morgen anrufen." },
        { id: "b1-09", de: "Zweiteilige Konnektoren", tr: "İkili bağlaçlar", sum: "sowohl… als auch, weder… noch, entweder… oder." },
        { id: "b1-10", de: "n-Deklination", tr: "n-çekimi alan isimler", sum: "den Kunden, dem Kollegen." }
      ]
    },
    {
      id: "B2",
      title: "B2 · Orta üstü",
      desc: "Karmaşık metinleri anlama, tartışma, resmî yazışma ve akademik/iş dili.",
      units: [
        { id: "b2-01", de: "Passiv mit Modalverben & Zustandspassiv", tr: "İleri edilgen yapılar", sum: "muss gemacht werden, ist geschlossen." },
        { id: "b2-02", de: "Konjunktiv I: indirekte Rede", tr: "Dolaylı anlatım", sum: "Er sagt, er habe keine Zeit." },
        { id: "b2-03", de: "Partizipialattribute", tr: "Sıfat-fiil yapıları", sum: "die schnell wachsende Stadt." },
        { id: "b2-04", de: "Nominalisierung", tr: "İsimleştirme", sum: "ankommen → bei der Ankunft." },
        { id: "b2-05", de: "Nomen-Verb-Verbindungen", tr: "İsim-fiil kalıpları", sum: "eine Entscheidung treffen, in Frage kommen." },
        { id: "b2-06", de: "Argumentieren: Konnektoren", tr: "Tartışma bağlaçları", sum: "dennoch, folglich, während, indem." },
        { id: "b2-07", de: "Subjektive Modalverben", tr: "Tahmin bildiren modal fiiller", sum: "Er muss krank sein. Sie soll reich sein." },
        { id: "b2-08", de: "Präpositionen mit Genitiv", tr: "Genitiv alan edatlar", sum: "trotz, aufgrund, innerhalb, statt." },
        { id: "b2-09", de: "Formelle E-Mails & Briefe", tr: "Resmî e-posta ve mektup", sum: "Sehr geehrte Damen und Herren…" },
        { id: "b2-10", de: "Meinung äußern & diskutieren", tr: "Görüş bildirme ve tartışma", sum: "Meiner Meinung nach… Ich bin der Ansicht, dass…" }
      ]
    }
  ]
};
