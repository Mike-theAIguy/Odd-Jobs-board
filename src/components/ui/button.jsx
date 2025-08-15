export function Button({ children, className = '', variant = 'default', ...props }) {
  const base = 'inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition shadow-sm focus:outline-none focus:ring'
  const variants = {
    default: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-300',
    outline: 'border border-slate-300 text-slate-700 bg-white hover:bg-slate-50',
    ghost: 'text-slate-700 hover:bg-slate-100'
  }
  return <button className={`${base} ${variants[variant] || variants.default} ${className}`} {...props}>{children}</button>
}