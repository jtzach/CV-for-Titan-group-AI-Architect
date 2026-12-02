"use strict";
(() => {
  const marks = [
    {key:"titan", name:"TITAN", file:"titan.svg", aliases:["TITAN Group","TITAN"]},
    {key:"bmw", name:"BMW", file:"bmw.svg", aliases:["BMW Group","BMW"]},
    {key:"sixt", name:"SIXT", file:"sixt.svg", aliases:["SIXT"]},
    {key:"berkeley", name:"UC Berkeley", file:"uc-berkeley.svg", aliases:["UC Berkeley","Berkeley"]},
    {key:"huawei", name:"Huawei", file:"huawei.svg", aliases:["Huawei"]},
    {key:"tum", name:"Technical University of Munich", file:"tum.svg", aliases:["Technical University of Munich","TUM"]},
    {key:"ntua", name:"National Technical University of Athens", file:"ntua.png", aliases:["National Technical University of Athens","NTUA"]}
  ];
  const alias = new Map(marks.flatMap(mark => mark.aliases.map(name => [name.toLowerCase(),mark])));
  const names = new RegExp("\\b(?:" + [...alias.keys()].sort((a,b) => b.length-a.length).join("|") + ")\\b","gi");

  function makeMark(mark, label) {
    const box=document.createElement("span"), img=document.createElement("img"), text=document.createElement("span");
    box.className="org-mark org-"+mark.key;
    img.src="assets/logos/"+mark.file; img.alt=""; img.decoding="async";
    text.className="org-name"; text.textContent=label;
    box.title=mark.name; box.append(img,text); return box;
  }
  // Keep the plain text in each label for search, assistive technology and copy/paste.
  function label(element) {
    if(!element)return;
    const walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT), nodes=[];
    while(walker.nextNode()){
      if(!walker.currentNode.parentElement.closest(".org-mark"))nodes.push(walker.currentNode);
    }
    for(const node of nodes){
      const value=node.textContent,matches=[...value.matchAll(names)]; if(!matches.length)continue;
      const out=document.createDocumentFragment();let end=0;
      for(const match of matches){
        out.append(value.slice(end,match.index),makeMark(alias.get(match[0].toLowerCase()),match[0]));
        end=match.index+match[0].length;
      }
      out.append(value.slice(end));node.replaceWith(out);
    }
  }
  function strip(element,context) {
    if(!element)return;
    element.querySelector(":scope > .org-strip")?.remove();
    const found=new Set([...context.matchAll(names)].map(m=>alias.get(m[0].toLowerCase())));
    if(!found.size)return;
    const alreadyNamed=new Set([...element.textContent.matchAll(names)].map(m=>alias.get(m[0].toLowerCase())));
    const group=document.createElement("span");group.className="org-strip";
    for(const mark of found){
      const badge=makeMark(mark,mark.name);
      if(alreadyNamed.has(mark))badge.setAttribute("aria-hidden","true");
      group.append(badge);
    }
    element.append(group);
  }
  window.briefingOrgs={label,strip};
  document.querySelectorAll(".portrait-copy .kicker,.agenda-part strong,.home-fit strong,.fit-hub>span,.fit-research small,.case-links a,.feature-copy .kicker,.paper-line .kicker,.stage-tools strong span,.site-foot .foot-inner>div>span").forEach(label);
  document.querySelectorAll(".evidence-grid article").forEach(card=>strip(card.querySelector("h3"),card.innerText+" "+(card.querySelector("img")?.alt||"")));
})();
