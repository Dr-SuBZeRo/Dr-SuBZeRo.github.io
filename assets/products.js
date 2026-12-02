(function(){
  "use strict";
  var root=document.querySelector("[data-releases]");
  if(!root)return;
  var repo=root.getAttribute("data-repo");
  var size=function(n){return n>=1048576?(n/1048576).toFixed(1)+" MB":(n/1024).toFixed(0)+" KB";};
  var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});};
  function inline(source){
    var s=esc(source);
    s=s.replace(/`([^`]+)`/g,"<code>$1</code>");
    s=s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)(?:\s+&quot;([^&]*)&quot;)?\)/g,function(_,label,url,title){
      return '<a href="'+url+'" target="_blank" rel="noopener noreferrer"'+(title?' title="'+title+'"':'')+'>'+label+'</a>';
    });
    s=s.replace(/(^|\s)(https?:\/\/[^\s<]+)/g,'$1<a href="$2" target="_blank" rel="noopener noreferrer">$2</a>');
    s=s.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/__([^_]+)__/g,"<strong>$1</strong>");
    s=s.replace(/~~([^~]+)~~/g,"<del>$1</del>").replace(/(^|[^*])\*([^*\n]+)\*/g,"$1<em>$2</em>");
    return s;
  }
  function markdown(source){
    var lines=String(source||"").replace(/\r\n?/g,"\n").split("\n"),out=[],para=[],list=null,code=false,codeLines=[];
    function flushPara(){if(para.length){out.push("<p>"+inline(para.join(" "))+"</p>");para=[];}}
    function flushList(){if(list){out.push("</"+list+">");list=null;}}
    lines.forEach(function(line){
      var fence=line.match(/^\s*```/);
      if(fence){flushPara();flushList();if(code){out.push("<pre><code>"+esc(codeLines.join("\n"))+"</code></pre>");codeLines=[];code=false;}else{code=true;}return;}
      if(code){codeLines.push(line);return;}
      if(!line.trim()){flushPara();flushList();return;}
      var heading=line.match(/^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/);
      if(heading){flushPara();flushList();var level=heading[1].length;out.push("<h"+level+">"+inline(heading[2])+"</h"+level+">");return;}
      if(/^\s{0,3}([-*_])(?:\s*\1){2,}\s*$/.test(line)){flushPara();flushList();out.push("<hr>");return;}
      var quote=line.match(/^\s{0,3}>\s?(.*)$/);
      if(quote){flushPara();flushList();out.push("<blockquote>"+inline(quote[1])+"</blockquote>");return;}
      var item=line.match(/^\s*(?:[-*+]\s+|\d+[.)]\s+)(.*)$/);
      if(item){flushPara();var type=/^\s*\d+[.)]\s+/.test(line)?"ol":"ul";if(list!==type){flushList();list=type;out.push("<"+list+">");}out.push("<li>"+inline(item[1])+"</li>");return;}
      flushList();para.push(line.trim());
    });
    flushPara();flushList();
    if(code)out.push("<pre><code>"+esc(codeLines.join("\n"))+"</code></pre>");
    return out.join("\n");
  }
  root.innerHTML='<div class="empty">Loading published GitHub releases…</div>';
  fetch("https://api.github.com/repos/"+repo.split("/").map(encodeURIComponent).join("/")+"/releases?per_page=100",{headers:{Accept:"application/vnd.github+json"}})
    .then(function(r){if(!r.ok)throw Error("GitHub returned "+r.status);return r.json();})
    .then(function(rs){
      if(!rs.length){root.innerHTML='<div class="empty"><strong>No published GitHub Releases yet.</strong><br>Published versions and attached assets will appear here automatically after a release is created. See the official Releases page for current status.</div>';return;}
      root.innerHTML='<div class="release-list">'+rs.map(function(r){
        var assets=(r.assets||[]).map(function(x){return '<a class="asset" href="'+esc(x.browser_download_url)+'" target="_blank" rel="noopener noreferrer">↓ '+esc(x.name)+' <small>'+size(x.size)+'</small></a>';}).join("");
        var date=r.published_at||r.created_at;
        return '<article class="release-card"><div class="release-head"><div><h2>'+esc(r.name||r.tag_name)+'</h2><div class="release-date">'+esc(r.tag_name)+' · '+(date?new Date(date).toLocaleDateString():"Date unavailable")+(r.prerelease?" · Pre-release":"")+'</div></div><a class="button" href="'+esc(r.html_url)+'" target="_blank" rel="noopener noreferrer">Release notes ↗</a></div>'+
          (r.body?'<div class="release-notes">'+markdown(r.body)+'</div>':'<p class="release-body">No release notes provided.</p>')+
          (assets?'<div class="asset-list">'+assets+'</div>':'<p class="release-body">No downloadable assets attached.</p>')+'</article>';
      }).join("")+'</div>';
    })
    .catch(function(e){root.innerHTML='<div class="error">GitHub release data is temporarily unavailable ('+esc(e.message)+'). Open the <a href="https://github.com/'+esc(repo)+'/releases" target="_blank" rel="noopener noreferrer">official Releases page ↗</a>.</div>';});
})();