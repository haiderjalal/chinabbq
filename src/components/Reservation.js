'use client';

import { useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const emptyForm = { name: '', phone: '', date: '', time: '19:00', guests: '2', notes: '' };

export default function Reservation() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState('idle'); // idle | sending | done | error

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    // Demo mode: no Supabase keys set, so nothing is stored.
    if (!isSupabaseConfigured) {
      await new Promise((r) => setTimeout(r, 800));
      setStatus('done');
      setForm(emptyForm);
      return;
    }

    const { error } = await supabase.from('reservations').insert({
      name: form.name,
      phone: form.phone,
      reservation_date: form.date,
      reservation_time: form.time,
      guests: Number(form.guests),
      notes: form.notes || null,
    });

    if (error) {
      setStatus('error');
      return;
    }
    setStatus('done');
    setForm(emptyForm);
  };

  return (
    <section id="reserve" className="relative overflow-hidden bg-smoke-950 py-24 text-white">
      <div className="absolute -right-40 top-0 h-[32rem] w-[32rem] rounded-full bg-ember-600/20 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="eyebrow text-ember-400">Reservations</p>
          <h2 className="section-heading mt-3 text-white">Book your table</h2>
          <p className="mt-6 max-w-md text-lg leading-[1.6] text-smoke-200">
            Planning a family dinner or a group night out? Send us your details and we will confirm your table.
          </p>
          {!isSupabaseConfigured && (
            <p className="mt-6 text-xs text-smoke-400">
              Demo mode: connect Supabase (see README) to store reservations.
            </p>
          )}
        </div>

        <form onSubmit={submit} className="space-y-4 rounded-sm border border-smoke-800 bg-smoke-900/60 p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm text-smoke-200">
              Name
              <input required className="field-input mt-1" value={form.name} onChange={set('name')} placeholder="Your name" />
            </label>
            <label className="block text-sm text-smoke-200">
              Phone
              <input
                required
                type="tel"
                className="field-input mt-1"
                value={form.phone}
                onChange={set('phone')}
                placeholder="03XX XXXXXXX"
              />
            </label>
            <label className="block text-sm text-smoke-200">
              Date
              <input required type="date" className="field-input mt-1" value={form.date} onChange={set('date')} />
            </label>
            <label className="block text-sm text-smoke-200">
              Time
              <input required type="time" className="field-input mt-1" value={form.time} onChange={set('time')} />
            </label>
            <label className="block text-sm text-smoke-200">
              Guests
              <select className="field-input mt-1" value={form.guests} onChange={set('guests')}>
                {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
                <option value="13">13+</option>
              </select>
            </label>
          </div>
          <label className="block text-sm text-smoke-200">
            Notes (optional)
            <textarea rows={3} className="field-input mt-1" value={form.notes} onChange={set('notes')} placeholder="Allergies, seating, occasion" />
          </label>

          <button type="submit" disabled={status === 'sending'} className="btn-primary w-full">
            {status === 'sending' ? <span className="animate-pulse">Sending…</span> : 'Request reservation'}
          </button>

          {status === 'done' && (
            <p className="text-sm text-emerald-300">Thank you! We have received your request and will confirm shortly.</p>
          )}
          {status === 'error' && (
            <p className="text-sm text-ember-300">Could not save your request. Please call us instead.</p>
          )}
        </form>
      </div>
    </section>
  );
}
