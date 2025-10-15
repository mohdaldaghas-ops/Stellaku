'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Star, TrendingUp, Users, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function DiscoverPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const suggestedUsers = [
    { id: 1, username: 'AnimeKing', followers: 12500, bio: 'Anime reviewer & content creator', hasPlatinumStar: true, isFollowing: false },
    { id: 2, username: 'OtakuQueen', followers: 25000, bio: 'Cosplayer & anime enthusiast', hasDiamondStar: true, isFollowing: false },
    { id: 3, username: 'NarutoFan', followers: 8900, bio: 'Naruto is life 🍜', hasPlatinumStar: false, isFollowing: false },
    { id: 4, username: 'AnimeLover', followers: 15600, bio: 'Watching anime since 2005', hasPlatinumStar: true, isFollowing: true },
    { id: 5, username: 'MangaReader', followers: 6700, bio: 'Manga > Anime (sometimes)', hasPlatinumStar: false, isFollowing: false },
    { id: 6, username: 'SakuraFan', followers: 11200, bio: 'Magical girl anime lover ✨', hasPlatinumStar: true, isFollowing: false },
  ];

  const trendingUsers = [
    { id: 7, username: 'RisingStreamer', followers: 45000, bio: 'Live streaming daily!', hasPlatinumStar: true, growth: '+2.5K' },
    { id: 8, username: 'NewAnimeReviewer', followers: 18000, bio: 'Honest anime reviews', hasPlatinumStar: true, growth: '+1.8K' },
    { id: 9, username: 'ClipMaster', followers: 32000, bio: 'Best anime clips & edits', hasPlatinumStar: true, growth: '+3.2K' },
  ];

  const categories = [
    { name: 'Streamers', count: 234, icon: '🎥' },
    { name: 'Reviewers', count: 156, icon: '⭐' },
    { name: 'Cosplayers', count: 189, icon: '👗' },
    { name: 'Artists', count: 312, icon: '🎨' },
    { name: 'Editors', count: 98, icon: '✂️' },
    { name: 'Writers', count: 67, icon: '✍️' },
  ];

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
            <Link href="/messages" className="text-sm text-muted-foreground hover:text-foreground">Messages</Link>
            <Link href="/discover" className="text-sm font-medium">Discover</Link>
            <Link href="/profile" className="text-sm text-muted-foreground hover:text-foreground">Profile</Link>
          </nav>

          <Link href="/profile">
            <Button>My Profile</Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Search Section */}
        <div className="max-w-2xl mx-auto mb-8">
          <h1 className="text-3xl font-bold mb-4 text-center">Discover Users</h1>
          <p className="text-muted-foreground text-center mb-6">
            Find and follow anime fans, streamers, and content creators
          </p>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Search for users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-lg"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Card key={category.name} className="p-4 text-center hover:shadow-lg transition-shadow cursor-pointer">
                <div className="text-3xl mb-2">{category.icon}</div>
                <h3 className="font-semibold mb-1">{category.name}</h3>
                <p className="text-sm text-muted-foreground">{category.count} users</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="suggested" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="suggested">
              <Sparkles className="w-4 h-4 mr-2" />
              Suggested
            </TabsTrigger>
            <TabsTrigger value="trending">
              <TrendingUp className="w-4 h-4 mr-2" />
              Trending
            </TabsTrigger>
            <TabsTrigger value="popular">
              <Users className="w-4 h-4 mr-2" />
              Popular
            </TabsTrigger>
          </TabsList>

          {/* Suggested Users */}
          <TabsContent value="suggested" className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              {suggestedUsers.map((user) => (
                <Card key={user.id} className="p-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-16 h-16">
                      <AvatarFallback className="text-lg">{user.username[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-lg">{user.username}</h3>
                        {user.hasPlatinumStar && (
                          <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                        )}
                        {user.hasDiamondStar && (
                          <Star className="w-4 h-4 text-blue-500 fill-blue-500" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{user.bio}</p>
                      <p className="text-sm font-semibold mb-3">
                        {user.followers.toLocaleString()} followers
                      </p>
                      <Button 
                        className="w-full" 
                        variant={user.isFollowing ? "outline" : "default"}
                      >
                        {user.isFollowing ? 'Following' : 'Follow'}
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Trending Users */}
          <TabsContent value="trending" className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              {trendingUsers.map((user) => (
                <Card key={user.id} className="p-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-16 h-16">
                      <AvatarFallback className="text-lg">{user.username[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-lg">{user.username}</h3>
                        {user.hasPlatinumStar && (
                          <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                        )}
                        <Badge variant="secondary" className="ml-auto">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          {user.growth}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{user.bio}</p>
                      <p className="text-sm font-semibold mb-3">
                        {user.followers.toLocaleString()} followers
                      </p>
                      <Button className="w-full">Follow</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Popular Users */}
          <TabsContent value="popular" className="space-y-4">
            <div className="space-y-4">
              {suggestedUsers.sort((a, b) => b.followers - a.followers).map((user, index) => (
                <Card key={user.id} className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="text-3xl font-bold text-muted-foreground w-12 text-center">
                      {index + 1}
                    </div>
                    <Avatar className="w-14 h-14">
                      <AvatarFallback className="text-lg">{user.username[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold">{user.username}</h3>
                        {user.hasPlatinumStar && (
                          <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                        )}
                        {user.hasDiamondStar && (
                          <Star className="w-4 h-4 text-blue-500 fill-blue-500" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{user.bio}</p>
                      <p className="text-sm font-semibold mt-1">
                        {user.followers.toLocaleString()} followers
                      </p>
                    </div>
                    <Button variant={user.isFollowing ? "outline" : "default"}>
                      {user.isFollowing ? 'Following' : 'Follow'}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
