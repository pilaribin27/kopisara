export type Plant = {
  slug: string;
  name: string;
  scientificName: string;
  otherNames: string;
  tags: string[];
  description: string;
  usage: string;
  safety: string;
  evidence: string;
};

export type Spot = {
  slug: string;
  name: string;
  category: string;
  latitude: number;
  longitude: number;
  shortDescription: string;
  safetyNote: string;
  gmapsLink?: string;
  imageUrl?: string;
  logoUrl?: string;
  approximate?: boolean;
};

export type CampSection = { slug: string; title: string; content: string };
export type MapZone = { slug: string; name: string; category: "coffee" | "bamboo"; imageUrl: string; description: string; approximate: true };
export type GalleryItem = { title: string; caption: string; imageUrl?: string; status: "segera-hadir"; kind: "foto" | "live-report" | "after-movie" };

export const socialLinks = [
  { name: "TikTok", url: "https://www.tiktok.com/@wisata.pilaribin27" },
  { name: "Instagram", url: "https://www.instagram.com/wisata.pilaribin27" },
  { name: "YouTube", url: "https://youtube.com/@wisata.pilaribin27" },
];

export const plantImageBySlug: Record<string, string> = {
  babandotan: "/images/tanaman/babandotan.webp",
  "bayam-duri": "/images/tanaman/bayamduri.webp",
  hangasa: "/images/tanaman/hangasa.webp",
  sente: "/images/tanaman/sente.webp",
  binahong: "/images/tanaman/binahong.webp",
  sembung: "/images/tanaman/sembung.webp",
  kecombrang: "/images/tanaman/kecombrang.webp",
  nanangkaan: "/images/tanaman/nanangkaan.webp",
  "cocor-bebek": "/images/tanaman/cocorbebek.webp",
  "putri-malu": "/images/tanaman/putrimalu.webp",
  calincing: "/images/tanaman/calincing.webp",
  salam: "/images/tanaman/salam.webp",
};

export const localPlants: Plant[] = [
  { slug: "babandotan", name: "Babandotan", scientificName: "Ageratum conyzoides", otherNames: "Rumput liar", tags: ["Luka luar"], description: "Mini book SEHATARA mencatat penggunaan tradisional babandotan untuk luka ringan. Kandungan dan aktivitasnya masih banyak diteliti pada hewan uji.", usage: "Buku mencatat pemakaian tradisional daun yang ditumbuk untuk pemakaian luar. Informasi ini bukan panduan dosis atau pengganti perawatan luka.", safety: "Bersihkan luka. Jangan gunakan pada luka dalam, bernanah, atau luka yang sulit sembuh. Luka pada penderita diabetes perlu diperiksa tenaga kesehatan.", evidence: "Terutama praklinis; bukti klinis pada manusia masih terbatas." },
  { slug: "bayam-duri", name: "Bayam duri", scientificName: "Amaranthus spinosus L.", otherNames: "Bayam berduri", tags: ["Luka", "Peradangan kulit"], description: "Bayam duri secara tradisional dimanfaatkan untuk keluhan kulit. Mini book melaporkan aktivitas antiinflamasi ekstraknya pada penelitian hewan.", usage: "Daun dan akar disebut dalam penggunaan tradisional. Penelitian yang dirujuk tidak menetapkan panduan pengobatan mandiri untuk manusia.", safety: "Batangnya berduri. Bukti yang dibahas terutama berasal dari penelitian hewan; luka berat atau tidak kunjung sembuh perlu diperiksa tenaga kesehatan.", evidence: "Penelitian praklinis; belum cukup untuk memastikan manfaat klinis." },
  { slug: "hangasa", name: "Hangasa", scientificName: "Amomum maximum Roxb.", otherNames: "Amomum dealbatum Roxb.", tags: ["Diare", "Sariawan", "Demam"], description: "Di beberapa daerah hangasa digunakan secara tradisional untuk diare, sariawan, dan demam. Sebagian temuan yang dirujuk berasal dari penelitian laboratorium.", usage: "Mini book menyebut buah matang sebagai bahan pangan dan mencatat cara pemanfaatan tradisional di sejumlah daerah.", safety: "Manfaat obatnya belum banyak diuji pada manusia. Saat diare, utamakan cairan atau oralit. Cari bantuan medis bila diare berat, berdarah, disertai demam tinggi, atau menyebabkan lemas.", evidence: "Pengetahuan tradisional dan penelitian laboratorium; bukti manusia terbatas." },
  { slug: "sente", name: "Sente", scientificName: "Alocasia macrorrhizos", otherNames: "Talas sente", tags: ["Bisul"], description: "Sente masih satu keluarga dengan talas dan dicatat dalam mini book sebagai tanaman yang digunakan masyarakat untuk bisul.", usage: "Penggunaan tradisional yang diceritakan dalam buku adalah pemakaian luar pada bagian yang sakit.", safety: "Sente dapat menyebabkan gatal dan rasa panas pada kulit, mulut, atau tenggorokan. Jangan dimakan mentah; umbi harus dimasak matang. Hentikan pemakaian dan bilas bila terasa iritasi.", evidence: "Informasi penggunaan tradisional; efektivitas klinis belum dipastikan." },
  { slug: "binahong", name: "Binahong", scientificName: "Anredera cordifolia (Ten.) Steenis", otherNames: "Gendola", tags: ["Hipertensi", "Luka"], description: "Binahong dikenal sebagai tanaman rambat. Mini book mengulas penggunaan tradisional serta penelitian praklinis terkait luka dan tekanan darah.", usage: "Buku mendokumentasikan beberapa cara tradisional, tetapi tidak menetapkan dosis pengobatan yang terbukti aman dan efektif.", safety: "Jangan mengganti atau menghentikan obat hipertensi. Konsultasikan dengan dokter sebelum mengonsumsi herbal bersama obat, terutama saat hamil, menyusui, atau dalam masa pemulihan persalinan.", evidence: "Sebagian besar bukti masih praklinis; bukan pengganti terapi medis." },
  { slug: "sembung", name: "Sembung", scientificName: "Blumea balsamifera (L.) DC.", otherNames: "Sembung utan", tags: ["Batu saluran kemih", "Peradangan", "Luka"], description: "Sembung adalah perdu aromatik. Mini book merangkum penelitian terbatas mengenai aktivitas antiinflamasi serta penggunaan pada kondisi tertentu.", usage: "Buku menyebut penggunaan dalam studi dan pemanfaatan tradisional, tetapi tidak memberikan dosis rebusan standar untuk pengobatan mandiri.", safety: "Sebagian besar bukti masih praklinis. Konsultasikan penggunaan herbal dengan tenaga kesehatan, khususnya bila memiliki gangguan ginjal atau sedang menjalani pengobatan.", evidence: "Bukti klinis terbatas; beberapa penggunaan diteliti dengan pengawasan medis." },
  { slug: "kecombrang", name: "Kecombrang", scientificName: "Etlingera elatior (Jack) R.M. Sm.", otherNames: "Honje", tags: ["Bahan pangan", "Antioksidan"], description: "Kecombrang dikenal sebagai bahan pangan. Aktivitas antioksidan dan antimikroba yang dibahas dalam mini book terutama berasal dari penelitian laboratorium.", usage: "Bunga kecombrang dapat digunakan sebagai bahan masakan setelah dicuci dan diolah sebagai pangan.", safety: "Temuan laboratorium tidak membuktikan bahwa kecombrang dapat mengobati infeksi atau penyakit pada manusia. Jangan gunakan ekstrak uji laboratorium sebagai dosis konsumsi.", evidence: "Aktivitas yang dibahas masih praklinis; manfaat klinis belum dipastikan." },
  { slug: "nanangkaan", name: "Nanangkaan", scientificName: "Euphorbia hirta L.", otherNames: "Patikan kebo", tags: ["Diare", "Luka"], description: "Nanangkaan adalah tanaman kecil yang mengeluarkan getah putih. Mini book merangkum potensi antidiare dan penyembuhan luka dari penelitian praklinis.", usage: "Cara ekstraksi dalam studi pada hewan bukan panduan penggunaan bagi manusia.", safety: "Getah putih dapat mengiritasi. Jangan mengoleskan getah atau ekstrak mentah pada luka. Penggunaannya tidak boleh menggantikan perawatan medis.", evidence: "Penelitian laboratorium dan hewan; efektivitas manusia belum dipastikan." },
  { slug: "cocor-bebek", name: "Cocor bebek", scientificName: "Kalanchoe pinnata (Lam.) Pers.", otherNames: "Buntiris", tags: ["Luka", "Demam", "Peradangan"], description: "Cocor bebek memiliki daun tebal yang dapat menghasilkan tunas di tepinya. Mini book membahas sejumlah aktivitas dari penelitian praklinis.", usage: "Cara ekstrak dan gel pada mini book adalah metode penelitian, bukan petunjuk dosis untuk manusia.", safety: "Ekstrak atau rebusan oral tanpa pengawasan medis tidak dianjurkan. Kandungan bufadienolida berpotensi berdampak pada jantung.", evidence: "Sebagian besar bukti berasal dari laboratorium dan hewan." },
  { slug: "putri-malu", name: "Putri malu", scientificName: "Mimosa pudica L.", otherNames: "Jukut riwet", tags: ["Luka", "Diare"], description: "Daun putri malu menutup ketika disentuh. Mini book merangkum potensi penggunaan dari penelitian praklinis, termasuk pada hewan.", usage: "Metode ekstrak dan dosis yang dicantumkan dalam penelitian hewan bukan panduan penggunaan untuk manusia.", safety: "Belum tersedia dosis yang terbukti aman dan efektif untuk pengobatan manusia. Jangan menggunakan rebusan atau ekstrak sebagai obat tanpa konsultasi tenaga kesehatan.", evidence: "Penelitian praklinis; perlu penelitian klinis lebih lanjut." },
  { slug: "calincing", name: "Calincing", scientificName: "Oxalis barrelieri L.", otherNames: "Cacalincingan, belimbing tanah", tags: ["Antibakteri", "Diare"], description: "Calincing adalah herba kecil dengan daun terdiri atas tiga anak daun. Aktivitas yang dirangkum dalam mini book bersumber dari penelitian laboratorium dan hewan.", usage: "Konsentrasi ekstrak dalam penelitian bukan takaran konsumsi atau pengobatan mandiri.", safety: "Manfaat klinis pada manusia belum terbukti. Penggunaan ekstrak untuk mengobati luka atau diare tidak dianjurkan tanpa pengawasan tenaga kesehatan.", evidence: "Penelitian laboratorium dan hewan; bukti klinis belum memadai." },
  { slug: "salam", name: "Salam", scientificName: "Syzygium polyanthum (Wight) Walp.", otherNames: "Daun salam", tags: ["Hipertensi", "Diabetes", "Bahan pangan"], description: "Daun salam lazim digunakan sebagai bumbu. Mini book juga merangkum penelitian tentang potensi tekanan darah dan kadar gula.", usage: "Takaran dalam studi yang dirujuk merupakan protokol penelitian dan bukan dosis pengobatan standar untuk masyarakat umum.", safety: "Jangan mengganti obat hipertensi atau diabetes dengan daun salam. Bicarakan penggunaan rutin bersama tenaga kesehatan, terutama bila sedang memakai obat.", evidence: "Ada penelitian pada manusia yang dirujuk, tetapi takaran penelitian bukan standar pengobatan." },
];

export const localSpots: Spot[] = [
  { slug: "curug-cigadog", name: "Curug Cigadog", category: "daya-tarik", latitude: -7.308251928979079, longitude: 107.99567866754055, shortDescription: "Curug Cigadog berada di sisi barat jalur utama. Pin dan jalur mengikuti digitasi peta rujukan dan masih perlu verifikasi lapangan.", safetyNote: "Periksa kondisi jalur dan debit air bersama pengelola sebelum menuju curug.", imageUrl: "/images/spot/curug.webp", approximate: true },
  { slug: "kebun-kopi", name: "Kebun Kopi", category: "zonasi", latitude: -7.31265, longitude: 107.99765, shortDescription: "Area kebun kopi; batas pada peta merupakan digitasi perkiraan dari screenshot.", safetyNote: "Hormati tanaman dan batas lahan.", imageUrl: "/images/spot/kopi.webp", approximate: true },
  { slug: "pasir-halang", name: "Pasir Halang", category: "daya-tarik", latitude: -7.3174, longitude: 108.00075, shortDescription: "Area masuk jalur Pasir Halang; penempatan titik ini perkiraan dari screenshot.", safetyNote: "Ikuti jalur utama dan petunjuk pengelola.", imageUrl: "/images/spot/pasirhalang.webp", approximate: true },
  { slug: "hutan-bambu", name: "Hutan Bambu dan Rotan", category: "zonasi", latitude: -7.3001, longitude: 108.00005, shortDescription: "Area hutan bambu dan rotan; batas pada peta merupakan digitasi perkiraan dari screenshot.", safetyNote: "Jangan memotong atau merusak vegetasi.", imageUrl: "/images/spot/bambu.webp", approximate: true },
  { slug: "pilaribin27", name: "pilaribin27", category: "camping", latitude: -7.30475790832521, longitude: 108.000791816525, shortDescription: "Area camping ground utama. Logo Pilar Ibin 27 dipakai sebagai identitas spot.", safetyNote: "Pastikan izin dan kondisi lokasi kepada pengelola sebelum berkemah.", gmapsLink: "https://www.google.com/maps?q=-7.30475790832521,108.000791816525", imageUrl: "/images/spot/pilar.webp", logoUrl: "/branding/pilaribin27.webp" },
  { slug: "ibin", name: "Ibin", category: "daya-tarik", latitude: -7.30762102417045, longitude: 107.998220458713, shortDescription: "Titik Ibin yang tercatat pada peta kawasan Bukit Pasir Halang.", safetyNote: "Ikuti kondisi jalur dan arahan pengelola setempat.", gmapsLink: "https://www.google.com/maps?q=-7.30762102417045,107.998220458713", imageUrl: "/images/spot/ibin.webp" },
];

export const localZones: MapZone[] = [
  { slug: "kebun-kopi-1", name: "Kebun Kopi · Area 1", category: "coffee", imageUrl: "/images/spot/kopi.webp", description: "Batas Area 1 didigitasi secara perkiraan dari peta rujukan.", approximate: true },
  { slug: "kebun-kopi-2", name: "Kebun Kopi · Area 2", category: "coffee", imageUrl: "/images/spot/kopi.webp", description: "Batas Area 2 didigitasi secara perkiraan dari peta rujukan.", approximate: true },
  { slug: "bambu-rotan-1", name: "Bambu dan Rotan · Area 1", category: "bamboo", imageUrl: "/images/spot/bambu.webp", description: "Batas Area 1 didigitasi secara perkiraan dari peta rujukan.", approximate: true },
  { slug: "bambu-rotan-2", name: "Bambu dan Rotan · Area 2", category: "bamboo", imageUrl: "/images/spot/bambu.webp", description: "Batas Area 2 didigitasi secara perkiraan dari peta rujukan.", approximate: true },
];

export const localCampSections: CampSection[] = [
  { slug: "akses", title: "Akses dan parkir satu pintu", content: "Kendaraan peserta dan pengunjung diparkir terpusat di area desa, dengan opsi dekat lapangan voli atau area desa berpagar. Untuk logistik berat, kendaraan dapat mengantar sementara ke atas lalu kembali ke area parkir desa; peserta melanjutkan perjalanan dengan berjalan kaki. Konfirmasi titik parkir dan akses terbaru kepada pengelola." },
  { slug: "aktivitas", title: "Aktivitas", content: "Jelajahi jalur trekking, nikmati suasana alam, dan berkemah di area yang diizinkan. Hormati arahan pengelola serta kondisi kawasan hutan lindung." },
  { slug: "perlengkapan", title: "Checklist perlengkapan", content: "Bawa air minum, jas hujan, alas kaki yang sesuai, lampu, kotak P3K, kantong sampah, dan perlengkapan pribadi. Sesuaikan barang bawaan dengan cuaca serta durasi kegiatan." },
  { slug: "etika", title: "Etika Leave No Trace", content: "Tetap berada di jalur, bawa kembali sampah, jangan merusak tanaman atau satwa, minimalkan suara, dan gunakan api hanya jika diizinkan pengelola." },
  { slug: "tata-letak", title: "Tata letak area camping pilaribin27", content: "Rencana area tenda disusun membentuk huruf U menghadap pemandangan Singaparna–Cigalontang. Area kegiatan utama berada di bagian tengah/depan." },
  { slug: "fasilitas", title: "Fasilitas dan cuaca", content: "Rencana penyediaan WC umum sementara berada di jalur bawah/sekitar area Bukit Ibin untuk menunjang kebutuhan pengunjung, terutama perempuan. Fasilitas ini masih berupa rencana; pastikan ketersediaan dan kondisi cuaca kepada pengelola sebelum kunjungan." },
  { slug: "pengelolaan", title: "Kawasan dan komunitas", content: "Kawasan disiapkan sebagai ruang perkemahan berkelanjutan yang dikelola bersama KTH, DKR, dan pemuda lokal. Sekolah atau komunitas Pramuka yang terlibat sejak perintisan menjadi prioritas untuk apresiasi dan kemudahan apabila pengelolaan komersial diterapkan pada masa depan." },
  { slug: "kejora", title: "KEJORA 2026", content: "KEJORA adalah kegiatan perkemahan dan penanaman pohon KKN Tematik 27 UNSIL pada 26–27 Desember 2026. Sertifikat resmi kegiatan disiapkan bagi sekolah dan peserta yang terlibat." },
];

export const kejoraGallery: GalleryItem[] = [
  { title: "Dokumentasi foto", caption: "Foto kegiatan KEJORA akan ditampilkan setelah kegiatan.", status: "segera-hadir", kind: "foto" },
  { title: "Live report", caption: "Liputan kegiatan KKN Tematik 27 bersama DKR.", status: "segera-hadir", kind: "live-report" },
  { title: "After-movie", caption: "Video rangkuman kolaborasi PDD KKN 27 × DKR.", status: "segera-hadir", kind: "after-movie" },
];
