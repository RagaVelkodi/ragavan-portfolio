// Edit these lists to update the projects, skills and hero slides.
const projects = [
  { id:"health", title:"Enterprise Healthcare Platform", category:"Backend", tag:"Production experience", short:"Healthcare application modules, secure APIs and responsive clinical workflows.", desc:"Developed and maintained modules for an enterprise healthcare web application running in production. Work included backend services, secure API integration, SQL data processing and responsive front-end features.", tools:["C#","ASP.NET Core","Web API","Angular","SQL Server","JWT Authentication"], where:"Core Solutions, Inc.", mark:"EHR", poster:"health", featured:true },
  { id:"textile", title:"Online Textile Billing System", category:"Business", tag:"Business system", short:"A billing application built to support textile business operations.", desc:"Developed and maintained an Online Textile Billing System using ASP.NET MVC, Entity Framework, C# and SQL Server.", tools:["ASP.NET MVC","C#","Entity Framework","SQL Server"], where:"Vilora Technology", mark:"BILL", poster:"billing", featured:true },
  { id:"training", title:"Training Institute Management", category:"Frontend", tag:"Management platform", short:"Student management, attendance tracking, reporting and administration.", desc:"Built a Training Institute Management System with modules for student management, attendance tracking, reporting and administration.", tools:["Angular","TypeScript","ASP.NET Core Web API","SQL Server"], where:"Vilora Technology", mark:"EDU", poster:"management", featured:true },
  { id:"charity", title:"Charity Trust Management", category:"Business", tag:"Web application", short:"Charity website and application with online payments through Razorpay.", desc:"Developed a Charity Trust Management website and web application using Angular, ASP.NET Core Web API and MySQL, and integrated the Razorpay payment gateway for online payments.", tools:["Angular","ASP.NET Core Web API","MySQL","Razorpay"], where:"Vilora Technology", mark:"CARE", poster:"charity" },
  { id:"client", title:"International Client Delivery", category:"Backend", tag:"Team leadership", short:"Full-stack delivery and technical mentoring for Japan and New Zealand client projects.", desc:"Led end-to-end development and delivery of client projects for Japan and New Zealand markets, including requirement analysis, solution design, development planning, testing and production deployment.", tools:["Angular","ASP.NET Core","C#","Entity Framework","SQL Server","Web APIs","Git"], where:"Sarbajira Software", mark:"GLOBAL", poster:"health" },
  { id:"windows", title:"Windows Business Applications", category:"Business", tag:"Desktop + web", short:"Windows-based business applications integrated with ASP.NET and SQL Server.", desc:"Designed, coded and supported Windows-based business applications using VB.NET integrated with ASP.NET and SQL Server backend systems.", tools:["VB.NET","ASP.NET","SQL Server"], where:"Vilora Technology", mark:"WIN", poster:"management" }
];
const skillData = [
  ["C# / .NET","Backend"],["ASP.NET Core & Web API","Backend"],["Microservices & API-first services","Backend"],["Entity Framework & LINQ","Backend"],
  ["Angular","Frontend"],["TypeScript / JavaScript","Frontend"],["HTML5 / CSS3 / Bootstrap","Frontend"],
  ["SQL Server / T-SQL / MySQL","Database"],["REST APIs, JWT & OAuth","Integration and security"],
  ["Git / GitHub / Jira","Tools"],["AWS S3 & Amazon Bedrock","Cloud"],["Azure, Docker & CI/CD","Learning"]
];
const featured = [
  { eyebrow:".NET Full-Stack Developer", title:"Building reliable digital experiences.", desc:"I'm Ragavan. I develop production-ready web applications with C#, ASP.NET Core, Angular and SQL, from backend APIs to responsive user interfaces." },
  { eyebrow:"Enterprise healthcare", title:"Healthcare software, from API to screen.", desc:"Contributed to a production enterprise healthcare platform with C#, ASP.NET Core, Angular, secure REST APIs and SQL Server.", id:"health" },
  { eyebrow:"Business application", title:"Simplifying textile billing workflows.", desc:"Built and maintained an Online Textile Billing System with ASP.NET MVC, Entity Framework, C# and SQL Server.", id:"textile" },
  { eyebrow:"Management platform", title:"Connecting people, learning and operations.", desc:"Developed training institute management features for student administration, attendance and reporting.", id:"training" }
];
const shelf = document.getElementById("projectShelf");
const dialog = document.getElementById("projectDialog");
let currentSlide = 0;

function projectCard(p) {
  return `<article class="project-card">
    <div class="poster ${p.poster}" aria-hidden="true"><span class="poster-mark">${p.mark}</span></div>
    <div class="card-body"><div class="card-top"><span class="verified">${p.tag}</span></div>
      <h3>${p.title}</h3><p>${p.short}</p><div class="card-foot"><button type="button" class="text-link" data-detail="${p.id}" aria-label="Details of ${p.title}">View details</button><span class="muted" style="font-size:.7rem">${p.category}</span></div></div>
  </article>`;
}
function renderProjects(filter="All") {
  shelf.innerHTML = projects.filter(p => filter==="All" || p.category===filter).map(projectCard).join("");
  window.motion?.cards();
}
function renderSkills() {
  document.getElementById("skillsGrid").innerHTML = skillData.map(([name,group]) =>
    `<article class="skill"><div class="skill-head"><span>${name}</span></div><small>${group}</small></article>`
  ).join("");
}
function openDetail(id) {
  const p = projects.find(x=>x.id===id); if (!p) return;
  document.getElementById("detailTitle").textContent = p.title;
  document.getElementById("detailCategory").textContent = p.tag;
  document.getElementById("detailDescription").textContent = p.desc;
  document.getElementById("detailTools").innerHTML = p.tools.map(t=>`<li>${t}</li>`).join("");
  document.getElementById("detailWhere").textContent = p.where;
  dialog.showModal();
}
function showSlide(index) {
  currentSlide=(index+featured.length)%featured.length;
  const f=featured[currentSlide], watch=document.getElementById("heroWatch");
  document.getElementById("heroEyebrow").textContent=f.eyebrow;
  document.getElementById("heroTitle").textContent=f.title;
  document.getElementById("heroDescription").textContent=f.desc;
  window.motion?.hero();
  watch.textContent=f.id?"View details":"View projects";
  watch.onclick=f.id?(e)=>{e.preventDefault();openDetail(f.id);}:null;
  document.getElementById("heroDots").innerHTML=featured.map((_,i)=>`<button class="dot ${i===currentSlide?"active":""}" aria-label="Show featured project ${i+1}" aria-pressed="${i===currentSlide}" data-slide="${i}"></button>`).join("");
}
document.addEventListener("click", e=>{
  const detail=e.target.closest("[data-detail]"); if(detail){e.preventDefault();openDetail(detail.dataset.detail);}
  const dot=e.target.closest("[data-slide]"); if(dot) showSlide(Number(dot.dataset.slide));
});
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>{b.classList.remove("active");b.setAttribute("aria-pressed","false");});
  btn.classList.add("active");btn.setAttribute("aria-pressed","true");renderProjects(btn.dataset.filter);
}));
document.getElementById("heroPrev").addEventListener("click",()=>showSlide(currentSlide-1));
document.getElementById("heroNext").addEventListener("click",()=>showSlide(currentSlide+1));
document.getElementById("detailClose").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
const menuToggle=document.getElementById("menuToggle"), navLinks=document.getElementById("navLinks");
menuToggle.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.textContent=open?"×":"☰";});
navLinks.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{navLinks.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.textContent="☰";}));
window.addEventListener("scroll",()=>document.getElementById("topNav").classList.toggle("scrolled",window.scrollY>10),{passive:true});
document.getElementById("contactForm").addEventListener("submit",e=>{
  e.preventDefault();
  const name=document.getElementById("visitorName").value.trim();
  const email=document.getElementById("visitorEmail").value.trim();
  const message=document.getElementById("visitorMessage").value.trim();
  const subject=encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body=encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nProject / opportunity details:\n${message}`);
  window.location.href=`mailto:ragavanpazhanivel204@gmail.com?subject=${subject}&body=${body}`;
});
document.getElementById("year").textContent=new Date().getFullYear();
renderProjects(); renderSkills(); showSlide(0);
