// Günlük ayetler. Her gün sırayla bir ayet gösterilir.
// Hem sayfada hem service worker içinde kullanılabilir.
(function (root) {
  root.VERSES = [
    {
      surah: "Bakara",
      ref: "Bakara 2:152",
      arabic: "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ",
      meal: "Öyleyse siz beni anın ki ben de sizi anayım. Bana şükredin, sakın nankörlük etmeyin."
    },
    {
      surah: "Bakara",
      ref: "Bakara 2:153",
      arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
      meal: "Ey iman edenler! Sabrederek ve namaz kılarak Allah'tan yardım dileyin. Şüphesiz Allah sabredenlerle beraberdir."
    },
    {
      surah: "Bakara",
      ref: "Bakara 2:186",
      arabic: "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ ۖ فَلْيَسْتَجِيبُوا لِي وَلْيُؤْمِنُوا بِي لَعَلَّهُمْ يَرْشُدُونَ",
      meal: "Kullarım sana beni sorduğunda (söyle onlara): Ben çok yakınım. Bana dua ettiği vakit dua edenin dileğine karşılık veririm. O halde benim davetime uysunlar ve bana inansınlar ki doğru yolu bulalar."
    },
    {
      surah: "Bakara",
      ref: "Bakara 2:216",
      arabic: "…وَعَسَىٰ أَنْ تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَكُمْ ۖ وَعَسَىٰ أَنْ تُحِبُّوا شَيْئًا وَهُوَ شَرٌّ لَكُمْ ۗ وَاللَّهُ يَعْلَمُ وَأَنْتُمْ لَا تَعْلَمُونَ",
      meal: "…Olur ki hoşunuza gitmeyen bir şey sizin için hayırlı olur, olur ki sevdiğiniz bir şey sizin için kötü olur. Allah bilir, siz bilmezsiniz."
    },
    {
      surah: "Bakara",
      ref: "Bakara 2:255 (Âyetel Kürsî)",
      arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
      meal: "Allah, kendisinden başka hiçbir ilah bulunmayandır. O, diridir, her şeyin varlığı O'na bağlıdır. O'nu ne bir uyuklama tutabilir ne de bir uyku. Göklerdeki her şey, yerdeki her şey O'nundur. İzni olmaksızın O'nun katında şefaatte bulunacak kimdir? O, kulların önlerindekileri ve arkalarındakileri bilir. Onlar O'nun ilminden, kendisinin dilediği kadarından başka bir şey kavrayamazlar. O'nun kürsüsü bütün gökleri ve yeri kaplamıştır. Onları koruyup gözetmek kendisine ağır gelmez. O, yücedir, büyüktür."
    },
    {
      surah: "Âl-i İmrân",
      ref: "Âl-i İmrân 3:139",
      arabic: "وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنْتُمُ الْأَعْلَوْنَ إِنْ كُنْتُمْ مُؤْمِنِينَ",
      meal: "Gevşemeyin, üzülmeyin! Eğer gerçekten inanıyorsanız, üstün olan sizlersiniz."
    },
    {
      surah: "Âl-i İmrân",
      ref: "Âl-i İmrân 3:159",
      arabic: "…فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُتَوَكِّلِينَ",
      meal: "…Karar verdiğinde ise Allah'a tevekkül et. Şüphesiz Allah tevekkül edenleri sever."
    },
    {
      surah: "Nisâ",
      ref: "Nisâ 4:59",
      arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا أَطِيعُوا اللَّهَ وَأَطِيعُوا الرَّسُولَ وَأُولِي الْأَمْرِ مِنْكُمْ ۖ …",
      meal: "Ey iman edenler! Allah'a itaat edin. Peygamber'e ve sizden olan yöneticilere de itaat edin…"
    },
    {
      surah: "Mâide",
      ref: "Mâide 5:2",
      arabic: "…وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ ۖ وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ ۚ وَاتَّقُوا اللَّهَ ۖ إِنَّ اللَّهَ شَدِيدُ الْعِقَابِ",
      meal: "…İyilik ve takvada yardımlaşın, günah ve düşmanlıkta yardımlaşmayın. Allah'tan korkun. Şüphesiz Allah cezası pek çetin olandır."
    },
    {
      surah: "En'âm",
      ref: "En'âm 6:17",
      arabic: "وَإِنْ يَمْسَسْكَ اللَّهُ بِضُرٍّ فَلَا كَاشِفَ لَهُ إِلَّا هُوَ ۖ وَإِنْ يَمْسَسْكَ بِخَيْرٍ فَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
      meal: "Allah sana bir sıkıntı verirse, onu O'ndan başkası gideremez. Sana bir iyilik verirse, O her şeye kadirdir."
    },
    {
      surah: "A'râf",
      ref: "A'râf 7:56",
      arabic: "وَلَا تُفْسِدُوا فِي الْأَرْضِ بَعْدَ إِصْلَاحِهَا وَادْعُوهُ خَوْفًا وَطَمَعًا ۚ إِنَّ رَحْمَتَ اللَّهِ قَرِيبٌ مِنَ الْمُحْسِنِينَ",
      meal: "Yeryüzünde, onun düzene konulmasından sonra bozgunculuk yapmayın. Allah'a korkarak ve umarak dua edin. Şüphesiz Allah'ın rahmeti iyilik edenlere yakındır."
    },
    {
      surah: "Enfâl",
      ref: "Enfâl 8:46",
      arabic: "وَأَطِيعُوا اللَّهَ وَرَسُولَهُ وَلَا تَنَازَعُوا فَتَفْشَلُوا وَتَذْهَبَ رِيحُكُمْ ۖ وَاصْبِرُوا ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
      meal: "Allah'a ve Resûlü'ne itaat edin ve birbirinizle çekişmeyin. Sonra gevşersiniz ve gücünüz elden gider. Sabırlı olun. Çünkü Allah sabredenlerle beraberdir."
    },
    {
      surah: "Tevbe",
      ref: "Tevbe 9:51",
      arabic: "قُلْ لَنْ يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا هُوَ مَوْلَانَا ۚ وَعَلَى اللَّهِ فَلْيَتَوَكَّلِ الْمُؤْمِنُونَ",
      meal: "De ki: Allah'ın bizim için yazdığından başkası bize asla isabet etmez. O bizim mevlâmızdır. Onun için müminler yalnız Allah'a dayanıp güvensinler."
    },
    {
      surah: "Yûnus",
      ref: "Yûnus 10:62",
      arabic: "أَلَا إِنَّ أَوْلِيَاءَ اللَّهِ لَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
      meal: "Bilesiniz ki, Allah'ın dostlarına korku yoktur. Onlar üzülmeyeceklerdir de."
    },
    {
      surah: "Hûd",
      ref: "Hûd 11:88",
      arabic: "…وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ ۚ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ",
      meal: "…Başarım ancak Allah'ın yardımı iledir. Ben yalnız O'na güvendim ve yalnız O'na yöneliyorum."
    },
    {
      surah: "Yûsuf",
      ref: "Yûsuf 12:87",
      arabic: "…وَلَا تَيْأَسُوا مِنْ رَوْحِ اللَّهِ ۖ إِنَّهُ لَا يَيْأَسُ مِنْ رَوْحِ اللَّهِ إِلَّا الْقَوْمُ الْكَافِرُونَ",
      meal: "…Allah'ın rahmetinden ümidinizi kesmeyin. Şüphesiz kâfirler topluluğundan başkası Allah'ın rahmetinden ümit kesmez."
    },
    {
      surah: "Ra'd",
      ref: "Ra'd 13:28",
      arabic: "الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُمْ بِذِكْرِ اللَّهِ ۗ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
      meal: "Onlar, inananlar ve kalpleri Allah'ı anmakla huzura kavuşanlardır. Biliniz ki, kalpler ancak Allah'ı anmakla huzur bulur."
    },
    {
      surah: "İbrâhim",
      ref: "İbrâhim 14:7",
      arabic: "وَإِذْ تَأَذَّنَ رَبُّكُمْ لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ ۖ وَلَئِنْ كَفَرْتُمْ إِنَّ عَذَابِي لَشَدِيدٌ",
      meal: "Hani Rabbiniz şöyle duyurmuştu: Andolsun, eğer şükrederseniz elbette size nimetimi artırırım. Eğer nankörlük ederseniz, hiç şüphesiz azabım çok şiddetlidir."
    },
    {
      surah: "Nahl",
      ref: "Nahl 16:18",
      arabic: "وَإِنْ تَعُدُّوا نِعْمَةَ اللَّهِ لَا تُحْصُوهَا ۗ إِنَّ اللَّهَ لَغَفُورٌ رَحِيمٌ",
      meal: "Allah'ın nimetlerini saymaya kalksanız onu sayamazsınız. Şüphesiz Allah çok bağışlayandır, çok merhamet edendir."
    },
    {
      surah: "İsrâ",
      ref: "İsrâ 17:23",
      arabic: "وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا ۚ إِمَّا يَبْلُغَنَّ عِنْدَكَ الْكِبَرَ أَحَدُهُمَا أَوْ كِلَاهُمَا فَلَا تَقُلْ لَهُمَا أُفٍّ وَلَا تَنْهَرْهُمَا وَقُلْ لَهُمَا قَوْلًا كَرِيمًا",
      meal: "Rabbin, kendisinden başkasına asla ibadet etmemenizi, anaya-babaya iyi davranmanızı kesin olarak emretti. Eğer onlardan biri ya da ikisi, senin yanında yaşlanırsa, onlara 'öf' bile deme; onları azarlama; onlara tatlı ve güzel söz söyle."
    },
    {
      surah: "Kehf",
      ref: "Kehf 18:10",
      arabic: "إِذْ أَوَى الْفِتْيَةُ إِلَى الْكَهْفِ فَقَالُوا رَبَّنَا آتِنَا مِنْ لَدُنْكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا",
      meal: "Hani o gençler mağaraya sığınmışlardı da, 'Ey Rabbimiz! Bize katından bir rahmet ver ve içinde bulunduğumuz durumdan bize bir çıkış yolu ihsan et' demişlerdi."
    },
    {
      surah: "Tâhâ",
      ref: "Tâhâ 20:14",
      arabic: "إِنَّنِي أَنَا اللَّهُ لَا إِلَٰهَ إِلَّا أَنَا فَاعْبُدْنِي وَأَقِمِ الصَّلَاةَ لِذِكْرِي",
      meal: "Şüphesiz ben Allah'ım. Benden başka hiçbir ilah yoktur. Onun için bana kulluk et ve beni anmak için namaz kıl."
    },
    {
      surah: "Tâhâ",
      ref: "Tâhâ 20:114",
      arabic: "وَقُلْ رَبِّ زِدْنِي عِلْمًا",
      meal: "Rabbim! İlmimi artır."
    },
    {
      surah: "Enbiyâ",
      ref: "Enbiyâ 21:107",
      arabic: "وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِلْعَالَمِينَ",
      meal: "Biz seni ancak âlemlere rahmet olarak gönderdik."
    },
    {
      surah: "Mü'minûn",
      ref: "Mü'minûn 23:1-2",
      arabic: "قَدْ أَفْلَحَ الْمُؤْمِنُونَ ۝ الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ",
      meal: "Müminler gerçekten kurtuluşa ermiştir. Onlar ki namazlarında derin bir saygı içindedirler."
    },
    {
      surah: "Furkân",
      ref: "Furkân 25:74",
      arabic: "وَالَّذِينَ يَقُولُونَ رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
      meal: "Onlar, 'Rabbimiz! Bize eşlerimizden ve nesillerimizden göz aydınlığı olacak kimseler bağışla ve bizi takvâ sahiplerine önder kıl' derler."
    },
    {
      surah: "Ankebût",
      ref: "Ankebût 29:45",
      arabic: "…وَأَقِمِ الصَّلَاةَ ۖ إِنَّ الصَّلَاةَ تَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنْكَرِ ۗ وَلَذِكْرُ اللَّهِ أَكْبَرُ ۗ وَاللَّهُ يَعْلَمُ مَا تَصْنَعُونَ",
      meal: "…Namaz kıl. Çünkü namaz, hayâsızlıktan ve kötülükten alıkoyar. Allah'ı anmak elbette en büyük ibadettir. Allah yaptıklarınızı bilir."
    },
    {
      surah: "Fussilet",
      ref: "Fussilet 41:34",
      arabic: "وَلَا تَسْتَوِي الْحَسَنَةُ وَلَا السَّيِّئَةُ ۚ ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ فَإِذَا الَّذِي بَيْنَكَ وَبَيْنَهُ عَدَاوَةٌ كَأَنَّهُ وَلِيٌّ حَمِيمٌ",
      meal: "İyilikle kötülük bir olmaz. Kötülüğü en güzel bir şekilde sav. Bir de göreceksin ki seninle aranızda düşmanlık bulunan kimse sanki sıcak bir dost oluvermiş!"
    },
    {
      surah: "Haşr",
      ref: "Haşr 59:18",
      arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَلْتَنْظُرْ نَفْسٌ مَا قَدَّمَتْ لِغَدٍ ۖ وَاتَّقُوا اللَّهَ ۚ إِنَّ اللَّهَ خَبِيرٌ بِمَا تَعْمَلُونَ",
      meal: "Ey iman edenler! Allah'tan korkun. Herkes yarın için neyi takdim ettiğine baksın. Allah'tan korkun. Şüphesiz Allah yaptıklarınızdan haberdardır."
    },
    {
      surah: "Talâk",
      ref: "Talâk 65:3",
      arabic: "…وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ ۚ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ ۚ قَدْ جَعَلَ اللَّهُ لِكُلِّ شَيْءٍ قَدْرًا",
      meal: "…Kim Allah'a tevekkül ederse, O ona yeter. Şüphesiz Allah dilediğini gerçekleştirir. Allah her şey için bir ölçü belirlemiştir."
    },
    {
      surah: "İnşirâh",
      ref: "İnşirâh 94:5-6",
      arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",
      meal: "Elbette, güçlükle beraber bir kolaylık vardır. Gerçekten, güçlükle beraber bir kolaylık vardır."
    },
    {
      surah: "Duhâ",
      ref: "Duhâ 93:5",
      arabic: "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ",
      meal: "Elbette Rabbin sana verecek ve sen hoşnut olacaksın."
    }
  ];
})(typeof self !== "undefined" ? self : window);
