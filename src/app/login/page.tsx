
'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useUser, useAuth } from '@/firebase';
import { Phone } from 'lucide-react';
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
  type ConfirmationResult,
} from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';

function LoginPage() {
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();

  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [isSendingCode, setIsSendingCode] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const setupRecaptcha = useCallback(() => {
    if (!auth) {
      console.log("setupRecaptcha: auth is not ready yet.");
      return;
    }
    
    // Check if the verifier has already been initialized on the window object
    if (!(window as any).recaptchaVerifier) {
      console.log("setupRecaptcha: Creating new RecaptchaVerifier.");
      try {
         // Create new RecaptchaVerifier instance
        (window as any).recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
          'size': 'invisible',
          'callback': () => {
            // reCAPTCHA solved, allow signInWithPhoneNumber.
            console.log("reCAPTCHA solved");
          }
        });
      } catch (error) {
        console.error("Error creating RecaptchaVerifier:", error);
      }
    } else {
      console.log("setupRecaptcha: RecaptchaVerifier already exists.");
    }
  }, [auth]);

  useEffect(() => {
    if (auth) {
      setupRecaptcha();
    }
  }, [auth, setupRecaptcha]);
  

  useEffect(() => {
    if (!isUserLoading && user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const phoneNumberInput = phoneNumber.trim().toLowerCase();

    // Secret admin redirect, accepts both Thai and English
    if (phoneNumberInput === 'แอดมิน' || phoneNumberInput === 'admin') {
      router.push('/admin/login');
      return;
    }
    
    if (!auth) {
        toast({
            variant: "destructive",
            title: "เกิดข้อผิดพลาด",
            description: "ระบบยืนยันตัวตนยังไม่พร้อมใช้งาน โปรดลองอีกครั้ง",
        });
        return;
    }

    let formattedPhoneNumber = phoneNumber.trim();

    if (formattedPhoneNumber.startsWith('0') && formattedPhoneNumber.length === 10 && /^[0-9]+$/.test(formattedPhoneNumber)) {
        formattedPhoneNumber = `+66${formattedPhoneNumber.substring(1)}`;
    } else if (!/^\+66[0-9]{9}$/.test(formattedPhoneNumber)) {
        toast({
            variant: "destructive",
            title: "เบอร์โทรศัพท์ไม่ถูกต้อง",
            description: "กรุณาใส่เบอร์โทรศัพท์ 10 หลัก (เช่น 0812345678) หรือคำว่า 'admin'",
        });
        return;
    }
    
    setIsSendingCode(true);
    try {
        const appVerifier = (window as any).recaptchaVerifier;
        if (!appVerifier) {
          throw new Error("reCAPTCHA verifier not initialized.");
        }
        const result = await signInWithPhoneNumber(auth, formattedPhoneNumber, appVerifier);
        setConfirmationResult(result);
        toast({
            title: "ส่งรหัสแล้ว",
            description: `รหัสยืนยันได้ถูกส่งไปยัง ${phoneNumber.trim()}`,
        });
    } catch (error: any) {
        console.error('Error sending verification code:', error);
        toast({
            variant: "destructive",
            title: "เกิดข้อผิดพลาด",
            description: "ไม่สามารถส่งรหัสยืนยันได้ อาจเกิดจากยังไม่ได้เปิดใช้งาน Billing ในโปรเจกต์ Firebase หรือ reCAPTCHA ทำงานไม่ถูกต้อง",
        });
        // Reset reCAPTCHA so user can try again.
        if ((window as any).grecaptcha && (window as any).recaptchaVerifier) {
          (window as any).recaptchaVerifier.render().then((widgetId: any) => {
              if((window as any).grecaptcha) {
                (window as any).grecaptcha.reset(widgetId);
              }
          });
        }
    } finally {
        setIsSendingCode(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!verificationCode || !confirmationResult) return;

    setIsVerifying(true);
    try {
        await confirmationResult.confirm(verificationCode);
        toast({
            title: "เข้าสู่ระบบสำเร็จ!",
        });
    } catch (error: any) {
        console.error('Error verifying code:', error);
        toast({
            variant: "destructive",
            title: "ยืนยันรหัสไม่สำเร็จ",
            description: "รหัสที่คุณป้อนไม่ถูกต้องหรือหมดอายุแล้ว โปรดลองอีกครั้ง",
        });
    } finally {
        setIsVerifying(false);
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
          กรุณาเข้าสู่ระบบด้วยเบอร์โทรศัพท์เพื่อเปิดซองนำโชคของคุณ
        </p>

        {!confirmationResult ? (
          <form onSubmit={handleSendCode} className="mt-8 flex flex-col gap-4">
             <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                    id="phone"
                    type="tel"
                    placeholder="เบอร์โทรศัพท์ หรือ 'แอดมิน'"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="pl-10"
                    required
                />
            </div>
            <Button type="submit" disabled={isSendingCode} className="w-full">
              {isSendingCode ? "กำลังส่งรหัส..." : "รับรหัสยืนยัน"}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleVerifyCode} className="mt-8 flex flex-col gap-4">
            <Input
              id="code"
              type="text"
              placeholder="รหัสยืนยัน 6 หลัก"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              required
            />
            <Button type="submit" disabled={isVerifying} className="w-full">
              {isVerifying ? "กำลังยืนยัน..." : "ยืนยันและเข้าสู่ระบบ"}
            </Button>
             <Button variant="link" onClick={() => setConfirmationResult(null)}>
              เปลี่ยนเบอร์โทรศัพท์
            </Button>
          </form>
        )}
        
        <div id="recaptcha-container" className="mt-4"></div>

        <footer className="mt-8 text-center text-sm text-muted-foreground z-10">
            <p>สร้างขึ้นด้วยความรักสำหรับเทศกาลมงคล</p>
        </footer>
      </div>
    </main>
  );
}

export default LoginPage;
