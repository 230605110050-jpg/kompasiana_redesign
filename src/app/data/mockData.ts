export const TOP_NAV_MENU = [
  {
    label: "Program",
    dropdown: ["K-Rewards", "The Series", "Infinite", "Narativ", "Kilas Balik", "Ramadan", "Kkn"],
  },
  { label: "Terpopuler" },
  { label: "Terbaru" },
  { label: "Headline" },
  { label: "Topik Pilihan" },
  { label: "Komunitas" },
  { label: "Event" },
];

export const BOTTOM_NAV_MENU = [
  { label: "Sustainability", dropdown: ["Edu", "Energy", "Entrepreneur", "Green", "Health"] },
  { label: "Lyfe", dropdown: ["Diary", "Entertainment", "Relationship", "Techlife", "Worklife"] },
  { label: "Money", dropdown: ["Business", "Financial"] },
  { label: "Vox Pop", dropdown: ["Politik & Hukum", "Sociocultural"] },
  { label: "Travel Story", dropdown: ["Foodie", "Trip"] },
  { label: "Halo Lokal", dropdown: ["Bandung", "Joglosemar", "Makassar", "Medan", "Palembang"] },
  { label: "Sports", dropdown: ["Atletik", "Balap", "Bola", "Raket"] },
  { label: "Fiksiana", dropdown: ["Cerpen", "Puisi"] },
  { label: "Kampusiana", dropdown: ["KKN", "Mading", "Paper"] },
  { label: "Hands On", dropdown: ["Products", "Services"] },
  { label: "Video" },
];

export const TICKER = [
  "Dulu Nabung, Sekarang Bertahan dari Kerentanan Ekonomi yang Semakin Nyata",
  "Mengapa Generasi Z Lebih Memilih Kerja Remote daripada Bekerja di Kantor?",
  "Wisata Alam Tersembunyi di Pelosok Nusantara yang Belum Banyak Diketahui Orang",
  "Literasi Keuangan: Kunci Utama Masa Depan Finansial yang Lebih Cerah",
  "Serie A vs Premier League: Mana Liga Sepak Bola Terbaik di Dunia Saat Ini?",
  "Puisi: Di Tepi Waktu yang Berlari Tanpa Henti dan Tanpa Ragu",
];


export function getMockArticleContent(id: number, title: string, category: string, author: string): string {
  const customContents: Record<number, string> = {
  "1": "# Menjelajahi Keindahan Wengen\n\nSwiss selalu identik dengan pemandangan pegunungan yang menakjubkan, dan Desa Wengen tidak terkecuali. Berada di ketinggian 1.274 meter di atas permukaan laut, desa ini menawarkan ketenangan yang jarang ditemukan di kota besar.\n\n### Tanpa Kendaraan Bermotor\nSalah satu keunikan utama Wengen adalah larangan penggunaan kendaraan bermotor. Udara di sini sangat segar dan bebas dari polusi. Para wisatawan biasanya berjalan kaki atau menggunakan kereta pegunungan untuk menikmati lanskap Alpen.\n\n* Udara bersih dan segar\n* Pemandangan gunung Jungfrau yang ikonis\n* Suasana desa tradisional Swiss\n\n### Aktivitas Musim Dingin dan Panas\nDi musim dingin, Wengen menjadi surga bagi para pemain ski. Sedangkan di musim panas, desa ini menjelma menjadi rute pendakian yang dipenuhi hamparan bunga liar berwarna-warni.",
  "2": "# Kebijakan Sosial Baru: Harapan atau Sekadar Retorika?\n\nBaru-baru ini, pemerintah meluncurkan kebijakan sosial terbaru yang ditujukan untuk masyarakat kelas menengah ke bawah. Namun, pertanyaannya, apakah kebijakan ini benar-benar menyentuh akar masalah?\n\n### Kesenjangan Data di Lapangan\nBanyak penerima bantuan yang merasa pendataan masih jauh dari kata akurat. Beberapa keluarga yang benar-benar membutuhkan justru terlewat dari daftar penerima manfaat. \n\n> \"Kami hanya berharap pendataan dilakukan secara transparan dan melibatkan perangkat desa,\" ujar salah satu warga.\n\n### Tantangan Birokrasi\nSelain data, birokrasi yang panjang sering kali membuat penyaluran bantuan menjadi terlambat. Evaluasi menyeluruh sangat diperlukan agar kebijakan sosial ini tidak sekadar menjadi janji manis di atas kertas.",
  "3": "# Transformasi Digital dan Ketergantungan Urban\n\nKehidupan di kota besar kini tidak bisa dipisahkan dari layar gawai. Mulai dari memesan makanan, transportasi, hingga bekerja, semuanya dilakukan secara digital.\n\n### Kemudahan yang Membuai\nTak dapat dimungkiri, digitalisasi membuat hidup kita jauh lebih praktis. Waktu yang biasanya terbuang di jalan kini bisa dihemat berkat aplikasi layanan *on-demand*. Namun, ada harga yang harus dibayar.\n\n* Kurangnya interaksi sosial tatap muka.\n* Meningkatnya risiko stres digital (screen fatigue).\n* Ketergantungan pada koneksi internet.\n\n### Mencari Keseimbangan (Digital Detox)\nPsikolog menyarankan pentingnya *digital detox*—waktu khusus di mana kita secara sadar menjauhkan diri dari perangkat elektronik untuk kembali terhubung dengan diri sendiri dan alam sekitar.",
  "4": "# Menyusuri Jejak Sejarah Kota Tua Jakarta\n\nKawasan Kota Tua Jakarta bukan sekadar deretan gedung peninggalan Belanda, melainkan saksi bisu perjalanan panjang sejarah ibu kota.\n\n### Pesona Arsitektur Kolonial\nGedung-gedung seperti Museum Fatahillah dan Museum Bank Indonesia masih berdiri kokoh dengan arsitektur Eropa klasik. Berjalan di pelatarannya seolah membawa kita kembali ke era Batavia.\n\n### Spot Menarik yang Jarang Terjamah\nSelain alun-alun utama, banyak lorong kecil dan kafe berkonsep *vintage* yang menawarkan suasana tenang. Menyeruput kopi sambil melihat lalu lalang sepeda ontel menjadi pengalaman yang tak terlupakan di akhir pekan.",
  "5": "# Investasi Hijau: Peluang Bisnis Masa Depan\n\nDi tengah ancaman perubahan iklim, tren investasi kini mulai bergeser ke sektor-sektor yang lebih ramah lingkungan, atau yang sering disebut sebagai *Green Investment*.\n\n### Mengapa Harus Investasi Hijau?\nBerinvestasi di energi terbarukan, pengelolaan limbah, atau teknologi ramah lingkungan bukan hanya soal menyelamatkan bumi, tapi juga memiliki prospek keuntungan jangka panjang yang sangat menjanjikan.\n\n* Tren konsumen yang semakin peduli lingkungan.\n* Dukungan kebijakan pemerintah (insentif pajak).\n* Skalabilitas bisnis yang *sustainable*.\n\nSudah saatnya investor pemula memelajari instrumen seperti obligasi hijau (green bonds) dan saham perusahaan berprinsip ESG (Environmental, Social, and Governance).",
  "6": "# Startup Indonesia di Kancah Global\n\nMasa bulan madu ekosistem startup telah usai. Kini, startup Indonesia dihadapkan pada tantangan nyata: bagaimana bertahan hidup dan meraih profit di pasar global.\n\n### Era \"Tech Winter\"\nBanyak perusahaan rintisan yang terpaksa melakukan efisiensi besar-besaran. Investor kini lebih kritis dan menuntut jalan menuju profitabilitas yang jelas, bukan sekadar *growth* atau bakar uang.\n\n### Strategi Bertahan\nStartup yang mampu beradaptasi adalah mereka yang memiliki fundamental bisnis yang kuat dan solusi yang benar-benar memecahkan masalah pengguna. Inovasi produk dan efisiensi operasional menjadi kunci utama di era disrupsi ini.",
  "7": "# Fenomena Korupsi Sistemik: Akar dan Solusinya\n\nKorupsi tampaknya masih menjadi penyakit kronis yang sulit disembuhkan. Operasi Tangkap Tangan (OTT) yang sering dilakukan nyatanya belum mampu memberikan efek jera yang signifikan.\n\n### Akar Budaya atau Lemahnya Sistem?\nBanyak ahli berpendapat bahwa korupsi bukan sekadar masalah moral individu, melainkan karena adanya celah dalam sistem birokrasi yang memungkinkan terjadinya penyimpangan. \n\n> \"Sistem yang buruk dapat membuat orang baik menjadi jahat.\"\n\n### Perbaikan Sistem Secara Menyeluruh\nDigitalisasi layanan publik, transparansi anggaran, serta penguatan lembaga pengawas adalah langkah krusial. Selain itu, penegakan hukum tanpa pandang bulu mutlak diperlukan untuk memutus rantai korupsi ini.",
  "8": "# Krisis Identitas Generasi Milenial\n\nGenerasi milenial sering kali terjebak di antara dua dunia: tuntutan dari generasi sebelumnya untuk mengikuti jalur hidup tradisional, dan kebebasan berekspresi ala dunia modern.\n\n### Tekanan Finansial dan Sosial\nMembeli rumah di usia 30-an kini terasa seperti mimpi yang sulit digapai. Sementara di media sosial, mereka dihadapkan pada standar kesuksesan yang sering kali tidak realistis.\n\n### Merajut Makna Sukses Sendiri\nAlih-alih mengikuti standar orang lain, banyak milenial kini mulai mendefinisikan ulang makna \"sukses\". Keseimbangan kehidupan kerja (*work-life balance*) dan kesehatan mental kini jauh lebih diprioritaskan ketimbang jabatan fiktif.",
  "9": "# Cerita dari Dapur Nenek: Resep Rahasia Keluarga\n\nTidak ada restoran bintang lima yang bisa mengalahkan cita rasa masakan rumahan buatan nenek. Di balik setiap suapan, ada memori dan cinta yang tak ternilai harganya.\n\n### Bumbu Rahasia: Kesabaran\nMasakan tradisional menuntut proses yang panjang. Mulai dari menumbuk bumbu dengan cobek, hingga merebus daging berjam-jam menggunakan api kecil. Proses inilah yang membuat rasanya begitu kaya.\n\nMasakan nenek mengajarkan kita bahwa sesuatu yang berharga selalu membutuhkan waktu dan dedikasi. Mari lestarikan resep-resep warisan ini sebelum hilang ditelan zaman.",
  "10": "# Premier League vs Serie A: Siapa Lebih Baik?\n\nPerdebatan mengenai liga mana yang terbaik di dunia tidak pernah ada habisnya. Namun, jika kita membandingkan Premier League (Inggris) dan Serie A (Italia), ada perbedaan filosofi yang sangat mencolok.\n\n### Intensitas Fisik vs Taktik Jenius\nPremier League dikenal dengan permainan *kick and rush*, tempo yang sangat cepat, dan duel fisik yang intens. Di sisi lain, Serie A adalah surga bagi para pecinta taktik. \n\n* **Premier League**: Hiburan maksimal dengan banyak gol dan kejutan.\n* **Serie A**: Permainan catur di atas lapangan hijau dengan pertahanan solid (Catenaccio).\n\nKeduanya memiliki daya tariknya masing-masing, tergantung pada preferensi gaya bermain yang Anda nikmati.",
  "11": "# Puisi: Rindu yang Tak Terucap\n\nDi sudut kota yang kian bising,\nAku merangkai sepi menjadi bait-bait tak bersuara.\nWaktu berlari tanpa pernah pamit,\nMeninggalkan bayangmu yang memudar di ujung jalan.\n\n### Di Tepi Waktu\nKita pernah berjanji pada senja yang sama,\nNamun kini, langkah kita berbelok di persimpangan yang berbeda.\nRindu ini tak pernah terucap, \nHanya tertahan di kerongkongan, menjelma menjadi doa di sepertiga malam.",
  "12": "# Fintech dan Masa Depan Perbankan Indonesia\n\nKehadiran aplikasi keuangan digital (fintech) telah merombak lanskap perbankan secara drastis. Masyarakat kini bisa meminjam uang, berinvestasi, dan mentransfer dana hanya dalam hitungan detik.\n\n### Inklusi Keuangan di Pelosok\nFintech berhasil menjangkau masyarakat *unbanked* di daerah terpencil yang selama ini sulit diakses oleh bank konvensional. Syarat yang mudah dan proses cepat menjadi keunggulan utama.\n\n### Bank Konvensional Harus Berinovasi\nAncaman ini membuat bank konvensional harus segera berbenah. Transformasi digital menjadi bank digital adalah langkah mutlak jika mereka tidak ingin tertinggal dan ditinggalkan nasabahnya.",
  "13": "# Remote Working: Produktivitas dan Keseimbangan\n\nBekerja dari rumah atau *remote working* dulunya dianggap sebagai kemewahan, namun kini telah menjadi standar baru bagi banyak perusahaan.\n\n### Benarkah Lebih Produktif?\nBanyak studi menunjukkan bahwa karyawan yang bekerja secara remote memiliki tingkat produktivitas yang lebih tinggi. Mereka tidak perlu menghabiskan waktu berjam-jam terjebak kemacetan.\n\nNamun, tantangan terbesarnya adalah mengaburnya batas antara waktu kerja dan waktu istirahat. Penting bagi pekerja remote untuk memiliki disiplin waktu yang ketat agar tidak mengalami *burnout*.",
  "14": "# Cerpen: Surat Terakhir dari Kota Kenangan\n\nKoper cokelat itu sudah usang, tergeletak di sudut loteng berdebu. Saat aku membukanya, aroma kertas tua langsung menyeruak, membawa kembali memori puluhan tahun silam.\n\n### Tulisan Tangan yang Pudar\nDi dalamnya terdapat tumpukan surat yang diikat dengan pita pudar. Itu adalah surat-surat dari kakek untuk nenek saat mereka terpisah oleh jarak di masa pergolakan.\n\nMembaca baris demi baris, aku menyadari bahwa cinta mereka begitu sederhana namun sangat kuat. Kota ini mungkin akan segera berubah wajah karena penggusuran, tapi kenangan dalam surat ini akan abadi.",
  "15": "# Anak Muda dan Tren Pertanian Urban\n\nLahan pertanian di desa mungkin semakin menyusut, namun semangat bercocok tanam justru tumbuh subur di tengah kota berkat inovasi *urban farming*.\n\n### Solusi Ketahanan Pangan\nAnak muda kini menyulap atap rumah, balkon apartemen, hingga lahan kosong di gang sempit menjadi kebun hidroponik. Sayuran seperti selada, pakcoy, hingga tomat ceri bisa dipanen sendiri.\n\n* Bebas pestisida kimia.\n* Mengurangi jejak karbon.\n* Menjadi hobi yang menenangkan (therapeutic).\n\nLebih dari sekadar tren, ini adalah langkah kecil untuk mencapai kemandirian pangan di tingkat rumah tangga.",
  "16": "# Wisata Kuliner Bandung: 10 Tempat Makan Hits\n\nBandung tidak pernah kehabisan cara untuk memanjakan perut dan mata. Kota Kembang ini selalu dipenuhi inovasi kuliner dengan tempat yang sangat *instagramable*.\n\n### Rekomendasi Tempat\nMulai dari kafe berkonsep alam di kawasan Dago Atas yang menawarkan pemandangan lampu kota di malam hari, hingga kedai kopi minimalis ala Jepang di pusat kota.\n\nJangan lupa untuk mencicipi jajanan legendaris seperti batagor dan seblak yang kini banyak dimodifikasi dengan berbagai *topping* premium. Siapkan kamera dan perut kosong Anda!",
  "17": "# Keindahan Tersembunyi Raja Ampat\n\nGugusan pulau karang yang menyembul dari laut toska nan jernih menjadikan Raja Ampat sebagai salah satu destinasi wisata paling menakjubkan di dunia.\n\n### Surga Bawah Laut\nBagi para penyelam, Raja Ampat adalah surga. Keanekaragaman hayati lautnya tidak ada tandingannya. Anda bisa berenang bersama pari manta raksasa, hiu karang, dan ribuan ikan hias berwarna-warni.\n\nMeski biaya perjalanannya cukup menguras kantong, pemandangan dan pengalaman yang ditawarkan sangat sepadan. Ini adalah kepingan surga yang jatuh ke ujung timur Indonesia.",
  "18": "# Teknologi AI dalam Pendidikan\n\nKecerdasan Buatan (AI) kini telah merambah ruang kelas. Banyak yang khawatir bahwa peran guru akan tergantikan oleh robot dan algoritma.\n\n### Alat Bantu, Bukan Pengganti\nFaktanya, AI sangat potensial untuk dijadikan sebagai asisten guru. AI dapat membantu dalam menilai tugas secara otomatis, menyusun kurikulum personalisasi, dan memberikan umpan balik cepat kepada siswa.\n\nNamun, sentuhan empati, motivasi, dan pendidikan karakter tetap menjadi domain manusia yang tidak akan pernah bisa direplikasi oleh mesin canggih sekalipun.",
  "101": "# Drama Pilkada 2026: Politik Uang Masih Merajalela\n\nPesta demokrasi tingkat daerah kembali diwarnai oleh isu klasik: politik uang. Meskipun berbagai kampanye anti-serangan fajar digencarkan, praktik ini tampaknya masih menjadi senjata pamungkas.\n\n### Pendidikan Politik yang Kurang\nMasyarakat di tingkat akar rumput sering kali memandang pemilu sekadar sebagai momentum untuk mendapatkan imbalan instan. Ini adalah sinyal bahwa pendidikan politik kita masih jauh dari kata berhasil.\n\nPengawasan ketat dari Bawaslu saja tidak cukup; dibutuhkan kesadaran kolektif dari masyarakat untuk menolak suap demi masa depan daerah yang lebih baik.",
  "102": "# Kereta Listrik Bali: Babak Baru Transportasi Pulau Dewata\n\nUntuk mengatasi kemacetan parah yang sering melanda kawasan wisata selatan, pemerintah akhirnya merealisasikan proyek kereta listrik (LRT) di Bali.\n\n### Harapan dan Kekhawatiran\nDi satu sisi, ini adalah solusi transportasi ramah lingkungan yang sangat dinantikan. Wisatawan bisa bepergian dari bandara ke Seminyak atau Canggu tanpa harus terjebak macet berjam-jam.\n\nNamun di sisi lain, ada kekhawatiran terkait dampak konstruksi terhadap kelestarian budaya dan tata ruang tradisional Bali. Proyek ini harus dieksekusi dengan sangat hati-hati.",
  "103": "# ChatGPT vs Gemini: Mana yang Terbaik untuk Pelajar?\n\nKehadiran chatbot AI telah mengubah cara pelajar mengerjakan tugas dan mencari informasi. Dua raksasa yang mendominasi saat ini adalah ChatGPT dari OpenAI dan Gemini dari Google.\n\n### Perbandingan Fitur\n* **ChatGPT**: Unggul dalam penalaran kompleks, penulisan esai terstruktur, dan logika pemograman.\n* **Gemini**: Terintegrasi kuat dengan ekosistem Google (Docs, Gmail) dan mampu mengakses informasi internet secara *real-time* dengan sangat cepat.\n\nPelajar sebaiknya bijak menggunakan keduanya sebagai alat bantu pemahaman (*tutor*), bukan sekadar alat *copy-paste* untuk memanipulasi tugas.",
  "104": "# Resep Rendang Ibu: Warisan Kuliner Nusantara\n\nRendang telah diakui sebagai salah satu makanan terlezat di dunia. Namun, rendang paling enak tetaplah rendang buatan ibu di rumah.\n\n### Filosofi Memasak Rendang\nMemasak rendang bukan sekadar mencampur daging dan santan. Proses karamelisasi yang memakan waktu berjam-jam mengajarkan filosofi kesabaran dan keuletan budaya Minangkabau.\n\nSetiap keluarga biasanya memiliki rahasia racikan bumbu tersendiri yang diwariskan turun-temurun, membuat cita rasa rendang di setiap rumah menjadi unik dan tak tergantikan.",
  "105": "# Konser Coldplay di Jakarta: Malam yang Magis\n\nStadion Utama Gelora Bung Karno bergemuruh saat puluhan ribu gelang Xyloband menyala serentak, mewarnai malam Jakarta dengan cahaya warna-warni yang magis.\n\n### Tata Panggung Spektakuler\nColdplay tidak hanya menyajikan musik, tetapi sebuah pengalaman visual yang luar biasa. Pesan tentang kelestarian lingkungan dan inklusivitas sangat kental disuarakan sepanjang konser.\n\nMomen puncak saat lagu *Fix You* dan *A Sky Full of Stars* dinyanyikan bersama-sama menjadi memori tak terlupakan bagi semua penggemar yang hadir malam itu."
};
  
  if (customContents[id]) {
    return customContents[id];
  }

  return "# " + title + "\n\nDitulis oleh **" + author + "** | Kategori: *" + category + "*\n\nTopik ini menarik untuk dikupas lebih dalam. Seiring berjalannya waktu, berbagai fenomena baru bermunculan dan memaksa kita untuk terus beradaptasi.\n\n### Mengapa Ini Penting?\n\nPemahaman yang mendalam tentang hal ini akan membantu kita dalam mengambil keputusan yang lebih baik di masa depan. Selalu ada ruang untuk belajar dan berkembang dari setiap peristiwa yang terjadi di sekitar kita.\n";
}




export const HERO: Article = {
  id: 1,
  title: "Menjelajahi Keindahan Wengen: Desa Alpine Swiss yang Memukau di Ketinggian 1.274 Meter dari Permukaan Laut",
  category: "Trip",
  author: "Rahmat Hidayat",
  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&auto=format",
  time: "2 jam lalu",
  image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&h=500&fit=crop&auto=format",
  votes: 245, comments: 34,
  content: getMockArticleContent(1, "Menjelajahi Keindahan Wengen: Desa Alpine Swiss yang Memukau di Ketinggian 1.274 Meter dari Permukaan Laut", "Trip", "Rahmat Hidayat"),
};

export const SUB_ARTICLES: Article[] = [
  {
    id: 2, title: "Kebijakan Sosial Baru: Antara Harapan Masyarakat dan Realita Implementasi di Lapangan",
    summary: "Mengurai dampak kebijakan bantuan sosial terbaru terhadap masyarakat kelas menengah bawah yang sering kali terabaikan dalam pendataan.",
    category: "Sociocultural", author: "Siti Nurhaliza",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&auto=format",
    time: "3 jam lalu", readTime: "4 menit baca",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=220&fit=crop&auto=format",
    votes: 128, comments: 22, views: 1540,
    badges: ["Trending"]
  },
  {
    id: 3, title: "Transformasi Digital dalam Gaya Hidup Urban: Antara Kemudahan dan Ketergantungan",
    summary: "Bagaimana teknologi digital secara diam-diam mengubah cara kita berinteraksi dengan lingkungan sekitar tanpa kita sadari.",
    category: "Lyfe", author: "Budi Santoso",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&auto=format",
    time: "4 jam lalu", readTime: "3 menit baca",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=220&fit=crop&auto=format",
    votes: 89, comments: 15, views: 820,
  },
  {
    id: 4, title: "Catatan Perjalanan: Menyusuri Jejak Sejarah di Kawasan Kota Tua Jakarta",
    summary: "Berjalan-jalan menyusuri sudut-sudut yang jarang terjamah oleh wisatawan, menemukan narasi tersembunyi dari masa lalu ibu kota.",
    category: "Diary", author: "Dewi Rahayu",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&auto=format",
    time: "5 jam lalu", readTime: "5 menit baca",
    image: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=400&h=220&fit=crop&auto=format",
    votes: 67, comments: 9, views: 540,
    badges: ["Editor's Choice"]
  },
  {
    id: 5, title: "Investasi Hijau: Peluang Bisnis Masa Depan yang Berkelanjutan dan Menguntungkan",
    summary: "Sebuah panduan komprehensif bagi investor pemula yang ingin memutar modal pada sektor-sektor ramah lingkungan di Indonesia.",
    category: "Green", author: "Ahmad Fauzi",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&auto=format",
    time: "6 jam lalu", readTime: "6 menit baca",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&h=220&fit=crop&auto=format",
    votes: 156, comments: 28, views: 2100,
  },
  {
    id: 6, title: "Startup Indonesia di Kancah Global: Tantangan Nyata di Era Disrupsi Digital",
    summary: "Melihat lebih dekat bagaimana perusahaan rintisan lokal berjuang dan bersaing di pasar internasional yang semakin kompetitif.",
    category: "Business", author: "Rina Kusuma",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&auto=format",
    time: "7 jam lalu", readTime: "7 menit baca",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=220&fit=crop&auto=format",
    votes: 201, comments: 41, views: 3200,
    badges: ["Trending"]
  },
].map(a => ({ ...a, content: getMockArticleContent(a.id, a.title, a.category, a.author) }));

export const FEED: Article[] = [
  {
    id: 7, title: "Memahami Fenomena Korupsi Sistemik: Dari Akar Budaya hingga Solusi Struktural yang Nyata",
    summary: "Analisis tajam mengenai mengapa korupsi di negara kita tidak pernah benar-benar hilang meskipun telah dilakukan berbagai macam upaya pemberantasan oleh KPK.",
    category: "Politik & Hukum", author: "Hendra Wijaya",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=40&h=40&fit=crop&auto=format",
    time: "17 Juni 2026 | 8 menit lalu", readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=200&h=130&fit=crop&auto=format",
    votes: 312, comments: 87, shares: 12, views: 5200,
    badges: ["Terverifikasi", "Editor's Choice"]
  },
  {
    id: 8, title: "Krisis Identitas Generasi Milenial: Antara Tuntutan Tradisi dan Kebebasan Hidup Modern",
    summary: "Milenial berada di persimpangan jalan antara mempertahankan nilai luhur warisan orang tua atau sepenuhnya mengadopsi budaya hidup barat yang pragmatis.",
    category: "Sociocultural", author: "Maya Putri",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=40&h=40&fit=crop&auto=format",
    time: "17 Juni 2026 | 22 menit lalu", readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=200&h=130&fit=crop&auto=format",
    votes: 189, comments: 43, shares: 5, views: 3100,
  },
  {
    id: 9, title: "Cerita dari Dapur Nenek: Resep Rahasia yang Menghangatkan Jiwa dan Menyatukan Keluarga",
    summary: "Lebih dari sekadar takaran bumbu, masakan nenek menyimpan cerita masa lalu yang selalu berhasil mengumpulkan seluruh anggota keluarga di satu meja makan.",
    category: "Foodie", author: "Lestari Ningrum",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=40&h=40&fit=crop&auto=format",
    time: "17 Juni 2026 | 35 menit lalu", readTime: "3 min read",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&h=130&fit=crop&auto=format",
    votes: 95, comments: 19, shares: 2, views: 1200,
  },
  {
    id: 10, title: "Premier League vs Serie A: Analisis Mendalam Kualitas Sepak Bola Dua Liga Terbesar Eropa",
    summary: "Apakah kecepatan dan kekuatan fisik Liga Inggris masih lebih unggul dibandingkan dengan taktik pertahanan super rapat khas sepak bola Italia? Mari kita bedah rekor pertemuannya.",
    category: "Bola", author: "Fajar Nugroho",
    avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=40&h=40&fit=crop&auto=format",
    time: "17 Juni 2026 | 1 jam lalu", readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=200&h=130&fit=crop&auto=format",
    votes: 445, comments: 123, shares: 45, views: 8900,
    badges: ["Trending"]
  },
  {
    id: 11, title: "Puisi: Rindu yang Tak Terucap di Tepi Waktu yang Berlari Tanpa Pamit",
    summary: "Goresan kata demi kata tentang seseorang yang terpaksa merelakan cintanya pergi ditelan oleh kesibukan kehidupan modern kota besar.",
    category: "Puisi", author: "Anisa Maharani",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=40&h=40&fit=crop&auto=format",
    time: "17 Juni 2026 | 1 jam lalu", readTime: "2 min read",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=200&h=130&fit=crop&auto=format",
    votes: 234, comments: 56, shares: 18, views: 4300,
  },
  {
    id: 12, title: "Fintech dan Masa Depan Perbankan Indonesia: Disrupsi yang Mengubah Cara Mengelola Uang",
    summary: "Seberapa jauh penetrasi aplikasi keuangan digital di pelosok desa dan bagaimana bank konvensional merespons ancaman nyata yang ada di depan mata.",
    category: "Financial", author: "Bagas Pratama",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=40&h=40&fit=crop&auto=format",
    time: "17 Juni 2026 | 2 jam lalu", readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=200&h=130&fit=crop&auto=format",
    votes: 178, comments: 34, shares: 8, views: 2200,
    badges: ["Editor's Choice"]
  },
  {
    id: 13, title: "Remote Working: Produktivitas, Keseimbangan, dan Masa Depan Dunia Kerja yang Berubah",
    summary: "Mitos dan fakta tentang bekerja dari rumah. Benarkah produktivitas karyawan justru meningkat tanpa adanya pengawasan langsung dari atasan?",
    category: "Worklife", author: "Tania Susanto",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=40&h=40&fit=crop&auto=format",
    time: "17 Juni 2026 | 2 jam lalu", readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=200&h=130&fit=crop&auto=format",
    votes: 267, comments: 72, shares: 25, views: 5600,
  },
  {
    id: 14, title: "Cerpen: Surat Terakhir dari Kota yang Terlupakan dan Penuh Kenangan Masa Lalu",
    summary: "Kisah melankolis seorang pemuda yang menemukan setumpuk surat usang di loteng rumah neneknya yang akan segera digusur.",
    category: "Cerpen", author: "Rizky Amalia",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop&auto=format",
    time: "17 Juni 2026 | 3 jam lalu", readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=200&h=130&fit=crop&auto=format",
    votes: 143, comments: 28, shares: 12, views: 1800,
  },
  {
    id: 15, title: "Mengapa Anak Muda Indonesia Mulai Tertarik pada Pertanian Urban di Perkotaan",
    summary: "Bukan sekadar hobi musiman, bercocok tanam di lahan sempit kini menjadi gaya hidup sekaligus solusi ketahanan pangan bagi kaum urban.",
    category: "Green", author: "Surya Permana",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&auto=format",
    time: "17 Juni 2026 | 3 jam lalu", readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=200&h=130&fit=crop&auto=format",
    votes: 98, comments: 17, shares: 4, views: 1500,
  },
  {
    id: 16, title: "Wisata Kuliner Bandung: 10 Tempat Makan Instagramable yang Wajib Dikunjungi",
    summary: "Daftar kafe dan restoran paling hits di Kota Kembang yang tidak hanya menawarkan makanan lezat tapi juga spot foto yang estetis untuk media sosial Anda.",
    category: "Foodie", author: "Citra Dewi",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&auto=format",
    time: "17 Juni 2026 | 4 jam lalu", readTime: "3 min read",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=200&h=130&fit=crop&auto=format",
    votes: 203, comments: 38, shares: 32, views: 4100,
  },
  {
    id: 17, title: "Keindahan Tersembunyi Raja Ampat: Surga Bawah Laut yang Menakjubkan di Papua Barat",
    summary: "Panduan lengkap liburan hemat ala backpacker menjelajahi gugusan pulau karang nan eksotis di ujung timur Indonesia.",
    category: "Trip", author: "Bayu Nugroho",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&auto=format",
    time: "17 Juni 2026 | 5 jam lalu", readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=200&h=130&fit=crop&auto=format",
    votes: 356, comments: 89, shares: 67, views: 7800,
    badges: ["Trending"]
  },
  {
    id: 18, title: "Teknologi AI dalam Pendidikan: Peluang Besar atau Ancaman bagi Guru dan Siswa?",
    summary: "Menjawab kekhawatiran banyak pihak mengenai kecerdasan buatan yang berpotensi menggantikan peran pendidik di ruang kelas masa depan.",
    category: "Edu", author: "Wahyu Pratomo",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&auto=format",
    time: "17 Juni 2026 | 6 jam lalu", readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=200&h=130&fit=crop&auto=format",
    votes: 421, comments: 103, shares: 54, views: 6500,
    badges: ["Terverifikasi"]
  },
].map(a => ({ ...a, content: getMockArticleContent(a.id, a.title, a.category, a.author) }));

export const POPULAR_SIDEBAR: Article[] = [
  {
    id: 101, title: "Drama Pilkada 2026: Ketika Politik Uang Masih Jadi Senjata Ampuh",
    category: "Politik & Hukum", author: "Hendra Wijaya",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=40&h=40&fit=crop&auto=format",
    time: "5 jam lalu",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=80&h=60&fit=crop&auto=format",
    votes: 542, comments: 132, shares: 0, views: 15400,
  },
  {
    id: 102, title: "Bali Kini Punya Kereta Listrik: Apa Dampaknya bagi Pariwisata?",
    category: "Travel Story", author: "Sari Wulandari",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&auto=format",
    time: "7 jam lalu",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=80&h=60&fit=crop&auto=format",
    votes: 389, comments: 78, shares: 0, views: 12000,
  },
  {
    id: 103, title: "ChatGPT vs Gemini: Mana yang Lebih Cocok untuk Pelajar Indonesia?",
    category: "Techlife", author: "Doni Setiawan",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&auto=format",
    time: "9 jam lalu",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=80&h=60&fit=crop&auto=format",
    votes: 334, comments: 65, shares: 0, views: 9800,
  },
  {
    id: 104, title: "Resep Rendang Ibu: Warisan Kuliner yang Mengharumkan Nama Indonesia",
    category: "Foodie", author: "Fatimah Nasution",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&auto=format",
    time: "11 jam lalu",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=80&h=60&fit=crop&auto=format",
    votes: 287, comments: 54, shares: 0, views: 8500,
  },
  {
    id: 105, title: "Konser Coldplay di Jakarta: Ribuan Penonton Terpesona Sepanjang Malam",
    category: "Entertainment", author: "Kevin Hutabarat",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=40&h=40&fit=crop&auto=format",
    time: "13 jam lalu",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=80&h=60&fit=crop&auto=format",
    votes: 256, comments: 47, shares: 0, views: 7400,
  },
].map(a => ({ ...a, content: getMockArticleContent(a.id, a.title, a.category, a.author) }));

export const EVENTS: EventData[] = [
  {
    id: 1, title: "Festival Literasi Digital Kompasiana 2026",
    source: "TEMU KOMPASIANA", date: "20 Jun 2026 s/d 25 Jun 2026",
    location: "Gedung Kompas Gramedia, Jakarta",
    participants: 125,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=300&h=150&fit=crop&auto=format",
  },
  {
    id: 2, title: "Workshop Menulis Kreatif untuk Pemula Bersama Penulis Terbaik Indonesia",
    source: "KELAS KOMPASIANA", date: "22 Jun 2026",
    location: "Online (Zoom Meeting)",
    participants: 80,
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=300&h=150&fit=crop&auto=format",
  },
  {
    id: 3, title: "Webinar Nasional: Jurnalisme Warga di Era Kecerdasan Buatan",
    source: "K-TALK", date: "28 Jun 2026",
    location: "Online via YouTube Live",
    participants: 450,
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=300&h=150&fit=crop&auto=format",
  },
];

export const REPORT_OPTIONS = [
  "Ujaran Kebencian",
  "Berita Bohong / Hoaks",
  "Spam atau Penipuan",
  "Konten Dewasa",
  "Kekerasan",
  "Pelanggaran Privasi",
  "Lainnya",
];

export const CAT_COLORS: Record<string, string> = {
  Trip: "#2196F3", Sociocultural: "#FF9800", Lyfe: "#4CAF50",
  Diary: "#9C27B0", Green: "#2E7D32", Business: "#F44336",
  "Politik & Hukum": "#C62828", Foodie: "#F9A825", Bola: "#388E3C",
  Puisi: "#E91E63", Cerpen: "#E91E63", Financial: "#1565C0", Worklife: "#3F51B5",
  Techlife: "#00838F", Edu: "#6A1B9A", Entertainment: "#AD1457",
};

// ─── TYPES ───────────────────────────────────────────────────────────────────

export interface AuthorStats {
  articlesCount: number;
  joinedYear: number;
  topics: string[];
}

export interface Article {
  id: number;
  title: string;
  summary?: string;
  category: string;
  author: string;
  avatar: string;
  time: string;
  readTime?: string;
  image: string;
  votes: number;
  comments: number;
  shares?: number;
  views?: number;
  badges?: string[];
  content?: string;
  tldr?: string[];
  authorStats?: AuthorStats;
  references?: string[];
  tableOfContents?: string[];
}

export interface EventData {
  id: number;
  title: string;
  source: string;
  date: string;
  location?: string;
  participants?: number;
  image: string;
}

export function generateCategoryArticles(categoryName: string, count: number = 12): Article[] {
  const articles: Article[] = [];
  const baseTitle = `Berita Terbaru Seputar ${categoryName}`;
  const authors = ["Budi Santoso", "Siti Aminah", "Andi Wijaya", "Dewi Lestari", "Reza Rahardian"];
  
  for (let i = 0; i < count; i++) {
    const id = 1000 + i + Math.floor(Math.random() * 1000);
    articles.push({
      id,
      title: `${baseTitle} - Bagian ${i + 1}: Kupas Tuntas Isu Terkini yang Menarik Perhatian Publik`,
      summary: `Ini adalah ringkasan singkat untuk artikel kategori ${categoryName}. Artikel ini akan membahas lebih dalam mengenai berbagai aspek penting yang patut diketahui.`,
      category: categoryName,
      author: authors[i % authors.length],
      avatar: `https://picsum.photos/seed/author${id}/40/40`,
      time: `${i + 1} jam lalu`,
      readTime: `${Math.floor(Math.random() * 5) + 3} menit baca`,
      image: `https://picsum.photos/seed/cat${categoryName.replace(/\s+/g, '')}${i}/400/220`,
      votes: Math.floor(Math.random() * 500),
      comments: Math.floor(Math.random() * 100),
      views: Math.floor(Math.random() * 5000),
      content: getMockArticleContent(id, `${baseTitle} - Bagian ${i + 1}`, categoryName, authors[i % authors.length])
    });
  }
  return articles;
}
