import { useState, useRef, useEffect } from 'react'

interface Props {
  value: string
  onChange: (date: string) => void
  placeholder?: string
  className?: string
}

function pad(n: number) {
  return String(n).padStart(2, '0')
}

function toDateStr(y: number, m: number, d: number) {
  return `${y}-${pad(m + 1)}-${pad(d)}`
}

export default function DatePicker({ value, onChange, placeholder = 'Tarih seçin', className = '' }: Props) {
  const today = new Date()
  const todayStr = toDateStr(today.getFullYear(), today.getMonth(), today.getDate())

  const [open, setOpen] = useState(false)
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const firstDay = new Date(viewYear, viewMonth, 1).getDay()
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()
  const startOffset = (firstDay + 6) % 7 // Mon=0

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

  function selectDay(day: number) {
    const dateStr = toDateStr(viewYear, viewMonth, day)
    if (dateStr < todayStr) return
    onChange(dateStr)
    setOpen(false)
  }

  const displayValue = value
    ? new Date(value + 'T00:00:00').toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : ''

  const cells: (number | null)[] = []
  for (let i = 0; i < startOffset; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="w-full bg-charcoal border border-cream/15 text-left text-sm px-4 py-3 focus:outline-none focus:border-terracotta transition-colors duration-200 flex items-center justify-between"
      >
        <span className={displayValue ? 'text-cream' : 'text-cream/25'}>
          {displayValue || placeholder}
        </span>
        <svg className="w-4 h-4 text-cream/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </button>

      {open && (
        <div className="absolute z-50 top-full left-0 mt-1 w-72 bg-charcoal border border-cream/15 p-4 shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-3">
            <button
              type="button"
              onClick={prevMonth}
              className="text-cream/50 hover:text-cream w-8 h-8 flex items-center justify-center transition-colors text-lg"
            >
              ‹
            </button>
            <span className="text-cream text-sm font-medium capitalize">{monthLabel}</span>
            <button
              type="button"
              onClick={nextMonth}
              className="text-cream/50 hover:text-cream w-8 h-8 flex items-center justify-center transition-colors text-lg"
            >
              ›
            </button>
          </div>

          {/* Weekday headers */}
          <div className="grid grid-cols-7 mb-1">
            {['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz'].map(d => (
              <div key={d} className="text-center text-[9px] text-cream/30 tracking-wider uppercase py-1">
                {d}
              </div>
            ))}
          </div>

          {/* Days */}
          <div className="grid grid-cols-7 gap-0.5">
            {cells.map((day, idx) => {
              if (!day) return <div key={`e-${idx}`} />
              const dateStr = toDateStr(viewYear, viewMonth, day)
              const isPast = dateStr < todayStr
              const isSelected = dateStr === value
              const isToday = dateStr === todayStr

              return (
                <button
                  key={dateStr}
                  type="button"
                  onClick={() => !isPast && selectDay(day)}
                  disabled={isPast}
                  className={`h-9 w-full text-xs transition-colors ${
                    isPast
                      ? 'text-cream/15 cursor-not-allowed'
                      : isSelected
                      ? 'bg-terracotta text-cream font-bold'
                      : isToday
                      ? 'bg-cream/10 text-cream'
                      : 'text-cream/70 hover:bg-cream/10 hover:text-cream'
                  }`}
                >
                  {day}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
