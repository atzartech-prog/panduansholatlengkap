const prayerData = {
  wudu: {
    syarat: [
      "Islam",
      "Tamyiz (dapat membedakan baik dan buruk)",
      "Suci dari haid dan nifas",
      "Menggunakan air yang suci lagi mensucikan (mutlak)",
      "Tidak ada penghalang masuknya air ke kulit (seperti cat, kutek non-breathable, getah, dll)",
      "Mengalirkan air pada anggota wudu",
      "Mengetahui mana yang fardhu (rukun) dan mana yang sunnah",
      "Masuk waktu sholat (khusus bagi daaimul hadats / orang yang beser)"
    ],
    rukun: [
      {
        nama: "Niat",
        penjelasan: "Niat dilakukan di dalam hati bersamaan dengan saat membasuh bagian pertama dari wajah.",
        arab: "نَوَيْتُ الْوُضُوءَ لِرَفْعِ الْحَدَثِ الْأَصْغَرِ فَرْضًا لِلّٰهِ تَعَالَى",
        latin: "Nawaitul wudhuu-a liraf'il hadatsil ashghari fardhan lillaahi ta'aalaa.",
        arti: "Aku niat berwudu untuk menghilangkan hadas kecil, fardu karena Allah Ta'ala."
      },
      {
        nama: "Membasuh Wajah",
        penjelasan: "Batasan wajah secara vertikal adalah dari tempat tumbuhnya rambut kepala sampai dagu. Secara horizontal dari telinga kanan sampai telinga kiri."
      },
      {
        nama: "Membasuh Kedua Tangan",
        penjelasan: "Membasuh kedua tangan beserta kedua siku."
      },
      {
        nama: "Mengusap Sebagian Kepala",
        penjelasan: "Mengusap minimal sebagian rambut yang berada di batas kepala."
      },
      {
        nama: "Membasuh Kedua Kaki",
        penjelasan: "Membasuh kedua kaki beserta kedua mata kaki."
      },
      {
        nama: "Tertib",
        penjelasan: "Melakukan rukun-rukun wudu secara berurutan mulai dari yang pertama hingga terakhir."
      }
    ],
    sunnah: [
      "Membaca Basmalah di awal",
      "Membasuh kedua telapak tangan sebelum memulai",
      "Berkumur-kumur (Madhmadha)",
      "Menghirup air ke dalam hidung (Istinsyaq) dan mengeluarkannya (Istintsar)",
      "Mengusap seluruh bagian kepala",
      "Mengusap kedua telinga luar dan dalam",
      "Menyela-nyela jenggot yang tebal",
      "Menyela-nyela jari-jari tangan dan kaki",
      "Mendahulukan anggota tubuh bagian kanan (Tayamun)",
      "Membasuh masing-masing anggota wudu sebanyak 3 kali",
      "Muwalat (berturut-turut tanpa jeda lama hingga anggota sebelumnya kering)",
      "Membaca doa setelah wudu menghadap kiblat"
    ],
    batal: [
      "Keluarnya sesuatu dari kubul (jalan depan) atau dubur (jalan belakang), baik berupa gas, cairan, maupun benda padat (kecuali sperma diri sendiri yang keluar pertama kali)",
      "Hilang akal disebabkan tidur (kecuali tidur dalam posisi duduk yang mantap pantatnya di lantai), gila, pingsan, mabuk, dll",
      "Bersentuhan kulit laki-laki dan perempuan yang bukan mahram secara langsung tanpa pembatas (menurut madzhab Syafi'i)",
      "Menyentuh kubul atau lingkaran dubur manusia dengan telapak tangan atau jari bagian dalam tanpa pembatas"
    ],
    tataCara: [
      {
        langkah: 1,
        judul: "Membaca Basmalah & Membasuh Tangan",
        deskripsi: "Membaca 'Bismillahirrahmanirrahim' dan membasuh kedua telapak tangan hingga pergelangan tangan sebanyak 3 kali, disela-selai jarinya."
      },
      {
        langkah: 2,
        judul: "Berkumur (Madhmadha)",
        deskripsi: "Mengambil air dengan tangan kanan lalu berkumur-kumur untuk membersihkan mulut sebanyak 3 kali."
      },
      {
        langkah: 3,
        judul: "Menghirup Air ke Hidung (Istinsyaq)",
        deskripsi: "Menghirup air ke lubang hidung secara perlahan dengan tangan kanan, kemudian menyemprotkannya keluar (istintsar) dengan tangan kiri sebanyak 3 kali."
      },
      {
        langkah: 4,
        judul: "Membasuh Wajah & Membaca Niat",
        deskripsi: "Membasuh seluruh permukaan wajah dari tumbuhnya rambut hingga dagu, serta dari telinga kanan hingga kiri sebanyak 3 kali. Niat dilafalkan di dalam hati saat air pertama kali mengenai wajah.",
        arab: "نَوَيْتُ الْوُضُوءَ لِرَفْعِ الْحَدَثِ الْأَصْغَرِ فَرْضًا لِلّٰهِ تَعَالَى",
        latin: "Nawaitul wudhuu-a liraf'il hadatsil ashghari fardhan lillaahi ta'aalaa."
      },
      {
        langkah: 5,
        judul: "Membasuh Kedua Tangan hingga Siku",
        deskripsi: "Membasuh tangan kanan hingga siku sebanyak 3 kali, lalu dilanjutkan tangan kiri hingga siku sebanyak 3 kali. Pastikan air mengenai lipatan kulit siku."
      },
      {
        langkah: 6,
        judul: "Mengusap Sebagian Kepala",
        deskripsi: "Mengusap sebagian kulit kepala atau rambut kepala dengan air sebanyak 3 kali (sunnah mengusap seluruh kepala)."
      },
      {
        langkah: 7,
        judul: "Mengusap Kedua Telinga",
        deskripsi: "Mengusap daun telinga luar dan dalam. Jari telunjuk masuk ke dalam telinga, dan ibu jari mengusap bagian luar daun telinga. Dilakukan sebanyak 3 kali."
      },
      {
        langkah: 8,
        judul: "Membasuh Kedua Kaki hingga Mata Kaki",
        deskripsi: "Membasuh kaki kanan terlebih dahulu hingga mata kaki sebanyak 3 kali, disela-selai jari kakinya. Dilanjutkan dengan kaki kiri sebanyak 3 kali."
      },
      {
        langkah: 9,
        judul: "Membaca Doa Setelah Wudu",
        deskripsi: "Menghadap kiblat, mengangkat kedua tangan, lalu membaca doa wudu.",
        arab: "أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ. اَللّٰهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ، وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ، وَاجْعَلْنِي مِنْ عِبَادِكَ الصَّالِحِينَ",
        latin: "Asyhadu alla ilaaha illallaah wahdahu laa syariika lah, wa asyhadu anna Muhammadan 'abduhu wa rasuuluh. Allaahummaj'alnii minat-tawwaabiina, waj'alnii minal-mutathahhiriina, waj'alnii min 'ibaadikas-shaalihiin.",
        arti: "Aku bersaksi bahwa tiada Tuhan selain Allah yang Maha Esa, tiada sekutu bagi-Nya, dan aku bersaksi bahwa Muhammad adalah hamba dan utusan-Nya. Ya Allah, jadikanlah aku termasuk golongan orang-orang yang bertaubat, jadikanlah aku termasuk golongan orang-orang yang bersuci (menyucikan diri), dan jadikanlah aku termasuk golongan hamba-hamba-Mu yang shalih."
      }
    ]
  },
  sholat: {
    syaratWajib: [
      "Islam",
      "Baligh (cukup umur)",
      "Berakal sehat",
      "Suci dari haid dan nifas (bagi perempuan)",
      "Telah sampai dakwah Islam kepadanya",
      "Melihat atau mendengar (memiliki indra yang berfungsi untuk menerima dakwah)"
    ],
    syaratSah: [
      "Suci badan, pakaian, dan tempat sholat dari najis",
      "Suci dari hadas besar dan kecil (sudah berwudu/tayamum/mandi wajib)",
      "Menutup aurat (Laki-laki: pusar hingga lutut. Perempuan: seluruh tubuh kecuali wajah dan telapak tangan)",
      "Menghadap kiblat (Ka'bah di Makkah)",
      "Masuk waktu sholat yang telah ditentukan",
      "Mengetahui fardhu-fardhu sholat dan tidak meyakini salah satu rukun fardhu sebagai sunnah"
    ],
    rukun: [
      { nomor: 1, nama: "Niat", tipe: "Qolbi (Hati)", penjelasan: "Menghadirkan maksud sholat fardhu/sunnah di dalam hati berbarengan dengan Takbiratul Ihram." },
      { nomor: 2, nama: "Berdiri Tegak", tipe: "Fi'li (Perbuatan)", penjelasan: "Bagi yang mampu pada sholat fardhu. Jika tidak mampu, boleh sambil duduk, berbaring, atau dengan isyarat." },
      { nomor: 3, nama: "Takbiratul Ihram", tipe: "Qauli (Ucapan)", penjelasan: "Mengucapkan 'Allahu Akbar' (الله أكبر) sehingga terdengar oleh telinga sendiri.", arab: "اللهُ أَكْبَرُ", latin: "Allaahu Akbar", arti: "Allah Maha Besar" },
      { nomor: 4, nama: "Membaca Surah Al-Fatihah", tipe: "Qauli (Ucapan)", penjelasan: "Membaca Al-Fatihah dengan tartil, menjaga makhraj, dan seluruh tasydidnya (14 tasydid), pada setiap rakaat.", arab: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ (١) اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ (٢) الرَّحْمٰنِ الرَّحِيْمِ (٣) مٰلِكِ يَوْمِ الدِّيْنِ (٤) اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِيْنُ (٥) اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَ (٦) صِرَاطَ الَّذِيْنَ اَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّاۤلِّيْنَ (٧)", latin: "Bismillaahir-rohmaanir-rohiim. Al-hamdu lillaahi robbil-'aalamiin. Ar-rohmaanir-rohiim. Maaliki yaumid-diin. Iyyaaka na'budu wa iyyaaka nasta'iin. Ihdinas-siroothal-mustaqiim. Siroothal-ladziina an'amta 'alayhim ghoiril-maghghuubi 'alayhim waladh-dhaalliin.", arti: "Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah, Tuhan seluruh alam. Yang Maha Pengasih lagi Maha Penyayang. Pemilik hari pembalasan. Hanya kepada Engkaulah kami menyembah dan hanya kepada Engkaulah kami memohon pertolongan. Tunjukkanlah kami jalan yang lurus. (yaitu) jalan orang-orang yang telah Engkau beri nikmat kepadanya; bukan (jalan) mereka yang dimurkai, dan bukan (pula jalan) mereka yang sesat." },
      { nomor: 5, nama: "Ruku' dengan Tuma'ninah", tipe: "Fi'li (Perbuatan)", penjelasan: "Membungkukkan badan hingga telapak tangan memegang lutut dan punggung rata, disertai tuma'ninah (diam sejenak minimal selama membaca tasbih)." },
      { nomor: 6, nama: "I'tidal dengan Tuma'ninah", tipe: "Fi'li (Perbuatan)", penjelasan: "Bangkit berdiri tegak kembali setelah ruku', disertai tuma'ninah." },
      { nomor: 7, nama: "Sujud Dua Kali dengan Tuma'ninah", tipe: "Fi'li (Perbuatan)", penjelasan: "Menempelkan 7 anggota sujud (dahi, kedua telapak tangan, kedua lutut, dan bagian dalam jari-jari kedua kaki) ke tempat sujud dengan menekan ringan dahi, disertai tuma'ninah." },
      { nomor: 8, nama: "Duduk di antara Dua Sujud dengan Tuma'ninah", tipe: "Fi'li (Perbuatan)", penjelasan: "Duduk di antara dua sujud pada setiap rakaat, disertai tuma'ninah (biasanya duduk iftirasy)." },
      { nomor: 9, nama: "Duduk Tasyahud Akhir", tipe: "Fi'li (Perbuatan)", penjelasan: "Duduk pada rakaat terakhir untuk membaca tasyahud akhir (biasanya duduk tawarruk)." },
      { nomor: 10, nama: "Membaca Tasyahud Akhir", tipe: "Qauli (Ucapan)", penjelasan: "Membaca bacaan tasyahud akhir pada duduk terakhir.", arab: "التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلّٰهِ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللهِ", latin: "At-tahiyyaatul mubaarakatush-shalawaatuth-thayyibaatu lillaah. As-salaamu 'alaika ayyuhan-nabiyyu wa rahmatullaahi wa barakaatuh. As-salaamu 'alainaa wa 'alaa 'ibaadillaahish-shaalihiin. Asyhadu alla ilaaha illallaah wa asyhadu anna Muhammadan rasuulullaah.", arti: "Segala penghormatan yang penuh berkah, rahmat, dan kebaikan adalah milik Allah. Semoga keselamatan, rahmat Allah, dan berkah-Nya tetap tercurah kepadamu, wahai Nabi. Semoga keselamatan tetap tercurah kepada kami dan kepada hamba-hamba Allah yang shalih. Aku bersaksi bahwa tiada Tuhan selain Allah, dan aku bersaksi bahwa Muhammad adalah utusan Allah." },
      { nomor: 11, nama: "Membaca Shalawat Nabi", tipe: "Qauli (Ucapan)", penjelasan: "Membaca shalawat kepada Nabi Muhammad SAW setelah selesai membaca tasyahud akhir pada posisi duduk tasyahud akhir. Minimal membaca 'Allahumma shalli 'ala Muhammad'.", arab: "اللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ", latin: "Allaahumma shalli 'alaa sayyidinaa Muhammad.", arti: "Ya Allah, limpahkanlah rahmat kepada junjungan kami Nabi Muhammad." },
      { nomor: 12, nama: "Salam Pertama", tipe: "Qauli (Ucapan)", penjelasan: "Mengucapkan salam yang pertama ('Assalamu'alaikum warahmatullah') sambil menoleh ke kanan hingga pipi kanan terlihat dari belakang.", arab: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ", latin: "As-salaamu 'alaikum wa rahmatullaah.", arti: "Semoga keselamatan dan rahmat Allah dilimpahkan kepadamu." },
      { nomor: 13, nama: "Tertib", tipe: "Fi'li (Perbuatan)", penjelasan: "Melakukan rukun-rukun tersebut di atas secara urut, tidak boleh mendahulukan rukun yang seharusnya di akhir." }
    ],
    batal: [
      "Berbicara dengan sengaja menggunakan ucapan manusia (selain bacaan sholat)",
      "Melakukan gerakan banyak secara berturut-turut (3 gerakan berturut-turut seperti melangkah berturut-turut)",
      "Berhadats besar maupun kecil",
      "Terkena najis yang tidak dimaafkan pada badan, pakaian, atau tempat sholat, kecuali langsung dibuang seketika tanpa memegang langsung najis tersebut",
      "Terbukanya aurat dengan sengaja, atau tertiup angin lalu tidak segera ditutup",
      "Mengubah niat (misal berniat keluar dari sholat)",
      "Membelakangi kiblat",
      "Makan atau minum secara sengaja meskipun sedikit",
      "Tertawa terbahak-bahak hingga mengeluarkan suara minimal dua huruf",
      "Mendahului imam sebanyak dua rukun fi'li secara sengaja tanpa udzur (dalam sholat berjamaah)",
      "Menambah rukun fi'li dengan sengaja (misal ruku' 2 kali dalam 1 rakaat)"
    ],
    fardhu: [
      {
        nama: "Subuh",
        rakaat: 2,
        waktu: "Sejak terbit fajar shadiq hingga terbitnya matahari.",
        niat: {
          arab: "أُصَلِّى فَرْضَ الصُّبْحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلّٰهِ تَعَالَى",
          latin: "Ushalli fardhas-subhi rak'ataini mustaqbilal qiblati adaa-an lillaahi ta'aalaa.",
          arti: "Aku niat sholat fardhu Subuh dua rakaat menghadap kiblat, tunai karena Allah Ta'ala.",
          makmum: "أُصَلِّى فَرْضَ الصُّبْحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً مَأْمُوْمًا لِلّٰهِ تَعَالَى",
          makmumLatin: "Ushalli fardhas-subhi rak'ataini mustaqbilal qiblati adaa-an ma'muuman lillaahi ta'aalaa.",
          imam: "أُصَلِّى فَرْضَ الصُّبْحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً إِمَامًا لِلّٰهِ تَعَالَى",
          imamLatin: "Ushalli fardhas-subhi rak'ataini mustaqbilal qiblati adaa-an imaaman lillaahi ta'aalaa."
        },
        qunut: {
          arab: "اَللّٰهُمَّ اهْدِنِيْ فِيْمَنْ هَدَيْتَ، وَعَافِنِيْ فِيْمَنْ عَافَيْتَ، وَتَوَلَّنِيْ فِيْمَنْ تَوَلَّيْتَ، وَبَارِكْ لِيْ فِيْمَا أَعْطَيْتَ، وَقِنِيْ شَرَّ مَا قَضَيْتَ، فَإِنَّكَ تَقْضِيْ وَلَا يُقْضَى عَلَيْكَ، وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، وَلَا يَعِزُّ مَنْ عَادَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ، فَلَكَ الْحَمْدُ عَلَى مَا قَضَيْتَ، وَأَسْتَغْفِرُكَ وَأَتُوْبُ إِلَيْكَ، وَصَلَّى اللهُ عَلَى سَيِّدِنَا مُحَمَّدٍ النَّبِيِّ اْلأُمِّيِّ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ",
          latin: "Allaahummah-dinii fiiman hadait, wa 'aafinii fiiman 'aafait, wa tawallanii fiiman tawallait, wa baarik lii fiimaa a'thait, wa qinii syarra maa qadhait, fa innaka taqdhii wa laa yuqdhaa 'alaik, wa innahu laa yazillu maw-waalait, wa laa ya'izzu man 'aadait, tabaarakta rabbanaa wa ta'aalait, fa lakal-hamdu 'alaa maa qadhait, wa astaghfiruka wa atuubu ilaik, wa shallallaahu 'alaa sayyidinaa Muhammadinin-nabiyyil-ummiyyi wa 'alaa aalihi wa sahbihi wa sallam.",
          arti: "Ya Allah, berilah aku petunjuk di antara orang-orang yang Engkau beri petunjuk, dan berilah aku keselamatan di antara orang-orang yang Engkau beri keselamatan, dan pimpinlah aku di antara orang-orang yang Engkau pimpin, dan berkahilah bagiku apa yang telah Engkau berikan, dan peliharalah aku dari keburukan yang telah Engkau tetapkan. Sesungguhnya Engkau yang menetapkan hukum dan tidak ada yang menghukumi atas-Mu. Sesungguhnya tidak akan hina orang yang Engkau pimpin, dan tidak akan mulia orang yang Engkau musuhi. Maha Berkah Engkau Wahai Tuhan kami dan Maha Tinggi. Maka bagi-Mu segala puji atas apa yang telah Engkau tetapkan. Dan aku memohon ampunan serta bertaubat kepada-Mu. Dan semoga Allah melimpahkan rahmat dan salam kepada junjungan kami Nabi Muhammad, Nabi yang ummi, serta keluarga dan para sahabatnya."
        }
      },
      {
        nama: "Dzuhur",
        rakaat: 4,
        waktu: "Sejak tergelincirnya matahari dari tengah-tengah langit ke arah barat hingga panjang bayangan suatu benda menyamai panjang benda aslinya.",
        niat: {
          arab: "أُصَلِّى فَرْضَ الظُّهْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلّٰهِ تَعَالَى",
          latin: "Ushalli fardhaz-zhuhri arba'a raka'aatin mustaqbilal qiblati adaa-an lillaahi ta'aalaa.",
          arti: "Aku niat sholat fardhu Dzuhur empat rakaat menghadap kiblat, tunai karena Allah Ta'ala.",
          makmum: "أُصَلِّى فَرْضَ الظُّهْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً مَأْمُوْمًا لِلّٰهِ تَعَالَى",
          makmumLatin: "Ushalli fardhaz-zhuhri arba'a raka'aatin mustaqbilal qiblati adaa-an ma'muuman lillaahi ta'aalaa.",
          imam: "أُصَلِّى فَرْضَ الظُّهْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً إِمَامًا لِلّٰهِ تَعَالَى",
          imamLatin: "Ushalli fardhaz-zhuhri arba'a raka'aatin mustaqbilal qiblati adaa-an imaaman lillaahi ta'aalaa."
        }
      },
      {
        nama: "Ashar",
        rakaat: 4,
        waktu: "Sejak berakhirnya waktu Dzuhur (panjang bayangan melebihi tinggi benda) hingga matahari terbenam.",
        niat: {
          arab: "أُصَلِّى فَرْضَ الْعَصْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلّٰهِ تَعَالَى",
          latin: "Ushalli fardhal-'ashri arba'a raka'aatin mustaqbilal qiblati adaa-an lillaahi ta'aalaa.",
          arti: "Aku niat sholat fardhu Ashar empat rakaat menghadap kiblat, tunai karena Allah Ta'ala.",
          makmum: "أُصَلِّى فَرْضَ الْعَصْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً مَأْمُوْمًا لِلّٰهِ تَعَالَى",
          makmumLatin: "Ushalli fardhal-'ashri arba'a raka'aatin mustaqbilal qiblati adaa-an ma'muuman lillaahi ta'aalaa.",
          imam: "أُصَلِّى فَرْضَ الْعَصْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً إِمَامًا لِلّٰهِ تَعَالَى",
          imamLatin: "Ushalli fardhal-'ashri arba'a raka'aatin mustaqbilal qiblati adaa-an imaaman lillaahi ta'aalaa."
        }
      },
      {
        nama: "Maghrib",
        rakaat: 3,
        waktu: "Sejak matahari terbenam sepenuhnya hingga hilangnya syafaq (awan merah) di ufuk barat.",
        niat: {
          arab: "أُصَلِّى فَرْضَ الْمَغْرِبِ ثَلَاثَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلّٰهِ تَعَالَى",
          latin: "Ushalli fardhal-maghribi tsalaatsa raka'aatin mustaqbilal qiblati adaa-an lillaahi ta'aalaa.",
          arti: "Aku niat sholat fardhu Maghrib tiga rakaat menghadap kiblat, tunai karena Allah Ta'ala.",
          makmum: "أُصَلِّى فَرْضَ الْمَغْرِبِ ثَلَاثَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً مَأْمُوْمًا لِلّٰهِ تَعَالَى",
          makmumLatin: "Ushalli fardhal-maghribi tsalaatsa raka'aatin mustaqbilal qiblati adaa-an ma'muuman lillaahi ta'aalaa.",
          imam: "أُصَلِّى فَرْضَ الْمَغْرِبِ ثَلَاثَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً إِمَامًا لِلّٰهِ تَعَالَى",
          imamLatin: "Ushalli fardhal-maghribi tsalaatsa raka'aatin mustaqbilal qiblati adaa-an imaaman lillaahi ta'aalaa."
        }
      },
      {
        nama: "Isya'",
        rakaat: 4,
        waktu: "Sejak hilangnya syafaq (awan merah) hingga terbit fajar shadiq.",
        niat: {
          arab: "أُصَلِّى فَرْضَ الْعِشَاءِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلّٰهِ تَعَالَى",
          latin: "Ushalli fardhal-'isyaa-i arba'a raka'aatin mustaqbilal qiblati adaa-an lillaahi ta'aalaa.",
          arti: "Aku niat sholat fardhu Isya empat rakaat menghadap kiblat, tunai karena Allah Ta'ala.",
          makmum: "أُصَلِّى فَرْضَ الْعِشَاءِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً مَأْمُوْمًا لِلّٰهِ تَعَالَى",
          makmumLatin: "Ushalli fardhal-'isyaa-i arba'a raka'aatin mustaqbilal qiblati adaa-an ma'muuman lillaahi ta'aalaa.",
          imam: "أُصَلِّى فَرْضَ الْعِشَاءِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً إِمَامًا لِلّٰهِ تَعَالَى",
          imamLatin: "Ushalli fardhal-'isyaa-i arba'a raka'aatin mustaqbilal qiblati adaa-an imaaman lillaahi ta'aalaa."
        }
      }
    ],
    bacaanGerakan: [
      {
        nama: "Niat & Takbiratul Ihram",
        deskripsi: "Mengangkat kedua tangan hingga sejajar telinga (laki-laki) atau dada (perempuan) seraya mengucapkan Takbiratul Ihram.",
        doa: [
          {
            arab: "اللهُ أَكْبَرُ",
            latin: "Allaahu Akbar.",
            arti: "Allah Maha Besar."
          }
        ]
      },
      {
        nama: "Doa Iftitah (Sunnah)",
        deskripsi: "Membaca doa iftitah setelah takbiratul ihram dan sebelum Al-Fatihah pada rakaat pertama.",
        doa: [
          {
            arab: "اللهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ للهِ كَثِيرًا وَسُبْحَانَ اللهِ بُكْرَةً وَأَصِيلاً. إِنِّي وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالأَرْضَ حَنِيفًا مُسْلِمًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ. إِنَّ صَلاَتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي للهِ رَبِّ الْعَالَمِينَ لاَ شَرِيكَ لَهُ وَبِذَلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِينَ",
            latin: "Allaahu akbaru kabiiraw-walhamdu lillaahi katsiiraw-wasubhaanallaahi bukrataw-wa-ashiilaa. Inni wajjahtu wajhiya lilladzii fatharas-samaawaati wal-ardha haniifam-muslimaw-wamaa ana minal-musyrikiin. Inna shalaatii wanusukii wamahyaaya wamamaatii lillaahi rabbil-'aalamiin. Laa syariikalahu wa bidzaalika umirtu wa ana minal-muslimiin.",
            arti: "Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah dengan sebanyak-banyaknya, dan Maha Suci Allah di waktu pagi dan petang. Sesungguhnya aku hadapkan wajahku kepada Dzat yang menciptakan langit dan bumi dengan keadaan lempeng dan berserah diri, dan aku bukanlah dari golongan orang-orang musyrik. Sesungguhnya sholatku, ibadahku, hidupku dan matiku hanya untuk Allah, Tuhan semesta alam. Tidak ada sekutu bagi-Nya, dan dengan yang demikian itulah aku diperintahkan, dan aku adalah termasuk golongan orang-orang muslim."
          }
        ]
      },
      {
        nama: "Membaca Al-Fatihah (Wajib) & Surah Pendek (Sunnah)",
        deskripsi: "Membaca surat Al-Fatihah dengan tartil. Pada rakaat ke-1 dan ke-2 setelah Al-Fatihah disunnahkan membaca ayat atau surat pendek dari Al-Qur'an."
      },
      {
        nama: "Ruku'",
        deskripsi: "Membungkukkan badan dan membaca tasbih ruku' sebanyak 3 kali.",
        doa: [
          {
            arab: "سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ",
            latin: "Subhaana rabbiyal-'azhiimi wa bihamdih. (3x)",
            arti: "Maha Suci Tuhanku Yang Maha Agung dan dengan memuji-Nya."
          }
        ]
      },
      {
        nama: "I'tidal",
        deskripsi: "Bangkit dari ruku' seraya mengangkat tangan dan membaca doa i'tidal.",
        doa: [
          {
            arab: "سَمِعَ اللهُ لِمَنْ حَمِدَهُ. رَبَّنَا لَكَ الْحَمْدُ مِلْءُ السَّمَاوَاتِ وَمِلْءُ الأَرْضِ وَمِلْءُ مَا شِئْتَ مِنْ شَيْءٍ بَعْدُ",
            latin: "Sami'allaahu liman hamidah. Rabbanaa lakal-hamdu mil'us-samaawaati wa mil'ul-ardhi wa mil'u maa syi'ta min syai'in ba'du.",
            arti: "Allah mendengar orang yang memuji-Nya. Ya Tuhan kami, bagi-Mu segala puji, sepenuh langit dan sepenuh bumi serta sepenuh apa saja yang Engkau kehendaki setelah itu."
          }
        ]
      },
      {
        nama: "Sujud",
        deskripsi: "Bersujud ke bumi dengan menempelkan dahi, hidung, kedua telapak tangan, kedua lutut, dan ujung jari kaki. Membaca tasbih sujud sebanyak 3 kali.",
        doa: [
          {
            arab: "سُبْحَانَ رَبِّيَ الأَعْلَى وَبِحَمْدِهِ",
            latin: "Subhaana rabbiyal-a'laa wa bihamdih. (3x)",
            arti: "Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya."
          }
        ]
      },
      {
        nama: "Duduk di antara Dua Sujud",
        deskripsi: "Duduk tegak (iftirasy) di antara dua sujud dan membaca doa.",
        doa: [
          {
            arab: "رَبِّ اغْفِرْ لِي وَارْحَمْنِي وَاجْبُرْنِي وَارْفَعْنِي وَارْزُقْنِي وَاهْدِنِي وَعَافِنِي وَاعْفُ عَنِّي",
            latin: "Rabbighfirlii warhamnii wajburnii warfa'nii warzuqnii wahdinii wa 'aafinii wa'fu 'annii.",
            arti: "Ya Tuhanku, ampunilah aku, rahmatilah aku, cukupkanlah kekuranganku, tinggikanlah derajatku, berilah aku rezeki, berilah aku petunjuk, sehatkanlah aku, dan maafkanlah aku."
          }
        ]
      },
      {
        nama: "Tasyahud Awal (Sunnah Ab'adh)",
        deskripsi: "Duduk iftirasy pada rakaat kedua (untuk sholat yang lebih dari 2 rakaat) setelah sujud kedua, lalu membaca tasyahud awal.",
        doa: [
          {
            arab: "التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلّٰهِ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُw وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللهِ. اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ",
            latin: "At-tahiyyaatul mubaarakatush-shalawaatuth-thayyibaatu lillaah. As-salaamu 'alaika ayyuhan-nabiyyu wa rahmatullaahi wa barakaatuh. As-salaamu 'alainaa wa 'alaa 'ibaadillaahish-shaalihiin. Asyhadu alla ilaaha illallaah wa asyhadu anna Muhammadan rasuulullaah. Allaahummah shalli 'alaa sayyidinaa Muhammad.",
            arti: "Segala penghormatan yang penuh berkah, rahmat, dan kebaikan adalah milik Allah. Semoga keselamatan, rahmat Allah, dan berkah-Nya tetap tercurah kepadamu, wahai Nabi. Semoga keselamatan tetap tercurah kepada kami dan kepada hamba-hamba Allah yang shalih. Aku bersaksi bahwa tiada Tuhan selain Allah, dan aku bersaksi bahwa Muhammad adalah utusan Allah. Ya Allah, limpahkanlah rahmat kepada junjungan kami Nabi Muhammad."
          }
        ]
      },
      {
        nama: "Tasyahud Akhir (Wajib)",
        deskripsi: "Duduk tawarruk (pantat di lantai, kaki kiri diselipkan di bawah kaki kanan) pada rakaat terakhir, membaca tasyahud akhir, shalawat ibrahimiyah, dan disunnahkan berdoa meminta perlindungan sebelum salam.",
        doa: [
          {
            arab: "التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلّٰهِ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللهِ. اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى سَيِّدِنَا إِبْرَاهِيمَ وَعَلَى آلِ سَيِّدِنَا إِبْرَاهِيمَ، وَبَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى سَيِّدِنَا إِبْرَاهِيمَ وَعَلَى آلِ سَيِّدِنَا إِبْرَاهِيمَ، فِي الْعَالَمِينَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
            latin: "At-tahiyyaatul mubaarakatush-shalawaatuth-thayyibaatu lillaah. As-salaamu 'alaika ayyuhan-nabiyyu wa rahmatullaahi wa barakaatuh. As-salaamu 'alainaa wa 'alaa 'ibaadillaahish-shaalihiin. Asyhadu alla ilaaha illallaah wa asyhadu anna Muhammadan rasuulullaah. Allaahummah shalli 'alaa sayyidinaa Muhammad wa 'alaa aali sayyidinaa Muhammad, kamaa shallaita 'alaa sayyidinaa Ibraahiima wa 'alaa aali sayyidinaa Ibraahiim, wa baarik 'alaa sayyidinaa Muhammad wa 'alaa aali sayyidinaa Muhammad, kamaa baarakta 'alaa sayyidinaa Ibraahiima wa 'alaa aali sayyidinaa Ibraahiim, fil-'aalamiina innaka hamiidum-majiid.",
            arti: "Segala penghormatan yang penuh berkah, rahmat, dan kebaikan adalah milik Allah. Semoga keselamatan, rahmat Allah, dan berkah-Nya tetap tercurah kepadamu, wahai Nabi. Semoga keselamatan tetap tercurah kepada kami dan kepada hamba-hamba Allah yang shalih. Aku bersaksi bahwa tiada Tuhan selain Allah, dan aku bersaksi bahwa Muhammad adalah utusan Allah. Ya Allah, limpahkanlah rahmat kepada junjungan kami Nabi Muhammad dan kepada keluarga Nabi Muhammad, sebagaimana Engkau melimpahkan rahmat kepada Nabi Ibrahim dan keluarga Nabi Ibrahim. Dan berkahilah Nabi Muhammad dan keluarga Nabi Muhammad, sebagaimana Engkau memberkahi Nabi Ibrahim dan keluarga Nabi Ibrahim. Di seluruh alam semesta, sesungguhnya Engkau Maha Terpuji lagi Maha Agung."
          }
        ]
      },
      {
        nama: "Salam",
        deskripsi: "Menoleh ke kanan hingga pipi kanan tampak dari belakang (Salam 1, rukun wajib), kemudian menoleh ke kiri (Salam 2, sunnah).",
        doa: [
          {
            arab: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ",
            latin: "As-salaamu 'alaikum wa rahmatullaah.",
            arti: "Semoga keselamatan dan rahmat Allah dilimpahkan kepadamu."
          }
        ]
      }
    ]
  },
  sholatSunnah: [
    {
      nama: "Sholat Tahajjud",
      deskripsi: "Sholat sunnah mu'akkad yang dikerjakan pada malam hari setelah bangun tidur (terutama sepertiga malam terakhir). Jumlah rakaat minimal 2 rakaat dan maksimal tidak terbatas.",
      niat: {
        arab: "أُصَلِّى سُنَّةَ التَّهَجُّدِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ لِلّٰهِ تَعَالَى",
        latin: "Ushalli sunnatat-tahajjudi rak'ataini mustaqbilal qiblati lillaahi ta'aalaa.",
        arti: "Aku niat sholat sunnah Tahajjud dua rakaat menghadap kiblat karena Allah Ta'ala."
      },
      tataCara: "Dikerjakan 2 rakaat demi 2 rakaat. Gerakan dan rukunnya sama dengan sholat biasa. Disunnahkan memperlama sujud dan memperbanyak doa saat sujud. Sangat dianjurkan setelah bangun tidur malam (tidur walau sebentar).",
      doa: {
        arab: "اَللّٰهُمَّ لَكَ الْحَمْدُ أَنْتَ قَيِّمُ السَّمَاوَاتِ وَالأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ أَنْتَ مَلِكُ السَّمَاوَاتِ وَالأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ أَنْتَ نُورُ السَّمَاوَاتِ وَالأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ أَنْتَ الْحَقُّ وَوَعْدُكَ الْحَقُّ وَلِقَاؤُكَ حَقٌّ وَقَوْلُكَ حَقٌّ وَالْجَنَّةُ حَقٌّ وَالنَّارُ حَقٌّ وَالنَّبِيُّونَ حَقٌّ وَمُحَمَّدٌ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ حَقٌّ وَالسَّاعَةُ حَقٌّ. اَللّٰهُمَّ لَكَ أَسْلَمْتُ وَبِكَ آمَنْتُ وَعَلَيْكَ تَوَكَّلْتُ وَإِلَيْكَ أَنَبْتُ وَبِكَ خَاصَمْتُ وَإِلَيْكَ حَاكَمْتُ، فَاغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ، أَنْتَ الْمُقَدِّمُ وَأَنْتَ الْمُؤَخِّرُ لاَ إِلٰهَ إِلاَّ أَنْتَ",
        latin: "Allaahumma lakal-hamdu anta qayyimus-samaawaati wal-ardhi wa man fiihinna, wa lakal-hamdu anta malikus-samaawaati wal-ardhi wa man fiihinna, wa lakal-hamdu anta nuurus-samaawaati wal-ardhi wa man fiihinna, wa lakal-hamdu antal-haqqu, wa wa'dukal-haqqu, wa liqaa'uka haqqun, wa qauluka haqqun, wal-jannatu haqqun, wan-naaru haqqun, wan-nabiyyuuna haqqun, wa Muhammadun shallallaahu 'alaihi wa sallama haqqun, was-saa'atu haqqun. Allaahumma laka aslamtu, wa bika aamantu, wa 'alaika tawakkaltu, wa ilaika anabtu, wa bika khaasamtu, wa ilaika haakamtu, faghfirlii maa qaddamtu wa maa akhkhartu, wa maa asrartu wa maa a'lantu, anta-muqaddimu wa antal-mu'akhkhiru laa ilaaha illa anta.",
        arti: "Ya Allah, bagi-Mu lah segala puji. Engkaulah penegak langit dan bumi serta alam semesta beserta isinya. Bagi-Mu lah segala puji. Engkau Raja penguasa langit dan bumi serta isinya. Bagi-Mu lah segala puji. Engkaulah cahaya langit dan bumi serta isinya. Bagi-Mu lah segala puji. Engkau Yang Maha Benar, janji-Mu benar, pertemuan dengan-Mu adalah benar, firman-Mu benar, surga adalah benar, neraka adalah benar, para nabi adalah benar, dan Nabi Muhammad SAW adalah benar, dan hari kiamat adalah benar. Ya Allah, hanya kepada-Mu lah aku berserah diri, kepada-Mu lah aku beriman, kepada-Mu lah aku bertawakal, hanya kepada-Mu lah aku kembali, dengan pertolongan-Mu lah aku berdebat, dan kepada-Mu lah aku memohon keputusan hukum. Maka ampunilah dosa-dosaku yang telah lalu dan yang akan datang, yang aku sembunyikan maupun yang aku nyatakan. Engkaulah yang terdahulu dan Engkaulah yang terakhir. Tiada Tuhan selain Engkau."
      }
    },
    {
      nama: "Sholat Dhuha",
      deskripsi: "Sholat sunnah yang dikerjakan saat matahari mulai naik (kurang lebih 7 hasta setelah terbit atau sekitar jam 07.00 pagi) hingga sebelum masuk waktu Dzuhur. Jumlah rakaat 2 rakaat hingga maksimal 8 atau 12 rakaat.",
      niat: {
        arab: "أُصَلِّى سُنَّةَ الضُّحَى رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ لِلّٰهِ تَعَالَى",
        latin: "Ushalli sunnatad-dhuhaa rak'ataini mustaqbilal qiblati lillaahi ta'aalaa.",
        arti: "Aku niat sholat sunnah Dhuha dua rakaat menghadap kiblat karena Allah Ta'ala."
      },
      tataCara: "Dikerjakan minimal 2 rakaat dengan satu salam. Pada rakaat pertama sunnah membaca Asy-Syams atau Al-Kafirun, dan rakaat kedua membaca Ad-Duha atau Al-Ikhlas. Setelah selesai, membaca doa Dhuha.",
      doa: {
        arab: "اَللّٰهُمَّ إِنَّ الضُّحَاءَ ضُحَاؤُكَ، وَالْبَهَاءَ بَهَاؤُكَ، وَالْجَمَالَ جَمَالُوكَ، وَالْقُوَّةَ قُوَّتُكَ، وَالْقُدْرَةَ قُدْرَتُكَ، وَالْعِصْمَةَ عِصْمَتُكَ. اَللّٰهُمَّ إِنْ كَانَ رِزْقِي فِي السَّمَاءِ فَأَنْزِلْهُ، وَإِنْ كَانَ فِي الأَرْضِ فَأَخْرِجْهُ، وَإِنْ كَانَ مُعَسَّرًا فَيَسِّرْهُ، وَإِنْ كَانَ حَرَامًا فَطَهِّرْهُ، وَإِنْ كَانَ بَعِيدًا فَقَرِّبْهُ، بِحَقِّ ضُحَائِكَ وَبَهَائِكَ وَجَمَالِكَ وَقُوَّتِكَ وَقُدْرَتِكَ، آتِنِي مَا أَتَيْتَ عِبَادَكَ الصَّالِحِينَ",
        latin: "Allaahumma innad-dhuhaa'a dhuhaa'uka, wal-bahaa'a bahaa'uka, wal-jamaala jamaaluka, wal-quwwata quwwatuka, wal-qudrata qudratuka, wal-'ishmata 'ishmatuka. Allaahumma in kaana rizqii fis-samaa'i fa anzilhu, wa in kaana fil-ardhi fa akhrijhu, wa in kaana mu'assaran fa yassirhu, wa in kaana haraaman fa thahhirhu, wa in kaana ba'iidan fa qarribhu, bi haqqi dhuhaa'ika wa bahaa'ika wa jamaalika wa quwwatika wa qudratika, aatinii maa aataita 'ibaadakas-shaalihiin.",
        arti: "Ya Allah, sesungguhnya waktu dhuha itu adalah waktu dhuha-Mu, keindahan itu adalah keindahan-Mu, keelokan itu adalah keelokan-Mu, kekuatan itu adalah kekuatan-Mu, kekuasaan itu adalah kekuasaan-Mu, dan perlindungan itu adalah perlindungan-Mu. Ya Allah, jika rezekiku masih di atas langit maka turunkanlah, jika ada di dalam bumi maka keluarkanlah, jika sukar maka mudahkanlah, jika haram maka sucikanlah, jika jauh maka dekatkanlah, dengan kebenaran waktu dhuha-Mu, keindahan-Mu, keelokan-Mu, kekuatan-Mu, dan kekuasaan-Mu, limpahkanlah kepadaku segala apa yang telah Engkau limpahkan kepada hamba-hamba-Mu yang shalih."
      }
    },
    {
      nama: "Sholat Witir",
      deskripsi: "Sholat sunnah penutup dengan jumlah rakaat ganjil (minimal 1 rakaat, umumnya 3 rakaat dengan 2 kali salam atau 1 kali salam). Waktunya setelah sholat Isya' hingga fajar shadiq.",
      niat: {
        arab: "أُصَلِّى سُنَّةَ الْوِتْرِ ثَلَاثَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ لِلّٰهِ تَعَالَى",
        latin: "Ushalli sunnatal-witri tsalaatsa raka'aatin mustaqbilal qiblati lillaahi ta'aalaa.",
        arti: "Aku niat sholat sunnah Witir tiga rakaat menghadap kiblat karena Allah Ta'ala. (Catatan: jika 3 rakaat dengan 2 kali salam, niatnya adalah 2 rakaat pertama 'minal witri' lalu rakaat terakhir 'rak'atal witri')."
      },
      tataCara: "Jika mengerjakan 3 rakaat, disunnahkan mengerjakan 2 rakaat terlebih dahulu lalu salam (niat: Ushalli sunnatam-minal-witri rak'ataini...), kemudian berdiri lagi untuk sholat 1 rakaat lalu salam (niat: Ushalli sunnatal-witri rak'atatal...). Disunnahkan membaca surah Al-A'la di rakaat pertama, Al-Kafirun di rakaat kedua, dan Al-Ikhlas, Al-Falaq, An-Nas di rakaat ketiga.",
      doa: {
        arab: "اللَّهُمَّ إِنَّا نَسْأَلُكَ إِيمَانًا دَائِمًا ، وَنَسْأَلُكَ قَلْبًا خَاشِعًا ، وَنَسْأَلُكَ عِلْمًا نَافِعًا ، وَنَسْأَلُكَ يَقِينًا صَادِقًا ، وَنَسْأَلُكَ عَمَلاً صَالِحًا ، وَنَسْأَلُكَ دِينًا قَيِّمًا ، وَنَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ ، وَنَسْأَلُكَ تَمَامَ الْعَافِيَةِ ، وَنَسْأَلُكَ الشُّكْرَ عَلَى الْعَافِيَةِ ، وَنَسْأَلُكَ الْغِنَى عَنِ النَّاسِ . اللَّهُمَّ رَبَّنَا تَقَبَّلْ مِنَّا صَلاَتَنَا وَصِيَامَنَا وَقِيَامَنَا وَتَخُشُّعَنَا وَتَضَرُّعَنَا وَتَعَبُّدَنَا وَتَمِّمْ تَقْصِيرَنَا يَا اللَّهُ يَا أَرْحَمَ الرَّاحِمِينَ",
        latin: "Allaahumma innaa nas'aluka iimaanan daa'iman, wa nas'aluka qalban khaashi'an, wa nas'aluka 'ilman naafi'an, wa nas'aluka yaqiinan shaadiqan, wa nas'aluka 'amalan shaalihan, wa nas'aluka diinan qayyiman, wa nas'aluka al-'afwa wal-'aafiyah, wa nas'aluka tamaamal-'aafiyah, wa nas'aluka-syukra 'alal-'aafiyah, wa nas'aluka al-ghinaa 'anin-naas. Allaahumma rabbanaa taqabbal minnaa shalaatanaa wa shiyaamanaa wa qiyaamanaa wa takhasysyu'anaa wa tadharru'anaa wa ta'abbudanaa wa tammim taqshiiranaa yaa Allaahu yaa arhamar-raahimiin.",
        arti: "Ya Allah, kami memohon kepada-Mu iman yang kekal, hati yang khusyuk, ilmu yang bermanfaat, keyakinan yang benar, amal yang shalih, agama yang lurus, ampunan dan kesehatan, kesehatan yang sempurna, rasa syukur atas kesehatan, dan kecukupan dari bantuan manusia. Ya Allah, ya Tuhan kami, terimalah sholat kami, puasa kami, sholat malam kami, kekhusyukan kami, kerendahan hati kami, dan ibadah kami, serta sempurnakanlah segala kekurangan kami, ya Allah, wahai Dzat Yang Maha Penyayang."
      }
    },
    {
      nama: "Sholat Rawatib",
      deskripsi: "Sholat sunnah yang mengiringi sholat fardhu, baik sebelum (Qobliyah) maupun sesudah (Ba'diyah). Terbagi menjadi Sunnah Mu'akkad (sangat dianjurkan) dan Ghoiru Mu'akkad.",
      tataCara: "Sholat Rawatib Mu'akkad berjumlah 10 atau 12 rakaat: 2 rakaat sebelum Subuh, 2 atau 4 rakaat sebelum Dzuhur, 2 rakaat setelah Dzuhur, 2 rakaat setelah Maghrib, dan 2 rakaat setelah Isya'. Dikerjakan 2 rakaat dengan 1 salam secara munfarid (sendirian).",
      niat: {
        arab: "أُصَلِّى سُنَّةَ الظُّهْرِ رَكْعَتَيْنِ قَبْلِيَّةً لِلّٰهِ تَعَالَى / أُصَلِّى سُنَّةَ الْمَغْرِبِ رَكْعَتَيْنِ بَعْدِيَّةً لِلّٰهِ تَعَالَى",
        latin: "Ushalli sunnatadh-zhuhri rak'ataini qabliyyatan lillaahi ta'aalaa (Qobliyah Dzuhur) / Ushalli sunnatal-maghribi rak'ataini ba'diyyatan lillaahi ta'aalaa (Ba'diyah Maghrib)",
        arti: "Aku niat sholat sunnah Dzuhur dua rakaat terdahulu (Qobliyah) karena Allah Ta'ala / Aku niat sholat sunnah Maghrib dua rakaat terkemudian (Ba'diyah) karena Allah Ta'ala."
      }
    },
    {
      nama: "Sholat Istikhara",
      deskripsi: "Sholat sunnah 2 rakaat yang dikerjakan saat seseorang menghadapi keraguan atau pilihan hidup untuk memohon petunjuk pilihan terbaik dari Allah.",
      niat: {
        arab: "أُصَلِّى سُنَّةَ الاِسْتِخَارَةِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ Lِلّٰهِ تَعَالَى",
        latin: "Ushalli sunnatal-istikharaati rak'ataini mustaqbilal qiblati lillaahi ta'aalaa.",
        arti: "Aku niat sholat sunnah Istikhara dua rakaat menghadap kiblat karena Allah Ta'ala."
      },
      tataCara: "Dikerjakan sebanyak 2 rakaat secara munfarid. Setelah salam membaca doa Istikhara sambil menyebutkan pilihan/keraguan yang sedang dihadapi.",
      doa: {
        arab: "اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ وَتَعْلَمُ وَلَا أَعْلَمُ وَأَنْتَ عَلَّامُ الْغُيُوبِ. اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الأَمْرَ (ويسمّي حاجته) خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ. وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الأَمْرَ شَرٌّ لِي فِي Dِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي بِهِ",
        latin: "Allaahumma innii astakhiiruka bi 'ilmika, wa astaqdiruka bi qudratika, wa as'aluka min fadhlikal-'azhiimi, fa innaka taqdiru wa laa aqdiru, wa ta'lamu wa laa a'lamu, wa anta 'allaamul-ghuyuub. Allaahumma in kunta ta'lamu anna hadzal-amra (sebutkan urusan di sini) khairul-lii fii diinii wa ma'aasyii wa 'aaqibati amrii faqdurhu lii wa yassirhu lii tsumma baarik lii fiih. Wa in kunta ta'lamu anna hadzal-amra syarrul-lii fii diinii wa ma'aasyii wa 'aaqibati amrii fasrifhu 'annii wasrifnii 'anhu faqdur liyal-khaira haitsu kaana tsumma ardhinii bih.",
        arti: "Ya Allah, sesungguhnya aku memohon petunjuk pilihan-Mu dengan ilmu-Mu, memohon kekuatan dengan kekuasaan-Mu, dan aku memohon karunia-Mu yang agung, karena sesungguhnya Engkau Kuasa dan aku tidak kuasa, Engkau Mengetahui dan aku tidak mengetahui, dan Engkaulah Dzat yang Maha Mengetahui hal-hal yang ghaib. Ya Allah, apabila Engkau mengetahui bahwa urusan ini (sebutkan urusan) adalah baik bagiku dalam agamaku, kehidupanku, dan akibat urusanku, maka takdirkanlah ia untukku, mudahkanlah ia bagiku, kemudian berkahilah aku di dalamnya. Dan apabila Engkau mengetahui bahwa urusan ini buruk bagiku dalam agamaku, kehidupanku, dan akibat urusanku, maka jauhkanlah ia dariku dan jauhkanlah aku darinya, dan takdirkanlah kebaikan untukku di mana saja ia berada, kemudian jadikanlah aku ridha dengannya."
      }
    },
    {
      nama: "Sholat Hajat",
      deskripsi: "Sholat sunnah yang didirikan ketika seseorang memiliki hajat (kebutuhan/keinginan) tertentu, baik urusan dunia maupun akhirat, agar dikabulkan oleh Allah SWT.",
      niat: {
        arab: "أُصَلِّى سُنَّةَ الْحَاجَةِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ لِلّٰهِ تَعَالَى",
        latin: "Ushalli sunnatal-haajati rak'ataini mustaqbilal qiblati lillaahi ta'aalaa.",
        arti: "Aku niat sholat sunnah Hajat dua rakaat menghadap kiblat karena Allah Ta'ala."
      },
      tataCara: "Dikerjakan 2 rakaat (bisa sampai 12 rakaat). Di rakaat pertama membaca Al-Fatihah dan Ayat Kursi (atau Al-Kafirun). Rakaat kedua membaca Al-Fatihah dan Al-Ikhlas. Setelah sholat, membaca shalawat, istighfar, membaca doa Hajat, lalu bersujud lagi dengan membaca doa pujian dalam hati/lisan.",
      doa: {
        arab: "لاَ إِلٰهَ إِلاَّ اللهُ الْحَلِيمُ الْكَرِيمُ سُبْحَانَ اللهِ رَبِّ الْعَرْشِ الْعَظِيمِ الْحَمْدُ للهِ رَبِّ الْعَالَمِينَ أَسْأَلُكَ مُوجِبَاتِ رَحْمَتِكَ وَعَزَائِمَ مَغْفِرَتِكَ وَالْغَنِيمَةَ مِنْ كُلِّ بِرٍّ وَالسَّلاَمَةَ مِنْ كُلِّ إِثْمٍ لاَ تَدَعْ لِي ذَنْبًا إِلاَّ غَفَرْتَهُ وَلاَ هَمًّا إِلاَّ فَرَّجْتَهُ وَلاَ حَاجَةً هِيَ لَكَ رِضًا إِلاَّ قَضَيْتَهَا يَا أَرْحَمَ الرَّاحِمِينَ",
        latin: "Laa ilaaha illallaahual-haliimul-kariim. Subhaanallaahi rabbil-'arsyil-'azhiim. Al-hamdu lillaahi rabbil-'aalamiin. As'aluka muujibaati rahmatik, wa 'azaa'ima maghfiratik, wal-ghaniimata min kulli birr, was-salaamata min kulli itsm. Laa tada' lii dzanban illa ghafartah, wa laa hamman illa farrajtah, wa laa haajatan hiya laka ridhan illa qadhaitahaa yaa arhamar-raahimiin.",
        arti: "Tiada Tuhan selain Allah yang Maha Lembut lagi Maha Mulia. Maha Suci Allah, Tuhan pemilik 'Arsy yang agung. Segala puji bagi Allah, Tuhan semesta alam. Aku memohon kepada-Mu sebab-sebab turunnya rahmat-Mu, tekad ampunan-Mu, keuntungan dari setiap kebaikan, dan keselamatan dari setiap dosa. Janganlah Engkau biarkan dosa ada padaku melainkan Engkau ampuni, janganlah ada kesusahan melainkan Engkau lapangkan, dan janganlah ada suatu kebutuhan yang Engkau ridhai melainkan Engkau penuhi, wahai Dzat yang Maha Penyayang."
      }
    },
    {
      nama: "Sholat Taubat",
      deskripsi: "Sholat sunnah yang dikerjakan sebagai sarana memohon ampunan dari Allah atas dosa-dosa dan kesalahan yang telah dilakukan.",
      niat: {
        arab: "أُصَلِّى سُنَّةَ التَّوْبَةِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ لِلّٰهِ تَعَالَى",
        latin: "Ushalli sunnatat-taubati rak'ataini mustaqbilal qiblati lillaahi ta'aalaa.",
        arti: "Aku niat sholat sunnah Taubat dua rakaat menghadap kiblat karena Allah Ta'ala."
      },
      tataCara: "Dikerjakan 2 rakaat secara sendiri (munfarid). Setelah sholat, dianjurkan membaca istighfar sebanyak-banyaknya (minimal 100 kali) seraya menyesali perbuatan dosa, bertekad tidak mengulanginya, dan berdoa memohon ampunan.",
      doa: {
        arab: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلٰهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
        latin: "Allaahumma anta rabbii laa ilaaha illa anta khalaqtanii wa ana 'abduka wa ana 'alaa 'ahdika wa wa'dika mastatha'tu. A'uudzu bika min syarri maa shana'tu, abuuhu laka bi ni'matika 'alayya wa abuuhu laka bi dzanbii faghfirlii fa innahu laa yaghfirudh-dzunuuba illa anta. (Sayyidul Istighfar)",
        arti: "Ya Allah, Engkau adalah Tuhanku, tiada Tuhan selain Engkau yang telah menciptakan aku. Aku adalah hamba-Mu dan aku terikat pada janji setia-Mu semampuku. Aku berlindung kepada-Mu dari keburukan apa yang aku lakukan. Aku mengakui nikmat-Mu kepadaku dan aku mengakui dosaku kepada-Mu, maka ampunilah aku, karena sesungguhnya tidak ada yang dapat mengampuni dosa-dosa selain Engkau."
      }
    },
    {
      nama: "Sholat Gerhana (Kusuf/Khusuf)",
      deskripsi: "Sholat sunnah mu'akkad berjamaah saat terjadi gerhana matahari (Kusuf) atau gerhana bulan (Khusuf).",
      niat: {
        arab: "أُصَلِّى سُنَّةَ لِكُسُوْفِ الشَّمْسِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ مَأْمُوْمًا/إِمَامًا لِلّٰهِ تَعَالَى (Matahari) / أُصَلِّى سُنَّةَ لِخُسُوْفِ الْقَمَرِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ مَأْمُوْمًا/إِمَامًا لِلّٰهِ تَعَالَى (Bulan)",
        latin: "Ushalli sunnatal-likusuufisy-syamsi rak'ataini mustaqbilal qiblati (ma'muuman/imaaman) lillaahi ta'aalaa. (Gerhana Matahari) / Ushalli sunnatal-likhusuufil-qamari rak'ataini mustaqbilal qiblati (ma'muuman/imaaman) lillaahi ta'aalaa. (Gerhana Bulan)",
        arti: "Aku niat sholat sunnah Gerhana Matahari/Bulan dua rakaat menghadap kiblat (sebagai makmum/imam) karena Allah Ta'ala."
      },
      tataCara: "Sholat gerhana memiliki tata cara khusus: Terdiri dari 2 rakaat. Setiap rakaat memiliki 2 kali berdiri (2 bacaan Al-Fatihah dan surah) dan 2 kali ruku'. Rincian rakaat 1: Berdiri pertama membaca Al-Fatihah + Surah panjang, ruku' pertama (panjang), bangkit berdiri kedua membaca Al-Fatihah + Surah (lebih pendek), ruku' kedua (lebih pendek), i'tidal, lalu sujud dua kali seperti biasa. Rakaat kedua diulangi dengan cara yang sama. Setelah sholat, imam menyampaikan khutbah gerhana."
    }
  ],
  jamakQoshor: {
    penjelasan: "Sholat Jamak adalah menggabungkan dua sholat fardhu dalam satu waktu (Dzuhur dengan Ashar, Maghrib dengan Isya'). Sholat Qoshor adalah meringkas sholat fardhu yang 4 rakaat menjadi 2 rakaat (Dzuhur, Ashar, dan Isya'). Keduanya merupakan rukhsah (keringanan) bagi musafir yang memenuhi syarat.",
    syaratSafar: [
      "Perjalanan bukan bertujuan untuk maksiat.",
      "Jarak perjalanan minimal 16 farsakh atau sekitar 80,64 km (sebagian ulama membulatkan 82 km atau lebih).",
      "Keluar dari batas desa/daerah asal sebelum waktu sholat pertama berakhir.",
      "Tidak bermakmum kepada imam yang mukim (bukan musafir/sholat sempurna)."
    ],
    jamak: {
      tipe: [
        {
          nama: "Jamak Taqdim",
          penjelasan: "Menggabungkan sholat kedua ke waktu sholat pertama (Ashar dikerjakan di waktu Dzuhur, atau Isya' dikerjakan di waktu Maghrib).",
          syarat: [
            "Tertib (mengerjakan sholat pertama terlebih dahulu, baru sholat kedua).",
            "Niat jamak taqdim pada sholat yang pertama (di dalam sholat pertama, sebelum salam).",
            "Muwalat (berturut-turut antara kedua sholat tanpa jeda lama).",
            "Masih dalam keadaan musafir sampai dimulainya sholat yang kedua."
          ]
        },
        {
          nama: "Jamak Ta'khir",
          penjelasan: "Menggabungkan sholat pertama ke waktu sholat kedua (Dzuhur dikerjakan di waktu Ashar, atau Maghrib dikerjakan di waktu Isya').",
          syarat: [
            "Niat jamak ta'khir pada waktu sholat pertama sebelum waktu sholat pertama tersebut habis.",
            "Masih dalam keadaan safar sampai selesainya sholat kedua."
          ]
        }
      ],
      niat: [
        {
          nama: "Jamak Taqdim Dzuhur dengan Ashar (di waktu Dzuhur)",
          arab: "أُصَلِّى فَرْضَ الظُّهْرِ أَرْبَعَ رَكَعَاتٍ مَجْمُوْعًا إِلَيْهِ الْعَصْرُ جَمْعَ تَقْدِيْمٍ لِلّٰهِ تَعَالَى",
          latin: "Ushalli fardhaz-zhuhri arba'a raka'aatin majmuu'an ilaihil-'ashru jam'a taqdiimin lillaahi ta'aalaa.",
          arti: "Aku niat sholat fardhu Dzuhur empat rakaat digabungkan padanya sholat Ashar dengan jamak taqdim karena Allah Ta'ala."
        },
        {
          nama: "Jamak Ta'khir Ashar dengan Dzuhur (di waktu Ashar)",
          arab: "أُصَلِّى فَرْضَ الْعَصْرِ أَرْبَعَ رَكَعَاتٍ مَجْمُوْعًا إِلَيْهِ الظُّهْرُ جَمْعَ تَأْخِيْرٍ لِلّٰهِ تَعَالَى",
          latin: "Ushalli fardhal-'ashri arba'a raka'aatin majmuu'an ilaihidz-zhuhru jam'a ta'khiirin lillaahi ta'aalaa.",
          arti: "Aku niat sholat fardhu Ashar empat rakaat digabungkan padanya sholat Dzuhur dengan jamak ta'khir karena Allah Ta'ala."
        },
        {
          nama: "Jamak Taqdim Maghrib dengan Isya' (di waktu Maghrib)",
          arab: "أُصَلِّى فَرْضَ الْمَغْرِبِ ثَلَاثَ رَكَعَاتٍ مَجْمُوْعًا إِلَيْهِ الْعِشَاءُ جَمْعَ تَقْدِيْمٍ لِلّٰهِ تَعَالَى",
          latin: "Ushalli fardhal-maghribi tsalaatsa raka'aatin majmuu'an ilaihil-'isyaa'u jam'a taqdiimin lillaahi ta'aalaa.",
          arti: "Aku niat sholat fardhu Maghrib tiga rakaat digabungkan padanya sholat Isya' dengan jamak taqdim karena Allah Ta'ala."
        }
      ]
    },
    qoshor: {
      niat: [
        {
          nama: "Sholat Qoshor Dzuhur (2 Rakaat)",
          arab: "أُصَلِّى فَرْضَ الظُّهْرِ رَكْعَتَيْنِ قَصْرًا لِلّٰهِ تَعَالَى",
          latin: "Ushalli fardhaz-zhuhri rak'ataini qashran lillaahi ta'aalaa.",
          arti: "Aku niat sholat fardhu Dzuhur dua rakaat dengan qoshor karena Allah Ta'ala."
        },
        {
          nama: "Sholat Qoshor Ashar (2 Rakaat)",
          arab: "أُصَلِّى فَرْضَ الْعَصْرِ رَكْعَتَيْنِ قَصْرًا لِلّٰهِ تَعَالَى",
          latin: "Ushalli fardhal-'ashri rak'ataini qashran lillaahi ta'aalaa.",
          arti: "Aku niat sholat fardhu Ashar dua rakaat dengan qoshor karena Allah Ta'ala."
        },
        {
          nama: "Sholat Qoshor Isya' (2 Rakaat)",
          arab: "أُصَلِّى فَرْضَ الْعِشَاءِ رَكْعَتَيْنِ قَصْرًا لِلّٰهِ تَعَالَى",
          latin: "Ushalli fardhal-'isyaa'i rak'ataini qashran lillaahi ta'aalaa.",
          arti: "Aku niat sholat fardhu Isya' dua rakaat dengan qoshor karena Allah Ta'ala."
        }
      ]
    },
    jamakQoshorCombine: {
      penjelasan: "Mengerjakan sholat dengan cara menggabungkan (jamak) sekaligus meringkas (qoshor) rakaatnya.",
      niat: [
        {
          nama: "Jamak Taqdim Qoshor Dzuhur dengan Ashar (Dzuhur dikerjakan 2 rakaat)",
          arab: "أُصَلِّى فَرْضَ الظُّهْرِ رaka'ataini qashran majmuu'an ilaihil-'ashru jam'a taqdiimin lillaahi ta'aalaa.",
          arabFormatted: "أُصَلِّى فَرْضَ الظُّهْرِ رَكْعَتَيْنِ قَصْرًا مَجْمُوْعًا إِلَيْهِ الْعَصْرُ جَمْعَ تَقْدِيْمٍ لِلّٰهِ تَعَالَى",
          latin: "Ushalli fardhaz-zhuhri rak'ataini qashran majmuu'an ilaihil-'ashru jam'a taqdiimin lillaahi ta'aalaa.",
          arti: "Aku niat sholat fardhu Dzuhur dua rakaat dengan qoshor digabungkan padanya sholat Ashar dengan jamak taqdim karena Allah Ta'ala."
        },
        {
          nama: "Jamak Ta'khir Qoshor Ashar dengan Dzuhur (Ashar dikerjakan 2 rakaat)",
          arabFormatted: "أُصَلِّى فَرْضَ الْعَصْرِ رَكْعَتَيْنِ قَصْرًا مَجْمُوْعًا إِلَيْهِ الظُّهْرُ جَمْعَ تَأْخِيْرٍ لِلّٰهِ تَعَالَى",
          latin: "Ushalli fardhal-'ashri rak'ataini qashran majmuu'an ilaihidz-zhuhru jam'a ta'khiirin lillaahi ta'aalaa.",
          arti: "Aku niat sholat fardhu Ashar dua rakaat dengan qoshor digabungkan padanya sholat Dzuhur dengan jamak ta'khir karena Allah Ta'ala."
        },
        {
          nama: "Jamak Taqdim Qoshor Isya' dengan Maghrib (Isya' dikerjakan 2 rakaat, Maghrib tetap 3 rakaat)",
          arabFormatted: "أُصَلِّى فَرْضَ الْعِشَاءِ رَكْعَتَيْنِ قَصْرًا مَجْمُوْعًا إِلَى الْمَغْرِبِ جَمْعَ تَقْدِيْمٍ لِلّٰهِ تَعَالَى",
          latin: "Ushalli fardhal-'isyaa-i rak'ataini qashran majmuu'an ilal-maghribi jam'a taqdiimin lillaahi ta'aalaa.",
          arti: "Aku niat sholat fardhu Isya' dua rakaat dengan qoshor digabungkan dengan Maghrib dengan jamak taqdim karena Allah Ta'ala."
        }
      ]
    }
  },
  dzikirDoa: {
    dzikir: [
      {
        nama: "Istighfar (3x)",
        arab: "أَسْتَغْفِرُ اللهَ الْعَظِيمَ الَّذِي لَا إِلٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ",
        latin: "Astaghfirullaahal-'azhiima alladzii laa ilaaha illa huwal-hayyul-qayyuumu wa atuubu ilaih. (3x)",
        arti: "Aku memohon ampunan kepada Allah Yang Maha Agung, tiada Tuhan selain Dia Yang Maha Hidup lagi Maha Berdiri Sendiri, dan aku bertaubat kepada-Nya."
      },
      {
        nama: "Pujian Tauhid",
        arab: "لَا إِلٰهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِي وَيُمِيتُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
        latin: "Laa ilaaha illallaahu wahdahu laa syariika lah, lahul-mulku wa lahul-hamdu yuhyii wa yumiitu wa huwa 'alaa kulli syai'in qadiir. (3x, setelah Maghrib & Subuh 10x)",
        arti: "Tiada Tuhan selain Allah yang Maha Esa, tiada sekutu bagi-Nya. Bagi-Nya segala kerajaan dan bagi-Nya segala puji. Dia yang menghidupkan dan yang mematikan, dan Dia Maha Kuasa atas segala sesuatu."
      },
      {
        nama: "Memohon Perlindungan dari Api Neraka",
        arab: "اَللّٰهُمَّ أَجِرْنِي مِنَ النَّارِ",
        latin: "Allaahumma ajirnii minan-naar. (3x, setelah Maghrib & Subuh 7x)",
        arti: "Ya Allah, lindungilah aku dari siksa api neraka."
      },
      {
        nama: "Doa Keselamatan",
        arab: "اَللّٰهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ وَإِلَيْكَ يَعُودُ السَّلَامُ فَحَيِّنَا رَبَّنَا بِالسَّلَامِ وَأَدْخِلْنَا الْجَنَّةَ دَارَ السَّلَامِ تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
        latin: "Allaahumma antas-salaamu wa minkas-salaamu wa ilaika ya'uudus-salaamu fa hayyinaa rabbanaa bis-salaami wa adkhilnal-jannata daaras-salaam. Tabaarakta rabbanaa wa ta'aalaita yaa dzal-jalaali wal-ikraam.",
        arti: "Ya Allah, Engkau adalah Dzat yang memberi keselamatan, dari-Mu lah keselamatan, dan kepada-Mu lah kembalinya keselamatan. Maka hidupkanlah kami, wahai Tuhan kami, dengan keselamatan, dan masukkanlah kami ke dalam surga negeri keselamatan. Maha Berkah Engkau Wahai Tuhan kami dan Maha Tinggi, wahai Pemilik Keagungan dan Kemuliaan."
      },
      {
        nama: "Membaca Ayat Kursi",
        arab: "اَللهُ لَا إِلٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّmاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ",
        arabFormatted: "اَللهُ لَا إِلٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ",
        latin: "Allaahu laa ilaaha illa huwal-hayyul-qayyuum. Laa ta'khudzuhu sinatuw-wa laa naum. Lahu maa fis-samaawaati wa maa fil-ardh. Man dzal-ladzii yasyfa'u 'indahu illa bi idznih. Ya'lamu maa baina aidiihim wa maa khalfahum. Wa laa yuhiithuuna bi syai'im-min 'ilmihi illa bimaa syaa'. Wasi'a kursiyyuhus-samaawaati wal-ardh. Wa laa ya'uuduhu hifzhuhumaa wa huwal-'aliyyul-'azhiim.",
        arti: "Allah, tidak ada Tuhan selain Dia, Yang Maha Hidup lagi Maha Berdiri Sendiri. Dia tidak mengantuk dan tidak tidur. Milik-Nya lah apa yang ada di langit dan apa yang ada di bumi. Siapakah yang dapat memberi syafaat di sisi-Nya tanpa izin-Nya? Dia mengetahui apa yang ada di hadapan mereka dan apa yang ada di belakang mereka, dan mereka tidak mengetahui sesuatu pun dari ilmu-Nya melainkan apa yang Dia kehendaki. Kursi-Nya meliputi langit dan bumi, dan Dia tidak merasa berat memelihara keduanya. Dan Dia Maha Tinggi lagi Maha Agung."
      },
      {
        nama: "Tasbih (33x)",
        arab: "سُبْحَانَ اللهِ",
        latin: "Subhaanallaah. (33x)",
        arti: "Maha Suci Allah."
      },
      {
        nama: "Tahmid (33x)",
        arab: "الْحَمْدُ للهِ",
        latin: "Al-hamdulillaah. (33x)",
        arti: "Segala puji bagi Allah."
      },
      {
        nama: "Takbir (33x)",
        arab: "اللهُ أَكْبَرُ",
        latin: "Allaahu Akbar. (33x)",
        arti: "Allah Maha Besar."
      },
      {
        nama: "Penyempurna Dzikir",
        arab: "اللهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ للهِ كَثِيرًا وَسُبْحَانَ اللهِ بُكْرَةً وَأَصِيلاً لَا إِلٰهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِي وَيُمِيتُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ الْعَلِيِّ الْعَظِيمِ",
        latin: "Allaahu akbaru kabiiraw-walhamdu lillaahi katsiiraw-wasubhaanallaahi bukrataw-wa-asiilaa. Laa ilaaha illallaahu wahdahu laa syariika lah, lahul-mulku wa lahul-hamdu yuhyii wa yumiitu wa huwa 'alaa kulli syai'in qadiir. Wa laa haula wa laa quwwata illa billaahil-'aliyyil-'azhiim.",
        arti: "Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah dengan sebanyak-banyaknya, dan Maha Suci Allah di waktu pagi dan petang. Tiada Tuhan selain Allah yang Maha Esa, tiada sekutu bagi-Nya. Bagi-Nya segala kerajaan dan bagi-Nya segala puji. Dia yang menghidupkan dan yang mematikan, dan Dia Maha Kuasa atas segala sesuatu. Dan tidak ada daya upaya serta kekuatan melainkan dengan pertolongan Allah Yang Maha Tinggi lagi Maha Agung."
      }
    ],
    doaSetelahSholat: {
      arab: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ. اَلْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ حَمْدًا يُوَافِي نِعَمَهُ وَيُكَافِئُ مَزِيْدَهُ. يَا رَبَّنَا لَكَ الْحَمْدُ كَمَا يَنْبَغِيْ لِجَلَالِ وَجْهِكَ وَعَظِيْمِ سُلْطَانِكَ. اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ. اَللّٰهُمَّ رَبَّنَا تَقَبَّلْ مِنَّا صَلَاتَنَا وَصِيَامَنَا وَرُكُوْعَنَا وَسُجُوْدَنَا وَقُعُوْدَنَا وَتَضَرُّعَنَا وَتَخَشُّعَنَا وَتَعَبُّدَنَا وَتَمِّمْ تَقْصِيْرَنَا يَا اَللّٰهُ يَا رَبَّ الْعَالَمِيْنَ. رَبَّنَا اغْفِرْ لَنَا وَلِوَالِدِيْنَا وَارْحَمْهُمْ كَمَا رَبَّوْنَا صِغَارًا. رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ. وَصَلَّى اللهُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ. وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ",
      latin: "Bismillaahir-rohmaanir-rohiim. Al-hamdu lillaahi robbil-'aalamiin, hamday-yuwaafii ni'amahuu wa yukaafii'u maziidah. Yaa rabbanaa lakal-hamdu kamaa yambaghii lijalaali wajhika wa 'azhiimi sulthaanik. Allaahumma shalli 'alaa sayyidinaa Muhammadin wa 'alaa aali sayyidinaa Muhammad. Allaahumma rabbanaa taqabbal minnaa shalaatanaa wa shiyaamanaa wa rukuu'anaa wa sujuudanaa wa qu'uudanaa wa tadharru'anaa wa takhasysyu'anaa wa ta'abbudanaa wa tammim taqshiiranaa yaa Allaahu yaa Rabbal-'aalamiin. Rabbanagh-fir lanaa wa liwaalidiinaa warhamhum kamaa rabbauunaa shighaaraa. Rabbanaa aatinaa fid-dunyaa hasanataw-wa fil-aakhirati hasanataw-wa qinaa 'adzaaban-naar. Wa shallallaahu 'alaa sayyidinaa Muhammadin wa 'alaa aalihi wa sahbihi wa sallam. Wal-hamdu lillaahi Rabbil-'aalamiin.",
      arti: "Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah Tuhan semesta alam, pujian yang sebanding dengan nikmat-nikmat-Nya dan menjamin tambahannya. Wahai Tuhan kami, bagi-Mu lah segala puji sebagaimana yang layak bagi keagungan wajah-Mu dan kebesaran kekuasaan-Mu. Ya Allah, limpahkanlah rahmat kepada junjungan kami Nabi Muhammad dan keluarga Nabi Muhammad. Ya Allah ya Tuhan kami, terimalah sholat kami, puasa kami, ruku' kami, sujud kami, duduk kami, kerendahan hati kami, kekhusyukan kami, dan ibadah kami, serta sempurnakanlah segala kekurangan kami, ya Allah Tuhan semesta alam. Ya Tuhan kami, ampunilah dosa-dosa kami dan dosa kedua orang tua kami, dan kasihanilah mereka sebagaimana mereka mendidik kami semasa kecil. Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, serta lindungilah kami dari siksa api neraka. Semoga Allah melimpahkan rahmat dan salam kepada junjungan kami Nabi Muhammad, beserta keluarga dan para sahabatnya. Dan segala puji bagi Allah Tuhan semesta alam."
    }
  }
};
