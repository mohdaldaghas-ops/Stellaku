'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Star, Settings, MapPin, Calendar, Link as LinkIcon, Heart, MessageCircle, Play } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function ProfilePage() {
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
            <Link href="/profile" className="text-sm font-medium">Profile</Link>
          </nav>

          <Link href="/settings">
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 max-w-5xl">
        {/* Profile Header */}
        <Card className="p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-6">
            <Avatar className="w-32 h-32">
              <AvatarImage src="" />
              <AvatarFallback className="text-4xl">ME</AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold">My Username</h1>
                <Star className="w-6 h-6 text-cyan-400 fill-cyan-400" />
                <Badge variant="secondary">Male</Badge>
              </div>
              
              <p className="text-muted-foreground mb-4">@myusername</p>
              
              <p className="mb-4">
                Anime enthusiast 🎌 | Love action and fantasy series | Always watching the latest episodes
              </p>
              
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>Joined January 2025</span>
                </div>
                <div className="flex items-center gap-1">
                  <LinkIcon className="w-4 h-4" />
                  <a href="#" className="text-primary hover:underline">mywebsite.com</a>
                </div>
              </div>
              
              <div className="flex gap-6 mb-4">
                <div>
                  <span className="font-bold">234</span>
                  <span className="text-muted-foreground ml-1">Posts</span>
                </div>
                <div>
                  <span className="font-bold">7,234</span>
                  <span className="text-muted-foreground ml-1">Followers</span>
                </div>
                <div>
                  <span className="font-bold">456</span>
                  <span className="text-muted-foreground ml-1">Following</span>
                </div>
              </div>
              
              <div className="flex gap-3">
                <Button>Edit Profile</Button>
                <Button variant="outline">Share Profile</Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center">
                <Star className="w-6 h-6 text-orange-700 fill-orange-700" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Ranking</div>
                <div className="font-bold">Bronze Tier</div>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
                <Star className="w-6 h-6 text-blue-500 fill-blue-500" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Stars Earned</div>
                <div className="font-bold">1,234</div>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                <Play className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Episodes Watched</div>
                <div className="font-bold">567</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="w-full justify-start mb-6">
            <TabsTrigger value="posts">Posts</TabsTrigger>
            <TabsTrigger value="clips">Anime Clips</TabsTrigger>
            <TabsTrigger value="liked">Liked</TabsTrigger>
            <TabsTrigger value="media">Media</TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="p-4">
                <div className="flex items-start gap-3">
                  <Avatar>
                    <AvatarFallback>ME</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold">My Username</span>
                      <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                      <span className="text-sm text-muted-foreground">@myusername</span>
                      <span className="text-sm text-muted-foreground">· 2h ago</span>
                    </div>
                    <p className="mb-3">Just finished watching the latest episode! The animation was incredible! 🔥</p>
                    
                    <div className="bg-muted rounded-lg h-64 mb-3 flex items-center justify-center">
                      <Play className="w-12 h-12 text-muted-foreground" />
                    </div>

                    <div className="flex items-center gap-6 text-muted-foreground">
                      <button className="flex items-center gap-2 hover:text-red-500 transition-colors">
                        <Heart className="w-5 h-5" />
                        <span className="text-sm">234</span>
                      </button>
                      <button className="flex items-center gap-2 hover:text-primary transition-colors">
                        <MessageCircle className="w-5 h-5" />
                        <span className="text-sm">45</span>
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="clips" className="grid md:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-muted flex items-center justify-center">
                  <Play className="w-12 h-12 text-muted-foreground" />
                </div>
                <div className="p-3">
                  <p className="font-medium text-sm mb-1">Epic Fight Scene</p>
                  <p className="text-xs text-muted-foreground">234 likes · 45 comments</p>
                </div>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="liked" className="space-y-4">
            <p className="text-center text-muted-foreground py-12">
              Posts you've liked will appear here
            </p>
          </TabsContent>

          <TabsContent value="media" className="grid md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="aspect-square bg-muted rounded-lg"></div>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
