export default function Header({ apiStatus }) {
  const statusColor = {
    online: 'bg-green-500',
    offline: 'bg-red-500',
    'no-model': 'bg-yellow-500',
    checking: 'bg-gray-500'
  }
  const statusText = {
    online: 'API Online',
    offline: 'API Offline',
    'no-model': 'Model Not Loaded',
    checking: 'Checking...'
  }

  return (
    <header className="bg-gray-900 border-b border-gray-800 px-6 py-4">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-blue-400">
            🏥 AI Medical Image Analysis
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Chest X-Ray Pneumonia Detection · MobileNetV2 · FastAPI · React
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${statusColor[apiStatus]} animate-pulse`}></span>
          <span className="text-sm text-gray-300">{statusText[apiStatus]}</span>
        </div>
      </div>
    </header>
  )
}
