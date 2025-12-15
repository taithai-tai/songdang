'use client';

import { useRouter } from 'next/navigation';
import { useUser, useAuth } from '@/firebase';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

// Mock function to check admin status.
// In a real app, this should be done securely (e.g., via custom claims).
const checkAdminStatus = async (user: any): Promise<boolean> => {
  // For now, we assume any user logged in via email/password is an admin.
  // This is NOT secure and for demonstration purposes only.
  return user?.providerData?.some((provider: any) => provider.providerId === 'password');
};

export default function AdminDashboardPage() {
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isCheckingAdmin, setIsCheckingAdmin] = useState(true);

  useEffect(() => {
    if (isUserLoading) {
      return; // Wait until user state is loaded
    }

    if (!user) {
      router.replace('/admin/login'); // If no user, redirect to login
      return;
    }

    // Check if the logged-in user is an admin
    checkAdminStatus(user).then(status => {
      if (!status) {
        // If not an admin, sign them out and redirect to user login
        auth.signOut();
        router.replace('/login');
      } else {
        setIsAdmin(true);
      }
      setIsCheckingAdmin(false);
    });

  }, [user, isUserLoading, router, auth]);

  const handleLogout = async () => {
    await auth.signOut();
    router.push('/admin/login');
  };

  if (isUserLoading || isCheckingAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>กำลังตรวจสอบสิทธิ์...</p>
      </div>
    );
  }
  
  if (!isAdmin) {
    // This state should ideally not be reached due to the redirect, but it's a safeguard.
     return (
      <div className="flex min-h-screen items-center justify-center">
        <p>คุณไม่มีสิทธิ์เข้าถึงหน้านี้</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground p-4 md:p-8">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-primary">แผงควบคุมแอดมิน</h1>
          <p className="text-muted-foreground">จัดการระบบ Golden Fortune Envelopes</p>
        </div>
         <div className="flex items-center gap-4">
          <span className="text-sm text-foreground/80">{user?.email}</span>
          <Button variant="outline" onClick={handleLogout}>ออกจากระบบ</Button>
        </div>
      </header>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>ภาพรวมระบบ</CardTitle>
            <CardDescription>
              ส่วนนี้เป็นพื้นที่สำหรับแสดงข้อมูลสรุปและสถิติต่างๆ ของแอปพลิเคชัน
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              คุณสามารถเพิ่มตารางแสดงข้อมูลผู้ใช้, กราฟ, หรือเครื่องมือสำหรับจัดการข้อมูลในส่วนนี้ได้ในภายหลัง
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
