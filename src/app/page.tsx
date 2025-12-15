
'use client';

import { Suspense, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { generateEnvelopes } from '@/lib/envelopes';
import { EnvelopeGrid } from '@/components/envelope-grid';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/firebase';

function EnvelopeGridSkeleton() {
    return (
        <div className="flex justify-center items-center p-4 md:p-8">
            <Skeleton className="w-40 h-64 rounded-lg" />
        </div>
    );
}

export default function Home() {
  const envelopes = generateEnvelopes();
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const handleLogout = async () => {
    try {
      await auth.signOut();
      router.push('/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  if (isUserLoading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 md:p-12 starry-night">
      <div className="absolute top-4 right-4 z-20 flex items-center gap-4">
        {user.phoneNumber && (
          <span className="text-sm text-foreground/80">{user.phoneNumber}</span>
        )}
        <Button variant="outline" onClick={handleLogout}>
          ออกจากระบบ
        </Button>
      </div>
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
              <EnvelopeGrid initialEnvelopes={envelopes.slice(0, 1)} userId={user.uid} />
          </Suspense>
      </div>

       <footer className="mt-8 text-center text-sm text-muted-foreground z-10">
        <p>สร้างขึ้นด้วยความรักสำหรับเทศกาลมงคล</p>
      </footer>
    </main>
  );
}
