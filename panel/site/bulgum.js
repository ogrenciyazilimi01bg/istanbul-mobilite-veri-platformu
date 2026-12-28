bulgu(async () => {
  const hatlar = await yukle("hat_detay");
  const m4 = hatlar["M4"];

  const haftaIci = m4.s[0];
  const pazar = m4.s[2];

  const sabahSaat = 8;
  const aksamSaat = 18;

  const haftaIciToplam = toplam(haftaIci);
  const pazarToplam = toplam(pazar);

  const fark = haftaIciToplam - pazarToplam;

  const farkYuzdesi = haftaIciToplam > 0
    ? (fark / haftaIciToplam) * 100
    : 0;

  const sabahYolculuk = haftaIci[sabahSaat];
  const aksamYolculuk = haftaIci[aksamSaat];

  const yogunSaatToplam = sabahYolculuk + aksamYolculuk;

  const yogunSaatOrani = haftaIciToplam > 0
    ? (yogunSaatToplam / haftaIciToplam) * 100
    : 0;

  const vurgu = haftaIci.map((deger, i) => {
    if (i === sabahSaat || i === aksamSaat) {
      return deger;
    }
    return null;
  });

  return {
    baslik: "M4'te hafta içi yoğun, pazar sakin",

    metin: [
      `M4 Kadıköy-Sabiha Gökçen metro hattında hafta içi sabah ${saat(sabahSaat)}-${saat(sabahSaat + 1)} arasında ${sayi(sabahYolculuk)} yolculuk yapılıyor. Akşam ${saat(aksamSaat)}-${saat(aksamSaat + 1)} arasında ise ${sayi(aksamYolculuk)} yolculuk gerçekleşiyor. Bu iki saat aralığında toplam ${sayi(yogunSaatToplam)} yolculuk yapılıyor. Bu, olağan bir hafta içi günündeki yolculukların yüzde ${sayi(yogunSaatOrani, 1)} kadarı.`,

      `Olağan bir hafta içi gününde toplam ${sayi(haftaIciToplam)} yolculuk yapılırken pazar günü ${sayi(pazarToplam)} yolculuk gerçekleşiyor. Pazar günü hafta içine göre ${sayi(fark)} yolculuk daha az. Bu, yüzde ${sayi(farkYuzdesi, 1)} düşüş anlamına geliyor. Sabah işe ve okula gidiş, akşam eve dönüş yolculukları hafta içi yoğunluğunu artırıyor olabilir. Pazar günleri iş ve okul yolculuklarının azalması da bu farkın nedeni olabilir.`
    ],

    cizgi: {
      etiketler: SAATLER.map(saat),

      birim: "yolculuk",

      seriler: [
        {
          ad: "Hafta içi",
          veri: haftaIci,
          renk: RENK.rayli
        },
        {
          ad: "Pazar",
          veri: pazar,
          renk: RENK.gri
        },
        {
          ad: "08.00-09.00 ve 18.00-19.00 yoğunluğu",
          veri: vurgu,
          renk: RENK.karayolu
        }
      ]
    },

    not: "Kaynak: İstanbul toplu ulaşım verileri, Ocak-Mart 2024. M4 Kadıköy-Sabiha Gökçen metro hattının olağan hafta içi ve pazar saatlik yolculukları. İş, okul ve eve dönüş yolculuklarının yoğunluğa etkisi tahmindir."
  };
});