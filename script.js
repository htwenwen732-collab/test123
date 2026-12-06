// 檢查清單資料定義
    const CHECKLIST_DATA = [
      {
        id: 'check-1',
        title: '路邊車格：下車前確認路邊收費牌面為「週一至週六收費（週日免收）」再停放。',
        tag: '路邊車格'
      },
      {
        id: 'check-2',
        title: '校園接送黃線：僅停放信義街側或忠孝路側（避開台中路側），並確認附牌註明「例假日／非上課日開放停車」及允許時段。',
        tag: '校園黃線'
      },
      {
        id: 'check-3',
        title: '安全紅線區：避開紅線、校門口出入口、消防通道及轉角 10 公尺內。',
        tag: '安全合規'
      },
      {
        id: 'check-4',
        title: '抵達時間建議：週日車位較搶手，建議提早 10～15 分鐘抵達找位；若停滿可改停附近合法收費停車場。',
        tag: '準時上課'
      }
    ];

    const STORAGE_KEY = 'taichung_parking_checklist_1129_v2';
    let checkedState = {};

    // 從 localStorage 載入已儲存的勾選狀態
    function loadChecklistState() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          checkedState = JSON.parse(saved);
        }
      } catch (e) {
        console.warn('無法讀取 localStorage:', e);
        checkedState = {};
      }
    }

    // 儲存勾選狀態至 localStorage
    function saveChecklistState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedState));
      } catch (e) {
        console.warn('無法寫入 localStorage:', e);
      }
    }

    // 切換單一檢查項目勾選狀態
    function toggleChecklistItem(id) {
      checkedState[id] = !checkedState[id];
      saveChecklistState();
      renderChecklist();
    }

    // 重置所有勾選項目
    function resetChecklist() {
      checkedState = {};
      saveChecklistState();
      renderChecklist();
      showToast('已重置所有檢查項目');
    }

    // 渲染檢查清單與更新進度條
    function renderChecklist() {
      const container = document.getElementById('checklist-items');
      const progressBadge = document.getElementById('progress-badge');
      const progressBar = document.getElementById('progress-bar');
      const completionBanner = document.getElementById('completion-banner');

      if (!container) return;
      container.innerHTML = '';

      let completedCount = 0;

      CHECKLIST_DATA.forEach((item, index) => {
        const isChecked = Boolean(checkedState[item.id]);
        if (isChecked) completedCount++;

        const row = document.createElement('button');
        row.type = 'button';
        row.onclick = () => toggleChecklistItem(item.id);
        row.className = `w-full text-left p-3.5 rounded-xl border transition-all duration-200 flex items-start gap-3 active:scale-[0.99] ${
          isChecked
            ? 'bg-emerald-50/70 border-emerald-500/60 shadow-xs'
            : 'bg-slate-50 hover:bg-slate-100/80 border-slate-200'
        }`;

        row.innerHTML = `
          <div class="mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
            isChecked
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-white border-2 border-slate-300 text-transparent'
          }">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 mb-1">
              <span class="text-[11px] font-bold px-2 py-0.5 rounded-md ${
                isChecked ? 'bg-emerald-200/70 text-emerald-950' : 'bg-slate-200/80 text-slate-600'
              }">
                0${index + 1} • ${item.tag}
              </span>
            </div>
            <p class="text-sm font-semibold leading-snug transition-all ${
              isChecked ? 'text-slate-500 line-through decoration-emerald-600/70 decoration-2' : 'text-slate-800'
            }">
              ${item.title}
            </p>
          </div>
        `;

        container.appendChild(row);
      });

      const total = CHECKLIST_DATA.length;
      const percentage = total > 0 ? Math.round((completedCount / total) * 100) : 0;

      if (progressBadge) progressBadge.textContent = `${completedCount} / ${total}`;
      if (progressBar) progressBar.style.width = `${percentage}%`;

      if (completionBanner) {
        if (completedCount === total && total > 0) {
          completionBanner.classList.remove('hidden');
        } else {
          completionBanner.classList.add('hidden');
        }
      }
    }

    // 切換 Vibe Coding 教學彩蛋手風琴開合
    function toggleAccordion() {
      const panel = document.getElementById('accordion-panel');
      const trigger = document.getElementById('accordion-trigger');
      const icon = document.getElementById('accordion-icon');

      if (!panel || !trigger) return;
      const isOpen = panel.classList.toggle('open');
      trigger.setAttribute('aria-expanded', String(isOpen));
      if (icon) {
        icon.style.transform = isOpen ? 'rotate(180deg)' : 'rotate(0deg)';
      }
    }

    // 顯示底部 Toast 提示
    let toastTimer = null;
    function showToast(message) {
      const toast = document.getElementById('toast');
      const toastMsg = document.getElementById('toast-message');
      if (!toast || !toastMsg) return;

      toastMsg.textContent = message;
      toast.classList.remove('opacity-0', 'translate-y-3', 'pointer-events-none');
      toast.classList.add('opacity-100', 'translate-y-0');

      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-3', 'pointer-events-none');
        toast.classList.remove('opacity-100', 'translate-y-0');
      }, 2400);
    }

    // 複製文字到剪貼簿（相容 iframe 與行動裝置）
    function copyText(text, successMessage = '已複製到剪貼簿！') {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast(successMessage);
      } catch (err) {
        console.error('複製失敗:', err);
        showToast('複製失敗，請手動選取複製');
      }
    }

    // 複製課堂實戰完整 Prompt 範例
    function copyPromptExample() {
      const promptEl = document.getElementById('sample-prompt-text');
      if (promptEl) {
        copyText(promptEl.textContent.trim(), '已複製完整實戰 Prompt 範例！');
      }
    }

    // 頁面載入完成後初始化
    document.addEventListener('DOMContentLoaded', () => {
      loadChecklistState();
      renderChecklist();
    });
