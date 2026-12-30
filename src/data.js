import fotoWisuda from './wisuda.jpg'
import cork from './proyek/cork.webp'
import seta from './proyek/seta.webp'
import sensorial from './proyek/sensorial.webp'
import jani from './proyek/jani.webp'
import bukian from './proyek/bukian.webp'
import denpasar from './proyek/denpasar.webp'
import warmadewa from './proyek/warmadewa.webp'
import zealwash from './proyek/zealwash.webp'
import batc from './proyek/batc.webp'
import travelfriend from './proyek/travelfriend.webp'
import carik from './proyek/carik.webp'
import esencia from './proyek/esencia.webp'
import gng from './proyek/gng.webp'
import logoEsencia from './logo/esencia.webp'
import logoCork from './logo/cork.webp'
import logoSeta from './logo/seta.webp'
import logoSensorial from './logo/sensorial.webp'
import logoJani from './logo/jani.webp'
import logoBukian from './logo/bukian.webp'
import logoZealwash from './logo/zealwash.webp'
import logoBatc from './logo/batc.webp'
import logoTravelfriend from './logo/travelfriend.webp'

export const email = 'bayuwidi32@gmail.com'
export const phone = '085739346311'

export const links = [
  { label: 'GitHub', url: 'https://github.com/rikkamoe' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/bayuwidiastika/' },
  { label: 'Instagram', url: 'https://www.instagram.com/bayuwidiastika32/' },
]

export const projects = [
  {
    cat: 'gov', photo: denpasar, url: '', tags: ['Website', 'Portal'],
    name: { id: 'Portal Kota Denpasar', en: 'Denpasar City Portal' },
    desc: { id: 'Situs profil resmi Kota Denpasar. Informasi publik jadi mudah diakses lewat platform yang modern, responsif, dan tertata.', en: 'The official profile website for Denpasar City, giving the public easy access to information on a modern, responsive platform.' },
  },
  {
    cat: 'private', photo: cork, url: '', tags: ['Website', { id: 'Restoran', en: 'Restaurant' }],
    name: { id: 'Cork Bali Restaurant', en: 'Cork Bali Restaurant' },
    desc: { id: 'Situs restoran bergaya tavern Prancis. Tamu bisa melihat menu dan memesan meja lewat WhatsApp.', en: 'A site for a French tavern style restaurant. Guests can see the menu and book a table through WhatsApp.' },
  },
  {
    cat: 'edu', photo: warmadewa, url: '', tags: ['Website', { id: '5 situs', en: '5 sites' }],
    name: { id: 'Universitas Warmadewa', en: 'Warmadewa University' },
    desc: { id: 'Situs resmi universitas, ditambah situs Fakultas Kedokteran, Pascasarjana, DPPM, dan perpustakaan.', en: 'The official university website, plus sites for the Faculty of Medicine, postgraduate program, DPPM, and library.' },
  },
  {
    cat: 'private', photo: sensorial, url: '', tags: ['Website', 'Company profile'],
    name: { id: 'Sensorial Collective', en: 'Sensorial Collective' },
    desc: { id: 'Situs profil grup hospitality yang mengelola restoran, kafe, dan hotel di Bali.', en: 'Profile website for a hospitality group running restaurants, cafes, and hotels in Bali.' },
  },
  {
    cat: 'biz', photo: jani, url: '', tags: ['Website', { id: 'Dua bahasa', en: 'Bilingual' }],
    name: { id: 'Jani Rental Bali', en: 'Jani Rental Bali' },
    desc: { id: 'Situs sewa motor di Badung: pilihan motor, syarat sewa, blog, dan kontak langsung.', en: 'A motorbike rental site in Badung with the bike list, rental terms, a blog, and direct contact.' },
  },
  {
    cat: 'gov', photo: bukian, url: '', tags: [{ id: 'Sistem informasi', en: 'Information system' }],
    name: { id: 'Desa Bukian, Gianyar', en: 'Bukian Village, Gianyar' },
    desc: { id: 'Situs resmi desa: berita, layanan warga, produk hukum, pengaduan, dan anggaran desa yang terbuka.', en: 'The official village site: news, resident services, regulations, complaints, and an open village budget.' },
  },
  {
    cat: 'private', photo: seta, url: '', tags: ['Website', { id: 'Kopi', en: 'Coffee' }],
    name: { id: 'Seta Coffee', en: 'Seta Coffee' },
    desc: { id: 'Situs untuk kedai dan sangrai kopi dengan dua tempat, di Sanur dan Ubud.', en: 'A site for a coffee shop and micro-roastery with two places, in Sanur and Ubud.' },
  },
  {
    cat: 'edu', photo: batc, url: '', tags: [{ id: 'Sistem akademik', en: 'Academic system' }],
    name: { id: 'Kampus BATC Penerbangan', en: 'BATC Aviation Campus' },
    desc: { id: 'Sistem akademik SMART BATC untuk mahasiswa, instruktur, dan staf kampus.', en: 'SMART BATC, an academic system for the campus’s students, instructors, and staff.' },
  },
  {
    cat: 'biz', photo: travelfriend, url: '', tags: ['Website', 'Booking'],
    name: { id: 'Travelfriend', en: 'Travelfriend' },
    desc: { id: 'Situs pemesanan perjalanan: tiket fastboat, paket tur, acara, dan hotel.', en: 'A travel booking site for fastboat tickets, tour packages, events, and hotels.' },
  },
  {
    cat: 'biz', photo: esencia, url: '', tags: ['Website', 'Booking'],
    name: { id: 'Bali Esencia Spa', en: 'Bali Esencia Spa' },
    desc: { id: 'Situs profil spa. Pengunjung bisa membuat janji lewat WhatsApp.', en: 'A spa profile site where visitors can book an appointment through WhatsApp.' },
  },
  {
    cat: 'biz', photo: zealwash, url: '', tags: ['Website'],
    name: { id: 'Zeal Wash Garage', en: 'Zeal Wash Garage' },
    desc: { id: 'Situs untuk layanan cuci dan perawatan sepatu.', en: 'A site for a shoe cleaning and care service.' },
  },
  {
    cat: 'biz', photo: carik, url: '', tags: ['E-commerce'],
    name: { id: 'Carik Bali Agriculture', en: 'Carik Bali Agriculture' },
    desc: { id: 'Toko online hasil panen segar dari Bali.', en: 'An online store for fresh produce from Bali.' },
  },
  {
    cat: 'biz', photo: gng, url: '', tags: [{ id: 'Sistem akuntansi', en: 'Accounting system' }],
    name: { id: 'GNG Promotion Advertising', en: 'GNG Promotion Advertising' },
    desc: { id: 'Sistem untuk mengelola penawaran, SPK, invoice, dan termin pembayaran.', en: 'A system for managing quotations, work orders, invoices, and payment terms.' },
  },
]

export const clients = [
  { name: 'Cork Bali Restaurant', logo: logoCork, dark: true },
  { name: 'Sensorial Collective', logo: logoSensorial },
  { name: 'Desa Bukian', logo: logoBukian, dark: true },
  { name: 'Travelfriend', logo: logoTravelfriend, showName: true },
  { name: 'Bali Esencia Spa', logo: logoEsencia },
  { name: 'Jani Rental Bali', logo: logoJani },
  { name: 'Seta Coffee', logo: logoSeta, dark: true },
  { name: 'Zeal Wash Garage', logo: logoZealwash, showName: true },
  { name: 'Kampus BATC Penerbangan', logo: logoBatc },
]

export const skills = [
  { name: { id: 'Fullstack web developer', en: 'Fullstack web developer' }, color: 'purple' },
  { name: { id: 'Administrasi database', en: 'Database administration' }, color: 'sky' },
  { name: { id: 'Analisis data', en: 'Data analysis' }, color: 'ink' },
  { name: { id: 'Problem solving', en: 'Problem solving' }, color: 'sky' },
  { name: { id: 'Manajemen proyek', en: 'Project management' }, color: 'paper' },
  { name: { id: 'Pengujian website', en: 'Website testing' }, color: 'purple' },
]

export const tech = [
  { name: 'PHP', icon: 'php', color: 'purple' },
  { name: 'Laravel', icon: 'laravel', color: 'paper' },
  { name: 'CodeIgniter', icon: 'codeigniter', color: 'ink' },
  { name: 'Yii', icon: 'yii', color: 'sky' },
  { name: 'HTML', icon: 'html5', color: 'paper' },
  { name: 'CSS', icon: 'css', color: 'purple' },
  { name: 'JavaScript', icon: 'javascript', color: 'sky' },
  { name: 'React', icon: 'react', color: 'ink' },
  { name: 'Bootstrap', icon: 'bootstrap', color: 'purple' },
  { name: 'MySQL', icon: 'mysql', color: 'sky' },
  { name: 'Git', icon: 'git', color: 'paper' },
  { name: 'Cloudflare', icon: 'cloudflare', color: 'ink' },
  { name: 'Laragon', icon: 'laragon', color: 'sky' },
]

export const stops = [
  {
    year: '2016', art: 'school', color: 'paper', period: { id: 'September 2016 – September 2019', en: 'September 2016 – September 2019' },
    title: { id: 'SMK Wira Harapan', en: 'SMK Wira Harapan' }, place: { id: 'Rekayasa Perangkat Lunak', en: 'Software Engineering (vocational high school)' },
    desc: { id: 'Dasar pertama saya di dunia teknologi dan pemecahan masalah.', en: 'My first foundation in technology and problem solving.' },
  },
  {
    year: '2018', art: 'computer', color: 'purple', period: { id: 'Mei 2018 – Agustus 2018', en: 'May 2018 – August 2018' },
    title: { id: 'Magang Entri Data', en: 'Data Entry Intern' }, place: { id: 'PT. Bukaloka Indonesia', en: 'PT. Bukaloka Indonesia' },
    desc: { id: 'Memasukkan dan mengelola data secara akurat. Di sini saya belajar teliti dan rapi mengatur pekerjaan.', en: 'Entered and managed data accurately. This is where I learned attention to detail and organization.' },
  },
  {
    year: '2018', art: 'browser', color: 'sky', period: { id: 'Juni 2018 – Agustus 2018', en: 'June 2018 – August 2018' },
    title: { id: 'Magang Pengembangan Web', en: 'Web Development Intern' }, place: { id: 'PT. Bluelake Indonesia', en: 'PT. Bluelake Indonesia' },
    desc: { id: 'Pengalaman langsung pertama membuat web. Dari sini minat saya membangun aplikasi web tumbuh.', en: 'My first hands-on experience in web development, and where my passion for building web apps began.' },
  },
  {
    year: '2019', art: 'atm', color: 'ink', period: { id: 'April 2019 – Agustus 2019', en: 'April 2019 – August 2019' },
    title: { id: 'Teknisi Pemeliharaan ATM', en: 'ATM Maintenance Technician' }, place: { id: 'PT. Tunas Artha Gardatama', en: 'PT. Tunas Artha Gardatama' },
    desc: { id: 'Merawat dan memperbaiki sistem ATM untuk klien perbankan.', en: 'Maintained and troubleshot ATM systems for banking clients.' },
  },
  {
    year: '2019', photo: fotoWisuda, color: 'purple', period: { id: 'September 2019 – September 2023', en: 'September 2019 – September 2023' },
    title: { id: 'Universitas Primakara', en: 'Primakara University' }, place: { id: 'Sarjana Sistem Informasi', en: 'Bachelor of Information Systems' },
    desc: { id: 'Kuliah sambil bekerja, sampai lulus dan diwisuda.', en: 'Studied while working, all the way to graduation.' },
    alt: { id: 'Bayu memakai toga dan medali saat wisuda', en: 'Bayu in a graduation cap and gown with a medal' },
  },
  {
    year: '2019', art: 'robot', color: 'sky', period: { id: 'September 2019 – Maret 2021', en: 'September 2019 – March 2021' },
    title: { id: 'IT Development', en: 'IT Development' }, place: { id: 'PT. Robot Tercuan Sedunia', en: 'PT. Robot Tercuan Sedunia' },
    desc: { id: 'Mengembangkan dan merawat situs perusahaan bersama tim di departemen IT.', en: 'Developed and maintained the company website with the team in the IT department.' },
  },
  {
    year: '2021', art: 'rocket', color: 'paper', period: { id: 'April 2021 – sekarang', en: 'April 2021 – present' },
    title: { id: 'Freelancer Website dan Manajemen Konten', en: 'Freelance Website and Content Management' }, place: { id: 'RikkaMoe Project', en: 'RikkaMoe Project' },
    desc: { id: 'Membangun situs dan solusi web khusus sesuai kebutuhan berbagai klien.', en: 'Building websites and custom web solutions tailored to a range of clients.' },
  },
  {
    year: '2023', art: 'house', color: 'purple', period: { id: 'November 2023 – Januari 2027', en: 'November 2023 – January 2027' },
    title: { id: 'Programmer Website', en: 'Website Programmer' }, place: { id: 'CV. Rumah Media', en: 'CV. Rumah Media' },
    desc: { id: 'Bekerja jarak jauh mengembangkan dan merawat aplikasi web: menulis kode, memperbaiki masalah, dan menambah fitur baru.', en: 'Working remotely to build and maintain web applications: writing code, fixing issues, and adding new features.' },
  },
]

export const numbers = [
  { value: '103', color: 'purple', title: { id: 'Website OPD Kota Denpasar', en: 'Denpasar City agency websites' }, desc: { id: 'Satu situs untuk tiap perangkat daerah.', en: 'One site for each government agency.' } },
  { value: '150+', color: 'paper', title: { id: 'Situs dan sistem', en: 'Websites and systems' }, desc: { id: 'Untuk pemerintah, perusahaan, kampus, dan bisnis.', en: 'For government, companies, universities, and businesses.' } },
  { value: '9', color: 'ink', title: { id: 'Media online kabupaten', en: 'Regency news sites' }, desc: { id: 'Situs berita untuk kabupaten di Bali.', en: 'News websites for regencies in Bali.' } },
  { value: '6', color: 'sky', title: { id: 'Sistem informasi desa', en: 'Village information systems' }, desc: { id: 'Buduk, Cemagi, Bukian, Lokapaksa, Talibeng, dan Nyuh Tebel.', en: 'Buduk, Cemagi, Bukian, Lokapaksa, Talibeng, and Nyuh Tebel.' } },
  { value: '3', color: 'purple', title: { id: 'Sertifikat', en: 'Certificates' }, list: [
    { id: 'Google Data Analytics Professional Certificate (Coursera)', en: 'Google Data Analytics Professional Certificate (Coursera)' },
    { id: 'Kompetensi Pengembangan Perangkat Lunak (BNSP)', en: 'Software Development Competency (BNSP, Indonesia)' },
    { id: 'Business Intelligence Associate (Logical Operations)', en: 'Business Intelligence Associate (Logical Operations)' },
  ] },
]

export const services = [
  { color: 'sky', title: { id: 'Website profil dan portal', en: 'Profile sites and portals' }, desc: { id: 'Untuk perusahaan, kampus, dan instansi pemerintah. Responsif dan mudah dinavigasi.', en: 'For companies, universities, and government. Responsive and easy to navigate.' }, like: 'Sensorial Collective, Universitas Warmadewa' },
  { color: 'paper', title: { id: 'Sistem informasi', en: 'Information systems' }, desc: { id: 'Sistem akademik, akuntansi, kasir, laporan absensi, sampai sistem informasi desa.', en: 'Academic, accounting, point of sale, attendance reporting, and village information systems.' }, like: 'Kampus BATC, GNG Promotion, Desa Bukian' },
  { color: 'ink', title: { id: 'Toko online, booking, dan berita', en: 'Online stores, booking, and news' }, desc: { id: 'Situs yang isinya terus bergerak: produk, pesanan, dan artikel.', en: 'Sites with content that keeps moving: products, bookings, and articles.' }, like: 'Carik Bali Agriculture, Travelfriend' },
]
export const steps = [
  { id: 'Ceritakan kebutuhan Anda', en: 'Tell me what you need' },
  { id: 'Kita sepakati fitur dan waktunya', en: 'We agree on features and timing' },
  { id: 'Saya bangun dan uji', en: 'I build and test it' },
  { id: 'Situs Anda tayang', en: 'Your site goes live' },
]

export const text = {
  id: {
    nav: { work: 'Proyek', journey: 'Perjalanan', hire: 'Layanan', about: 'Tentang', contact: 'Kontak' },
    skip: 'Langsung ke isi', menu: 'Buka menu', toDark: 'Ganti ke mode gelap', toLight: 'Ganti ke mode terang',
    soundOn: 'Nyalakan musik dan suara', soundOff: 'Matikan musik dan suara',
    hi: 'Hai, saya Bayu, web developer dari Badung, Bali',
    h1: ['Menyusun situs', 'balok demi', 'balok.'],
    seeWork: 'Lihat proyek', talk: 'Ngobrol yuk', whatsapp: 'Chat WhatsApp',
    waMessage: 'Halo Bayu, saya melihat portofolio Anda dan ingin berdiskusi.',
    rebuild: 'Bongkar dan susun lagi',
    photoAlt: 'I Gede Bayu Widiastika tersenyum, memakai kacamata dan kemeja bermotif hitam putih',
    tagline: 'Kode yang bersih, efisien, dan mudah dikembangkan.',
    part: { about: 'Tentang', work: 'Proyek pilihan', journey: 'Perjalanan', numbers: 'Angka', hire: 'Layanan', contact: 'Kontak' },
    quote: 'Dihina-hina tidak tumbang, dipuji makasih bang.',
    aboutBody: 'Saya web developer yang berpengalaman membangun berbagai situs. Saya senang berbagi pengetahuan dan berdiskusi soal teknologi. Saya disiplin, pekerja keras, selalu ingin belajar hal baru, dan terbiasa bekerja dalam tim.',
    skills: 'Balok keahlian saya', tech: 'Teknologi yang saya pakai',
    stats: [['2018', 'Pertama kali magang web'], ['150+', 'Situs dan sistem'], ['4', 'Bidang: pemerintah, swasta, pendidikan, bisnis']],
    clients: 'Pernah membangun untuk',
    work: 'Proyek', workNote: 'Dipakai pemerintah, perusahaan, dan kampus di Bali.',
    cats: { all: 'Semua', gov: 'Pemerintahan', private: 'Swasta', edu: 'Pendidikan', biz: 'Bisnis' },
    prev: 'Proyek sebelumnya', next: 'Proyek berikutnya', visit: 'Buka situs', drag: 'Geser kartunya, atau pakai tombol panah',
    journey: 'Jalan saya sampai di sini', journeyNote: 'Delapan perhentian sejak 2016. Gulir untuk jalan.', stops: 'Perhentian',
    numbers: 'Kalau semua baloknya dihitung', numbersNote: 'Jadinya segini.',
    hire: 'Mau dibangunkan sesuatu?', hireNote: 'Saya mengerjakan proyek web lepas. Anda berurusan langsung dengan saya.', like: 'Contoh:',
    steps: 'Dari obrolan sampai tayang',
    contact: 'Mari susun yang berikutnya.', contactBody: 'Punya proyek atau ingin membahas peluang baru? Hubungi saya, dengan senang hati saya akan berdiskusi.',
    mail: 'Kirim email', copy: 'Salin email', copied: 'Email tersalin', time: 'Waktu di tempat saya', made: 'Disusun oleh I Gede Bayu Widiastika',
    rikka: {
      hero: ['Halo! Aku Rikka, asisten Bayu.', 'Awas, jangan injak baloknya.', 'Klik aku lagi, aku kuat kok.', 'Aku tidak punya kaki. Aku punya semangat.'],
      about: 'Itu moto asli Bayu, lho.', work: 'Coba geser kartunya!', journey: 'Pegangan, kita jalan!', numbers: 'Banyak juga, ya.', hire: 'Bayu siap membantu.', contact: 'Jangan malu, chat saja.',
    },
  },
  en: {
    nav: { work: 'Projects', journey: 'Journey', hire: 'Services', about: 'About', contact: 'Contact' },
    skip: 'Skip to content', menu: 'Open menu', toDark: 'Switch to dark mode', toLight: 'Switch to light mode',
    soundOn: 'Turn music and sound on', soundOff: 'Turn music and sound off',
    hi: 'Hi, I’m Bayu, a web developer from Badung, Bali',
    h1: ['Building sites', 'brick by', 'brick.'],
    seeWork: 'See projects', talk: 'Let’s talk', whatsapp: 'Chat on WhatsApp',
    waMessage: 'Hi Bayu, I saw your portfolio and would like to talk.',
    rebuild: 'Break and rebuild',
    photoAlt: 'I Gede Bayu Widiastika smiling, wearing glasses and a black and white patterned shirt',
    tagline: 'Clean, efficient, and scalable code.',
    part: { about: 'About', work: 'Selected projects', journey: 'Journey', numbers: 'Numbers', hire: 'Services', contact: 'Contact' },
    quote: 'Insult me, I won’t fall. Praise me, I’ll say thanks, bro.',
    aboutBody: 'I am a web developer with experience in building various websites. I enjoy sharing knowledge and discussing technology. I am disciplined, hardworking, always eager to learn new things, and used to working in a team.',
    skills: 'My skill bricks', tech: 'Technologies I use',
    stats: [['2018', 'First web internship'], ['150+', 'Websites and systems'], ['4', 'Fields: government, private, education, business']],
    clients: 'I have built for',
    work: 'Projects', workNote: 'Used by government, companies, and universities in Bali.',
    cats: { all: 'All', gov: 'Government', private: 'Private sector', edu: 'Education', biz: 'Business' },
    prev: 'Previous project', next: 'Next project', visit: 'Open website', drag: 'Drag the cards, or use the arrow buttons',
    journey: 'My road to here', journeyNote: 'Eight stops since 2016. Scroll to drive.', stops: 'Stops',
    numbers: 'If you count all the bricks', numbersNote: 'This is what you get.',
    hire: 'Need something built?', hireNote: 'I take on freelance web projects. You deal with me directly.', like: 'Examples:',
    steps: 'From first chat to going live',
    contact: 'Let’s build the next one.', contactBody: 'Have a project in mind or want to discuss new opportunities? Reach out, I’d be happy to talk.',
    mail: 'Send an email', copy: 'Copy email', copied: 'Email copied', time: 'My local time', made: 'Built by I Gede Bayu Widiastika',
    rikka: {
      hero: ['Hi! I’m Rikka, Bayu’s assistant.', 'Careful, don’t step on the bricks.', 'Click me again, I can take it.', 'I have no legs. I have spirit.'],
      about: 'That really is Bayu’s motto.', work: 'Try dragging the cards!', journey: 'Hold on, we’re driving!', numbers: 'That’s quite a lot.', hire: 'Bayu is ready to help.', contact: 'Don’t be shy, say hi.',
    },
  },
}
