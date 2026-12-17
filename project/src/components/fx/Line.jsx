// One masked headline line, animated by data-lines on the parent.
export default function Line({ children, className = '' }) {
  return (
    <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
      <span data-line className={`block ${className}`}>{children}</span>
    </span>
  )
}
