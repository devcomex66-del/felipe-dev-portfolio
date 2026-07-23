const starterTasks = [
  {id: crypto.randomUUID(), title:'Finalizar o README do projeto', category:'Trabalho', date: todayISO(), important:true, completed:false},
  {id: crypto.randomUUID(), title:'Estudar JavaScript por 45 minutos', category:'Estudos', date: todayISO(), important:false, completed:false},
  {id: crypto.randomUUID(), title:'Atualizar perfil do GitHub', category:'Pessoal', date:'', important:false, completed:true}
];
let tasks = JSON.parse(localStorage.getItem('taskflow.tasks')) || starterTasks;
let activeFilter = 'all';
const $ = selector => document.querySelector(selector);
const listTitles = {all:'Todas as tarefas',today:'Tarefas de hoje',important:'Tarefas importantes',completed:'Tarefas concluídas'};

function todayISO(){ return new Date().toISOString().slice(0,10); }
function save(){ localStorage.setItem('taskflow.tasks', JSON.stringify(tasks)); }
function escapeHTML(value){ const el=document.createElement('div'); el.textContent=value; return el.innerHTML; }
function formatDate(date){ if(!date) return 'Sem prazo'; return new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'short'}).format(new Date(date+'T12:00:00')); }
function filteredTasks(){
  const query=$('#searchInput').value.toLowerCase(); const category=$('#categoryFilter').value;
  return tasks.filter(t => (activeFilter==='all'||(activeFilter==='today'&&t.date===todayISO())||(activeFilter==='important'&&t.important)||(activeFilter==='completed'&&t.completed)) && (category==='all'||t.category===category) && t.title.toLowerCase().includes(query));
}
function render(){
  const visible=filteredTasks(); const done=tasks.filter(t=>t.completed).length; const pending=tasks.length-done; const percent=tasks.length?Math.round(done/tasks.length*100):0;
  $('#taskList').innerHTML=visible.map(t=>`<article class="task ${t.completed?'completed':''}"><input class="task-check" type="checkbox" ${t.completed?'checked':''} aria-label="Concluir ${escapeHTML(t.title)}" data-action="toggle" data-id="${t.id}"><div class="task-main"><strong>${escapeHTML(t.title)}</strong><small><span class="tag">${t.category}</span><span>${formatDate(t.date)}</span></small></div><div class="task-actions"><button class="icon-btn ${t.important?'important':''}" data-action="important" data-id="${t.id}" aria-label="Marcar como importante">◇</button><button class="icon-btn" data-action="delete" data-id="${t.id}" aria-label="Excluir tarefa">×</button></div></article>`).join('');
  $('#emptyState').hidden=visible.length>0; $('#pendingStat').textContent=pending; $('#doneStat').textContent=done; $('#productivityStat').textContent=percent+'%'; $('#progressText').textContent=percent+'% concluído'; $('#progressBar').style.width=percent+'%';
  $('#allCount').textContent=tasks.length; $('#todayCount').textContent=tasks.filter(t=>t.date===todayISO()).length; $('#importantCount').textContent=tasks.filter(t=>t.important).length; $('#completedCount').textContent=done;
  $('#taskSummary').textContent=`${visible.length} ${visible.length===1?'tarefa':'tarefas'} nesta lista`;
}
$('#taskList').addEventListener('click',e=>{ const action=e.target.dataset.action,id=e.target.dataset.id;if(!action)return;if(action==='delete')tasks=tasks.filter(t=>t.id!==id);else{const task=tasks.find(t=>t.id===id);if(action==='toggle')task.completed=!task.completed;if(action==='important')task.important=!task.important;}save();render();});
document.querySelectorAll('.nav-item').forEach(btn=>btn.addEventListener('click',()=>{document.querySelector('.nav-item.active').classList.remove('active');btn.classList.add('active');activeFilter=btn.dataset.filter;$('#listTitle').textContent=listTitles[activeFilter];render();}));
$('#searchInput').addEventListener('input',render); $('#categoryFilter').addEventListener('change',render);
$('#openModal').addEventListener('click',()=>{$('#taskDate').value=todayISO();$('#taskModal').showModal();$('#taskTitle').focus();});
$('#closeModal').addEventListener('click',()=>$('#taskModal').close());
$('#taskForm').addEventListener('submit',e=>{e.preventDefault();tasks.unshift({id:crypto.randomUUID(),title:$('#taskTitle').value.trim(),category:$('#taskCategory').value,date:$('#taskDate').value,important:$('#taskImportant').checked,completed:false});save();e.target.reset();$('#taskModal').close();render();});
$('#themeToggle').addEventListener('click',()=>{document.body.classList.toggle('dark');const dark=document.body.classList.contains('dark');$('#themeToggle').textContent=dark?'☀':'☾';localStorage.setItem('taskflow.theme',dark?'dark':'light');});
if(localStorage.getItem('taskflow.theme')==='dark'){$('body').classList.add('dark');$('#themeToggle').textContent='☀';}
const hour=new Date().getHours();$('#greeting').textContent=hour<12?'BOM DIA':hour<18?'BOA TARDE':'BOA NOITE';render();
