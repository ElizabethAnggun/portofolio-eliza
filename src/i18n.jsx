import { createContext, useContext, useEffect, useState } from 'react'
import { content } from './data/content'

const LangCtx = createContext(null)

export function LanguageProvider({ children }){
  const [lang, setLang] = useState(()=> localStorage.getItem('lang') || 'en')
  useEffect(()=>{ document.documentElement.lang = lang; localStorage.setItem('lang', lang) },[lang])
  return <LangCtx.Provider value={{ lang, setLang, t: content[lang] }}>{children}</LangCtx.Provider>
}

export function useLang(){ return useContext(LangCtx) }
