export default function BarselappsLogo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <div className={`${className} flex items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white font-bold text-[10px] leading-tight px-1`}>
      <span className="text-center">BarselAPPs</span>
    </div>
  );
}
