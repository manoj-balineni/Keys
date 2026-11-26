export function Logo() {
  return (
    <div className="brand" aria-label="Keys">
      <span className="brand-mark" aria-hidden>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path
            d="M8 10.5c0-2.3 2.2-4 4.8-4s4.8 1.7 4.8 4c0 1.6-1 2.9-2.5 3.5V18h-2v-1.6H12.5V18h-2v-4c-1.5-.6-2.5-1.9-2.5-3.5Z"
            fill="white"
          />
          <circle cx="10.8" cy="10.4" r="1" fill="#0f766e" />
          <circle cx="15.2" cy="10.4" r="1" fill="#0f766e" />
        </svg>
      </span>
      Keys
    </div>
  )
}
