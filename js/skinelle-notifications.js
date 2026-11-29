/* Customer announcements and notification centre (browser demo storage). */
(() => {
  const KEY = "skinelle_announcements", READ_KEY = "skinelle_read_announcements";
  const safe = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const read = (key, fallback) => { try { const v=JSON.parse(localStorage.getItem(key)||JSON.stringify(fallback)); return Array.isArray(v)?v:fallback; } catch { return fallback; } };
  const visible = () => read(KEY, []).filter(n => n.status === "Published" && (!n.audience || n.audience === "All customers"));
  const readIds = () => read(READ_KEY, []);
  const unreadCount = () => { const ids=readIds(); return visible().filter(n=>!ids.includes(String(n.id))).length; };
  function updateBell(){const b=document.getElementById("skinelleNotificationCount");if(!b)return;const c=unreadCount();b.textContent=c>9?"9+":String(c);b.classList.toggle("d-none",c===0);}
  function addBell(){
    const nav=document.querySelector(".navbar .navbar-nav");
    if(!nav||nav.querySelector("#skinelleNotificationNav"))return;
    const li=document.createElement("li");
    li.className="nav-item"; li.id="skinelleNotificationNav";
    li.innerHTML='<a class="btn btn-sm btn-outline-secondary position-relative rounded-circle notification-bell-only" href="notifications.html" aria-label="Notifications" title="Notifications"><i class="bi bi-bell-fill"></i><span id="skinelleNotificationCount" class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style="font-size:.62rem">0</span></a>';
    const logout=[...nav.querySelectorAll("a")].find(a=>/logout/i.test(a.textContent));
    if(logout&&logout.closest("li")) logout.closest("li").after(li); else nav.appendChild(li);
    updateBell();
  }
  function renderPage(){const list=document.getElementById("notificationList");if(!list)return;const items=visible().sort((a,b)=>new Date(b.createdAt||0)-new Date(a.createdAt||0)),ids=readIds();if(!items.length){list.innerHTML='<div class="text-center text-muted py-5"><i class="bi bi-bell-slash fs-1 d-block mb-2"></i>No announcements yet. Please check again later.</div>';return;}list.innerHTML=items.map(n=>{const isRead=ids.includes(String(n.id));return `<article class="glass-card p-3 p-md-4 mb-3 ${isRead?'':'border-start border-4'}" ${isRead?'':'style="border-left-color:#d78ca8!important"'}><div class="d-flex justify-content-between gap-2 flex-wrap"><span class="badge ${n.type==='Promotion'?'bg-danger-subtle text-danger':'bg-light text-dark'}">${safe(n.type||'Announcement')}</span><small class="text-muted">${safe(n.createdAt?new Date(n.createdAt).toLocaleString():'')}</small></div><h2 class="h5 mt-3 mb-2">${safe(n.title)}</h2><p class="mb-0" style="white-space:pre-wrap">${safe(n.message)}</p>${n.link?`<p class="mt-3 mb-0"><a href="${safe(n.link)}" target="_blank" rel="noopener">Learn more <i class="bi bi-arrow-up-right"></i></a></p>`:''}<div class="text-end mt-3">${isRead?'<small class="text-success"><i class="bi bi-check2-all"></i> Read</small>':`<button class="btn btn-sm btn-outline-secondary" data-read="${safe(n.id)}">Mark as read</button>`}</div></article>`;}).join("");}
  document.addEventListener("DOMContentLoaded",()=>{addBell();if(document.getElementById("notificationList")){renderPage();document.getElementById("notificationList").addEventListener("click",e=>{const b=e.target.closest("[data-read]");if(!b)return;const ids=readIds(),id=String(b.dataset.read);if(!ids.includes(id))ids.push(id);localStorage.setItem(READ_KEY,JSON.stringify(ids));renderPage();updateBell();});const all=document.getElementById("markAllRead");if(all)all.addEventListener("click",()=>{const ids=readIds();visible().forEach(n=>{if(!ids.includes(String(n.id)))ids.push(String(n.id));});localStorage.setItem(READ_KEY,JSON.stringify(ids));renderPage();updateBell();});}window.addEventListener("storage",()=>{updateBell();renderPage();});});
})();