/*
 * Uygulama ayarları.
 *
 * REKLAM (Google AdSense) AYARI:
 * 1) https://adsense.google.com üzerinden yayıncı hesabı oluşturun.
 * 2) Sitenizi AdSense'e ekleyip onay alın.
 * 3) client alanına "ca-pub-XXXXXXXXXXXXXXXX" değerini yazın.
 * 4) AdSense panelinde oluşturduğunuz reklam birimlerinin slot numaralarını
 *    slots alanına yazın. Boş bırakılan slotlar "Reklam Alanı" olarak görünür.
 */
window.APP_CONFIG = {
  appName: "Namaz Vakti",
  // Ezan sesi dosyası. Kendi ezan kaydınızı assets/ezan.mp3 olarak koyun.
  // Dosya yoksa uygulama dahili zil sesini çalar.
  ezanUrl: "./assets/ezan.mp3",
  adsense: {
    client: "ca-pub-4588252957133920",
    // Reklamlar yalnızca sayfa sonlarında, içeriği kesmeyecek şekilde yerleştirilmiştir.
    // Aynı anda yalnızca görünen sayfanın reklamı yüklenir.
    slots: {
      homeBottom: "", // Ana sayfa: takvimden sonra, sayfa sonu
      guideInline: "",// Öğretici: içerik bittikten sonra
      verseInline: "",// Ayet sayfası: içerik ve bildirim panelinden sonra
      imsakInline: "" // Ramazan imsakiyesi: sayfa sonu
    }
  }
};
