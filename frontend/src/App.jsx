import { useState } from 'react'
import ImageUploader from './components/ImageUploader'
import ResultCard from './components/ResultCard'
import Header from './components/Header'
import InfoCards from './components/InfoCards'

export default function App() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [apiStatus, setApiStatus] = useState('checking')

  // Check API health on load
  useState(() => {
    fetch('http://localhost:8000/health')
      .then(r => r.json())
      .then(d => setApiStatus(d.model_ready ? 'online' : 'no-model'))
      .catch(() => setApiStatus('offline'))
  }, [])

  const handleAnalyze = async (file) => {
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const form = new FormData()
      form.append('file', file)
      const res = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        body: form
      })
      if (!res.ok) throw new Error(`Server error: ${res.status}`)
      const data = await res.json()
      setResult(data)
    } catch (e) {
      setError(e.message || 'Failed to connect to backend')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Header apiStatus={apiStatus} />
      <main className="max-w-5xl mx-auto px-4 py-8">
        <InfoCards />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <ImageUploader onAnalyze={handleAnalyze} loading={loading} />
          <ResultCard result={result} loading={loading} error={error} />
        </div>
      </main>
      <footer className="text-center text-gray-600 text-sm py-6 mt-8">
        ⚕️ For educational purposes only. Not a substitute for medical advice.
      </footer>
    </div>
  )
}
