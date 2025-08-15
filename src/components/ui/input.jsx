export function Input(props) {
  return <input {...props} className={`w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-blue-200 ${props.className||''}`} />
}
export function Textarea(props) {
  return <textarea {...props} className={`w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-blue-200 ${props.className||''}`}></textarea>
}