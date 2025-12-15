import { cn } from "@/lib/utils";

interface EnvelopeIconProps extends React.SVGProps<SVGSVGElement> {
  isGolden?: boolean;
  isOpened?: boolean;
}

export function EnvelopeIcon({ isGolden, isOpened, className, ...props }: EnvelopeIconProps) {
  return (
    <div className={cn("relative h-full w-full transition-transform duration-500", !isOpened && "hover:scale-110 hover:-translate-y-1")}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn(
          "h-full w-full transition-all duration-500",
          isGolden ? "stroke-primary fill-primary/10" : "stroke-muted-foreground/30 fill-muted-foreground/5",
          isOpened && (isGolden ? "stroke-primary/30 fill-primary/5" : "stroke-muted-foreground/20 fill-muted-foreground/0"),
          className
        )}
        {...props}
      >
        <rect width="20" height="14" x="2" y="5" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
      {isGolden && !isOpened && (
         <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-1/3 w-1/3 text-primary animate-pulse">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
          </svg>
        </div>
      )}
    </div>
  );
}
