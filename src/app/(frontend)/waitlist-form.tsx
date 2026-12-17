'use client'

import { useActionState, useState } from 'react'
import { joinWaitlist } from './waitlist-action'

export default function WaitlistForm({ audience }: { audience: 'chatter' | 'agency' }) {
  const [result, action, pending] = useActionState<Awaited<ReturnType<typeof joinWaitlist>>, FormData>(
    joinWaitlist, { status: 'idle', message: '' },
  )
  const [email, setEmail] = useState('')
  const [confirmedAdult, setConfirmedAdult] = useState(false)
  const chatter = audience === 'chatter'
  return (
    <form id={`waitlist-${audience}`} aria-labelledby={`title-${audience}`} action={action} className="scroll-mt-8 rounded-2xl bg-white p-6 text-ink sm:p-8">
      <input type="hidden" name="audience" value={audience} />
      <h3 id={`title-${audience}`} className="font-display text-2xl font-bold">{chatter ? 'I want to become a chatter' : 'I’m hiring for an agency'}</h3>
      <p className="mt-2 text-muted">{chatter ? 'Get updates on the first training cohort.' : 'Get updates and help shape the hiring board.'}</p>
      <label htmlFor={`email-${audience}`} className="mt-6 block text-sm font-bold">Email address</label>
      <input id={`email-${audience}`} name="email" type="email" autoComplete="email" maxLength={254} required value={email} onChange={event => setEmail(event.target.value)} readOnly={pending || result.status === 'success'} placeholder={chatter ? 'you@example.com' : 'you@agency.com'} className="mt-2 min-h-12 w-full rounded-lg border border-[#bcb9b1] px-3 placeholder:text-muted" />
      <label className="mt-2 flex min-h-11 w-fit cursor-pointer items-center gap-3 text-sm text-ink">
        <input type="checkbox" name="confirmedAdult" value="yes" required checked={confirmedAdult} onChange={event => setConfirmedAdult(event.target.checked)} disabled={pending || result.status === 'success'} className="size-5 accent-plum" />
        I confirm that I am 18 or older.
      </label>
      <button disabled={pending || result.status === 'success'} className="mt-2 min-h-12 w-full cursor-pointer rounded-lg bg-ink px-4 py-2 font-bold text-white hover:bg-plum disabled:cursor-default">
        {pending ? 'Joining…' : result.status === 'success' ? 'Signup saved' : 'Join the waitlist'}
      </button>
      <div aria-live="polite">
        {result.message && <p className={`mt-3 text-sm font-semibold ${result.status === 'error' ? 'text-[#9b2428]' : 'text-[#235944]'}`}>{result.message}</p>}
      </div>
    </form>
  )
}
