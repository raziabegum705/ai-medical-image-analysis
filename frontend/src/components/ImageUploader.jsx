import { useState, useRef } from 'react'

export default function ImageUploader({ onAnalyze, loading }) {
  const [preview, setPreview] = useState(null)
  const [file, setFile] = useState(null)
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef()

  const handleFile = (f) => {
    if (!f || !f.type.startsWith('image/')) return
    setFile(f)
    setPreview(URL.createObjectURL(f))
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    handleFile(e.dataTransfer.files[0])
  }

  const reset = () => {
    setFile(null)
    setPreview(null)
    inputRef.current.value = ''
  }

  return (
    <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
      <h2 className="text-lg font-semibold mb-4 text-gray-200">
        📤 Upload Chest X-Ray
      </h2>

      {!preview ? (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current.click()}
          className={`border-2 border-dashed rounded-xl h-52 flex flex-col items-center 
            justify-center cursor-pointer transition-colors
            ${dragging ? 'border-blue-400 bg-blue-900/20' : 'border-gray-700 hover:border-gray-500'}`}
        >
          <div className="text-4xl mb-3">🩻</div>
          <p className="text-gray-400 text-sm">Drag & drop or click to upload</p>
          <p className="text-gray-600 text-xs mt-1">JPEG, PNG supported</p>
        </div>
      ) : (
        <div className="relative">
          <img src={preview} alt="X-Ray preview"
            className="w-full h-52 object-cover rounded-xl" />
          <button onClick={reset}
            className="absolute top-2 right-2 bg-gray-900 rounded-full w-7 h-7
              flex items-center justify-center text-gray-400 hover:text-white">
            ✕
          </button>
        </div>
      )}

      <input ref={inputRef} type="file" accept="image/*"
        className="hidden" onChange={(e) => handleFile(e.target.files[0])} />

      {file && (
        <p className="text-xs text-gray-500 mt-2 truncate">📁 {file.name}</p>
      )}

      <button
        onClick={() => onAnalyze(file)}
        disabled={!file || loading}
        className="mt-4 w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-40
          disabled:cursor-not-allowed py-3 rounded-xl font-semibold transition-colors"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
            </svg>
            Analyzing...
          </span>
        ) : '🔬 Analyze X-Ray'}
      </button>
    </div>
  )
}
