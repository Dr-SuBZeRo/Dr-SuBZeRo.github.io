(function(){
  "use strict";

  var badges=document.querySelectorAll("[data-release-repo]");
  if(!badges.length)return;

  function updateBadge(badge){
    var repository=badge.getAttribute("data-release-repo");
    if(!repository||!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repository))return Promise.resolve();
    var endpoint="https://api.github.com/repos/"+repository.split("/").map(encodeURIComponent).join("/")+"/releases/latest";
    return fetch(endpoint,{headers:{Accept:"application/vnd.github+json"},cache:"no-store"})
      .then(function(response){
        if(!response.ok)throw new Error("GitHub returned "+response.status);
        return response.json();
      })
      .then(function(release){
        if(!release||!release.tag_name)return;
        badge.textContent="Latest release · "+release.tag_name;
        badge.setAttribute("data-release-updated","true");
      })
      .catch(function(){
        // Keep the last known version in the HTML if GitHub is temporarily unavailable.
      });
  }

  function refresh(){
    Array.prototype.forEach.call(badges,function(badge){updateBadge(badge);});
  }

  refresh();
  window.setInterval(refresh,5*60*1000);
})();