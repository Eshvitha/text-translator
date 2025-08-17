export default function Home(){
  return (
    <section className="grid md:grid-cols-2 gap-6">
      <div className="card">
        <h2 className="text-2xl font-semibold mb-2">Text Translator</h2>
        <p className="text-gray-600 mb-4">Convert English text to your favourite language using RapidAPI.</p>
        <a href="/translator" className="btn">Open Translator</a>
      </div>
      <div className="card">
        <h2 className="text-2xl font-semibold mb-2">Random String Generator</h2>
        <p className="text-gray-600 mb-4">Generate secure random strings with controllable length and character sets.</p>
        <a href="/random" className="btn">Open Generator</a>
      </div>
    </section>
  )
}