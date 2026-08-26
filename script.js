const steps=[
 ["Ela está ouvindo.","Toque para responder por voz"],
 ["O que você quer que sua marca faça a cliente sentir?","Responda do seu jeito."],
 ["Se sua marca fosse uma pessoa, como ela falaria?","Pode ser por voz ou texto."],
 ["O que você nunca quer que sua marca pareça?","Não precisa pensar demais."],
 ["Por que alguém escolheria você?","Conte como explicaria para uma amiga."],
 ["O que precisa ser verdade sobre essa marca daqui a um ano?","Última pergunta."]
];
let step=0;
function nextStep(){if(step<5){step++;document.getElementById('question').textContent=steps[step][0];document.getElementById('hint').textContent=steps[step][1];document.getElementById('stepPill').textContent=`ETAPA ${step+1} DE 6`;document.getElementById('answer').value='';}else{showView('positioning',document.querySelectorAll('.nav-item')[1]);}}
function toggleTextMode(){document.getElementById('textEntry').classList.toggle('show');}
function showView(id,el){document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));document.getElementById(id).classList.add('active');document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));if(el)el.classList.add('active');const titles={interview:'Entrevista de Posicionamento',positioning:'Posicionamento',action:'Plano de ação',moodboard:'Moodboard',library:'Biblioteca / ideias'};document.getElementById('pageTitle').textContent=titles[id];document.getElementById('stepPill').style.display=id==='interview'?'block':'none';}
function selectBrand(name,el){document.getElementById('brandName').textContent=name.toUpperCase();document.querySelectorAll('.brand-item').forEach(b=>b.classList.remove('active'));el.classList.add('active');}
function newBrand(){const name=prompt('Nome da nova marca:');if(name){document.getElementById('brandName').textContent=name.toUpperCase();}}
