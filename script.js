const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
if(menuButton&&nav){menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.textContent=open?"×":"☰";});}
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
const form=document.querySelector("#feedback-form");
if(form){form.addEventListener("submit",event=>{event.preventDefault();const note=document.querySelector("#form-note");note.textContent="Спасибо за отзыв! Форма пока работает в демонстрационном режиме — подключи обработчик, чтобы получать сообщения.";note.style.color="#c4b5fd";form.reset();});}