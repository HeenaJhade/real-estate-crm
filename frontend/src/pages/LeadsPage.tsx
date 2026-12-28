import { useEffect, useRef, useState } from 'react'
import {
  UsersRound,
  CalendarClock,
  MapPin,
  UserRoundCheck,
  Search,
  Plus,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Sun,
  Moon,
  PanelLeft,
  List,
  Columns3,
  ArrowUpRight,
  Building2,
  BriefcaseBusiness,
  Clock3,
  Star,
  CalendarDays,
  Check,
} from 'lucide-react'
import { Popover } from 'radix-ui'
import { Button } from '@/components/ui/button'
import {
  demoLeads,
  owners,
  stages,
  day,
  dateLabel,
  timeLabel,
  type Lead,
} from '@/features/leads/data'
import { LeadDrawer } from '@/features/leads/LeadDrawer'
import { Skyline } from '@/features/leads/Skyline'
import '@/styles/crm.css'

const views = [
  { label: 'All leads', icon: UsersRound, match: () => true },
  {
    label: 'My leads',
    icon: UserRoundCheck,
    match: (l: Lead) => l.owner === owners[0],
  },
  { label: 'Follow-ups', icon: CalendarClock, match: (l: Lead) => !!l.day },
  {
    label: 'Site visits',
    icon: MapPin,
    match: (l: Lead) => l.stage === 'Visit booked',
  },
  {
    label: 'Due today',
    icon: CalendarDays,
    match: (l: Lead) => l.day === day(),
  },
  {
    label: 'Overdue',
    icon: Clock3,
    match: (l: Lead) => !!l.day && l.day < day(),
  },
  { label: 'Unscheduled', icon: Star, match: (l: Lead) => !l.day },
]
const blank: Lead = {
  id: 0,
  name: '',
  area: '',
  property: '',
  stage: 'New',
  budget: '',
  owner: owners[0],
  source: 'Walk-in',
  note: '',
  time: '',
  day: '',
}
function Tag({ lead }: { lead: Lead }) {
  return (
    <span className={'tag s' + stages.indexOf(lead.stage)}>{lead.stage}</span>
  )
}
function initials(name: string) {
  return name
    .split(/\s+/)
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}
function person(l: Lead) {
  return (
    <>
      <span className={'avatar a' + (l.id % 6)}>{initials(l.name)}</span>
      <span>
        <b>{l.name}</b>
        <small>{l.source || 'Direct'}</small>
      </span>
    </>
  )
}
const size = 8
export function LeadsPage() {
  const [rows, setRows] = useState<Lead[]>(
    () =>
      JSON.parse(sessionStorage.getItem('haven-preview-1') || 'null') ??
      demoLeads,
  )
  const [dark, theme] = useState(
    () => localStorage.getItem('haven-theme') === 'dark',
  )
  const [view, choose] = useState(0),
    [filter, setFilter] = useState(''),
    [owner, setOwner] = useState(''),
    [q, search] = useState(''),
    [page, go] = useState(0)
  const [board, layout] = useState(false),
    [edit, open] = useState<Lead | null>(null),
    [collapsed, toggle] = useState(false),
    [mobile, show] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('haven-theme', dark ? 'dark' : 'light')
  }, [dark])
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (e.key === 'Escape') show(false)
      if (!edit && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        show(false)
        input.current?.focus()
      }
    }
    window.addEventListener('keydown', keys)
    return () => window.removeEventListener('keydown', keys)
  }, [edit])
  function reset() {
    search('')
    setFilter('')
    setOwner('')
    go(0)
  }
  function nav(i: number) {
    choose(i)
    reset()
    show(false)
  }
  const group = rows.filter(views[view].match)
  if (view >= 2)
    group.sort((a, b) => (a.day + a.time).localeCompare(b.day + b.time))
  const results = group.filter(
    (l) =>
      (!filter || l.stage === filter) &&
      (!owner || l.owner === owner) &&
      [l.name, l.area, l.property, l.source, l.owner]
        .join(' ')
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  )
  const start = page * size
  function save(l: Lead) {
    const updated = l.id
      ? rows.map((x) => (x.id === l.id ? l : x))
      : [{ ...l, id: Date.now() }, ...rows]
    sessionStorage.setItem('haven-preview-1', JSON.stringify(updated))
    setRows(updated)
    open(null)
    if (!l.id) nav(0)
    else go(0)
  }
  const title = view === 0 ? 'Leads' : views[view].label
  return (
    <div
      className={
        'crm ' + (collapsed ? 'collapsed ' : '') + (mobile ? 'expanded' : '')
      }
    >
      {mobile && (
        <button
          className="mask"
          aria-label="Close menu"
          onClick={() => show(false)}
        />
      )}
      <aside>
        <div className="logo">
          <svg
            viewBox="0 0 36 36"
            width="34"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M1 13 17 2v31L1 23zM21 6l14 9v17l-14-9z" />
            <path fill="var(--rail)" d="M7 16l5-3v11l-5-3z" />
          </svg>
          Haven
        </div>
        <div className="org">
          <Building2 />
          <span>
            <b>Meridian Realty</b>
            <small>Demo workspace</small>
          </span>
        </div>
        <nav>
          {views.map(({ label, icon: Icon, match }, i) => (
            <div key={label}>
              {(i === 0 || i === 4) && (
                <h3>{i ? 'Saved views' : 'Workspace'}</h3>
              )}
              <button
                aria-current={view === i ? 'page' : undefined}
                onClick={() => nav(i)}
              >
                <Icon />
                {label}
                <small>{rows.filter(match).length}</small>
              </button>
            </div>
          ))}
        </nav>
        <div className="air">
          <Skyline />
        </div>
        <div className="profile">
          <span className="avatar">AM</span>
          <span>
            <b>Aarav Mehta</b>
            <small>Workspace owner</small>
          </span>
        </div>
      </aside>
      <main>
        <header>
          <button
            aria-label="Toggle navigation"
            className="icon"
            onClick={() =>
              window.innerWidth <= 900 ? show(!mobile) : toggle(!collapsed)
            }
          >
            <PanelLeft />
          </button>
          <span className="crumb">
            Workspace <ChevronRight />
          </span>
          <b>{views[view].label}</b>
          <button
            className="icon theme"
            title={dark ? 'Light mode' : 'Dark mode'}
            aria-label="Toggle theme"
            onClick={() => theme(!dark)}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <span className="avatar">AM</span>
        </header>
        <section className="workspace">
          <div className="line title">
            <h1>
              {title} <span>{group.length}</span>
            </h1>
            <Button onClick={() => open(blank)}>
              <Plus />
              Add lead
            </Button>
          </div>
          <div className="pipeline">
            {stages.map((stage, i) => {
              const count = group.filter((l) => l.stage === stage).length
              const Icon = [
                UsersRound,
                CalendarClock,
                UserRoundCheck,
                MapPin,
                BriefcaseBusiness,
              ][i]
              return (
                <button
                  key={stage}
                  className={'s' + i}
                  aria-pressed={filter === stage}
                  onClick={() => {
                    setFilter(filter === stage ? '' : stage)
                    go(0)
                  }}
                >
                  <div>
                    <Icon />
                    {stage}
                  </div>
                  <strong>{count}</strong>
                  <ArrowUpRight className="jump" />
                  <i>
                    <span
                      style={{
                        width: (count / (group.length || 1)) * 100 + '%',
                      }}
                    />
                  </i>
                </button>
              )
            })}
          </div>
          <div className="tools">
            <label className="search">
              <Search />
              <input
                aria-label="Search leads"
                ref={input}
                type="search"
                value={q}
                placeholder="Search leads"
                onChange={(e) => {
                  search(e.target.value)
                  go(0)
                }}
              />
              {!q && <kbd>Ctrl K</kbd>}
            </label>
            <Popover.Root>
              <Popover.Trigger className="filters">
                <SlidersHorizontal />
                Filters{(filter || owner) && <span>•</span>}
              </Popover.Trigger>
              <Popover.Portal>
                <Popover.Content
                  className="pop"
                  sideOffset={8}
                  collisionPadding={15}
                >
                  <label>
                    Assigned to
                    <select
                      value={owner}
                      onChange={(e) => {
                        setOwner(e.target.value)
                        go(0)
                      }}
                    >
                      <option value="">Everyone</option>
                      {owners.map((n) => (
                        <option key={n}>{n}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Stage
                    <select
                      value={filter}
                      onChange={(e) => {
                        setFilter(e.target.value)
                        go(0)
                      }}
                    >
                      <option value="">All stages</option>
                      {stages.map((n) => (
                        <option key={n}>{n}</option>
                      ))}
                    </select>
                  </label>
                  <div className="line">
                    <button onClick={reset}>Clear all</button>
                    <Popover.Close asChild>
                      <Button>
                        <Check />
                        Done
                      </Button>
                    </Popover.Close>
                  </div>
                </Popover.Content>
              </Popover.Portal>
            </Popover.Root>
            <div className="switch">
              <button
                className="icon"
                aria-label="List view"
                aria-pressed={!board}
                onClick={() => layout(false)}
              >
                <List />
              </button>
              <button
                className="icon"
                aria-label="Board view"
                aria-pressed={board}
                onClick={() => layout(true)}
              >
                <Columns3 />
              </button>
            </div>
          </div>
          {(owner || filter) && (
            <div className="chips">
              {[owner, filter].filter(Boolean).join(' · ')}{' '}
              <button onClick={reset}>Clear filters ×</button>
            </div>
          )}
          {!results.length ? (
            <div className="empty">
              <h2>No leads here</h2>
              <button onClick={() => nav(0)}>Show all leads</button>
            </div>
          ) : board ? (
            <div className="board">
              {stages
                .filter((s) => !filter || filter === s)
                .map((s) => (
                  <div key={s}>
                    <b>{s}</b>
                    {results
                      .filter((l) => l.stage === s)
                      .map((l) => (
                        <button key={l.id} onClick={() => open(l)}>
                          <b>{l.name}</b>
                          <small>
                            {l.property} · {l.budget}
                          </small>
                          <small>{l.area}</small>
                          <span>{dateLabel(l.day)}</span>
                        </button>
                      ))}
                  </div>
                ))}
            </div>
          ) : (
            <div className="records">
              <div className="record heads">
                <span>Lead name</span>
                <span>Requirement</span>
                <span>Budget</span>
                <span>Stage</span>
                <span>Assigned to</span>
                <span>Next follow-up</span>
                <span />
              </div>
              {results.slice(start, start + size).map((l) => (
                <button className="record" key={l.id} onClick={() => open(l)}>
                  <span className="person">{person(l)}</span>
                  <span className="req">
                    {l.property || 'To discuss'}
                    <small>{l.area || 'Location pending'}</small>
                  </span>
                  <span className="money">{l.budget || '—'}</span>
                  <Tag lead={l} />
                  <span className="agent">
                    <span
                      className={'avatar a' + (owners.indexOf(l.owner) + 2)}
                    >
                      {initials(l.owner)}
                    </span>
                    {l.owner.split(' ')[0]}
                  </span>
                  <span
                    className={'due ' + (l.day && l.day < day() ? 'late' : '')}
                  >
                    {dateLabel(l.day)}
                    <small>{l.day && timeLabel(l.time)}</small>
                  </span>
                  <ChevronRight className="more" />
                </button>
              ))}
              <footer>
                <span>
                  {start + 1}–{Math.min(start + size, results.length)} of{' '}
                  {results.length} leads
                </span>
                <button
                  className="icon"
                  aria-label="Previous page"
                  disabled={!page}
                  onClick={() => go(page - 1)}
                >
                  <ChevronLeft />
                </button>
                {page + 1} / {Math.ceil(results.length / size)}
                <button
                  className="icon"
                  aria-label="Next page"
                  disabled={start + size >= results.length}
                  onClick={() => go(page + 1)}
                >
                  <ChevronRight />
                </button>
              </footer>
            </div>
          )}
        </section>
      </main>
      {edit && <LeadDrawer lead={edit} close={() => open(null)} save={save} />}
    </div>
  )
}
