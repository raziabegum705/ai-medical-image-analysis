const cards = [
  { icon: '🧠', title: 'MobileNetV2', desc: 'Transfer learning from ImageNet' },
  { icon: '📊', title: '95%+ Accuracy', desc: 'Trained on 5,000+ X-Ray images' },
  { icon: '⚡', title: 'Real-time', desc: 'Results in under 1 second' },
  { icon: '🔬', title: 'Binary Classification', desc: 'Normal vs Pneumonia' },
]

export default function InfoCards() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {cards.map((c, i) => (
        <div key={i} className="bg-gray-900 rounded-xl p-4 border border-gray-800 text-center">
          <div className="text-2xl mb-2">{c.icon}</div>
          <div className="font-semibold text-sm text-blue-300">{c.title}</div>
          <div className="text-xs text-gray-500 mt-1">{c.desc}</div>
        </div>
      ))}
    </div>
  )
}
