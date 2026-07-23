const $ = selector => document.querySelector(selector);
const money = new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
const dateFormat = new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'short',year:'numeric'});
let transactions = [];

async function request(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Não foi possível completar a operação.');
  }
  return response.status === 204 ? null : response.json();
}

async function loadData() {
  try {
    const [loadedTransactions, summary] = await Promise.all([
      request('/api/transactions'),
      request('/api/transactions/summary')
    ]);
    transactions = loadedTransactions;
    $('#balance').textContent = money.format(summary.balance);
    $('#income').textContent = money.format(summary.income);
    $('#expenses').textContent = money.format(summary.expenses);
    render();
  } catch (error) {
    showToast(error.message);
  }
}

function render() {
  const query = $('#search').value.toLowerCase();
  const type = $('#typeFilter').value;
  const visible = transactions
    .filter(item => type === 'ALL' || item.type === type)
    .filter(item => `${item.description} ${item.category}`.toLowerCase().includes(query))
    .sort((a,b) => b.date.localeCompare(a.date));
  $('#transactionCount').textContent = `${visible.length} ${visible.length === 1 ? 'movimentação' : 'movimentações'}`;
  $('#transactionList').innerHTML = visible.map(item => `
    <tr>
      <td><strong>${escapeHtml(item.description)}</strong></td>
      <td><span class="category">${escapeHtml(item.category)}</span></td>
      <td>${dateFormat.format(new Date(item.date + 'T12:00:00'))}</td>
      <td class="value ${item.type === 'INCOME' ? 'in' : 'out'}">${item.type === 'INCOME' ? '+' : '-'} ${money.format(item.amount)}</td>
      <td><button class="delete" data-id="${item.id}" aria-label="Excluir ${escapeHtml(item.description)}">×</button></td>
    </tr>`).join('');
  $('#emptyState').hidden = visible.length > 0;
}

function escapeHtml(text) {
  const element = document.createElement('div');
  element.textContent = text;
  return element.innerHTML;
}

function showToast(message) {
  $('#toast').textContent = message;
  $('#toast').classList.add('show');
  setTimeout(() => $('#toast').classList.remove('show'), 2800);
}

$('#openForm').addEventListener('click', () => {
  $('#date').value = new Date().toISOString().slice(0,10);
  $('#transactionDialog').showModal();
  $('#description').focus();
});
$('#closeForm').addEventListener('click', () => $('#transactionDialog').close());
$('#search').addEventListener('input', render);
$('#typeFilter').addEventListener('change', render);

$('#transactionForm').addEventListener('submit', async event => {
  event.preventDefault();
  $('#formError').textContent = '';
  const payload = {
    description: $('#description').value.trim(),
    amount: Number($('#amount').value),
    type: $('#type').value,
    category: $('#category').value.trim(),
    date: $('#date').value
  };
  try {
    await request('/api/transactions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
    event.target.reset();
    $('#transactionDialog').close();
    showToast('Transação adicionada com sucesso.');
    await loadData();
  } catch (error) {
    $('#formError').textContent = error.message;
  }
});

$('#transactionList').addEventListener('click', async event => {
  const id = event.target.dataset.id;
  if (!id || !confirm('Deseja excluir esta transação?')) return;
  try {
    await request(`/api/transactions/${id}`,{method:'DELETE'});
    showToast('Transação excluída.');
    await loadData();
  } catch (error) {
    showToast(error.message);
  }
});

$('#themeButton').addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const dark = document.body.classList.contains('dark');
  $('#themeButton').textContent = dark ? '☀' : '☾';
  localStorage.setItem('finansee.theme', dark ? 'dark' : 'light');
});
if (localStorage.getItem('finansee.theme') === 'dark') {
  document.body.classList.add('dark');
  $('#themeButton').textContent = '☀';
}
loadData();
