(function(){"use strict";var badges=document.querySelectorAll("[data-release-repo]");if(!badges.length)return;
function cached(k){try{var v=JSON.parse(localStorage.getItem(k));if(v&&Date.now()-v.t<30*60*1000)return v.d}catch(e){}return null}
function store(k,d){try{localStorage.setItem(k,JSON.stringify({t:Date.now(),d:d}))}catch(e){}}
badges.forEach(function(badge){var repo=badge.getAttribute("data-release-repo");if(!repo||!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo))return;
var hit=cached("rel:"+repo);if(hit){badge.textContent="Latest release · "+hit;return}
fetch("https://api.github.com/repos/"+repo.split("/").map(encodeURIComponent).join("/")+"/releases/latest",{headers:{Accept:"application/vnd.github+json"}})
.then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(rel){if(rel&&rel.tag_name){badge.textContent="Latest release · "+rel.tag_name;store("rel:"+repo,rel.tag_name)}}).catch(function(){});});})();
