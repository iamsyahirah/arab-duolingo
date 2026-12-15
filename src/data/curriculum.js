// Complete Arabic Listening Curriculum extracted from user's study materials
// Covers: Pelancongan (Bab 1), Kata Kerja & Fi'il Mudhari', Nombor (0 - 10,000),
// Kata Tanya (Adawat al-Istifham), Bank/Pos/Urusan, Tempat/Masa/Benda, and Dialog & Perasaan.

export const UNITS = [
  {
    id: 'unit-1',
    title: 'Unit 1: Pelancongan & Perjalanan',
    subtitle: 'Bab 1 — Bahan, orang, tempoh & keperluan perjalanan',
    color: '#58CC02',
    shadow: '#46A302',
    badge: '✈️',
    note: {
      summary:
        'Unit ini memperkenalkan kosa kata asas berkaitan pelancongan & perjalanan: dokumen perjalanan, orang/tempat pelancongan, tempoh masa, kos bayaran, serta ungkapan keperluan.',
      tips: [
        'Awalan سَـ (sa-) pada kata kerja bermaksud "akan": contohnya سَأَدْفَع (saya akan membayar) dan سَأَحْجِز (saya akan menempah).',
        'Akhiran ـة (-ah / tā’ marbūṭah) sering menandakan kata nama muannath (contoh: خَرِيْطَة, تَأْشِيْرَة, تَكْلِفَة).',
        'Kata kerja mudhari’ dengan أَ (a-) merujuk kepada "saya": أَحْتَاجُ إِلَى (saya memerlukan), أُفَضِّل (saya lebih memilih).',
      ],
      patterns: [
        { ar: 'جَوَاز السَّفَر', rumi: 'jawāz as-safar', ms: 'Pasport' },
        { ar: 'سَأَدْفَع', rumi: "sa-adfa'", ms: 'Saya akan membayar' },
        { ar: 'أَحْتَاجُ إِلَى', rumi: 'aḥtāj ilā', ms: 'Saya memerlukan' },
      ],
    },
    lessons: [
      {
        id: 'u1-l1',
        title: 'Keperluan Perjalanan',
        description: 'Peta, pasport, visa, bagasi & syarikat penerbangan',
        xp: 20,
        items: [
          { ar: 'خَرِيْطَة', rumi: 'kharīṭah', ms: 'Peta' },
          { ar: 'جَوَاز السَّفَر', rumi: 'jawāz as-safar', ms: 'Pasport' },
          { ar: 'تَأْشِيْرَة', rumi: "ta'shīrah", ms: 'Visa' },
          { ar: 'أَمْتِعَة', rumi: "amti'ah", ms: 'Bagasi' },
          { ar: 'الخُطُوْط الجَوِّيَّة', rumi: 'al-khuṭūṭ al-jawwiyyah', ms: 'Syarikat penerbangan' },
          { ar: 'دَلِيْل', rumi: 'dalīl', ms: 'Buku panduan' },
          { ar: 'المَعْلُوْمَات', rumi: "al-ma'lūmāt", ms: 'Maklumat' },
        ],
      },
      {
        id: 'u1-l2',
        title: 'Orang & Urusan Pelancongan',
        description: 'Pelancong, pegawai, pemandu pelancong, bandar & lawatan',
        xp: 25,
        items: [
          { ar: 'السَّائِح', rumi: "as-sā'iḥ", ms: 'Pelancong' },
          { ar: 'المُوَظَّف', tts: 'اَلْمُوَزَّفُ', rumi: 'al-muwaẓẓaf', ms: 'Pegawai / pekerja' },
          { ar: 'مُرْشِد سِيَاحِيّ', rumi: 'murshid siyāḥī', ms: 'Pemandu pelancong' },
          { ar: 'النُّزَلَاء', rumi: "an-nuzalā'", ms: 'Tetamu yang menginap' },
          { ar: 'وَكَالَة السِّيَاحَة', rumi: 'wakālat as-siyāḥah', ms: 'Agensi pelancongan' },
          { ar: 'المَدِيْنَة', rumi: 'al-madīnah', ms: 'Bandar' },
          { ar: 'الوِجْهَات', rumi: 'al-wijhāt', ms: 'Destinasi' },
          { ar: 'الشَّرِكَة', rumi: 'ash-sharikah', ms: 'Syarikat' },
          { ar: 'بَرْنَامَج', rumi: 'barnāmaj', ms: 'Program' },
          { ar: 'جَوْلَة سِيَاحِيَّة', rumi: 'jawlah siyāḥiyyah', ms: 'Lawatan pelancongan' },
          { ar: 'مُنَظَّمَة', rumi: 'munaẓẓamah', ms: 'Yang diatur / terancang' },
          { ar: 'الخِدْمَة الإِضَافِيَّة', rumi: 'al-khidmah al-iḍāfiyyah', ms: 'Khidmat tambahan' },
        ],
      },
      {
        id: 'u1-l3',
        title: 'Tempoh, Kos & Keperluan',
        description: 'Minggu, kos, bayaran, ringgit & kebolehan berbahasa',
        xp: 25,
        items: [
          { ar: 'مُدَّة', rumi: 'muddah', ms: 'Tempoh' },
          { ar: 'أُسْبُوْع', rumi: "usbū'", ms: 'Minggu / seminggu' },
          { ar: 'اليَوْم الوَاحِد', rumi: 'al-yawm al-wāḥid', ms: 'Satu hari' },
          { ar: 'بَعْدَ', rumi: "ba'da", ms: 'Selepas' },
          { ar: 'تَكْلِفَة', rumi: 'taklifah', ms: 'Kos' },
          { ar: 'الأُجْرَة', rumi: 'al-ujrah', ms: 'Upah / bayaran' },
          { ar: 'مِائَة رِيْنْجِيْت', rumi: "mi'ah rīnjīt", ms: 'Seratus ringgit' },
          { ar: 'الدَّفْع', rumi: "ad-daf'", ms: 'Pembayaran' },
          { ar: 'سَأَدْفَع', rumi: "sa-adfa'", ms: 'Saya akan membayar' },
          { ar: 'مَصْرُوْف الأَكْل', rumi: 'maṣrūf al-akl', ms: 'Perbelanjaan makanan' },
          { ar: 'مِنْ جَيْبِك', rumi: 'min jaybik', ms: 'Daripada poket anda' },
          { ar: 'أَحْتَاجُ إِلَى', rumi: 'aḥtāj ilā', ms: 'Saya memerlukan' },
          { ar: 'أُفَضِّل', rumi: 'ufaḍḍil', ms: 'Saya lebih memilih' },
          { ar: 'يَسْتَطِيْعُ أَنْ يَتَكَلَّمَ', rumi: "yastaṭī' an yatakallam", ms: 'Mampu bertutur' },
          { ar: 'اللُّغَة الإِنْجِلِيْزِيَّة', rumi: 'al-lughah al-injilīziyyah', ms: 'Bahasa Inggeris' },
          { ar: 'جَيِّدًا', rumi: 'jayyidan', ms: 'Dengan baik' },
          { ar: 'يُجِيْد', rumi: 'yujīd', ms: 'Menguasai dengan baik' },
          { ar: 'يَشْمَل', rumi: 'yashmal', ms: 'Merangkumi / termasuk' },
        ],
      },
    ],
  },
  {
    id: 'unit-2',
    title: "Unit 2: Kata Kerja & Fi'il Mudhari'",
    subtitle: 'Kata kerja pelancongan, dhomir jamak & kata kerja harian',
    color: '#1CB0F6',
    shadow: '#1488C4',
    badge: '⚡',
    note: {
      summary:
        'Unit ini melatih anda membezakan kata kerja lampau (Māḍī) & sedang/akan berlaku (Fi’il Muḍāri’), serta imbuhan dhomir jamak dan kata kerja harian.',
      tips: [
        'Fi’il Muḍāri’ (jamak) untuk وَزَن تَجَوَّلَ: نَـ... (نَحْنُ = kami), تَـ...ـوْنَ (أَنْتُمْ = kamu L), تَـ...ـنَ (أَنْتُنَّ = kamu P), يَـ...ـوْنَ (هُمْ = mereka L), يَـ...ـنَ (هُنَّ = mereka P).',
        'Huruf awal أَ pada kata kerja mudhari’ bermaksud "saya" (أَنَا): أَذْهَبُ (saya pergi), أَفْتَحُ (saya membuka), أَطْلُبُ (saya memesan).',
        'Huruf awal يَـ merujuk kepada "dia lelaki" (هُوَ), manakala تَـ merujuk kepada "dia perempuan" (هِيَ): يَدْفَعُ vs تَعْمَلُ.',
      ],
      patterns: [
        { ar: 'نَحْنُ نَتَجَوَّلُ', rumi: 'naḥnu natajawwal', ms: 'Kami bersiar-siar' },
        { ar: 'أَنْتُمْ تَتَجَوَّلُوْنَ', rumi: 'antum tatajawwalūn', ms: 'Kamu semua (L) bersiar-siar' },
        { ar: 'أُبَلِّغُ عَنْ', rumi: "uballighu 'an", ms: 'Saya melaporkan tentang' },
      ],
    },
    lessons: [
      {
        id: 'u2-l1',
        title: 'Kata Kerja Pelancongan',
        description: 'Bersiar-siar, menonton, membayar, menginap & menempah',
        xp: 20,
        items: [
          { ar: 'تَجَوَّلَ يَتَجَوَّلُ', rumi: 'tajawwala - yatajawwal', ms: 'Bersiar-siar' },
          { ar: 'شَاهَدَ يُشَاهِدُ', rumi: 'shāhada - yushāhid', ms: 'Menonton / menyaksikan' },
          { ar: 'دَفَعَ يَدْفَعُ', rumi: "dafa'a - yadfa'", ms: 'Membayar' },
          { ar: 'أَقَامَ يُقِيْمُ', rumi: 'aqāma - yuqīm', ms: 'Menginap' },
          { ar: 'أَرَادَ يُرِيْدُ', rumi: 'arāda - yurīdu', ms: 'Mahu / menghendaki' },
          { ar: 'سَأَحْجِزُ', rumi: 'sa-aḥjizu', ms: 'Saya akan menempah' },
          { ar: 'حَجَزَ يَحْجِزُ', rumi: 'ḥajaza - yaḥjizu', ms: 'Menempah' },
        ],
      },
      {
        id: 'u2-l2',
        title: "Fi'il Mudhari' (Jamak)",
        description: 'Dhomir نَحْنُ، أَنْتُمْ، أَنْتُنَّ، هُمْ، هُنَّ bersama تَجَوَّلَ',
        xp: 25,
        items: [
          { ar: 'نَحْنُ نَتَجَوَّلُ', rumi: 'naḥnu natajawwal', ms: 'Kami bersiar-siar' },
          { ar: 'أَنْتُمْ تَتَجَوَّلُوْنَ', rumi: 'antum tatajawwalūn', ms: 'Kamu semua (L) bersiar-siar' },
          { ar: 'أَنْتُنَّ تَتَجَوَّلْنَ', rumi: 'antunna tatajawwalna', ms: 'Kamu semua (P) bersiar-siar' },
          { ar: 'هُمْ يَتَجَوَّلُوْنَ', rumi: 'hum yatajawwalūn', ms: 'Mereka (L) bersiar-siar' },
          { ar: 'هُنَّ يَتَجَوَّلْنَ', rumi: 'hunna yatajawwalna', ms: 'Mereka (P) bersiar-siar' },
        ],
      },
      {
        id: 'u2-l3',
        title: 'Kata Kerja Harian (Saya, Kami & Dia)',
        description: 'Pergi, buka, lapor, pesan, beli, hantar & guna',
        xp: 25,
        items: [
          { ar: 'أَذْهَبُ', rumi: 'adhhabu', ms: 'Saya pergi' },
          { ar: 'أَفْتَحُ', rumi: 'aftaḥu', ms: 'Saya membuka' },
          { ar: 'أُبَلِّغُ عَنْ', rumi: "uballighu 'an", ms: 'Saya melaporkan tentang' },
          { ar: 'أَطْلُبُ', rumi: 'aṭlubu', ms: 'Saya memesan / meminta' },
          { ar: 'نَشْتَرِي', rumi: 'nashtarī', ms: 'Kami / kita membeli' },
          { ar: 'يَدْفَعُ', rumi: "yadfa'u", ms: 'Dia lelaki membayar' },
          { ar: 'يُوَصِّلُ', rumi: 'yuwaṣṣilu', ms: 'Dia lelaki menghantar / menyampaikan' },
          { ar: 'يَسْتَخْدِمُ', rumi: 'yastakhdimu', ms: 'Dia lelaki menggunakan' },
          { ar: 'يُرْسِلُ', rumi: 'yursilu', ms: 'Dia lelaki menghantar' },
          { ar: 'تَحْتَاجُ إِلَى', rumi: 'taḥtāju ilā', ms: 'Dia perempuan memerlukan' },
          { ar: 'تَعْمَلُ', rumi: "ta'malu", ms: 'Dia perempuan bekerja' },
          { ar: 'أَحَبَّ', rumi: 'aḥabba', ms: 'Suka / menyukai' },
          { ar: 'أَخَذَ', rumi: 'akhadha', ms: 'Mengambil / makan (ubat)' },
          { ar: 'تَابَعَ', rumi: "tāba'a", ms: 'Mengikuti (follow)' },
        ],
      },
    ],
  },
  {
    id: 'unit-3',
    title: 'Unit 3: Nombor & Bilangan',
    subtitle: 'Al-Arqam wa Al-A’dad — dari sifar hingga sepuluh ribu',
    color: '#FF9600',
    shadow: '#CC7800',
    badge: '🔢',
    note: {
      summary:
        'Unit ini merangkumi sistem nombor Arab (الأَرْقَام وَالأَعْدَاد) daripada 0 hingga 10,000 supaya anda boleh mengecam angka apabila disebut.',
      tips: [
        'Nombor 11–19 berakhir dengan عَشَرَ (‘ashara): contohnya أَحَدَ عَشَرَ (11), خَمْسَةَ عَشَرَ (15).',
        'Nombor puluh (20–90) berakhir dengan ـوْنَ (-ūn): عِشْرُوْنَ (20), ثَلَاثُوْنَ (30), خَمْسُوْنَ (50).',
        'Ratus menggunakan مِائَة (mi’ah) dan ribu menggunakan أَلْف (alf) / آلَاف (ālāf): contohnya ثَلَاثَةُ آلَاف (3,000).',
        'Untuk nombor campuran (21–99), sebut SA dahulu diikuti وَ dan PULUH: contohnya 67 = سَبْعَةٌ وَسِتُّوْنَ (tujuh dan enam puluh). Bagi ratus & ribu, susunannya ialah Ribu + Ratus + Sa + Puluh.',
      ],
      patterns: [
        { ar: 'خَمْسَةَ عَشَرَ', rumi: "khamsata 'ashara", ms: '15 (Lima belas)' },
        { ar: 'خَمْسُوْنَ', rumi: 'khamsūn', ms: '50 (Lima puluh)' },
        { ar: 'خَمْسَةُ آلَاف', rumi: 'khamsat ālāf', ms: '5,000 (Lima ribu)' },
      ],
    },
    lessons: [
      {
        id: 'u3-l1',
        title: 'Nombor Asas (0 – 9)',
        description: 'Dengar dan bezakan nombor sa dalam Bahasa Arab',
        xp: 20,
        isNumberLesson: true,
        items: [
          { ar: 'صِفْر', rumi: 'ṣifr', ms: '0 (Sifar)' },
          { ar: 'وَاحِد', rumi: 'wāḥid', ms: '1 (Satu)' },
          { ar: 'اِثْنَان', rumi: 'ithnān', ms: '2 (Dua)' },
          { ar: 'ثَلَاثَة', rumi: 'thalāthah', ms: '3 (Tiga)' },
          { ar: 'أَرْبَعَة', rumi: "arba'ah", ms: '4 (Empat)' },
          { ar: 'خَمْسَة', rumi: 'khamsah', ms: '5 (Lima)' },
          { ar: 'سِتَّة', rumi: 'sittah', ms: '6 (Enam)' },
          { ar: 'سَبْعَة', rumi: "sab'ah", ms: '7 (Tujuh)' },
          { ar: 'ثَمَانِيَة', rumi: 'thamāniyah', ms: '8 (Lapan)' },
          { ar: 'تِسْعَة', rumi: "tis'ah", ms: '9 (Sembilan)' },
        ],
      },
      {
        id: 'u3-l2',
        title: 'Nombor Belas (11 – 19)',
        description: 'Ahada ‘ashara hingga tis‘ata ‘ashara',
        xp: 25,
        isNumberLesson: true,
        items: [
          { ar: 'أَحَدَ عَشَرَ', rumi: "aḥada 'ashara", ms: '11 (Sebelas)' },
          { ar: 'اِثْنَا عَشَرَ', rumi: "ithnā 'ashara", ms: '12 (Dua belas)' },
          { ar: 'ثَلَاثَةَ عَشَرَ', rumi: "thalāthata 'ashara", ms: '13 (Tiga belas)' },
          { ar: 'أَرْبَعَةَ عَشَرَ', rumi: "arba'ata 'ashara", ms: '14 (Empat belas)' },
          { ar: 'خَمْسَةَ عَشَرَ', rumi: "khamsata 'ashara", ms: '15 (Lima belas)' },
          { ar: 'سِتَّةَ عَشَرَ', rumi: "sittata 'ashara", ms: '16 (Enam belas)' },
          { ar: 'سَبْعَةَ عَشَرَ', rumi: "sab'ata 'ashara", ms: '17 (Tujuh belas)' },
          { ar: 'ثَمَانِيَةَ عَشَرَ', rumi: "thamāniyata 'ashara", ms: '18 (Lapan belas)' },
          { ar: 'تِسْعَةَ عَشَرَ', rumi: "tis'ata 'ashara", ms: '19 (Sembilan belas)' },
        ],
      },
      {
        id: 'u3-l3',
        title: 'Puluh & Ratus (10 – 900)',
        description: '‘Asharah, ‘ishrūn hingga tis‘umi’ah',
        xp: 25,
        isNumberLesson: true,
        items: [
          { ar: 'عَشَرَة', rumi: "'asharah", ms: '10 (Sepuluh)' },
          { ar: 'عِشْرُوْنَ', rumi: "'ishrūn", ms: '20 (Dua puluh)' },
          { ar: 'ثَلَاثُوْنَ', rumi: 'thalāthūn', ms: '30 (Tiga puluh)' },
          { ar: 'أَرْبَعُوْنَ', rumi: "arba'ūn", ms: '40 (Empat puluh)' },
          { ar: 'خَمْسُوْنَ', rumi: 'khamsūn', ms: '50 (Lima puluh)' },
          { ar: 'سِتُّوْنَ', rumi: 'sittūn', ms: '60 (Enam puluh)' },
          { ar: 'سَبْعُوْنَ', rumi: "sab'ūn", ms: '70 (Tujuh puluh)' },
          { ar: 'ثَمَانُوْنَ', rumi: 'thamānūn', ms: '80 (Lapan puluh)' },
          { ar: 'تِسْعُوْنَ', rumi: "tis'ūn", ms: '90 (Sembilan puluh)' },
          { ar: 'مِائَة', rumi: "mi'ah", ms: '100 (Seratus)' },
          { ar: 'مِائَتَان', rumi: "mi'atān", ms: '200 (Dua ratus)' },
          { ar: 'ثَلَاثُمِائَة', rumi: "thalāthumi'ah", ms: '300 (Tiga ratus)' },
          { ar: 'خَمْسُمِائَة', rumi: "khamsumi'ah", ms: '500 (Lima ratus)' },
          { ar: 'تِسْعُمِائَة', rumi: "tis'umi'ah", ms: '900 (Sembilan ratus)' },
        ],
      },
      {
        id: 'u3-l4',
        title: 'Nombor Ribu (1,000 – 10,000)',
        description: 'Alf, alfān hingga ‘asharat ālāf',
        xp: 30,
        isNumberLesson: true,
        items: [
          { ar: 'أَلْف', rumi: 'alf', ms: '1,000 (Seribu)' },
          { ar: 'أَلْفَان', rumi: 'alfān', ms: '2,000 (Dua ribu)' },
          { ar: 'ثَلَاثَةُ آلَاف', rumi: 'thalāthat ālāf', ms: '3,000 (Tiga ribu)' },
          { ar: 'أَرْبَعَةُ آلَاف', rumi: "arba'at ālāf", ms: '4,000 (Empat ribu)' },
          { ar: 'خَمْسَةُ آلَاف', rumi: 'khamsat ālāf', ms: '5,000 (Lima ribu)' },
          { ar: 'سِتَّةُ آلَاف', rumi: 'sittat ālāf', ms: '6,000 (Enam ribu)' },
          { ar: 'سَبْعَةُ آلَاف', rumi: "sab'at ālāf", ms: '7,000 (Tujuh ribu)' },
          { ar: 'ثَمَانِيَةُ آلَاف', rumi: 'thamāniyat ālāf', ms: '8,000 (Lapan ribu)' },
          { ar: 'تِسْعَةُ آلَاف', rumi: "tis'at ālāf", ms: '9,000 (Sembilan ribu)' },
          { ar: 'عَشَرَةُ آلَاف', rumi: "'asharat ālāf", ms: '10,000 (Sepuluh ribu)' },
        ],
      },
      {
        id: 'u3-l5',
        title: 'Nombor Campuran: Puluh & Ratus',
        description: 'Latihan mendengar nombor gabungan seperti 23, 34, 67, 125 & 560',
        xp: 30,
        isNumberLesson: true,
        items: [
          { ar: 'ثَلَاثَةٌ وَعِشْرُوْنَ', rumi: "thalāthatun wa 'ishrūn", ms: '23 (Dua puluh tiga)' },
          { ar: 'أَرْبَعَةٌ وَثَلَاثُوْنَ', rumi: "arba'atun wa thalāthūn", ms: '34 (Tiga puluh empat)' },
          { ar: 'خَمْسَةٌ وَأَرْبَعُوْنَ', rumi: "khamsatun wa arba'ūn", ms: '45 (Empat puluh lima)' },
          { ar: 'سَبْعَةٌ وَسِتُّوْنَ', rumi: "sab'atun wa sittūn", ms: '67 (Enam puluh tujuh)' },
          { ar: 'تِسْعَةٌ وَثَمَانُوْنَ', rumi: "tis'atun wa thamānūn", ms: '89 (Lapan puluh sembilan)' },
          { ar: 'مِائَةٌ وَخَمْسَةٌ وَعِشْرُوْنَ', rumi: "mi'atun wa khamsatun wa 'ishrūn", ms: '125 (Seratus dua puluh lima)' },
          { ar: 'مِائَتَانِ وَثَمَانِيَةٌ وَأَرْبَعُوْنَ', rumi: "mi'atāni wa thamāniyatun wa arba'ūn", ms: '248 (Dua ratus empat puluh lapan)' },
          { ar: 'ثَلَاثُمِائَةٍ وَأَرْبَعَةَ عَشَرَ', rumi: "thalāthumi'atin wa arba'ata 'ashara", ms: '314 (Tiga ratus empat belas)' },
          { ar: 'خَمْسُمِائَةٍ وَسِتُّوْنَ', rumi: "khamsumi'atin wa sittūn", ms: '560 (Lima ratus enam puluh)' },
          { ar: 'ثَمَانُمِائَةٍ وَتِسْعَةَ عَشَرَ', rumi: "thamānumi'atin wa tis'ata 'ashara", ms: '819 (Lapan ratus sembilan belas)' },
        ],
      },
      {
        id: 'u3-l6',
        title: 'Nombor Campuran: Ribu',
        description: 'Latihan mendengar nombor ribu gabungan seperti 1,209 & 3,456',
        xp: 35,
        isNumberLesson: true,
        items: [
          { ar: 'أَلْفٌ وَمِائَتَانِ وَتِسْعَةٌ', rumi: "alfun wa mi'atāni wa tis'ah", ms: '1,209 (Seribu dua ratus sembilan)' },
          { ar: 'أَلْفَانِ وَخَمْسُمِائَةٍ وَعَشَرَةٌ', rumi: "alfāni wa khamsumi'atin wa 'asharah", ms: '2,510 (Dua ribu lima ratus sepuluh)' },
          { ar: 'ثَلَاثَةُ آلَافٍ وَأَرْبَعُمِائَةٍ وَسِتَّةٌ وَخَمْسُوْنَ', rumi: "thalāthatu ālāfin wa arba'umi'atin wa sittatun wa khamsūn", ms: '3,456 (Tiga ribu empat ratus lima puluh enam)' },
          { ar: 'أَرْبَعَةُ آلَافٍ وَسَبْعُمِائَةٍ وَاِثْنَانِ وَثَمَانُوْنَ', rumi: "arba'atu ālāfin wa sab'umi'atin wa ithnāni wa thamānūn", ms: '4,782 (Empat ribu tujuh ratus lapan puluh dua)' },
          { ar: 'خَمْسَةُ آلَافٍ وَمِائَةٌ وَأَرْبَعَةٌ وَثَلَاثُوْنَ', rumi: "khamsatu ālāfin wa mi'atun wa arba'atun wa thalāthūn", ms: '5,134 (Lima ribu seratus tiga puluh empat)' },
          { ar: 'سِتَّةُ آلَافٍ وَخَمْسَةٌ وَسَبْعُوْنَ', rumi: "sittatu ālāfin wa khamsatun wa sab'ūn", ms: '6,075 (Enam ribu tujuh puluh lima)' },
          { ar: 'سَبْعَةُ آلَافٍ وَثَلَاثُمِائَةٍ وَاِثْنَا عَشَرَ', rumi: "sab'atu ālāfin wa thalāthumi'atin wa ithnā 'ashara", ms: '7,312 (Tujuh ribu tiga ratus dua belas)' },
          { ar: 'ثَمَانِيَةُ آلَافٍ وَتِسْعُمِائَةٍ وَأَرْبَعُوْنَ', rumi: "thamāniyatu ālāfin wa tis'umi'atin wa arba'ūn", ms: '8,940 (Lapan ribu sembilan ratus empat puluh)' },
          { ar: 'تِسْعَةُ آلَافٍ وَسِتُّمِائَةٍ وَثَلَاثَةٌ وَعِشْرُوْنَ', rumi: "tis'atu ālāfin wa sittumi'atin wa thalāthatun wa 'ishrūn", ms: '9,623 (Sembilan ribu enam ratus dua puluh tiga)' },
        ],
      },
    ],
  },
  {
    id: 'unit-4',
    title: 'Unit 4: Kata Tanya (Adawat al-Istifham)',
    subtitle: 'Soalan harian untuk lelaki & perempuan',
    color: '#CE82FF',
    shadow: '#A559D9',
    badge: '❓',
    note: {
      summary:
        'Unit ini mengajar kata tanya (أَدَوَاتُ الاِسْتِفْهَامِ) dan bagaimana soalan berubah mengikut jantina lelaki (M) atau perempuan (F).',
      tips: [
        'Akhiran ـكَ (-ka) ditujukan kepada lelaki dan ـكِ (-ki) kepada perempuan: مَا اسْمُكَ؟ (L) vs مَا اسْمُكِ؟ (P).',
        'Kata kerja untuk perempuan (أَنْتِ) ditambah akhiran ـيْنَ (-īn): مَاذَا تَعْمَلُ؟ (L) vs مَاذَا تَعْمَلِيْنَ؟ (P).',
        'Perhatikan kata tanya lokasi & harga: أَيْنَ (di mana), مِنْ أَيْنَ (dari mana), إِلَى أَيْنَ (ke mana), بِكَمْ (berapa harga).',
      ],
      patterns: [
        { ar: 'كَيْفَ حَالُكَ؟', rumi: 'kayfa ḥāluka?', ms: 'Apa khabar kamu? (L)' },
        { ar: 'إِلَى أَيْنَ تَذْهَبُ؟', rumi: 'ilā ayna tadhhab?', ms: 'Ke mana kamu pergi? (L)' },
        { ar: 'بِكَمْ هَذَا الدَّفْتَرُ؟', rumi: 'bikam hādhā ad-daftar?', ms: 'Berapa harga buku nota ini?' },
      ],
    },
    lessons: [
      {
        id: 'u4-l1',
        title: 'Kata Tanya Asas (Bahagian 1)',
        description: 'Siapa nama, apa dibuat, bila, bagaimana & mengapa',
        xp: 25,
        items: [
          { ar: 'مَا اسْمُكَ؟', rumi: 'mā ismuka?', ms: 'Siapa nama kamu? (L)' },
          { ar: 'مَا اسْمُكِ؟', rumi: 'mā ismuki?', ms: 'Siapa nama kamu? (P)' },
          { ar: 'مَاذَا تَعْمَلُ؟', rumi: "mādhā ta'mal?", ms: 'Apa yang kamu buat? (L)' },
          { ar: 'مَنْ صَدِيْقُكَ؟', rumi: 'man ṣadīquka?', ms: 'Siapa kawan kamu? (L)' },
          { ar: 'هَلْ أَنْتَ طَالِبٌ؟', rumi: 'hal anta ṭālib?', ms: 'Adakah kamu pelajar? (L)' },
          { ar: 'مَتَى العُطْلَةُ؟', rumi: "matā al-'uṭlah?", ms: 'Bilakah cuti?' },
          { ar: 'مَتَى الإِمْتِحَانُ؟', rumi: 'matā al-imtiḥān?', ms: 'Bilakah peperiksaan?' },
          { ar: 'كَيْفَ حَالُكَ؟', rumi: 'kayfa ḥāluka?', ms: 'Apa khabar kamu? (L)' },
          { ar: 'لِمَاذَا أَنْتَ مُتَأَخِّرٌ؟', rumi: "limādhā anta muta'akhkhir?", ms: 'Mengapa kamu lewat? (L)' },
        ],
      },
      {
        id: 'u4-l2',
        title: 'Kata Tanya Lokasi & Harga (Bahagian 2)',
        description: 'Di mana, dari mana, ke mana, berapa harga & dengan siapa',
        xp: 25,
        items: [
          { ar: 'أَيْنَ قَاسِمُ؟', rumi: 'ayna qāsim?', ms: 'Di mana Qasim?' },
          { ar: 'مِنْ أَيْنَ أَنْتَ قَادِمٌ؟', rumi: 'min ayna anta qādim?', ms: 'Dari mana kamu datang? (L)' },
          { ar: 'إِلَى أَيْنَ تَذْهَبُ؟', rumi: 'ilā ayna tadhhab?', ms: 'Ke mana kamu pergi? (L)' },
          { ar: 'بِكَمْ هَذَا الدَّفْتَرُ؟', rumi: 'bikam hādhā ad-daftar?', ms: 'Berapa harga buku nota ini?' },
          { ar: 'بِكَمْ هَذِهِ الحَقِيْبَةُ؟', rumi: 'bikam hādhihi al-ḥaqībah?', ms: 'Berapa harga beg ini?' },
          { ar: 'مَعَ مَنْ تَذْهَبُ؟', rumi: "ma'a man tadhhab?", ms: 'Dengan siapa kamu pergi? (L)' },
          { ar: 'فِي أَيِّ جَامِعَةٍ تَدْرُسُ؟', rumi: "fī ayyi jāmi'ah tadrus?", ms: 'Di universiti mana kamu belajar?' },
          { ar: 'أَنْتَ مِنْ أَيِّ بَلَدٍ؟', rumi: 'anta min ayyi balad?', ms: 'Kamu dari negara mana?' },
        ],
      },
    ],
  },
  {
    id: 'unit-5',
    title: 'Unit 5: Bank, Pos & Urusan Harian',
    subtitle: 'Ungkapan di bank, pejabat pos, balai polis & subjek',
    color: '#FF4B4B',
    shadow: '#CC3333',
    badge: '🏦',
    note: {
      summary:
        'Unit ini mengumpulkan istilah di bank, pejabat pos, balai polis, kata sendi (إِلَى، مِنْ، فِي، عَبْرَ، عَنْ، لِـ) serta subjek manusia.',
      tips: [
        'Kata sendi penting: إِلَى (ke), مِنْ (dari), فِي (di/pada), عَبْرَ (melalui), عَنْ (tentang), dan لِـ (untuk).',
        'Selepas kata sendi, huruf akhir kata nama berbaris bawah (kasrah): إِلَى البَنْكِ (ke bank), مِنْ مَكْتَبِ البَرِيْدِ (dari pejabat pos).',
        'Subjek perempuan sering berakhir dengan tā’ marbūṭah (ـة): الطَّالِبَة (pelajar perempuan), المُوَظَّفَة (pekerja perempuan).',
      ],
      patterns: [
        { ar: 'إِلَى البَنْكِ', rumi: 'ilā al-bank', ms: 'Ke bank' },
        { ar: 'لِصَرْفِ النُّقُوْدِ', rumi: 'li-ṣarf an-nuqūd', ms: 'Untuk menukar wang' },
        { ar: 'مَكْتَب البَرِيْد', rumi: 'maktab al-barīd', ms: 'Pejabat pos' },
      ],
    },
    lessons: [
      {
        id: 'u5-l1',
        title: 'Bank & Pejabat Pos',
        description: 'Akaun simpanan, kad kredit, posmen & surat berdaftar',
        xp: 25,
        items: [
          { ar: 'الحِسَاب التَّوْفِيْرِيّ', rumi: 'al-ḥisāb at-tawfīrī', ms: 'Akaun simpanan' },
          { ar: 'بِطَاقَة الاِئْتِمَان', rumi: "biṭāqat al-i'timān", ms: 'Kad kredit' },
          { ar: 'مَكْتَب البَرِيْد', rumi: 'maktab al-barīd', ms: 'Pejabat pos' },
          { ar: 'سَاعِي البَرِيْد', rumi: "sā'ī al-barīd", ms: 'Posmen' },
          { ar: 'الرِّسَالَة المُسَجَّلَة', rumi: 'ar-risālah al-musajjalah', ms: 'Surat berdaftar' },
          { ar: 'البَرِيْد الإِلِكْتُرُوْنِيّ', rumi: 'al-barīd al-ilikturūnī', ms: 'E-mel' },
          { ar: 'مَرْكَز الشُّرْطَة', rumi: 'markaz ash-shurṭah', ms: 'Balai polis' },
          { ar: 'خِدْمَة التَّوْصِيْل', rumi: 'khidmat at-tawṣīl', ms: 'Perkhidmatan penghantaran' },
          { ar: 'المَحَلّ التِّجَارِيّ', rumi: 'al-maḥall at-tijārī', ms: 'Premis perniagaan' },
          { ar: 'شُبَّاك التَّذَاكِر', rumi: 'shubbāk at-tadhākir', ms: 'Kaunter tiket' },
        ],
      },
      {
        id: 'u5-l2',
        title: 'Kata Sendi, Objek & Subjek',
        description: 'Frasa ke bank, menukar wang, bil, setem & subjek',
        xp: 25,
        items: [
          { ar: 'إِلَى البَنْكِ', rumi: 'ilā al-bank', ms: 'Ke bank' },
          { ar: 'مِنْ مَكْتَبِ البَرِيْدِ', rumi: 'min maktab al-barīd', ms: 'Dari pejabat pos' },
          { ar: 'عَبْرَ خِدْمَةِ التَّوْصِيْلِ', rumi: "'abra khidmat at-tawṣīl", ms: 'Melalui perkhidmatan penghantaran' },
          { ar: 'أُبَلِّغُ عَنِ السَّرِقَةِ', rumi: "uballighu 'an as-sariqah", ms: 'Saya melaporkan tentang kecurian' },
          { ar: 'لِصَرْفِ النُّقُوْدِ', rumi: 'li-ṣarf an-nuqūd', ms: 'Untuk menukar wang' },
          { ar: 'الصَّرَّافَة', rumi: 'aṣ-ṣarrāfah', ms: 'Tempat pertukaran wang' },
          { ar: 'الفَاتُوْرَة', rumi: 'al-fātūrah', ms: 'Bil' },
          { ar: 'الطَّوَابِع', rumi: "aṭ-ṭawābi'", ms: 'Setem-setem' },
          { ar: 'المُحَاضِر', rumi: 'al-muḥāḍir', ms: 'Pensyarah lelaki' },
          { ar: 'الطَّالِبَة', rumi: 'aṭ-ṭālibah', ms: 'Pelajar perempuan' },
          { ar: 'الزَّبُوْن', rumi: 'az-zabūn', ms: 'Pelanggan lelaki' },
        ],
      },
    ],
  },
  {
    id: 'unit-6',
    title: 'Unit 6: Tempat, Masa & Benda',
    subtitle: 'Rumah, pantai, waktu pagi/petang, ubat & sewa',
    color: '#2B70C9',
    shadow: '#1E5296',
    badge: '🏖️',
    note: {
      summary:
        'Unit ini merangkumi kata nama tempat (أَسْمَاءُ المَكَانِ), kata nama masa (أَسْمَاءُ الزَّمَانِ), serta benda dan konsep abstrak yang kerap muncul dalam latihan.',
      tips: [
        'Kata masa seperti صَبَاحًا (pada waktu pagi) dan مَسَاءً (pada waktu petang) mempunyai tanwin fathah (ـًا) di hujungnya.',
        'Bezakan أَمْسِ (semalam) dengan اليَوْم (hari ini).',
        'Kenali kata nama konkrit & abstrak seperti الدَّوَاء (ubat), إِيْجَار (sewa), dan سُمْعَة (reputasi).',
      ],
      patterns: [
        { ar: 'صَبَاحًا / مَسَاءً', rumi: "ṣabāḥan / masā'an", ms: 'Pada waktu pagi / petang' },
        { ar: 'أَمْسِ / اليَوْم', rumi: 'amsi / al-yawm', ms: 'Semalam / Hari ini' },
        { ar: 'أُجْرَة الخِدْمَة', rumi: 'ujrat al-khidmah', ms: 'Caj perkhidmatan' },
      ],
    },
    lessons: [
      {
        id: 'u6-l1',
        title: 'Tempat & Masa',
        description: 'Rumah, bilik, pantai, semalam, hari ini, pagi & petang',
        xp: 20,
        items: [
          { ar: 'البَيْت', rumi: 'al-bayt', ms: 'Rumah' },
          { ar: 'الغُرْفَة', rumi: 'al-ghurfāh', ms: 'Bilik' },
          { ar: 'الشَّاطِئ', rumi: "ash-shāṭi'", ms: 'Pantai' },
          { ar: 'أَمْسِ', rumi: 'amsi', ms: 'Semalam' },
          { ar: 'اليَوْم', rumi: 'al-yawm', ms: 'Hari ini' },
          { ar: 'صَبَاحًا', rumi: 'ṣabāḥan', ms: 'Pada waktu pagi' },
          { ar: 'مَسَاءً', rumi: "masā'an", ms: 'Pada waktu petang' },
        ],
      },
      {
        id: 'u6-l2',
        title: 'Benda & Konsep Abstrak',
        description: 'Ubat, makanan, sewa, caj perkhidmatan, cuti & berita',
        xp: 20,
        items: [
          { ar: 'الدَّوَاء', rumi: "ad-dawā'", ms: 'Ubat' },
          { ar: 'الأَكْل', rumi: 'al-akl', ms: 'Makanan / makan' },
          { ar: 'إِيْجَار', rumi: 'ījār', ms: 'Sewa' },
          { ar: 'أُجْرَة الخِدْمَة', rumi: 'ujrat al-khidmah', ms: 'Caj perkhidmatan' },
          { ar: 'حِسَاب', rumi: 'ḥisāb', ms: 'Akaun (media sosial / bank)' },
          { ar: 'إِجَازَة', rumi: 'ijāzah', ms: 'Cuti' },
          { ar: 'سُمْعَة', rumi: "sum'ah", ms: 'Reputasi / Nama baik' },
          { ar: 'الخَبَر', rumi: 'al-khabar', ms: 'Berita' },
        ],
      },
    ],
  },
  {
    id: 'unit-7',
    title: 'Unit 7: Dialog, Frasa & Perasaan',
    subtitle: 'Majlis kejutan, pola كُنْتُ, pola عَلَيْنَا أَنْ & perasaan',
    color: '#FF86D0',
    shadow: '#D15BA6',
    badge: '💬',
    note: {
      summary:
        'Unit ini melatih pemahaman dialog (Majlis Kejutan & Berfikirlah Secara Positif), pola ayat كُنْتُ dan عَلَيْنَا أَنْ, serta kata sifat perasaan mengikut jantina.',
      tips: [
        'Pola كُنْتُ + kata kerja mudhari’ bermaksud "saya sedang ... ketika itu": contohnya كُنْتُ أَتَكَلَّمُ (saya sedang bercakap ketika itu).',
        'Pola عَلَيْنَا أَنْ + kata kerja bermaksud "kita hendaklah / kita mesti ...": contohnya عَلَيْنَا أَنْ نَبْتَعِدَ عَنْ (kita hendaklah menjauhi...).',
        'Perasaan penutur perempuan ditambah ـةٌ (-atun): سَعِيْدٌ (gembira L) vs سَعِيْدَةٌ (gembira P), مُسْتَاءٌ (L) vs مُسْتَاءَةٌ (P).',
      ],
      patterns: [
        { ar: 'كُنْتُ أَتَكَلَّمُ مَعَ أَخِي', rumi: "kuntu atakallamu ma'a akhī", ms: 'Saya sedang bercakap dengan abang/adik lelaki saya' },
        { ar: 'عَلَيْنَا أَنْ نَبْتَعِدَ عَنِ النَّمِيْمَةِ', rumi: "'alaynā an nabta'ida 'an an-namīmah", ms: 'Kita hendaklah menjauhi mengadu domba' },
        { ar: 'سَعِيْدٌ / سَعِيْدَةٌ', rumi: "sa'īdun / sa'īdatun", ms: 'Gembira (L / P)' },
      ],
    },
    lessons: [
      {
        id: 'u7-l1',
        title: 'Dialog 1: Majlis Kejutan',
        description: 'الحَفْلَةُ المُفَاجِئَةُ — keluarga, hari lahir & rahsia',
        xp: 25,
        items: [
          { ar: 'حَفْلَة', rumi: 'ḥaflah', ms: 'Majlis atau parti' },
          { ar: 'مُفَاجَأَة', rumi: "mufāja'ah", ms: 'Kejutan' },
          { ar: 'حَفْلَةُ مَوْلِدٍ', rumi: 'ḥaflatu mawlid', ms: 'Majlis hari lahir' },
          { ar: 'أُمِّي', rumi: 'ummī', ms: 'Ibu saya' },
          { ar: 'أُخْتِي', rumi: 'ukhtī', ms: 'Saudara perempuan saya' },
          { ar: 'أَخِي', rumi: 'akhī', ms: 'Saudara lelaki saya' },
          { ar: 'نِهَايَةُ الأُسْبُوْعِ', rumi: "nihāyat al-usbū'", ms: 'Hujung minggu' },
          { ar: 'سِرًّا', rumi: 'sirran', ms: 'Secara rahsia' },
          { ar: 'بَيْنَنَا', rumi: 'baynanā', ms: 'Antara kita' },
          { ar: 'اِتَّفَقْنَا', rumi: 'ittafaqnā', ms: 'Kita bersetuju' },
        ],
      },
      {
        id: 'u7-l2',
        title: 'Pola كُنْتُ & عَلَيْنَا أَنْ',
        description: 'Ayat sedang melakukan sesuatu & nasihat positif',
        xp: 30,
        items: [
          {
            ar: 'كُنْتُ أَتَوَاصَلُ مَعَ أُخْتِي عَلَى الوَاتْس آب',
            rumi: "kuntu atawāṣalu ma'a ukhtī 'alā al-wāts āb",
            ms: 'Saya sedang berhubung dengan saudara perempuan saya melalui WhatsApp',
          },
          {
            ar: 'كُنْتُ أَتَكَلَّمُ مَعَ أَخِي عَلَى الهَاتِفِ',
            rumi: "kuntu atakallamu ma'a akhī 'alā al-hātif",
            ms: 'Saya sedang bercakap dengan saudara lelaki saya melalui telefon',
          },
          {
            ar: 'كُنْتُ أُتَابِعُ صَدِيْقِي عَلَى الإِنْسْتَغْرَامِ',
            rumi: "kuntu utābi'u ṣadīqī 'alā al-instaghrām",
            ms: 'Saya sedang mengikuti rakan lelaki saya di Instagram',
          },
          {
            ar: 'كُنْتُ أُرَاسِلُ أُسْرَتِي بِالبَرِيْدِ الإِلِكْتُرُوْنِيِّ',
            rumi: 'kuntu urāsilu usratī bil-barīd al-ilikturūnī',
            ms: 'Saya sedang berutus mesej dengan keluarga melalui e-mel',
          },
          {
            ar: 'عَلَيْنَا أَنْ نَبْتَعِدَ عَنْ نَشْرِ الشَّائِعَاتِ الكَاذِبَةِ',
            rumi: "'alaynā an nabta'ida 'an nashr ash-shā'i'āt al-kādhibah",
            ms: 'Kita hendaklah menjauhi penyebaran khabar angin palsu',
          },
          {
            ar: 'عَلَيْنَا أَنْ نَبْتَعِدَ عَنِ النَّمِيْمَةِ',
            rumi: "'alaynā an nabta'ida 'an an-namīmah",
            ms: 'Kita hendaklah menjauhi perbuatan mengadu domba',
          },
          {
            ar: 'عَلَيْنَا أَنْ نَبْتَعِدَ عَنْ تُهْمَةِ النَّاسِ',
            rumi: "'alaynā an nabta'ida 'an tuhmat an-nās",
            ms: 'Kita hendaklah menjauhi perbuatan menuduh orang lain',
          },
        ],
      },
      {
        id: 'u7-l3',
        title: 'Dialog 2 & Perasaan (Jantina)',
        description: 'Media sosial, berita palsu & perasaan lelaki/perempuan',
        xp: 25,
        items: [
          { ar: 'شَائِعَةٌ', rumi: "shā'i'ah", ms: 'Khabar angin' },
          { ar: 'أَخْبَارٌ كَاذِبَةٌ', rumi: 'akhbār kādhibah', ms: 'Berita palsu' },
          { ar: 'وَسَائِلُ التَّوَاصُلِ الاِجْتِمَاعِيَّةِ', rumi: "wasā'il at-tawāṣul al-ijtimā'iyyah", ms: 'Media sosial' },
          { ar: 'مُفِيْدَةٌ', rumi: 'mufīdah', ms: 'Bermanfaat' },
          { ar: 'مُضِرَّةٌ', rumi: 'muḍirrah', ms: 'Memudaratkan' },
          { ar: 'مُسْتَاءٌ', rumi: "mustā'un", ms: 'Tidak senang / kecewa (L)' },
          { ar: 'مُسْتَاءَةٌ', rumi: "mustā'atun", ms: 'Tidak senang / kecewa (P)' },
          { ar: 'سَعِيْدٌ', rumi: "sa'īdun", ms: 'Gembira (L)' },
          { ar: 'سَعِيْدَةٌ', rumi: "sa'īdatun", ms: 'Gembira (P)' },
          { ar: 'مُنْدَهِشٌ', rumi: 'mundahishun', ms: 'Hairan / takjub (L)' },
          { ar: 'مُنْدَهِشَةٌ', rumi: 'mundahishatun', ms: 'Hairan / takjub (P)' },
        ],
      },
    ],
  },
];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Build interactive listening exercises for a lesson
export function generateExercises(lesson) {
  const items = lesson.items;
  const exercises = [];

  const pool = shuffle(items);
  // Up to 8 questions per session so lessons feel snappy & fun
  const selected = pool.slice(0, Math.min(8, pool.length));

  selected.forEach((target, idx) => {
    const distractors = shuffle(items.filter((i) => i.ar !== target.ar)).slice(0, 3);
    const wordCount = target.ar.trim().split(/\s+/).length;

    // Mix exercise types for rich listening practice:
    // 1. listen-meaning: hear Arabic -> pick Malay meaning
    // 2. listen-arabic: hear Arabic -> pick matching Arabic script
    // 3. listen-arrange: hear multi-word Arabic phrase -> tap Arabic tiles in order
    let type;
    if (wordCount >= 3 && idx % 3 === 2) {
      type = 'listen-arrange';
    } else if (idx % 2 === 0) {
      type = 'listen-meaning';
    } else {
      type = 'listen-arabic';
    }

    if (type === 'listen-arrange') {
      const words = target.ar.trim().split(/\s+/);
      // Add 1-2 distractor words from other items if possible
      const extraWords = shuffle(
        items
          .filter((i) => i.ar !== target.ar)
          .flatMap((i) => i.ar.trim().split(/\s+/))
          .filter((w) => !words.includes(w))
      ).slice(0, 2);

      exercises.push({
        id: `${lesson.id}-${idx}`,
        type,
        target,
        correctWords: words,
        tiles: shuffle([...words, ...extraWords]).map((w, tIdx) => ({
          id: `${idx}-tile-${tIdx}`,
          text: w,
        })),
      });
    } else {
      const options = shuffle([target, ...distractors]);
      exercises.push({
        id: `${lesson.id}-${idx}`,
        type,
        target,
        options,
      });
    }
  });

  return exercises;
}
