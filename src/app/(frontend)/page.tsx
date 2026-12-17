import WaitlistForm from './waitlist-form'

const tracks = [
  {
    id: 'academy', label: 'FOR ASPIRING CHATTERS', title: 'Chatter Academy', icon: 'book',
    color: 'bg-lilac text-plum',
    description: 'Learn what professional chatting looks like and show agencies what you can do.',
    bullets: ['Short lessons and practical message guides', 'Practice scenarios and a skills assessment', 'A shareable badge when you pass'],
    audience: 'chatter', cta: 'Join as a chatter',
  },
  {
    id: 'hiring', label: 'FOR OFM AGENCIES', title: 'Hiring Board', icon: 'case',
    color: 'bg-mint text-[#245b48]',
    description: 'Find candidates who have already practiced the work, so you can spend less time screening.',
    bullets: ['Post openings and browse trained candidates', 'Review badges and assessment results', 'Contact candidates directly'],
    audience: 'agency', cta: 'Join as an agency',
  },
] as const

const steps = [
  ['Learn the role', 'Work through short lessons and practice with realistic scenarios.'],
  ['Show your skills', 'Pass the assessment to earn a badge and add it to your profile.'],
  ['Find the right fit', 'Agencies review profiles and reach out to candidates they want to meet.'],
]

const questions = [
  ['Is the academy or hiring board open yet?', 'Not yet. We’re starting with a waitlist and conversations with agencies and aspiring chatters before opening a small pilot.'],
  ['Do I need experience to join?', 'No. The academy is planned for beginners. The waitlist is open to aspiring chatters and agency representatives who are 18 or older.'],
  ['How much will it cost?', 'Joining the waitlist is free. Course and hiring-board pricing will be decided after we talk to chatters and agencies.'],
  ['Does the badge guarantee a job?', 'No. The badge is intended to show that you passed the assessment. It does not guarantee a job or any level of earnings.'],
]

const wrap = 'mx-auto w-full max-w-[1248px] px-5 sm:px-9 lg:px-12'
const primary = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-ink px-5 py-2 text-sm font-bold text-white hover:bg-plum'
const eyebrow = 'text-sm font-bold tracking-[.15em] uppercase'

function Icon({ name, className = 'size-5' }: { name: string; className?: string }) {
  const paths: Record<string, string> = {
    chat: 'M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.4-3A7.5 7.5 0 1 1 20 11.5Z M9 11.5h.01m3.5 0h.01m3.5 0h.01',
    arrow: 'M4 12h15m-6-6 6 6-6 6',
    up: 'M6 18 18 6M8 6h10v10',
    down: 'm6 9 6 6 6-6',
    book: 'M12 6v14M3 4h4a5 5 0 0 1 5 3 5 5 0 0 1 5-3h4v14h-5a5 5 0 0 0-4 2 5 5 0 0 0-4-2H3z',
    case: 'M4 7h16a1 1 0 0 1 1 1v11H3V8a1 1 0 0 1 1-1Zm4 0V4h8v3M3 12a22 22 0 0 0 18 0m-9 0v3',
    check: 'm5 12 4 4L19 6',
    medal: 'M12 3l2.4 1.6 2.9.3.9 2.8 1.8 2.3-1.1 2.7-.1 2.9-2.7 1.2L14 19l-2-.8-2 .8-2.1-2.2-2.7-1.2-.1-2.9L4 10l1.8-2.3.9-2.8 2.9-.3L12 3Z M8.5 11l2.3 2.3 4.7-4.7',
    shield: 'M12 3 4 6v5c0 4.5 3 7.9 8 10 5-2.1 8-5.5 8-10V6l-8-3Z m-3 9 2 2 4-4',
  }
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

function Brand() {
  return (
    <a href="#top" className="inline-flex min-h-11 items-center gap-2.5 font-display text-[17px] font-extrabold tracking-tight">
      <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-ink text-white"><Icon name="chat" className="size-6" /></span>
      <span>Chatter <span className="text-plum">Academy</span></span>
    </a>
  )
}

function PlatformPreview() {
  return (
    <figure aria-label="Illustration of the planned academy and hiring board" className="rounded-[24px] border border-[#e4dbf5] bg-[#f1ebfa]">
      <div className="relative isolate aspect-[1.06] overflow-hidden rounded-t-[23px] bg-[radial-gradient(#cfc2e7_1px,transparent_1px)] bg-[size:16px_16px] sm:aspect-[1.33]">
        <svg aria-hidden="true" className="absolute inset-0 size-full text-[#9a7bc9]" viewBox="0 0 520 390" fill="none" preserveAspectRatio="none">
          <circle cx="262" cy="196" r="150" fill="#e9dff7" fillOpacity=".62" stroke="currentColor" strokeOpacity=".38" />
          <circle cx="262" cy="196" r="176" stroke="currentColor" strokeOpacity=".35" strokeDasharray="3 7" />
          <path d="M80 260c-14 55 49 91 117 66m212-194c39-1 61 19 62 49" stroke="currentColor" strokeWidth="2" strokeDasharray="4 6" />
          <path d="M457 52v30m-15-15h30M56 289v22m-11-11h22m388-43v18m-9-9h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <div className="absolute top-[12%] left-[8%] w-[70%] rotate-[-7deg] rounded-2xl border border-[#d7cbe9] bg-white p-3 shadow-[0_12px_28px_#33204e20] sm:p-[5%]">
          <div className="flex items-center gap-2.5">
            <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-lilac text-plum sm:size-11"><Icon name="book" /></div>
            <div><p className="text-xs font-bold tracking-widest text-plum uppercase">01 / Learn</p><p className="font-display text-[15px] font-extrabold sm:text-xl">Chatter Academy</p></div>
          </div>
          <div className="mt-3 rounded-lg bg-[#f7f4fc] p-2.5 sm:mt-4 sm:p-3">
            <p className="text-sm font-bold">Conversation fundamentals</p>
            <div className="mt-2.5 h-1.5 rounded-full bg-[#e6dbf8]"><div className="h-full w-3/4 rounded-full bg-[#8059ca]" /></div>
          </div>
        </div>
        <div className="absolute right-[7%] bottom-[8%] w-[65%] rotate-[7deg] rounded-2xl border border-[#d7cbe9] bg-white p-3 shadow-[0_12px_28px_#33204e25] sm:px-[5%] sm:py-[3.5%]">
          <div className="flex items-center gap-2.5">
            <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-mint text-[#245b48] sm:size-11"><Icon name="case" /></div>
            <div><p className="text-xs font-bold tracking-widest text-[#245b48] uppercase">02 / Connect</p><p className="font-display text-[15px] font-extrabold sm:text-xl">Hiring Board</p></div>
          </div>
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-[#f1f8f4] p-2.5 text-sm font-bold text-[#245b48] sm:mt-4 sm:p-3"><Icon name="medal" className="size-5 shrink-0" /> Skills badge earned</div>
        </div>
      </div>
      <figcaption className="flex min-h-12 flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-b-[23px] border-t border-[#e0d5f1] bg-[#f7f3fd] px-4 py-2 font-mono text-xs font-bold tracking-wide text-[#56446d] sm:px-5">
        <span>PLATFORM PREVIEW</span><span>ACADEMY + HIRING</span>
      </figcaption>
    </figure>
  )
}

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <header className="border-b border-[#e7e3dc]">
        <div className={`${wrap} flex min-h-[74px] items-center justify-between gap-x-4 gap-y-1 max-[360px]:flex-wrap`}>
          <Brand />
          <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex lg:gap-9">
            {[['Academy', '#academy'], ['Hiring Board', '#hiring'], ['How it works', '#how-it-works']].map(([label, href]) => <a key={href} href={href} className="inline-flex min-h-11 items-center text-sm font-bold text-muted hover:text-plum">{label}</a>)}
          </nav>
          <a href="#waitlist" className={`${primary} min-h-11 px-3 sm:px-5`}>Join waitlist <Icon name="up" className="hidden size-4 sm:block" /></a>
        </div>
      </header>
      <main>
        <section className={`${wrap} grid gap-10 pt-12 pb-12 md:grid-cols-[1.07fr_1fr] md:items-center md:gap-9 lg:gap-14 lg:pt-[78px] lg:pb-[66px]`}>
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#e5d9f8] bg-lilac px-3 py-1.5 text-sm font-bold text-plum"><span className="size-2 rounded-full bg-[#8058c8]" /> Early access waitlist</p>
            <h1 className="mt-6 font-display text-[clamp(2.7rem,5.15vw,4.65rem)] leading-[1.04] font-extrabold tracking-[-.07em]">Train for the chat.<br className="hidden lg:block" /> <span className="text-plum">Hire with confidence.</span></h1>
            <p className="mt-6 max-w-[485px] text-[17px] leading-relaxed text-muted sm:text-lg">A training academy for aspiring chatters and a hiring board for OnlyFans management (OFM) agencies. One place to learn the role, prove your skills, and find the right fit.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#waitlist-chatter" className={primary}>I want to learn <Icon name="arrow" className="size-4" /></a>
              <a href="#waitlist-agency" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#d1cbd7] bg-white px-5 py-2 text-sm font-bold hover:border-plum hover:text-plum">I want to hire <Icon name="up" className="size-4" /></a>
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm text-muted"><Icon name="shield" className="size-4 shrink-0" /> Free to join the waitlist. For adults 18+.</p>
          </div>
          <PlatformPreview />
        </section>
        <div className="border-y border-[#e7e3dc] bg-[#f3f0ea]">
          <div className={`${wrap} flex flex-wrap justify-center gap-x-9 gap-y-3 py-[17px] sm:justify-between lg:justify-center lg:gap-x-[80px]`}>
            {[['book', 'Practical training'], ['medal', 'Skill-based assessments'], ['case', 'Agency hiring'], ['shield', '18+ and consent-first']].map(([icon, label]) => (
              <span key={label} className="inline-flex items-center gap-2 text-sm font-bold text-muted"><Icon name={icon} className="size-[18px] text-plum" />{label}</span>
            ))}
          </div>
        </div>
        <section aria-labelledby="paths-title" className={`${wrap} py-14 sm:py-[68px]`}>
          <div className="text-center">
            <p className={`${eyebrow} text-plum`}>The platform</p>
            <h2 id="paths-title" className="mt-3 font-display text-4xl font-extrabold tracking-[-.055em] sm:text-5xl">Two paths. One platform.</h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted">A clearer way into the role for chatters, and a better way to evaluate candidates for agencies.</p>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-2">
            {tracks.map(track => (
              <article key={track.id} id={track.id} className="scroll-mt-8 rounded-[20px] border border-[#e5e0e7] bg-white p-6 sm:p-8">
                <div className={`grid size-12 place-items-center rounded-xl ${track.color}`}><Icon name={track.icon} className="size-6" /></div>
                <p className={`${eyebrow} mt-5 text-muted`}>{track.label}</p>
                <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight">{track.title}</h3>
                <p className="mt-3 text-muted">{track.description}</p>
                <ul className="mt-5 space-y-3 border-t border-[#ebe7ec] pt-5">
                  {track.bullets.map(item => <li key={item} className="flex items-start gap-2.5 text-sm font-semibold"><Icon name="check" className="size-4 shrink-0 text-plum" />{item}</li>)}
                </ul>
                <a href={`#waitlist-${track.audience}`} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-plum hover:underline">{track.cta}<Icon name="arrow" className="size-4" /></a>
              </article>
            ))}
          </div>
        </section>
        <section id="how-it-works" className="scroll-mt-4 border-y border-[#e8dff6] bg-[#f2ecfa]">
          <div className={`${wrap} py-14 sm:py-[68px]`}>
            <p className={`${eyebrow} text-plum`}>How it works</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-[-.055em] sm:text-5xl">From training to hiring</h2>
            <ol className="mt-8 grid gap-5 md:grid-cols-3">
              {steps.map(([title, body], index) => (
                <li key={title} className="rounded-2xl border border-[#e2d5f4] bg-white p-6">
                  <span className="font-mono text-sm font-bold text-plum">0{index + 1}</span>
                  <h3 className="mt-3 font-display text-xl font-extrabold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section id="waitlist" className="scroll-mt-4 bg-ink text-white">
          <div className={`${wrap} py-14 sm:py-[68px]`}>
            <p className={`${eyebrow} text-[#d7c5ff]`}>Early access</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-[-.055em] sm:text-5xl">Join the waitlist</h2>
            <p className="mt-4 max-w-xl text-[#e3dce9]">We’re starting with a small pilot. Leave your email if you’re interested in training or hiring. No payment or account required.</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <WaitlistForm audience="chatter" />
              <WaitlistForm audience="agency" />
            </div>
            <p className="mt-5 text-sm text-[#e3dce9]">We use your email to contact you about the pilot and launch. Your signup is not public.</p>
          </div>
        </section>
        <section id="faq" className={`${wrap} grid gap-7 py-14 sm:py-[68px] md:grid-cols-[.65fr_1fr]`}>
          <div><p className={`${eyebrow} text-plum`}>FAQ</p><h2 className="mt-3 font-display text-4xl font-extrabold tracking-[-.055em]">Good to know</h2></div>
          <div className="border-t border-[#ded9e0]">
            {questions.map(([question, answer]) => (
              <details className="group border-b border-[#ded9e0]" key={question}>
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-bold">{question}<Icon name="down" className="size-5 shrink-0 text-plum group-open:rotate-180" /></summary>
                <p className="pb-5 leading-relaxed text-muted">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer className="border-t border-[#e7e3dc]">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-5`}><Brand /><p className="text-sm text-muted">18+ only. Consent-first. No earnings promises.</p></div>
      </footer>
    </div>
  )
}
