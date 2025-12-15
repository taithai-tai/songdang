import { cn } from "@/lib/utils";

interface EnvelopeIconProps {
  isGoldenPaper: boolean;
  isOpened: boolean;
  onPaperClick: () => void;
  className?: string;
}

export function EnvelopeIcon({ isGoldenPaper, isOpened, onPaperClick, className }: EnvelopeIconProps) {
  return (
    <div className={cn("relative h-full w-full", className)}>
      {/* Fortune Paper */}
      <div
        onClick={isOpened ? onPaperClick : undefined}
        className={cn(
          "absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] h-[85%] rounded-t-sm transition-transform duration-1000 ease-out origin-bottom",
          isGoldenPaper ? "bg-yellow-300" : "bg-white",
          isOpened
            ? "translate-y-[-60%] delay-500 cursor-pointer hover:translate-y-[-62%]"
            : "translate-y-[85%]", // Adjust initial position to be hidden inside
          "shadow-lg"
        )}
      >
        <div 
          className={cn(
            "h-full w-full border-2 rounded-t-sm",
            isGoldenPaper ? "border-yellow-500" : "border-gray-200"
          )}
        />
      </div>

      {/* Envelope Body */}
      <div
        className={cn(
          "absolute bottom-0 left-0 w-full h-full bg-red-600 border border-red-800/50 rounded-lg shadow-md"
        )}
        style={{
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)'
        }}
      />
      
      {/* Envelope Flap */}
      <div
        className={cn(
          "absolute top-0 left-0 w-full h-1/2 bg-red-700 transition-transform duration-500 ease-in-out origin-top rounded-t-lg border-t border-x border-red-800/50",
          isOpened ? "rotate-x-180" : "rotate-x-0"
        )}
        style={{
          transformStyle: "preserve-3d",
          clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)' // Adjusted for horizontal envelope
        }}
      />

       {/* Golden Star for unopened golden envelope */}
       {isGoldenPaper && !isOpened && (
         <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-1/3 w-1/3 text-yellow-300 animate-pulse">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
          </svg>
        </div>
      )}
    </div>
  );
}
