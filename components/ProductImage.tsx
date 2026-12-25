export default function ProductImage({
  swatch,
  imageUrl,
  alt = '',
  className = '',
}: {
  swatch: [string, string]
  imageUrl?: string
  alt?: string
  className?: string
}) {
  if (imageUrl) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={imageUrl} alt={alt} className={`object-cover ${className}`} />
  }

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(155deg, ${swatch[0]} 0%, ${swatch[1]} 100%)`,
      }}
    >
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.14] mix-blend-overlay"
        viewBox="0 0 200 200"
        preserveAspectRatio="none"
      >
        <path d="M0 40 Q50 0 100 40 T200 40" stroke="white" strokeWidth="1.5" fill="none" />
        <path d="M0 90 Q50 50 100 90 T200 90" stroke="white" strokeWidth="1.5" fill="none" />
        <path d="M0 140 Q50 100 100 140 T200 140" stroke="white" strokeWidth="1.5" fill="none" />
        <path d="M0 190 Q50 150 100 190 T200 190" stroke="white" strokeWidth="1.5" fill="none" />
      </svg>
    </div>
  )
}
