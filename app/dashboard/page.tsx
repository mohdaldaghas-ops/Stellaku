'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Star, Heart, MessageCircle, Share2, Play, TrendingUp, Users, Video } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function DashboardPage() {
  const mockPosts = [
    {
      id: 1,
      user: { name: 'AnimeKing', username: 'animeking', avatar: '', hasPlatinumStar: true },
      content: 'Just watched the latest episode! This scene was incredible! 🔥',
      mediaType: 'anime_clip',
      likes: 234,
      comments: 45,
      timestamp: '2 hours ago',
    },
    {
      id: 2,
      user: { name: 'OtakuQueen', username: 'otakuqueen', avatar: '', hasDiamondStar: true },
      content: 'My favorite character moment from today\'s episode',
      mediaType: 'image',
      likes: 567,
      comments: 89,
      timestamp: '4 hours ago',
    },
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
            <Link href="/dashboard" className="text-sm font-medium">Feed</Link>
            <Link href="/anime" className="text-sm text-muted-foreground hover:text-foreground">Anime</Link>
            <Link href="/live" className="text-sm text-muted-foreground hover:text-foreground">Live</Link>
            <Link href="/messages" className="text-sm text-muted-foreground hover:text-foreground">Messages</Link>
            <Link href="/profile" className="text-sm text-muted-foreground hover:text-foreground">Profile</Link>
          </nav>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon">
              <MessageCircle className="h-5 w-5" />
            </Button>
            <Link href="/profile">
              <Avatar>
                <AvatarImage src="" />
                <AvatarFallback>ME</AvatarFallback>
              </Avatar>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left Sidebar */}
          <div className="lg:col-span-3 space-y-4">
            <Card className="p-4">
              <div className="flex items-center gap-3 mb-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage src="" />
                  <AvatarFallback>ME</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-semibold">My Profile</h3>
                  <p className="text-sm text-muted-foreground">@myusername</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-sm">
                <div>
                  <div className="font-bold">234</div>
                  <div className="text-muted-foreground">Posts</div>
                </div>
                <div>
                  <div className="font-bold">1.2K</div>
                  <div className="text-muted-foreground">Followers</div>
                </div>
                <div>
                  <div className="font-bold">456</div>
                  <div className="text-muted-foreground">Following</div>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="font-semibold mb-3">Trending Anime</h3>
              <div className="space-y-3">
                {['Attack on Titan', 'Demon Slayer', 'Jujutsu Kaisen'].map((anime) => (
                  <div key={anime} className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <span className="text-sm">{anime}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="font-semibold mb-3">Live Now</h3>
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="relative">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback>U{i}</AvatarFallback>
                      </Avatar>
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-background"></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">User {i}</p>
                      <p className="text-xs text-muted-foreground">234 watching</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Main Feed */}
          <div className="lg:col-span-6 space-y-4">
            {/* Create Post */}
            <Card className="p-4">
              <div className="flex gap-3">
                <Avatar>
                  <AvatarFallback>ME</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Share your thoughts about anime..."
                    className="w-full bg-muted rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <div className="flex items-center gap-2 mt-3">
                    <Button size="sm" variant="ghost">
                      <Play className="w-4 h-4 mr-2" />
                      Clip
                    </Button>
                    <Button size="sm" variant="ghost">
                      <Video className="w-4 h-4 mr-2" />
                      Video
                    </Button>
                    <Button size="sm" className="ml-auto">
                      Post
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Posts Feed */}
            {mockPosts.map((post) => (
              <Card key={post.id} className="p-4">
                <div className="flex items-start gap-3">
                  <Avatar>
                    <AvatarFallback>{post.user.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold">{post.user.name}</span>
                      {post.user.hasPlatinumStar && (
                        <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                      )}
                      {post.user.hasDiamondStar && (
                        <Star className="w-4 h-4 text-blue-500 fill-blue-500" />
                      )}
                      <span className="text-sm text-muted-foreground">@{post.user.username}</span>
                      <span className="text-sm text-muted-foreground">· {post.timestamp}</span>
                    </div>
                    <p className="mb-3">{post.content}</p>
                    
                    {/* Mock Media */}
                    <div className="bg-muted rounded-lg h-64 mb-3 flex items-center justify-center">
                      <Play className="w-12 h-12 text-muted-foreground" />
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-6 text-muted-foreground">
                      <button className="flex items-center gap-2 hover:text-red-500 transition-colors">
                        <Heart className="w-5 h-5" />
                        <span className="text-sm">{post.likes}</span>
                      </button>
                      <button className="flex items-center gap-2 hover:text-primary transition-colors">
                        <MessageCircle className="w-5 h-5" />
                        <span className="text-sm">{post.comments}</span>
                      </button>
                      <button className="flex items-center gap-2 hover:text-primary transition-colors">
                        <Share2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-3 space-y-4">
            <Card className="p-4">
              <h3 className="font-semibold mb-3">Daily Tasks</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <span className="text-sm">Watch 3 episodes</span>
                  </div>
                  <Badge variant="secondary">+50</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                    <span className="text-sm">Post 2 clips</span>
                  </div>
                  <Badge variant="secondary">+30</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                    <span className="text-sm">Get 10 likes</span>
                  </div>
                  <Badge variant="secondary">+20</Badge>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="font-semibold mb-3">Your Ranking</h3>
              <div className="text-center space-y-3">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-500/20">
                  <Star className="w-8 h-8 text-orange-700 fill-orange-700" />
                </div>
                <div>
                  <div className="font-bold text-lg">Bronze Tier</div>
                  <div className="text-sm text-muted-foreground">1,234 points</div>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-orange-700 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
                <p className="text-xs text-muted-foreground">766 points to Silver</p>
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="font-semibold mb-3">Suggested Users</h3>
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback>U{i}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">User {i}</p>
                      <p className="text-xs text-muted-foreground">1.2K followers</p>
                    </div>
                    <Button size="sm" variant="outline">Follow</Button>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
