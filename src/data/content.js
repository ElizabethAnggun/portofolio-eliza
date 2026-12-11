// All editable content lives here. Replace PLACEHOLDER values with real ones.
// Text content is provided in two languages: English (en) and Indonesian (id).
export const profile = {
  name:'Elizabeth Anggun Lejartiastuti', initials:'EA',
  photo:'/assets/profile/photo.png',
  photoAbout:'/assets/profile/about.png',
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
      titlePre:'My Areas of ', titleHl:'Expertise', hint:'Click a card to see the details.', viewDetails:'View details',
      items:[
        {n:'01',icon:'Cloud',title:'Cloud Computing & DevOps',desc:'Exploring servers, deployment and infrastructure fundamentals.',thumb:'/assets/expertise/cloud.png',doc:null,overview:'I started with the Linux terminal, then moved on to deploying web services with Docker and Nginx. Along the way I learned to manage and monitor servers and keep deployments running smoothly, using Git and GitHub for version control.',skills:['Linux Administration','Docker','Nginx','Server Deployment','Server Monitoring','Load Balancing','Git & GitHub']},
        {n:'02',icon:'ShieldCheck',title:'Cyber Security',desc:'Learning security fundamentals through study and CTF practice.',thumb:'/assets/expertise/cyber-security.jpg',doc:null,overview:'My interest in security grew from learning how systems can be attacked and defended. I study security and network fundamentals and practise through Capture The Flag (CTF) competitions with a teammate, which trained me in basic vulnerability analysis and security awareness.',skills:['Cybersecurity Fundamentals','Network Security Fundamentals','Capture The Flag (CTF)','Security Awareness','Basic Vulnerability Analysis']},
        {n:'03',icon:'Code2',title:'Web Development',desc:'Building interfaces and full-stack web applications.',thumb:'/assets/expertise/web.png',doc:null,overview:'I began with HTML, CSS and JavaScript, then continued to React and Next.js for building interfaces and full-stack applications. I also use TypeScript, PostgreSQL and Prisma when a project needs a database and a structured data flow.',skills:['HTML','CSS','JavaScript','React','Next.js','TypeScript','PostgreSQL','Prisma']},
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
      label:'About Me',
      hi:'Hi!',
      desc:"I believe technology is more than just writing code. It's about understanding problems, exploring possibilities, and creating solutions that make a difference.",
      info:['SMK Telkom Sidoarjo','Information Systems, Networks & Applications'],
      education:'Education', skills:'Skills',
      topSkills:['Linux Administration','Docker','Nginx','Server Monitoring','Cybersecurity Fundamentals','Capture The Flag (CTF)','HTML & CSS','JavaScript','React','Laravel'],
    },
    portfolio:{
      titlePre:"Let's Have a Look at ", titleHl:'My Portfolio',
      view:'View Project', open:'Open Project', noLink:'Project link: not available yet.',
      categories:['All Projects','Web Development','UI/UX Design','IoT & Smart Systems','Digital Innovation'],
      items:[
        {n:'01',name:'BizKit',cat:'Web Development',status:'Prototype',tech:['TECH STACK — PLACEHOLDER'],desc:'A digital assistant website to help F&B MSMEs manage content ideas, promotional designs, content calendars, and financial records.',link:null,thumb:'/assets/portofolio/bizkit.png'},
        {n:'02',name:'SOERA',cat:'UI/UX Design',status:'Concept',tech:['Figma (PLACEHOLDER)'],desc:'A communication and BISINDO learning app concept to support digital accessibility for Deaf friends and people with speech impairments.',link:null,thumb:'/assets/portofolio/soera.png'},
        {n:'03',name:'Smart City',cat:'IoT & Smart Systems',status:'Prototype',tech:['ESP32'],desc:'An ESP32-based Smart City project with air quality monitoring, smart street lighting, traffic monitoring, and pedestrian crossing features.',link:null,thumb:'/assets/portofolio/urbanpulse.png'},
        {n:'04',name:'OLIO',cat:'IoT & Smart Systems',status:'Prototype',tech:['IoT (PLACEHOLDER)'],desc:'An IoT project for monitoring and improving the tofu dregs fermentation process.',link:null,thumb:'/assets/portofolio/olio.png'},
        {n:'05',name:'TALOKA',cat:'Digital Innovation',status:'Concept',tech:['TECH STACK — PLACEHOLDER'],desc:'A custom bag platform concept connecting consumers with local bag craftsmen from Tanggulangin.',link:null,thumb:'/assets/portofolio/taloka.png'},
        {n:'06',name:'JHIC 2.0',cat:'Web Development',status:'Concept',tech:['TECH STACK — PLACEHOLDER'],desc:'A school website concept with features for major information, alumni, industry partners, achievements, and school facilities.',link:null,thumb:'/assets/portofolio/jhic.png'},
      ],
    },
    contact:{
      titlePre:'Have an Idea or Opportunity?', titleHl:"Let's Connect!",
      desc:"I'm always excited to connect with people, collaborate on interesting ideas, and explore opportunities to learn and grow together.",
      getInTouch:'Get in Touch',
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
      greet:"Hi, I'm ", name:'Elizabeth.', role:'Junior Cloud Engineer', roleAfter:' & Cyber Security Enthusiast.',
      desc:'Seorang siswa SMK yang mendalami Sistem Informasi, Jaringan, dan Aplikasi, dengan minat besar pada Cloud Computing, DevOps, dan Cyber Security. Antusias mengeksplorasi teknologi, mengembangkan solusi berbasis web, dan membangun proyek nyata melalui pembelajaran dan kolaborasi.',
      ctaWork:'Jelajahi Karya Saya', ctaContact:'Hubungi Saya', scroll:'Gulir',
    },
    expertise:{
      titlePre:'Bidang ', titleHl:'Keahlian Saya', hint:'Klik selengkapnya untuk melihat detail.', viewDetails:'Selengkapnya',
      items:[
        {n:'01',icon:'Cloud',title:'Cloud Computing & DevOps',desc:'Menjelajahi server, deployment, dan dasar-dasar infrastruktur.',thumb:'/assets/expertise/cloud.png',doc:null,overview:'Saya mulai dari penggunaan terminal Linux, kemudian mengembangkan layanan web menggunakan Docker dan Nginx. Saya juga membangun monitoring server menggunakan Uptime Kuma serta menerapkan load balancing untuk mengelola distribusi trafik.',skills:['Linux Administration','Docker','Nginx','Server Deployment','Server Monitoring','Load Balancing','Git & GitHub']},
        {n:'02',icon:'ShieldCheck',title:'Cyber Security',desc:'Mempelajari dasar keamanan melalui pembelajaran dan latihan CTF.',thumb:'/assets/expertise/cyber-security.jpg',doc:null,overview:'Saya telah mengikuti tiga kompetisi Capture The Flag (CTF) dan mengerjakan project pengujian SQL Injection untuk mempelajari keamanan aplikasi web.',skills:['Cybersecurity Fundamentals','Network Security Fundamentals','Capture The Flag (CTF)','Security Awareness','Basic Vulnerability Analysis']},
        {n:'03',icon:'Code2',title:'Web Development',desc:'Membangun antarmuka dan aplikasi web full-stack.',thumb:'/assets/expertise/web.png',doc:null,overview:'Saya telah mengembangkan berbagai proyek website, mulai dari HTML, CSS, dan SQL, kemudian menggunakan Laravel hingga dapat menggunakan JavaScript, React, Next.js, dan TypeScript.',skills:['HTML','CSS','JavaScript','React','Next.js','TypeScript','PostgreSQL','Prisma']},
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
      label:'Tentang Saya',
      hi:'Hai!',
      desc:'Saya percaya teknologi lebih dari sekadar menulis kode. Teknologi adalah tentang memahami masalah, mengeksplorasi kemungkinan, dan menciptakan solusi yang memberi dampak.',
      info:['SMK Telkom Sidoarjo','Sistem Informasi, Jaringan & Aplikasi'],
      education:'Pendidikan', skills:'Keahlian',
      topSkills:['Linux Administration','Docker','Nginx','Server Monitoring','Cybersecurity Fundamentals','Capture The Flag (CTF)','HTML & CSS','JavaScript','React','Laravel'],
    },
    portfolio:{
      titlePre:'Mari Lihat ', titleHl:'Portofolio Saya',
      view:'Lihat Proyek', open:'Buka Proyek', noLink:'Tautan proyek: belum tersedia.',
      categories:['Semua Proyek','Web Development','UI/UX Design','IoT & Smart Systems','Inovasi Digital'],
      items:[
        {n:'01',name:'BizKit',cat:'Web Development',status:'Prototipe',tech:['TECH STACK — PLACEHOLDER'],desc:'Website digital assistant untuk membantu UMKM F&B dalam pengelolaan ide konten, desain promosi, kalender konten, dan pencatatan keuangan.',link:null,thumb:'/assets/portofolio/bizkit.png'},
        {n:'02',name:'SOERA',cat:'UI/UX Design',status:'Konsep',tech:['Figma (PLACEHOLDER)'],desc:'Konsep aplikasi komunikasi dan pembelajaran BISINDO untuk mendukung aksesibilitas digital bagi teman Tuli dan penyandang hambatan bicara.',link:null,thumb:'/assets/portofolio/soera.png'},
        {n:'03',name:'Smart City',cat:'IoT & Smart Systems',status:'Prototipe',tech:['ESP32'],desc:'Proyek Smart City berbasis ESP32 dengan fitur monitoring kualitas udara, smart street lighting, traffic monitoring, dan pedestrian crossing.',link:null,thumb:'/assets/portofolio/urbanpulse.png'},
        {n:'04',name:'OLIO',cat:'IoT & Smart Systems',status:'Prototipe',tech:['IoT (PLACEHOLDER)'],desc:'Proyek IoT untuk monitoring dan pengembangan proses fermentasi ampas tahu.',link:null,thumb:'/assets/portofolio/olio.png'},
        {n:'05',name:'TALOKA',cat:'Inovasi Digital',status:'Konsep',tech:['TECH STACK — PLACEHOLDER'],desc:'Konsep platform custom bag yang menghubungkan konsumen dengan pengrajin tas lokal Tanggulangin.',link:null,thumb:'/assets/portofolio/taloka.png'},
        {n:'06',name:'JHIC 2.0',cat:'Web Development',status:'Konsep',tech:['TECH STACK — PLACEHOLDER'],desc:'Pengembangan konsep website sekolah dengan fitur informasi jurusan, alumni, mitra industri, prestasi, dan fasilitas sekolah.',link:null,thumb:'/assets/portofolio/jhic.png'},
      ],
    },
    contact:{
      titlePre:'Punya Ide atau Peluang?', titleHl:'Ayo Terhubung!',
      desc:'Saya selalu senang terhubung dengan banyak orang, berkolaborasi untuk ide-ide menarik, dan mengeksplorasi peluang untuk belajar dan tumbuh bersama.',
      getInTouch:'Hubungi Saya',
    },
    footer:{
      about:'Junior Cloud Engineer & Cyber Security Enthusiast, belajar dan membangun satu proyek dalam satu waktu.',
      nav:'Navigasi', contact:'Kontak', rights:'Seluruh hak cipta dilindungi.',
    },
  },
}
