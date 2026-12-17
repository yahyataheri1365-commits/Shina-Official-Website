const menuToggle=document.getElementById("menuToggle");
const nav=document.getElementById("nav");
menuToggle?.addEventListener("click",()=>nav.classList.toggle("open"));
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const year=document.getElementById("year");
if(year) year.textContent=new Date().getFullYear();
// Keep the APK action disabled until the signed installer is uploaded.
const apkButton=document.getElementById("apkButton");
if(apkButton){
  apkButton.addEventListener("click",(event)=>{
    if(apkButton.getAttribute("aria-disabled")==="true"){
      event.preventDefault();
      document.getElementById("apkStatus")?.scrollIntoView({behavior:"smooth",block:"center"});
    }
  });
}
