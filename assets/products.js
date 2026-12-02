(function(){
  "use strict";
  var root=document.querySelector("[data-releases]");
  if(!root)return;

  var repo=root.getAttribute("data-repo");
  if(!repo||!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo)){
    root.innerHTML='<div class="error">A valid GitHub repository is not configured for this downloads page.</div>';
    return;
  }

  var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});};
  var size=function(n){return n>=1048576?(n/1048576).toFixed(1)+" MB":(n/1024).toFixed(0)+" KB";};
  var apiUrl="https://api.github.com/repos/"+repo.split("/").map(encodeURIComponent).join("/")+"/releases?per_page=100";
  var refreshTimer=null;
  var officialUrl="https://github.com/"+repo+"/releases";

  function renderRelease(release){
    var title=release.name||release.tag_name||"Untitled release";
    var date=release.published_at||release.created_at;
    var assets=(release.assets||[]).map(function(asset){
      return '<a class="asset" href="'+esc(asset.browser_download_url)+'" target="_blank" rel="noopener noreferrer">↓ '+esc(asset.name)+' <small>'+size(asset.size)+'</small></a>';
    }).join("");
    var notesUrl=release.html_url||officialUrl;
    return '<article class="release-card">'+
      '<div class="release-head"><div><h2>'+esc(title)+'</h2><div class="release-date">'+esc(release.tag_name||"")+(date?' · '+esc(new Date(date).toLocaleDateString()):"")+(release.prerelease?" · Pre-release":"")+'</div></div>'+
      '<a class="button" href="'+esc(notesUrl)+'" target="_blank" rel="noopener noreferrer">Detailed release notes ↗</a></div>'+
      (assets?'<div class="asset-list">'+assets+'</div>':'<p class="release-body">No downloadable assets attached to this release.</p>')+
      '</article>';
  }

  function loadReleases(){
    root.innerHTML='<div class="empty">Loading published GitHub releases…</div>';
    fetch(apiUrl,{headers:{Accept:"application/vnd.github+json"}})
      .then(function(response){
        if(!response.ok)throw Error("GitHub returned "+response.status);
        return response.json();
      })
      .then(function(releases){
        if(!Array.isArray(releases))throw Error("Unexpected response from GitHub");
        if(!releases.length){
          root.innerHTML='<div class="empty"><strong>No published GitHub Releases yet.</strong><br>New releases and their download links will appear here automatically after publication. Check the <a href="'+esc(officialUrl)+'" target="_blank" rel="noopener noreferrer">official Releases page ↗</a>.</div>';
          return;
        }
        root.innerHTML='<div class="release-list">'+releases.map(renderRelease).join("")+'</div>';
      })
      .catch(function(error){
        root.innerHTML='<div class="error">GitHub release data is temporarily unavailable ('+esc(error.message)+'). Open the <a href="'+esc(officialUrl)+'" target="_blank" rel="noopener noreferrer">official Releases page ↗</a>.</div>';
      });
  }

  loadReleases();
  if(refreshTimer)window.clearInterval(refreshTimer);
  refreshTimer=window.setInterval(loadReleases,5*60*1000);
})();
