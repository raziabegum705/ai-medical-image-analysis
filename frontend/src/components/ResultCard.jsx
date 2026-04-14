export default function ResultCard({ result, loading, error }) {
  if (loading) return (
    <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 flex items-center justify-center h-full">
      <div className="text-center">
        <div className="text-4xl mb-4 animate-pulse">🔬</div>
        <p className="text-gray-400">AI is analyzing the X-Ray...</p>
        <p className="text-gray-600 text-sm mt-1">This takes a moment</p>
      </div>
    </div>
  )

  if (error) return (
    <div className="bg-gray-900 rounded-2xl p-6 border border-red-800">
      <div className="text-center">
        <div className="text-4xl mb-3">❌</div>
        <p className="text-red-400 font-semibold">Connection Error</p>
        <p className="text-gray-500 text-sm mt-2">{error}</p>
        <p className="text-gray-600 text-xs mt-3">
          Make sure the backend is running:<br/>
          <code className="bg-gray-800 px-2 py-1 rounded text-blue-300">
            uvicorn app:app --reload --port 8000
          </code>
        </p>
      </div>
    </div>
  )

  if (!result) return (
    <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 flex items-center justify-center">
      <div className="text-center">
        <div className="text-4xl mb-3">📋</div>
        <p className="text-gray-500">Upload an X-Ray image to see AI analysis results</p>
      </div>
    </div>
  )

  const isPneumonia = result.prediction === 'PNEUMONIA'
  const riskColors = { HIGH: 'text-red-400', MEDIUM: 'text-yellow-400', LOW: 'text-green-400' }

  return (
    <div className={`bg-gray-900 rounded-2xl p-6 border ${
      isPneumonia ? 'border-red-700' : 'border-green-700'}`}>
      <h2 className="text-lg font-semibold mb-4 text-gray-200">📊 Analysis Result</h2>

      {/* Main result */}
      <div className={`rounded-xl p-5 text-center mb-4 ${
        isPneumonia ? 'bg-red-900/30' : 'bg-green-900/30'}`}>
        <div className="text-4xl mb-2">{isPneumonia ? '⚠️' : '✅'}</div>
        <div className={`text-2xl font-bold ${isPneumonia ? 'text-red-400' : 'text-green-400'}`}>
          {result.prediction}
        </div>
        <div className="text-gray-300 text-sm mt-2">{result.message}</div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-gray-800 rounded-xl p-3 text-center">
          <div className="text-xl font-bold text-blue-400">{result.confidence}%</div>
          <div className="text-xs text-gray-500 mt-1">Confidence</div>
        </div>
        <div className="bg-gray-800 rounded-xl p-3 text-center">
          <div className={`text-xl font-bold ${riskColors[result.risk_level]}`}>
            {result.risk_level}
          </div>
          <div className="text-xs text-gray-500 mt-1">Risk Level</div>
        </div>
      </div>

      {/* Confidence bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Confidence Score</span>
          <span>{result.confidence}%</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all ${
              isPneumonia ? 'bg-red-500' : 'bg-green-500'}`}
            style={{ width: `${result.confidence}%` }}
          />
        </div>
      </div>

      {/* Recommendation */}
      <div className="bg-gray-800 rounded-xl p-3">
        <p className="text-xs text-gray-400">💡 Recommendation</p>
        <p className="text-sm text-gray-200 mt-1">{result.recommendation}</p>
      </div>

      {/* Inference time */}
      <p className="text-xs text-gray-600 mt-3 text-right">
        ⚡ Processed in {result.inference_time_ms}ms
      </p>

      <p className="text-xs text-gray-600 mt-1 text-center">
        ⚕️ This is AI-generated. Always consult a doctor.
      </p>
    </div>
  )
}
