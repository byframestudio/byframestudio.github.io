// Вставьте номер своего счётчика после его регистрации.
const counterId = 0;
function goal(name) { if(counterId && typeof ym === 'function') ym(counterId, 'reachGoal', name); console.log('Учебное событие:', name); }
document.getElementById('portfolio_view')?.addEventListener('click', e => {goal('portfolio_view'); e.target.textContent='Работа просмотрена';});
document.getElementById('brief_open')?.addEventListener('click', e => {document.getElementById('brief').hidden=false; e.target.setAttribute('aria-expanded','true'); goal('brief_open');});
document.getElementById('request')?.addEventListener('submit', e => {e.preventDefault(); goal('request_submit'); document.getElementById('status').textContent='Учебная заявка подтверждена.';});
