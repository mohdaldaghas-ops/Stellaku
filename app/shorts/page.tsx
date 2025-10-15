'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Heart, MessageCircle, Share2, Star, Play, Volume2, VolumeX } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function ShortsPage() {
  const [isMuted, setIsMuted] = useState(false);
  const [likedShorts, setLikedShorts] = useState<number[]>([]);

  const shorts = [
    {
      id: 1,
      user: 'AnimeKing',
      hasPlatinumStar: true,
      title: 'Epic Attack on Titan moment! 🔥',
      likes: 12500,
      comments: 234,
      shares: 89,
      views: '1.2M',
    },
    {
      id: 2,
      user: 'OtakuQueen',
      hasDiamondStar: true,
      title: 'Demon Slayer animation is insane!',
      likes: 25000,
      comments: 456,
      shares: 123,
      views: '2.5M',
    },
    {
      id: 3,
      user: 'NarutoFan',
      hasPlatinumStar: false,
      title: 'Best Naruto fight scenes compilation',
      likes: 8900,
      comments: 178,
      shares: 45,
      views: '890K',
    },
    {
      id: 4,
      user: 'AnimeLover',
      hasPlatinumStar: true,
      title: 'Top 10 anime openings of 2024',
      likes: 15600,
      comments: 312,
      shares: 67,
      views: '1.5M',
    },
  ];

  const followingShorts = shorts.slice(0, 2);
  const forYouShorts = shorts;

  const toggleLike = (shortId: number) => {
    setLikedShorts(prev => 
      prev.includes(shortId) 
        ? prev.filter(id => id !== shortId)
        : [...prev, shortId]
    );
  };

  const ShortCard = ({ short }: { short: typeof shorts[0] }) => (
    <Card className="relative h-[600px] overflow-hidden group">
      {/* Video Background Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 flex items-center justify-center">
        <Play className="w-24 h-24 text-white/80" />
      </div>

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

      {/* Top Info */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <Avatar className="w-10 h-10 border-2 border-white">
            <AvatarFallback>{short.user[0]}</AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-1">
              <span className="text-white font-semibold text-sm">{short.user}</span>
              {short.hasPlatinumStar && (
                <Star className="w-3 h-3 text-cyan-400 fill-cyan-400" />
              )}
              {short.hasDiamondStar && (
                <Star className="w-3 h-3 text-blue-500 fill-blue-500" />
              )}
            </div>
          </div>
          <Button size="sm" variant="secondary" className="ml-2">
            Follow
          </Button>
        </div>
        <Button
          size="icon"
          variant="ghost"
          className="text-white"
          onClick={() => setIsMuted(!isMuted)}
        >
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </Button>
      </div>

      {/* Bottom Info */}
      <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
        <h3 className="text-white font-semibold mb-2">{short.title}</h3>
        <p className="text-white/80 text-sm mb-4">{short.views} views</p>
      </div>

      {/* Action Buttons */}
      <div className="absolute right-4 bottom-20 flex flex-col gap-4 z-10">
        <div className="flex flex-col items-center">
          <Button
            size="icon"
            variant="ghost"
            className={`rounded-full w-12 h-12 ${
              likedShorts.includes(short.id) ? 'text-red-500' : 'text-white'
            }`}
            onClick={() => toggleLike(short.id)}
          >
            <Heart className={`w-6 h-6 ${likedShorts.includes(short.id) ? 'fill-red-500' : ''}`} />
          </Button>
          <span className="text-white text-sm font-semibold mt-1">
            {(short.likes + (likedShorts.includes(short.id) ? 1 : 0)).toLocaleString()}
          </span>
        </div>

        <div className="flex flex-col items-center">
          <Button
            size="icon"
            variant="ghost"
            className="rounded-full w-12 h-12 text-white"
          >
            <MessageCircle className="w-6 h-6" />
          </Button>
          <span className="text-white text-sm font-semibold mt-1">
            {short.comments}
          </span>
        </div>

        <div className="flex flex-col items-center">
          <Button
            size="icon"
            variant="ghost"
            className="rounded-full w-12 h-12 text-white"
          >
            <Share2 className="w-6 h-6" />
          </Button>
          <span className="text-white text-sm font-semibold mt-1">
            {short.shares}
          </span>
        </div>
      </div>
    </Card>
  );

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
            <Link href="/shorts" className="text-sm font-medium">Shorts</Link>
            <Link href="/live" className="text-sm text-muted-foreground hover:text-foreground">Live</Link>
            <Link href="/messages" className="text-sm text-muted-foreground hover:text-foreground">Messages</Link>
            <Link href="/profile" className="text-sm text-muted-foreground hover:text-foreground">Profile</Link>
          </nav>

          <Link href="/profile">
            <Button>My Profile</Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold">Shorts</h1>
            <Badge variant="secondary" className="text-sm">
              Swipe up/down to browse
            </Badge>
          </div>

          <Tabs defaultValue="foryou" className="w-full">
            <TabsList className="w-full mb-6">
              <TabsTrigger value="following" className="flex-1">
                Following
              </TabsTrigger>
              <TabsTrigger value="foryou" className="flex-1">
                For You
              </TabsTrigger>
            </TabsList>

            {/* Following Tab */}
            <TabsContent value="following" className="space-y-6">
              {followingShorts.map((short) => (
                <ShortCard key={short.id} short={short} />
              ))}
              <Card className="p-8 text-center">
                <h3 className="text-xl font-semibold mb-2">You're all caught up!</h3>
                <p className="text-muted-foreground mb-4">
                  Follow more users to see their shorts here
                </p>
                <Link href="/discover">
                  <Button>Discover Users</Button>
                </Link>
              </Card>
            </TabsContent>

            {/* For You Tab */}
            <TabsContent value="foryou" className="space-y-6">
              {forYouShorts.map((short) => (
                <ShortCard key={short.id} short={short} />
              ))}
              <Card className="p-8 text-center">
                <h3 className="text-xl font-semibold mb-2">More shorts coming soon!</h3>
                <p className="text-muted-foreground mb-4">
                  Check back later for more amazing anime content
                </p>
                <Link href="/dashboard">
                  <Button>Back to Feed</Button>
                </Link>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
