import fotoDenpasar from './proyek-denpasar.jpg'
import fotoWarmadewa from './proyek-warmadewa.jpg'
import fotoBuduk from './proyek-buduk.jpg'

export const email = 'bayuwidi32@gmail.com'
export const phone = '085739346311'

export const links = [
  { label: 'GitHub', url: 'https://github.com/rikkamoe' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/bayuwidiastika/' },
  { label: 'Instagram', url: 'https://www.instagram.com/bayuwidiastika32/' },
]

export const featured = {
  number: '103', cat: 'gov', url: '',
  name: { id: 'website OPD Kota Denpasar', en: 'Denpasar City agency websites' },
  kind: { id: 'Satu situs untuk tiap Organisasi Perangkat Daerah di Kota Denpasar.', en: 'One website for each regional government agency (OPD) in Denpasar City.' },
}

export const stories = [
  {
    cat: 'gov', color: 'sky', photo: fotoDenpasar, url: '',
    name: { id: 'Portal Kota Denpasar', en: 'Denpasar City Portal' },
    desc: {
      id: 'Situs profil resmi Kota Denpasar beserta perangkat daerahnya. Informasi publik jadi mudah diakses lewat platform yang modern, responsif, dan tertata.',
      en: 'The official profile website for Denpasar City and its government departments, providing accessible public information through a modern, responsive, and well-structured platform.',
    },
    alt: { id: 'Foto bersama tim di ruang Damamaya Denpasar', en: 'Group photo with the team at the Damamaya room in Denpasar' },
  },
  {
    cat: 'edu', color: 'paper', photo: fotoWarmadewa, url: '',
    name: { id: 'Universitas Warmadewa', en: 'Warmadewa University' },
    desc: {
      id: 'Mengembangkan dan merawat situs resmi universitas dengan desain responsif, navigasi yang mudah, dan performa optimal. Termasuk situs Fakultas Kedokteran, Pascasarjana, DPPM, dan perpustakaan.',
      en: 'Developed and maintained the official university website with responsive design, user-friendly navigation, and optimized performance. Also built sites for the Faculty of Medicine, postgraduate program, DPPM, and library.',
    },
    alt: { id: 'Foto bersama tim Universitas Warmadewa', en: 'Group photo with the Warmadewa University team' },
  },
  {
    cat: 'gov', color: 'purple', photo: fotoBuduk, url: '',
    name: { id: 'Desa Buduk, Badung', en: 'Buduk Village, Badung' },
    desc: {
      id: 'Merancang dan mengembangkan situs informasi desa supaya warga lebih mudah mengakses berita lokal, layanan pemerintah, dan informasi masyarakat.',
      en: 'Designed and developed an informative village website to improve public access to local news, government services, and community information.',
    },
    alt: { id: 'Bayu dan rekannya bekerja dengan laptop', en: 'Bayu and a colleague working on laptops' },
  },
]

const P = (cat, id, en, kid, ken, url = '') => ({ cat, name: { id, en }, kind: { id: kid, en: ken }, url })
export const projects = [
  P('private', 'ITDC Nusa Dua', 'ITDC Nusa Dua', 'Website profil perusahaan', 'Company profile website'),
  P('private', 'Berita Bali', 'Berita Bali', 'Portal berita online dengan desain bersih dan responsif', 'Online news portal with a clean, responsive design'),
  P('gov', 'Bank BPD Bali', 'Bank BPD Bali', 'Website profil perusahaan dan sistem laporan survei digital', 'Company profile website and digital survey reporting system'),
  P('private', 'Golo Mori Convention Center', 'Golo Mori Convention Center', 'Website profil perusahaan di Labuan Bajo', 'Company profile website in Labuan Bajo'),
  P('edu', 'Kampus Penerbangan BATC', 'BATC Aviation Campus', 'Sistem akademik', 'Academic system'),
  P('gov', 'Sistem informasi 5 desa lain', 'Information systems for 5 more villages', 'Cemagi, Bukian, Lokapaksa, Talibeng, dan Nyuh Tebel', 'Cemagi, Bukian, Lokapaksa, Talibeng, and Nyuh Tebel'),
  P('private', 'Wisata Tanah Lot', 'Tanah Lot Tourism', 'Website profil', 'Company profile website'),
  P('private', '9 media online kabupaten', '9 regency news sites', 'Website berita untuk kabupaten di Bali', 'Online news websites for regencies in Bali'),
  P('biz', 'Carik Bali Agriculture', 'Carik Bali Agriculture', 'Sistem e-commerce', 'E-commerce system'),
  P('edu', 'Bali BBS', 'Bali BBS', 'LMS (Learning Management System) untuk kursus', 'LMS (Learning Management System) for courses'),
  P('biz', 'GNG Promotion Advertising', 'GNG Promotion Advertising', 'Sistem akuntansi', 'Accounting system'),
  P('biz', 'Travelfriend', 'Travelfriend', 'Website booking perjalanan', 'Travel booking website'),
]

export const skills = [
  { name: { id: 'Fullstack web developer', en: 'Fullstack web developer' }, span: 7, color: 'purple' },
  { name: { id: 'Analisis data', en: 'Data analysis' }, span: 5, color: 'sky' },
  { name: { id: 'Problem solving', en: 'Problem solving' }, span: 5, color: 'ink' },
  { name: { id: 'Administrasi database', en: 'Database administration' }, span: 7, color: 'sky' },
  { name: { id: 'Manajemen proyek', en: 'Project management' }, span: 7, color: 'paper' },
  { name: { id: 'Pengujian website', en: 'Website testing' }, span: 5, color: 'purple' },
]

export const jobs = [
  {
    role: { id: 'Programmer Website', en: 'Website Programmer' },
    company: 'CV. Rumah Media',
    period: { id: 'November 2023 – Januari 2027', en: 'November 2023 – January 2027' },
    color: 'purple',
    desc: {
      id: 'Bekerja jarak jauh sebagai web programmer, mengembangkan dan merawat berbagai aplikasi web dan situs. Tanggung jawab saya meliputi menulis kode yang bersih dan efisien, debugging, memperbaiki masalah, serta menambahkan fitur baru untuk meningkatkan fungsi dan pengalaman pengguna.',
      en: 'Working remotely as a web programmer, developing and maintaining various web applications and websites. My responsibilities include writing clean and efficient code, debugging, fixing issues, and implementing new features to improve functionality and user experience.',
    },
  },
  {
    role: { id: 'Freelancer Website dan Manajemen Konten', en: 'Freelance Website and Content Management' },
    company: 'RikkaMoe Project',
    period: { id: 'April 2021 – sekarang', en: 'April 2021 – present' },
    color: 'sky',
    desc: {
      id: 'Bekerja sebagai web developer lepas bersama berbagai klien dan beragam proyek web. Berpengalaman membangun solusi web khusus, memecahkan tantangan teknis, dan menghasilkan situs berkualitas sesuai kebutuhan klien.',
      en: 'Working as a freelance web developer with various clients on diverse web projects. Experienced in building custom web solutions, solving technical challenges, and delivering high-quality websites tailored to client needs.',
    },
  },
  {
    role: { id: 'IT Development', en: 'IT Development' },
    company: 'PT. Robot Tercuan Sedunia',
    period: { id: 'September 2019 – Maret 2021', en: 'September 2019 – March 2021' },
    color: 'paper',
    desc: {
      id: 'Bekerja di departemen IT dan ikut mengembangkan serta merawat situs perusahaan. Di sini saya mendapat pengalaman berharga dalam pengembangan web, memperkuat kemampuan teknis, dan bekerja sama dengan tim untuk menghasilkan solusi digital yang efektif.',
      en: 'Worked in the IT department, contributing to website development and maintenance. Gained valuable experience in web development, strengthened my technical skills, and collaborated with the team to deliver effective digital solutions.',
    },
  },
  {
    role: { id: 'Teknisi Pemeliharaan ATM', en: 'ATM Maintenance Technician' },
    company: 'PT. Tunas Artha Gardatama',
    period: { id: 'April 2019 – Agustus 2019', en: 'April 2019 – August 2019' },
    color: 'ink',
    desc: {
      id: 'Bertanggung jawab merawat dan memperbaiki sistem ATM untuk klien perbankan. Mengasah kemampuan memecahkan masalah, ketelitian, dan komitmen memberikan dukungan teknis yang andal.',
      en: 'Responsible for maintaining and troubleshooting ATM systems for banking clients. Developed strong problem-solving skills, attention to detail, and a commitment to delivering reliable technical support.',
    },
  },
  {
    role: { id: 'Magang Pengembangan Web', en: 'Web Development Intern' },
    company: 'PT. Bluelake Indonesia',
    period: { id: 'Juni 2018 – Agustus 2018', en: 'June 2018 – August 2018' },
    color: 'sky',
    desc: {
      id: 'Mendapat pengalaman langsung dalam pengembangan web dan praktik pengembangan perangkat lunak. Magang ini memperkuat dasar teknis saya dan menumbuhkan minat saya membangun aplikasi web.',
      en: 'Gained hands-on experience in web development and software development practices. This internship strengthened my technical foundation and sparked my passion for building web applications.',
    },
  },
  {
    role: { id: 'Magang Entri Data', en: 'Data Entry Intern' },
    company: 'PT. Bukaloka Indonesia',
    period: { id: 'Mei 2018 – Agustus 2018', en: 'May 2018 – August 2018' },
    color: 'purple',
    desc: {
      id: 'Bertanggung jawab memasukkan dan mengelola data secara akurat. Peran ini memperkuat ketelitian, akurasi, dan kemampuan mengatur pekerjaan yang masih mendukung saya sebagai developer.',
      en: 'Responsible for entering and managing data accurately. This role strengthened my attention to detail, accuracy, and organizational skills, which continue to support my work as a developer.',
    },
  },
]

export const education = [
  {
    school: { id: 'Universitas Primakara', en: 'Primakara University' },
    major: { id: 'Sarjana Sistem Informasi', en: 'Bachelor of Information Systems' },
    period: { id: 'September 2019 – September 2023', en: 'September 2019 – September 2023' },
    color: 'purple',
  },
  {
    school: { id: 'SMK Wira Harapan', en: 'SMK Wira Harapan' },
    major: { id: 'Rekayasa Perangkat Lunak', en: 'Software Engineering (vocational high school)' },
    period: { id: 'September 2016 – September 2019', en: 'September 2016 – September 2019' },
    color: 'sky',
  },
]

export const certs = [
  { name: { id: 'Google Data Analytics Professional Certificate', en: 'Google Data Analytics Professional Certificate' }, by: { id: 'Coursera', en: 'Coursera' }, color: 'sky' },
  { name: { id: 'Sertifikat Kompetensi Pengembangan Perangkat Lunak', en: 'Software Development Competency Certificate' }, by: { id: 'BNSP (Badan Nasional Sertifikasi Profesi)', en: 'BNSP (National Professional Certification Agency of Indonesia)' }, color: 'purple' },
  { name: { id: 'Business Intelligence Associate Certificate', en: 'Business Intelligence Associate Certificate' }, by: { id: 'Logical Operations', en: 'Logical Operations' }, color: 'ink' },
]

export const text = {
  id: {
    nav: { about: 'Tentang', education: 'Pendidikan', skills: 'Keahlian', work: 'Pengalaman', projects: 'Proyek', certs: 'Sertifikat', contact: 'Kontak' },
    skip: 'Langsung ke isi',
    menu: 'Buka menu',
    toDark: 'Ganti ke mode gelap',
    toLight: 'Ganti ke mode terang',
    lead: 'Web developer dari Badung, Bali. Saya membangun situs dan aplikasi web modern dengan kode yang bersih, efisien, dan mudah dikembangkan.',
    mail: 'Kirim email',
    seeWork: 'Lihat proyek',
    rebuild: 'Bongkar dan susun lagi',
    photoAlt: 'Foto I Gede Bayu Widiastika tersenyum, memakai kacamata dan kemeja bermotif hitam putih',
    gradAlt: 'Bayu memakai toga dan medali saat wisuda',
    about: 'Tentang saya',
    aboutBody: 'Saya web developer yang berpengalaman membangun berbagai situs. Saya senang berbagi pengetahuan dan berdiskusi soal teknologi. Saya disiplin, pekerja keras, dan selalu ingin belajar hal baru. Saya terbiasa bekerja dalam tim dan berusaha memberikan hasil terbaik di setiap proyek.',
    quote: 'Dihina-hina tidak tumbang, dipuji makasih bang',
    education: 'Pendidikan',
    educationNote: 'Pendidikan memberi saya dasar yang kuat dalam teknologi, pemecahan masalah, dan kebiasaan terus belajar. Setiap tahapnya saya pakai dalam pekerjaan sebagai web developer.',
    skills: 'Keahlian',
    work: 'Pengalaman',
    workNote: 'Menara ini dibangun dari bawah: fondasinya dua magang di tahun 2018. Klik balok untuk membuka ceritanya.',
    projects: 'Proyek',
    visit: 'Buka situs',
    projectsNote: 'Saya sudah ikut membangun lebih dari 150 situs dan sistem untuk pemerintah, perusahaan, dan kampus. Ini beberapa pilihannya.',
    cats: { all: 'Semua', gov: 'Pemerintahan', private: 'Swasta', edu: 'Pendidikan', biz: 'Bisnis' },
    certs: 'Sertifikat',
    contact: 'Mari bangun sesuatu',
    contactBody: 'Punya proyek atau ingin membahas peluang baru? Hubungi saya, dengan senang hati saya akan berdiskusi dan bekerja sama.',
    copy: 'Salin alamat',
    copied: 'Alamat tersalin',
  },
  en: {
    nav: { about: 'About', education: 'Education', skills: 'Skills', work: 'Experience', projects: 'Projects', certs: 'Certificates', contact: 'Contact' },
    skip: 'Skip to content',
    menu: 'Open menu',
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
    lead: 'Web developer from Badung, Bali. I create modern websites and web applications with clean, efficient, and scalable code.',
    mail: 'Send an email',
    seeWork: 'See projects',
    rebuild: 'Break and rebuild',
    photoAlt: 'I Gede Bayu Widiastika smiling, wearing glasses and a black and white patterned shirt',
    gradAlt: 'Bayu in a graduation cap and gown with a medal',
    about: 'About me',
    aboutBody: 'I am a web developer with experience in building various websites. I enjoy sharing knowledge and discussing technology. I am disciplined, hardworking, and always eager to learn new things. I work well in teams and strive to deliver the best results in every project.',
    quote: 'Insult me, I won’t fall. Praise me, I’ll say thanks, bro.',
    education: 'Education',
    educationNote: 'My education gave me a strong foundation in technology, problem solving, and continuous learning. Each stage contributes to the skills I apply as a web developer.',
    skills: 'Skills',
    work: 'Experience',
    workNote: 'This tower was built from the bottom up: its foundation is two internships in 2018. Click a brick to open its story.',
    projects: 'Projects',
    visit: 'Open website',
    projectsNote: 'I have helped build more than 150 websites and systems for government, companies, and universities. Here is a selection.',
    cats: { all: 'All', gov: 'Government', private: 'Private sector', edu: 'Education', biz: 'Business' },
    certs: 'Certificates',
    contact: 'Let’s build something',
    contactBody: 'Have a project in mind or want to discuss new opportunities? Reach out, I’d be happy to connect and collaborate.',
    copy: 'Copy address',
    copied: 'Address copied',
  },
}
