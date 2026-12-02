"use strict";
(() => {
  const byId = id => document.getElementById(id);
  const el = (tag, cls, copy) => {
    const item = document.createElement(tag);
    if (cls) item.className = cls;
    if (copy !== undefined) item.textContent = copy;
    return item;
  };
  function link(label, href, cls) {
    const a = el("a", cls, label);
    a.href = href;
    if (/^https?:/.test(href)) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }
  const sources = {
    tabular:"https://arxiv.org/abs/2606.15314",
    sixt:"https://github.com/preranaprakashnaik-alt/sixt-hackathon-2026/blob/095e8413f44ea26e87bf25fc99844cb98485dabb/Project_5/README.md",
    mapf:"https://jtzach.github.io/LLMs4MAPF/#chapter-5",
    perses:"https://doi.org/10.1145/3708821.3736189",
    arcadi:"https://jtzach.github.io/assets/documents/dimva-2026-agent-security.pdf",
    thesis:"https://doi.org/10.26240/heal.ntua.28317",
    titanReport:"https://www.titanmaterials.com/wp-content/uploads/2026/04/Integrated-Annual-Report-2025_EN.pdf#page=189",
    virtue:"https://jtzach.github.io/Aristotle-Virtue-Map/",
    imc:"https://www.imc-math.org.uk/?act=results&by=p8&year=2021",
    acl:"https://aclanthology.org/people/ioannis-tzachristas/",
    erdos:"https://arxiv.org/abs/2609.06050",
    career:"https://jtzach.github.io/#experience"
  };
  const media = window.INTERVIEW_MEDIA;
  const lab = media.mapf;
  byId("mapf-preview").src = lab.image;
  byId("mapf-preview").alt = lab.alt;
  for (const id of ["mapf-preview-link","mapf-launch","dialog-original"]) byId(id).href = lab.url;
  byId("mapf-source").href = lab.source;
  byId("mapf-source").textContent = lab.sourceLabel;
  const modal = byId("mapf-dialog");
  modal.querySelector(".dialog-bar").insertBefore(document.querySelector(".sitebar .briefing-code").cloneNode(true),byId("close-mapf"));
  if (typeof modal.showModal === "function") {
    const launch = byId("mapf-inline");
    launch.hidden = false;
    launch.addEventListener("click", () => {
      const frame = el("iframe");
      frame.title = "Original BMW MAPF Lab, interactive planning order";
      frame.src = lab.url;
      frame.allowFullscreen = true;
      byId("mapf-frame").replaceChildren(frame);
      modal.showModal();
    });
    byId("close-mapf").addEventListener("click", () => modal.close());
    modal.addEventListener("close", () => { byId("mapf-frame").replaceChildren(); launch.focus({preventScroll:true}); });
  }
  const screen = byId("video-screen"), choices = byId("video-cards");
  let selectedVideo = 0;
  function chooseVideo(index) {
    selectedVideo = index;
    const item = media.videos[index], id = new URL(item.url).searchParams.get("v");
    const poster = el("button","video-poster"), picture = el("img"), play = el("span","play-mark");
    poster.type = "button"; poster.setAttribute("aria-label","Play " + item.title);
    Object.assign(picture,{src:item.image, alt:item.alt, width:1280, height:720, loading:"lazy"});
    play.setAttribute("aria-hidden","true");poster.append(picture,play);
    poster.addEventListener("click",()=>{
      const frame=el("iframe");frame.title=item.title;frame.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";frame.allowFullscreen=true;
      frame.referrerPolicy="strict-origin-when-cross-origin";frame.src="https://www.youtube-nocookie.com/embed/"+encodeURIComponent(id)+"?autoplay=1&rel=0";
      screen.replaceChildren(frame);frame.focus();
    });
    screen.replaceChildren(poster);byId("video-name").textContent=item.title;byId("video-context").textContent=item.context;byId("video-youtube").href=item.url;
    window.briefingOrgs.label(byId("video-name"));
    for (const choice of choices.children) choice.setAttribute("aria-pressed",String(Number(choice.dataset.index)===index));
  }
  media.videos.forEach((item,index)=>{
    const choice=el("button","video-choice"),pic=el("img");
    choice.type="button";choice.dataset.index=index;choice.setAttribute("aria-controls","video-screen");
    Object.assign(pic,{src:item.image,alt:"",width:240,height:135,loading:"lazy"});
    choice.append(pic,el("span","",item.title));choice.onclick=()=>chooseVideo(index);
    choice.onkeydown=event=>{
      let next=index;
      if(event.key==="ArrowLeft")next=Math.max(0,index-1);
      else if(event.key==="ArrowRight")next=Math.min(media.videos.length-1,index+1);
      else if(event.key==="Home")next=0;else if(event.key==="End")next=media.videos.length-1;else return;
      event.preventDefault();chooseVideo(next);choices.children[next].focus();
    };
    choices.append(choice);
  });
  chooseVideo(0);
  const archive = window.INTERVIEW_RESEARCH;
  const projectQuestions = new Map(Object.entries(window.QUESTION_COVERAGE.projects).map(([id,q])=>[q,id]));
  const count = byId("event-status"), query = byId("event-query"), filter = byId("event-source");
  const eventLinks = event => {
    const rows = [];
    if (event.post) rows.push(typeof event.post === "string" ? ["LinkedIn",event.post] : [event.post.title,event.post.url]);
    if (event.url && !rows.some(([,url]) => url === event.url)) rows.push([event.sourceLabel || "Source",event.url]);
    return rows;
  };
  const isPost = url => /^https?:\/\/(?:[a-z]{2,3}\.)?linkedin\.com\/(?:posts|feed\/update)\//i.test(url);
  const norm = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  let limit = 6;
  function showEvents() {
    const terms = norm(query.value).split(/\s+/).filter(Boolean);
    const rows = archive.events.filter(row => {
      const text = norm([row.title,row.place,row.date,row.detail].join(" "));
      return terms.every(t => text.includes(t)) && (!filter.value || eventLinks(row).some(([,url]) => isPost(url)));
    });
    const target = byId("short-events"); target.replaceChildren();
    for (const row of rows.slice(0,limit)) {
      const item = el("article","archive-item"), info = el("div"), refs = el("div","record-links");
      const questionIds = window.QUESTION_COVERAGE.events[archive.events.indexOf(row)+1] || [];
      const projectId = questionIds.length === 1 && projectQuestions.get(questionIds[0]);
      const date = projectId ? (window.projectUpdateLabel?.(projectId)||"") : row.date;
      info.append(el("h3","",row.title),el("p","", [date,row.place].filter(Boolean).join(" · ")));
      window.briefingOrgs.label(info.querySelector("h3"));
      for (const [i,id] of questionIds.entries()) refs.append(link(questionIds.length>1 ? "Question "+(i+1) : "Interview question","#q-"+id));
      for (const [label,href] of eventLinks(row)) refs.append(link(label,href));
      item.append(info,refs); target.append(item);
    }
    count.textContent = rows.length ? Math.min(rows.length,limit) + " of " + rows.length + " activities" : "No activities match this search.";
    byId("events-more").hidden = limit >= rows.length;
  }
  function restartEvents() { limit = 6; showEvents(); }
  query.addEventListener("input",restartEvents); filter.addEventListener("change",restartEvents);
  byId("events-more").addEventListener("click", () => { limit += 12; showEvents(); });
  byId("archive-total").textContent = archive.events.length + " activities"; showEvents();
  byId("travel-total").textContent = archive.travel.length + " entries";
  for (const row of archive.travel) {
    const article = el("article","archive-item"), info = el("div"), refs = el("div","record-links");
    info.append(el("h3","",row.place),el("p","",row.detail)); refs.append(link("Source",row.url));
    article.append(info,refs); byId("travel-items").append(article);
  }
  const priorRoles = {
    q02:["Documented experience","Huawei confirms my employment from July 2023 to August 2026. My TUM appointment followed.",[["Huawei reference","#huawei-reference"],["Career record",sources.career]]],
    q03:["Project delivery","I shipped the BMW MAPF Lab and VirtueMap, whose questionnaire stores responses with consent. My DIMVA research led to guardrails embedded in Huawei’s ecosystem.",[["MAPF Lab",sources.mapf],["VirtueMap",sources.virtue],["ARCADI",sources.arcadi]]],
    t01:["Model selection","My work compares prompting, embeddings and tree ensembles on BMW industrial data.",[["BMW study",sources.tabular]]],
    r01:["AI architecture","In BMW MAPF, we separated model advice, route planning and collision checks.",[["BMW MAPF Lab",sources.mapf]]],
    q01:["Education","I hold an integrated master’s in Electrical and Computer Engineering from NTUA and am a doctoral candidate at TUM.",[["TUM profile","https://www.mos.ed.tum.de/en/vvs/mitarbeiterinnen/ioannis-tzachristas/"]]]
  };
  function scrollToSection(id) { requestAnimationFrame(() => byId(id)?.scrollIntoView({block:"start"})); }
  function route() {
    const url = new URL(location.href), id = url.hash.slice(1), oldDemo = url.searchParams.get("demo");
    if (id!=="videos"&&id!=="tabular"&&screen.querySelector("iframe"))chooseVideo(selectedVideo);
    if (id === "timeline") scrollToSection("projects");
    if (id === "arcadi" || id === "mapf") {
      const arcadi = id === "arcadi";
      byId("bmw-case").hidden = arcadi;
      byId("arcadi").hidden = !arcadi;
      for (const [name, selected] of [["choose-mapf", !arcadi], ["choose-arcadi", arcadi]]) {
        if (selected) byId(name).setAttribute("aria-current","true");
        else byId(name).removeAttribute("aria-current");
      }
      scrollToSection("mapf");
    }
    const oldTarget = oldDemo && (!id || id === "demos") ? (oldDemo === "tabular" ? "retrofit" : oldDemo) : null;
    let mapped;
    if (oldTarget) {
      const known = window.PORTFOLIO?.projects.some(p => p.id === oldTarget);
      mapped = oldTarget === "mapf" ? "mapf" : known ? "project-" + oldTarget : "projects";
    } else if (id === "demos") mapped = "mapf";
    else if (["research","research-fold","works","works-list"].includes(id)) mapped = "projects";
    else if (id === "role-fold") mapped = "role";
    if (mapped) {
      url.hash = mapped; url.searchParams.delete("demo"); history.replaceState(null,"",url);
      window.dispatchEvent(new HashChangeEvent("hashchange")); if (!mapped.startsWith("project-")) scrollToSection(mapped);
      return;
    }
    byId("legacy-role").hidden = true;
    if (id.startsWith("role-")) {
      const record = priorRoles[id.slice(5)];
      if (record) {
        const panel = byId("legacy-role");
        panel.replaceChildren(el("strong","",record[0]),el("p","",record[1]),...record[2].map(([label,href]) => link(label,href)));
        panel.hidden = false; scrollToSection("legacy-role");
      } else scrollToSection("role");
    } else if (byId(id)?.matches(".brief-entry") || ["huawei-reference","travel-fold","events-fold","application-downloads","sixt-fieldwork"].includes(id)) {
      byId(id).open = true; scrollToSection(id);
    } else if (["research-supplement","research-slides"].includes(id)) {
      scrollToSection(id);
    }
  }
  window.addEventListener("hashchange", route);
  route();
})();
