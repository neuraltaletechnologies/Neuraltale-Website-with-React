'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'
import { useEmailForm, validateContactForm } from '@/hooks/useEmailForm'

const contactInput = 'block w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-base text-corporate-primary placeholder:text-slate-500 focus:border-corporate-primary focus:ring-corporate-primary'

export default function ContactForm() {
  const { isSubmitting, isSuccess, error, submitForm, resetForm } = useEmailForm()
  const [validationErrors, setValidationErrors] = useState<string[]>([])

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return

    const fields = new FormData(event.currentTarget)
    const inquiry = {
      name: String(fields.get('name') ?? '').trim(),
      email: String(fields.get('email') ?? '').trim(),
      company: String(fields.get('company') ?? '').trim(),
      subject: String(fields.get('subject') ?? '').trim(),
      message: String(fields.get('message') ?? '').trim(),
    }

    const errors = validateContactForm(inquiry)
    setValidationErrors(errors)
    if (errors.length === 0) await submitForm(inquiry, 'contact')
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="site-section scroll-mt-[4.5rem] bg-corporate-primary text-white">
      <div className="site-container grid gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
        <div className="lg:pt-5">
          <p className="section-label text-corporate-gold">Contact</p>
          <h2 id="contact-title" className="section-title max-w-[12em] text-white">Let’s discuss your project</h2>
          <p className="mt-5 max-w-sm leading-7 text-slate-200">
            Tell us what you need and where you’re in the process. We’ll follow up to discuss how we can help.
          </p>
          <address className="mt-7 space-y-3 border-t border-white/20 pt-6 text-sm not-italic">
            <a href="mailto:helpdesk@neuraltale.com" className="flex w-fit items-center gap-3 hover:underline">
              <Mail size={18} className="text-corporate-gold" aria-hidden="true" /> helpdesk@neuraltale.com
            </a>
            <a href="tel:+255653520829" className="flex w-fit items-center gap-3 hover:underline">
              <Phone size={18} className="text-corporate-gold" aria-hidden="true" /> +255 653 520 829
            </a>
            <Link href="/location" className="flex w-fit items-center gap-3 hover:underline">
              <MapPin size={18} className="text-corporate-gold" aria-hidden="true" /> Dar es Salaam, Tanzania
            </Link>
          </address>
        </div>

        <div className="rounded-[28px] bg-white p-5 text-corporate-primary sm:p-8">
          {isSuccess ? (
            <>
              <div role="status">
                <CheckCircle2 size={28} className="mb-4 text-emerald-700" aria-hidden="true" />
                <h3 className="text-xl font-semibold">Message sent</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">Thanks for getting in touch. The Neuraltale team will reply by email.</p>
              </div>
              <button type="button" onClick={resetForm} className="site-text-link mt-4">Send another inquiry <ArrowRight size={17} aria-hidden="true" /></button>
            </>
          ) : (
            <form method="post" onSubmit={onSubmit}>
              <h3 className="mb-5 text-xl font-semibold tracking-tight">Send an inquiry</h3>
              {validationErrors.length > 0 && (
                <ul role="alert" className="mb-4 list-disc rounded-md bg-red-50 p-3 pl-8 text-sm leading-6 text-red-900">
                  {validationErrors.map((message) => <li key={message}>{message}</li>)}
                </ul>
              )}
              {error && validationErrors.length === 0 && (
                <p role="alert" className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-900">
                  Your message could not be sent. Please try again or <a className="underline" href="mailto:juliusntale30@gmail.com">email us directly</a>.
                </p>
              )}
              <fieldset disabled={isSubmitting} className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1.5 text-sm font-medium">
                  <span>Full name</span>
                  <input name="name" autoComplete="name" required className={contactInput} />
                </label>
                <label className="space-y-1.5 text-sm font-medium">
                  <span>Email address</span>
                  <input name="email" type="email" autoComplete="email" required className={contactInput} />
                </label>
                <label className="space-y-1.5 text-sm font-medium">
                  <span>Company <span className="font-normal text-slate-500">(optional)</span></span>
                  <input name="company" autoComplete="organization" className={contactInput} />
                </label>
                <label className="space-y-1.5 text-sm font-medium">
                  <span>Subject</span>
                  <input name="subject" required className={contactInput} />
                </label>
                <label className="space-y-1.5 text-sm font-medium sm:col-span-2">
                  <span>How can we help?</span>
                  <textarea name="message" rows={4} required className={contactInput} />
                </label>
                <button type="submit" className="inline-flex min-h-11 w-fit items-center gap-3 rounded-full bg-corporate-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-corporate-ocean disabled:opacity-60 sm:col-span-2">
                  {isSubmitting ? 'Sending…' : 'Send message'} <ArrowRight size={17} aria-hidden="true" />
                </button>
              </fieldset>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
