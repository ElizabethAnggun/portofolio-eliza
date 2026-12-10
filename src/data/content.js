// All editable content lives here. Replace PLACEHOLDER values with real ones.
// Text content is provided in two languages: English (en) and Indonesian (id).
export const profile = {
  name:'Elizabeth Anggun Lejartiastuti', initials:'EA',
  photo:'/assets/profile/photo.png',
  email:'your.email@example.com', // PLACEHOLDER
  socials:[
    {label:'LinkedIn', href:'#', note:'PLACEHOLDER'},
    {label:'GitHub', href:'#', note:'PLACEHOLDER'},
    {label:'Instagram', href:'#', note:'PLACEHOLDER'}],
}

// Section ids in the same order as the nav labels of each language.
export const navTargets = ['home','about','expertise','journey','portfolio','contact']

export const content = {
  en: {
    nav:['Home','About','Expertise','Journey','Portfolio','Contact'],
    hero:{
      badge:'Open to internship & work',
      greet:"Hi, I'm ", name:'Elizabeth.', role:'Junior Cloud Engineer', roleAfter:' & Cyber Security Enthusiast.',
      desc:'A vocational high school student specializing in Information Systems, Networks, and Applications, with a keen interest in Cloud Computing, DevOps, and Cyber Security. Enthusiastic about exploring technology, developing web-based solutions, and building practical projects through learning and collaboration.',
      ctaWork:'Explore My Work', ctaContact:'Get In Touch', scroll:'Scroll',
    },
    expertise:{
      titlePre:'My Areas of ', titleHl:'Expertise', hint:'Drag or swipe to explore.',
      items:[
        {n:'01',icon:'Cloud',title:'Cloud Computing & DevOps',desc:'Exploring servers, deployment and infrastructure fundamentals.',skills:['Linux Administration','Docker','Nginx','Server Deployment','Server Monitoring','Load Balancing','Git & GitHub']},
        {n:'02',icon:'Code2',title:'Web Development',desc:'Building interfaces and full-stack web applications.',skills:['HTML','CSS','JavaScript','React','Next.js','TypeScript','PostgreSQL','Prisma']},
        {n:'03',icon:'ShieldCheck',title:'Cyber Security',desc:'Learning security fundamentals through study and CTF practice.',skills:['Cybersecurity Fundamentals','Network Security Fundamentals','Capture The Flag (CTF)','Security Awareness','Basic Vulnerability Analysis']},
      ],
    },
    journey:{
      titlePre:'My ', titleHl:'Learning Journey',
      items:[
        {title:'Learning Web Development',desc:'Started with HTML, CSS and JavaScript, then moved to React and Next.js.'},
        {title:'Exploring Linux & Networking',desc:'Getting comfortable with the terminal, servers and network basics.'},
        {title:'Building Cloud Infrastructure',desc:'Practising deployment with Docker, Nginx and monitoring.'},
        {title:'Exploring Cyber Security',desc:'Studying security fundamentals and basic vulnerability analysis.'},
        {title:'Participating in CTF Competitions',desc:'Joining CTF events together with a teammate.'},
        {title:'Developing Digital Projects',desc:'Turning ideas into web, UI/UX and IoT projects.'},
      ],
      period:'20XX — PLACEHOLDER',
    },
    about:{
      titlePre:'Why ', titleHl:'Work With Me?',
      desc:"I believe technology is more than just writing code. It's about understanding problems, exploring possibilities, and creating solutions that make a difference.",
      cta:'More About Me',
      traits:['Curious Mindset','Continuous Learning','Problem Solving','Team Collaboration'],
    },
    portfolio:{
      titlePre:"Let's Have a Look at ", titleHl:'My Portfolio',
      view:'View Project', open:'Open Project', noLink:'Project link: not available yet.',
      categories:['All Projects','Web Development','UI/UX Design','IoT & Smart Systems','Digital Innovation'],
      items:[
        {n:'01',name:'BizKit',cat:'Web Development',status:'Prototype',tech:['TECH STACK — PLACEHOLDER'],desc:'A digital assistant website to help F&B MSMEs manage content ideas, promotional designs, content calendars, and financial records.',link:null,thumb:null},
        {n:'02',name:'SOERA',cat:'UI/UX Design',status:'Concept',tech:['Figma (PLACEHOLDER)'],desc:'A communication and BISINDO learning app concept to support digital accessibility for Deaf friends and people with speech impairments.',link:null,thumb:null},
        {n:'03',name:'UrbanPulse',cat:'IoT & Smart Systems',status:'Prototype',tech:['ESP32'],desc:'An ESP32-based Smart City project with air quality monitoring, smart street lighting, traffic monitoring, and pedestrian crossing features.',link:null,thumb:null},
        {n:'04',name:'OLIO',cat:'IoT & Smart Systems',status:'Prototype',tech:['IoT (PLACEHOLDER)'],desc:'An IoT project for monitoring and improving the tofu dregs fermentation process.',link:null,thumb:null},
        {n:'05',name:'TALOKA',cat:'Digital Innovation',status:'Concept',tech:['TECH STACK — PLACEHOLDER'],desc:'A custom bag platform concept connecting consumers with local bag craftsmen from Tanggulangin.',link:null,thumb:null},
        {n:'06',name:'JHIC 2.0',cat:'Web Development',status:'Concept',tech:['TECH STACK — PLACEHOLDER'],desc:'A school website concept with features for major information, alumni, industry partners, achievements, and school facilities.',link:null,thumb:null},
      ],
    },
    achievements:{
      titlePre:'Milestones That ', titleHl:'Shape My Journey',
      items:[
        {title:'JCC CTF',text:'Participated as a two-person team.'},
        {title:'IONIC CTF',text:'Participated as a two-person team.'},
        {title:'TECH FEST / MONSTERO CTF',text:'Participated as a two-person team.'},
      ],
    },
    blog:{
      titlePre:'Notes From My ', titleHl:'Learning Journey',
      emptyPre:'Notes are coming soon. Add real posts in ',
      cats:['Cloud Computing','Web Development','Cyber Security','Technology','Learning Journey'],
      posts:[], // {title,cat,date,excerpt,href}
    },
    contact:{
      titlePre:'Have an Idea or Opportunity?', titleHl:"Let's Connect!",
      desc:"I'm always excited to connect with people, collaborate on interesting ideas, and explore opportunities to learn and grow together.",
      labels:{name:'Name',email:'Email',subject:'Subject',message:'Message'},
      send:'Send Message',
      fbPre:'Your message is valid, but it has ', fbNot:'not been sent', fbMid:': no backend is connected yet. ', fbLink:'Send via your email app', fbPost:' instead.',
      err:{name:'Please enter your name.',email:'Please enter a valid email.',subject:'Please enter a subject.',message:'Message must be at least 10 characters.'},
    },
    footer:{
      about:'Junior Cloud Engineer & Cyber Security Enthusiast, learning and building one project at a time.',
      nav:'Navigation', contact:'Contact', rights:'All rights reserved.',
    },
  },
  id: {
    nav:['Beranda','Tentang','Keahlian','Perjalanan','Portofolio','Kontak'],
    hero:{
      badge:'Terbuka untuk magang & bekerja',
      greet:'Hai, saya ', name:'Elizabeth.', role:'Junior Cloud Engineer', roleAfter:' & Antusias Cyber Security.',
      desc:'Seorang siswa SMK yang mendalami Sistem Informasi, Jaringan, dan Aplikasi, dengan minat besar pada Cloud Computing, DevOps, dan Cyber Security. Antusias mengeksplorasi teknologi, mengembangkan solusi berbasis web, dan membangun proyek nyata melalui pembelajaran dan kolaborasi.',
      ctaWork:'Jelajahi Karya Saya', ctaContact:'Hubungi Saya', scroll:'Gulir',
    },
    expertise:{
      titlePre:'Bidang ', titleHl:'Keahlian Saya', hint:'Geser atau usap untuk menjelajah.',
      items:[
        {n:'01',icon:'Cloud',title:'Cloud Computing & DevOps',desc:'Menjelajahi server, deployment, dan dasar-dasar infrastruktur.',skills:['Linux Administration','Docker','Nginx','Server Deployment','Server Monitoring','Load Balancing','Git & GitHub']},
        {n:'02',icon:'Code2',title:'Web Development',desc:'Membangun antarmuka dan aplikasi web full-stack.',skills:['HTML','CSS','JavaScript','React','Next.js','TypeScript','PostgreSQL','Prisma']},
        {n:'03',icon:'ShieldCheck',title:'Cyber Security',desc:'Mempelajari dasar keamanan melalui pembelajaran dan latihan CTF.',skills:['Cybersecurity Fundamentals','Network Security Fundamentals','Capture The Flag (CTF)','Security Awareness','Basic Vulnerability Analysis']},
      ],
    },
    journey:{
      titlePre:'Perjalanan ', titleHl:'Belajar Saya',
      items:[
        {title:'Belajar Web Development',desc:'Memulai dengan HTML, CSS, dan JavaScript, lalu berlanjut ke React dan Next.js.'},
        {title:'Menjelajahi Linux & Jaringan',desc:'Berlatih dengan terminal, server, dan dasar-dasar jaringan.'},
        {title:'Membangun Infrastruktur Cloud',desc:'Berlatih deployment dengan Docker, Nginx, dan monitoring.'},
        {title:'Menjelajahi Cyber Security',desc:'Mempelajari dasar keamanan dan analisis kerentanan sederhana.'},
        {title:'Mengikuti Kompetisi CTF',desc:'Bergabung dalam event CTF bersama satu rekan tim.'},
        {title:'Mengembangkan Proyek Digital',desc:'Mengubah ide menjadi proyek web, UI/UX, dan IoT.'},
      ],
      period:'20XX — PLACEHOLDER',
    },
    about:{
      titlePre:'Mengapa ', titleHl:'Bekerja Dengan Saya?',
      desc:'Saya percaya teknologi lebih dari sekadar menulis kode. Teknologi adalah tentang memahami masalah, mengeksplorasi kemungkinan, dan menciptakan solusi yang memberi dampak.',
      cta:'Tentang Saya',
      traits:['Rasa Ingin Tahu','Pembelajar Berkelanjutan','Pemecahan Masalah','Kolaborasi Tim'],
    },
    portfolio:{
      titlePre:'Mari Lihat ', titleHl:'Portofolio Saya',
      view:'Lihat Proyek', open:'Buka Proyek', noLink:'Tautan proyek: belum tersedia.',
      categories:['Semua Proyek','Web Development','UI/UX Design','IoT & Smart Systems','Inovasi Digital'],
      items:[
        {n:'01',name:'BizKit',cat:'Web Development',status:'Prototipe',tech:['TECH STACK — PLACEHOLDER'],desc:'Website digital assistant untuk membantu UMKM F&B dalam pengelolaan ide konten, desain promosi, kalender konten, dan pencatatan keuangan.',link:null,thumb:null},
        {n:'02',name:'SOERA',cat:'UI/UX Design',status:'Konsep',tech:['Figma (PLACEHOLDER)'],desc:'Konsep aplikasi komunikasi dan pembelajaran BISINDO untuk mendukung aksesibilitas digital bagi teman Tuli dan penyandang hambatan bicara.',link:null,thumb:null},
        {n:'03',name:'UrbanPulse',cat:'IoT & Smart Systems',status:'Prototipe',tech:['ESP32'],desc:'Proyek Smart City berbasis ESP32 dengan fitur monitoring kualitas udara, smart street lighting, traffic monitoring, dan pedestrian crossing.',link:null,thumb:null},
        {n:'04',name:'OLIO',cat:'IoT & Smart Systems',status:'Prototipe',tech:['IoT (PLACEHOLDER)'],desc:'Proyek IoT untuk monitoring dan pengembangan proses fermentasi ampas tahu.',link:null,thumb:null},
        {n:'05',name:'TALOKA',cat:'Inovasi Digital',status:'Konsep',tech:['TECH STACK — PLACEHOLDER'],desc:'Konsep platform custom bag yang menghubungkan konsumen dengan pengrajin tas lokal Tanggulangin.',link:null,thumb:null},
        {n:'06',name:'JHIC 2.0',cat:'Web Development',status:'Konsep',tech:['TECH STACK — PLACEHOLDER'],desc:'Pengembangan konsep website sekolah dengan fitur informasi jurusan, alumni, mitra industri, prestasi, dan fasilitas sekolah.',link:null,thumb:null},
      ],
    },
    achievements:{
      titlePre:'Pencapaian yang ', titleHl:'Membentuk Perjalanan Saya',
      items:[
        {title:'JCC CTF',text:'Berpartisipasi sebagai tim berdua.'},
        {title:'IONIC CTF',text:'Berpartisipasi sebagai tim berdua.'},
        {title:'TECH FEST / MONSTERO CTF',text:'Berpartisipasi sebagai tim berdua.'},
      ],
    },
    blog:{
      titlePre:'Catatan dari ', titleHl:'Perjalanan Belajar',
      emptyPre:'Catatan segera hadir. Tambahkan postingan asli di ',
      cats:['Cloud Computing','Web Development','Cyber Security','Teknologi','Perjalanan Belajar'],
      posts:[], // {title,cat,date,excerpt,href}
    },
    contact:{
      titlePre:'Punya Ide atau Peluang?', titleHl:'Ayo Terhubung!',
      desc:'Saya selalu senang terhubung dengan banyak orang, berkolaborasi untuk ide-ide menarik, dan mengeksplorasi peluang untuk belajar dan tumbuh bersama.',
      labels:{name:'Nama',email:'Email',subject:'Subjek',message:'Pesan'},
      send:'Kirim Pesan',
      fbPre:'Pesanmu valid, tetapi ', fbNot:'belum terkirim', fbMid:': belum ada backend yang terhubung. ', fbLink:'Kirim lewat aplikasi email', fbPost:' saja.',
      err:{name:'Mohon masukkan nama Anda.',email:'Mohon masukkan email yang valid.',subject:'Mohon masukkan subjek.',message:'Pesan minimal 10 karakter.'},
    },
    footer:{
      about:'Junior Cloud Engineer & Cyber Security Enthusiast, belajar dan membangun satu proyek dalam satu waktu.',
      nav:'Navigasi', contact:'Kontak', rights:'Seluruh hak cipta dilindungi.',
    },
  },
}
