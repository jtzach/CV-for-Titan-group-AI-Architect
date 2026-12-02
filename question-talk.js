"use strict";
(() => {
  const $ = id => document.getElementById(id);
  const make = (tag,cls,text) => {const e=document.createElement(tag); if(cls)e.className=cls; if(text)e.textContent=text; return e;};
  function anchor(label,href,cls) {
    const a=make("a",cls,label); a.href=href;
    if (/^https?:/i.test(href)) {a.target="_blank"; a.rel="noopener";}
    return a;
  }
  const pages=window.QUESTION_DECK.pages.filter(p=>p.kind!=="index");
  const core=pages.filter(p=>Number.isFinite(p.start)).sort((a,b)=>a.start-b.start);
  const routeSeconds=core.at(-1).end,routeMinutes=Math.round(routeSeconds/60);
  const demo=window.QUESTION_DECK.demo||{duration:600,url:"https://jtzach.github.io/LLMs4MAPF/"};
  const panels=[...document.querySelectorAll("[data-resource-panel]")];
  document.documentElement.classList.add("resource-browser");
  function showPanel(id){
    let panel=$(id)?.closest("[data-resource-panel]");
    if(id.startsWith("q-")||id.startsWith("c-"))panel=$("talk");
    if(id.startsWith("project-")||id==="timeline")panel=$("projects");
    if(id.startsWith("fit-"))panel=$("integration-map");
    if(id.startsWith("role-"))panel=$("role");
    for(const entry of panels)entry.classList.toggle("resource-open",entry===panel);
    if(panel===$("integration-map"))requestAnimationFrame(drawWires);
  }
  const byId=new Map(pages.map(p=>[p.id,p]));
  const projects=new Map(Object.entries(window.QUESTION_COVERAGE.projects).map(([id,q])=>[q,id]));
  const events=new Set(Object.values(window.QUESTION_COVERAGE.events).flat());
  const legacy={opening:"rebrain",olympiads:"imc-2021",huawei:"perses","agent-security":"arcadi","bmw-retrofits":"retrofit","bmw-robotics":"mapf",sixt:"sixt",mathematics:"acl-2026","plant-pilot":"pilot",adoption:"discussion"};
  const originals={"cover.jpg":"rebrain.jpg","mapf-lab.jpg":"watch/mapf-lab.jpg","ERQTxU3a7ac.jpg":"watch/ERQTxU3a7ac.jpg","sixt-clean.jpg":"sixt-team.jpg"};
  const sourceImage=p=>!p.image?null:p.image.startsWith("assets/")?p.image:"assets/"+(originals[p.image]||p.image);
  const pdf=p=>"downloads/TITAN-Interview.pdf#page="+p.slide;
  const clockValue=s=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(Math.floor(s%60)).padStart(2,"0");
  const isProject=p=>projects.has(p.id);
  const isEvent=p=>events.has(p.id)||p.kind==="event";
  const topic=p=>p.label||p.topic;
  const update=p=>isProject(p)?window.projectUpdateLabel?.(projects.get(p.id))||"":"";
  const svgNS="http://www.w3.org/2000/svg";
  const report="https://www.titanmaterials.com/wp-content/uploads/2026/04/Integrated-Annual-Report-2025_EN.pdf#page=";
  const fits={
    production:[
      ["More than 80% of cement production assets used real-time optimizers at the end of 2025.","Annual report · p. 40",report+"42"],
      ["At BMW, I supervised Aina Vila Pons’s comparison of tree models and LLMs on prototype retrofit records.","Aina’s paper","https://arxiv.org/abs/2606.15314"],
      ["Keep the current optimizer as the baseline. Test any new model against operators’ quality and energy targets.","Question on model choice","#q-retrofit"]
    ],
    logistics:[
      ["Dynamic Logistics schedules ready-mix deliveries around disruptions such as weather and traffic.","Titan America filing","https://ir.titanamerica.com/financials/sec-filings/content/0001193125-25-013885/d833037df1a.htm"],
      ["In BMW MAPF, a model proposed robot priorities, a classical planner built routes and an independent check flagged conflicts.","Original MAPF simulation","https://jtzach.github.io/LLMs4MAPF/#chapter-5"],
      ["Replay a delivery disruption with a dispatcher. Compare on-time deliveries, cost and constraint violations.","Question on routing","#q-mapf"]
    ],
    reliability:[
      ["TITAN reports over €15 million in annual predictive-maintenance benefit. CemAI also serves other producers.","Annual report · pp. 27, 186",report+"29"],
      ["In industrial retrofit forecasting, I compared methods against historical outcomes on two linked operational systems.","BMW study","https://arxiv.org/abs/2606.15314"],
      ["Ask maintenance staff which missed failures or false alarms matter most. Test alerts on held-out equipment records.","Question on evaluation","#q-retrofit"]
    ],
    inventory:[
      ["TITAN uses analytics for cement spare-parts inventory, alongside sales forecasts and network optimization.","Annual report · p. 187",report+"189"],
      ["My NTUA thesis studied how an agent selects an API and constructs its arguments.","NTUA thesis","https://doi.org/10.26240/heal.ntua.28317"],
      ["Show a planner the stock movements and work orders behind an existing recommendation. The planner makes the decision.","Proposed pilot","#q-pilot"]
    ],
    governance:[
      ["TITAN’s Trustworthy AI framework covers approved tools, privacy reviews, audits and exceptions.","Annual report · p. 185",report+"187"],
      ["At DIMVA, I presented ARCADI. Its benchmark measures policy violations and legitimate work that a safeguard blocks.","Original DIMVA paper","https://drive.google.com/file/d/1Ovwb3OO-Vc99YyUhILmJCrvPEToIKTS6/view?usp=drivesdk"],
      ["Authorize retrieval by site and role. Record policy decisions and ask a person to approve any future change to a work order.","Question on permissions","#q-arcadi"]
    ],
    berkeley:[
      ["TITAN and CITRIS at UC Berkeley launched cement-plant digital-twin research in September 2025. Prof. Costas Spanos is quoted in the announcement.","Berkeley announcement","https://vcresearch.berkeley.edu/news/citris-announces-partnership-titan-group"],
      ["My TUM doctoral work covers transport and AI security. The BMW simulation let us evaluate decisions before testing them on site.","My TUM profile","https://www.mos.ed.tum.de/en/vvs/mitarbeiterinnen/ioannis-tzachristas/"],
      ["I would like to explore collaboration with Prof. Spanos. A possible two-week Berkeley visit still needs a host, travel funding and approval.","Possible research visit","#q-berkeley"]
    ],
    customer:[
      ["Every business unit had a customer app in 2025. Where push notifications were enabled, incoming calls fell 30%.","Annual report · p. 27",report+"29"],
      ["At the SIXT Hackathon I designed an enterprise challenge where the correct answer depended on applying a business rule across tables.","Original SIXT challenge","https://github.com/preranaprakashnaik-alt/sixt-hackathon-2026/blob/095e8413f44ea26e87bf25fc99844cb98485dabb/Project_5/README.md"],
      ["For an order-status query, ask the commercial team for a worked example. Test that the answer respects both the business rule and customer access.","SIXT question","#q-sixt"]
    ],
    adoption:[
      ["TITAN targets more than 5× portfolio ROI and at least two new GenAI solutions annually.","Annual report · p. 27",report+"29"],
      ["With TUM and industry collaborators, I have supervised projects, compared methods and coached teams on testable tasks.","SIXT challenge","https://github.com/preranaprakashnaik-alt/sixt-hackathon-2026/blob/095e8413f44ea26e87bf25fc99844cb98485dabb/Project_5/README.md"],
      ["Measure one plant’s review time, source accuracy, permission failures and total cost. Agree with the plant owner what would justify a second site.","Rollout proposal","#q-pilot"]
    ]
  };
  const buttons=[...document.querySelectorAll(".fit-branch")],fitOrder=buttons.map(b=>b.dataset.fit);
  let branch="production";
  function drawWires() {
    const diagram=document.querySelector(".fit-diagram"),svg=diagram.querySelector("svg"),frame=diagram.getBoundingClientRect();
    if(!frame.width)return;
    const bounds=element=>{const r=element.getBoundingClientRect();return {x:r.x-frame.x,y:r.y-frame.y,w:r.width,h:r.height};};
    const h=bounds(diagram.querySelector(".fit-hub")),cx=h.x+h.w/2,cy=h.y+h.h/2, mobile=matchMedia("(max-width:620px)").matches;
    const paths=buttons.map(b=>{
      const box=bounds(b),left=box.x<cx,endpoint=left?box.x+box.w:box.x,y=box.y+box.h/2;
      const path=document.createElementNS(svgNS,"path");
      if(mobile){path.setAttribute("d","M"+cx+" "+(h.y+h.h)+" V"+y+" H"+endpoint);}
      else {const start=left?h.x:h.x+h.w,mid=(start+endpoint)/2;path.setAttribute("d","M"+start+" "+cy+" C"+mid+" "+cy+" "+mid+" "+y+" "+endpoint+" "+y);}
      path.setAttribute("pathLength","1");if(b.dataset.fit===branch)path.setAttribute("class","wire-active");return path;
    });
    svg.replaceChildren(...paths);
  }
  function selectBranch(key) {
    if(!fits[key])return;
    branch=key;
    for(const b of buttons)b.setAttribute("aria-pressed",String(b.dataset.fit===key));
    const labels=["TITAN reports","My related work","What I would test"];
    $("fit-readout").replaceChildren(...fits[key].map(([copy,caption,href],i)=>{
      const item=make("article","fit-point");item.style.setProperty("--step",i);
      item.append(make("h3","",labels[i]),make("p","",copy),anchor(caption,href));return item;
    }));requestAnimationFrame(drawWires);
  }
  let current=core[0], queue=core, mode="question", ready=false, running=null,elapsed=0,began=0,pageLimit=9;
  let returnTo, closeTarget="#talk";
  const dlg=$("presentation-stage"), lib=$("question-library"), board=$("fit-workspace");
  const setHash=(hash,method="replaceState")=>{const u=new URL(location.href);u.searchParams.delete("demo");u.hash=hash;history[method](history.state,"",u);};
  const scroll=id=>{showPanel(id);requestAnimationFrame(()=>$(id)?.scrollIntoView({block:"start"}));};
  const home=()=>{$("map-home").append(board);$("library-home").append(lib);};
  function setTime(value){elapsed=value;$("talk-clock").textContent=clockValue(value);}
  function pause(){clearInterval(running);running=null;$("talk-play").textContent=elapsed>=routeSeconds?"Start again":elapsed?"Resume":"Start timer";}
  function setLinks(p) {
    const links=$("chapter-links");links.replaceChildren();
    if(p.url)links.append(anchor(p.linkLabel||"Original source",p.url));
    if(p.id==="mapf")links.append(anchor("Watch the recording","https://www.youtube.com/watch?v=pbYvVkHYmPo"),anchor("Study and code","https://github.com/jtzach/LLMs4MAPF"));
    if(p.id==="arcadi")links.append(anchor("LinkedIn post","https://www.linkedin.com/posts/ioannis-tzachristas-83a00522a_dimva2026-cybersecurity-llmsecurity-activity-7485122095681761280-JAUZ"));
    if(p.id==="sixt")links.append(anchor("SIXT photographs","#sixt-fieldwork"));
    if(p.id==="titan-map"||p.id==="berkeley")links.append(anchor("Explore fit map",p.id==="berkeley"?"#fit-berkeley":"#integration-map"));
    const project=projects.get(p.id);
    if(project)links.append(anchor("Project record","#project-"+project));
  }
  function change(p,{moveClock=true}={}) {
    if(!p)return;
    current=p;ready=false;
    const timed=Number.isFinite(p.start);
    if(moveClock){if(timed){setTime(p.start);if(running)began=Date.now()-p.start*1000;}else pause();}
    const picker=$("chapter-picker");let extra=picker.querySelector("[data-extra]");
    if(extra)extra.remove();
    if(!timed){extra=new Option("Selected question · "+topic(p),p.id);extra.dataset.extra="true";picker.add(extra);}
    picker.value=p.id;
    $("chapter-time").textContent=[timed?clockValue(p.start)+" – "+clockValue(p.end):"Question library",update(p)].filter(Boolean).join(" · ");
    $("chapter-name").textContent=p.question;$("chapter-line").textContent=p.answer;
    $("slide-image").src=p.preview;$("slide-image").alt="Slide "+p.slide+" · "+p.question;
    $("slide-open").href=pdf(p);setLinks(p);
    const index=queue.indexOf(p);$("talk-back").disabled=index<=0;$("talk-next").disabled=index<0||index>=queue.length-1;
    if(dlg.open)showMode(p.id==="titan-map"?"map":"question");
  }
  function step(delta){const next=queue[queue.indexOf(current)+delta];if(next){change(next);setHash((dlg.open?"present/":"q-")+next.id);}}
  function renderQuestion() {
    const p=current,basePic=sourceImage(p),pic=window.PHOTO_DETAILS?.[basePic]||basePic,slot=$("stage-question"),copy=make("div","stage-copy");
    slot.classList.toggle("question-only",!pic);
    copy.append(make("p","stage-topic",[topic(p),update(p)].filter(Boolean).join(" · ")),make("h2","",p.question));
    const answer=make("p","stage-answer",p.answer);answer.hidden=!ready;copy.append(answer);
    const sources=make("div","stage-source");sources.hidden=!ready;
    if(p.url)sources.append(anchor(p.linkLabel||"Original source",p.url));
    if(p.qr&&p.url){const qr=anchor("",p.url,"source-qr"),im=make("img");im.src="assets/questions/"+p.qr;im.alt="QR code for "+(p.linkLabel||"the original source");qr.append(im);sources.append(qr);}
    if(p.id==="mapf")sources.append(anchor("Watch the recording","https://www.youtube.com/watch?v=pbYvVkHYmPo"));
    if(p.id==="arcadi")sources.append(anchor("Original LinkedIn post","https://www.linkedin.com/posts/ioannis-tzachristas-83a00522a_dimva2026-cybersecurity-llmsecurity-activity-7485122095681761280-JAUZ"));
    if(p.id==="berkeley"){
      const bridge=make("div","stage-bridge");
      for(const [label,people,line] of [
        ["Confirmed partnership","TITAN and UC Berkeley’s CITRIS","Cement-plant digital-twin research."],
        ["Possible collaboration","Ioannis and Prof. Costas Spanos","A research visit would require a host, funding and approval."]
      ]){
        const item=make("div");
        item.append(make("span","",label),make("strong","",people),make("small","",line));bridge.append(item);
      }
      copy.append(bridge);
    }
    copy.append(sources);slot.replaceChildren(copy);
    if(pic){
      const f=make("figure","stage-photo"),img=make("img"),expand=make("button","stage-expand");
      const caption=p.id==="rebrain"?"At Rebrain Greece in Munich, I discussed the role with TITAN’s Talent Management Manager, Niki Koutsiviti.":p.caption;
      img.src=pic;img.alt=p.caption||topic(p);expand.type="button";expand.setAttribute("aria-label","Expand image: "+(p.caption||topic(p)));
      expand.append(img,make("span","","Expand image ⤢"));expand.onclick=()=>{
        $("photo-original-image").src=pic;$("photo-original-image").alt=img.alt;$("photo-original-caption").textContent=caption||"";
        $("photo-original").href=pic;$("photo-viewer").showModal();$("photo-close").focus({preventScroll:true});
      };
      f.append(expand);if(caption)f.append(make("figcaption","",caption));slot.append(f);
    }
    $("stage-reveal").textContent=ready?"Hide answer":"Show answer";$("stage-reveal").setAttribute("aria-expanded",String(ready));
  }
  function showMode(next) {
    mode=next;home();
    $("stage-question").hidden=next!=="question";$("stage-map-view").hidden=next!=="map";$("stage-overview-view").hidden=next!=="overview";
    $("stage-map").setAttribute("aria-pressed",String(next==="map"));$("stage-overview").setAttribute("aria-pressed",String(next==="overview"));
    const idx=queue.indexOf(current);$("stage-prev").disabled=idx<=0;$("stage-next").disabled=idx>=queue.length-1;
    $("stage-status").textContent=Number.isFinite(current.start)?"Interview · "+clockValue(current.start)+" / "+clockValue(routeSeconds):"Question "+(idx+1)+" of "+queue.length;
    const finalStop=next==="question"&&current===core.at(-1);
    $("stage-demo").hidden=!finalStop;$("stage-next").hidden=finalStop&&idx===queue.length-1;
    $("stage-reveal").hidden=next==="overview";
    if(next==="map"){$("stage-map-slot").append(board);selectBranch(branch);$("stage-reveal").textContent="Next branch";$("stage-reveal").removeAttribute("aria-expanded");}
    if(next==="overview"){$("stage-library-slot").append(lib);renderList();$("question-search").focus({preventScroll:true});}
    if(next==="question")renderQuestion();
    if(next!=="overview")$("stage-reveal").focus({preventScroll:true});
    dlg.scrollTop=0;
  }
  function openStage(next,opener) {
    if(!dlg.open){returnTo=opener||document.activeElement;closeTarget=next==="map"?"#integration-map":"#q-"+current.id;dlg.showModal();}
    showMode(next);
  }
  function leave() {
    if(!dlg.open)return;
    if($("photo-viewer").open)$("photo-viewer").close();
    dlg.close();home();requestAnimationFrame(drawWires);
    if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
    if(location.hash.startsWith("#present/")){
      const dest=closeTarget==="#integration-map"?closeTarget:"#q-"+current.id;
      setHash(dest);scroll(dest==="#integration-map"?"integration-map":"talk");
    }
    returnTo?.focus?.({preventScroll:true});
  }
  $("photo-close").onclick=()=>$("photo-viewer").close();
  $("photo-viewer").addEventListener("close",()=>{if(dlg.open)document.querySelector(".stage-expand")?.focus({preventScroll:true});});
  dlg.addEventListener("cancel",event=>{event.preventDefault();leave();});
  function reveal(){if(mode==="map"){selectBranch(fitOrder[(fitOrder.indexOf(branch)+1)%fitOrder.length]);}else if(mode==="question"){ready=!ready;renderQuestion();}}
  function startPlay(){if(running){pause();return;}queue=core;if(!Number.isFinite(current.start)||elapsed>=routeSeconds)change(core[0]);began=Date.now()-elapsed*1000;$("talk-play").textContent="Pause";running=setInterval(()=>{const t=Math.min(routeSeconds,Math.floor((Date.now()-began)/1000)),p=core.findLast(c=>c.start<=t);setTime(t);if(p&&p!==current){change(p,{moveClock:false});setHash((dlg.open?"present/":"q-")+p.id);}if(t===routeSeconds)pause();},200);}
  const normalized=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  function filtered(){const kind=$("question-kind").value,parts=normalized($("question-search").value).split(/\s+/).filter(Boolean);
    return pages.filter(p=>{const tags=[topic(p),p.topic,p.question,p.answer,p.id,projects.get(p.id),window.PORTFOLIO?.projects.find(x=>x.id===projects.get(p.id))?.partners?.join(" ")];
      return (!kind||kind==="route"&&Number.isFinite(p.start)||kind==="project"&&isProject(p)||kind==="event"&&isEvent(p)||kind==="topic"&&!isProject(p)&&!isEvent(p))&&parts.every(t=>normalized(tags.join(" ")).includes(t));});
  }
  function renderList(){const all=filtered(),list=$("question-results");list.replaceChildren(...all.slice(0,pageLimit).map(p=>{const a=anchor("","#q-"+p.id,"q-choice");a.dataset.q=p.id;
    const thumb=make("img","q-thumbnail");thumb.loading="lazy";thumb.decoding="async";thumb.width=104;thumb.height=68;thumb.alt="";thumb.src=sourceImage(p)||p.preview;
    const label=make("div","q-label"),meta=[topic(p),update(p)].filter(Boolean).join(" · ");
    label.append(make("span","",meta),make("strong","",p.question));a.append(thumb,label);return a;}));
    $("question-count").textContent=all.length?Math.min(all.length,pageLimit)+" of "+all.length+" questions":"No matching questions.";$("questions-more").hidden=pageLimit>=all.length;}
  function choose(p,stage=false,fromLibrary=false){if(!p)return;queue=fromLibrary?filtered():Number.isFinite(p.start)?core:pages;if(!queue.includes(p))queue=pages;
    change(p);setHash((stage?"present/":"q-")+p.id,"pushState");if(stage)openStage(p.id==="titan-map"?"map":"question");else scroll("talk");}
  function route(){const hash=location.hash.slice(1);showPanel(hash);if(hash.startsWith("present/")){
    const id=hash.slice(8),index=window.QUESTION_DECK.pages.find(p=>p.kind==="index"&&p.id===id);
    if(index){
      $("question-kind").value="";$("question-search").value="";queue=pages;
      pageLimit=Math.max(9,...index.items.map(q=>pages.findIndex(p=>p.id===q)+1));
      const first=byId.get(index.items[0]);change(first);openStage("overview");
      requestAnimationFrame(()=>$("question-results").querySelector('[data-q="'+first.id+'"]')?.focus());return;
    }
    const p=byId.get(id);if(p){queue=Number.isFinite(p.start)?core:pages;change(p);openStage(p.id==="titan-map"?"map":"question");}return;}
    if(hash.startsWith("q-")||hash.startsWith("c-")){const p=byId.get(hash.startsWith("q-")?hash.slice(2):legacy[hash.slice(2)]);if(p){if(dlg.open)leave();queue=Number.isFinite(p.start)?core:pages;change(p);scroll("talk");}return;}
    if(hash.startsWith("fit-")&&fits[hash.slice(4)]){selectBranch(hash.slice(4));scroll("integration-map");}
    else if($(hash)&&($(hash).matches("[data-resource-panel]")||$(hash).closest("[data-resource-panel]"))){requestAnimationFrame(()=>$(hash).scrollIntoView({block:"start"}));}
    if(dlg.open)leave();
  }
  core.forEach(p=>$("chapter-picker").add(new Option(clockValue(p.start)+" · "+p.question,p.id)));
  $("talk-title").textContent="The "+routeMinutes+"-minute interview";
  const shortTopics={rebrain:"Rebrain Greece","titan-map":"TITAN’s plan",mapf:"BMW · Robotics",retrofit:"BMW · Forecasting",arcadi:"Huawei · Security",sixt:"SIXT · Enterprise data",berkeley:"UC Berkeley",pilot:"TITAN · Pilot proposal"};
  const shortQuestions={rebrain:"Why TITAN?","titan-map":"Where do I fit?",mapf:"Which robot moves first?",retrofit:"Which model predicts retrofits?",arcadi:"What can an agent access?",sixt:"How does AI apply a business rule?",berkeley:"Why use a digital twin?",pilot:"What should TITAN pilot?"};
  for(const p of core){
    const a=anchor("","#present/"+p.id,"route-card");a.dataset.present="question";
    const pic=make("img");pic.loading="lazy";pic.decoding="async";pic.alt="";pic.src=sourceImage(p)||p.preview;
    const card=make("div");card.append(make("span","",clockValue(p.start)+" · "+(shortTopics[p.id]||topic(p))),make("strong","",shortQuestions[p.id]||p.question));
    a.append(pic,card);$("route-cards").append(a);
  }
  for(const a of document.querySelectorAll(".demo-handoff"))a.href=demo.url;
  for(const cue of demo.steps||[])$("demo-steps").append(make("li","",clockValue(cue.start)+"–"+clockValue(cue.end)+" · "+cue.label));
  document.querySelectorAll(".agenda-part small")[0].textContent=routeMinutes+" min · Interview";
  document.querySelectorAll(".agenda-part small")[1].textContent=Math.round(demo.duration/60)+" min · Live demonstration";
  $("chapter-picker").addEventListener("change",()=>choose(byId.get($("chapter-picker").value)));
  $("talk-back").onclick=()=>step(-1);$("talk-next").onclick=()=>step(1);$("talk-play").onclick=startPlay;$("talk-reset").onclick=()=>{pause();queue=core;change(core[0]);pause();setHash("q-"+current.id);};
  $("stage-prev").onclick=()=>step(-1);$("stage-next").onclick=()=>step(1);$("stage-reveal").onclick=reveal;$("stage-close").onclick=leave;
  $("stage-map").onclick=()=>showMode(mode==="map"?"question":"map");$("stage-overview").onclick=()=>showMode(mode==="overview"?"question":"overview");
  $("stage-fullscreen").hidden=!document.documentElement.requestFullscreen;$("stage-fullscreen").onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{$("stage-fullscreen").hidden=true;}};
  document.addEventListener("fullscreenchange",()=>{$("stage-fullscreen").textContent=document.fullscreenElement?"Window view":"Full screen";});
  dlg.addEventListener("keydown",event=>{if(event.key==="Escape"){event.preventDefault();leave();return;}if(event.target.matches("input,select,textarea")||event.altKey||event.metaKey||event.ctrlKey)return;
    if(event.key==="ArrowLeft"||event.key==="ArrowRight"){event.preventDefault();step(event.key==="ArrowLeft"?-1:1);}
    else if(event.key===" "&&mode!=="overview"&&!event.target.matches("button,a")){event.preventDefault();reveal();}
    else if(event.key==="Home"&&mode!=="overview"){event.preventDefault();showMode("overview");}
  });
  document.addEventListener("click",event=>{const a=event.target.closest("a");if(!a||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    if(a.dataset.present){event.preventDefault();const wantsMap=a.dataset.present==="map";if(a.hash.startsWith("#present/")){queue=core;change(byId.get(a.hash.slice(9)));}setHash("present/"+current.id,"pushState");openStage(wantsMap||current.id==="titan-map"?"map":"question",a);}
    else if(a.dataset.q){event.preventDefault();choose(byId.get(a.dataset.q),dlg.open,true);}
    else if(dlg.open&&a.hash.startsWith("#q-")&&a.getAttribute("href").startsWith("#")){event.preventDefault();choose(byId.get(a.hash.slice(3)),true);}
    else if(dlg.open&&a.hash.startsWith("#fit-")&&a.getAttribute("href").startsWith("#")){event.preventDefault();selectBranch(a.hash.slice(5));}
  });
  for(const b of buttons)b.addEventListener("click",()=>{selectBranch(b.dataset.fit);if(!dlg.open)setHash("fit-"+b.dataset.fit);});
  for(const id of ["question-search","question-kind"])$(id).addEventListener(id==="question-search"?"input":"change",()=>{pageLimit=9;renderList();});
  $("questions-more").onclick=()=>{pageLimit+=18;renderList();};
  window.addEventListener("resize",drawWires);
  if(window.ResizeObserver)new ResizeObserver(drawWires).observe(document.querySelector(".fit-diagram"));
  window.addEventListener("hashchange",route);
  selectBranch(branch);change(core[0]);renderList();route();
})();
