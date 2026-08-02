// content.js
// Semua teks di satu tempat biar gampang diedit tanpa nyentuh logic.
// Ganti [Nama] dan [Nama Kamu] sesuai kebutuhan.

const CONTENT = {
  namaTujuan: "[Nama]",
  namaPengirim: "[Nama Kamu]",

  bab1: {
    lines: [
      "Selamat datang.",
      "Tidak banyak orang mengetahui tempat ini.",
      "Hari ini, tempat ini kubuka khusus untukmu."
    ]
  },

  bab2: {
    kucing: "Bahkan ia tahu bahwa tempat ini aman.",
    kopi: "Semoga secangkir hangat ini bisa menemanimu, meski hanya lewat layar.",
    lilin: "Kadang yang dibutuhkan hanya sedikit cahaya, bukan yang terang benderang.",
    jam: "Dunia boleh menunggu beberapa menit.",
    jendela: "Di luar hujan turun pelan. Di dalam, semuanya boleh berhenti sebentar.",
    rakBuku: "Ada banyak cerita di sini. Salah satunya tentang kamu, meski kamu belum tahu."
  },

  bab4: {
    title: "Prolog",
    paragraphs: [
      "Ada hari-hari yang datang begitu saja, tanpa aba-aba, membawa beban yang tidak selalu kelihatan dari luar. Orang-orang sering mengira bahwa lelah itu soal tubuh, padahal yang paling sering habis duluan adalah hati.",
      "Kita dibesarkan untuk terus berjalan. Untuk menyelesaikan tugas, menjawab pesan, tersenyum saat capek, dan bilang \"aku baik-baik saja\" bahkan ketika sebenarnya sedang tidak. Tidak ada yang salah dengan menjadi kuat. Tapi kekuatan yang tidak pernah diberi jeda, lama-lama akan retak diam-diam, tanpa suara, tanpa peringatan.",
      "Aku tidak tahu persis seberapa berat hari-harimu belakangan ini. Tapi aku tahu satu hal: setiap orang, sekuat apa pun ia terlihat, butuh satu tempat di mana ia boleh berhenti berpura-pura baik-baik saja.",
      "Tempat ini kubuat untuk itu. Bukan untuk memberimu jawaban atas semua yang berat, tapi untuk memberimu jeda. Sebentar saja. Cukup untuk menarik napas, lalu melanjutkan langkah dengan sedikit lebih ringan."
    ]
  },

  bab5: {
    intro: "Sebelum lanjut, mari berhenti sebentar.",
    phaseLabels: { in: "tarik napas", hold: "tahan", out: "buang perlahan" },
    after: "Bagus. Kamu baru saja memberi dirimu sendiri sesuatu yang jarang kamu berikan: jeda."
  },

  bab6: {
    paragraphs: [
      "Ada yang bilang senja itu sedih, karena menandakan hari akan berakhir. Tapi aku selalu melihatnya berbeda.",
      "Senja bukan akhir. Senja adalah bukti bahwa hari seberat apa pun akhirnya sampai juga ke penghujungnya. Matahari yang tadi begitu terik, sekarang turun pelan-pelan, seolah berkata: cukup untuk hari ini, kamu sudah berjuang cukup keras.",
      "Langit tidak buru-buru gelap. Ia memberi warna jingga dulu, ungu dulu, sebelum akhirnya membiarkan malam datang. Seperti caranya mengucapkan selamat, sebelum benar-benar mengucapkan selamat tinggal.",
      "Kalau hari ini terasa panjang untukmu, lihatlah langit sebentar. Ia sedang menunjukkan bahwa semuanya, cepat atau lambat, akan berlalu."
    ]
  },

  bab7: {
    title: "Taman",
    hint: "sentuh bunga-bunga ini, satu per satu",
    kalimat: [
      "Kamu sudah bertahan lebih jauh dari yang kamu sadari.",
      "Tidak apa-apa untuk lelah. Itu tandanya kamu sudah berusaha keras.",
      "Hari ini boleh berat, tapi kamu tidak sendirian menjalaninya.",
      "Kadang istirahat bukan tanda menyerah, tapi tanda kamu tahu batasmu.",
      "Kamu berharga, bukan karena seberapa banyak yang kamu selesaikan.",
      "Pelan-pelan saja. Yang penting terus jalan.",
      "Ada orang yang diam-diam bangga sama caramu bertahan.",
      "Kamu tidak harus selalu kuat di depan semua orang.",
      "Setiap usaha kecilmu, aku yakin, tidak sia-sia.",
      "Boleh menangis kalau perlu. Setelah itu, boleh napas lagi.",
      "Kamu jauh lebih tangguh dari yang kamu kira.",
      "Tidak semua hari harus produktif untuk berarti.",
      "Kamu berhak istirahat tanpa merasa bersalah.",
      "Senyummu, meski kecil, berarti buat orang di sekitarmu.",
      "Kegagalan hari ini bukan gambaran siapa kamu seutuhnya.",
      "Kamu sudah cukup, bahkan di hari yang terasa belum cukup.",
      "Ada banyak hal baik menunggumu, meski belum kelihatan sekarang.",
      "Perjalananmu tidak perlu sama dengan orang lain.",
      "Kamu diperbolehkan untuk pelan, asal tidak berhenti.",
      "Rasa lelahmu valid, tidak perlu dibenarkan siapa pun.",
      "Terima kasih sudah bertahan sampai hari ini.",
      "Kamu layak diperlakukan dengan lembut, termasuk oleh dirimu sendiri.",
      "Waktu istirahat bukan waktu yang terbuang.",
      "Kamu tidak harus punya semua jawaban sekarang.",
      "Langkah kecil tetap langkah, jangan diremehkan.",
      "Semua yang kamu rasakan hari ini, boleh dirasakan sepenuhnya.",
      "Ada ruang untukmu bernapas di sini, kapan pun kamu butuh.",
      "Kamu tidak perlu buru-buru sembuh dari apa pun.",
      "Aku percaya kamu akan baik-baik saja, meski butuh waktu.",
      "Terima kasih sudah jadi dirimu sendiri sampai sejauh ini."
    ]
  },

  bab8: {
    title: "Pohon Harapan",
    hint: "sentuh daun yang jatuh",
    surat: [
      "Semoga besok kamu bangun dengan sedikit lebih ringan.",
      "Semoga orang-orang di sekitarmu memperlakukanmu selembut caramu memperlakukan mereka.",
      "Semoga kamu selalu punya tempat pulang, entah itu rumah atau seseorang.",
      "Semoga rasa lelahmu segera bertemu dengan waktu istirahat yang layak.",
      "Semoga kamu tidak lupa merawat dirimu sendiri di tengah kesibukan.",
      "Semoga hal-hal kecil yang kamu suka masih bisa membuatmu tersenyum.",
      "Semoga kamu dikelilingi orang yang jujur dan tulus.",
      "Semoga usahamu, cepat atau lambat, membuahkan hasil yang pantas.",
      "Semoga kamu tidak terlalu keras pada dirimu sendiri.",
      "Semoga tidurmu nyenyak malam ini.",
      "Semoga langkahmu selalu diarahkan ke tempat yang baik.",
      "Semoga kamu percaya bahwa kamu pantas bahagia.",
      "Semoga hari-hari sulitmu tidak berlangsung lama.",
      "Semoga kamu selalu punya alasan untuk tersenyum, sekecil apa pun.",
      "Semoga kamu dikelilingi kehangatan, bukan hanya kesibukan.",
      "Semoga kamu tetap jadi dirimu, di tengah semua tuntutan.",
      "Semoga rasa takutmu tidak menghalangimu mencoba hal baik.",
      "Semoga kamu tahu, ada yang mendoakanmu diam-diam.",
      "Semoga masa depanmu seindah harapan yang kamu simpan sekarang.",
      "Semoga kamu selalu ingat, kamu tidak pernah sendirian."
    ]
  },

  bab9: {
    hint: "tangkap 10 kunang-kunang",
    after: "Langit menyala. Kamu sudah mengumpulkan cukup cahaya untuk melanjutkan perjalanan."
  },

  bab10: {
    title: "Rak Buku",
    hint: "sentuh buku-buku ini, satu per satu",
    kutipan: [
      "Tidak semua yang berat harus diselesaikan hari ini juga.",
      "Orang yang kuat bukan yang tidak pernah rapuh, tapi yang tetap bangun setelah rapuh.",
      "Kadang, hal paling berani yang bisa dilakukan seseorang adalah beristirahat.",
      "Waktu tidak menyembuhkan semuanya, tapi ia memberi ruang untuk bernapas.",
      "Kamu tidak harus terburu-buru menjadi baik-baik saja.",
      "Ada kedamaian dalam mengakui bahwa kita sedang tidak baik-baik saja.",
      "Langkah kecil yang konsisten sering kali lebih berarti dari lompatan besar yang sesekali.",
      "Menjadi lembut pada diri sendiri bukan tanda lemah.",
      "Hari yang berat tidak menentukan siapa dirimu seutuhnya.",
      "Kadang yang paling dibutuhkan hanyalah didengar, bukan dinasihati."
    ]
  },

  bab11: {
    title: "Hal-hal Kecil Tentangmu",
    hint: "sentuh setiap catatan",
    notes: [
      "Cara kamu tetap peduli sama orang lain, meski harimu sendiri berat.",
      "Cara kamu tertawa kalau ada hal lucu, meski kecil.",
      "Caramu terus mencoba, walau kadang capek duluan.",
      "Cara kamu memperhatikan detail kecil yang orang lain lewatkan.",
      "Keteguhanmu menghadapi hal-hal yang tidak mudah.",
      "Cara kamu tetap sopan meski sedang lelah.",
      "Semangatmu yang, meski naik turun, tidak pernah benar-benar padam.",
      "Caramu berusaha jujur, bahkan saat itu sulit.",
      "Kepedulianmu terhadap hal-hal kecil di sekitarmu.",
      "Cara kamu menghargai waktu orang lain.",
      "Ketulusanmu yang tidak dibuat-buat.",
      "Cara kamu tetap rendah hati meski banyak yang kamu capai.",
      "Kesabaranmu menghadapi hal yang berulang dan melelahkan.",
      "Cara kamu memberi ruang untuk orang lain bicara.",
      "Rasa ingin tahumu terhadap banyak hal.",
      "Cara kamu berusaha memperbaiki diri, pelan-pelan.",
      "Ketenanganmu di tengah situasi yang tidak tenang.",
      "Cara kamu menghargai hal-hal sederhana.",
      "Keberanianmu mencoba, meski takut gagal.",
      "Caramu jadi dirimu sendiri, tanpa perlu berpura-pura jadi orang lain."
    ]
  },

  bab12: {
    paragraphs: [
      "Ada momen-momen kecil yang mungkin tidak pernah kamu sadari, tapi diam-diam berarti besar bagiku.",
      "Cara kamu menyemangati orang lain tanpa berpikir panjang, padahal kamu sendiri sedang lelah. Cara kamu tetap berusaha datang tepat waktu, meski harimu berantakan. Cara kamu memperlakukan orang-orang di sekitarmu dengan hormat, bahkan pada mereka yang tidak selalu memperlakukanmu sama.",
      "Kamu mungkin menganggap semua itu hal biasa. Tapi bagi orang yang memperhatikan, hal-hal kecil itulah yang membuat seseorang terlihat berbeda dari yang lain.",
      "Kamu memberi semangat pada orang-orang di sekitarmu, sering kali tanpa sadar. Termasuk padaku."
    ]
  },

  bab13: {
    paragraphs: [
      "Hutan ini sunyi, tapi tidak menakutkan. Ada lampion-lampion kecil yang menerangi jalan, cukup untuk membuatmu tahu ke mana harus melangkah.",
      "Kadang, tempat paling tenang justru ada di tengah keheningan seperti ini."
    ]
  },

  bab14: {
    hint: "sentuh bintang-bintang untuk membentuk rasi",
    result: "Terima kasih sudah bertahan sejauh ini."
  },

  bab15: {
    paragraphs: [
      "Aku tidak ingin membuat janji besar yang belum tentu bisa kutepati. Aku juga tidak ingin membuat kesan bahwa semua ini dilakukan agar kamu merasa harus membalas dengan sesuatu.",
      "Yang ingin kusampaikan sederhana saja: aku percaya, memperlakukan orang lain dengan baik itu seharusnya tidak butuh alasan khusus. Tidak harus menunggu hubungan tertentu, tidak harus menunggu balasan tertentu.",
      "Aku membuat tempat ini bukan karena berharap sesuatu darimu. Aku membuatnya karena ingin, sesederhana itu. Kalau pun nanti jawabanmu bukan yang kuharapkan, tempat ini tetap akan berarti, karena setidaknya aku sudah jujur."
    ]
  },

  bab16: {
    hint: "sentuh setiap tuts",
    notes: [
      "Ada hal-hal yang lebih mudah diucapkan lewat nada daripada kata.",
      "Setiap nada ini kupilih pelan-pelan, seperti caraku memilih kata untukmu.",
      "Kadang diam lebih jujur daripada penjelasan panjang.",
      "Musik ini sederhana, tapi dibuat dengan sungguh-sungguh.",
      "Aku harap kamu bisa merasakan ketulusan di balik nada-nada ini.",
      "Tidak semua yang penting perlu disampaikan dengan kalimat rumit.",
      "Ini caraku bilang: terima kasih sudah sampai sejauh ini.",
      "Nada terakhir ini, kusimpan untuk kamu."
    ]
  },

  bab17: {
    hint: "ketuk amplop untuk membukanya",
    salam: "[Nama] yang baik,",
    paragraphs: [
      "Aku tidak tahu harus mulai dari mana, jadi aku akan mulai dari yang paling jujur: aku sudah lama ingin menulis surat ini, tapi selalu menunda karena takut kata-kataku tidak cukup untuk menjelaskan apa yang sebenarnya ingin kusampaikan.",
      "Kita mengenal satu sama lain sudah cukup lama. Dalam waktu itu, aku memperhatikan banyak hal tentangmu, bukan dengan sengaja mencari-cari, tapi karena hal-hal itu memang mudah terlihat kalau seseorang benar-benar peduli. Aku melihat caramu menghadapi hari-hari yang berat tanpa banyak mengeluh. Aku melihat caramu tetap berusaha bersikap baik pada orang lain, bahkan saat kamu sendiri sedang lelah. Aku melihat caramu bangkit lagi setelah jatuh, meski mungkin butuh waktu.",
      "Semua hal kecil itu, yang mungkin bagi kamu terasa biasa saja, ternyata menempel di ingatanku lebih lama dari yang kukira.",
      "Aku ingin jujur tentang satu hal: aku tidak menulis surat ini untuk membuatmu merasa harus membalas dengan cara tertentu. Aku juga tidak menulis ini untuk membuatmu merasa bersalah kalau jawabanmu berbeda dari yang kuharapkan. Aku menulis ini karena aku percaya, kejujuran itu penting, dan aku sudah cukup lama menyimpan kejujuran ini sendirian.",
      "Ada masa-masa aku ragu untuk menyampaikan semua ini. Aku sempat berpikir, mungkin lebih aman untuk diam saja, menyimpan semuanya rapi-rapi, dan membiarkan waktu yang menentukan. Tapi semakin lama aku menahannya, semakin aku sadar bahwa menyembunyikan sesuatu yang tulus itu bukan bentuk penghormatan, melainkan bentuk ketakutan. Dan aku tidak ingin perasaan ini berakhir hanya karena aku terlalu takut untuk jujur.",
      "Aku tidak membangun tempat ini untuk membuatmu terkesan. Aku membangunnya karena aku ingin kamu tahu, ada seseorang yang memperhatikanmu dengan cara yang tulus, tanpa syarat, tanpa maksud tersembunyi. Setiap bab yang kamu lewati sebelum sampai ke surat ini, aku susun dengan hati-hati, karena aku ingin kamu merasakan bahwa perhatian itu bukan sesuatu yang instan, melainkan sesuatu yang dibangun pelan-pelan, sama seperti caraku mengenalmu selama ini.",
      "Aku tahu, menyampaikan perasaan seperti ini selalu punya risiko. Risiko ditolak, risiko membuat suasana canggung, risiko kehilangan sesuatu yang sudah nyaman. Tapi aku juga percaya, ada risiko lain yang lebih berat untuk ditanggung: risiko menyesal karena tidak pernah mencoba jujur sama sekali.",
      "Jadi, izinkan aku menyampaikan ini dengan cara yang paling sederhana. Aku menyukaimu. Bukan sekadar suka yang datang tiba-tiba, tapi suka yang tumbuh pelan-pelan, dari hal-hal kecil yang kuperhatikan darimu, dari percakapan-percakapan yang mungkin bagi orang lain biasa saja tapi bagiku berarti, dari caramu menjalani hidup yang membuatku ingin ada di dekatnya, entah sebagai apa.",
      "Aku tidak menuntut apa-apa darimu setelah surat ini. Aku tidak berharap kamu langsung tahu jawabannya, apalagi kalau ini semua terasa tiba-tiba untukmu. Yang aku harapkan hanya satu: agar kamu tahu, perasaan ini nyata, dan aku menyampaikannya dengan hati yang jujur, bukan dengan maksud untuk membebanimu.",
      "Kalau jawabanmu adalah kamu butuh waktu, aku akan menghormati itu sepenuhnya. Kalau jawabanmu adalah kamu tidak merasakan hal yang sama, aku juga akan menghormatinya, meski mungkin butuh waktu bagiku untuk menerimanya. Yang paling penting bagiku bukan jawabanmu, tapi keberanianku untuk akhirnya jujur, setelah sekian lama menahan semuanya sendirian.",
      "Terima kasih sudah membaca sampai sejauh ini. Terima kasih sudah meluangkan waktu untuk melewati setiap bab, setiap interaksi kecil, setiap kalimat yang kususun dengan hati-hati untukmu. Apa pun yang terjadi setelah ini, aku ingin kamu tahu, tempat kecil ini akan selalu ada, sebagai bukti bahwa pernah ada seseorang yang begitu peduli, sampai rela meluangkan waktu untuk membangun dunia kecil hanya agar kamu bisa beristirahat sejenak dari hari-hari yang melelahkan."
    ],
    penutup: "Dengan jujur dan tulus,"
  },

  bab18: {
    lines: [
      "Itu semua yang ingin kukatakan.",
      "Tidak ada yang perlu ditambahkan lagi.",
      "Hanya ini, sejujur yang aku bisa."
    ]
  },

  bab19: {
    paragraphs: [
      "Apa pun jawabanmu nanti, ada satu hal yang tidak akan berubah: aku berharap kamu selalu bahagia.",
      "Bukan karena aku, tapi karena kamu memang pantas mendapatkannya. Kalau kebahagiaan itu datang bersamaku, aku akan bersyukur. Kalau ternyata jalannya berbeda, aku tetap akan bersyukur pernah mengenalmu sedekat ini."
    ]
  },

  bab20: {
    question: "Apakah kamu bersedia mengenalku lebih jauh?",
    optionYes: "Ya",
    optionWait: "Aku ingin waktu",
    responseWait: "Tidak apa-apa. Aku akan menunggu, tanpa terburu-buru.",
    responseYes: "Terima kasih sudah menjawab dengan jujur. Ini baru awal dari cerita yang lebih panjang."
  },

  bab21: {
    text: "Buku ini kututup pelan-pelan. Bukan karena ceritanya selesai, tapi karena bagian ini sudah cukup untuk hari ini."
  },

  bab22: {
    lines: [
      "Terima kasih telah berkunjung ke tempat kecil ini.",
      "Semoga, walau sebentar, kamu pulang dengan hati yang lebih ringan."
    ]
  },

  easterEggs: {
    meteor: "Kalau kamu melihat ini, berarti kamu memang orang yang suka memperhatikan detail kecil. Sama sepertiku, saat memperhatikanmu.",
    kucingDiam: "Kucing itu berjalan mendekat, lalu tidur di dekat buku. Bahkan ia tahu, tidak ada yang perlu terburu-buru di sini.",
    tamanPenuh: "Kamu menyentuh semua bunga di taman ini. Warnanya jadi lebih hidup, seperti caramu membuat tempat-tempat yang kamu singgahi jadi lebih baik.",
    suratTambahan: "Ini surat kecil yang cuma muncul kalau kamu benar-benar menyempatkan diri mengumpulkan semua kunang-kunang. Terima kasih sudah setelaten itu. Kalau kamu orang yang teliti dan sabar seperti ini di tempat kecil ini, aku percaya kamu juga orang yang begitu di kehidupan nyata. Itu salah satu hal yang kukagumi darimu."
  }
};
