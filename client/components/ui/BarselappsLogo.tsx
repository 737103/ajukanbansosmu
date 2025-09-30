export default function BarselappsLogo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Gear Icon - Open on right side */}
      <g transform="translate(8, 20)">
        {/* Main gear body with open right side */}
        <path
          d="M32 20C32 8.954 23.046 0 12 0C0.954 0 -8 8.954 -8 20C-8 31.046 0.954 40 12 40C23.046 40 32 31.046 32 20ZM12 35C4.268 35 -3 27.732 -3 20C-3 12.268 4.268 5 12 5C19.732 5 27 12.268 27 20C27 27.732 19.732 35 12 35Z"
          fill="#2563eb"
        />
        {/* Gear teeth */}
        <path
          d="M12 5V0H17V5H12ZM12 40V35H17V40H12ZM2 10H-3V15H2V10ZM27 10H32V15H27V10ZM5.5 5.5L2.5 2.5L5.5 5.5ZM21.5 21.5L24.5 24.5L21.5 21.5ZM5.5 21.5L2.5 24.5L5.5 21.5ZM21.5 5.5L24.5 2.5L21.5 5.5Z"
          fill="#2563eb"
        />
        {/* Open right side of gear - curved cutout */}
        <path
          d="M27 15C27 12.5 29.5 10 32 10"
          fill="none"
          stroke="#2563eb"
          strokeWidth="2"
        />
      </g>
      
      {/* Globe Icon - Centered within gear */}
      <g transform="translate(28, 30)">
        <circle
          cx="15"
          cy="15"
          r="12"
          fill="none"
          stroke="#2563eb"
          strokeWidth="2"
        />
        {/* Horizontal lines (parallels) */}
        <path
          d="M3 15C3 15 6 10 15 10C24 10 27 15 27 15M3 15C3 15 6 20 15 20C24 20 27 15 27 15"
          stroke="#2563eb"
          strokeWidth="1.5"
        />
        {/* Vertical lines (meridians) */}
        <path
          d="M15 3C15 3 10 6 10 15C10 24 15 27 15 27M15 3C15 3 20 6 20 15C20 24 15 27 15 27"
          stroke="#2563eb"
          strokeWidth="1.5"
        />
      </g>
      
      {/* Digital Connections - Extending from globe */}
      <g transform="translate(55, 35)">
        {/* Top line with two segments and two circles */}
        <line x1="0" y1="0" x2="15" y2="0" stroke="#2563eb" strokeWidth="2" />
        <circle cx="15" cy="0" r="2" fill="#2563eb" />
        <line x1="18" y1="0" x2="25" y2="0" stroke="#2563eb" strokeWidth="2" />
        <circle cx="25" cy="0" r="2" fill="#2563eb" />
        
        {/* Middle line with one segment and one circle */}
        <line x1="0" y1="5" x2="20" y2="5" stroke="#2563eb" strokeWidth="2" />
        <circle cx="20" cy="5" r="2" fill="#2563eb" />
        
        {/* Bottom line with two segments and two circles */}
        <line x1="0" y1="10" x2="10" y2="10" stroke="#2563eb" strokeWidth="2" />
        <circle cx="10" cy="10" r="2" fill="#2563eb" />
        <line x1="13" y1="10" x2="30" y2="10" stroke="#2563eb" strokeWidth="2" />
        <circle cx="30" cy="10" r="2" fill="#2563eb" />
      </g>
    </svg>
  );
}
