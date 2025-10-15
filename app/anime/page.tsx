'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Play, Star, TrendingUp, Clock, Calendar } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function AnimePage() {
  const animeList = [
    { id: 1, title: 'Attack on Titan', episodes: 87, rating: 9.0, status: 'Completed', genre: 'Action' },
    { id: 2, title: 'Demon Slayer', episodes: 55, rating: 8.7, status: 'Ongoing', genre: 'Action' },
    { id: 3, title: 'Jujutsu Kaisen', episodes: 47, rating: 8.6, status: 'Ongoing', genre: 'Action' },
    { id: 4, title: 'My Hero Academia', episodes: 138, rating: 8.4, status: 'Ongoing', genre: 'Action' },
    { id: 5, title: 'One Piece', episodes: 1000, rating: 8.9, status: 'Ongoing', genre: 'Adventure' },
    { id: 6, title: 'Naruto', episodes: 720, rating: 8.3, status: 'Completed', genre: 'Action' },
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
            <Link href="/anime" className="text-sm font-medium">Anime</Link>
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
        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Search for anime..."
              className="pl-10 h-12 text-lg"
            />
          </div>
        </div>

        {/* Featured Banner */}
        <Card className="mb-8 overflow-hidden">
          <div className="relative h-80 bg-gradient-to-r from-blue-500/20 to-purple-500/20 flex items-center">
            <div className="container mx-auto px-8">
              <Badge className="mb-4">Featured</Badge>
              <h2 className="text-4xl font-bold mb-4">Attack on Titan: Final Season</h2>
              <p className="text-lg text-muted-foreground mb-6 max-w-2xl">
                The epic conclusion to humanity's fight for survival. Watch the final episodes now.
              </p>
              <div className="flex gap-3">
                <Button size="lg">
                  <Play className="w-5 h-5 mr-2" />
                  Watch Now
                </Button>
                <Button size="lg" variant="outline">
                  More Info
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Categories */}
        <Tabs defaultValue="trending" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="trending">
              <TrendingUp className="w-4 h-4 mr-2" />
              Trending
            </TabsTrigger>
            <TabsTrigger value="new">
              <Clock className="w-4 h-4 mr-2" />
              New Releases
            </TabsTrigger>
            <TabsTrigger value="popular">
              <Star className="w-4 h-4 mr-2" />
              Popular
            </TabsTrigger>
            <TabsTrigger value="schedule">
              <Calendar className="w-4 h-4 mr-2" />
              Schedule
            </TabsTrigger>
          </TabsList>

          <TabsContent value="trending" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {animeList.map((anime) => (
                <Card key={anime.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="aspect-video bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center relative">
                    <Play className="w-16 h-16 text-white/80" />
                    <Badge className="absolute top-3 right-3">{anime.status}</Badge>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg mb-2">{anime.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span>{anime.rating}</span>
                      </div>
                      <span>{anime.episodes} episodes</span>
                      <Badge variant="secondary">{anime.genre}</Badge>
                    </div>
                    <Button className="w-full">
                      <Play className="w-4 h-4 mr-2" />
                      Watch Now
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="new" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {animeList.slice(0, 3).map((anime) => (
                <Card key={anime.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="aspect-video bg-gradient-to-br from-green-500/20 to-blue-500/20 flex items-center justify-center relative">
                    <Play className="w-16 h-16 text-white/80" />
                    <Badge className="absolute top-3 right-3 bg-green-500">New</Badge>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg mb-2">{anime.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span>{anime.rating}</span>
                      </div>
                      <span>{anime.episodes} episodes</span>
                    </div>
                    <Button className="w-full">
                      <Play className="w-4 h-4 mr-2" />
                      Watch Now
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="popular" className="space-y-6">
            <div className="space-y-4">
              {animeList.map((anime, index) => (
                <Card key={anime.id} className="p-4 hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="text-4xl font-bold text-muted-foreground w-12 text-center">
                      {index + 1}
                    </div>
                    <div className="w-32 h-20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded flex items-center justify-center">
                      <Play className="w-8 h-8 text-white/80" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-1">{anime.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          <span>{anime.rating}</span>
                        </div>
                        <span>{anime.episodes} episodes</span>
                        <Badge variant="secondary">{anime.genre}</Badge>
                      </div>
                    </div>
                    <Button>
                      <Play className="w-4 h-4 mr-2" />
                      Watch
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="schedule" className="space-y-6">
            <div className="space-y-6">
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => (
                <div key={day}>
                  <h3 className="text-xl font-bold mb-4">{day}</h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {animeList.slice(0, 4).map((anime) => (
                      <Card key={anime.id} className="p-3 hover:shadow-lg transition-shadow cursor-pointer">
                        <div className="aspect-video bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded mb-2 flex items-center justify-center">
                          <Play className="w-8 h-8 text-white/80" />
                        </div>
                        <h4 className="font-semibold text-sm mb-1">{anime.title}</h4>
                        <p className="text-xs text-muted-foreground">Episode {anime.episodes + 1}</p>
                        <p className="text-xs text-primary">8:00 PM</p>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Subscription CTA */}
        <Card className="mt-12 p-8 text-center bg-gradient-to-br from-primary/10 to-purple-500/10">
          <h2 className="text-3xl font-bold mb-4">Unlock Unlimited Anime</h2>
          <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
            Subscribe now to watch thousands of anime episodes and movies in HD quality.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold">$4.99/mo</div>
              <div className="text-sm text-muted-foreground">Monthly</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">$29.99/yr</div>
              <div className="text-sm text-muted-foreground">Save $30</div>
            </div>
          </div>
          <Button size="lg" className="mt-6">
            Subscribe Now
          </Button>
        </Card>
      </div>
    </div>
  );
}
