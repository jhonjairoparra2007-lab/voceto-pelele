// ============================================
//   EL EXPEDIENTE — expediente.js
// ============================================

// ======= DATA =======
const operaciones = [
  {id:1,icon:"✂️",name:"OPERACIÓN ALPHA — Corte Clásico",cat:"Clásicos",desc:"El corte de base. Tijera, peine y navaja. Precisión milimétrica. Para el agente que necesita imagen profesional e impecable.",price:"$32.000",dur:"35 min",tags:["Tijera","Navaja","Clásico"],featured:false},
  {id:2,icon:"⚡",name:"OPERACIÓN FADE — Degradado",cat:"Degradados",desc:"Degradado de alta precisión. Tres máquinas, cuatro guardas, resultado implacable. La operación más solicitada del expediente.",price:"$38.000",dur:"45 min",tags:["Fade","Degradado","Moderno"],featured:true},
  {id:3,icon:"🔱",name:"OPERACIÓN OMEGA — Combo Elite",cat:"Combos",desc:"Corte + barba en una sola misión. Para el agente de campo que necesita el paquete completo. Sin concesiones.",price:"$52.000",dur:"70 min",tags:["Combo","Barba","Premium"],featured:true},
  {id:4,icon:"🗡️",name:"OPERACIÓN RAZOR — Diseño de Barba",cat:"Barba",desc:"Escultura facial de precisión. Navaja recta, aceite de argán y técnica de alta escuela. Tu barba como arma secreta.",price:"$24.000",dur:"30 min",tags:["Barba","Navaja","Diseño"],featured:false},
  {id:5,icon:"🎯",name:"OPERACIÓN SHADOW — Afeitado Clásico",cat:"Barba",desc:"Afeitado ceremonial con toalla caliente, espuma artesanal y navaja Solingen. La experiencia más antigua del expediente.",price:"$28.000",dur:"35 min",tags:["Afeitado","Toalla","Navaja"],featured:false},
  {id:6,icon:"🌊",name:"OPERACIÓN WAVE — Texturizado",cat:"Modernos",desc:"Corte texturizado con técnica de puntas. Para el agente que necesita volumen y movimiento sin perder el control.",price:"$36.000",dur:"40 min",tags:["Textura","Moderno","Volumen"],featured:false},
  {id:7,icon:"🎖️",name:"OPERACIÓN GHOST — Corte Infantil",cat:"Especiales",desc:"Misión de bajo riesgo. Para los futuros agentes. Paciencia certificada, ambiente controlado y resultado garantizado.",price:"$22.000",dur:"25 min",tags:["Infantil","Suave","Familiar"],featured:false},
  {id:8,icon:"👑",name:"OPERACIÓN ECLIPSE — Protocolo VIP",cat:"Especiales",desc:"Corte + barba + tratamiento + cejas. La misión más completa del expediente. Solo para agentes de máxima clasificación.",price:"$85.000",dur:"120 min",tags:["VIP","Completo","Premium"],featured:true},
];

const operativos = [
  {id:1,codename:"SIERRA",nombre:"Jhon Jairo Parra",rol:"Director & Operativo Principal",disponible:true,cortes:14200},
  {id:2,codename:"ROMEO",nombre:"Sebastián Banguera",rol:"Co-Director & Especialista",disponible:true,cortes:11800},
  {id:3,codename:"DELTA",nombre:"Valentina Ríos",rol:"Operativa Senior",disponible:true,cortes:7400},
  {id:4,codename:"KILO",nombre:"Camilo Herrera",rol:"Especialista en Fade",disponible:false,cortes:5200},
  {id:5,codename:"NOVA",nombre:"Isabella Torres",rol:"Experta en Coloración",disponible:true,cortes:3600},
  {id:6,codename:"ECHO",nombre:"Felipe Vargas",rol:"Operativo Junior",disponible:false,cortes:1100},
];

const galerias = [
  {dept:"ARCHIVO A",title:"El Cuartel General",tipo:"cuartel"},
  {dept:"ARCHIVO B",title:"Arsenal de Herramientas",tipo:"arsenal"},
  {dept:"ARCHIVO C",title:"Zona de Operaciones",tipo:"zona"},
  {dept:"ARCHIVO D",title:"Sala de Briefing",tipo:"briefing"},
  {dept:"ARCHIVO E",title:"Los Operativos en Campo",tipo:"campo"},
];

// ======= STATE =======
let missionData = {op:null,svc:null,date:null,time:null,pay:null};
let agentCode = null;
let galIdx = 0, galAuto = null;
let currentMs = 1;

const PAY_LABELS = {
  cash:'💵 Efectivo en el punto de operación',
  nequi:'📱 Nequi — 316 543 2109',
  daviplata:'🔴 Daviplata — 316 543 2109',
  transfer:'🏦 Transferencia / PSE',
};

// ======= INIT =======
document.addEventListener('DOMContentLoaded',()=>{
  initAccessScreen();
  initCursor();
  initBgCanvas();
  initReveal();
  initHam();
  renderOpsFilters();
  renderOperaciones();
  renderGaleria();
  renderOperativos();
  renderOperativePick();
  renderSvcPick();
  initDateInput();
  animCounters();
  initFpScan();
  initDateHeader();
  initRedactedHover();
});

// ======= ACCESS SCREEN =======
function initAccessScreen(){
  const terminal=document.getElementById('accessTerminal');
  const fill=document.getElementById('abFill');
  const level=document.getElementById('abLevel');
  const stamp=document.getElementById('accessStampBig');
  const granted=document.getElementById('accessGranted');

  const lines=[
    {t:'SYS> Iniciando protocolo de seguridad...', c:'#7aff7a'},
    {t:'SYS> Verificando credenciales de acceso...', c:'#7aff7a'},
    {t:'WARN> Actividad sospechosa detectada.', c:'#ffcc00'},
    {t:'SYS> Escaneando base de datos de agentes...', c:'#7aff7a'},
    {t:'SYS> Procesando solicitud de acceso...', c:'#7aff7a'},
    {t:'AUTH> Nivel de clearance: VERIFICANDO...', c:'#ffcc00'},
    {t:'SYS> Desencriptando expediente principal...', c:'#7aff7a'},
    {t:'AUTH> ACCESO CONCEDIDO — BIENVENIDO.', c:'#7aff7a'},
  ];
  const levels=['DENEGADO','NIVEL 1','NIVEL 2','NIVEL 3','SECRET','TOP SECRET','TS/SCI','CONCEDIDO'];
  const stamps=['████████','EXP-████','SEC-████','TOP ████','TOP SECRET','CLASIF.','APROBADO','✓ ACCESO'];

  let i=0;
  const iv=setInterval(()=>{
    if(i>=lines.length){clearInterval(iv);setTimeout(()=>{if(granted)granted.style.display='block';},400);return;}
    const div=document.createElement('div');
    div.className='at-line';
    div.innerHTML=`<span class="at-prompt" style="color:${lines[i].c}">›</span> ${lines[i].t}`;
    terminal.appendChild(div);terminal.scrollTop=terminal.scrollHeight;
    const pct=Math.min(100,((i+1)/lines.length)*100);
    if(fill)fill.style.width=pct+'%';
    if(level)level.textContent=levels[i]||'ACCESO';
    if(stamp)stamp.textContent=stamps[i]||'████████';
    i++;
  },380);

  document.getElementById('accessScreen').addEventListener('click',()=>{
    if(i>=lines.length-1) enterExp();
  });
  document.addEventListener('keydown',()=>{if(i>=lines.length-1)enterExp();},{once:true});
  setTimeout(()=>enterExp(),4200);
}

function enterExp(){
  const s=document.getElementById('accessScreen');
  s.style.opacity='0';s.style.transition='opacity 0.7s';
  setTimeout(()=>{s.style.visibility='hidden';},700);
  document.getElementById('expHud').classList.add('visible');
  playBeep([440,550,660],0.15,0.1);
  // Start FP scan complete
  setTimeout(()=>{
    const el=document.getElementById('fpStatus');
    if(el)el.textContent='✓ IDENTIDAD VERIFICADA';
  },2000);
}

// ======= CURSOR =======
function initCursor(){
  const c=document.getElementById('cursorCross');
  document.addEventListener('mousemove',e=>{
    c.style.left=e.clientX+'px';
    c.style.top=e.clientY+'px';
  });
  document.querySelectorAll('button,a,.pick-card,.fund-opt,.ops-entry,.blk').forEach(el=>{
    el.addEventListener('mouseenter',()=>c.querySelector('.cc-dot').style.background='var(--green-mil)');
    el.addEventListener('mouseleave',()=>c.querySelector('.cc-dot').style.background='var(--red-exp)');
  });
}

// ======= BG CANVAS ======= 
function initBgCanvas(){
  const c=document.getElementById('bgCanvas');if(!c)return;
  const ctx=c.getContext('2d');
  c.width=window.innerWidth;c.height=window.innerHeight;
  window.addEventListener('resize',()=>{c.width=window.innerWidth;c.height=window.innerHeight;});
  const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789█▓▒░';
  const cols=Math.floor(c.width/14);
  const drops=Array(cols).fill(1);
  function draw(){
    ctx.fillStyle='rgba(232,223,196,0.05)';ctx.fillRect(0,0,c.width,c.height);
    ctx.fillStyle='rgba(26,20,8,0.5)';ctx.font='11px Share Tech Mono';
    drops.forEach((y,i)=>{
      const t=chars[Math.floor(Math.random()*chars.length)];
      ctx.fillText(t,i*14,y*14);
      if(y*14>c.height&&Math.random()>0.975)drops[i]=0;
      drops[i]++;
    });
    setTimeout(()=>requestAnimationFrame(draw),120);
  }
  draw();
}

// ======= FP SCAN =======
function initFpScan(){
  const el=document.getElementById('fpStatus');if(!el)return;
  const msgs=['▶ ESCANEANDO...','▶ ANALIZANDO...','▶ PROCESANDO...','✓ VERIFICADO'];
  let i=0;
  const iv=setInterval(()=>{
    if(i<msgs.length){el.textContent=msgs[i++];}
    else{clearInterval(iv);}
  },900);
}

// ======= REDACTED HOVER =======
function initRedactedHover(){
  document.querySelectorAll('.blk').forEach(el=>{
    const words=['SECRETO','CLASIFICADO','ENCUBIERTO','CONFIDENCIAL','PRIVADO','RESERVADO'];
    el.addEventListener('mouseenter',()=>{el.textContent=words[Math.floor(Math.random()*words.length)];});
    el.addEventListener('mouseleave',()=>{
      let s='';for(let i=0;i<el.textContent.length;i++)s+='█';
      el.textContent=s;
    });
  });
}

// ======= REVEAL =======
function initReveal(){
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('vis');});
  },{threshold:0.1});
  document.querySelectorAll('.exp-reveal').forEach(el=>obs.observe(el));
}

// ======= NAVBAR =======
function initHam(){
  document.getElementById('ehHam')?.addEventListener('click',()=>{
    document.getElementById('ehMob').classList.toggle('open');
  });
  // Scroll clearance level
  window.addEventListener('scroll',()=>{
    const pct=window.scrollY/Math.max(1,document.body.scrollHeight-window.innerHeight);
    const level=pct<0.2?'LV.1':pct<0.4?'LV.2':pct<0.6?'SECRET':pct<0.8?'TOP SEC':'TS/SCI';
    const el=document.getElementById('ehLevel');if(el)el.textContent=level;
    if(pct>0.5 && agentCode){
      const codeEl=document.getElementById('ehAgent');
      if(codeEl&&codeEl.textContent==='AGT-????')codeEl.textContent=agentCode;
    }
  });
}
function closeMob(){document.getElementById('ehMob').classList.remove('open');}

// ======= COUNTERS =======
function animCounters(){
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(!e.isIntersecting)return;
      const el=e.target,target=parseInt(el.dataset.target);
      let cur=0;const step=Math.ceil(target/60);
      const iv=setInterval(()=>{cur=Math.min(cur+step,target);el.textContent=cur.toLocaleString('es-CO');if(cur>=target)clearInterval(iv);},25);
      obs.unobserve(el);
    });
  },{threshold:0.3});
  document.querySelectorAll('[data-target]').forEach(el=>obs.observe(el));
}

// ======= MISSION DATE HEADER =======
function initDateHeader(){
  const el=document.getElementById('mfhDate');if(!el)return;
  const d=new Date();
  el.textContent=d.toLocaleDateString('es-CO',{day:'2-digit',month:'2-digit',year:'numeric'});
}

// ======= AGENT CODE MODAL =======
function openCodeModal(){document.getElementById('codeModal').classList.add('open');}
function closeCodeModal(){document.getElementById('codeModal').classList.remove('open');}

function generateCode(){
  const name=document.getElementById('agentNameInp').value.trim();
  if(!name){showExpToast('Ingresa tu nombre para continuar');return;}
  const vowels='AEIOU',consonants='BCDFGHJKLMNPQRSTVWXYZ';
  let code='AGT-';
  const words=name.toUpperCase().split(' ');
  words.forEach(w=>{if(w[0])code+=w[0];});
  code+='-';
  for(let i=0;i<4;i++)code+=Math.floor(Math.random()*10);
  agentCode=code;

  const levels=[
    {min:0,max:3,name:'RECLUTA',desc:'Agente nuevo. Primera misión pendiente. Clearance básico.'},
    {min:4,max:5,name:'OPERATIVO',desc:'Agente de campo activo. Acceso a operaciones estándar.'},
    {min:6,max:7,name:'VETERANO',desc:'Agente con historial comprobado. Misiones de alto perfil autorizadas.'},
    {min:8,max:10,name:'AGENTE DE ÉLITE',desc:'Clasificación máxima. Todas las operaciones disponibles.'},
  ];
  const nameLen=name.replace(/\s/g,'').length;
  const levelIdx=nameLen<5?0:nameLen<7?1:nameLen<9?2:3;
  const lvl=levels[levelIdx];

  document.getElementById('crCode').textContent=code;
  document.getElementById('crCls').textContent='NIVEL: '+lvl.name;
  document.getElementById('crDesc').textContent=lvl.desc;
  document.getElementById('codeResult').style.display='block';
  playBeep([660,880],0.1,0.08);
}

function applyCode(){
  document.getElementById('ehAgent').textContent=agentCode||'AGT-????';
  document.getElementById('is-code').textContent=agentCode||'—';
  closeCodeModal();
  showExpToast('✓ Código '+agentCode+' activado');
}

// ======= OPERACIONES =======
function renderOpsFilters(){
  const cats=['Todos',...new Set(operaciones.map(o=>o.cat))];
  const cont=document.getElementById('opsFilters');if(!cont)return;
  cont.innerHTML=cats.map((c,i)=>`
    <button class="ops-filter-btn ${c==='Todos'?'active':''}" onclick="filterOps('${c}',this)">
      F${i} — ${c}
    </button>`).join('');
}

function renderOperaciones(filter='Todos'){
  const list=document.getElementById('opsList');if(!list)return;
  const filtered=filter==='Todos'?operaciones:operaciones.filter(o=>o.cat===filter);
  list.innerHTML=filtered.map((o,i)=>`
    <div class="ops-entry ${o.featured?'featured':''} exp-reveal" style="transition-delay:${i*0.04}s">
      ${o.featured?'<div class="oe-featured-badge">DESTACADO</div>':''}
      <div class="oe-num">OPS-${String(o.id).padStart(2,'0')}</div>
      <span class="oe-icon">${o.icon}</span>
      <div class="oe-body">
        <h3>${o.name}</h3>
        <p>${o.desc}</p>
        <div class="oe-tags">${o.tags.map(t=>`<span class="oe-tag">${t}</span>`).join('')}</div>
      </div>
      <div class="oe-right">
        <span class="oe-price">${o.price}</span>
        <span class="oe-dur">${o.dur}</span>
      </div>
    </div>`).join('');
  setTimeout(()=>initReveal(),80);
}

function filterOps(cat,btn){
  document.querySelectorAll('.ops-filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderOperaciones(cat);
  playClick();
}

// ======= GALLERY =======
function renderGaleria(){
  const strip=document.getElementById('photoStrip');
  const dots=document.getElementById('psDots');
  if(!strip||!dots)return;
  strip.innerHTML=galerias.map((g,i)=>`
    <div class="ps-slide">
      ${buildGalSVG(g)}
      <div class="ps-caption">
        <span class="psc-dept">${g.dept}</span>
        <div class="psc-title">${g.title}</div>
      </div>
    </div>`).join('');
  dots.innerHTML=galerias.map((_,i)=>
    `<button class="ps-dot ${i===0?'active':''}" onclick="goGal(${i})"></button>`).join('');
  startGalAuto();
}

function buildGalSVG(g){
  const svgs={
    cuartel:`<svg viewBox="0 0 1200 460" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <rect width="1200" height="460" fill="#e8e0c4"/>
      <!-- Wall panels -->
      ${Array.from({length:6},(_,i)=>`<rect x="${i*200}" y="0" width="198" height="300" fill="${i%2===0?'#ddd4b0':'#e8e0c4'}" opacity="0.8"/>`).join('')}
      <!-- Big clock on wall -->
      <circle cx="600" cy="120" r="55" fill="#f2ead2" stroke="#1a1408" stroke-width="2"/>
      <circle cx="600" cy="120" r="48" fill="none" stroke="#1a1408" stroke-width="0.8" stroke-dasharray="6,4"/>
      ${Array.from({length:12},(_,i)=>{const a=(i*30-90)*Math.PI/180;return `<line x1="${600+44*Math.cos(a)}" y1="${120+44*Math.sin(a)}" x2="${600+48*Math.cos(a)}" y2="${120+48*Math.sin(a)}" stroke="#1a1408" stroke-width="1.5"/>`;}).join('')}
      <line x1="600" y1="120" x2="600" y2="82" stroke="#1a1408" stroke-width="2" stroke-linecap="round"/>
      <line x1="600" y1="120" x2="630" y2="120" stroke="#1a1408" stroke-width="1.5" stroke-linecap="round"/>
      <!-- Barber chairs -->
      ${[150,450,750,1050].map(x=>`
        <rect x="${x-40}" y="270" width="80" height="60" rx="6" fill="#8b6914" opacity="0.8" stroke="#3a2010" stroke-width="1"/>
        <rect x="${x-35}" y="260" width="70" height="18" rx="5" fill="#6b4a0f" stroke="#3a2010" stroke-width="0.8"/>
        <rect x="${x-5}" y="328" width="10" height="50" rx="3" fill="#3a2010" opacity="0.5"/>
        <rect x="${x-30}" y="374" width="60" height="8" rx="3" fill="#3a2010" opacity="0.4"/>
      `).join('')}
      <!-- "TOP SECRET" watermark -->
      <text x="600" y="420" text-anchor="middle" font-family="Oswald" font-size="70" fill="#8b1a1a" opacity="0.06" font-weight="900">TOP SECRET</text>
      <!-- Mirrors -->
      ${[150,450,750,1050].map(x=>`
        <rect x="${x-50}" y="40" width="100" height="200" rx="4" fill="#d4c8a8" stroke="#1a1408" stroke-width="1" opacity="0.8"/>
        <rect x="${x-42}" y="48" width="84" height="184" rx="2" fill="#c8bea0" opacity="0.5"/>
      `).join('')}
    </svg>`,
    arsenal:`<svg viewBox="0 0 1200 460" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <rect width="1200" height="460" fill="#1a1408"/>
      <!-- Dark industrial bg -->
      ${Array.from({length:20},(_,i)=>`<line x1="${i*62}" y1="0" x2="${i*62}" y2="460" stroke="rgba(232,223,196,0.03)" stroke-width="1"/>`).join('')}
      <!-- Tools on wall -->
      ${[80,180,260,360,460,560,660,760,860,960,1060,1140].map((x,i)=>`
        <g transform="translate(${x},${80+i%3*30}) rotate(${i%2?10:-10})">
          <!-- Scissors -->
          <line x1="0" y1="-60" x2="0" y2="30" stroke="${['#c8a030','#e8e0c4','#8b1a1a'][i%3]}" stroke-width="${i%2?3:2}" stroke-linecap="round"/>
          <line x1="0" y1="-60" x2="0" y2="30" stroke="${['#c8a030','#e8e0c4','#8b1a1a'][i%3]}" stroke-width="2" transform="rotate(${20+i%3*8},0,0)" stroke-linecap="round"/>
          <circle cx="0" cy="35" r="10" fill="none" stroke="${['#c8a030','#e8e0c4','#8b1a1a'][i%3]}" stroke-width="1.5"/>
          <circle cx="0" cy="35" r="10" fill="none" stroke="${['#c8a030','#e8e0c4','#8b1a1a'][i%3]}" stroke-width="1.5" transform="rotate(20,0,0)"/>
        </g>
      `).join('')}
      <!-- Tool cabinet -->
      <rect x="450" y="160" width="300" height="240" rx="4" fill="#2a2010" stroke="#c8a030" stroke-width="1.5"/>
      ${Array.from({length:3},(_,i)=>Array.from({length:2},(_,j)=>`
        <rect x="${466+j*140}" y="${176+i*70}" width="130" height="55" rx="2" fill="#1a1408" stroke="#c8a030" stroke-width="0.6"/>
        <circle cx="${531+j*140}" cy="${203+i*70}" r="5" fill="none" stroke="#c8a030" stroke-width="1.2"/>
      `).join('')).join('')}
      <text x="600" y="445" text-anchor="middle" font-family="Share Tech Mono" font-size="11" fill="#c8a030" opacity="0.5" letter-spacing="8">ARSENAL CLASIFICADO — EL EXPEDIENTE</text>
    </svg>`,
    zona:`<svg viewBox="0 0 1200 460" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <rect width="1200" height="460" fill="#f2ead2"/>
      <!-- Floor tiles -->
      ${Array.from({length:12},(_,i)=>Array.from({length:7},(_,j)=>`<rect x="${i*100}" y="${j*70}" width="99" height="69" fill="${(i+j)%2===0?'rgba(255,255,255,0.5)':'rgba(220,210,185,0.4)'}" stroke="rgba(26,20,8,0.06)" stroke-width="0.5"/>`).join('')).join('')}
      <!-- Workstations -->
      ${[100,350,600,850,1100].map((x,i)=>`
        <rect x="${x-60}" y="180" width="120" height="200" rx="4" fill="#d4c8a8" stroke="#1a1408" stroke-width="1"/>
        <rect x="${x-50}" y="140" width="100" height="180" rx="3" fill="#e0d4b8" stroke="#1a1408" stroke-width="0.8"/>
        <!-- Mirror on wall -->
        <rect x="${x-45}" y="30" width="90" height="140" rx="3" fill="#c8bea0" stroke="#1a1408" stroke-width="1"/>
        <!-- Chair -->
        <ellipse cx="${x}" cy="${350+i%2*10}" rx="30" ry="12" fill="#8b6914" opacity="0.7"/>
      `).join('')}
      <text x="600" y="448" text-anchor="middle" font-family="Oswald" font-size="60" fill="#8b1a1a" opacity="0.05" font-weight="900">ZONA DE OPERACIONES</text>
    </svg>`,
    briefing:`<svg viewBox="0 0 1200 460" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <rect width="1200" height="460" fill="#1a1a0e"/>
      <!-- Dark room with projector light -->
      <ellipse cx="600" cy="80" rx="300" ry="200" fill="#c8a030" opacity="0.06"/>
      <!-- Projection screen -->
      <rect x="300" y="40" width="600" height="300" fill="#f2ead2" opacity="0.9" stroke="#1a1408" stroke-width="2"/>
      <rect x="310" y="50" width="580" height="280" fill="#e8e0c4" opacity="0.95"/>
      <!-- Content on screen: barber chart -->
      <text x="600" y="100" text-anchor="middle" font-family="Oswald" font-size="24" fill="#8b1a1a" font-weight="700" letter-spacing="4">EL EXPEDIENTE</text>
      <text x="600" y="122" text-anchor="middle" font-family="Share Tech Mono" font-size="10" fill="#1a1408" opacity="0.6">BARBERÍA DE OPERACIONES ENCUBIERTAS · CALI</text>
      <line x1="330" y1="134" x2="870" y2="134" stroke="#1a1408" stroke-width="0.5" opacity="0.3"/>
      <!-- Stats on screen -->
      ${[400,550,700].map((x,i)=>`
        <rect x="${x-50}" y="160" width="100" height="80" rx="2" fill="rgba(26,20,8,0.06)" stroke="#1a1408" stroke-width="0.5" opacity="0.6"/>
        <text x="${x}" y="200" text-anchor="middle" font-family="Oswald" font-size="28" fill="#8b1a1a" font-weight="700">${['37','6','99%'][i]}</text>
        <text x="${x}" y="218" text-anchor="middle" font-family="Share Tech Mono" font-size="8" fill="#1a1408" opacity="0.5">${['AÑOS','AGENTES','ÉXITO'][i]}</text>
      `).join('')}
      <!-- Big stamp on screen -->
      <text x="620" y="295" text-anchor="middle" font-family="Oswald" font-size="44" fill="#8b1a1a" opacity="0.15" font-weight="900" transform="rotate(-8 600 280)">TOP SECRET</text>
      <!-- Audience silhouettes -->
      ${Array.from({length:8},(_,i)=>`
        <ellipse cx="${120+i*130}" cy="430" rx="25" ry="40" fill="#2a2010" opacity="0.7"/>
        <circle cx="${120+i*130}" cy="385" r="16" fill="#2a2010" opacity="0.7"/>
      `).join('')}
    </svg>`,
    campo:`<svg viewBox="0 0 1200 460" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <rect width="1200" height="460" fill="#e8e0c4"/>
      <!-- Profile cards / dossier photos -->
      ${[60,300,540,780,1020].map((x,i)=>`
        <rect x="${x}" y="60" width="190" height="300" rx="4" fill="#f2ead2" stroke="#1a1408" stroke-width="1.5"/>
        <!-- Photo area -->
        <rect x="${x+8}" y="72" width="174" height="160" fill="${['#2a2010','#1a2a10','#1a1a2a','#2a1a10','#2a2a10'][i]}" opacity="0.8"/>
        <!-- Silhouette face -->
        <ellipse cx="${x+95}" cy="${132}" rx="35" ry="38" fill="${['#3a3020','#2a3820','#2a2838','#3a2820','#3a3828'][i]}" opacity="0.9"/>
        <path d="M${x+60} 245 C${x+60} 215 ${x+76} 204 ${x+95} 203 C${x+114} 204 ${x+130} 215 ${x+130} 245Z" fill="${['#1a1408','#0a1a08','#0a0a18','#1a0a08','#0a1a18'][i]}" opacity="0.85"/>
        <!-- Name plate -->
        <rect x="${x+8}" y="238" width="174" height="28" fill="#1a1408"/>
        <text x="${x+95}" y="${254}" text-anchor="middle" font-family="Share Tech Mono" font-size="9" fill="#c8a030">AGENTE — ${['SIERRA','ROMEO','DELTA','KILO','NOVA'][i]}</text>
        <!-- Classification -->
        <text x="${x+95}" y="${290}" text-anchor="middle" font-family="Share Tech Mono" font-size="7" fill="#5a4a30">NIVEL: TOP SECRET</text>
        <text x="${x+95}" y="${302}" text-anchor="middle" font-family="Share Tech Mono" font-size="7" fill="#8b1a1a">OPS: ACTIVO</text>
        <text x="${x+95}" y="${316}" text-anchor="middle" font-family="Oswald" font-size="10" fill="#8b1a1a" font-weight="700" transform="rotate(-8 ${x+95} 316)">CLASIFICADO</text>
        <!-- Tape across top -->
        <rect x="${x}" y="60" width="190" height="10" fill="#c8a030" opacity="0.6"/>
      `).join('')}
    </svg>`,
  };
  return svgs[g.tipo]||svgs.cuartel;
}

function goGal(i){
  galIdx=i;
  document.getElementById('photoStrip').style.transform=`translateX(-${i*100}%)`;
  document.querySelectorAll('.ps-dot').forEach((d,j)=>d.classList.toggle('active',j===i));
}
function gsPrev(){stopGalAuto();goGal((galIdx-1+galerias.length)%galerias.length);startGalAuto();}
function gsNext(){stopGalAuto();goGal((galIdx+1)%galerias.length);startGalAuto();}
function startGalAuto(){galAuto=setInterval(()=>goGal((galIdx+1)%galerias.length),5000);}
function stopGalAuto(){clearInterval(galAuto);}

// ======= OPERATIVES =======
function renderOperativos(){
  const cont=document.getElementById('agentsProfiles');if(!cont)return;
  const founders=operativos.slice(0,2);
  cont.innerHTML=founders.map(op=>`
    <div class="agent-card exp-reveal">
      <div class="ac-photo">${op.nombre.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>
      <div>
        <div class="ac-codename">OPERATIVO "${op.codename}"</div>
        <div class="ac-name">${op.nombre}</div>
        <div class="ac-rank">${op.rol}</div>
        <div class="ac-desc">${op.codename==='SIERRA'?'Más de 12 años en operaciones de campo. Director fundador del expediente. Su precisión con herramientas de corte es catalogada como "Nivel Estratégico". Responsable del entrenamiento de todos los operativos activos.':'Visionario de identidades y co-fundador del expediente. Especialista en transformaciones modernas y coloración. Su capacidad de leer al sujeto y crear el estilo exacto lo convierte en el activo más valioso del equipo.'}</div>
        <div class="ac-skills">${(op.codename==='SIERRA'?['DEGRADADOS','NAVAJA','BARBAS','DISEÑOS']:['MODERNOS','COLORACIÓN','TEXTURA','UNDERCUT']).map(s=>`<span class="ac-skill">${s}</span>`).join('')}</div>
      </div>
    </div>`).join('');
  setTimeout(()=>initReveal(),80);
}

// ======= MISSION FORM =======
function renderOperativePick(){
  const g=document.getElementById('opPickGrid');if(!g)return;
  g.innerHTML=operativos.map(op=>`
    <div class="pick-card" id="opc_${op.id}" onclick="pickOp(${op.id})">
      <h4>${op.codename} — ${op.nombre}</h4>
      <p>${op.rol}</p>
      <p class="pc-avail">${op.disponible?'● DISPONIBLE':'○ FUERA DE SERVICIO'}</p>
    </div>`).join('');
}

function renderSvcPick(){
  const g=document.getElementById('svcPickGrid');if(!g)return;
  g.innerHTML=operaciones.map(o=>`
    <div class="pick-card" id="svcp_${o.id}" onclick="pickSvc(${o.id})">
      <h4>${o.icon} ${o.name.split('—')[1]?.trim()||o.name}</h4>
      <div class="pc-price">${o.price}</div>
      <p>${o.dur} · ${o.cat}</p>
    </div>`).join('');
}

function pickOp(id){
  missionData.op=operativos.find(o=>o.id===id);
  document.querySelectorAll('[id^="opc_"]').forEach(c=>c.classList.remove('sel'));
  document.getElementById('opc_'+id)?.classList.add('sel');
  document.getElementById('is-op').textContent=missionData.op.codename+' — '+missionData.op.nombre;
  playClick();goMs(2);
}

function pickSvc(id){
  missionData.svc=operaciones.find(o=>o.id===id);
  document.querySelectorAll('[id^="svcp_"]').forEach(c=>c.classList.remove('sel'));
  document.getElementById('svcp_'+id)?.classList.add('sel');
  document.getElementById('is-svc').textContent=missionData.svc.name.split('—')[1]?.trim()||missionData.svc.name;
  document.getElementById('is-cost').textContent=missionData.svc.price;
  document.getElementById('is-dur').textContent=missionData.svc.dur;
  playClick();goMs(3);
}

function initDateInput(){
  const input=document.getElementById('mDate');if(!input)return;
  input.min=new Date().toISOString().split('T')[0];
  input.addEventListener('change',()=>{
    missionData.date=input.value;missionData.time=null;
    const d=new Date(input.value+'T12:00:00');
    document.getElementById('is-date').textContent=d.toLocaleDateString('es-CO',{weekday:'short',day:'numeric',month:'short'});
    renderTimeSlots(input.value);
  });
}

function renderTimeSlots(dateStr){
  const cont=document.getElementById('timeGridExp');if(!cont)return;
  const d=new Date(dateStr+'T12:00:00'),day=d.getDay();
  const open=8,close=day===0?14:day===6?18:20;
  const occupied=['09:30','11:00','14:00','15:30','17:00'];
  const slots=[];
  for(let h=open;h<close;h++){slots.push(pad(h)+':00');if(h+0.5<close)slots.push(pad(h)+':30');}
  cont.innerHTML=slots.map(s=>`
    <button class="tge-btn ${occupied.includes(s)?'taken':''}" onclick="pickTime('${s}',this)">${s}</button>`).join('');
}

function pickTime(t,el){
  document.querySelectorAll('.tge-btn').forEach(b=>b.classList.remove('sel'));
  el.classList.add('sel');
  missionData.time=t;
  document.getElementById('is-time').textContent=t;
  playClick();goMs(4);
}

function goMs(n){
  currentMs=n;
  document.querySelectorAll('.mission-step').forEach((s,i)=>s.classList.toggle('active',i===n-1));
  // Update progress
  for(let i=1;i<=4;i++){
    const el=document.getElementById('isp'+i);if(!el)continue;
    el.classList.remove('active','done');
    if(i<n)el.classList.add('done');
    else if(i===n)el.classList.add('active');
  }
  document.getElementById('missionNum').textContent=String(n).padStart(4,'0');
}

// ======= PAYMENT =======
function selectPay(method,btn){
  missionData.pay=method;
  document.querySelectorAll('.fund-opt').forEach(b=>b.classList.remove('active-pay'));
  btn.classList.add('active-pay');
  const row=document.getElementById('fundsCopyRow');
  const lbl=document.getElementById('fcrLbl');
  if(method==='nequi'||method==='daviplata'){
    if(row)row.style.display='flex';
    if(lbl)lbl.textContent=method==='nequi'?'NEQUI:':'DAVIPLATA:';
  } else {
    if(row)row.style.display='none';
  }
  const msgs={cash:'▶ Pago en efectivo al llegar al punto de operación.',nequi:'▶ Transfiere antes de la misión. Presenta comprobante.',daviplata:'▶ Transfiere antes de la misión. Presenta comprobante.',transfer:'▶ Te enviamos los datos bancarios por WhatsApp.'};
  const msgEl=document.getElementById('fundsMsg');if(msgEl)msgEl.textContent=msgs[method]||'';
  document.getElementById('is-pay').textContent=PAY_LABELS[method];
  playClick();
}

function copyPayNum(){
  const btn=document.querySelector('.fcr-copy-btn');
  navigator.clipboard.writeText('3165432109').then(()=>{
    if(btn){btn.textContent='✓ COPIADO';btn.classList.add('copied');setTimeout(()=>{btn.textContent='⎗ COPIAR';btn.classList.remove('copied');},2000);}
    showExpToast('▶ Número copiado al portapapeles');
  }).catch(()=>showExpToast('Número: 316 543 2109'));
}

function confirmMission(){
  const name=document.getElementById('mName')?.value.trim();
  const phone=document.getElementById('mPhone')?.value.trim();
  if(!missionData.op){showExpToast('▶ Asigna un operativo');return;}
  if(!missionData.svc){showExpToast('▶ Selecciona una operación');return;}
  if(!missionData.date||!missionData.time){showExpToast('▶ Selecciona fecha y hora');return;}
  if(!name||!phone){showExpToast('▶ Completa nombre y teléfono');return;}
  if(!missionData.pay){showExpToast('▶ Selecciona método de transferencia');return;}

  const d=new Date(missionData.date+'T12:00:00');
  const dateStr=d.toLocaleDateString('es-CO',{weekday:'long',day:'numeric',month:'long'});
  const code=agentCode||'SIN CÓDIGO';

  document.getElementById('mmPre').textContent=
`INFORME DE MISIÓN — EXPEDIENTE CONFIRMADO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
AGENTE.........: ${name}
CÓDIGO AGT.....: ${code}
CONTACTO.......: ${phone}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OPERATIVO......: ${missionData.op.codename} — ${missionData.op.nombre}
OPERACIÓN......: ${missionData.svc.name}
COSTO..........: ${missionData.svc.price}
DURACIÓN.......: ${missionData.svc.dur}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FECHA..........: ${dateStr}
HORA...........: ${missionData.time}
FONDOS.........: ${PAY_LABELS[missionData.pay]}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ESTADO.........: MISIÓN ACEPTADA
CONFIRMACIÓN...: Recibirás confirmación al ${phone}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
* Este informe es de uso confidencial.
* Llega 5 minutos antes de la hora asignada.
* Presenta este código al operativo.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;

  document.getElementById('missionModal').classList.add('open');
  playBeep([440,550,660,880],0.2,0.1);
  // Increase clearance level
  document.getElementById('ehLevel').textContent='SECRET';
}

function closeMissionModal(){
  document.getElementById('missionModal').classList.remove('open');
  // Reset
  missionData={op:null,svc:null,date:null,time:null,pay:null};
  document.querySelectorAll('.pick-card,.tge-btn,.fund-opt').forEach(c=>{c.classList.remove('sel','active-pay');});
  ['mName','mPhone','mEmail','mDate'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
  document.getElementById('mSource').value='';
  document.getElementById('mNotes').value='';
  document.getElementById('timeGridExp').innerHTML='<p class="exp-hint">Selecciona fecha para ver slots disponibles</p>';
  document.getElementById('fundsCopyRow').style.display='none';
  document.getElementById('fundsMsg').textContent='';
  ['is-op','is-svc','is-cost','is-dur','is-date','is-time','is-pay'].forEach(id=>{const el=document.getElementById(id);if(el)el.textContent='—';});
  goMs(1);
}

// ======= TOAST =======
function showExpToast(msg){
  const t=document.createElement('div');
  t.style.cssText=`position:fixed;bottom:24px;right:24px;background:var(--ink);color:var(--manila);font-family:'Share Tech Mono',monospace;font-size:0.72rem;letter-spacing:0.1em;padding:12px 18px;z-index:9999;border-left:3px solid var(--red-exp);box-shadow:var(--shadow);max-width:300px;line-height:1.5`;
  t.textContent=msg;document.body.appendChild(t);
  setTimeout(()=>{t.style.opacity='0';t.style.transition='opacity 0.4s';},2300);
  setTimeout(()=>t.remove(),2800);
}

// ======= AUDIO =======
let actx=null;
function getActx(){if(!actx){try{actx=new(window.AudioContext||window.webkitAudioContext)();}catch(e){return null;}}return actx;}
function playClick(){
  const ctx=getActx();if(!ctx)return;
  const o=ctx.createOscillator(),g=ctx.createGain();
  o.connect(g);g.connect(ctx.destination);
  o.type='square';o.frequency.value=600;
  g.gain.setValueAtTime(0.03,ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.07);
  o.start();o.stop(ctx.currentTime+0.09);
}
function playBeep(freqs,dur,vol){
  const ctx=getActx();if(!ctx)return;
  freqs.forEach((f,i)=>{
    const o=ctx.createOscillator(),g=ctx.createGain();
    o.connect(g);g.connect(ctx.destination);
    o.type='sine';o.frequency.value=f;
    g.gain.setValueAtTime(vol,ctx.currentTime+i*dur);
    g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+i*dur+dur*1.5);
    o.start(ctx.currentTime+i*dur);o.stop(ctx.currentTime+i*dur+dur*2);
  });
}
function pad(n){return String(Math.floor(n)).padStart(2,'0');}
