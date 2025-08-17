import { useCallback, useEffect, useMemo, useState } from 'react'

type Lang = { code: string; name: string }

const LANGS: Lang[] = [
  { code: 'hi', name: 'Hindi' },
  { code: 'te', name: 'Telugu' },
  { code: 'ta', name: 'Tamil' },
  { code: 'bn', name: 'Bengali' },
  { code: 'mr', name: 'Marathi' },
  { code: 'pa', name: 'Punjabi' },
  { code: 'gu', name: 'Gujarati' },
  { code: 'kn', name: 'Kannada' },
  { code: 'ml', name: 'Malayalam' },
  { code: 'ur', name: 'Urdu' },
  { code: 'fr', name: 'French' },
  { code: 'es', name: 'Spanish' },
  { code: 'de', name: 'German' },
]

export default function Translator(){
  const [text, setText] = useState('Hello! How are you?')
  const [to, setTo] = useState('hi')
  const [translated, setTranslated] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const doTranslate = useCallback(async () => {
    setLoading(true); setError(null)
    try {
      // RapidAPI: text-translator2 example endpoint
      // Requires env var: VITE_RAPIDAPI_KEY
      const url = 'https://text-translator2.p.rapidapi.com/translate'
      const body = new URLSearchParams()
      body.append('source_language', 'en')
      body.append('target_language', to)
      body.append('text', text)

      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'content-type': 'application/x-www-form-urlencoded',
          'X-RapidAPI-Key': import.meta.env.VITE_RAPIDAPI_KEY || '',
          'X-RapidAPI-Host': 'text-translator2.p.rapidapi.com',
        },
        body
      })
      if(!res.ok) throw new Error('Network error: ' + res.status)
      const data = await res.json()
      const translatedText = data?.data?.translatedText ?? ''
      setTranslated(translatedText)
    } catch (e:any) {
      setError(e.message || 'Translation failed')
    } finally {
      setLoading(false)
    }
  }, [text, to])

  useEffect(() => {
    // Auto-translate on mount
    doTranslate()
  }, [doTranslate])

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="card">
        <label className="block text-sm font-medium mb-1">English Text</label>
        <textarea
          className="w-full rounded-xl border p-3 h-40 focus:outline-none focus:ring"
          value={text}
          onChange={e=>setText(e.target.value)}
        />
        <div className="mt-3 flex items-center gap-3">
          <select value={to} onChange={e=>setTo(e.target.value)} className="rounded-xl border p-2">
            {LANGS.map(l=> <option key={l.code} value={l.code}>{l.name}</option>)}
          </select>
          <button className="btn" onClick={doTranslate} disabled={loading}>
            {loading ? 'Translating…' : 'Translate'}
          </button>
        </div>
        {error && <p className="text-red-600 mt-3">Error: {error}</p>}
      </div>
      <div className="card">
        <label className="block text-sm font-medium mb-1">Translated</label>
        <textarea className="w-full rounded-xl border p-3 h-40" readOnly value={translated} />
        <p className="text-xs text-gray-500 mt-2">Powered by RapidAPI • Add your key to <code>.env</code> as <code>VITE_RAPIDAPI_KEY=...</code></p>
      </div>
    </div>
  )
}
