'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Star, Users, Eye, Gift, MessageCircle, Video } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface GiftAnimation {
  id: number;
  gift: string;
  color: string;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic';
}

export default function LivePage() {
  const [giftAnimations, setGiftAnimations] = useState<GiftAnimation[]>([]);

  const liveStreams = [
    { id: 1, streamer: 'AnimeKing', viewers: 1234, title: 'Watching Attack on Titan Together!', hasPlatinumStar: true },
    { id: 2, streamer: 'OtakuQueen', viewers: 856, title: 'Demon Slayer Marathon Stream', hasDiamondStar: true },
    { id: 3, streamer: 'NarutoFan', viewers: 543, title: 'Discussing Latest Episode', hasPlatinumStar: false },
    { id: 4, streamer: 'AnimeLover', viewers: 432, title: 'Chill Anime Chat', hasPlatinumStar: true },
  ];

  const starGifts = [
    { name: 'Pink Star', value: 10, color: 'text-pink-400', fillColor: 'fill-pink-400', rarity: 'common' as const },
    { name: 'Bronze Star', value: 50, color: 'text-orange-600', fillColor: 'fill-orange-600', rarity: 'uncommon' as const },
    { name: 'Silver Star', value: 200, color: 'text-gray-400', fillColor: 'fill-gray-400', rarity: 'rare' as const },
    { name: 'Gold Star', value: 500, color: 'text-yellow-500', fillColor: 'fill-yellow-500', rarity: 'epic' as const },
    { name: 'Platinum Star', value: 7500, color: 'text-cyan-400', fillColor: 'fill-cyan-400', rarity: 'legendary' as const },
    { name: 'Diamond Star', value: 10000, color: 'text-blue-500', fillColor: 'fill-blue-500', rarity: 'mythic' as const },
  ];

  const sendGift = (gift: typeof starGifts[0]) => {
    const newAnimation: GiftAnimation = {
      id: Date.now(),
      gift: gift.name,
      color: gift.color,
      rarity: gift.rarity,
    };
    
    setGiftAnimations(prev => [...prev, newAnimation]);
    
    // Remove animation after it completes
    setTimeout(() => {
      setGiftAnimations(prev => prev.filter(a => a.id !== newAnimation.id));
    }, 3000);
  };

  const getAnimationClass = (rarity: string) => {
    switch (rarity) {
      case 'common':
        return 'animate-bounce';
      case 'uncommon':
        return 'animate-pulse';
      case 'rare':
        return 'animate-spin';
      case 'epic':
        return 'animate-bounce';
      case 'legendary':
        return 'animate-pulse';
      case 'mythic':
        return 'animate-ping';
      default:
        return 'animate-bounce';
    }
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
            <Link href="/live" className="text-sm font-medium">Live</Link>
            <Link href="/messages" className="text-sm text-muted-foreground hover:text-foreground">Messages</Link>
            <Link href="/profile" className="text-sm text-muted-foreground hover:text-foreground">Profile</Link>
          </nav>

          <Button>
            <Video className="w-4 h-4 mr-2" />
            Go Live
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-9 space-y-6 relative">
            {/* Gift Animations Overlay */}
            <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
              {giftAnimations.map((animation) => (
                <div
                  key={animation.id}
                  className={`absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 ${getAnimationClass(animation.rarity)}`}
                  style={{
                    animation: `giftFloat 3s ease-out forwards`,
                  }}
                >
                  <div className="relative">
                    <Star className={`w-32 h-32 ${animation.color} ${animation.color.replace('text-', 'fill-')}`} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-white font-bold text-2xl drop-shadow-lg">
                        {animation.gift}
                      </span>
                    </div>
                    {/* Sparkle effects based on rarity */}
                    {animation.rarity === 'legendary' && (
                      <>
                        <div className="absolute -top-4 -left-4 w-4 h-4 bg-cyan-400 rounded-full animate-ping"></div>
                        <div className="absolute -top-4 -right-4 w-4 h-4 bg-cyan-400 rounded-full animate-ping delay-100"></div>
                        <div className="absolute -bottom-4 -left-4 w-4 h-4 bg-cyan-400 rounded-full animate-ping delay-200"></div>
                        <div className="absolute -bottom-4 -right-4 w-4 h-4 bg-cyan-400 rounded-full animate-ping delay-300"></div>
                      </>
                    )}
                    {animation.rarity === 'mythic' && (
                      <>
                        <div className="absolute inset-0 border-4 border-blue-500 rounded-full animate-ping"></div>
                        <div className="absolute inset-0 border-4 border-purple-500 rounded-full animate-ping delay-150"></div>
                        <div className="absolute -top-8 -left-8 w-8 h-8 bg-blue-500 rounded-full animate-bounce"></div>
                        <div className="absolute -top-8 -right-8 w-8 h-8 bg-purple-500 rounded-full animate-bounce delay-100"></div>
                        <div className="absolute -bottom-8 -left-8 w-8 h-8 bg-pink-500 rounded-full animate-bounce delay-200"></div>
                        <div className="absolute -bottom-8 -right-8 w-8 h-8 bg-cyan-500 rounded-full animate-bounce delay-300"></div>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Live Streams Grid */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Live Now</h2>
                <Badge variant="destructive" className="animate-pulse">
                  <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
                  {liveStreams.length} Live
                </Badge>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {liveStreams.map((stream) => (
                  <Card key={stream.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="relative aspect-video bg-gradient-to-br from-red-500/20 to-purple-500/20 flex items-center justify-center">
                      <Video className="w-16 h-16 text-white/80" />
                      <Badge variant="destructive" className="absolute top-3 left-3">
                        <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
                        LIVE
                      </Badge>
                      <div className="absolute top-3 right-3 bg-black/60 px-2 py-1 rounded flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        <span className="text-sm font-medium">{stream.viewers}</span>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-start gap-3">
                        <Avatar>
                          <AvatarFallback>{stream.streamer[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h3 className="font-bold mb-1">{stream.title}</h3>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">{stream.streamer}</span>
                            {stream.hasPlatinumStar && (
                              <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                            )}
                            {stream.hasDiamondStar && (
                              <Star className="w-4 h-4 text-blue-500 fill-blue-500" />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Requirements Card */}
            <Card className="p-6 bg-gradient-to-r from-purple-500/10 to-pink-500/10">
              <h3 className="text-xl font-bold mb-4">Want to Go Live?</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="flex items-start gap-3">
                  <Users className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">1,000 Followers Required</h4>
                    <p className="text-sm text-muted-foreground">Build your audience first</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Gift className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Receive Star Gifts</h4>
                    <p className="text-sm text-muted-foreground">Earn from your streams</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Engage with Fans</h4>
                    <p className="text-sm text-muted-foreground">Build your community</p>
                  </div>
                </div>
              </div>
              <Button className="mt-6 w-full md:w-auto">Start Building Your Audience</Button>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-3 space-y-6">
            {/* Star Gifts */}
            <Card className="p-4">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Gift className="w-5 h-5" />
                Star Gifts
              </h3>
              <div className="space-y-3">
                {starGifts.map((gift) => (
                  <button
                    key={gift.name}
                    onClick={() => sendGift(gift)}
                    className="w-full flex items-center justify-between p-2 rounded hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <Star className={`w-5 h-5 ${gift.color} ${gift.fillColor}`} />
                      <span className="font-medium text-sm">{gift.name}</span>
                    </div>
                    <span className="text-sm font-bold">{gift.value}</span>
                  </button>
                ))}
              </div>
              <Link href="/shop">
                <Button className="w-full mt-4" variant="outline">
                  Buy Coins
                </Button>
              </Link>
            </Card>

            {/* Top Streamers */}
            <Card className="p-4">
              <h3 className="font-bold mb-4">Top Streamers</h3>
              <div className="space-y-3">
                {liveStreams.map((stream, index) => (
                  <div key={stream.id} className="flex items-center gap-3">
                    <div className="text-lg font-bold text-muted-foreground w-6">{index + 1}</div>
                    <Avatar className="w-10 h-10">
                      <AvatarFallback>{stream.streamer[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1">
                        <p className="font-semibold text-sm truncate">{stream.streamer}</p>
                        {stream.hasPlatinumStar && (
                          <Star className="w-3 h-3 text-cyan-400 fill-cyan-400" />
                        )}
                        {stream.hasDiamondStar && (
                          <Star className="w-3 h-3 text-blue-500 fill-blue-500" />
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">{stream.viewers} viewers</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* User Stats */}
            <Card className="p-4">
              <h3 className="font-bold mb-4">Your Stats</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Followers</p>
                  <p className="text-2xl font-bold">234 / 1,000</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Earnings</p>
                  <p className="text-2xl font-bold">$0.00</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Stars Received</p>
                  <p className="text-2xl font-bold">0</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Gain 766 more followers to unlock live streaming!
              </p>
            </Card>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes giftFloat {
          0% {
            transform: translate(-50%, -50%) scale(0) rotate(0deg);
            opacity: 0;
          }
          20% {
            transform: translate(-50%, -50%) scale(1.2) rotate(180deg);
            opacity: 1;
          }
          80% {
            transform: translate(-50%, -80%) scale(1) rotate(360deg);
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -120%) scale(0.5) rotate(540deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
