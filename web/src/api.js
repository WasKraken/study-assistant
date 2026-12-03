export async function request(path, body) {
  const res = await fetch('/api/'+path, body === undefined ? {} : {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const data = await res.json().catch(()=>({}));
  if (!res.ok) throw new Error(typeof data.detail === 'string' ? data.detail : `Request failed (${res.status}). Check backend terminal.`);
  return data;
}
export const ingestDoc = (title,text) => request('doc/ingest',{title,text});
export const generateQuiz = (document_id,n=10) => request('quiz/generate',{document_id,n});
