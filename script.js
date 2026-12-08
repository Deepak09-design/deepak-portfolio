document.documentElement.classList.add('js');
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mt=$('#mt'),nl=$('#nl');
mt.onclick=()=>mt.setAttribute('aria-expanded',nl.classList.toggle('open'));
$$('.nav-links a').forEach(a=>a.onclick=()=>{nl.classList.remove('open');mt.setAttribute('aria-expanded','false')});

/* typing */
const words=['AWS Cloud','Terraform','CI/CD Pipelines','Kubernetes','Monitoring'],T=$('#typed');let w=0,c=0,del=0;
(function type(){const cur=words[w];T.textContent=cur.slice(0,c);
 if(!del&&c<cur.length){c++;return setTimeout(type,100)}
 if(del&&c>0){c--;return setTimeout(type,45)}
 del=!del;if(!del)w=(w+1)%words.length;setTimeout(type,del?1300:350)})();

/* live terminal + pipeline */
const term=$('#term'),pipe=[...$('#pipe').children];
const script=[
 ['<b>$</b> git push origin main',0],['<span class="bl">▸ GitHub Actions workflow started</span>',1],
 ['<b>$</b> docker build -t app:latest .',''],['  <span class="ok">✔ image built</span>',2],
 ['<b>$</b> terraform apply -auto-approve',''],['  <span class="ok">✔ Apply complete!</span> infra provisioned',3],
 ['<b>$</b> kubectl rollout status deploy/app',''],['  deployment "app" <span class="ok">successfully rolled out</span>',4],
 ['<b>$</b> kubectl get pods',''],['  app-7d9f6c  1/1  <span class="ok">Running</span>','']];
function runTerm(){term.innerHTML='';pipe.forEach(p=>p.classList.remove('on'));let i=0;
 (function next(){if(i>=script.length)return setTimeout(runTerm,3200);
  const [l,s]=script[i++];term.innerHTML+=l+'\n';if(s!==''&&pipe[s]){pipe[s].classList.add('on')}
  setTimeout(next,RM?0:l.startsWith('<b>')?750:480)})()}
runTerm();

/* skills filter */
const SK=[['AWS EC2','Cloud'],['S3','Cloud'],['IAM','Cloud'],['VPC','Cloud'],['Lambda','Cloud'],['API Gateway','Cloud'],['DynamoDB','Cloud'],['Cognito','Cloud'],['CloudFront','Cloud'],['Terraform','IaC'],['Docker','Containers'],['Kubernetes','Containers'],['Jenkins','CI/CD'],['GitHub Actions','CI/CD'],['Git','CI/CD'],['Prometheus','Monitoring'],['Grafana','Monitoring'],['Alertmanager','Monitoring'],['Linux','Foundations'],['Python','Foundations'],['Bash','Foundations']];
const cats=['All',...new Set(SK.map(s=>s[1]))];
$('#skills-grid').innerHTML=SK.map(([n,c])=>`<div class="sk" data-c="${c}"><b>${n}</b><span>${c.toUpperCase()}</span></div>`).join('');
$('#filters').innerHTML=cats.map((c,i)=>`<button class="${i?'':'on'}" data-f="${c}">${c}</button>`).join('');
$('#filters').onclick=e=>{const f=e.target.dataset.f;if(!f)return;
 $$('#filters button').forEach(b=>b.classList.toggle('on',b.dataset.f===f));
 $$('.sk').forEach(s=>s.classList.toggle('hide',f!=='All'&&s.dataset.c!==f))};

/* lifecycle ring */
const LC=[['Plan','Break work into tasks and design the architecture before building.',['Git','GitHub']],['Code','Write application and automation code, versioned in Git.',['Git','Python','Bash']],['Build','Package applications into reproducible container images.',['Docker','Jenkins']],['Test','Automatically validate every change on each push.',['GitHub Actions','Jenkins']],['Release','Version and promote artifacts through the pipeline.',['GitHub Actions','Terraform']],['Deploy','Provision infrastructure as code and roll out to AWS and Kubernetes.',['AWS','Terraform','Kubernetes']],['Operate','Run workloads reliably on managed cloud services.',['EC2','Lambda','Linux']],['Monitor','Collect metrics, visualize health and alert on problems.',['Prometheus','Grafana','Alertmanager']]];
const ring=$('#ring');let li=0,lt;
ring.innerHTML=LC.map((l,i)=>{const a=i/LC.length*6.2832-1.5708;return `<button data-i="${i}" style="left:${50+42*Math.cos(a)}%;top:${50+42*Math.sin(a)}%">${l[0]}</button>`}).join('');
function lset(i){li=i;$$('#ring button').forEach((b,k)=>b.classList.toggle('on',k===i));const l=LC[i];
 $('#lcinfo').innerHTML=`<p class="eyebrow">STAGE ${i+1} / ${LC.length}</p><h3>${l[0]}</h3><p>${l[1]}</p><div class="chips">${l[2].map(t=>`<span>${t}</span>`).join('')}</div>`}
lset(0);if(!RM)lt=setInterval(()=>lset((li+1)%LC.length),2800);
ring.onclick=e=>{const b=e.target.closest('button');if(b){clearInterval(lt);lset(+b.dataset.i)}};

/* projects */
const P=[{
 tab:'Nova Store',tag:'PROJECT 01 · SERVERLESS',title:'Nova Store — Serverless E-Commerce',
 d:'A cloud-based e-commerce application built on AWS managed services, with the infrastructure defined as code.',
 pts:['Cognito handles user authentication','API Gateway + Lambda serve the backend API','DynamoDB stores application data','Terraform provisions the stack; frontend deployment is automated'],
 tags:['Lambda','API Gateway','DynamoDB','Cognito','S3','CloudFront','Terraform'],
 nodes:[['Browser','The customer opens the storefront in a browser.'],['CloudFront','CDN that delivers the frontend quickly and securely.'],['S3','Hosts the static frontend files.'],['Cognito','Manages sign-up, login and user identity.'],['API Gateway','Public HTTPS entry point that routes requests to Lambda.'],['Lambda','Serverless functions running the store\'s backend logic.'],['DynamoDB','Managed NoSQL database for products and orders.'],['Terraform','Defines and provisions the whole stack as code.']]
},{
 tab:'Monitoring',tag:'PROJECT 02 · OBSERVABILITY',title:'AWS Monitoring & Alerting',
 d:'A monitoring project that gives visibility into system health and alerts when something goes wrong.',
 pts:['Infrastructure metrics collected from EC2','Grafana dashboards for CPU, memory and disk','Alerting rules routed through Alertmanager'],
 tags:['EC2','Prometheus','Grafana','Alertmanager'],
 nodes:[['EC2','The AWS servers being monitored.'],['Prometheus','Scrapes and stores infrastructure metrics as time series.'],['Grafana','Turns metrics into live dashboards.'],['Alertmanager','Routes and groups alerts when thresholds are breached.']]
}];
let cur=0,tm;
function show(i){cur=i;const p=P[i];
 $$('#ptabs button').forEach((b,k)=>b.classList.toggle('on',k===i));
 $('#proj').innerHTML=`<div><p class="eyebrow">${p.tag}</p><h3>${p.title}</h3><p class="d">${p.d}</p><ul>${p.pts.map(x=>`<li>${x}</li>`).join('')}</ul><div class="chips">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div><a class="plink" href="https://github.com/Deepak09-design" target="_blank" rel="noopener noreferrer">View source on GitHub ↗</a></div>
 <div class="arch"><small>ARCHITECTURE · CLICK A NODE</small><div class="nodes" id="nodes">${p.nodes.map((n,k)=>(k?'<i>›</i>':'')+`<button data-k="${k}">${n[0]}</button>`).join('')}</div><div class="info" id="info"></div></div>`;
 let k=0;const set=n=>{k=n;$$('#nodes button').forEach((b,j)=>b.classList.toggle('on',j===n));$('#info').innerHTML=`<b>${p.nodes[n][0]}</b>${p.nodes[n][1]}`};
 set(0);clearInterval(tm);if(!RM)tm=setInterval(()=>set((k+1)%p.nodes.length),2600);
 $('#nodes').onclick=e=>{const b=e.target.closest('button');if(b){clearInterval(tm);set(+b.dataset.k)}}}
$('#ptabs').innerHTML=P.map((p,i)=>`<button>${p.tab}</button>`).join('');
$('#ptabs').onclick=e=>{const i=[...$('#ptabs').children].indexOf(e.target);if(i>-1)show(i)};
show(0);

/* reveal, counters, bars, active nav */
const count=el=>{const n=+el.dataset.n,s=el.dataset.s||'';if(RM){el.textContent=n+s;return}let t0;
 const f=t=>{t0=t0||t;const p=Math.min((t-t0)/1300,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('v');
 t.querySelectorAll('[data-n]').forEach(count);t.querySelectorAll('[data-w]').forEach(b=>b.style.width=b.dataset.w+'%');io.unobserve(t)}),{threshold:.15});
$$('.reveal').forEach(el=>io.observe(el));
const links=$$('.nav-links a[href^="#"]');
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-35% 0px -55% 0px'});
$$('main section[id]').forEach(s=>so.observe(s));

/* scroll progress, tilt, magnetic buttons */
const bar=$('#progress');
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.width=h.scrollTop/(h.scrollHeight-h.clientHeight)*100+'%'},{passive:true});
if(!RM){
 $$('.tilt').forEach(el=>{el.onpointermove=e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateY(${x*8}deg) rotateX(${-y*8}deg)`};el.onpointerleave=()=>el.style.transform=''});
 $$('[data-mag]').forEach(el=>{el.onpointermove=e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`};el.onpointerleave=()=>el.style.transform=''})}

/* boot sequence */
const endBoot=()=>document.documentElement.classList.add('booted');
let seen=0;try{seen=sessionStorage.getItem('b')}catch{}
if(RM||seen)endBoot();else{const L=['<b>$</b> aws sts get-caller-identity','  account: deepak · region: ap-south-1','<b>$</b> terraform init && terraform apply','  <b>✔</b> 14 resources created','<b>$</b> kubectl get pods','  portfolio-7d9f6c  1/1  <b>Running</b>','<b>✔ portfolio online</b>'];let i=0;const pre=$('#bootlog');
 (function n(){if(i<L.length){pre.innerHTML+=L[i++]+'\n';setTimeout(n,240)}else setTimeout(endBoot,450)})();
 try{sessionStorage.setItem('b',1)}catch{}}

/* marquee, clock, spotlight */
const TECH=['AWS','Terraform','Docker','Kubernetes','Jenkins','GitHub Actions','Prometheus','Grafana','Linux','Python'];
$('#mq').innerHTML=[...TECH,...TECH].map(t=>`<span>${t}</span>`).join('');
const clk=()=>$('#clock').textContent=new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit'});clk();setInterval(clk,1000);
$$('.card,.sk,.step,.proj,.stat').forEach(el=>el.classList.add('spot'));
addEventListener('pointermove',e=>{const el=e.target.closest&&e.target.closest('.spot');if(!el)return;const r=el.getBoundingClientRect();el.style.setProperty('--mx',e.clientX-r.left+'px');el.style.setProperty('--my',e.clientY-r.top+'px')},{passive:true});

/* command palette */
const pal=$('#pal'),pin=$('#pin'),pl=$('#plist');
const CMD=[['Go to Home','#home'],['Go to About','#about'],['Go to Skills','#skills'],['Go to DevOps lifecycle','#lifecycle'],['Go to Projects','#projects'],['Go to Contact','#contact'],['Copy email address','copy'],['Open GitHub','https://github.com/Deepak09-design'],['Open LinkedIn','https://www.linkedin.com/in/deepak-gouda-38805731a/'],['Download résumé','resume.pdf']];
let sel=0,list=CMD;
const draw=()=>pl.innerHTML=list.map((c,i)=>`<li data-i="${i}" class="${i===sel?'sel':''}">${c[0]}</li>`).join('')||'<li>No results</li>';
const openPal=()=>{pal.hidden=false;pin.value='';list=CMD;sel=0;draw();pin.focus()},closePal=()=>pal.hidden=true;
function run(c){closePal();if(!c)return;const a=c[1];if(a==='copy')$('#copy').click();else if(a[0]==='#')$(a).scrollIntoView({behavior:RM?'auto':'smooth'});else window.open(a,'_blank','noopener')}
if(/Mac|iPhone|iPad/.test(navigator.platform))$('#kb').textContent='⌘ K';
$('#kb').onclick=()=>{nl.classList.remove('open');openPal()};
pin.oninput=()=>{const q=pin.value.toLowerCase();list=CMD.filter(c=>c[0].toLowerCase().includes(q));sel=0;draw()};
pl.onclick=e=>{const li=e.target.closest('li');if(li)run(list[+li.dataset.i])};
pal.onclick=e=>{if(e.target===pal)closePal()};
addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();pal.hidden?openPal():closePal()}
 else if(!pal.hidden){if(e.key==='Escape')closePal();
  else if(e.key==='ArrowDown'){e.preventDefault();sel=Math.min(sel+1,list.length-1);draw()}
  else if(e.key==='ArrowUp'){e.preventDefault();sel=Math.max(sel-1,0);draw()}
  else if(e.key==='Enter'){e.preventDefault();run(list[sel])}}});

/* copy email + year */
$('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('deepakgouda900@gmail.com');b.textContent='Copied ✓'}catch{b.textContent='deepakgouda900@gmail.com'}setTimeout(()=>b.textContent='Copy email address',2200)};
$('#yr').textContent=new Date().getFullYear();

/* cloud-network background */
const cv=$('#bg'),cx=cv.getContext('2d');let W,H,pts=[],m={x:-999,y:-999};
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;pts=Array.from({length:Math.min(70,W/18|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))}
size();addEventListener('resize',size);addEventListener('pointermove',e=>{m.x=e.clientX;m.y=e.clientY},{passive:true});
(function draw(){cx.clearRect(0,0,W,H);
 for(const p of pts){if(!RM){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}
  cx.fillStyle='rgba(88,201,255,.55)';cx.beginPath();cx.arc(p.x,p.y,1.6,0,6.3);cx.fill()}
 for(let i=0;i<pts.length;i++){for(let j=i+1;j<pts.length;j++){const d=Math.hypot(pts[i].x-pts[j].x,pts[i].y-pts[j].y);
  if(d<130){cx.strokeStyle=`rgba(110,150,255,${.16*(1-d/130)})`;cx.beginPath();cx.moveTo(pts[i].x,pts[i].y);cx.lineTo(pts[j].x,pts[j].y);cx.stroke()}}
  const dm=Math.hypot(pts[i].x-m.x,pts[i].y-m.y);if(dm<170){cx.strokeStyle=`rgba(88,201,255,${.5*(1-dm/170)})`;cx.beginPath();cx.moveTo(pts[i].x,pts[i].y);cx.lineTo(m.x,m.y);cx.stroke()}}
 if(!RM)requestAnimationFrame(draw)})();