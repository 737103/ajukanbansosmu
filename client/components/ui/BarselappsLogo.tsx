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
        <path
          d="M-15,-5 C-20,-10 -10,-10 -5,-15 C0,-15 5,-15 10,-10 C20,-10 15,-5 15,0 C15,5 10,5 5,5 C0,5 -5,5 -10,0 C-15,0 -15,-5 Z"
          fill="url(#cloudGradient)"
          stroke="#2563eb"
          strokeWidth="1"
        />
        
        {/* Digital Connections - 5 vertical lines with varying lengths */}
        <g transform="translate(0, 5)">
          {/* Line 1 - Short */}
          <line x1="-12" y1="0" x2="-12" y2="6" stroke="#2563eb" strokeWidth="1.5" />
          <circle cx="-12" cy="0" r="1.5" fill="none" stroke="#2563eb" strokeWidth="1" />
          
          {/* Line 2 - Medium */}
          <line x1="-6" y1="0" x2="-6" y2="10" stroke="#2563eb" strokeWidth="1.5" />
          <circle cx="-6" cy="0" r="1.5" fill="none" stroke="#2563eb" strokeWidth="1" />
          
          {/* Line 3 - Long */}
          <line x1="0" y1="0" x2="0" y2="14" stroke="#2563eb" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="1.5" fill="none" stroke="#2563eb" strokeWidth="1" />
          
          {/* Line 4 - Medium */}
          <line x1="6" y1="0" x2="6" y2="10" stroke="#2563eb" strokeWidth="1.5" />
          <circle cx="6" cy="0" r="1.5" fill="none" stroke="#2563eb" strokeWidth="1" />
          
          {/* Line 5 - Short */}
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
