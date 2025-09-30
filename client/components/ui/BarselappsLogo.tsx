export default function BarselappsLogo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Main Blue Circle Border */}
      <circle
        cx="50"
        cy="50"
        r="45"
        fill="none"
        stroke="#2563eb"
        strokeWidth="3"
      />
      
      {/* Top Arc Text - BARSELAPPS */}
      <text
        x="50"
        y="25"
        textAnchor="middle"
        fill="#2563eb"
        fontSize="8"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        BARSELAPPS
      </text>
      
      {/* Bottom Arc Text - BARA BARAYA SELATAN */}
      <text
        x="50"
        y="85"
        textAnchor="middle"
        fill="#2563eb"
        fontSize="6"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        BARA BARAYA SELATAN
      </text>
      
      {/* Cloud Icon in Center */}
      <g transform="translate(50, 50)">
        {/* Cloud shape with gradient effect */}
        <ellipse
          cx="0"
          cy="0"
          rx="15"
          ry="8"
          fill="url(#cloudGradient)"
          stroke="#2563eb"
          strokeWidth="1"
        />
        <ellipse
          cx="-8"
          cy="-3"
          rx="8"
          ry="6"
          fill="url(#cloudGradient)"
          stroke="#2563eb"
          strokeWidth="1"
        />
        <ellipse
          cx="8"
          cy="-3"
          rx="8"
          ry="6"
          fill="url(#cloudGradient)"
          stroke="#2563eb"
          strokeWidth="1"
        />
        
        {/* Digital Connections - 5 vertical lines */}
        <g transform="translate(0, 5)">
          {/* Line 1 */}
          <line x1="-12" y1="0" x2="-12" y2="8" stroke="#2563eb" strokeWidth="1.5" />
          <circle cx="-12" cy="0" r="1.5" fill="none" stroke="#2563eb" strokeWidth="1" />
          
          {/* Line 2 */}
          <line x1="-6" y1="0" x2="-6" y2="12" stroke="#2563eb" strokeWidth="1.5" />
          <circle cx="-6" cy="0" r="1.5" fill="none" stroke="#2563eb" strokeWidth="1" />
          
          {/* Line 3 */}
          <line x1="0" y1="0" x2="0" y2="10" stroke="#2563eb" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="1.5" fill="none" stroke="#2563eb" strokeWidth="1" />
          
          {/* Line 4 */}
          <line x1="6" y1="0" x2="6" y2="14" stroke="#2563eb" strokeWidth="1.5" />
          <circle cx="6" cy="0" r="1.5" fill="none" stroke="#2563eb" strokeWidth="1" />
          
          {/* Line 5 */}
          <line x1="12" y1="0" x2="12" y2="6" stroke="#2563eb" strokeWidth="1.5" />
          <circle cx="12" cy="0" r="1.5" fill="none" stroke="#2563eb" strokeWidth="1" />
        </g>
      </g>
      
      {/* Gradient definition for cloud */}
      <defs>
        <linearGradient id="cloudGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{stopColor:"#60a5fa", stopOpacity:1}} />
          <stop offset="100%" style={{stopColor:"#2563eb", stopOpacity:1}} />
        </linearGradient>
      </defs>
    </svg>
  );
}
