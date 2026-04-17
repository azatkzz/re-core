# RE-CORE 2036

Интерактивный одностраничный презентационный сайт стратегии трансформации
Атырауского НПЗ в низкоуглеродный хаб 2026 → 2036.

## Стек

- Vite + React 19 + TypeScript
- Tailwind CSS 3
- Chart.js + react-chartjs-2 (доходы, CAPEX, выбросы, денежный поток)
- Без бэкенда — вся финансовая модель считается на клиенте

## Запуск

```bash
npm install
npm run dev        # http://localhost:5173
```

Прод-сборка:

```bash
npm run build
npm run preview
```

## Структура

```
src/
├── App.tsx                  # композиция страницы
├── main.tsx                 # вход React
├── index.css                # Tailwind + дизайн-токены
├── data/model.ts            # финансовая модель + палитра
├── hooks/useReveal.ts       # reveal-on-scroll IntersectionObserver
└── components/
    ├── Nav.tsx              # фикс-шапка
    ├── Hero.tsx             # заглавный экран + KPI
    ├── Marquee.tsx          # бегущая лента фактов
    ├── Problem.tsx          # 01 — три давления
    ├── Strategy.tsx         # 02 — продуктовый микс
    ├── TechPillars.tsx      # 03 — 4 модуля (+ LiveHub)
    ├── LiveHub.tsx          # центр управления с live-сенсорами
    ├── Roadmap.tsx          # 04 — три фазы
    ├── Financial.tsx        # 05 — чувствительность + P&L + графики
    ├── Financing.tsx        # 06 — 5 уровней стека финансирования
    ├── Impact.tsx           # 07 — эко/соц-эффект
    ├── Risks.tsx            # 08 — риски + матрица
    ├── Benchmark.tsx        # 09 — бенчмарк CCS-проектов
    ├── Conclusion.tsx       # финал
    ├── Footer.tsx           # подвал
    └── charts/              # Chart.js обёртки
```

## Интерактив

- **Sensitivity sliders** (Financial.tsx): пересчёт NPV, IRR и окупаемости
  в реальном времени через DCF + Newton-Raphson IRR.
- **Live Hub** (LiveHub.tsx): симулированные показания сенсоров CO₂, SO₂,
  воды и SAF с обновлением каждые 2 секунды.
- **Reveal on scroll**: карточки появляются по мере прокрутки.

## Финансовая модель

Встроена в `src/data/model.ts` — 11-летний горизонт (2026–2036) с TV,
WACC 6.05%. Колонки: CAPEX, EBITDA, FCF, SAF revenue, ETS/CBAM избежание,
OPEX экономия, CO₂ EOR доход, абатмент Mt.
