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
  const routeSeconds=core.at(-1).end;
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
  const spokenAnswers={
    rebrain:"In our BMW robot study, we could replay a route and see exactly where two robots would collide. I’d want a planner at TITAN to be able to check an AI recommendation just as easily.",
    "titan-map":"Your plants already use real-time optimizers. I’d ask the people using them which recommendations they still spend time checking by hand.",
    mapf:"I supervised Siyuan Xiao’s routing project with BMW. The model suggested which robot to plan first. A separate planner found the routes, and we checked them for collisions.",
    retrofit:"I supervised Aina Vila Pons’s master’s thesis. In the paper we wrote with Constantinos Antoniou, tree ensembles were our strongest standalone models on BMW’s prototype retrofit records.",
    arcadi:"Suppose I ask an assistant to read a work order and it tries to change it. In ARCADI, Aifen Sui and I put that permission check outside the language model.",
    sixt:"I co-organized the SIXT–TUM hackathon. For my challenge, teams answered 200 business questions using 25 linked tables.",
    berkeley:"What happens if a kiln sensor gives an unreliable reading? I’d like to explore with Professor Costas Spanos whether a digital twin could help us test when an assistant should hold back a recommendation.",
    pilot:"I’d take one recommendation to reorder a part and see whether a read-only assistant could find the stock record and work order behind it. The planner could check both and decide whether to place the order.",
    "event-bmw-visit":"These photos are from my visit to BMW in Munich."
  };
  const answerFor=p=>spokenAnswers[p.id]||p.answer;
  const svgNS="http://www.w3.org/2000/svg";
  const report="https://www.titanmaterials.com/wp-content/uploads/2026/04/Integrated-Annual-Report-2025_EN.pdf#page=";
  const fits={
    production:[
      ["More than 80% of cement production assets used real-time optimizers at the end of 2025.","Annual report · p. 40",report+"42"],
      ["How Aina Vila Pons and I compared models on BMW’s retrofit records.","Figure 2 · BMW paper","https://arxiv.org/pdf/2606.15314#page=4","assets/project-details/retrofit.webp","Published diagram comparing tree models, language models and forecasting methods on BMW retrofit data."],
      ["I’d compare one shift’s energy use and cement quality with an operator.","Model choice at BMW","#q-retrofit"]
    ],
    logistics:[
      ["Dynamic Logistics schedules ready-mix deliveries around disruptions such as weather and traffic.","Titan America filing","https://ir.titanamerica.com/financials/sec-filings/content/0001193125-25-013885/d833037df1a.htm"],
      ["Four robots at one junction in the BMW project I supervised with Siyuan Xiao.","Open the MAPF Lab","https://jtzach.github.io/LLMs4MAPF/#chapter-5","assets/watch/mapf-lab.jpg","Four robot positions and their routes in the original MAPF Lab cross-aisle scenario."],
      ["I’d replay one late delivery with a dispatcher. Could another schedule have worked?","Robot routing at BMW","#q-mapf"]
    ],
    reliability:[
      ["TITAN reports over €15 million in annual predictive-maintenance benefit. CemAI also serves other producers.","Annual report · pp. 27, 186",report+"29"],
      ["How we linked BMW prototype registrations to workshop visits.","Figure 1 · BMW paper","https://arxiv.org/pdf/2606.15314#page=2","assets/fit-retrofit-planning.webp","The BMW study links prototype registrations and workshop visits to retrofit occurrence, type, duration and workload."],
      ["I’d review two alarms with a maintenance engineer. Which one deserved a callout?","How we checked predictions","#q-retrofit"]
    ],
    inventory:[
      ["TITAN uses analytics for cement spare-parts inventory, alongside sales forecasts and network optimization.","Annual report · p. 187",report+"189"],
      ["How the agent in my NTUA thesis picked an API and built the call.","Figure 2.1 · My thesis","https://arxiv.org/pdf/2412.13233#page=61","assets/project-details/api.webp","Original thesis diagram showing domain selection, API selection, call generation and access control."],
      ["I’d trace one reorder recommendation back to the stock record and work order.","Proposed pilot","#q-pilot"]
    ],
    governance:[
      ["TITAN’s Trustworthy AI framework covers approved tools, privacy reviews, audits and exceptions.","Annual report · p. 185",report+"187"],
      ["Where Aifen Sui and I put the permission check in ARCADI.","Figure 2 · Our DIMVA paper","https://jtzach.github.io/assets/documents/dimva-2026-agent-security.pdf#page=3","assets/arcadi-fig2.webp","ARCADI architecture showing separate planning and data flows, the policy engine, and checks before tools and outputs."],
      ["I’d give the assistant read access. Changing a work order would need approval.","Who can change a work order?","#q-arcadi"]
    ],
    berkeley:[
      ["TITAN and Berkeley’s CITRIS are studying cement plants with digital twins.","Berkeley announcement","https://vcresearch.berkeley.edu/news/citris-announces-partnership-titan-group"],
      ["My recording of the BMW robot simulation.","Watch on YouTube","https://www.youtube.com/watch?v=pbYvVkHYmPo","assets/watch/pbYvVkHYmPo.jpg","A presenter points at a projected robot-routing example during the recorded MAPF talk.","video"],
      ["I’d like to explore a possible study with Prof. Costas Spanos on how a plant responds to an unreliable sensor.","My research question","#q-berkeley"]
    ],
    customer:[
      ["Every business unit had a customer app in 2025. Where push notifications were enabled, incoming calls fell 30%.","Annual report · p. 27",report+"29"],
      ["The data challenge I designed for the SIXT hackathon.","Original challenge brief","https://github.com/preranaprakashnaik-alt/sixt-hackathon-2026/blob/095e8413f44ea26e87bf25fc99844cb98485dabb/Project_5/README.md","assets/fit-sixt-challenge.webp","Original SIXT–TUM challenge diagram showing how teams apply business rules to company tables, submit answers and check accuracy."],
      ["I’d ask sales what a customer needs to see when a delivery is late.","The SIXT example","#q-sixt"]
    ],
    adoption:[
      ["TITAN targets more than 5× portfolio ROI and at least two new GenAI solutions annually.","Annual report · p. 27",report+"29"],
      ["With participants and fellow organizers at the SIXT hackathon.","The SIXT challenge","https://github.com/preranaprakashnaik-alt/sixt-hackathon-2026/blob/095e8413f44ea26e87bf25fc99844cb98485dabb/Project_5/README.md","assets/sixt-team.jpg","Participants and organizers on stage together at SIXT Academy."],
      ["Before expanding, I’d check the first team’s time saved, errors and running costs.","My proposed pilot","#q-pilot"]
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
    document.querySelector(".berkeley-callout").hidden=key!=="berkeley";
    for(const b of buttons)b.setAttribute("aria-pressed",String(b.dataset.fit===key));
    const labels=["TITAN reports","My related work","Potential Next Year’s Plan"];
    $("fit-readout").replaceChildren(...fits[key].map(([copy,caption,href,src,alt,format],i)=>{
      const item=make("article","fit-point");item.style.setProperty("--step",i);
      const heading=make("h3","",labels[i]);item.append(heading);
      if(i===0)window.briefingOrgs.label(heading);
      if(i===1)window.briefingOrgs.strip(heading,{production:"BMW",logistics:"BMW",reliability:"BMW",inventory:"NTUA",governance:"Huawei",berkeley:"BMW",customer:"SIXT",adoption:"SIXT"}[key]);
      if(src){
        const video=format==="video",figure=make("figure","fit-visual"),media=anchor("",video?href:src),img=make("img");
        img.src=src;img.alt=alt;media.append(img,make("span","",video?"Play ↗":"Enlarge ⤢"));
        media.setAttribute("aria-label",video?"Play the BMW MAPF recording on YouTube":"Enlarge image: "+copy);
        if(!video)media.dataset.enlarge="Back to map";
        figure.append(media,make("figcaption","",copy));item.append(figure);
      }else item.append(make("p","",copy));
      item.append(anchor(caption,href));return item;
    }));requestAnimationFrame(drawWires);
  }
  let current=core[0], queue=core, mode="question", ready=false, running=null,elapsed=0,began=0,pageLimit=9;
  let returnTo, closeTarget="#talk";
  let cvReturn=null;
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
    if(p.id!=="cv")cvReturn=null;
    current=p;ready=false;
    const timed=Number.isFinite(p.start);
    if(moveClock){if(timed){setTime(p.start);if(running)began=Date.now()-p.start*1000;}else pause();}
    const picker=$("chapter-picker");let extra=picker.querySelector("[data-extra]");
    if(extra)extra.remove();
    if(!timed){extra=new Option("Selected question · "+topic(p),p.id);extra.dataset.extra="true";picker.add(extra);}
    picker.value=p.id;
    $("chapter-time").textContent=update(p)||topic(p);
    $("chapter-name").textContent=p.question;$("chapter-line").textContent=answerFor(p);
    $("slide-image").src=p.preview;$("slide-image").alt="Slide "+p.slide+" · "+p.question;
    $("slide-open").href=pdf(p);setLinks(p);
    const index=queue.indexOf(p);$("talk-back").disabled=index<=0;$("talk-next").disabled=index<0||index>=queue.length-1;
    if(dlg.open)showMode(p.id==="titan-map"?"map":"question");
  }
  function step(delta){const next=queue[queue.indexOf(current)+delta];if(next){change(next);setHash((dlg.open?"present/":"q-")+next.id);}}
  function renderCv(p,slot) {
    const header=make("header","cv-heading");
    header.append(make("p","stage-topic","Curriculum vitae"),make("h2","","Ioannis Tzachristas"));
    const sections=make("div","cv-sections");
    for(const section of p.cvSections){
      const block=make("section");
      const heading=make("h3","",section.title);block.append(heading);
      window.briefingOrgs.strip(heading,section.title);
      for(const line of section.lines)block.append(make("p","",line));
      sections.append(block);
    }
    const links=make("div","stage-source");
    links.append(anchor(p.linkLabel,p.url),anchor("CV slide in the PDF",pdf(p)));
    slot.replaceChildren(header,sections,links);
  }
  function renderQuestion() {
    const p=current,basePic=sourceImage(p),pic=window.PHOTO_DETAILS?.[basePic]||basePic,slot=$("stage-question"),copy=make("div","stage-copy");
    slot.classList.toggle("cv-page",Boolean(p.cvSections));
    slot.classList.toggle("question-only",!pic&&!p.cvSections);
    if(p.cvSections){renderCv(p,slot);return;}
    const topicLine=make("p","stage-topic",[topic(p),update(p)].filter(Boolean).join(" · "));
    copy.append(topicLine,make("h2","",p.question));
    window.briefingOrgs.label(topicLine);
    if(!topicLine.querySelector(".org-mark"))window.briefingOrgs.strip(topicLine,p.topic+" "+p.question+" "+answerFor(p));
    const answer=make("p","stage-answer",answerFor(p));answer.hidden=!ready;copy.append(answer);
    const sources=make("div","stage-source");sources.hidden=!ready;
    if(p.url)sources.append(anchor(p.linkLabel||"Original source",p.url));
    if(p.qr&&p.url){const qr=anchor("",p.url,"source-qr"),im=make("img");im.src="assets/questions/"+p.qr;im.alt="QR code for "+(p.linkLabel||"the original source");qr.append(im);sources.append(qr);}
    if(p.id==="mapf")sources.append(anchor("Watch the recording","https://www.youtube.com/watch?v=pbYvVkHYmPo"));
    if(p.id==="arcadi")sources.append(anchor("Original LinkedIn post","https://www.linkedin.com/posts/ioannis-tzachristas-83a00522a_dimva2026-cybersecurity-llmsecurity-activity-7485122095681761280-JAUZ"));
    if(p.id==="berkeley"){
      const bridge=make("div","stage-bridge");
      for(const [label,people,line] of [
        ["Confirmed partnership","TITAN and UC Berkeley’s CITRIS","They’re studying how digital twins could improve plant operations and reliability."],
        ["Possible collaboration","Ioannis and Prof. Costas Spanos","I’d need a host, funding and approval for a research visit."]
      ]){
        const item=make("div");
        item.append(make("span","",label),make("strong","",people),make("small","",line));bridge.append(item);
      }
      copy.append(bridge);
    }
    copy.append(sources);slot.replaceChildren(copy);
    if(pic){
      const f=make("figure","stage-photo"),img=make("img"),expand=make("button","stage-expand");
      const caption=p.id==="rebrain"?"I met TITAN’s team at Rebrain Greece in Munich and spoke with Niki Koutsiviti, Talent Management Manager, about this role.":p.caption;
      img.src=pic;img.alt=p.caption||topic(p);expand.type="button";expand.setAttribute("aria-label","Expand image: "+(p.caption||topic(p)));
      expand.append(img,make("span","","Expand image ⤢"));expand.onclick=()=>openImage(expand,img,caption,"Back to question");
      f.append(expand);if(caption)f.append(make("figcaption","",caption));slot.append(f);
    }
    $("stage-reveal").textContent=ready?"Hide answer":"Show answer";$("stage-reveal").setAttribute("aria-expanded",String(ready));
  }
  function showMode(next) {
    mode=next;home();
    $("stage-question").hidden=next!=="question";$("stage-map-view").hidden=next!=="map";$("stage-overview-view").hidden=next!=="overview";
    $("stage-map").setAttribute("aria-pressed",String(next==="map"));$("stage-overview").setAttribute("aria-pressed",String(next==="overview"));
    const idx=queue.indexOf(current);$("stage-prev").disabled=idx<=0;$("stage-next").disabled=idx>=queue.length-1;
    $("stage-status").textContent=next==="question"&&current.id==="cv"?"CV":Number.isFinite(current.start)?"Profile briefing · "+(core.indexOf(current)+1)+" / "+core.length:"Question "+(idx+1)+" of "+queue.length;
    const finalStop=next==="question"&&current===core.at(-1);
    $("stage-demo").hidden=!finalStop;$("stage-next").hidden=finalStop&&idx===queue.length-1;
    const onCv=next==="question"&&current.id==="cv";
    $("stage-cv").textContent=onCv?(cvReturn?"Return":"Briefing"):"CV";
    $("stage-cv").setAttribute("aria-label",onCv?(cvReturn?"Return to previous view":"Start the briefing"):"Show my CV");
    $("stage-reveal").hidden=next==="overview"||onCv;
    if(next==="map"){$("stage-map-slot").append(board);selectBranch(branch);$("stage-reveal").textContent="Next branch";$("stage-reveal").removeAttribute("aria-expanded");}
    if(next==="overview"){$("stage-library-slot").append(lib);renderList();$("question-search").focus({preventScroll:true});}
    if(next==="question")renderQuestion();
    if(next!=="overview")$(onCv?"stage-cv":"stage-reveal").focus({preventScroll:true});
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
  let imageOpener=null;
  function openImage(opener,img,caption,back,share=false){
    imageOpener=opener;
    $("photo-original-image").src=img.src;$("photo-original-image").alt=img.alt;
    $("photo-original-caption").textContent=caption||"";$("photo-original").href=share?"https://jtzach.github.io/CV-for-Titan-group-AI-Architect/":img.src;
    $("photo-original").textContent=share?"Open the profile briefing ↗":"Open full-size image ↗";$("photo-viewer").classList.toggle("sharing",share);
    $("photo-close").textContent=back;$("photo-viewer").showModal();$("photo-close").focus({preventScroll:true});
  }
  $("photo-close").onclick=()=>$("photo-viewer").close();
  $("photo-viewer").addEventListener("close",()=>{imageOpener?.focus({preventScroll:true});imageOpener=null;});
  dlg.addEventListener("cancel",event=>{event.preventDefault();leave();});
  function reveal(){if(mode==="map"){selectBranch(fitOrder[(fitOrder.indexOf(branch)+1)%fitOrder.length]);}else if(mode==="question"&&current.id!=="cv"){ready=!ready;renderQuestion();}}
  function startPlay(){if(running){pause();return;}queue=core;if(!Number.isFinite(current.start)||elapsed>=routeSeconds)change(core[0]);began=Date.now()-elapsed*1000;$("talk-play").textContent="Pause";running=setInterval(()=>{const t=Math.min(routeSeconds,Math.floor((Date.now()-began)/1000)),p=core.findLast(c=>c.start<=t);setTime(t);if(p&&p!==current){change(p,{moveClock:false});setHash((dlg.open?"present/":"q-")+p.id);}if(t===routeSeconds)pause();},200);}
  const normalized=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  function filtered(){const kind=$("question-kind").value,parts=normalized($("question-search").value).split(/\s+/).filter(Boolean);
    return pages.filter(p=>{const tags=[topic(p),p.topic,p.question,p.answer,spokenAnswers[p.id],p.id,projects.get(p.id),window.PORTFOLIO?.projects.find(x=>x.id===projects.get(p.id))?.partners?.join(" ")];
      return (!kind||kind==="route"&&Number.isFinite(p.start)||kind==="project"&&isProject(p)||kind==="event"&&isEvent(p)||kind==="topic"&&!isProject(p)&&!isEvent(p))&&parts.every(t=>normalized(tags.join(" ")).includes(t));});
  }
  function renderList(){const all=filtered(),list=$("question-results");list.replaceChildren(...all.slice(0,pageLimit).map(p=>{const a=anchor("","#q-"+p.id,"q-choice");a.dataset.q=p.id;
    const thumb=make("img","q-thumbnail");thumb.loading="lazy";thumb.decoding="async";thumb.width=104;thumb.height=68;thumb.alt="";thumb.src=sourceImage(p)||p.preview;
    const label=make("div","q-label"),meta=[topic(p),update(p)].filter(Boolean).join(" · ");
    const subject=make("span","",meta);window.briefingOrgs.label(subject);
    label.append(subject,make("strong","",p.question));a.append(thumb,label);return a;}));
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
  core.forEach(p=>$("chapter-picker").add(new Option(p.question,p.id)));
  const shortTopics={rebrain:"Rebrain Greece","titan-map":"TITAN · Operations",mapf:"BMW · Robotics",retrofit:"BMW · Forecasting",arcadi:"Huawei · Security",sixt:"SIXT · Enterprise data",berkeley:"UC Berkeley",pilot:"TITAN · Pilot proposal"};
  const shortQuestions={rebrain:"Why TITAN?","titan-map":"Where do I fit?",mapf:"Which robot moves first?",retrofit:"Which model predicts retrofits?",arcadi:"What can an agent access?",sixt:"How does AI apply a business rule?",berkeley:"Why use a digital twin?",pilot:"What should TITAN pilot?"};
  for(const p of core){
    const a=anchor("","#present/"+p.id,"route-card");a.dataset.present="question";
    const pic=make("img");pic.loading="lazy";pic.decoding="async";pic.alt="";pic.src=sourceImage(p)||p.preview;
    const card=make("div"),subject=make("span","",shortTopics[p.id]||topic(p));window.briefingOrgs.label(subject);
    card.append(subject,make("strong","",shortQuestions[p.id]||p.question));
    a.append(pic,card);$("route-cards").append(a);
  }
  for(const a of document.querySelectorAll(".demo-handoff"))a.href=demo.url;
  for(const cue of demo.steps||[])$("demo-steps").append(make("li","",clockValue(cue.start)+"–"+clockValue(cue.end)+" · "+cue.label));
  $("chapter-picker").addEventListener("change",()=>choose(byId.get($("chapter-picker").value)));
  $("talk-back").onclick=()=>step(-1);$("talk-next").onclick=()=>step(1);$("talk-play").onclick=startPlay;$("talk-reset").onclick=()=>{pause();queue=core;change(core[0]);pause();setHash("q-"+current.id);};
  $("stage-prev").onclick=()=>step(-1);$("stage-next").onclick=()=>step(1);$("stage-reveal").onclick=reveal;$("stage-close").onclick=leave;
  $("stage-cv").onclick=()=>{
    if(current.id==="cv"&&mode==="question"){
      const back=cvReturn;
      if(!back){choose(core[0],true);return;}
      queue=back.queue;change(back.page,{moveClock:false});ready=back.ready;
      setHash("present/"+current.id);showMode(back.mode);
      if(back.running)startPlay();
      return;
    }
    cvReturn={page:current,queue,mode,ready,running:Boolean(running)};
    queue=pages;change(byId.get("cv"));setHash("present/cv");showMode("question");
  };
  $("stage-map").onclick=()=>showMode(mode==="map"?"question":"map");$("stage-overview").onclick=()=>showMode(mode==="overview"?"question":"overview");
  $("stage-fullscreen").hidden=!document.documentElement.requestFullscreen;$("stage-fullscreen").onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{$("stage-fullscreen").hidden=true;}};
  document.addEventListener("fullscreenchange",()=>{$("stage-fullscreen").textContent=document.fullscreenElement?"Window view":"Full screen";});
  dlg.addEventListener("keydown",event=>{if(event.key==="Escape"){event.preventDefault();leave();return;}if(event.target.matches("input,select,textarea")||event.altKey||event.metaKey||event.ctrlKey)return;
    if(event.key==="ArrowLeft"||event.key==="ArrowRight"){event.preventDefault();step(event.key==="ArrowLeft"?-1:1);}
    else if(event.key===" "&&mode!=="overview"&&!event.target.matches("button,a")){event.preventDefault();reveal();}
    else if(event.key==="Home"&&mode!=="overview"){event.preventDefault();showMode("overview");}
  });
  document.addEventListener("click",event=>{const a=event.target.closest("a");if(!a||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    if(a.classList.contains("briefing-code")){event.preventDefault();openImage(a,a.querySelector("img"),"Scan to open my profile briefing.","Return",true);}
    else if(a.dataset.enlarge){event.preventDefault();const img=a.querySelector("img");openImage(a,img,a.closest("figure").querySelector("figcaption")?.textContent,a.dataset.enlarge);}
    else if(a.dataset.present){event.preventDefault();const wantsMap=a.dataset.present==="map";if(a.hash.startsWith("#present/")){queue=core;change(byId.get(a.hash.slice(9)));}setHash("present/"+current.id,"pushState");openStage(wantsMap||current.id==="titan-map"?"map":"question",a);}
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
