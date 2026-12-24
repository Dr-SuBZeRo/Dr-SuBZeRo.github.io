(function(){"use strict";var root=document.querySelector("[data-releases]");if(!root)return;var repo=root.getAttribute("data-repo");
if(!repo||!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo)){root.innerHTML='<div class="empty">A valid GitHub repository is not configured.</div>';return}
var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var size=function(n){return n>=1048576?(n/1048576).toFixed(1)+" MB":(n/1024).toFixed(0)+" KB"};
var safe=function(u){return typeof u==="string"&&u.indexOf("https://github.com/")===0?u:"https://github.com/"+repo+"/releases"};
var official="https://github.com/"+repo+"/releases";
function render(rel){var title=rel.name||rel.tag_name||"Untitled release";var date=rel.published_at||rel.created_at;
var assets=(rel.assets||[]).map(function(a){return '<a class="btn" href="'+esc(safe(a.browser_download_url))+'">↓ '+esc(a.name)+' · '+size(a.size)+'</a>'}).join(" ");
return '<article class="release-card"><div class="release-head"><h2>'+esc(title)+'</h2><span class="release-date">'+esc(rel.tag_name||"")+(date?" · "+esc(new Date(date).toLocaleDateString()):"")+(rel.prerelease?" · Pre-release":"")+'</span></div><div class="release-body"><p><a href="'+esc(safe(rel.html_url))+'" target="_blank" rel="noopener">Detailed release notes ↗</a></p>'+(assets?'<div class="row">'+assets+'</div>':'<p>No downloadable assets attached to this release.</p>')+'</div></article>'}
function show(list){root.innerHTML=list.length?'<div class="release-list">'+list.map(render).join("")+'</div>':'<div class="empty"><strong>No published GitHub Releases yet.</strong> Check the <a href="'+official+'" target="_blank" rel="noopener">official Releases page ↗</a>.</div>'}
try{var v=JSON.parse(localStorage.getItem("rels:"+repo));if(v&&Date.now()-v.t<30*60*1000){show(v.d);return}}catch(e){}
fetch("https://api.github.com/repos/"+repo.split("/").map(encodeURIComponent).join("/")+"/releases?per_page=100",{headers:{Accept:"application/vnd.github+json"}})
.then(function(r){if(!r.ok)throw Error("GitHub returned "+r.status);return r.json()})
.then(function(list){if(!Array.isArray(list))throw Error("Unexpected response");try{localStorage.setItem("rels:"+repo,JSON.stringify({t:Date.now(),d:list}))}catch(e){}show(list)})
.catch(function(err){if(root.querySelector('[data-static-fallback]'))return;root.innerHTML='<div class="empty">GitHub release data is temporarily unavailable ('+esc(err.message)+'). Open the <a href="'+official+'" target="_blank" rel="noopener">official Releases page ↗</a>.</div>'});})();
