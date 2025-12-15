"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface FortuneModalProps {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    fortune: string | null;
    isGolden: boolean;
}

const GoldenConfetti = () => {
    const [isClient, setIsClient] = useState(false);
    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) {
        return null;
    }
    
    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {Array.from({ length: 50 }).map((_, i) => (
                <div
                    key={i}
                    className="absolute bg-yellow-400 rounded-full"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        width: `${Math.random() * 6 + 3}px`,
                        height: `${Math.random() * 6 + 3}px`,
                        animation: `confetti-fall ${Math.random() * 3 + 2}s linear ${Math.random() * 2}s infinite`,
                        opacity: Math.random() * 0.5 + 0.5,
                    }}
                />
            ))}
            <style jsx>{`
                @keyframes confetti-fall {
                    from {
                        transform: translateY(-20px) rotate(0deg);
                    }
                    to {
                        transform: translateY(120vh) rotate(360deg);
                    }
                }
            `}</style>
        </div>
    );
};

export function FortuneModal({ isOpen, onOpenChange, fortune, isGolden }: FortuneModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className={cn(
          "max-w-md text-center overflow-hidden border-4", 
          isGolden ? "bg-yellow-50 border-yellow-400 shadow-yellow-400/30 shadow-2xl" : "bg-white border-gray-200"
      )}>
        {isGolden && <GoldenConfetti />}
        <DialogHeader className="z-10 relative pt-4">
          <DialogTitle className={cn(
              "font-headline text-3xl", 
              isGolden ? "text-yellow-600" : "text-red-700"
          )}>
            {isGolden ? "ซองทองคำ!" : "คำทำนายของคุณ"}
          </DialogTitle>
          <DialogDescription className={cn("pt-2", isGolden ? "text-yellow-700/80" : "text-gray-500")}>
            {isGolden ? "นี่คือข้อความพิเศษสำหรับคุณ" : "นี่คือโชคลาภสำหรับปีนี้"}
          </DialogDescription>
        </DialogHeader>
        <div className="py-8 z-10 relative">
          <p className={cn(
              "font-body text-2xl leading-relaxed", 
              isGolden ? "text-yellow-800" : "text-gray-800"
          )}>{fortune}</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
