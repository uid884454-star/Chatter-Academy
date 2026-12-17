'use server'

import config from '@payload-config'
import { getPayload, ValidationError } from 'payload'

type Result = { status: 'idle' | 'success' | 'error'; message: string }

export async function joinWaitlist(_previous: Result, form: FormData): Promise<Result> {
  const audience = form.get('audience')
  const rawEmail = form.get('email')
  const email = typeof rawEmail === 'string' ? rawEmail.trim().toLowerCase() : ''
  if (audience !== 'chatter' && audience !== 'agency') {
    return { status: 'error', message: 'Choose a waitlist and try again.' }
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: 'error', message: 'Enter a valid email address.' }
  }
  if (form.get('confirmedAdult') !== 'yes') {
    return { status: 'error', message: 'Confirm that you are 18 or older to join.' }
  }
  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'waitlist',
      overrideAccess: false,
      context: { waitlistForm: true },
      data: { audience, email, confirmedAdult: true },
    })
    return { status: 'success', message: 'You’re on the list. Thanks for helping shape the launch!' }
  } catch (error) {
    if (error instanceof ValidationError) {
      return { status: 'error', message: 'Check your email address. If you’ve already joined this list, there’s no need to sign up again.' }
    }
    return { status: 'error', message: 'We couldn’t save your signup right now. If you’ve already joined, you don’t need to sign up again.' }
  }
}
