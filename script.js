const menuToggle=document.getElementById("menuToggle");
const nav=document.getElementById("nav");
menuToggle?.addEventListener("click",()=>nav.classList.toggle("open"));
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const year=document.getElementById("year");
if(year) year.textContent=new Date().getFullYear();
// APK is bundled locally at assets/shina.apk; use a direct download link.
const apkButton=document.getElementById("apkButton");
if(apkButton){apkButton.href="assets/shina.apk";apkButton.setAttribute("download","Shina.apk");}
