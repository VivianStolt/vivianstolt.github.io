import { Link } from 'react-router'
import styles from './ProjectWheel.module.css'

type WheelCentreProps = {
  to: string
  label: string
}

/** The round button in the middle of the wheel. For now it is a link; later it opens the wheel. */
export function WheelCentre({ to, label }: WheelCentreProps) {
  return (
    <Link to={to} className={styles.centre} aria-label={label}>
      {/* The arrow from Figma, in the text colour so it can change on hover. */}
      <svg viewBox="28 31 73 68" fill="none" aria-hidden="true">
        <path
          d="M92.858 69.48A31.5 31.5 0 0 0 93.181 65C93.181 47.879 79.261 34 62.09 34S31 47.879 31 65s13.92 31 31.09 31c3.985 0 7.794-.747 11.295-2.109"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M86.9 68.35 98.85 71 90.65 79.6Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  )
}
