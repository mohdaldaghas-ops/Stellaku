'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTheme } from 'next-themes';
import { Moon, Sun, Star, Play, Users, MessageCircle, TrendingUp } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // useEffect only runs on the client, so now we can safely show the UI
  useState(() => {
    setMounted(true);
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12">
              <Image 
                src="/logo.png" 
                alt="STELLAKU" 
                fill
                className="object-contain dark:invert"
              />
            </div>
            <h1 className="text-2xl font-bold">STELLAKU</h1>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#anime" className="text-sm hover:text-primary transition-colors">Anime</a>
            <a href="#social" className="text-sm hover:text-primary transition-colors">Social</a>
            <a href="#live" className="text-sm hover:text-primary transition-colors">Live Streams</a>
            <a href="#pricing" className="text-sm hover:text-primary transition-colors">Pricing</a>
          </nav>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {mounted && theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button variant="outline">Sign In</Button>
            <Button>Get Started</Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Star className="w-4 h-4 fill-current" />
            The Future of Anime Social Media
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Watch, Share & Connect
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Stream your favorite anime, clip epic moments, and share them instantly with your followers. 
            Join the ultimate anime community.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Button size="lg" className="text-lg px-8">
              Start Watching Free
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8">
              Explore Features
            </Button>
          </div>

          <div className="flex items-center justify-center gap-8 pt-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>10K+ Users</span>
            </div>
            <div className="flex items-center gap-2">
              <Play className="w-4 h-4" />
              <span>1000+ Anime</span>
            </div>
            <div className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              <span>Active Community</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Everything You Need</h2>
          <p className="text-xl text-muted-foreground">Anime streaming meets social media</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="p-6 space-y-4 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <Play className="w-6 h-6 text-blue-500" />
            </div>
            <h3 className="text-xl font-semibold">Anime Streaming</h3>
            <p className="text-muted-foreground">
              Watch thousands of anime episodes and movies in HD quality with multiple subtitle options.
            </p>
          </Card>

          <Card className="p-6 space-y-4 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-purple-500" />
            </div>
            <h3 className="text-xl font-semibold">Clip & Share</h3>
            <p className="text-muted-foreground">
              Capture your favorite anime moments and share them instantly as posts with your followers.
            </p>
          </Card>

          <Card className="p-6 space-y-4 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-pink-500/10 flex items-center justify-center">
              <Users className="w-6 h-6 text-pink-500" />
            </div>
            <h3 className="text-xl font-semibold">Live Streaming</h3>
            <p className="text-muted-foreground">
              Stream live to your followers, receive star gifts, and build your anime community.
            </p>
          </Card>

          <Card className="p-6 space-y-4 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-yellow-500/10 flex items-center justify-center">
              <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
            </div>
            <h3 className="text-xl font-semibold">Star System</h3>
            <p className="text-muted-foreground">
              Earn and gift stars (Pink, Bronze, Silver, Gold, Platinum, Diamond) to support creators.
            </p>
          </Card>

          <Card className="p-6 space-y-4 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-500" />
            </div>
            <h3 className="text-xl font-semibold">Ranking System</h3>
            <p className="text-muted-foreground">
              Complete daily tasks, earn trophies, and climb from Bronze to Gold ranking tiers.
            </p>
          </Card>

          <Card className="p-6 space-y-4 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-cyan-500/10 flex items-center justify-center">
              <Star className="w-6 h-6 text-cyan-500 fill-cyan-500" />
            </div>
            <h3 className="text-xl font-semibold">Platinum Star</h3>
            <p className="text-muted-foreground">
              Reach 7000+ followers and get verified with the prestigious Platinum Star badge.
            </p>
          </Card>
        </div>
      </section>

      {/* Star Gifts Section */}
      <section className="container mx-auto px-4 py-20 bg-muted/30">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Star Gift System</h2>
          <p className="text-xl text-muted-foreground">Support your favorite streamers with colorful stars</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-5xl mx-auto">
          {[
            { name: 'Pink Star', value: '10', color: 'text-pink-500' },
            { name: 'Bronze Star', value: '50', color: 'text-orange-700' },
            { name: 'Silver Star', value: '200', color: 'text-gray-400' },
            { name: 'Gold Star', value: '500', color: 'text-yellow-500' },
            { name: 'Platinum Star', value: '7,500', color: 'text-cyan-400' },
            { name: 'Diamond Star', value: '10,000', color: 'text-blue-500' },
          ].map((star) => (
            <Card key={star.name} className="p-6 text-center space-y-3 hover:scale-105 transition-transform">
              <Star className={`w-12 h-12 mx-auto ${star.color} fill-current`} />
              <h3 className="font-semibold">{star.name}</h3>
              <p className="text-2xl font-bold">{star.value}</p>
              <p className="text-xs text-muted-foreground">coins</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Simple Pricing</h2>
          <p className="text-xl text-muted-foreground">Choose the plan that works for you</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            { duration: '1 Month', price: '$4.99', savings: null },
            { duration: '3 Months', price: '$10.99', savings: 'Save $4' },
            { duration: '6 Months', price: '$16.99', savings: 'Save $13' },
            { duration: '1 Year', price: '$29.99', savings: 'Save $30' },
          ].map((plan) => (
            <Card key={plan.duration} className="p-6 space-y-6 hover:shadow-xl transition-shadow relative">
              {plan.savings && (
                <div className="absolute -top-3 right-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                  {plan.savings}
                </div>
              )}
              <div className="text-center space-y-2">
                <h3 className="text-xl font-semibold">{plan.duration}</h3>
                <div className="text-4xl font-bold">{plan.price}</div>
              </div>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                    <span className="text-green-500 text-xs">✓</span>
                  </div>
                  Unlimited anime streaming
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                    <span className="text-green-500 text-xs">✓</span>
                  </div>
                  HD quality playback
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                    <span className="text-green-500 text-xs">✓</span>
                  </div>
                  RGB theme customization
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                    <span className="text-green-500 text-xs">✓</span>
                  </div>
                  All social features
                </li>
              </ul>
              <Button className="w-full">Subscribe Now</Button>
            </Card>
          ))}
        </div>

        <p className="text-center text-muted-foreground mt-8">
          Social media features are <span className="font-semibold text-foreground">always free</span>. 
          Subscription only required for anime streaming.
        </p>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="p-12 text-center space-y-6 bg-gradient-to-br from-primary/10 to-purple-500/10">
          <h2 className="text-4xl font-bold">Ready to Join STELLAKU?</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Start watching anime, sharing moments, and connecting with fellow fans today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" className="text-lg px-8">
              Create Free Account
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8">
              Learn More
            </Button>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="relative w-8 h-8">
                  <Image 
                    src="/logo.png" 
                    alt="STELLAKU" 
                    fill
                    className="object-contain dark:invert"
                  />
                </div>
                <span className="font-bold text-lg">STELLAKU</span>
              </div>
              <p className="text-sm text-muted-foreground">
                The ultimate anime streaming and social media platform.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Guidelines</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 STELLAKU. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
