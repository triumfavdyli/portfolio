import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Linkedin, Loader2, Mail, Send } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { Reveal, SectionHeading } from './shared';
import emailjs from '@emailjs/browser';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');

 async function handleSubmit(event: FormEvent<HTMLFormElement>) {
   event.preventDefault();
   if (status === 'sending') return;

   const form = event.currentTarget;
   const data = new FormData(form);
   const name = String(data.get('name') ?? '').trim();
   const email = String(data.get('email') ?? '').trim();
   const subject = String(data.get('subject') ?? '').trim();
   const message = String(data.get('message') ?? '').trim();

   if (!name || !email || !message) {
     setStatus('error');
     return;
   }

   setStatus('sending');

   try {
     await emailjs.send(
       import.meta.env.VITE_EMAILJS_SERVICE_ID,
       import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
       { name, email, subject, message },
       { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
     );
     setStatus('sent');
     form.reset();
   } catch (err) {
     console.error('EmailJS error:', err);
     setStatus('error');
   }
 }

  return (
    <section id="contact" className="section-border relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-30%] left-1/2 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-accent/[0.05] blur-[120px]"
      />
      <div className="container-px relative mx-auto max-w-6xl py-24 md:py-36">
        <SectionHeading index="05" title="Contact" />

        <div className="mt-14 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-display text-display-md text-ink-100 text-balance">
                Let's build something that works.
              </p>
              <p className="mt-6 max-w-md text-base leading-relaxed text-ink-400">
                I'm open to full stack roles and interesting projects. If you
                think we could work together, send a message — I read everything
                and reply to serious inquiries.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 flex flex-col gap-4">
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center justify-between rounded-xl border border-ink-800/80 bg-ink-900/40 px-5 py-4 transition-colors duration-200 hover:border-accent/40"
                >
                  <span className="flex items-center gap-3 text-sm text-ink-200">
                    <Github
                      size={17}
                      className="text-ink-400 group-hover:text-accent"
                    />
                    GitHub
                  </span>
                  <ArrowUpRight
                    size={15}
                    className="text-ink-500 group-hover:text-accent"
                  />
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center justify-between rounded-xl border border-ink-800/80 bg-ink-900/40 px-5 py-4 transition-colors duration-200 hover:border-accent/40"
                >
                  <span className="flex items-center gap-3 text-sm text-ink-200">
                    <Linkedin
                      size={17}
                      className="text-ink-400 group-hover:text-accent"
                    />
                    LinkedIn
                  </span>
                  <ArrowUpRight
                    size={15}
                    className="text-ink-500 group-hover:text-accent"
                  />
                </a>
                <div className="flex items-center justify-between rounded-xl border border-ink-800/80 bg-ink-900/40 px-5 py-4">
                  <span className="flex items-center gap-3 text-sm text-ink-200">
                    <Mail size={17} className="text-ink-400" />
                    Email
                  </span>
                  <span className="font-mono text-xs text-ink-500">
                    On request
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-ink-800/80 bg-ink-900/40 p-8 md:p-10">
                {status === 'sent' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35 }}
                    className="flex min-h-[24rem] flex-col items-center justify-center text-center"
                  >
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-success/40 bg-success/10">
                      <CheckCircle2 size={26} className="text-success" />
                    </span>
                    <h3 className="mt-6 font-display text-2xl font-medium text-ink-100">
                      Message sent
                    </h3>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-400">
                      Thanks for reaching out — your message is in. I'll get
                      back to you as soon as I can.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="mt-8 rounded-full border border-ink-600 px-5 py-2.5 text-sm text-ink-100 transition-colors hover:border-accent hover:text-accent"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate={false}
                    className="flex flex-col gap-6"
                  >
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="name"
                          className="font-mono text-xs uppercase tracking-wider text-ink-400"
                        >
                          Name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Your name"
                          className="rounded-xl border border-ink-700 bg-ink-950/60 px-4 py-3 text-sm text-ink-100 placeholder:text-ink-500 transition-colors focus:border-accent/60"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="email"
                          className="font-mono text-xs uppercase tracking-wider text-ink-400"
                        >
                          Email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="you@example.com"
                          className="rounded-xl border border-ink-700 bg-ink-950/60 px-4 py-3 text-sm text-ink-100 placeholder:text-ink-500 transition-colors focus:border-accent/60"
                        />
                      </div>
                    </div>

                    
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="subject"
                        className="font-mono text-xs uppercase tracking-wider text-ink-400"
                      >
                        Subject
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        placeholder="What is this about?"
                        className="rounded-xl border border-ink-700 bg-ink-950/60 px-4 py-3 text-sm text-ink-100 placeholder:text-ink-500 transition-colors focus:border-accent/60"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="message"
                        className="font-mono text-xs uppercase tracking-wider text-ink-400"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={6}
                        placeholder="Tell me about the role or project..."
                        className="resize-none rounded-xl border border-ink-700 bg-ink-950/60 px-4 py-3 text-sm text-ink-100 placeholder:text-ink-500 transition-colors focus:border-accent/60"
                      />
                    </div>

                    {status === 'error' && (
                      <p role="alert" className="text-sm text-error">
                        Something went wrong sending your message. Please check
                        your input and try again.
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-ink-950 transition-all duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                    >
                      {status === 'sending' ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send message
                          <Send
                            size={15}
                            className="transition-transform duration-200 group-hover:translate-x-0.5"
                          />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
