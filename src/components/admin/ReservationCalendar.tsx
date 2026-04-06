import { useState } from 'react'
import type { ReservationDoc } from '../../services/reservationService'

interface Props {
  reservations: ReservationDoc[]
  selectedDate: string
  onSelectDate: (date: string) => void
}

function pad(n: number) {
  return String(n).padStart(2, '0')
}

export default function ReservationCalendar({ reservations, selectedDate, onSelectDate }: Props) {
  const today = new Date()
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth()) // 0-indexed

  const firstDay = new Date(viewYear, viewMonth, 1).getDay() // 0=Sun
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()

  // Count reservations per date
  const counts: Record<string, number> = {}
  for (const r of reservations) {
    if (r.status !== 'rejected') {
      counts[r.date] = (counts[r.date] ?? 0) + 1
    }
  }

  const monthLabel = new Date(viewYear, viewMonth).toLocaleString('tr-TR', {
    month: 'long',
    year: 'numeric',
  })

  function prevMonth() {
    if (viewMonth === 0) { setViewYear(y => y - 1); setViewMonth(11) }
    else setViewMonth(m => m - 1)
  }
  function nextMonth() {
    if (viewMonth === 11) { setViewYear(y => y + 1); setViewMonth(0) }
    else setViewMonth(m => m + 1)
  }

  const cells: (number | null)[] = []
  // Shift: Mon=0, so convert Sun=0→6
  const startOffset = (firstDay + 6) % 7
  for (let i = 0; i < startOffset; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)

  return (
    <div className="bg-charcoal-800 border border-cream/10 p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={prevMonth} className="text-cream/50 hover:text-cream px-2 py-1 transition-colors">‹</button>
        <span className="text-cream text-sm font-medium capitalize">{monthLabel}</span>
        <button onClick={nextMonth} className="text-cream/50 hover:text-cream px-2 py-1 transition-colors">›</button>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 mb-2">
        {['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'].map(d => (
          <div key={d} className="text-center text-[10px] text-cream/30 tracking-widest uppercase py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Days */}
      <div className="grid grid-cols-7 gap-0.5">
        {cells.map((day, idx) => {
          if (!day) return <div key={`e-${idx}`} />
          const dateStr = `${viewYear}-${pad(viewMonth + 1)}-${pad(day)}`
          const count = counts[dateStr] ?? 0
          const isSelected = dateStr === selectedDate
          const isToday = dateStr === `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`

          return (
            <button
              key={dateStr}
              onClick={() => onSelectDate(isSelected ? '' : dateStr)}
              className={`relative flex flex-col items-center justify-center h-10 text-xs transition-colors ${
                isSelected
                  ? 'bg-terracotta text-cream'
                  : isToday
                  ? 'bg-cream/10 text-cream'
                  : 'text-cream/60 hover:bg-cream/8'
              }`}
            >
              <span>{day}</span>
              {count > 0 && (
                <span className={`text-[9px] font-bold ${isSelected ? 'text-cream/80' : 'text-terracotta'}`}>
                  {count}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {selectedDate && (
        <button
          onClick={() => onSelectDate('')}
          className="mt-3 w-full text-[11px] text-cream/40 hover:text-cream/70 transition-colors"
        >
          Filtreyi Temizle
        </button>
      )}
    </div>
  )
}
