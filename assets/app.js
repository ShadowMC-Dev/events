const ADMIN_PASS = 'shadowontop123456';

const showLoginBtn = document.getElementById('show-login-btn');
const loginSection = document.getElementById('login-section');
const loginBtn = document.getElementById('login-btn');
const addSection = document.getElementById('add-event');
const eventsContainer = document.getElementById('events-container');

showLoginBtn.onclick = ()=>{loginSection.style.display='block'; showLoginBtn.style.display='none';};

loginBtn.onclick = ()=>{
  const pass = document.getElementById('admin-pass').value;
  if(pass===ADMIN_PASS){loginSection.style.display='none';addSection.style.display='block';loadEvents();}
  else alert('Wrong password!');
};

function loadEvents(){
  const events = JSON.parse(localStorage.getItem('events')||'[]');
  eventsContainer.innerHTML='';
  events.forEach((e,i)=>{
    const div = document.createElement('div');
    div.className='event-card';
    div.innerHTML=`<h3>${e.name}</h3><p><b>Date:</b> ${e.date}</p><p>${e.desc}</p><button onclick="deleteEvent(${i})">Delete</button>`;
    eventsContainer.appendChild(div);
  });
}

function deleteEvent(index){
  const events = JSON.parse(localStorage.getItem('events')||'[]');
  events.splice(index,1);
  localStorage.setItem('events',JSON.stringify(events));
  loadEvents();
}

document.getElementById('add-event-btn').onclick = ()=>{
  const name = document.getElementById('event-name').value;
  const date = document.getElementById('event-date').value;
  const desc = document.getElementById('event-desc').value;
  if(!name||!date||!desc)return alert('Fill all fields');
  const events = JSON.parse(localStorage.getItem('events')||'[]');
  events.unshift({name,date,desc});
  localStorage.setItem('events',JSON.stringify(events));
  document.getElementById('event-name').value='';
  document.getElementById('event-date').value='';
  document.getElementById('event-desc').value='';
  loadEvents();
};

loadEvents();
