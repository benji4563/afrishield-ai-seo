'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { readRefInBrowser } from '@/lib/affiliate';
import {
  BUSINESS_TYPES,
  CAMPAIGN,
  CITIES,
  COPY,
  DIMENSIONS,
  QUESTIONS,
  computeScore,
  fill,
  kindOf,
  type Lang,
} from '@/lib/score';
import { SITE } from '@/lib/site';

/**
 * The visibility score funnel: business + city, 7 scored questions, the score
 * at once (before any form), then the opt-in, then a WhatsApp button with a
 * pre-filled message so the prospect writes first.
 *
 * URL parameters (all optional), for links in outreach and content:
 *   src  where the visit came from: wa, tiktok, fb, ig, yt, email, qr, blog…
 *   l    our lead reference (Google place id) from a personal outreach link
 *   t    business type to preselect (restaurant, coiffure, institut…)
 *   c    city to preselect
 *   n    business name to prefill
 *
 * Links on our own site use `#src=blog`, never `?src=blog`: Google indexed the
 * `?src=blog` address instead of the clean page (found 2026-12-31). Google
 * ignores what follows `#`. Outreach links may keep `?src=`.
 *
 * Funnel steps go to /api/score/event (no personal data); the opt-in goes to
 * /api/contact with a `score` block (HubSpot `message` + Supabase columns).
 */

type Step = 'intro' | 'business' | number | 'result' | 'done';

const FIELD =
  'w-full border border-white/15 bg-white/[0.03] px-4 py-3 text-body text-white placeholder:text-white/30 focus:border-green-300 focus:outline-none';
const LABEL = 'block font-mono text-label uppercase text-white/50';
const PRIMARY =
  'inline-flex min-h-11 items-center justify-center bg-green-300 px-6 font-mono text-label uppercase text-ink transition-colors hover:bg-green-200 disabled:opacity-60';
const GHOST =
  'inline-flex min-h-11 items-center justify-center border border-white/20 px-5 font-mono text-label uppercase text-white/70 hover:border-white/40';

function newId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  // Fallback for old Android browsers: RFC 4122 v4 from Math.random.
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

function clean(value: string | null, max = 80): string {
  return (value ?? '').trim().slice(0, max);
}

function cleanSrc(value: string | null | undefined): string {
  return clean(value ?? null, 30).toLowerCase().replace(/[^a-z0-9-]/g, '');
}

function pushDataLayer(event: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(event);
}

export type ScoreParams = { src?: string; l?: string; t?: string; c?: string; n?: string };

function initialCity(c: string): { city: string; other: string } {
  if (!c) return { city: '', other: '' };
  const known = CITIES.find((x) => x.localeCompare(c, 'fr', { sensitivity: 'base' }) === 0);
  return known ? { city: known, other: '' } : { city: 'other', other: c };
}

export function ScoreQuiz({ lang, params = {} }: { lang: Lang; params?: ScoreParams }) {
  const t = COPY[lang];
  const startType = clean(params.t ?? null, 20);
  const startCity = initialCity(clean(params.c ?? null, 40));
  const [step, setStep] = useState<Step>('intro');
  const [businessType, setBusinessType] = useState(BUSINESS_TYPES.some((b) => b.value === startType) ? startType : '');
  const [city, setCity] = useState(startCity.city);
  const [otherCity, setOtherCity] = useState(startCity.other);
  const [businessName, setBusinessName] = useState(clean(params.n ?? null, 80));
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle');
  const [error, setError] = useState('');
  const [waHref, setWaHref] = useState('');
  const meta = useRef({
    scoreId: '',
    src: cleanSrc(params.src) || 'direct',
    leadRef: clean(params.l ?? null, 120),
  });

  // A random id per visit, made on the client only, then the first event.
  useEffect(() => {
    meta.current.scoreId = newId();
    const hashSrc = cleanSrc(new URLSearchParams(window.location.hash.slice(1)).get('src'));
    if (hashSrc) {
      if (meta.current.src === 'direct') meta.current.src = hashSrc;
      // Next finds no element for this hash and would keep the blog post's scroll position.
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    track('view');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cityName = city === 'other' ? otherCity.trim() : city;
  const kind = kindOf(businessType);
  const typeInfo = BUSINESS_TYPES.find((b) => b.value === businessType);
  const typeSearch = typeInfo?.search[lang] ?? '';
  const result = useMemo(() => computeScore(answers), [answers]);
  const offer = kind === 'food' ? t.offerFood : kind === 'beauty' ? t.offerBeauty : t.offerOther;

  function track(event: string, score?: number) {
    const { scoreId, src, leadRef } = meta.current;
    if (!scoreId) return;
    const body = JSON.stringify({ scoreId, event, src, leadRef: leadRef || undefined, lang, score, campaign: CAMPAIGN });
    try {
      if (navigator.sendBeacon) {
        navigator.sendBeacon('/api/score/event', new Blob([body], { type: 'application/json' }));
        return;
      }
    } catch {
      /* fall through to fetch */
    }
    fetch('/api/score/event', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true }).catch(() => {});
  }

  function begin() {
    track('start');
    pushDataLayer({ event: 'score_start', score_lang: lang, score_src: meta.current.src });
    setStep('business');
  }

  function answer(questionId: string, value: string, index: number) {
    const next = { ...answers, [questionId]: value };
    setAnswers(next);
    if (index + 1 < QUESTIONS.length) {
      setStep(index + 1);
    } else {
      const score = computeScore(next).total;
      track('result', score);
      pushDataLayer({ event: 'score_result', score_value: score, score_lang: lang, score_src: meta.current.src });
      setStep('result');
    }
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (form.get('consent') !== 'on') {
      setStatus('error');
      setError(t.consentRequired);
      return;
    }
    setStatus('sending');
    setError('');
    const name = String(form.get('name') ?? '').trim();
    const company = String(form.get('company') ?? '').trim();
    const whatsapp = String(form.get('whatsapp') ?? '').trim();
    const email = String(form.get('email') ?? '').trim();
    const need = String(form.get('need') ?? '');
    const timing = String(form.get('timing') ?? '');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          company,
          whatsapp,
          email,
          businessType: typeInfo?.label.en ?? businessType,
          source: lang === 'fr' ? 'score' : 'visibility-score',
          ref: readRefInBrowser(),
          score: {
            scoreId: meta.current.scoreId,
            score: result.total,
            answers,
            segment: result.segment,
            src: meta.current.src,
            leadRef: meta.current.leadRef || undefined,
            consent: true,
            lang,
            businessType,
            city: cityName,
            need: need || undefined,
            timing: timing || undefined,
            campaign: CAMPAIGN,
          },
        }),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        setStatus('error');
        setError(body.error ?? t.errorGeneric);
        return;
      }
      track('optin', result.total);
      pushDataLayer({ event: 'generate_lead', form_name: 'visibility_score', score_value: result.total });
      const text = fill(t.waMessage, { city: cityName })
        .replace('{score}', String(result.total))
        .replace('{business}', company || businessName || name);
      setWaHref(`${SITE.whatsapp}?text=${encodeURIComponent(text)}`);
      setStatus('idle');
      setStep('done');
    } catch {
      setStatus('error');
      setError(t.errorGeneric);
    }
  }

  function openWhatsApp() {
    track('whatsapp', result.total);
    pushDataLayer({ event: 'whatsapp_click', cta_location: 'score_result' });
  }

  // ----- screens --------------------------------------------------------------

  if (step === 'intro') {
    return (
      <div>
        <p className="eyebrow-dark">{t.eyebrow}</p>
        <h1 className="h1 mt-6 max-w-[18ch]">{t.h1}</h1>
        <p className="mt-7 max-w-[52ch] text-lead body-dim">{t.lead}</p>
        <button type="button" onClick={begin} className={`${PRIMARY} mt-10`}>
          {t.start}
        </button>
        <p className="mt-6 max-w-[52ch] text-small text-white/40">{t.selfNote}</p>
      </div>
    );
  }

  const totalSteps = QUESTIONS.length + 1;
  const progress = (current: number) => (
    <div className="mb-8">
      <p className="font-mono text-label uppercase text-white/50">
        {t.step} {current} {t.of} {totalSteps}
      </p>
      <div className="mt-3 h-1 w-full bg-white/10" aria-hidden="true">
        <div className="h-1 bg-green-300 transition-all" style={{ width: `${(current / totalSteps) * 100}%` }} />
      </div>
    </div>
  );

  if (step === 'business') {
    const ready = businessType && cityName;
    return (
      <div>
        {progress(1)}
        <h2 className="h2 max-w-[22ch]">{t.q1}</h2>
        <div className="mt-8 space-y-6">
          <fieldset>
            <legend className={LABEL}>{t.q1Type}</legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {BUSINESS_TYPES.map((b) => (
                <button
                  key={b.value}
                  type="button"
                  onClick={() => setBusinessType(b.value)}
                  aria-pressed={businessType === b.value}
                  className={`min-h-11 border px-4 py-3 text-left text-body ${
                    businessType === b.value ? 'border-green-300 bg-green-300/10 text-white' : 'border-white/15 text-white/80 hover:border-white/40'
                  }`}
                >
                  {b.label[lang]}
                </button>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="score-city" className={LABEL}>
              {t.q1City}
            </label>
            <select id="score-city" value={city} onChange={(e) => setCity(e.target.value)} className={`${FIELD} mt-2.5`}>
              <option value="" disabled>
                —
              </option>
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
              <option value="other">{t.q1Other}</option>
            </select>
            {city === 'other' ? (
              <input
                aria-label={t.q1Other}
                value={otherCity}
                onChange={(e) => setOtherCity(e.target.value.slice(0, 40))}
                className={`${FIELD} mt-3`}
              />
            ) : null}
          </div>
          <div>
            <label htmlFor="score-name" className={LABEL}>
              {t.q1Name}
            </label>
            <input
              id="score-name"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value.slice(0, 80))}
              className={`${FIELD} mt-2.5`}
            />
          </div>
        </div>
        <div className="mt-10 flex gap-3">
          <button type="button" onClick={() => setStep('intro')} className={GHOST}>
            {t.back}
          </button>
          <button type="button" disabled={!ready} onClick={() => setStep(0)} className={PRIMARY}>
            {t.next}
          </button>
        </div>
      </div>
    );
  }

  if (typeof step === 'number') {
    const q = QUESTIONS[step];
    return (
      <div>
        {progress(step + 2)}
        <h2 className="h2 max-w-[26ch]">{fill(q.text[lang][kind], { city: cityName, type: typeSearch })}</h2>
        {q.help ? <p className="mt-4 max-w-[52ch] text-small body-dim">{q.help[lang]}</p> : null}
        <div className="mt-8 grid gap-2">
          {q.choices.map((c) => (
            <button
              key={c.value}
              type="button"
              onClick={() => answer(q.id, c.value, step)}
              aria-pressed={answers[q.id] === c.value}
              className={`min-h-12 border px-5 py-3 text-left text-body ${
                answers[q.id] === c.value ? 'border-green-300 bg-green-300/10 text-white' : 'border-white/15 text-white/85 hover:border-white/40'
              }`}
            >
              {c.label[lang]}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setStep(step === 0 ? 'business' : step - 1)} className={`${GHOST} mt-8`}>
          {t.back}
        </button>
      </div>
    );
  }

  const segmentCopy = t.segments[result.segment];
  const vars = { city: cityName, type: typeSearch };

  const resultBlock = (
    <div>
      <p className="eyebrow-dark">{t.resultEyebrow}</p>
      <div className="mt-5 flex items-end gap-4">
        <p className="font-display text-[72px] font-semibold leading-none text-white">{result.total}</p>
        <p className="pb-2 font-mono text-label uppercase text-white/50">/ 100</p>
      </div>
      <p className="mt-3 font-display text-[22px] font-semibold text-green-300">{segmentCopy.title}</p>
      <p className="mt-2 text-small text-white/40">{t.resultSelf}</p>
      <p className="mt-6 max-w-[56ch] text-body body-dim">{fill(segmentCopy.text, vars).replace('{offer}', offer)}</p>

      <ul className="mt-8 space-y-4">
        {DIMENSIONS.map((d) => {
          const value = result.byDimension[d.id];
          return (
            <li key={d.id}>
              <div className="flex justify-between text-small text-white/70">
                <span>{d.label[lang]}</span>
                <span className="font-mono">
                  {value}/{d.max}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 w-full bg-white/10" aria-hidden="true">
                <div className="h-1.5 bg-green-300" style={{ width: `${(value / d.max) * 100}%` }} />
              </div>
            </li>
          );
        })}
      </ul>

      {result.fixes.length ? (
        <>
          <h2 className="mt-10 font-display text-[20px] font-semibold text-white">{t.fixesTitle}</h2>
          <ol className="mt-4 space-y-3">
            {result.fixes.map((q, i) => (
              <li key={q.id} className="flex gap-4 text-body body-dim">
                <span className="font-mono text-green-300">{i + 1}.</span>
                <span>{fill(q.fix[lang][kind], vars)}</span>
              </li>
            ))}
          </ol>
        </>
      ) : null}
      {result.total >= 70 ? <p className="mt-6 text-small text-white/50">{t.shareBadge}</p> : null}
    </div>
  );

  if (step === 'done') {
    return (
      <div>
        {resultBlock}
        <div className="mt-12 border border-green-300/40 bg-green-300/[0.06] p-7">
          <h2 className="font-display text-[22px] font-semibold text-white">{t.doneTitle}</h2>
          <p className="mt-3 max-w-[52ch] text-body body-dim">{t.doneLead}</p>
          <a href={waHref} target="_blank" rel="noreferrer" onClick={openWhatsApp} className={`${PRIMARY} mt-6`}>
            {t.openWhatsApp}
          </a>
        </div>
      </div>
    );
  }

  // step === 'result': score first, then the opt-in.
  return (
    <div>
      {resultBlock}
      <form onSubmit={submit} className="mt-12 space-y-5 border border-white/10 bg-white/[0.02] p-7">
        <h2 className="font-display text-[22px] font-semibold text-white">{t.optinTitle}</h2>
        <p className="max-w-[56ch] text-small body-dim">{t.optinLead}</p>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="score-person" className={LABEL}>
              {t.name}
            </label>
            <input id="score-person" name="name" required autoComplete="name" className={`${FIELD} mt-2.5`} />
          </div>
          <div>
            <label htmlFor="score-company" className={LABEL}>
              {t.business}
            </label>
            <input
              id="score-company"
              name="company"
              required
              defaultValue={businessName}
              autoComplete="organization"
              className={`${FIELD} mt-2.5`}
            />
          </div>
          <div>
            <label htmlFor="score-wa" className={LABEL}>
              {t.whatsapp}
            </label>
            <input
              id="score-wa"
              name="whatsapp"
              type="tel"
              required
              autoComplete="tel"
              placeholder="+237 6…"
              className={`${FIELD} mt-2.5`}
            />
          </div>
          <div>
            <label htmlFor="score-email" className={LABEL}>
              {t.email}
            </label>
            <input id="score-email" name="email" type="email" autoComplete="email" className={`${FIELD} mt-2.5`} />
          </div>
        </div>
        <fieldset>
          <legend className={LABEL}>{t.needLabel}</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {(Object.keys(t.needs) as (keyof typeof t.needs)[]).map((k) => (
              <label key={k} className="flex min-h-11 items-center gap-3 border border-white/15 px-4 text-small text-white/80">
                <input type="radio" name="need" value={k} className="accent-green-300" />
                {t.needs[k]}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className={LABEL}>{t.timingLabel}</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {(Object.keys(t.timings) as (keyof typeof t.timings)[]).map((k) => (
              <label key={k} className="flex min-h-11 items-center gap-3 border border-white/15 px-4 text-small text-white/80">
                <input type="radio" name="timing" value={k} className="accent-green-300" />
                {t.timings[k]}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="flex items-start gap-3 text-small text-white/70">
          <input type="checkbox" name="consent" className="mt-1 accent-green-300" />
          <span>{t.consent}</span>
        </label>
        {status === 'error' ? (
          <p role="alert" className="border border-white/20 bg-white/[0.04] p-4 text-small text-white">
            {error}{' '}
            <a href={SITE.whatsapp} target="_blank" rel="noreferrer" className="text-green-300 underline underline-offset-4">
              WhatsApp
            </a>
          </p>
        ) : null}
        <button type="submit" disabled={status === 'sending'} className={PRIMARY}>
          {status === 'sending' ? t.sending : t.submit}
        </button>
        <p className="text-small text-white/40">{t.privacy}</p>
      </form>
      <button
        type="button"
        onClick={() => {
          setAnswers({});
          setStep('business');
        }}
        className={`${GHOST} mt-6`}
      >
        {t.retake}
      </button>
    </div>
  );
}
