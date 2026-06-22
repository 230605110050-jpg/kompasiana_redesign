import fs from 'fs';

const customContents = {
  1: `# Menjelajahi Keindahan Wengen

Swiss selalu identik dengan pemandangan pegunungan yang menakjubkan, dan Desa Wengen tidak terkecuali. Berada di ketinggian 1.274 meter di atas permukaan laut, desa ini menawarkan ketenangan yang jarang ditemukan di kota besar.

### Tanpa Kendaraan Bermotor
Salah satu keunikan utama Wengen adalah larangan penggunaan kendaraan bermotor. Udara di sini sangat segar dan bebas dari polusi. Para wisatawan biasanya berjalan kaki atau menggunakan kereta pegunungan untuk menikmati lanskap Alpen.

* Udara bersih dan segar
* Pemandangan gunung Jungfrau yang ikonis
* Suasana desa tradisional Swiss

### Aktivitas Musim Dingin dan Panas
Di musim dingin, Wengen menjadi surga bagi para pemain ski. Sedangkan di musim panas, desa ini menjelma menjadi rute pendakian yang dipenuhi hamparan bunga liar berwarna-warni.`,

  2: `# Kebijakan Sosial Baru: Harapan atau Sekadar Retorika?

Baru-baru ini, pemerintah meluncurkan kebijakan sosial terbaru yang ditujukan untuk masyarakat kelas menengah ke bawah. Namun, pertanyaannya, apakah kebijakan ini benar-benar menyentuh akar masalah?

### Kesenjangan Data di Lapangan
Banyak penerima bantuan yang merasa pendataan masih jauh dari kata akurat. Beberapa keluarga yang benar-benar membutuhkan justru terlewat dari daftar penerima manfaat. 

> "Kami hanya berharap pendataan dilakukan secara transparan dan melibatkan perangkat desa," ujar salah satu warga.

### Tantangan Birokrasi
Selain data, birokrasi yang panjang sering kali membuat penyaluran bantuan menjadi terlambat. Evaluasi menyeluruh sangat diperlukan agar kebijakan sosial ini tidak sekadar menjadi janji manis di atas kertas.`,

  3: `# Transformasi Digital dan Ketergantungan Urban

Kehidupan di kota besar kini tidak bisa dipisahkan dari layar gawai. Mulai dari memesan makanan, transportasi, hingga bekerja, semuanya dilakukan secara digital.

### Kemudahan yang Membuai
Tak dapat dimungkiri, digitalisasi membuat hidup kita jauh lebih praktis. Waktu yang biasanya terbuang di jalan kini bisa dihemat berkat aplikasi layanan *on-demand*. Namun, ada harga yang harus dibayar.

* Kurangnya interaksi sosial tatap muka.
* Meningkatnya risiko stres digital (screen fatigue).
* Ketergantungan pada koneksi internet.

### Mencari Keseimbangan (Digital Detox)
Psikolog menyarankan pentingnya *digital detox*—waktu khusus di mana kita secara sadar menjauhkan diri dari perangkat elektronik untuk kembali terhubung dengan diri sendiri dan alam sekitar.`,

  4: `# Menyusuri Jejak Sejarah Kota Tua Jakarta

Kawasan Kota Tua Jakarta bukan sekadar deretan gedung peninggalan Belanda, melainkan saksi bisu perjalanan panjang sejarah ibu kota.

### Pesona Arsitektur Kolonial
Gedung-gedung seperti Museum Fatahillah dan Museum Bank Indonesia masih berdiri kokoh dengan arsitektur Eropa klasik. Berjalan di pelatarannya seolah membawa kita kembali ke era Batavia.

### Spot Menarik yang Jarang Terjamah
Selain alun-alun utama, banyak lorong kecil dan kafe berkonsep *vintage* yang menawarkan suasana tenang. Menyeruput kopi sambil melihat lalu lalang sepeda ontel menjadi pengalaman yang tak terlupakan di akhir pekan.`,

  5: `# Investasi Hijau: Peluang Bisnis Masa Depan

Di tengah ancaman perubahan iklim, tren investasi kini mulai bergeser ke sektor-sektor yang lebih ramah lingkungan, atau yang sering disebut sebagai *Green Investment*.

### Mengapa Harus Investasi Hijau?
Berinvestasi di energi terbarukan, pengelolaan limbah, atau teknologi ramah lingkungan bukan hanya soal menyelamatkan bumi, tapi juga memiliki prospek keuntungan jangka panjang yang sangat menjanjikan.

* Tren konsumen yang semakin peduli lingkungan.
* Dukungan kebijakan pemerintah (insentif pajak).
* Skalabilitas bisnis yang *sustainable*.

Sudah saatnya investor pemula memelajari instrumen seperti obligasi hijau (green bonds) dan saham perusahaan berprinsip ESG (Environmental, Social, and Governance).`,

  6: `# Startup Indonesia di Kancah Global

Masa bulan madu ekosistem startup telah usai. Kini, startup Indonesia dihadapkan pada tantangan nyata: bagaimana bertahan hidup dan meraih profit di pasar global.

### Era "Tech Winter"
Banyak perusahaan rintisan yang terpaksa melakukan efisiensi besar-besaran. Investor kini lebih kritis dan menuntut jalan menuju profitabilitas yang jelas, bukan sekadar *growth* atau bakar uang.

### Strategi Bertahan
Startup yang mampu beradaptasi adalah mereka yang memiliki fundamental bisnis yang kuat dan solusi yang benar-benar memecahkan masalah pengguna. Inovasi produk dan efisiensi operasional menjadi kunci utama di era disrupsi ini.`,

  7: `# Fenomena Korupsi Sistemik: Akar dan Solusinya

Korupsi tampaknya masih menjadi penyakit kronis yang sulit disembuhkan. Operasi Tangkap Tangan (OTT) yang sering dilakukan nyatanya belum mampu memberikan efek jera yang signifikan.

### Akar Budaya atau Lemahnya Sistem?
Banyak ahli berpendapat bahwa korupsi bukan sekadar masalah moral individu, melainkan karena adanya celah dalam sistem birokrasi yang memungkinkan terjadinya penyimpangan. 

> "Sistem yang buruk dapat membuat orang baik menjadi jahat."

### Perbaikan Sistem Secara Menyeluruh
Digitalisasi layanan publik, transparansi anggaran, serta penguatan lembaga pengawas adalah langkah krusial. Selain itu, penegakan hukum tanpa pandang bulu mutlak diperlukan untuk memutus rantai korupsi ini.`,

  8: `# Krisis Identitas Generasi Milenial

Generasi milenial sering kali terjebak di antara dua dunia: tuntutan dari generasi sebelumnya untuk mengikuti jalur hidup tradisional, dan kebebasan berekspresi ala dunia modern.

### Tekanan Finansial dan Sosial
Membeli rumah di usia 30-an kini terasa seperti mimpi yang sulit digapai. Sementara di media sosial, mereka dihadapkan pada standar kesuksesan yang sering kali tidak realistis.

### Merajut Makna Sukses Sendiri
Alih-alih mengikuti standar orang lain, banyak milenial kini mulai mendefinisikan ulang makna "sukses". Keseimbangan kehidupan kerja (*work-life balance*) dan kesehatan mental kini jauh lebih diprioritaskan ketimbang jabatan fiktif.`,

  9: `# Cerita dari Dapur Nenek: Resep Rahasia Keluarga

Tidak ada restoran bintang lima yang bisa mengalahkan cita rasa masakan rumahan buatan nenek. Di balik setiap suapan, ada memori dan cinta yang tak ternilai harganya.

### Bumbu Rahasia: Kesabaran
Masakan tradisional menuntut proses yang panjang. Mulai dari menumbuk bumbu dengan cobek, hingga merebus daging berjam-jam menggunakan api kecil. Proses inilah yang membuat rasanya begitu kaya.

Masakan nenek mengajarkan kita bahwa sesuatu yang berharga selalu membutuhkan waktu dan dedikasi. Mari lestarikan resep-resep warisan ini sebelum hilang ditelan zaman.`,

  10: `# Premier League vs Serie A: Siapa Lebih Baik?

Perdebatan mengenai liga mana yang terbaik di dunia tidak pernah ada habisnya. Namun, jika kita membandingkan Premier League (Inggris) dan Serie A (Italia), ada perbedaan filosofi yang sangat mencolok.

### Intensitas Fisik vs Taktik Jenius
Premier League dikenal dengan permainan *kick and rush*, tempo yang sangat cepat, dan duel fisik yang intens. Di sisi lain, Serie A adalah surga bagi para pecinta taktik. 

* **Premier League**: Hiburan maksimal dengan banyak gol dan kejutan.
* **Serie A**: Permainan catur di atas lapangan hijau dengan pertahanan solid (Catenaccio).

Keduanya memiliki daya tariknya masing-masing, tergantung pada preferensi gaya bermain yang Anda nikmati.`,

  11: `# Puisi: Rindu yang Tak Terucap

Di sudut kota yang kian bising,
Aku merangkai sepi menjadi bait-bait tak bersuara.
Waktu berlari tanpa pernah pamit,
Meninggalkan bayangmu yang memudar di ujung jalan.

### Di Tepi Waktu
Kita pernah berjanji pada senja yang sama,
Namun kini, langkah kita berbelok di persimpangan yang berbeda.
Rindu ini tak pernah terucap, 
Hanya tertahan di kerongkongan, menjelma menjadi doa di sepertiga malam.`,

  12: `# Fintech dan Masa Depan Perbankan Indonesia

Kehadiran aplikasi keuangan digital (fintech) telah merombak lanskap perbankan secara drastis. Masyarakat kini bisa meminjam uang, berinvestasi, dan mentransfer dana hanya dalam hitungan detik.

### Inklusi Keuangan di Pelosok
Fintech berhasil menjangkau masyarakat *unbanked* di daerah terpencil yang selama ini sulit diakses oleh bank konvensional. Syarat yang mudah dan proses cepat menjadi keunggulan utama.

### Bank Konvensional Harus Berinovasi
Ancaman ini membuat bank konvensional harus segera berbenah. Transformasi digital menjadi bank digital adalah langkah mutlak jika mereka tidak ingin tertinggal dan ditinggalkan nasabahnya.`,

  13: `# Remote Working: Produktivitas dan Keseimbangan

Bekerja dari rumah atau *remote working* dulunya dianggap sebagai kemewahan, namun kini telah menjadi standar baru bagi banyak perusahaan.

### Benarkah Lebih Produktif?
Banyak studi menunjukkan bahwa karyawan yang bekerja secara remote memiliki tingkat produktivitas yang lebih tinggi. Mereka tidak perlu menghabiskan waktu berjam-jam terjebak kemacetan.

Namun, tantangan terbesarnya adalah mengaburnya batas antara waktu kerja dan waktu istirahat. Penting bagi pekerja remote untuk memiliki disiplin waktu yang ketat agar tidak mengalami *burnout*.`,

  14: `# Cerpen: Surat Terakhir dari Kota Kenangan

Koper cokelat itu sudah usang, tergeletak di sudut loteng berdebu. Saat aku membukanya, aroma kertas tua langsung menyeruak, membawa kembali memori puluhan tahun silam.

### Tulisan Tangan yang Pudar
Di dalamnya terdapat tumpukan surat yang diikat dengan pita pudar. Itu adalah surat-surat dari kakek untuk nenek saat mereka terpisah oleh jarak di masa pergolakan.

Membaca baris demi baris, aku menyadari bahwa cinta mereka begitu sederhana namun sangat kuat. Kota ini mungkin akan segera berubah wajah karena penggusuran, tapi kenangan dalam surat ini akan abadi.`,

  15: `# Anak Muda dan Tren Pertanian Urban

Lahan pertanian di desa mungkin semakin menyusut, namun semangat bercocok tanam justru tumbuh subur di tengah kota berkat inovasi *urban farming*.

### Solusi Ketahanan Pangan
Anak muda kini menyulap atap rumah, balkon apartemen, hingga lahan kosong di gang sempit menjadi kebun hidroponik. Sayuran seperti selada, pakcoy, hingga tomat ceri bisa dipanen sendiri.

* Bebas pestisida kimia.
* Mengurangi jejak karbon.
* Menjadi hobi yang menenangkan (therapeutic).

Lebih dari sekadar tren, ini adalah langkah kecil untuk mencapai kemandirian pangan di tingkat rumah tangga.`,

  16: `# Wisata Kuliner Bandung: 10 Tempat Makan Hits

Bandung tidak pernah kehabisan cara untuk memanjakan perut dan mata. Kota Kembang ini selalu dipenuhi inovasi kuliner dengan tempat yang sangat *instagramable*.

### Rekomendasi Tempat
Mulai dari kafe berkonsep alam di kawasan Dago Atas yang menawarkan pemandangan lampu kota di malam hari, hingga kedai kopi minimalis ala Jepang di pusat kota.

Jangan lupa untuk mencicipi jajanan legendaris seperti batagor dan seblak yang kini banyak dimodifikasi dengan berbagai *topping* premium. Siapkan kamera dan perut kosong Anda!`,

  17: `# Keindahan Tersembunyi Raja Ampat

Gugusan pulau karang yang menyembul dari laut toska nan jernih menjadikan Raja Ampat sebagai salah satu destinasi wisata paling menakjubkan di dunia.

### Surga Bawah Laut
Bagi para penyelam, Raja Ampat adalah surga. Keanekaragaman hayati lautnya tidak ada tandingannya. Anda bisa berenang bersama pari manta raksasa, hiu karang, dan ribuan ikan hias berwarna-warni.

Meski biaya perjalanannya cukup menguras kantong, pemandangan dan pengalaman yang ditawarkan sangat sepadan. Ini adalah kepingan surga yang jatuh ke ujung timur Indonesia.`,

  18: `# Teknologi AI dalam Pendidikan

Kecerdasan Buatan (AI) kini telah merambah ruang kelas. Banyak yang khawatir bahwa peran guru akan tergantikan oleh robot dan algoritma.

### Alat Bantu, Bukan Pengganti
Faktanya, AI sangat potensial untuk dijadikan sebagai asisten guru. AI dapat membantu dalam menilai tugas secara otomatis, menyusun kurikulum personalisasi, dan memberikan umpan balik cepat kepada siswa.

Namun, sentuhan empati, motivasi, dan pendidikan karakter tetap menjadi domain manusia yang tidak akan pernah bisa direplikasi oleh mesin canggih sekalipun.`,

  101: `# Drama Pilkada 2026: Politik Uang Masih Merajalela

Pesta demokrasi tingkat daerah kembali diwarnai oleh isu klasik: politik uang. Meskipun berbagai kampanye anti-serangan fajar digencarkan, praktik ini tampaknya masih menjadi senjata pamungkas.

### Pendidikan Politik yang Kurang
Masyarakat di tingkat akar rumput sering kali memandang pemilu sekadar sebagai momentum untuk mendapatkan imbalan instan. Ini adalah sinyal bahwa pendidikan politik kita masih jauh dari kata berhasil.

Pengawasan ketat dari Bawaslu saja tidak cukup; dibutuhkan kesadaran kolektif dari masyarakat untuk menolak suap demi masa depan daerah yang lebih baik.`,

  102: `# Kereta Listrik Bali: Babak Baru Transportasi Pulau Dewata

Untuk mengatasi kemacetan parah yang sering melanda kawasan wisata selatan, pemerintah akhirnya merealisasikan proyek kereta listrik (LRT) di Bali.

### Harapan dan Kekhawatiran
Di satu sisi, ini adalah solusi transportasi ramah lingkungan yang sangat dinantikan. Wisatawan bisa bepergian dari bandara ke Seminyak atau Canggu tanpa harus terjebak macet berjam-jam.

Namun di sisi lain, ada kekhawatiran terkait dampak konstruksi terhadap kelestarian budaya dan tata ruang tradisional Bali. Proyek ini harus dieksekusi dengan sangat hati-hati.`,

  103: `# ChatGPT vs Gemini: Mana yang Terbaik untuk Pelajar?

Kehadiran chatbot AI telah mengubah cara pelajar mengerjakan tugas dan mencari informasi. Dua raksasa yang mendominasi saat ini adalah ChatGPT dari OpenAI dan Gemini dari Google.

### Perbandingan Fitur
* **ChatGPT**: Unggul dalam penalaran kompleks, penulisan esai terstruktur, dan logika pemograman.
* **Gemini**: Terintegrasi kuat dengan ekosistem Google (Docs, Gmail) dan mampu mengakses informasi internet secara *real-time* dengan sangat cepat.

Pelajar sebaiknya bijak menggunakan keduanya sebagai alat bantu pemahaman (*tutor*), bukan sekadar alat *copy-paste* untuk memanipulasi tugas.`,

  104: `# Resep Rendang Ibu: Warisan Kuliner Nusantara

Rendang telah diakui sebagai salah satu makanan terlezat di dunia. Namun, rendang paling enak tetaplah rendang buatan ibu di rumah.

### Filosofi Memasak Rendang
Memasak rendang bukan sekadar mencampur daging dan santan. Proses karamelisasi yang memakan waktu berjam-jam mengajarkan filosofi kesabaran dan keuletan budaya Minangkabau.

Setiap keluarga biasanya memiliki rahasia racikan bumbu tersendiri yang diwariskan turun-temurun, membuat cita rasa rendang di setiap rumah menjadi unik dan tak tergantikan.`,

  105: `# Konser Coldplay di Jakarta: Malam yang Magis

Stadion Utama Gelora Bung Karno bergemuruh saat puluhan ribu gelang Xyloband menyala serentak, mewarnai malam Jakarta dengan cahaya warna-warni yang magis.

### Tata Panggung Spektakuler
Coldplay tidak hanya menyajikan musik, tetapi sebuah pengalaman visual yang luar biasa. Pesan tentang kelestarian lingkungan dan inklusivitas sangat kental disuarakan sepanjang konser.

Momen puncak saat lagu *Fix You* dan *A Sky Full of Stars* dinyanyikan bersama-sama menjadi memori tak terlupakan bagi semua penggemar yang hadir malam itu.`
};

// Read mockData.ts
const pathMock = 'd:\\KULIAH\\KULIAH SMESTER 6\\kompasiana\\src\\app\\data\\mockData.ts';
let content = fs.readFileSync(pathMock, 'utf8');

// Step 1: Remove the ARTICLE_CONTENT_MOCK definition
// It starts with 'export const ARTICLE_CONTENT_MOCK = `' and ends with '`;'
const regexMockDef = /export const ARTICLE_CONTENT_MOCK = `[\s\S]*?`;/g;
content = content.replace(regexMockDef, '');

// Step 2: Inject the fallback function at the top of the file
const functionStr = `
export function getMockArticleContent(id: number, title: string, category: string, author: string): string {
  const customContents: Record<number, string> = ${JSON.stringify(customContents, null, 2)};
  
  if (customContents[id]) {
    return customContents[id];
  }

  return "# " + title + "\\n\\nDitulis oleh **" + author + "** | Kategori: *" + category + "*\\n\\nTopik ini menarik untuk dikupas lebih dalam. Seiring berjalannya waktu, berbagai fenomena baru bermunculan dan memaksa kita untuk terus beradaptasi.\\n\\n### Mengapa Ini Penting?\\n\\nPemahaman yang mendalam tentang hal ini akan membantu kita dalam mengambil keputusan yang lebih baik di masa depan. Selalu ada ruang untuk belajar dan berkembang dari setiap peristiwa yang terjadi di sekitar kita.\\n";
}
`;

// Insert after the first few imports or variables. Let's just put it after TICKER.
const tickerRegex = /(export const TICKER = \[[\s\S]*?\];)/;
content = content.replace(tickerRegex, `$1\n\n${functionStr}`);

// Step 3: Replace HERO content assignment
// from `content: ARTICLE_CONTENT_MOCK,` to `content: getMockArticleContent(1, "Menjelajahi Keindahan Wengen...", "Trip", "Rahmat Hidayat"),`
content = content.replace(/content:\s*ARTICLE_CONTENT_MOCK,/g, 'content: getMockArticleContent(1, "Menjelajahi Keindahan Wengen: Desa Alpine Swiss yang Memukau di Ketinggian 1.274 Meter dari Permukaan Laut", "Trip", "Rahmat Hidayat"),');

// Step 4: Replace .map(...) for arrays
// from `.map(a => ({ ...a, content: ARTICLE_CONTENT_MOCK }));` to `.map(a => ({ ...a, content: getMockArticleContent(a.id, a.title, a.category, a.author) }));`
content = content.replace(/\.map\(a => \(\{ \.\.\.a, content: ARTICLE_CONTENT_MOCK \}\)\);/g, '.map(a => ({ ...a, content: getMockArticleContent(a.id, a.title, a.category, a.author) }));');

fs.writeFileSync(pathMock, content, 'utf8');
console.log('Successfully updated mockData.ts with unique contents');
