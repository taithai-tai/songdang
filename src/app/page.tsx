import { generateEnvelopes } from '@/lib/envelopes';
import { EnvelopeGrid } from '@/components/envelope-grid';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

function EnvelopeGridSkeleton() {
    return (
        <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 xl:grid-cols-16 gap-2 sm:gap-4 p-4 md:p-8">
            {Array.from({ length: 200 }).map((_, i) => (
                <Skeleton key={i} className="aspect-square rounded-lg" />
            ))}
        </div>
    );
}

export default function Home() {
  const envelopes = generateEnvelopes();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 md:p-12 bg-background">
      <div className="text-center mb-8">
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight text-primary drop-shadow-sm">
          ซองอั่งเปาแห่งโชคลาภ
        </h1>
        <p className="mt-4 text-lg md:text-xl text-foreground/80">
          เลือกซองจดหมายเพื่อเปิดดูโชคของคุณ มีซองทองคำ 100 ซองที่ซ่อนอยู่!
        </p>
      </div>
      
      <div className="w-full max-w-7xl bg-card/50 rounded-2xl shadow-lg border border-border/50 backdrop-blur-sm">
          <Suspense fallback={<EnvelopeGridSkeleton />}>
              <EnvelopeGrid initialEnvelopes={envelopes} />
          </Suspense>
      </div>

       <footer className="mt-8 text-center text-sm text-muted-foreground">
        <p>สร้างขึ้นด้วยความรักสำหรับเทศกาลมงคล</p>
      </footer>
    </main>
  );
}
