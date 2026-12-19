// Namaz öğretici içeriği.
window.GUIDE = {
  categories: [
    { id: "rakat", title: "Rekat Sayıları", icon: "📊" },
    { id: "abdest", title: "Abdest Nasıl Alınır?", icon: "💧" },
    { id: "kilinis", title: "Namaz Nasıl Kılınır?", icon: "🕌" },
    { id: "dualar", title: "Dualar", icon: "🤲" },
    { id: "tesbihat", title: "Namazdan Sonra", icon: "📿" },
    { id: "sorular", title: "Sık Sorulanlar", icon: "❓" }
  ],

  rakat: {
    intro: "Beş vakit namazın sünnet, farz ve vitir rekat sayıları aşağıdaki gibidir. Toplam rekat sayısı, o vakit için kılınan tüm rekatlerin toplamıdır.",
    rows: [
      { name: "Sabah", ilkSunnet: "2", farz: "2", sonSunnet: "—", vitir: "—", toplam: "4" },
      { name: "Öğle", ilkSunnet: "4", farz: "4", sonSunnet: "2", vitir: "—", toplam: "10" },
      { name: "İkindi", ilkSunnet: "4", farz: "4", sonSunnet: "—", vitir: "—", toplam: "8" },
      { name: "Akşam", ilkSunnet: "—", farz: "3", sonSunnet: "2", vitir: "—", toplam: "5" },
      { name: "Yatsı", ilkSunnet: "4", farz: "4", sonSunnet: "2", vitir: "3", toplam: "13" },
      { name: "Cuma", ilkSunnet: "4", farz: "2", sonSunnet: "4 + 2", vitir: "—", toplam: "12" }
    ],
    notes: [
      "Sünnet-i müekkede: Peygamberimizin devamlı kıldığı, kılınması kuvvetle tavsiye edilen sünnetlerdir (Sabah'ın 2 rekatı, Öğle'nin 4 + 2 rekatı, Akşam'ın 2 rekatı, Yatsı'nın 2 rekatı).",
      "Gayr-i müekked sünnet: Kılınması tavsiye edilen, fakat müekked sünnet kadar kesin olmayan sünnetlerdir (İkindi'nin 4 rekatı, Yatsı'nın ilk 4 rekatı).",
      "Vitir namazı, yatsı namazından sonra kılınan 3 rekatlık vacip bir namazdır.",
      "Ramazan ayında yatsıdan sonra 20 rekat teravih namazı kılınır (sünnet).",
      "Cuma namazı: 4 rekat ilk sünnet, 2 rekat farz, 4 rekat son sünnet ve ardından 2 rekat sünnet kılınır.",
      "Bayram namazı 2 rekat olup hükmü vaciptir."
    ]
  },

  abdest: {
    intro: "Namazdan önce abdest almak gerekir. Aşağıdaki sırayı takip edin. Her adımda niyet ve Besmele ile başlamak güzeldir.",
    steps: [
      { title: "Niyet ve Besmele", text: "Abdest almaya kalpten niyet edin ve 'Bismillâh' deyin." },
      { title: "Elleri yıkamak", text: "İki eli bileklere kadar 3 kez yıkayın. Parmak aralarını ovalayın." },
      { title: "Ağza su vermek", text: "Ağza 3 kez su alıp iyice çalkalayın. Oruçluysanız suyun boğaza kaçmamasına dikkat edin." },
      { title: "Burnu temizlemek", text: "Burna 3 kez su çekip sol elinizle temizleyin." },
      { title: "Yüzü yıkamak", text: "Alından çeneye, kulaklardan kulaklara kadar yüzü 3 kez yıkayın." },
      { title: "Kolları yıkamak", text: "Önce sağ, sonra sol kolu dirseklerle birlikte 3 kez yıkayın." },
      { title: "Başı mesh etmek", text: "Islak ellerinizi başın ön kısmından arkaya, sonra tekrar öne sürerek başı mesh edin." },
      { title: "Kulakları ve boynu mesh etmek", text: "Serçe parmaklarla kulakların içini, baş parmaklarla arkasını mesh edin. Ellerin kalanıyla boynu mesh edin." },
      { title: "Ayakları yıkamak", text: "Önce sağ, sonra sol ayağı topuklarla birlikte 3 kez yıkayın. Parmak aralarını ovalayın." }
    ],
    notes: [
      "Abdesti bozan durumlar: idrar, dışkı ve gaz çıkarması; vücuttan kan veya irin akması; ağız dolusu kusmak; dayanmadan uyumak; bayılmak.",
      "Gusül (boy abdesti) gerekli durumlar: cinsel ilişki, ihtilam (uykuda meni gelmesi), hayız ve nifas (loğusalık) halinin bitmesi.",
      "Abdestin ardından Kelime-i Şehadet'i okumak ve 'Allâhümme't-tevvâbîne'l-müte-tahhirîn' demek sünnettir."
    ]
  },

  kilinis: {
    intro: "Aşağıdaki adımlar 2 rekatlık bir namazın kılınışını gösterir (örneğin Sabah namazının sünneti). 3 ve 4 rekatlık namazlarda farklar aşağıdaki kutuda yazılıdır.",
    steps: [
      {
        title: "1. Niyet",
        text: "Kalpten hangi namazı kılacağınızı belirleyin: 'Niyet ettim Allah rızası için sabah namazının sünnetini kılmaya' gibi. Niyet kalp ile olur; dille söylemek de güzeldir."
      },
      {
        title: "2. İftitah tekbiri",
        text: "Kıbleye dönün, ayakta durun. Elleri kulak memeleri hizasına kaldırıp 'Allâhü ekber' deyin. Sağ eli sol elin üzerine koyarak bağlayın."
      },
      {
        title: "3. Kıyam ve kıraat (okuma)",
        text: "Ayakta iken Sübhaneke duası okunur. Sonra 'Eûzü billâhi mineşşeytânirracîm. Bismillâhirrahmânirrahîm' denir. Fatiha suresi ve ardından bir sure (örneğin İhlâs veya Kevser) okunur."
      },
      {
        title: "4. Rükû",
        text: "'Allâhü ekber' diyerek eğilinir. Eller diz kapaklarına konur, sırt düz tutulur. 'Sübhâne rabbiyel azîm' 3 kez okunur."
      },
      {
        title: "5. Rükûdan doğrulma",
        text: "'Semiallâhü limen hamideh' denilerek ayağa kalkılır. Ardından 'Rabbenâ lekel hamd' okunur."
      },
      {
        title: "6. Secde",
        text: "'Allâhü ekber' ile secdeye gidilir. Alın, burun, iki el, iki diz ve ayak parmakları yere konur. 'Sübhâne rabbiyel a'lâ' 3 kez okunur. 'Allâhü ekber' ile kalkılıp kısa oturulur, sonra tekrar secdeye gidilir; aynı tesbih 3 kez okunur."
      },
      {
        title: "7. İkinci rekat",
        text: "'Allâhü ekber' ile ayağa kalkılır. Besmele, Fatiha ve bir sure okunur. Rükû ve iki secde ilk rekattaki gibi yapılır."
      },
      {
        title: "8. Son oturuş (ka'de)",
        text: "'Allâhü ekber' ile oturulur. Sırayla Ettehiyyatü, Salli, Barik ve Rabbenâ âtinâ, Rabbenâğfirli duaları okunur."
      },
      {
        title: "9. Selam",
        text: "Baş sağa çevrilerek 'Esselâmü aleyküm ve rahmetullâh' denir. Sonra sola çevrilerek aynı selam verilir. Namaz tamamlanır."
      }
    ],
    extra: [
      {
        title: "3 rekatlık namaz (Akşam farzı, vitir)",
        text: "İkinci rekattan sonra oturulup sadece Ettehiyyatü okunur. Sonra 'Allâhü ekber' denilerek üçüncü rekata kalkılır. Üçüncü rekatta Fatiha ve sure okunur, rükû ve secde yapılır. Son oturuşta Ettehiyyatü, Salli, Barik ve Rabbenâ duaları okunup selam verilir. Vitir namazında üçüncü rekatta sure okunduktan sonra tekbir alınır ve Kunut duaları okunur."
      },
      {
        title: "4 rekatlık namaz (Öğle, İkindi, Yatsı)",
        text: "İkinci rekattan sonra oturulup Ettehiyyatü okunur. 'Allâhü ekber' ile üçüncü rekata kalkılır. Farz namazların üçüncü ve dördüncü rekatlarında Fatiha'dan sonra sure okunmaz; sünnetlerde okunur. Dördüncü rekattan sonra son oturuş yapılır: Ettehiyyatü, Salli, Barik, Rabbenâ duaları ve selam."
      },
      {
        title: "Cuma namazı",
        text: "Önce 4 rekat ilk sünnet kılınır. Ardından imamla birlikte 2 rekat farz kılınır. Farzdan sonra 4 rekat son sünnet ve ardından 2 rekat sünnet kılınır."
      }
    ]
  },

  dualar: [
    {
      name: "Sübhaneke",
      when: "İlk rekatın kıyamında, tekbirden sonra okunur.",
      arabic: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَىٰ جَدُّكَ وَلَا إِلَٰهَ غَيْرُكَ",
      okunus: "Sübhânekellâhümme ve bihamdike ve tebârakesmüke ve teâlâ cedduke ve lâ ilâhe gayrük.",
      anlam: "Allah'ım! Sen eksik sıfatlardan uzaksın. Sana hamd olsun. Adın mübarektir. Yüceliğin üstündür. Senden başka ilah yoktur."
    },
    {
      name: "Fâtiha",
      when: "Her rekatta kıyamda okunur.",
      arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
      okunus: "Bismillâhirrahmânirrahîm. Elhamdü lillâhi rabbil âlemîn. Errahmânirrahîm. Mâliki yevmiddîn. İyyâke na'büdü ve iyyâke nestaîn. İhdinas-sırâtal müstakîm. Sırâtallezîne en'amte aleyhim gayril mağdûbi aleyhim ve laddâllîn.",
      anlam: "Rahmân ve Rahîm olan Allah'ın adıyla. Hamd, âlemlerin Rabbi Allah'a mahsustur. O, Rahmân'dır, Rahîm'dir. Hesap gününün sahibidir. Ancak sana ibadet eder, ancak senden yardım isteriz. Bizi doğru yola ilet. Kendilerine nimet verdiklerinin yoluna; gazaba uğramışların ve sapmışların yoluna değil."
    },
    {
      name: "Rükû tesbihi",
      when: "Rükûda 3 kez okunur.",
      arabic: "سُبْحَانَ رَبِّيَ الْعَظِيمِ",
      okunus: "Sübhâne rabbiyel azîm.",
      anlam: "Yüce Rabbimi tenzih ederim."
    },
    {
      name: "Secde tesbihi",
      when: "Secdede 3 kez okunur.",
      arabic: "سُبْحَانَ رَبِّيَ الْأَعْلَىٰ",
      okunus: "Sübhâne rabbiyel a'lâ.",
      anlam: "En yüce Rabbimi tenzih ederim."
    },
    {
      name: "Ettehiyyatü",
      when: "İlk ve son oturuşta okunur.",
      arabic: "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ ۝ السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ ۝ السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ ۝ أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
      okunus: "Ettehiyyâtü lillâhi vessalevâtü vettayyibât. Esselâmü aleyke eyyühen-nebiyyü ve rahmetullâhi ve berekâtüh. Esselâmü aleynâ ve alâ ibâdillâhis-sâlihîn. Eşhedü en lâ ilâhe illallâh ve eşhedü enne Muhammeden abdühû ve rasûlüh.",
      anlam: "Bütün övgüler, dualar ve güzel şeyler Allah içindir. Ey Peygamber! Allah'ın selamı, rahmeti ve bereketi senin üzerine olsun. Selam bizim ve Allah'ın salih kullarının üzerine olsun. Şahitlik ederim ki Allah'tan başka ilah yoktur. Yine şahitlik ederim ki Muhammed O'nun kulu ve elçisidir."
    },
    {
      name: "Salli",
      when: "Son oturuşta Ettehiyyatü'den sonra okunur.",
      arabic: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
      okunus: "Allâhümme salli alâ Muhammedin ve alâ âli Muhammed. Kemâ salleyte alâ İbrâhîme ve alâ âli İbrâhîm. İnneke hamîdün mecîd.",
      anlam: "Allah'ım! Muhammed'e ve Muhammed'in ailesine rahmet et. İbrahim'e ve İbrahim'in ailesine rahmet ettiğin gibi. Şüphesiz sen övgüye layıksın, yücesin."
    },
    {
      name: "Barik",
      when: "Son oturuşta Salli'den sonra okunur.",
      arabic: "اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
      okunus: "Allâhümme bârik alâ Muhammedin ve alâ âli Muhammed. Kemâ bârekte alâ İbrâhîme ve alâ âli İbrâhîm. İnneke hamîdün mecîd.",
      anlam: "Allah'ım! Muhammed'e ve Muhammed'in ailesine bereket ver. İbrahim'e ve İbrahim'in ailesine bereket verdiğin gibi. Şüphesiz sen övgüye layıksın, yücesin."
    },
    {
      name: "Rabbenâ âtinâ",
      when: "Son oturuşta Barik'ten sonra okunur.",
      arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
      okunus: "Rabbenâ âtinâ fiddünyâ haseneten ve fil âhirati haseneten ve kınâ azâbennâr.",
      anlam: "Rabbimiz! Bize dünyada da iyilik ver, ahirette de iyilik ver. Bizi cehennem azabından koru."
    },
    {
      name: "Rabbenâğfirli",
      when: "Son oturuşta Rabbenâ âtinâ'dan sonra okunur.",
      arabic: "رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ",
      okunus: "Rabbenâğfir lî ve li vâlideyye ve lil mü'minîne yevme yekûmül hisâb.",
      anlam: "Rabbimiz! Hesap günü geldiğinde beni, anne-babamı ve bütün müminleri bağışla."
    },
    {
      name: "Kunut 1",
      when: "Vitir namazının üçüncü rekatında okunur.",
      arabic: "اللَّهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ وَنَسْتَهْدِيكَ وَنُؤْمِنُ بِكَ وَنَتُوبُ إِلَيْكَ وَنَتَوَكَّلُ عَلَيْكَ وَنُثْنِي عَلَيْكَ الْخَيْرَ كُلَّهُ نَشْكُرُكَ وَلَا نَكْفُرُكَ وَنَخْلَعُ وَنَتْرُكُ مَنْ يَفْجُرُكَ",
      okunus: "Allâhümme innâ nestaînüke ve nestağfiruke ve nestehdîk. Ve nü'minü bike ve netûbü ileyk. Ve netevekkelü aleyke ve nüsni aleykel hayra külleh. Neşküruke ve lâ nekfüruk. Ve nahleu ve netrukü men yefcüruk.",
      anlam: "Allah'ım! Senden yardım isteriz, bağışlanma dileriz, doğru yola iletilmeyi isteriz. Sana inanır, sana tövbe eder, sana güveniriz. Seni bütün hayırlarla överiz, sana şükrederiz, nankörlük etmeyiz. Sana isyan edeni terk eder, ondan uzaklaşırız."
    },
    {
      name: "Kunut 2",
      when: "Vitir namazının üçüncü rekatında Kunut 1'den sonra okunur.",
      arabic: "اللَّهُمَّ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ وَنُسَبِّحُكَ وَلَا نَكْفُرُكَ وَلَا نَخْلَعُ وَنَتْرُكُ مَنْ يَفْجُرُكَ",
      okunus: "Allâhümme iyyâke na'büdü ve iyyâke nestaîn. Ve nüsebbihuke ve lâ nekfüruk. Ve lâ nahleu ve netrukü men yefcüruk.",
      anlam: "Allah'ım! Ancak sana kulluk eder, ancak senden yardım isteriz. Seni tesbih ederiz, sana nankörlük etmeyiz. Sana isyan edeni terk eder, ondan uzaklaşırız."
    }
  ],

  tesbihat: {
    intro: "Farz namazdan sonra selam verdikten sonra şu tesbihat yapılır. Sünnet namazlarında ise tesbihat sünnetten sonra yapılır.",
    items: [
      { title: "İstiğfar", text: "3 kez 'Estağfirullâh' denir, ardından 'Allâhümme entesselâmü ve minkesselâm, tebârekte yâ zel celâli vel ikrâm' okunur." },
      { title: "Tesbihler", text: "33 kez 'Sübhânallâh', 33 kez 'Elhamdülillâh' ve 33 kez 'Allâhü ekber' denir (toplam 100'e tamamlamak için 'Lâ ilâhe illallâhü vahdehû lâ şerîke leh, lehül mülkü ve lehül hamdü ve hüve alâ külli şey'in kadîr' denir)." },
      { title: "Âyetel Kürsî", text: "Bakara suresinin 255. ayeti (Âyetel Kürsî) okunur." },
      { title: "Dua", text: "Eller açılarak Allah'a dua edilir. Duanın sonunda 'Sübhâne rabbike rabbil izzeti ammâ yasifûn, ve selâmün alel mürselîn, vel hamdü lillâhi rabbil âlemîn' denir." }
    ]
  },

  sorular: [
    {
      q: "Sünnet namazları kılmasam olur mu?",
      a: "Farz namazlar dışındaki sünnetler farz değildir. Kılınmazsa namaz geçerli olur; ancak kılındığında fazladan sevap kazanılır. Müekked sünnetler ayrıca önemlidir ve Peygamberimizin devamlı kıldığı namazlardır."
    },
    {
      q: "Bir namazın kaç rekat olduğunu nasıl anlarım?",
      a: "Her rekat bir kıyam, bir rükû ve iki secdeden oluşur. Örneğin 2 rekatlık namazda bu hareketler 2 kez, 4 rekatlık namazda 4 kez tekrar edilir. Yukarıdaki Rekat Sayıları bölümünden hangi vaktin kaç rekat olduğunu görebilirsiniz."
    },
    {
      q: "Hangi oturuşta hangi dua okunur?",
      a: "İlk oturuşta (2. rekattan sonra) sadece Ettehiyyatü okunur. Son oturuşta sırayla Ettehiyyatü, Salli, Barik, Rabbenâ âtinâ ve Rabbenâğfirli okunur, ardından selam verilir."
    },
    {
      q: "Vitir namazı farz mıdır?",
      a: "Vitir namazı farz değil, vaciptir. Yatsı namazından sonra 3 rekat olarak kılınır. Üçüncü rekatında Kunut duaları okunur."
    },
    {
      q: "Sehiv secdesi nedir?",
      a: "Namazda yanılarak bir rükün geciktirilir veya atlanırsa yapılan secdedir. Son oturuşta selam verilir, 'Allâhü ekber' ile iki secde yapılır, oturulup Ettehiyyatü, Salli, Barik ve Rabbenâ duaları okunur, selam verilir."
    },
    {
      q: "Kaza namazı nedir?",
      a: "Vaktinde kılınamayan farz namazların daha sonra kılınmasıdır. Kaza edilirken sadece farz kılınır. Kaza namazları için belirli bir vakit yoktur; namaz kılmak için uygun olmayan kerahat vakitleri dışında her zaman kılınabilir."
    }
  ]
};
