// Simple client-side navigation and demo logic
document.addEventListener('DOMContentLoaded', () => {
  const pages = document.querySelectorAll('.page');
  const navBtns = document.querySelectorAll('.nav-btn');
  const qBtns = document.querySelectorAll('.qbtn');

  function showPage(id){
    pages.forEach(p => p.classList.toggle('active', p.id === id));
    navBtns.forEach(b => b.classList.toggle('active', b.dataset.page === id));
  }

  // bottom nav
  navBtns.forEach(b => {
    b.addEventListener('click', () => {
      showPage(b.dataset.page);
    });
  });

  // quick menu buttons
  qBtns.forEach(b => {
    b.addEventListener('click', () => {
      const t = b.dataset.target;
      if(t === 'teams') alert('صفحة الفرق غير متوفرة في النموذج — يمكنك إضافتها.');
      else if(t === 'record') showPage('page-records');
      else if(t === 'wallet') showPage('page-wallet');
      else if(t === 'invite') alert('انسخ كود الدعوة: 115749');
    });
  });

  // open menu items
  document.querySelectorAll('[data-open]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const target = el.dataset.open;
      showPage('page-' + target.replace(/\s/g,'-'));
      // map names
      if(target === 'profile') showPage('page-profile');
      if(target === 'deposit-records') showPage('page-deposit-records');
      if(target === 'withdraw-records') showPage('page-withdraw-records');
      if(target === 'settings') showPage('page-settings');
    });
  });

  // Modals
  const modalDeposit = document.getElementById('modal-deposit');
  const modalWithdraw = document.getElementById('modal-withdraw');
  function openModal(m){ m.setAttribute('aria-hidden','false'); }
  function closeModal(m){ m.setAttribute('aria-hidden','true'); }

  document.getElementById('depositBtn').addEventListener('click', () => openModal(modalDeposit));
  document.getElementById('withdrawBtn').addEventListener('click', () => openModal(modalWithdraw));

  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      closeModal(modalDeposit); closeModal(modalWithdraw);
    });
  });

  // Confirm deposit
  const balanceEl = document.getElementById('balance');
  let balance = parseFloat(balanceEl.textContent.replace(/,/g,'')) || 0;
  document.getElementById('confirmDeposit').addEventListener('click', () => {
    const amt = parseFloat(document.getElementById('depositAmount').value) || 0;
    const note = document.getElementById('depositNote').value || '';
    if(amt <= 0){ alert('أدخل مبلغ صالح للإيداع'); return; }
    balance += amt;
    balanceEl.textContent = balance.toFixed(4);
    addRecord('إيداع','+'+amt.toFixed(4), note);
    closeModal(modalDeposit);
    alert('تم إضافة الإيداع بنجاح (نموذج)');
  });

  // Confirm withdraw
  document.getElementById('confirmWithdraw').addEventListener('click', () => {
    const amt = parseFloat(document.getElementById('withdrawAmount').value) || 0;
    const addr = document.getElementById('withdrawAddress').value || '';
    if(amt <= 0){ alert('أدخل مبلغ سحب صالح'); return; }
    if(amt > balance){ alert('الرصيد غير كافٍ'); return; }
    balance -= amt;
    balanceEl.textContent = balance.toFixed(4);
    addRecord('سحب','-'+amt.toFixed(4), addr);
    closeModal(modalWithdraw);
    alert('تم طلب السحب (نموذج)');
  });

  // Records storage (in-memory)
  const records = [];
  function addRecord(type, amount, note){
    const r = {id:Date.now(), type, amount, note, date:new Date().toLocaleString()};
    records.unshift(r);
    renderRecords();
    renderDepositWithdraw();
  }

  function renderRecords(){
    const list = document.getElementById('recordsList');
    list.innerHTML = '';
    if(records.length===0){ list.innerHTML = '<li>لا توجد سجلات بعد</li>'; return; }
    records.forEach(r => {
      const li = document.createElement('li');
      li.textContent = `${r.date} — ${r.type} — ${r.amount} ${r.note? ' — '+r.note:''}`;
      list.appendChild(li);
    });
  }

  function renderDepositWithdraw(){
    const dep = document.getElementById('depositList');
    const wit = document.getElementById('withdrawList');
    dep.innerHTML = ''; wit.innerHTML = '';
    const deposits = records.filter(r => r.type==='إيداع');
    const withdraws = records.filter(r => r.type==='سحب');
    if(deposits.length===0) dep.innerHTML = '<li>لا توجد إيداعات</li>';
    else deposits.forEach(r => {
      const li = document.createElement('li');
      li.textContent = `${r.date} — ${r.amount} — ${r.note||''}`;
      dep.appendChild(li);
    });
    if(withdraws.length===0) wit.innerHTML = '<li>لا توجد سحوبات</li>';
    else withdraws.forEach(r => {
      const li = document.createElement('li');
      li.textContent = `${r.date} — ${r.amount} — ${r.note||''}`;
      wit.appendChild(li);
    });
  }

  // Seed sample records
  addRecord('إيداع','+200.0000','تحويل بنكي');
  addRecord('سحب','-50.0000','محفظة TRC20');

  // close modal on background click
  document.querySelectorAll('.modal').forEach(m => {
    m.addEventListener('click', (e) => {
      if(e.target === m) closeModal(m);
    });
  });

  // language selector (demo)
  document.getElementById('langSelect').addEventListener('change', (e) => {
    if(e.target.value === 'en') alert('Switch to English (demo) — تحتاج لتغيير النصوص يدوياً.');
  });

});
