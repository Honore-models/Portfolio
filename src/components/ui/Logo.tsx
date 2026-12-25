/* NH monogram: the N and H share the middle stem. Inherits the text color. */
export default function Logo({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 38 26"
      fill="currentColor"
      role="img"
      aria-label="NH logo"
      className={`shrink-0 ${className}`}
    >
      <path d="M0 0h5v26H0zM16.5 0h5v26h-5zM33 0h5v26h-5zM21.5 10.5H33v5H21.5zM0 0h5.8l15.7 26h-5.8z" />
    </svg>
  );
}
