import { useState } from 'react'
import { ingestDoc, generateQuiz, request } from './api'

export default function App(){
  const [title, setTitle] = useState('My Notes')
  const [text, setText] = useState('')
  const [summary, setSummary] = useState('')
  const [docId, setDocId] = useState(null)
  const [quiz, setQuiz] = useState([])
  const [loading, setLoading] = useState(false)

  const [status, setStatus] = useState('AI not tested yet')
  const [error, setError] = useState('')
  const [answers, setAnswers] = useState({})
  const testAI = async () => {
    setLoading(true); setError('')
    try { const out = await request('ai/test', {}); setStatus('AI connected: '+out.model) }
    catch(e) { setStatus('AI test failed'); setError(e.message) }
    finally { setLoading(false) }
  }
  const handleSummarise = async () => {
    setLoading(true)
    setError('')
    try{
      const out = await ingestDoc(title, text)
      setStatus("AI summary generated")
      setQuiz([]); setAnswers({})
      setSummary(out.summary)
      setDocId(out.document_id)
    }catch(e){
      setError(e.message)
    }finally{
      setLoading(false)
    }
  }

  const handleQuiz = async () => {
    if(!docId){ alert('Summarise first!'); return; }
    setLoading(true)
    setError('')
    try{
      const out = await generateQuiz(docId, 10)
      setStatus("AI quiz generated")
      setAnswers({})
      setQuiz(out.questions)
    }catch(e){
      setError(e.message)
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">AI Study Assistant</h1>
      <div className="bg-white shadow rounded p-4 space-y-3">
        <p>{status}</p><button disabled={loading} onClick={testAI} className="border rounded px-3 py-2">Test AI connection</button>
        {error && <p role="alert" className="text-red-700">{error}</p>}
        <label className="block text-sm font-medium">Title</label>
        <input className="w-full border rounded p-2" value={title} onChange={e=>setTitle(e.target.value)} />

        <label className="block text-sm font-medium mt-2">Text</label>
        <textarea className="w-full h-40 border rounded p-2" value={text} onChange={e=>setText(e.target.value)} />

        <div className="flex gap-3 mt-3">
          <button onClick={handleSummarise} className="px-4 py-2 rounded bg-black text-white disabled:opacity-60" disabled={loading}>
            {loading ? 'Working...' : 'Summarise'}
          </button>
          <button onClick={handleQuiz} className="px-4 py-2 rounded bg-gray-900 text-white disabled:opacity-60" disabled={loading}>
            {loading ? 'Working...' : 'Generate Quiz'}
          </button>
        </div>
      </div>

      {summary && (
        <div className="bg-white shadow rounded p-4">
          <h2 className="text-xl font-semibold mb-2">Summary</h2>
          <pre className="whitespace-pre-wrap">{summary}</pre>
        </div>
      )}

      {quiz.length > 0 && (
        <div className="bg-white shadow rounded p-4">
          <h2 className="text-xl font-semibold mb-2">AI-generated quiz</h2>
          <ol className="list-decimal pl-6 space-y-3">
            {quiz.map((q,i)=> (
              <li key={i}>
                <div className="font-medium">{q.prompt}</div>
                <ul className="list-disc pl-6">
                  {q.options.map((op,j)=> <li key={j}><button className="border rounded px-2 py-1" onClick={()=>setAnswers(a=>({...a,[i]:op}))}>{op}</button></li>)}
                </ul>
                {answers[i] && <p>{answers[i]===q.correct ? 'Correct!' : 'Correct answer: '+q.correct}</p>}
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  )
}
