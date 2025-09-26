export default function BarselappsLogo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Gear Icon */}
      <g transform="translate(15, 15)">
        <path
          d="M35 20C35 8.954 26.046 0 15 0C3.954 0 -5 8.954 -5 20C-5 31.046 3.954 40 15 40C26.046 40 35 31.046 35 20ZM15 35C7.268 35 0 27.732 0 20C0 12.268 7.268 5 15 5C22.732 5 30 12.268 30 20C30 27.732 22.732 35 15 35Z"
          fill="#2563eb"
        />
        <path
          d="M15 5V0H20V5H15ZM15 40V35H20V40H15ZM5 15H0V20H5V15ZM30 15H35V20H30V15ZM8.5 8.5L5.5 5.5L8.5 8.5ZM24.5 24.5L27.5 27.5L24.5 24.5ZM8.5 24.5L5.5 27.5L8.5 24.5ZM24.5 8.5L27.5 5.5L24.5 8.5Z"
          fill="#2563eb"
        />
      </g>
      
      {/* Globe Icon */}
      <g transform="translate(25, 25)">
        <circle
          cx="15"
          cy="15"
          r="12"
          fill="none"
          stroke="#2563eb"
          strokeWidth="2"
        />
        <path
          d="M3 15C3 15 6 10 15 10C24 10 27 15 27 15M3 15C3 15 6 20 15 20C24 20 27 15 27 15M15 3C15 3 10 6 10 15C10 24 15 27 15 27M15 3C15 3 20 6 20 15C20 24 15 27 15 27"
          stroke="#2563eb"
          strokeWidth="1.5"
        />
      </g>
      
      {/* Circuit Lines */}
      <g transform="translate(50, 35)">
        <line x1="0" y1="0" x2="15" y2="0" stroke="#2563eb" strokeWidth="2" />
        <circle cx="15" cy="0" r="2" fill="#2563eb" />
        <line x1="0" y1="5" x2="12" y2="5" stroke="#2563eb" strokeWidth="2" />
        <circle cx="12" cy="5" r="2" fill="#2563eb" />
        <line x1="0" y1="10" x2="18" y2="10" stroke="#2563eb" strokeWidth="2" />
        <circle cx="18" cy="10" r="2" fill="#2563eb" />
      </g>
    </svg>
  );
}
