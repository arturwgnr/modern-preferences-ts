import { useState, useEffect } from 'react'
import './App.css'

type Theme = "default" | "light" | "dark"
type Lang = "en" | "pt" | "ja"
type LanguagePack = Record<Lang, { title: string; subtitle: string }>


const languagePack: LanguagePack = {
  en: { title: "Mr. Wagner", subtitle: "You’ve already won!" },
  pt: { title: "Artur Wagner", subtitle: "Você já venceu!" },
  ja: { title: "日本語", subtitle: "あなたはもう勝っている!" }
}

function App() {
  const [language, setLanguage] = useState<Lang>('en')
  const [theme, setTheme] = useState<Theme>('default')

  useEffect(() => {
    document.body.classList.remove("light", "dark", "default")
    document.body.classList.add(theme)
  }, [theme])

  return (
    <div className="app-container">
      <div className="card">
        <h1 className="title">{languagePack[language].title}</h1>
        <h2 className="subtitle">{languagePack[language].subtitle}</h2>

        <div className="selectors">
          <label>
            🌐 Language
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Lang)}
            >
              <option value="en">English</option>
              <option value="pt">Português</option>
              <option value="ja">日本語</option>
            </select>
          </label>

          <label>
            🎨 Theme
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value as Theme)}
            >
              <option value="default">Default</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </label>
        </div>
      </div>
    </div>
  )
}

export default App
