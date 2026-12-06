import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { T, X } from './data'

const A: Record<string, string[]> = { ...T, ...X }
type Ctx = { i: 0 | 1; set: (l: 'en' | 'ar') => void }
const C = createContext<Ctx>(null!)
export const useL = () => useContext(C)
export const useT = () => { const { i } = useL(); return (k: string) => (A[k] ?? [k, k])[i] }

export function LangProvider({ children }: { children: ReactNode }) {
  const [l, setL] = useState<'en' | 'ar'>(() => { try { return (localStorage.getItem('lang') as 'en' | 'ar') || 'en' } catch { return 'en' } })
  useEffect(() => {
    document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr'
    try { localStorage.setItem('lang', l) } catch {}
  }, [l])
  return <C.Provider value={{ i: l === 'en' ? 0 : 1, set: setL }}>{children}</C.Provider>
}

// BACKEND HOOK: set VITE_FORM_ENDPOINT (e.g. a Google Apps Script web app writing to Sheets).
// Without it the form runs in honest DEMO mode and nothing is sent.
export async function submitForm(kind: string, data: Record<string, unknown>) {
  const url = import.meta.env.VITE_FORM_ENDPOINT as string | undefined
  if (!url) return { demo: true }
  const clean: Record<string, string> = {}
  const files: Record<string, { name: string; type: string; base64: string }[]> = {}
  for (const [key, value] of Object.entries(data)) {
    if (typeof value === 'string') clean[key] = value
    else if (Array.isArray(value) && value.every(item => item instanceof File)) {
      files[key] = await Promise.all(value.map(async (file: File) => {
        const encoded = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader()
          reader.onload = () => resolve(String(reader.result).split(',')[1] || '')
          reader.onerror = () => reject(new Error('Could not read selected file'))
          reader.readAsDataURL(file)
        })
        return { name: file.name, type: file.type || 'application/octet-stream', base64: encoded }
      }))
    }
  }
  const r = await fetch(url, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ kind, ...clean, files }) })
  if (r.type !== 'opaque' && !r.ok) throw new Error('submit failed')
  return { demo: false }
}

export type Field = { n: string; l: string[]; t?: string; o?: string[]; req?: boolean; full?: boolean }

export function Form({ kind, fields }: { kind: string; fields: Field[] }) {
  const { i } = useL(); const t = useT()
  const [err, setErr] = useState<Record<string, string>>({})
  const [res, setRes] = useState<string>('')
  const [busy, setBusy] = useState(false)
  const hasFile = fields.some(f => f.t === 'file')
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const fm = e.currentTarget; const d = new FormData(fm); const E: Record<string, string> = {}
    let totalBytes = 0
    fields.forEach(f => {
      if (f.t === 'file') {
        const selected = d.getAll(f.n).filter((item): item is File => item instanceof File && item.size > 0)
        totalBytes += selected.reduce((sum, file) => sum + file.size, 0)
        if (selected.some(file => file.size > 5 * 1024 * 1024)) E[f.n] = i === 0 ? 'Each file must be 5 MB or smaller.' : 'يجب ألا يتجاوز حجم الملف الواحد 5 ميجابايت.'
        if (selected.some(file => !/\.(pdf|doc|docx|png|jpe?g)$/i.test(file.name))) E[f.n] = i === 0 ? 'Use PDF, DOC, DOCX, JPG or PNG files.' : 'استخدمي ملفات PDF أو DOC أو DOCX أو JPG أو PNG.'
        return
      }
      const v = String(d.get(f.n) || '').trim()
      if (f.req && !v) E[f.n] = t('req')
      else if (f.t === 'email' && v && !/^\S+@\S+\.\S+$/.test(v)) E[f.n] = t('badm')
      else if (f.t === 'tel' && v && v.replace(/\D/g, '').length < 8) E[f.n] = t('badp')
    })
    if (totalBytes > 8 * 1024 * 1024) E._total = i === 0 ? 'Please keep all attachments under 8 MB total.' : 'اجعلي إجمالي حجم المرفقات أقل من 8 ميجابايت.'
    setErr(E); if (Object.keys(E).length) return
    const payload: Record<string, unknown> = {}
    fields.forEach(f => { payload[f.n] = f.t === 'file' ? d.getAll(f.n).filter((item): item is File => item instanceof File && item.size > 0) : String(d.get(f.n) || '') })
    setBusy(true)
    try { const r = await submitForm(kind, payload); setRes(r.demo ? t('okm') : t('ok2')); fm.reset() }
    catch { setRes('Error — please try again / حدث خطأ، حاول مجددًا') }
    finally { setBusy(false) }
  }
  return (
    <form onSubmit={onSubmit} noValidate>
      {fields.map(f => (
        <label key={f.n} className={f.full ? 'full' : ''}>
          {f.l[i]} {f.req && <em>*</em>}
          {f.o ? <select name={f.n} className={err[f.n] ? 'bad' : ''}><option value=""></option>{f.o.map(o => <option key={o}>{o}</option>)}</select>
            : f.t === 'area' ? <textarea name={f.n} rows={3} />
            : <input name={f.n} type={f.t || 'text'} multiple={f.t === 'file'} accept={f.t === 'file' ? '.pdf,.doc,.docx,.jpg,.jpeg,.png' : undefined} className={err[f.n] ? 'bad' : ''} />}
          <span className="err">{err[f.n]}</span>
        </label>
      ))}
      {hasFile && <p className="full">{i === 0 ? 'Attachments are saved to SUMMIT Academy Google Drive. Up to 5 MB per file and 8 MB total.' : 'سيتم حفظ المرفقات على Google Drive الخاص بأكاديمية SUMMIT. الحد الأقصى 5 ميجابايت للملف و8 ميجابايت للإجمالي.'}</p>}
      {err._total && <p className="full err">{err._total}</p>}
      <div className="full"><button className="btn" type="submit" disabled={busy}>{busy ? (i === 0 ? 'Sending…' : 'جارٍ الإرسال…') : t('send')}</button></div>
      {res && <div className="full" id="ok" style={{ display: 'block' }} role="status">{res}</div>}
    </form>
  )
}
