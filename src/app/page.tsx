import { generateEnvelopes } from '@/lib/envelopes';
import { EnvelopeGrid } from '@/components/envelope-grid';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

function EnvelopeGridSkeleton() {
    return (
        <div className="flex justify-center items-center p-4 md:p-8">
            <Skeleton className="w-32 h-24 md:w-40 md:h-32 rounded-lg" />
        </div>
    );
}

export default function Home() {
  const envelopes = generateEnvelopes();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 md:p-12 starry-night">
      <div className="text-center mb-8 z-10">
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight text-primary drop-shadow-[0_2px_4px_rgba(var(--primary-rgb),0.4)]">
          ซองอั่งเปาแห่งโชคชะตา
        </h1>
        <p className="mt-4 text-lg md:text-xl text-foreground/80">
          เลือกซองจดหมายเพื่อเปิดดูโชคของคุณ มีโอกาสเจอซองทองคำ!
        </p>
      </div>
      
      <div className="w-full max-w-sm bg-card/50 rounded-2xl shadow-lg border border-border/50 backdrop-blur-sm flex items-center justify-center p-8 z-10">
          <Suspense fallback={<EnvelopeGridSkeleton />}>
              <EnvelopeGrid initialEnvelopes={envelopes.slice(0, 1)} />
          </Suspense>
      </div>

       <footer className="mt-8 text-center text-sm text-muted-foreground z-10">
        <p>สร้างขึ้นด้วยความรักสำหรับเทศกาลมงคล</p>
      </footer>
    </main>
  );
}
