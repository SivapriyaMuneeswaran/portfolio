// Adapted from Magic UI ShimmerButton (https://magicui.design/r/shimmer-button.json)
export function ShimmerButton({
  href,
  children,
  className = '',
  shimmerColor = '#93c5fd',
  shimmerDuration = '3.4s',
  background = 'var(--primary)',
  borderRadius = '2px',
  ...props
}) {
  const Component = href ? 'a' : 'button'

  return (
    <Component
      href={href}
      className={`magic-shimmer-btn ${className}`.trim()}
      style={{
        '--shimmer-color': shimmerColor,
        '--speed': shimmerDuration,
        '--bg': background,
        '--radius': borderRadius,
      }}
      {...props}
    >
      <span aria-hidden="true" className="magic-shimmer-spark-wrap">
        <span className="magic-shimmer-spark">
          <span className="magic-shimmer-spark-inner" />
        </span>
      </span>
      <span aria-hidden="true" className="magic-shimmer-backdrop" />
      <span aria-hidden="true" className="magic-shimmer-highlight" />
      <span className="magic-shimmer-label">{children}</span>
    </Component>
  )
}
