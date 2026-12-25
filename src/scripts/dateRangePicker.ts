// Reusable MakeMyTrip-style dual-month Date Range Picker
// - Prevents selecting past dates
// - Auto-transitions from Check-In -> Check-Out in the same open calendar
// - Disables all dates <= Check-In while picking Check-Out (enforces >= 1 night)
// - Live range highlight across months on hover and selection
// - Portal-mounted on document.body so parent overflow-hidden never clips it

export interface DateRangePickerOptions {
  checkinTrigger: HTMLElement;
  checkoutTrigger: HTMLElement;
  checkinDisplay: HTMLElement;
  checkoutDisplay: HTMLElement;
  checkinInput: HTMLInputElement;
  checkoutInput: HTMLInputElement;
  initialCheckin: string;
  initialCheckout: string;
  onChange?: (checkin: string, checkout: string, nights: number) => void;
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export function formatIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function parseIsoDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function formatDisplayDate(iso: string): string {
  if (!iso) return 'Select Date';
  const d = parseIsoDate(iso);
  if (isNaN(d.getTime())) return 'Select Date';
  const day = d.getDate();
  const mon = SHORT_MONTHS[d.getMonth()];
  const yr = String(d.getFullYear()).slice(-2);
  return `${day} ${mon} ${yr}`;
}

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function diffNights(inIso: string, outIso: string): number {
  const a = parseIsoDate(inIso).getTime();
  const b = parseIsoDate(outIso).getTime();
  return Math.max(1, Math.round((b - a) / (1000 * 60 * 60 * 24)));
}

function ensureStyles() {
  if (document.getElementById('sh-drp-styles')) return;
  const style = document.createElement('style');
  style.id = 'sh-drp-styles';
  style.textContent = `
    .sh-drp-backdrop {
      position: fixed;
      inset: 0;
      z-index: 9998;
      background: rgba(20, 26, 20, 0.42);
      backdrop-filter: blur(2px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      animation: shDrpFade 0.16s ease-out;
    }
    @keyframes shDrpFade {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    .sh-drp-card {
      width: 100%;
      max-width: 680px;
      max-height: 92vh;
      overflow-y: auto;
      background: #FFFFFF;
      border: 1px solid #C4BAA8;
      border-radius: 24px;
      box-shadow: 0 28px 70px -16px rgba(20, 26, 20, 0.38);
      color: #1E261E;
      font-family: inherit;
    }
    .sh-drp-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 14px 16px;
      background: #F6F3EC;
      border-bottom: 1px solid #E2DACB;
      border-radius: 24px 24px 0 0;
    }
    @media (min-width: 640px) {
      .sh-drp-header {
        padding: 16px 20px;
        gap: 12px;
      }
    }
    .sh-drp-tabs {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: 1;
      min-width: 240px;
    }
    .sh-drp-tab {
      flex: 1;
      text-align: left;
      padding: 8px 12px;
      border-radius: 14px;
      border: 1.5px solid transparent;
      background: #FFFFFF;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .sh-drp-tab[data-active="true"] {
      border-color: #1E261E;
      box-shadow: 0 4px 12px -4px rgba(30, 38, 30, 0.18);
    }
    .sh-drp-tab-label {
      display: block;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #4D554B;
    }
    .sh-drp-tab-val {
      display: block;
      font-size: 14px;
      font-weight: 700;
      color: #1E261E;
      margin-top: 2px;
    }
    .sh-drp-tab-val.is-prompt {
      color: #354839;
    }
    .sh-drp-nights {
      font-size: 11px;
      font-weight: 700;
      color: #1E261E;
      background: #E7E1D6;
      border: 1px solid #C4BAA8;
      border-radius: 9999px;
      padding: 5px 12px;
      white-space: nowrap;
    }
    .sh-drp-close {
      width: 34px;
      height: 34px;
      border-radius: 9999px;
      border: 1px solid #C4BAA8;
      background: #FFFFFF;
      color: #1E261E;
      font-size: 18px;
      line-height: 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .sh-drp-close:hover {
      background: #1E261E;
      color: #FFFFFF;
    }
    .sh-drp-nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 14px 20px 6px;
    }
    .sh-drp-nav-btn {
      width: 34px;
      height: 34px;
      border-radius: 9999px;
      border: 1px solid #C4BAA8;
      background: #FFFFFF;
      color: #1E261E;
      font-size: 16px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .sh-drp-nav-btn:hover:not(:disabled) {
      background: #1E261E;
      color: #FFFFFF;
      border-color: #1E261E;
    }
    .sh-drp-nav-btn:disabled {
      opacity: 0.3;
      cursor: not-allowed;
    }
    .sh-drp-hint {
      font-size: 12px;
      font-weight: 600;
      color: #354839;
      text-align: center;
    }
    .sh-drp-months {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
      padding: 10px 20px 20px;
    }
    @media (min-width: 640px) {
      .sh-drp-months {
        grid-template-columns: 1fr 1fr;
        gap: 24px;
      }
    }
    .sh-drp-month-title {
      text-align: center;
      font-size: 15px;
      font-weight: 700;
      color: #1E261E;
      margin-bottom: 10px;
    }
    .sh-drp-weekdays {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      margin-bottom: 6px;
    }
    .sh-drp-weekday {
      text-align: center;
      font-size: 10.5px;
      font-weight: 700;
      text-transform: uppercase;
      color: #6B7268;
      padding: 4px 0;
    }
    .sh-drp-grid {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      row-gap: 4px;
    }
    .sh-drp-day {
      position: relative;
      height: 38px;
      border: none;
      background: transparent;
      color: #1E261E;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      border-radius: 10px;
      transition: background 0.12s ease, color 0.12s ease;
    }
    .sh-drp-day:hover:not(:disabled) {
      background: #E7E1D6;
    }
    .sh-drp-day:disabled {
      color: #C2BCB0;
      cursor: not-allowed;
      text-decoration: line-through;
      text-decoration-color: rgba(194, 188, 176, 0.55);
    }
    .sh-drp-day.is-in-range {
      background: #E7E1D6;
      color: #1E261E;
      border-radius: 0;
    }
    .sh-drp-day.is-start {
      background: #1E261E !important;
      color: #FFFFFF !important;
      border-radius: 10px 0 0 10px;
    }
    .sh-drp-day.is-end {
      background: #1E261E !important;
      color: #FFFFFF !important;
      border-radius: 0 10px 10px 0;
    }
    .sh-drp-day.is-start.is-single {
      border-radius: 10px;
    }
    .sh-drp-day.is-today:not(.is-start):not(.is-end) {
      box-shadow: inset 0 0 0 1.5px #354839;
    }
  `;
  document.head.appendChild(style);
}

export function attachDateRangePicker(opts: DateRangePickerOptions) {
  ensureStyles();

  const today = startOfDay(new Date());
  let checkin = opts.initialCheckin;
  let checkout = opts.initialCheckout;
  let mode: 'checkin' | 'checkout' = 'checkin';
  let hoverIso: string | null = null;
  let viewYear = parseIsoDate(checkin).getFullYear();
  let viewMonth = parseIsoDate(checkin).getMonth();
  let backdropEl: HTMLDivElement | null = null;

  const syncFields = () => {
    opts.checkinInput.value = checkin;
    opts.checkoutInput.value = checkout;
    opts.checkinDisplay.textContent = formatDisplayDate(checkin);
    opts.checkoutDisplay.textContent = formatDisplayDate(checkout);
    opts.onChange?.(checkin, checkout, diffNights(checkin, checkout));
  };

  const close = () => {
    if (backdropEl) {
      backdropEl.remove();
      backdropEl = null;
    }
    hoverIso = null;
    document.removeEventListener('keydown', onKeyDown);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') close();
  };

  const renderMonth = (year: number, month: number): HTMLElement => {
    const wrap = document.createElement('div');
    const title = document.createElement('div');
    title.className = 'sh-drp-month-title';
    title.textContent = `${MONTHS[month]} ${year}`;
    wrap.appendChild(title);

    const wkRow = document.createElement('div');
    wkRow.className = 'sh-drp-weekdays';
    DAYS.forEach((d) => {
      const el = document.createElement('div');
      el.className = 'sh-drp-weekday';
      el.textContent = d;
      wkRow.appendChild(el);
    });
    wrap.appendChild(wkRow);

    const grid = document.createElement('div');
    grid.className = 'sh-drp-grid';

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
      const blank = document.createElement('div');
      grid.appendChild(blank);
    }

    const todayIso = formatIsoDate(today);
    const activeEnd = mode === 'checkout' ? (hoverIso && hoverIso > checkin ? hoverIso : '') : checkout;

    for (let day = 1; day <= daysInMonth; day++) {
      const d = new Date(year, month, day);
      const iso = formatIsoDate(d);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sh-drp-day';
      btn.textContent = String(day);
      btn.dataset.iso = iso;

      const isPast = d < today;
      const isBeforeOrSameCheckin = mode === 'checkout' && iso <= checkin;
      if (isPast || isBeforeOrSameCheckin) {
        btn.disabled = true;
      }

      if (iso === todayIso) btn.classList.add('is-today');

      if (iso === checkin) {
        btn.classList.add('is-start');
        if (!activeEnd || activeEnd <= checkin) btn.classList.add('is-single');
      } else if (activeEnd && iso === activeEnd) {
        btn.classList.add('is-end');
      } else if (activeEnd && iso > checkin && iso < activeEnd) {
        btn.classList.add('is-in-range');
      }

      btn.addEventListener('mouseenter', () => {
        if (mode === 'checkout' && !btn.disabled && hoverIso !== iso) {
          hoverIso = iso;
          renderCalendarBody();
        }
      });

      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        if (mode === 'checkin') {
          checkin = iso;
          // Auto-advance to Check-Out selection inside the same open calendar
          mode = 'checkout';
          hoverIso = null;
          // Ensure checkout is at least next day if user closes early
          if (checkout <= checkin) {
            const next = parseIsoDate(checkin);
            next.setDate(next.getDate() + 1);
            checkout = formatIsoDate(next);
          }
          syncFields();
          renderCalendarBody();
        } else {
          // mode === 'checkout' (all dates <= checkin are disabled)
          checkout = iso;
          syncFields();
          close();
        }
      });

      grid.appendChild(btn);
    }

    wrap.appendChild(grid);
    return wrap;
  };

  const renderCalendarBody = () => {
    if (!backdropEl) return;
    const card = backdropEl.querySelector('.sh-drp-card') as HTMLElement | null;
    if (!card) return;

    const inTab = card.querySelector('[data-drp-tab="checkin"]') as HTMLButtonElement | null;
    const outTab = card.querySelector('[data-drp-tab="checkout"]') as HTMLButtonElement | null;
    const inVal = card.querySelector('[data-drp-val="checkin"]') as HTMLElement | null;
    const outVal = card.querySelector('[data-drp-val="checkout"]') as HTMLElement | null;
    const nightsEl = card.querySelector('[data-drp-nights]') as HTMLElement | null;
    const hintEl = card.querySelector('[data-drp-hint]') as HTMLElement | null;
    const prevBtn = card.querySelector('[data-drp-prev]') as HTMLButtonElement | null;
    const monthsWrap = card.querySelector('[data-drp-months]') as HTMLElement | null;

    if (inTab) inTab.dataset.active = String(mode === 'checkin');
    if (outTab) outTab.dataset.active = String(mode === 'checkout');

    if (inVal) inVal.textContent = formatDisplayDate(checkin);
    if (outVal) {
      if (mode === 'checkout') {
        outVal.textContent = hoverIso && hoverIso > checkin ? formatDisplayDate(hoverIso) : 'Select Check-Out';
        outVal.classList.toggle('is-prompt', !(hoverIso && hoverIso > checkin));
      } else {
        outVal.textContent = formatDisplayDate(checkout);
        outVal.classList.remove('is-prompt');
      }
    }

    if (nightsEl) {
      const targetOut = mode === 'checkout' && hoverIso && hoverIso > checkin ? hoverIso : checkout;
      const n = diffNights(checkin, targetOut);
      nightsEl.textContent = `${n} ${n === 1 ? 'Night' : 'Nights'}`;
    }

    if (hintEl) {
      hintEl.textContent =
        mode === 'checkin'
          ? 'Step 1 of 2: Select your Check-In date'
          : 'Step 2 of 2: Select your Check-Out date';
    }

    if (prevBtn) {
      const isCurrentMonth = viewYear === today.getFullYear() && viewMonth === today.getMonth();
      prevBtn.disabled = isCurrentMonth;
    }

    if (monthsWrap) {
      monthsWrap.innerHTML = '';
      monthsWrap.appendChild(renderMonth(viewYear, viewMonth));
      if (window.innerWidth >= 640) {
        const nextMonthDate = new Date(viewYear, viewMonth + 1, 1);
        monthsWrap.appendChild(renderMonth(nextMonthDate.getFullYear(), nextMonthDate.getMonth()));
      }
    }
  };

  const open = (initialMode: 'checkin' | 'checkout') => {
    close();
    mode = initialMode;
    hoverIso = null;
    const anchor = parseIsoDate(checkin);
    viewYear = anchor.getFullYear();
    viewMonth = anchor.getMonth();
    // Never start before current month
    if (viewYear < today.getFullYear() || (viewYear === today.getFullYear() && viewMonth < today.getMonth())) {
      viewYear = today.getFullYear();
      viewMonth = today.getMonth();
    }

    backdropEl = document.createElement('div');
    backdropEl.className = 'sh-drp-backdrop';
    backdropEl.setAttribute('role', 'dialog');
    backdropEl.setAttribute('aria-modal', 'true');
    backdropEl.setAttribute('aria-label', 'Select Check-In and Check-Out dates');

    backdropEl.innerHTML = `
      <div class="sh-drp-card">
        <div class="sh-drp-header">
          <div class="sh-drp-tabs">
            <button type="button" class="sh-drp-tab" data-drp-tab="checkin" data-active="true">
              <span class="sh-drp-tab-label">Check-In</span>
              <span class="sh-drp-tab-val" data-drp-val="checkin"></span>
            </button>
            <button type="button" class="sh-drp-tab" data-drp-tab="checkout" data-active="false">
              <span class="sh-drp-tab-label">Check-Out</span>
              <span class="sh-drp-tab-val" data-drp-val="checkout"></span>
            </button>
          </div>
          <span class="sh-drp-nights" data-drp-nights>1 Night</span>
          <button type="button" class="sh-drp-close" data-drp-close aria-label="Close calendar">&times;</button>
        </div>
        <div class="sh-drp-nav">
          <button type="button" class="sh-drp-nav-btn" data-drp-prev aria-label="Previous month">&lsaquo;</button>
          <span class="sh-drp-hint" data-drp-hint></span>
          <button type="button" class="sh-drp-nav-btn" data-drp-next aria-label="Next month">&rsaquo;</button>
        </div>
        <div class="sh-drp-months" data-drp-months></div>
      </div>
    `;

    backdropEl.addEventListener('click', (e) => {
      if (e.target === backdropEl) close();
    });

    backdropEl.querySelector('[data-drp-close]')?.addEventListener('click', close);
    backdropEl.querySelector('[data-drp-tab="checkin"]')?.addEventListener('click', () => {
      mode = 'checkin';
      hoverIso = null;
      renderCalendarBody();
    });
    backdropEl.querySelector('[data-drp-tab="checkout"]')?.addEventListener('click', () => {
      mode = 'checkout';
      hoverIso = null;
      renderCalendarBody();
    });
    backdropEl.querySelector('[data-drp-prev]')?.addEventListener('click', () => {
      const d = new Date(viewYear, viewMonth - 1, 1);
      if (d.getFullYear() < today.getFullYear() || (d.getFullYear() === today.getFullYear() && d.getMonth() < today.getMonth())) {
        return;
      }
      viewYear = d.getFullYear();
      viewMonth = d.getMonth();
      renderCalendarBody();
    });
    backdropEl.querySelector('[data-drp-next]')?.addEventListener('click', () => {
      const d = new Date(viewYear, viewMonth + 1, 1);
      viewYear = d.getFullYear();
      viewMonth = d.getMonth();
      renderCalendarBody();
    });

    document.body.appendChild(backdropEl);
    document.addEventListener('keydown', onKeyDown);
    renderCalendarBody();
  };

  opts.checkinTrigger.addEventListener('click', () => open('checkin'));
  opts.checkoutTrigger.addEventListener('click', () => open('checkout'));

  syncFields();

  return {
    open,
    close,
    getDates: () => ({ checkin, checkout, nights: diffNights(checkin, checkout) }),
  };
}
