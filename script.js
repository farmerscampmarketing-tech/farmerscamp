"use strict";
document.documentElement.classList.add("js");
const phone = "918590083199";
const menu = document.querySelector(".menu"), nav = document.querySelector("#nav");
function closeMenu(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Open navigation");}
menu.addEventListener("click",()=>{if(nav.classList.contains("open"))closeMenu();else{nav.classList.add("open");menu.setAttribute("aria-expanded","true");menu.setAttribute("aria-label","Close navigation");}});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});
const reveal = document.querySelectorAll(".reveal");
if("IntersectionObserver" in window){const observer = new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}});},{threshold:.08});reveal.forEach(el=>observer.observe(el));}else{reveal.forEach(el=>el.classList.add("visible"));}
const form=document.querySelector("#enquiry"), checkin=form.elements.checkin, checkout=form.elements.checkout, note=document.querySelector("#form-note");
function dateISO(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");}
function nextDay(s){let [y,m,d]=s.split("-").map(Number); return dateISO(new Date(y,m-1,d+1));}
checkin.min=dateISO(new Date());checkout.min=nextDay(checkin.min);
checkin.addEventListener("change",()=>{checkout.min=nextDay(checkin.value||checkin.min);if(checkout.value&&checkout.value<checkout.min)checkout.value="";checkout.setCustomValidity("");});
checkout.addEventListener("change",()=>checkout.setCustomValidity(""));
form.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;if(checkout.value<=checkin.value){checkout.setCustomValidity("Check-out must be after check-in.");checkout.reportValidity();return;}const d=new FormData(form);const message=["Hello Farmers Camp! I would like to enquire about a stay.","","Name: "+d.get("name").trim(),"Phone: "+d.get("phone").trim(),"Check-in: "+d.get("checkin"),"Check-out: "+d.get("checkout"),"Guests: "+d.get("guests"),"Stay preference: "+d.get("stay"),"Special requests: "+(d.get("message").trim()||"None"),"","Please confirm availability and pricing."].join("\n");note.textContent="Your enquiry is ready. Tap Send in WhatsApp to share it with the camp. This does not confirm your booking.";window.location.href="https://wa.me/"+phone+"?text="+encodeURIComponent(message);});
const lightbox=document.querySelector("#lightbox"), lightImg=lightbox.querySelector("img");
document.querySelectorAll(".photo").forEach(btn=>btn.addEventListener("click",()=>{if(typeof lightbox.showModal!=="function"){window.open(btn.dataset.src,"_blank","noopener");return;}lightImg.src=btn.dataset.src;lightImg.alt=btn.dataset.caption;lightbox.querySelector("p").textContent=btn.dataset.caption;lightbox.showModal();}));
lightbox.querySelector(".close").addEventListener("click",()=>lightbox.close());lightbox.addEventListener("click",e=>{if(e.target===lightbox)lightbox.close()});
document.querySelector("#year").textContent=new Date().getFullYear();
