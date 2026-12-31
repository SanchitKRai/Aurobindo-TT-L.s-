import InstallApp from './InstallApp'
import { useEffect, useRef, useState } from 'react'
import type { PointerEvent, ReactNode } from 'react'

const tracks = ['All tracks', 'Botany', 'Zoology', 'Chemistry'] as const
type Track = (typeof tracks)[number]
type Kind = 'Practical' | 'Theory' | 'SEC' | 'VAC'
type Course = { title: string; code: string; kind: Kind; room: string; faculty: string; track?: Track }
type Slot = { start: number; end: number; courses: Course[] }

const course = (title: string, code: string, kind: Kind, room: string, faculty: string, track?: Track): Course =>
  ({ title, code, kind, room, faculty, track })
const slot = (start: number, end: number, ...courses: Course[]): Slot => ({ start, end, courses })
const physiology = (kind: Kind, room: string, faculty: string) => course('Human Physiology', 'DSC-2', kind, room, faculty)
const ecology = (kind: Kind, room: string, faculty: string) => course('Ecology & Evolution', 'DSC-2', kind, room, faculty)
const chemistry = (kind: Kind, room: string, faculty: string) => course('Chemistry', 'DSC-2 · CCAH', kind, room, faculty)
const environment = (kind: Kind, room: string) => course('Environmental Science', 'EVS', kind, `${room} (unconfirmed)`, 'Teacher to be confirmed')
const apiculture = (faculty: string) => course('Apiculture', 'SEC-2', 'SEC', '', faculty)
const vac = (faculty: string) => course('Value Addition Course', 'Sem IV', 'VAC', '', faculty)
const zoo = (kind: Kind = 'Theory', room = 'Room 28', faculty = 'Dr. Kamaljeet Dabas') => course('Cell Growth & Regulation', 'DSE-2', kind, room, faculty, 'Zoology')
const bot = (kind: Kind, room: string, faculty: string) => course('Industrial & Environmental Microbiology', 'DSE-2', kind, room, faculty, 'Botany')
const chem = (kind: Kind, room: string) => course('Chemistry of Polymers, Dyes & Natural Products', 'DSE-2', kind, room, 'Prof. Pravita Kumar', 'Chemistry')

const days = [
  { name: 'Monday', nm: 418, color: '#2449e7', slots: [
    slot(495, 675, physiology('Practical', 'Labs 1 & 2', 'Dr. Kamaljeet Dabas · Mr. Omprakash Singh · Dr. Anita Singh')),
    slot(675, 735, physiology('Practical', 'Labs 1 & 2', 'Dr. Nitin Chauhan · Dr. Anita Singh · Dr. Kamaljeet Dabas')),
    slot(735, 795, zoo(), bot('Theory', 'Lab 2', 'Dr. Anil Kumar Mavi'), chem('Theory', 'Room 16')),
    slot(795, 915, vac('Room 4 · Dr. Shikha Narang\nRoom 117 · Prof. Sangeeta Kaul')),
  ] },
  { name: 'Tuesday', nm: 470, color: '#633dcc', slots: [
    slot(495, 615, ecology('Practical', 'Labs 1 & 2', 'Dr. Anil Kumar Mavi · Dr. Tej Pratap Singh · Dr. Sakshi Pandey')),
    slot(615, 735, ecology('Practical', 'Labs 1 & 2', 'Dr. Anil Kumar Mavi · Dr. Tej Pratap Singh · Prof. Manju M Gupta')),
    slot(735, 795, apiculture('Mr. Omprakash Singh')),
    slot(795, 855, apiculture('Dr. Nitin Chauhan')),
    slot(855, 915, vac('Room 10 · Dr. Laxmi Tanwar\nRoom 16 · Dr. Shashank Shekhar')),
  ] },
  { name: 'Wednesday', nm: 530, color: '#146458', slots: [
    slot(555, 615, environment('Theory', 'Room 114')),
    slot(615, 675, chemistry('Theory', 'Room 4', 'Dr. Priyanka Meena')),
    slot(675, 735, physiology('Theory', 'Room 28', 'Dr. Anita Singh')),
    slot(735, 795, zoo(), chem('Theory', 'Lab 2')),
    slot(795, 1035, chemistry('Practical', 'Lab 1', 'Dr. Avinash Kumar Sonkar · Dr. Shikha Narang · Prof. Sangeeta Kaul')),
  ] },
  { name: 'Thursday', nm: 580, color: '#805009', slots: [
    slot(555, 615, ecology('Theory', 'Lab 2', 'Dr. Tej Pratap Singh')),
    slot(615, 675, environment('Practical', 'Room 109')),
    slot(675, 735, environment('Practical', 'Room 120')),
    slot(735, 795, zoo(), bot('Theory', 'Lab 1', 'Prof. Manju M Gupta')),
    slot(795, 855, apiculture('Dr. Kamaljeet Dabas')),
    slot(855, 915, apiculture('Mr. Omprakash Singh')),
  ] },
  { name: 'Friday', nm: 650, color: '#ae372e', slots: [
    slot(495, 555, zoo('Practical', 'Labs 1 & 2', 'Dr. Kamaljeet Dabas · Dr. Anita Singh')),
    slot(555, 615, zoo('Practical', 'Labs 1 & 2', 'Dr. Kamaljeet Dabas · Dr. Nitin Chauhan')),
    slot(615, 675, ecology('Theory', 'Lab 2', 'Dr. Anil Kumar Mavi')),
    slot(675, 735, physiology('Theory', 'Room 28', 'Mr. Omprakash Singh')),
    slot(735, 795, chemistry('Theory', 'Room 105', 'Dr. Shashank Shekhar')),
    slot(795, 1035, bot('Practical', 'Lab 2', '13:15–15:15 · Dr. Anil Kumar Mavi\n15:15–17:15 · Prof. Manju M Gupta'), chem('Practical', 'Lab 2')),
  ] },
]

const kinds: Record<Kind, string> = {
  Practical: 'bg-[#ffdfd6] text-[#8a2e1d]',
  Theory: 'bg-[#e8eaff] text-[#263c9e]',
  SEC: 'bg-[#d8eee9] text-[#185b4e]',
  VAC: 'bg-[#f5e6bb] text-[#66470d]',
}
const time = (minutes: number) => `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
const india = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })

function Icon({ name, size = 19 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    down: <><path d="M12 4v15m-6-6 6 6 6-6" /></>,
    up: <path d="M12 20V5m-6 6 6-6 6 6" />,
    right: <path d="M5 12h14m-6-6 6 6-6 6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2" /></>,
    pin: <><path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 0 1 14 0Z" /><circle cx="12" cy="10" r="2" /></>,
    filter: <path d="M4 6h16M7 12h10m-7 6h4" />,
    spark: <path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19" />,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{paths[name]}</svg>
}

function CalendarArt() {
  const art = useRef<SVGSVGElement>(null)
  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    if (art.current) art.current.style.transform = `perspective(800px) rotateX(${-y * 14}deg) rotateY(${x * 18}deg)`
  }
  return (
    <div aria-hidden="true" onPointerMove={tilt} onPointerLeave={() => { if (art.current) art.current.style.transform = '' }} className="relative mx-auto w-full max-w-[560px]">
      <svg ref={art} viewBox="0 0 550 415" className="block w-full overflow-visible transition-transform duration-300 ease-out">
        <defs>
          <pattern id="art-grid" width="23" height="23" patternUnits="userSpaceOnUse">
            <path d="M23 0H0V23" fill="none" stroke="#d4cfc4" strokeWidth="1" />
          </pattern>
          <filter id="art-shadow" x="-50%" y="-70%" width="210%" height="240%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>
        <rect x="35" y="22" width="481" height="368" rx="18" fill="url(#art-grid)" />
        <path d="M61 54V36h18m405 0h18v18M61 356v18h18m405 0h18v-18" fill="none" stroke="#a19a8f" strokeWidth="1.5" />
        <text x="81" y="57" fill="#565350" fontSize="12" fontFamily="monospace" letterSpacing="2">FIG. 01</text>
        <text x="490" y="357" textAnchor="end" fill="#565350" fontSize="12" fontFamily="monospace" letterSpacing="2">SEM / IV</text>
        <ellipse cx="286" cy="302" rx="151" ry="47" fill="#1e225e" opacity=".22" filter="url(#art-shadow)" />
        <path d="M68 231c-13-30 89-77 220-101s228-15 236 14c4 15-16 33-51 50" fill="none" stroke="#2449e7" strokeWidth="1.6" strokeDasharray="5 6" />
        <g className="motion-safe:animate-[float-calendar_6s_ease-in-out_infinite]">
          <g transform="matrix(.93 .29 -.51 .73 208 98)" stroke="#171924" strokeWidth="2.5" strokeLinejoin="round">
            <rect x="43" y="41" width="281" height="215" rx="16" fill="#202f9f" />
            <rect x="36" y="29" width="281" height="215" rx="16" fill="#264ae9" />
            <rect x="24" y="14" width="281" height="215" rx="16" fill="#a7b3ff" />
            <rect x="14" y="9" width="281" height="215" rx="16" fill="#f8ddce" />
            <rect x="0" y="0" width="281" height="215" rx="16" fill="#fffaf0" />
            <path d="M16 0h249a16 16 0 0 1 16 16v43H0V16A16 16 0 0 1 16 0Z" fill="#ff705b" />
            <circle cx="51" cy="23" r="9" fill="#812b28" />
            <circle cx="229" cy="23" r="9" fill="#812b28" />
            <path d="M51 23V-8a8 8 0 0 1 16 0v10m162 21V-8a8 8 0 0 1 16 0v10" fill="none" strokeWidth="10" strokeLinecap="round" />
            <path d="M51 14V-8a8 8 0 0 1 16 0m162 22V-8a8 8 0 0 1 16 0" fill="none" stroke="#626678" strokeWidth="2.5" strokeLinecap="round" />
            {[0, 1, 2, 3, 4].map(i => <g key={i}>
              <rect x={24 + i * 48} y="79" width="39" height="14" rx="3" fill={i === 2 ? '#2449e7' : '#e0dcd4'} stroke="none" />
              {[0, 1, 2].map(j => <rect key={j} x={24 + i * 48} y={105 + j * 30} width="39" height="23" rx="4" fill={i === 2 && j === 1 ? '#2449e7' : i === 3 && j === 0 ? '#ff8a77' : '#f0ebe2'} stroke={i === 2 && j === 1 ? '#2449e7' : '#d7d0c4'} strokeWidth="1.2" />)}
            </g>)}
            <path d="m129 147 6 6 12-13" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
        <path d="M68 231c9 26 107 27 218 8m188-45c-14 7-34 15-52 21" fill="none" stroke="#2449e7" strokeWidth="1.6" strokeDasharray="5 6" />
        <circle cx="103" cy="246" r="5" fill="#ff705b" stroke="#171924" />
        <circle cx="506" cy="129" r="4" fill="#2449e7" />
        <path d="M427 62c0 18 5 23 23 23-18 0-23 5-23 23 0-18-5-23-23-23 18 0 23-5 23-23Z" fill="#ff705b" stroke="#171924" strokeWidth="1.5" />
        <path d="M126 104v24m-12-12h24m319 152v18m-9-9h18" stroke="#2449e7" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    </div>
  )
}

function DayCard({ day, index, track, today, minute }: { day: (typeof days)[number]; index: number; track: Track; today: boolean; minute: number }) {
  const filtered = day.slots.map(slot => ({ ...slot, courses: slot.courses.filter(c => !c.track || track === 'All tracks' || c.track === track) })).filter(slot => slot.courses.length)
  return (
    <section id={`day-${index}`} aria-labelledby={`title-${index}`} className="scroll-mt-28 overflow-hidden rounded-[20px] border border-[#181a23] bg-[#fffcf6] shadow-[4px_5px_0_#dfd8cb] motion-safe:animate-[rise-in_linear_both] motion-safe:[animation-timeline:view()] motion-safe:[animation-range:entry_0%_entry_58%]">
      <header style={{ backgroundColor: day.color }} className="relative flex min-h-[89px] flex-wrap items-center justify-between gap-3 overflow-hidden px-5 py-4 text-white sm:px-7">
        <span aria-hidden="true" className="pointer-events-none absolute -right-5 top-[-42px] select-none font-display text-[134px] font-bold leading-none text-white/10">{String(index + 1).padStart(2, '0')}</span>
        <div className="relative flex items-center gap-3 sm:gap-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-white/50 bg-white/10 font-mono text-sm">{String(index + 1).padStart(2, '0')}</span>
          <h3 id={`title-${index}`} className="font-display text-2xl font-bold tracking-tight sm:text-[32px]">{day.name}</h3>
          {today && <span className="rounded-full bg-white px-2 py-1 font-mono text-xs font-bold text-ink">TODAY</span>}
        </div>
        <span className="relative font-mono text-sm">{filtered.length} slots <span aria-hidden="true">·</span> {day.nm} nm</span>
      </header>
      <ol className="divide-y divide-[#e2dcd1] px-5 sm:px-7">
        {filtered.map(({ start, end, courses }) => {
          const now = today && minute >= start && minute < end
          return <li key={start} className={`grid gap-3 py-5 sm:grid-cols-[106px_1fr] sm:gap-5 ${now ? 'bg-[#ebeeff]' : ''}`}>
            <div className="flex items-center gap-2 font-mono text-sm font-semibold text-[#514b47] sm:flex-col sm:items-start sm:gap-0">
              <time>{time(start)}</time><span className="sm:hidden">–</span><time className="font-normal">{time(end)}</time>
              {now && <span className="mt-0.5 rounded-full bg-[#2449e7] px-2 py-0.5 text-xs text-white sm:mt-2">NOW</span>}
            </div>
            <div className="min-w-0 space-y-4">
              {courses.map(c => <div key={c.title} className="not-first:border-t not-first:border-dashed not-first:border-[#d8d1c5] not-first:pt-4">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <h4 className="font-display text-[19px] leading-tight font-bold">{c.title}</h4>
                  <span className="rounded border border-[#ddd4c6] px-1.5 py-0.5 font-mono text-xs text-[#564e44]">{c.code}</span>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${kinds[c.kind]}`}>{c.kind}</span>
                  {c.track && <span className="rounded-full bg-[#ece5fb] px-2.5 py-0.5 text-xs font-bold text-[#553785]">{c.track}</span>}
                  {c.room && <span className="inline-flex items-center gap-1 text-sm font-medium text-[#504b46]"><Icon name="pin" size={15} />{c.room}</span>}
                </div>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#514b47]">{c.faculty}</p>
              </div>)}
            </div>
          </li>
        })}
      </ol>
    </section>
  )
}

export default function App() {
  const [track, setTrack] = useState<Track>('All tracks')
  const [date, setDate] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setDate(new Date()), 10_000)
    return () => window.clearInterval(timer)
  }, [])
  const parts = Object.fromEntries(india.formatToParts(date).map(({ type, value }) => [type, value]))
  const today = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(parts.weekday)
  const minute = Number(parts.hour) * 60 + Number(parts.minute)

  return (
    <div id="top" className="min-h-screen scroll-mt-24">
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-30 h-[3px] origin-left bg-[#ff705b] motion-safe:animate-[reading-progress_linear_both] motion-safe:[animation-timeline:scroll()] motion-reduce:hidden [@supports_not_(animation-timeline:scroll())]:hidden" />
      <header className="sticky top-0 z-20 border-b border-[#d9d1c4] bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex min-h-[72px] max-w-[1320px] items-center justify-between gap-3 px-5 sm:px-9 lg:px-13">
          <a href="#top" className="flex min-h-11 items-center gap-3 rounded-md">
            <span className="grid size-9 shrink-0 place-items-center rounded-[9px] border border-ink bg-cobalt text-white shadow-[2px_2px_0_#181a23]"><Icon name="spark" size={18} /></span>
            <span><span className="block font-display text-[15px] leading-tight font-bold sm:text-[17px]">Sri Aurobindo College</span><span className="hidden font-mono text-xs tracking-wide text-[#565350] sm:block">UNIVERSITY OF DELHI</span></span>
          </a>
          <div aria-label={`Current campus time: ${parts.weekday} ${parts.hour}:${parts.minute} IST`} className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#d3cabe] bg-[#fffcf5] px-2.5 py-2 font-mono text-xs font-semibold text-ink sm:px-3 sm:text-sm">
            <span aria-hidden="true" className="size-2 rounded-full bg-[#168160]" />
            <span className="hidden sm:inline">{parts.weekday} ·</span> {parts.hour}:{parts.minute} IST
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1320px] px-5 sm:px-9 lg:px-13">
        <section aria-labelledby="hero-title" className="grid items-center gap-4 pt-12 pb-7 sm:pt-14 lg:min-h-[475px] lg:grid-cols-[1fr_1fr] lg:gap-8 lg:py-10">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#b9c3f8] bg-[#e9edff] px-3 py-1.5 font-mono text-xs font-semibold tracking-widest text-[#213cb3]"><Icon name="spark" size={13} /> B.SC. <span aria-hidden="true">/</span> SEMESTER IV</div>
            <h1 id="hero-title" className="font-display text-[clamp(3.45rem,9vw,7.75rem)] leading-[.82] font-bold tracking-[-.087em]">Life<br /><span className="text-cobalt">Sciences<span className="text-[#ff705b]">.</span></span></h1>
            <p className="mt-6 max-w-[390px] text-base leading-relaxed text-[#4f4c49] sm:text-lg">Your weekly timetable for lectures, labs, and electives. Find your next class, room, and faculty at a glance.</p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a href="#schedule" className="inline-flex min-h-12 items-center gap-4 rounded-[9px] border border-ink bg-ink px-4 text-sm font-semibold text-white shadow-[3px_3px_0_#ff705b] transition-transform motion-safe:hover:-translate-y-0.5">Explore timetable <Icon name="down" size={17} /></a>
              <InstallApp />
            </div>
          </div>
          <CalendarArt />
        </section>

        <section id="schedule" aria-labelledby="schedule-title" className="scroll-mt-24 border-t border-[#c6bdb0] pt-7 pb-12 sm:pt-9">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[.15em] text-[#2840b5]"><span className="size-2 rounded-full bg-cobalt" /> THE SCHEDULE</p>
              <h2 id="schedule-title" className="mt-2 font-display text-[clamp(2.35rem,5vw,3.9rem)] leading-none font-bold tracking-[-.065em]">Weekly timetable</h2>
            </div>
            <span className="mb-0.5 inline-flex items-center gap-2 rounded-md border border-[#d3cabe] bg-[#fffcf6] px-3 py-2 font-mono text-xs font-semibold text-[#514b47]"><Icon name="calendar" size={16} /> MON–FRI <span aria-hidden="true">/</span> IST</span>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[#d9d1c4] py-3">
            <span id="elective-filter" className="inline-flex items-center gap-2 text-sm font-semibold text-[#514b47]"><Icon name="filter" size={18} /> Elective track</span>
            <div role="group" aria-labelledby="elective-filter" className="flex flex-wrap gap-2">
              {tracks.map(t => <button type="button" key={t} onClick={() => setTrack(t)} aria-pressed={track === t} className={`min-h-11 cursor-pointer rounded-full border px-3.5 text-sm font-semibold transition-colors sm:px-4 ${track === t ? 'border-cobalt bg-cobalt text-white' : 'border-[#cfc6b8] bg-[#fffcf5] text-ink hover:border-cobalt hover:text-cobalt'}`}>{t}</button>)}
            </div>
          </div>

          <div className="mt-6 grid items-start gap-5 md:grid-cols-[184px_minmax(0,1fr)] lg:grid-cols-[216px_minmax(0,1fr)] lg:gap-8">
            <nav aria-label="Jump to a weekday" className="rounded-xl border border-[#d9d0c3] bg-[#ede7db] p-3 md:sticky md:top-24">
              <p className="px-2 py-2 font-mono text-xs font-semibold tracking-[.13em] text-[#58514a]">JUMP TO DAY</p>
              <ul className="flex flex-wrap gap-1 md:flex-col">
                {days.map((day, i) => <li key={day.name}>
                  <a href={`#day-${i}`} aria-current={today === i ? 'date' : undefined} className={`flex min-h-11 items-center gap-2 rounded-md px-2 text-sm font-semibold hover:bg-[#fffcf5] ${today === i ? 'bg-[#fffcf5] text-cobalt' : 'text-ink'}`}>
                    <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: day.color }} /><span className="md:hidden">{day.name.slice(0, 3)}</span><span className="hidden md:inline">{day.name}</span>
                    <span className="ml-auto hidden md:inline"><Icon name="right" size={14} /></span>
                  </a>
                </li>)}
              </ul>
            </nav>
            <div className="grid min-w-0 gap-6">
              {days.map((day, index) => <DayCard key={day.name} day={day} index={index} track={track} today={today === index} minute={minute} />)}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#d9d1c4] bg-[#ede7db]">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-start justify-between gap-5 px-5 py-8 sm:px-9 lg:px-13">
          <div className="max-w-3xl text-sm leading-relaxed text-[#514b47]">
            <h2 className="mb-2 font-display text-xl font-bold text-ink">Timetable notes</h2>
            <p><b>DSC</b> Discipline Specific Core · <b>DSE</b> Discipline Specific Elective · <b>SEC</b> Skill Enhancement Course · <b>VAC</b> Value Addition Course</p>
            <p className="mt-2"><b>CCAH</b> Chemistry of Carboxylic Acids &amp; Derivatives, Amines and Heterocycles.</p>
            <p className="mt-2">For VAC, attend the room assigned to your group. Apiculture rooms are not listed on the timetable.</p>
          </div>
          <a href="#top" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#beb5a8] bg-[#fffcf5] px-3 text-sm font-semibold hover:text-cobalt">Back to top <Icon name="up" size={16} /></a>
        </div>
      </footer>
    </div>
  )
}
