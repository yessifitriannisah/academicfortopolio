const translations = {
 id:{
  navAbout:"Profil",navResearch:"Penelitian",navPublications:"Publikasi",navService:"Pengabdian",navTeaching:"Pengajaran",navWorks:"Karya",navContact:"Kontak ↗",
  heroEyebrow:"PORTOFOLIO AKADEMIK & PROFESIONAL",heroHello:"Halo, saya",heroRole:"Dosen Teknik Informatika · Lektor",heroDesc:"Menghubungkan pendidikan, penelitian, dan inovasi teknologi untuk menghadirkan solusi digital yang berdampak.",heroExplore:"Jelajahi Karya",heroConnect:"Terhubung",portraitNote:"Ganti dengan foto profesional",academicFocus:"Fokus Akademik",
  aboutTitle:"Profil Akademik",aboutLead:"Komitmen pada pengembangan ilmu, pembelajaran bermakna, dan pemanfaatan teknologi untuk masyarakat.",aboutIdentity:"IDENTITAS",aboutBio:"Dosen pada Program Studi Teknik Informatika, Fakultas Teknik dan Komputer, Universitas Harapan Medan. Memiliki latar belakang Magister Ilmu Komputer dan fokus pada pengembangan serta penerapan teknologi informasi.",labelPosition:"Jabatan Akademik",position:"Lektor",labelEducation:"Pendidikan",education:"S2 Magister Ilmu Komputer",labelInstitution:"Institusi",expertiseLabel:"BIDANG KEAHLIAN",expDss:"Sistem Pendukung Keputusan",expSoftware:"Pengembangan Perangkat Lunak",expIt:"Teknologi Informasi",
  researchTitle:"Penelitian",researchLead:"Eksplorasi dan pengembangan solusi berbasis komputasi, sistem cerdas, dan teknologi interaktif.",researchProjectDesc:"Kegiatan penelitian yang mengembangkan pengalaman edukasi melalui teknologi Mixed Reality.",statusData:"Informasi ringkas · lengkapi dengan luaran dan dokumen resmi",researchTopics:"Topik dan rekam jejak publikasi",
  publicationsTitle:"Publikasi Ilmiah",publicationsLead:"Daftar publikasi dikelola dari satu berkas data agar mudah diperbarui dan ditelusuri.",publicationNote:"Judul pada daftar awal perlu diverifikasi kembali dengan metadata artikel (penulis, jurnal, volume, halaman, DOI, dan tahun).",
  serviceTitle:"Pengabdian kepada Masyarakat",serviceLead:"Penerapan keilmuan untuk mendampingi komunitas, UMKM, dan institusi melalui solusi digital.",serviceProjectDesc:"Program pengabdian yang mengintegrasikan dukungan teknologi, penguatan legalitas, dan pemasaran digital bagi UMKM.",serviceStatus:"Lengkapi nama mitra, lokasi, tim, dokumentasi, dan capaian.",
  teachingTitle:"Pengajaran",teachingLead:"Pembelajaran Informatika yang menggabungkan fondasi konsep, praktik, pemecahan masalah, dan inovasi.",teachingQuote:"Belajar. Berlatih. Berkarya. Berinovasi.",teachOne:"Teknologi Informasi",teachTwo:"Analisis dan Perancangan Perangkat Lunak",teachThree:"Data Mining dan Pemrograman",teachFour:"Multimedia dan Teknologi Interaktif",
  worksTitle:"Buku, Karya & Inovasi",worksLead:"Dokumentasi karya akademik dan pengembangan media maupun aplikasi teknologi.",innovationTitle:"Karya dan inovasi",contactTitle:"Mari Bangun Kolaborasi",contactLead:"Terbuka untuk kolaborasi penelitian, pengabdian kepada masyarakat, pengembangan teknologi, dan kegiatan akademik.",footerRights:"Seluruh hak cipta dilindungi.",backTop:"Kembali ke atas ↑",searchPlaceholder:"Cari judul publikasi...",allYears:"Semua tahun",empty:"Belum ada data yang ditampilkan.",publisher:"Penerbit",isbn:"ISBN belum ditambahkan",year:"Tahun belum ditambahkan",details:"Detail segera dilengkapi"
 },
 en:{
  navAbout:"About",navResearch:"Research",navPublications:"Publications",navService:"Community",navTeaching:"Teaching",navWorks:"Works",navContact:"Contact ↗",
  heroEyebrow:"ACADEMIC & PROFESSIONAL PORTFOLIO",heroHello:"Hello, I am",heroRole:"Informatics Engineering Lecturer · Senior Lecturer",heroDesc:"Connecting education, research, and technological innovation to create meaningful digital solutions.",heroExplore:"Explore My Work",heroConnect:"Get in Touch",portraitNote:"Replace with professional portrait",academicFocus:"Academic Focus",
  aboutTitle:"Academic Profile",aboutLead:"Committed to advancing knowledge, meaningful learning, and the use of technology for society.",aboutIdentity:"IDENTITY",aboutBio:"Lecturer in the Informatics Engineering Study Program, Faculty of Engineering and Computer Science, Universitas Harapan Medan. Holds a Master's degree in Computer Science and focuses on the development and application of information technology.",labelPosition:"Academic Rank",position:"Lektor (Senior Lecturer)",labelEducation:"Education",education:"Master's in Computer Science",labelInstitution:"Institution",expertiseLabel:"AREAS OF EXPERTISE",expDss:"Decision Support Systems",expSoftware:"Software Development",expIt:"Information Technology",
  researchTitle:"Research",researchLead:"Exploring and developing solutions in computing, intelligent systems, and interactive technologies.",researchProjectDesc:"A research project developing educational experiences through Mixed Reality technology.",statusData:"Project summary · add verified outputs and official documentation",researchTopics:"Research topics and publication record",
  publicationsTitle:"Scholarly Publications",publicationsLead:"Publication records are managed from a single data file for easy updates and discovery.",publicationNote:"Initial titles should be checked against the official article metadata (authors, journal, volume, pages, DOI, and year).",
  serviceTitle:"Community Engagement",serviceLead:"Applying academic expertise to support communities, MSMEs, and institutions through digital solutions.",serviceProjectDesc:"A community engagement program integrating technology support, business legality, and digital marketing for MSMEs.",serviceStatus:"Add partner name, location, team, documentation, and outcomes.",
  teachingTitle:"Teaching",teachingLead:"Informatics education combining conceptual foundations, practice, problem-solving, and innovation.",teachingQuote:"Learn. Practice. Create. Innovate.",teachOne:"Information Technology",teachTwo:"Software Analysis and Design",teachThree:"Data Mining and Programming",teachFour:"Multimedia and Interactive Technology",
  worksTitle:"Books, Works & Innovation",worksLead:"A record of academic works and the development of learning media and technology applications.",innovationTitle:"Works and innovation",contactTitle:"Let's Build Collaboration",contactLead:"Open to research collaboration, community engagement, technology development, and academic activities.",footerRights:"All rights reserved.",backTop:"Back to top ↑",searchPlaceholder:"Search publication titles...",allYears:"All years",empty:"No records to display yet.",publisher:"Publisher",isbn:"ISBN not added",year:"Year not added",details:"Details to be completed"
 }
};
let currentLang="id";
const $=(s)=>document.querySelector(s);
function t(key){return translations[currentLang][key]||translations.id[key]||key}
function applyLanguage(){
 document.documentElement.lang=currentLang;
 document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
 $("#publicationSearch").placeholder=t("searchPlaceholder");
 $("#langToggle").innerHTML=currentLang==="id"?"<b>ID</b> <span>|</span> EN":"ID <span>|</span> <b>EN</b>";
 renderAll();
}
$("#langToggle").addEventListener("click",()=>{currentLang=currentLang==="id"?"en":"id";applyLanguage()});
$("#menuToggle").addEventListener("click",()=>$("#nav").classList.toggle("open"));
$("#nav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>$("#nav").classList.remove("open")));
const data=window.PORTFOLIO_DATA||{};
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function cards(items,container,kind){
 const el=$(container); if(!el)return;
 el.innerHTML=items.length?items.map((x,i)=>`<article class="mini-card"><div class="mini-card-top"><span>${String(i+1).padStart(2,"0")}</span><small>${esc(x.year||x.type||x.category||"ACADEMIC")}</small></div><h4>${esc(x.title)}</h4>${x.desc?`<p>${esc(x.desc)}</p>`:""}${x.link?`<a href="${esc(x.link)}" target="_blank" rel="noopener">Open record ↗</a>`:`<span class="muted">${t("details")}</span>`}</article>`).join(""):`<p class="muted">${t("empty")}</p>`;
}
function renderPublications(){
 const q=$("#publicationSearch").value.toLowerCase(),yr=$("#yearFilter").value;
 const list=(data.publications||[]).filter(x=>(x.title||"").toLowerCase().includes(q)&&(yr==="all"||x.year===yr));
 $("#publicationList").innerHTML=list.length?list.map((x,i)=>`<article class="publication-row"><span class="pub-number">${String(i+1).padStart(2,"0")}</span><div><h4>${esc(x.title)}</h4><p>${esc(x.category||"Scholarly publication")} ${x.year?"· "+esc(x.year):"· "+(currentLang==="id"?"Tahun belum diverifikasi":"Year to be verified")}</p></div>${x.link?`<a href="${esc(x.link)}" target="_blank" rel="noopener">↗</a>`:"<span class='pub-pending'>—</span>"}</article>`).join(""):`<p class="muted">${t("empty")}</p>`;
}
function renderBooks(){
 $("#bookList").innerHTML=(data.books||[]).map((b,i)=>`<article class="book-card"><div class="book-cover"><div class="book-cover-inner"><span>YF / BOOKS</span><b>${esc(b.title)}</b><small>${esc(b.publisher||"")}</small></div></div><div class="book-info"><span class="tag">${currentLang==="id"?"BUKU":"BOOK"}</span><h4>${esc(b.title)}</h4><p>${t("publisher")}: ${esc(b.publisher||"—")}</p><small>${b.year?esc(b.year):t("year")} · ${b.isbn?esc(b.isbn):t("isbn")}</small></div></article>`).join("");
}
function renderAll(){
 cards(data.research||[],"#researchList","research");cards(data.communityService||[],"#serviceList","service");cards(data.innovations||[],"#innovationList","innovation");renderPublications();renderBooks();
 const years=[...new Set((data.publications||[]).map(x=>x.year).filter(Boolean))].sort().reverse();
 const select=$("#yearFilter"),old=select.value;select.innerHTML=`<option value="all">${t("allYears")}</option>`+years.map(y=>`<option value="${esc(y)}">${esc(y)}</option>`).join("");select.value=years.includes(old)?old:"all";
}
$("#publicationSearch").addEventListener("input",renderPublications);$("#yearFilter").addEventListener("change",renderPublications);
$("#yearNow").textContent=new Date().getFullYear();applyLanguage();
