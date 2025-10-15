'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Coins, Star, Sparkles, Check } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function ShopPage() {
  const [selectedPackage, setSelectedPackage] = useState<number | null>(null);

  const coinPackages = [
    { id: 1, coins: 50, price: 0.69, popular: false, bonus: 0 },
    { id: 2, coins: 100, price: 1.29, popular: false, bonus: 0 },
    { id: 3, coins: 150, price: 1.89, popular: false, bonus: 0 },
    { id: 4, coins: 200, price: 2.49, popular: true, bonus: 10 },
    { id: 5, coins: 350, price: 4.29, popular: false, bonus: 20 },
    { id: 6, coins: 500, price: 5.99, popular: false, bonus: 50 },
    { id: 7, coins: 650, price: 7.49, popular: false, bonus: 75 },
    { id: 8, coins: 1000, price: 11.99, popular: false, bonus: 150 },
  ];

  const handlePurchase = (packageId: number) => {
    setSelectedPackage(packageId);
    // Here you would integrate with payment gateway
    setTimeout(() => {
      alert('Payment processing would happen here!');
      setSelectedPackage(null);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-10 h-10">
              <Image 
                src="/logo.png" 
                alt="STELLAKU" 
                fill
                className="object-contain dark:invert"
              />
            </div>
            <h1 className="text-xl font-bold">STELLAKU</h1>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">Feed</Link>
            <Link href="/anime" className="text-sm text-muted-foreground hover:text-foreground">Anime</Link>
            <Link href="/live" className="text-sm text-muted-foreground hover:text-foreground">Live</Link>
            <Link href="/shop" className="text-sm font-medium">Shop</Link>
            <Link href="/profile" className="text-sm text-muted-foreground hover:text-foreground">Profile</Link>
          </nav>

          <Link href="/profile">
            <Button>My Profile</Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Coins className="w-12 h-12 text-yellow-500" />
            <h1 className="text-4xl font-bold">Coin Shop</h1>
            <Sparkles className="w-12 h-12 text-purple-500" />
          </div>
          <p className="text-muted-foreground text-lg">
            Purchase coins to send star gifts and support your favorite streamers!
          </p>
        </div>

        {/* Current Balance */}
        <Card className="max-w-md mx-auto p-6 mb-8 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-yellow-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Your Balance</p>
              <p className="text-3xl font-bold flex items-center gap-2">
                <Coins className="w-8 h-8 text-yellow-500" />
                1,250
              </p>
            </div>
            <Button variant="outline">Transaction History</Button>
          </div>
        </Card>

        {/* Coin Packages */}
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-6 text-center">Choose Your Package</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coinPackages.map((pkg) => (
              <Card 
                key={pkg.id} 
                className={`relative p-6 hover:shadow-xl transition-all cursor-pointer ${
                  selectedPackage === pkg.id ? 'ring-2 ring-primary' : ''
                } ${pkg.popular ? 'border-primary border-2' : ''}`}
                onClick={() => handlePurchase(pkg.id)}
              >
                {pkg.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-500 to-pink-500">
                    Most Popular
                  </Badge>
                )}
                
                {pkg.bonus > 0 && (
                  <Badge className="absolute -top-3 right-4 bg-green-500">
                    +{pkg.bonus} Bonus
                  </Badge>
                )}

                <div className="text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="relative">
                      <Coins className="w-16 h-16 text-yellow-500" />
                      {pkg.bonus > 0 && (
                        <Sparkles className="w-6 h-6 text-green-500 absolute -top-1 -right-1" />
                      )}
                    </div>
                  </div>
                  
                  <h3 className="text-3xl font-bold mb-2">
                    {pkg.coins + pkg.bonus}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">Coins</p>
                  
                  <div className="mb-4">
                    <p className="text-2xl font-bold text-primary">${pkg.price}</p>
                    {pkg.bonus > 0 && (
                      <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                        Save ${(pkg.bonus * 0.01).toFixed(2)}
                      </p>
                    )}
                  </div>

                  <Button 
                    className="w-full" 
                    variant={pkg.popular ? "default" : "outline"}
                    disabled={selectedPackage === pkg.id}
                  >
                    {selectedPackage === pkg.id ? (
                      <>
                        <Check className="w-4 h-4 mr-2" />
                        Processing...
                      </>
                    ) : (
                      'Buy Now'
                    )}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Gift Preview Section */}
        <div className="max-w-4xl mx-auto mt-16">
          <h2 className="text-2xl font-bold mb-6 text-center">Star Gifts You Can Send</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <Card className="p-4 text-center">
              <Star className="w-12 h-12 mx-auto mb-2 text-pink-400 fill-pink-400" />
              <h3 className="font-semibold">Pink Star</h3>
              <p className="text-sm text-muted-foreground">10 coins</p>
            </Card>
            <Card className="p-4 text-center">
              <Star className="w-12 h-12 mx-auto mb-2 text-orange-600 fill-orange-600" />
              <h3 className="font-semibold">Bronze Star</h3>
              <p className="text-sm text-muted-foreground">50 coins</p>
            </Card>
            <Card className="p-4 text-center">
              <Star className="w-12 h-12 mx-auto mb-2 text-gray-400 fill-gray-400" />
              <h3 className="font-semibold">Silver Star</h3>
              <p className="text-sm text-muted-foreground">200 coins</p>
            </Card>
            <Card className="p-4 text-center">
              <Star className="w-12 h-12 mx-auto mb-2 text-yellow-500 fill-yellow-500" />
              <h3 className="font-semibold">Gold Star</h3>
              <p className="text-sm text-muted-foreground">500 coins</p>
            </Card>
            <Card className="p-4 text-center">
              <Star className="w-12 h-12 mx-auto mb-2 text-cyan-400 fill-cyan-400" />
              <h3 className="font-semibold">Platinum Star</h3>
              <p className="text-sm text-muted-foreground">7,500 coins</p>
            </Card>
            <Card className="p-4 text-center">
              <Star className="w-12 h-12 mx-auto mb-2 text-blue-500 fill-blue-500" />
              <h3 className="font-semibold">Diamond Star</h3>
              <p className="text-sm text-muted-foreground">10,000 coins</p>
            </Card>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="max-w-2xl mx-auto mt-12">
          <h2 className="text-xl font-bold mb-4 text-center">Secure Payment Methods</h2>
          <div className="flex justify-center gap-4 flex-wrap">
            <Badge variant="outline" className="text-lg py-2 px-4">💳 Credit Card</Badge>
            <Badge variant="outline" className="text-lg py-2 px-4">🅿️ PayPal</Badge>
            <Badge variant="outline" className="text-lg py-2 px-4">🍎 Apple Pay</Badge>
            <Badge variant="outline" className="text-lg py-2 px-4">📱 Google Pay</Badge>
          </div>
        </div>

        {/* Info Section */}
        <Card className="max-w-2xl mx-auto mt-8 p-6 bg-muted/50">
          <h3 className="font-bold mb-3">💡 About Coins</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Coins never expire</li>
            <li>• Use coins to send star gifts during live streams</li>
            <li>• Support your favorite content creators</li>
            <li>• Larger packages include bonus coins</li>
            <li>• Secure payment processing</li>
            <li>• Instant delivery to your account</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
