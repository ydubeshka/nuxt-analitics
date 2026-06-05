export default defineAppConfig({
  ui: {
    primary: 'emerald', // Главный бренд-цвет (кнопки, активные табы, фокусы)
    gray: 'zinc', // Базовые оттенки для фонов, карточек, границ и текста

    // 📦 ГЛОБАЛЬНЫЕ НАСТРОЙКИ КОМПОНЕНТОВ (Финтех-стандарт)

    // Карточки (Баланс, Графики, Информеры)
    card: {
      background: 'bg-panel-card backdrop-blur-md',
      divide: 'divide-y divide-panel-border',
      ring: 'ring-1 ring-panel-border',
      rounded: 'rounded-xl',
      header: {
        base: 'border-b border-panel-border',
        padding: 'px-4 py-4 sm:px-6'
      },
      body: {
        padding: 'px-4 py-5 sm:p-6'
      },
      footer: {
        base: 'border-t border-panel-border',
        padding: 'px-4 py-4 sm:px-6'
      }
    },

    // Кнопки
    button: {
      rounded: 'rounded-lg',
      font: 'font-medium tracking-wide',
      default: {
        size: 'md',
        loadingIcon: 'i-heroicons-arrow-path'
      }
    },

    // Поля ввода (Email, Поиск монет, Ценовые триггеры)
    input: {
      rounded: 'rounded-lg',
      default: {
        size: 'md'
      },
      color: {
        white: {
          outline:
            'shadow-sm bg-panel-bg text-gray-100 ring-1 ring-inset ring-panel-border focus:ring-2 focus:ring-primary-500 transition-all duration-200'
        }
      }
    },

    // Выпадающие списки (Выбор монет в алерте)
    select: {
      rounded: 'rounded-lg',
      default: {
        size: 'md'
      },
      color: {
        white: {
          outline:
            'shadow-sm bg-panel-bg text-gray-100 ring-1 ring-inset ring-panel-border focus:ring-2 focus:ring-primary-500'
        }
      }
    },

    // Таблицы (Watchlist, Курсы криптовалют, История транзакций)
    table: {
      wrapper:
        'relative overflow-x-auto border border-panel-border rounded-xl bg-panel-card backdrop-blur-md',
      thead:
        'bg-panel-bg text-gray-400 font-medium text-xs uppercase tracking-wider border-b border-panel-border',
      tbody: 'divide-y divide-panel-border/50 text-gray-300 font-mono', // Шрифты моно для красивых цифр в ценах
      tr: {
        base: 'hover:bg-panel-card/40 transition-colors duration-150'
      },
      th: {
        padding: 'px-4 py-3.5'
      },
      td: {
        padding: 'px-4 py-3.5'
      }
    },

    // Модальные окна (Подключение MetaMask, Создание триггеров)
    modal: {
      wrapper: 'relative z-50',
      inner: 'fixed inset-0 overflow-y-auto p-4 sm:p-6 flex items-center justify-center',
      overlay: {
        background: 'bg-panel-bg/85 backdrop-blur-sm' // Красивый эффект размытия заднего плана
      },
      background: 'bg-panel-card',
      ring: 'ring-1 ring-panel-border',
      rounded: 'rounded-xl',
      shadow: 'shadow-2xl shadow-gray-950/50'
    },

    // Уведомления и Тосты (Срабатывание алертов, ошибки Web3)
    notification: {
      background: 'bg-panel-card backdrop-blur-md',
      ring: 'ring-1 ring-panel-border',
      rounded: 'rounded-xl',
      shadow: 'shadow-xl',
      title: 'text-sm font-semibold text-gray-100',
      description: 'text-xs text-gray-400 mt-1'
    }
  }
})
