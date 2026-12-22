// Everything the page does without 3D: header, menu, plate buttons, decisions on each edit, and the letter form.
window.UNFOLD=window.UNFOLD||{};
(()=>{const U=window.UNFOLD,root=document.documentElement,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,small=matchMedia("(max-width:820px),(max-aspect-ratio:4/5)");
// if the 3D can't start, or takes too long, the page stands on its own
// anything that changes the length of the page goes through hold(), so the reader stays where they were
const stage=$("#stage");root.classList.add("wait");
U.hold=fn=>{const m=innerHeight*.35,a=[...$$("#stage,#services,#fees,#promises,#line,#enquire")].filter(e=>e.getBoundingClientRect().top<=m).at(-1),t=a&&a.getBoundingClientRect().top;fn();if(a&&scrollY>innerHeight*.3)scrollBy({top:a===stage?a.getBoundingClientRect().top:a.getBoundingClientRect().top-t,behavior:"instant"})};
U.fail=()=>{if(U.dead)return;U.dead=true;U.play=U.plate=U.redraw=null;U.hold(()=>{root.classList.add("nogl");root.classList.remove("gl","wait")});window.__ready=true};setTimeout(()=>{window.__ready===false&&U.fail()},12000);
/* header */
const h=$("header"),mb=$(".menu"),main=$("main"),foot=$("footer");let y0=scrollY;
addEventListener("scroll",()=>{const y=scrollY;root.classList.toggle("solid",y>40);if(Math.abs(y-y0)>6){if(!root.classList.contains("open"))root.classList.toggle("up",y>y0&&y>120);y0=y}},{passive:true});
h.addEventListener("focusin",()=>root.classList.remove("up"));
const menu=(o,back)=>{root.classList.toggle("open",o);mb.setAttribute("aria-expanded",o);mb.textContent=o?"Close":"Menu";main.inert=foot.inert=o;if(back)mb.focus()};
mb.onclick=()=>{const o=!root.classList.contains("open");menu(o);if(o)$("#nav a").focus({preventScroll:true})};
$$("#nav a").forEach(a=>a.addEventListener("click",()=>menu(false)));addEventListener("keydown",e=>{if(!root.classList.contains("open"))return;if(e.key==="Escape")menu(false,true);if(e.key==="Tab"){const f=[$(".wm"),mb,...$$("#nav a")],i=f.indexOf(document.activeElement),n=f[(i+(e.shiftKey?-1:1)+f.length)%f.length];e.preventDefault();n.focus()}});
small.addEventListener("change",()=>menu(false));
/* the sample page: each change can be taken or refused */
const dec=[1,1,1],W=[["The results of this study shows that the patients which received the intervention","Patients in the intervention group"],["a significant more","a significantly greater"],["as compared to","than those in the"]];
U.dec=dec;$$("[data-d]").forEach(b=>b.onclick=()=>{const k=+b.dataset.d,v=+b.dataset.v;if(dec[k]===v)return;dec[k]=v;$$(`[data-d="${k}"]`).forEach(x=>x.setAttribute("aria-pressed",+x.dataset.v===v));const t=W.map((w,i)=>w[dec[i]]);$("#now").textContent=`The clean copy now reads: ${t[0]} had ${t[1]} reduction in systolic blood pressure ${t[2]} control group (p < 0.05).`;U.redraw&&U.redraw()});
/* plates */
$$("[data-i]").forEach(b=>b.onclick=()=>U.plate&&U.plate(+b.dataset.i));$$("[data-step]").forEach(b=>b.onclick=()=>U.plate&&U.plate(+b.dataset.step,1));
/* the letter */
const f=$("#letter"),note=$(".sent"),err=f.querySelector(".err"),btn=f.querySelector("button"),svc=$("#f-svc"),file=$("#f-file"),MAX=20*1024*1024;
const going=$(".going");const label=()=>{btn.textContent=svc.value==="Free draft review"?"Send for a free review":svc.value==="Not sure yet"?"Ask for advice":"Request a quote"};svc.addEventListener("change",label);
U.pick=v=>{svc.value=[...svc.options].some(o=>o.value===v)?v:"Free draft review";label();svc.classList.remove("hey");void svc.offsetWidth;svc.classList.add("hey")};
$$("[data-pick]").forEach(a=>a.addEventListener("click",()=>U.pick(a.dataset.pick)));
file.onchange=()=>{file.nextElementSibling.textContent=file.files[0]?file.files[0].name:"Attach your draft";check(file)};
const bad=i=>i.type==="file"?(i.files[0]&&i.files[0].size>MAX):i.type==="checkbox"?!i.checked:i.required&&!i.value.trim()||!i.validity.valid;
const check=i=>{const b=bad(i);if(i.type==="file")return!b;i.setAttribute("aria-invalid",b);let s=i.nextElementSibling;if(!s||!s.classList.contains("say")){s=document.createElement("small");s.className="say";s.id=i.id+"-say";i.after(s)}s.textContent=b?i.type==="checkbox"?"Please tick this.":i.type==="email"&&i.value?"Please check this address":`Please add ${i.dataset.say}`:"";b?i.setAttribute("aria-describedby",s.id):i.removeAttribute("aria-describedby");return!b};const need=()=>[...f.elements].filter(i=>i.dataset&&i.dataset.say);
f.addEventListener("input",e=>{if(e.target.getAttribute("aria-invalid")==="true"){check(e.target);if(!need().some(i=>i.getAttribute("aria-invalid")==="true"))err.textContent=""}});
f.addEventListener("submit",async e=>{e.preventDefault();if(f.classList.contains("busy"))return;const no=need().filter(i=>!check(i));
 if(no.length){const w=no.map(i=>i.type==="email"&&i.value?"an email address we can reach":i.dataset.say);err.textContent=`Still needed: ${w.length>1?w.slice(0,-1).join(", ")+" and "+w.at(-1):w[0]}.`;no[0].focus();return}
 if(bad(file)){err.textContent="That file is over 20 MB. Send a smaller file, or email it to us after you enquire.";return}
 err.textContent="";if("live"in f.dataset&&!U.submit){err.textContent="The page is still loading. Please press the button again in a moment.";return}const d=new FormData(f);if(d.get("website"))return;f.classList.add("busy");btn.textContent="Sending";going.textContent="Sending your letter";document.activeElement?.blur?.();const job=Promise.resolve(U.submit?U.submit(d):0);job.catch(()=>{});
 try{if(U.play)await U.play(job);else{await job;f.classList.add("gone")}note.classList.add("on");const r=note.getBoundingClientRect();if(r.top<0||r.top+r.height/2>innerHeight*.8)note.scrollIntoView({block:"center",behavior:calm?"auto":"smooth"});if(U.after)U.after();else note.querySelector("button").focus({preventScroll:true})}
 catch(x){f.classList.remove("gone");err.textContent=U.failnote||"That didn’t send. Please try again, or email us."}
 f.classList.remove("busy");going.textContent="";label()});
note.querySelector("button").onclick=()=>{f.classList.remove("gone");note.classList.remove("on");f.reset();f.querySelectorAll(".say").forEach(s=>s.textContent="");file.onchange();label();$("#f-name").focus({preventScroll:true})};
label()})();
