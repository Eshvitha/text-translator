import { useCallback, useEffect, useMemo, useState } from 'react'

function generate(length: number, pool: string){
  let out = ''
  const cryptoObj = window.crypto || (window as any).msCrypto
  if(cryptoObj && cryptoObj.getRandomValues){
    const arr = new Uint32Array(length)
    cryptoObj.getRandomValues(arr)
    for(let i=0;i<length;i++){
      out += pool[arr[i] % pool.length]
    }
    return out
  }
  for(let i=0;i<length;i++){
    out += pool[Math.floor(Math.random()*pool.length)]
  }
  return out
}

export default function RandomString(){
  const [len, setLen] = useState(16)
  const [useUpper, setUseUpper] = useState(true)
  const [useLower, setUseLower] = useState(true)
  const [useDigits, setUseDigits] = useState(true)
  const [useSymbols, setUseSymbols] = useState(false)
  const [value, setValue] = useState('')

  const pool = useMemo(() => {
    return (useUpper? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ':'') +
           (useLower? 'abcdefghijklmnopqrstuvwxyz':'') +
           (useDigits? '0123456789':'') +
           (useSymbols? '!@#$%^&*()-_=+[]{};:,.<>?/':'')
  }, [useUpper, useLower, useDigits, useSymbols])

  const regenerate = useCallback(() => {
    if(pool.length === 0){
      setValue('Select at least one set')
      return
    }
    setValue(generate(len, pool))
  }, [len, pool])

  useEffect(() => { regenerate() }, [regenerate])

  return (
    <div className="card space-y-4">
      <div className="flex items-center gap-3">
        <label className="font-medium">Length:</label>
        <input type="range" min={4} max={128} value={len} onChange={e=>setLen(parseInt(e.target.value))} />
        <span className="w-10 text-center">{len}</span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        <label className="flex items-center gap-2"><input type="checkbox" checked={useUpper} onChange={e=>setUseUpper(e.target.checked)} /> Uppercase</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={useLower} onChange={e=>setUseLower(e.target.checked)} /> Lowercase</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={useDigits} onChange={e=>setUseDigits(e.target.checked)} /> Digits</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={useSymbols} onChange={e=>setUseSymbols(e.target.checked)} /> Symbols</label>
      </div>
      <div className="bg-gray-100 rounded-xl p-4 font-mono break-all select-all">{value}</div>
      <button className="btn" onClick={regenerate}>Generate Again</button>
    </div>
  )
}
