
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useUser, useAuth } from '@/firebase';
import { Github, Mail } from 'lucide-react';
import {
  signInWithRedirect,
  GoogleAuthProvider,
  OAuthProvider,
} from 'firebase/auth';

// Define the 'Line' icon as a functional component
const Line = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 256 256" {...props}>
        <path d="M256 128c0 70.69-57.31 128-128 128S0 198.69 0 128S57.31 0 128 0s128 57.31 128 128" />
        <path fill="#fff" d="M116.14 186.29h23.09V157.5a6.3 6.3 0 0 1 6.3-6.3h10.37a6.3 6.3 0 0 1 6.3 6.3v28.79h22.61V120.3h-22.61v22.84a6.3 6.3 0 0 1-6.3 6.3h-10.37a6.3 6.3 0 0 1-6.3-6.3V120.3h-23.09zM73.23 186.29h23.09V120.3H73.23z" />
        <path fill="#fff" d="M129.5 106.94a13.36 13.36 0 0 1-13.24-13.48c0-7.45 5.93-13.48 13.24-13.48a13.36 13.36 0 0 1 13.24 13.48c0 7.45-5.93 13.48-13.24 13.48m-56.27 0a13.36 13.36 0 0 1-13.24-13.48c0-7.45 5.93-13.48 13.24-13.48a13.36 13.36 0 0 1 13.24 13.48c0 7.45-5.93 13.48-13.24 13.48" />
    </svg>
);


function LoginPage() {
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    if (!isUserLoading && user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const handleLineLogin = async () => {
    try {
      const provider = new OAuthProvider('oidc.line');
      await signInWithRedirect(auth, provider);
    } catch (error) {
      console.error('Error during LINE login:', error);
    }
  };

  if (isUserLoading || user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 md:p-12 starry-night">
      <div className="w-full max-w-sm text-center z-10">
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight text-primary drop-shadow-[0_2px_4px_rgba(var(--primary-rgb),0.4)]">
          ซองอั่งเปาแห่งโชคชะตา
        </h1>
        <p className="mt-4 text-lg md:text-xl text-foreground/80">
          กรุณาเข้าสู่ระบบด้วย LINE เพื่อเปิดซองนำโชคของคุณ
        </p>
        <div className="mt-8 flex flex-col gap-4">
          <Button
            onClick={handleLineLogin}
            className="w-full bg-[#00B900] text-white hover:bg-[#00A300]"
          >
            <Line className="mr-2 h-5 w-5" />
            เข้าสู่ระบบด้วย LINE
          </Button>
        </div>
        <footer className="mt-8 text-center text-sm text-muted-foreground z-10">
            <p>สร้างขึ้นด้วยความรักสำหรับเทศกาลมงคล</p>
        </footer>
      </div>
    </main>
  );
}

export default LoginPage;
