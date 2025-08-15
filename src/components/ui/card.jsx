export function Card({ children, className='' }) {
  return <div className={`rounded-2xl bg-white border border-slate-200 shadow-sm ${className}`}>{children}</div>
}
export function CardHeader({ children, className='' }) {
  return <div className={`p-4 border-b border-slate-100 ${className}`}>{children}</div>
}
export function CardContent({ children, className='' }) {
  return <div className={`p-4 ${className}`}>{children}</div>
}