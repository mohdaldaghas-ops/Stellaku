'use client';

import { useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    // Clear any stored tokens/session data
    // localStorage.removeItem('token');
    // sessionStorage.clear();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 text-center">
        <div className="flex flex-col items-center mb-8">
          <div className="relative w-16 h-16 mb-4">
            <Image 
              src="/logo.png" 
              alt="STELLAKU" 
              fill
              className="object-contain dark:invert"
            />
          </div>
          <h1 className="text-3xl font-bold mb-2">Logged Out</h1>
          <p className="text-muted-foreground">
            You have been successfully logged out of STELLAKU
          </p>
        </div>

        <div className="space-y-4">
          <Link href="/login" className="block">
            <Button className="w-full" size="lg">
              Sign In Again
            </Button>
          </Link>
          
          <Link href="/" className="block">
            <Button variant="outline" className="w-full" size="lg">
              Go to Home
            </Button>
          </Link>
        </div>

        <p className="text-sm text-muted-foreground mt-6">
          Thank you for using STELLAKU! See you soon 👋
        </p>
      </Card>
    </div>
  );
}
