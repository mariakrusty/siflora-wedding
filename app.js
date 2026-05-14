/* =============================================================
   SI FLORA — Federal & Anna wedding landing
   Vanilla JS: chip selection, custom amount, payment CTA, toast.
   ============================================================= */

// Вставь сюда ссылку на форму оплаты (CloudPayments, ЮKassa, и т.п.).
// Если пусто — кнопка покажет внутренний toast вместо перехода.
const PAYMENT_URL = "";

(function () {
  const chips = document.querySelectorAll('#chips .chip');
  const customWrap = document.getElementById('customAmount');
  const customInput = document.getElementById('customAmountInput');
  const wishInput = document.getElementById('wishInput');
  const toast = document.getElementById('toast');

  let amount = 3000;
  let customMode = false;
  let toastTimer = null;

  function selectPreset(btn) {
    const value = parseInt(btn.dataset.amount, 10);
    amount = value;
    customMode = false;
    chips.forEach(c => c.classList.toggle('is-active', c === btn));
    customWrap.hidden = true;
  }

  function selectCustom(btn) {
    customMode = true;
    chips.forEach(c => c.classList.toggle('is-active', c === btn));
    customWrap.hidden = false;
    customInput.focus();
    if (!customInput.value) {
      amount = 0;
    }
  }

  chips.forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.hasAttribute('data-custom')) selectCustom(btn);
      else selectPreset(btn);
    });
  });

  customInput.addEventListener('input', e => {
    const digits = e.target.value.replace(/\D/g, '');
    const value = digits ? parseInt(digits, 10) : 0;
    amount = value;
    e.target.value = value ? value.toLocaleString('ru-RU') : '';
  });

  function showToast(html) {
    toast.innerHTML = html;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 4200);
  }

  function handleCta() {
    const finalAmount = amount || 5000;
    const wish = wishInput.value.trim();

    if (PAYMENT_URL) {
      const url = new URL(PAYMENT_URL);
      url.searchParams.set('amount', finalAmount);
      if (wish) url.searchParams.set('wish', wish);
      window.open(url.toString(), '_blank', 'noopener');
      return;
    }

    const wishLine = wish ? `от <em>${escapeHtml(wish)}</em> — ` : '';
    showToast(`Спасибо, ${wishLine}${finalAmount.toLocaleString('ru-RU')} ₽ перешли на цветочный депозит Федора и Анны.`);
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  document.querySelectorAll('[data-cta]').forEach(btn => {
    btn.addEventListener('click', handleCta);
  });
})();
