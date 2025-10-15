'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Search, Send, MoreVertical, Phone, Video, Image as ImageIcon, Smile, Paperclip, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function MessagesPage() {
  const [selectedChat, setSelectedChat] = useState(1);
  const [messageText, setMessageText] = useState('');

  const conversations = [
    { 
      id: 1, 
      user: 'AnimeKing', 
      lastMessage: 'Did you watch the latest episode?', 
      time: '2m ago', 
      unread: 2,
      online: true,
      hasPlatinumStar: true
    },
    { 
      id: 2, 
      user: 'OtakuQueen', 
      lastMessage: 'Thanks for the recommendation!', 
      time: '15m ago', 
      unread: 0,
      online: true,
      hasDiamondStar: true
    },
    { 
      id: 3, 
      user: 'NarutoFan', 
      lastMessage: 'See you at the stream later', 
      time: '1h ago', 
      unread: 0,
      online: false,
      hasPlatinumStar: false
    },
    { 
      id: 4, 
      user: 'AnimeLover', 
      lastMessage: 'That was hilarious 😂', 
      time: '3h ago', 
      unread: 1,
      online: false,
      hasPlatinumStar: true
    },
    { 
      id: 5, 
      user: 'MangaReader', 
      lastMessage: 'Have you read the manga?', 
      time: '1d ago', 
      unread: 0,
      online: false,
      hasPlatinumStar: false
    },
  ];

  const messages = [
    { id: 1, sender: 'AnimeKing', text: 'Hey! Did you see the new episode?', time: '10:30 AM', isMe: false },
    { id: 2, sender: 'Me', text: 'Yes! It was amazing!', time: '10:32 AM', isMe: true },
    { id: 3, sender: 'AnimeKing', text: 'Right? That plot twist was insane!', time: '10:33 AM', isMe: false },
    { id: 4, sender: 'Me', text: 'I know! I can\'t wait for the next one', time: '10:35 AM', isMe: true },
    { id: 5, sender: 'AnimeKing', text: 'Did you watch the latest episode?', time: '10:38 AM', isMe: false },
  ];

  const selectedConversation = conversations.find(c => c.id === selectedChat);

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
            <Link href="/messages" className="text-sm font-medium">Messages</Link>
            <Link href="/profile" className="text-sm text-muted-foreground hover:text-foreground">Profile</Link>
          </nav>

          <Link href="/profile">
            <Button>My Profile</Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-12 gap-6 h-[calc(100vh-180px)]">
          {/* Conversations List */}
          <div className="lg:col-span-4 flex flex-col">
            <Card className="flex-1 flex flex-col">
              <div className="p-4 border-b border-border">
                <h2 className="text-xl font-bold mb-4">Messages</h2>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search conversations..."
                    className="pl-9"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto">
                {conversations.map((conv) => (
                  <div
                    key={conv.id}
                    onClick={() => setSelectedChat(conv.id)}
                    className={`p-4 border-b border-border cursor-pointer hover:bg-muted/50 transition-colors ${
                      selectedChat === conv.id ? 'bg-muted' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="relative">
                        <Avatar>
                          <AvatarFallback>{conv.user[0]}</AvatarFallback>
                        </Avatar>
                        {conv.online && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-1">
                            <span className="font-semibold text-sm">{conv.user}</span>
                            {conv.hasPlatinumStar && (
                              <Star className="w-3 h-3 text-cyan-400 fill-cyan-400" />
                            )}
                            {conv.hasDiamondStar && (
                              <Star className="w-3 h-3 text-blue-500 fill-blue-500" />
                            )}
                          </div>
                          <span className="text-xs text-muted-foreground">{conv.time}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
                          {conv.unread > 0 && (
                            <Badge className="ml-2">{conv.unread}</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-8 flex flex-col">
            <Card className="flex-1 flex flex-col">
              {/* Chat Header */}
              <div className="p-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Avatar>
                      <AvatarFallback>{selectedConversation?.user[0]}</AvatarFallback>
                    </Avatar>
                    {selectedConversation?.online && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background"></div>
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <h3 className="font-semibold">{selectedConversation?.user}</h3>
                      {selectedConversation?.hasPlatinumStar && (
                        <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                      )}
                      {selectedConversation?.hasDiamondStar && (
                        <Star className="w-4 h-4 text-blue-500 fill-blue-500" />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {selectedConversation?.online ? 'Active now' : 'Offline'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon">
                    <Phone className="w-5 h-5" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Video className="w-5 h-5" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex gap-2 max-w-[70%] ${msg.isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                      {!msg.isMe && (
                        <Avatar className="w-8 h-8">
                          <AvatarFallback>{msg.sender[0]}</AvatarFallback>
                        </Avatar>
                      )}
                      <div>
                        <div
                          className={`rounded-2xl px-4 py-2 ${
                            msg.isMe
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted'
                          }`}
                        >
                          <p className="text-sm">{msg.text}</p>
                        </div>
                        <p className={`text-xs text-muted-foreground mt-1 ${msg.isMe ? 'text-right' : 'text-left'}`}>
                          {msg.time}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-border">
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon">
                    <Paperclip className="w-5 h-5" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <ImageIcon className="w-5 h-5" />
                  </Button>
                  <Input
                    placeholder="Type a message..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && messageText.trim()) {
                        // Handle send message
                        setMessageText('');
                      }
                    }}
                    className="flex-1"
                  />
                  <Button variant="ghost" size="icon">
                    <Smile className="w-5 h-5" />
                  </Button>
                  <Button size="icon">
                    <Send className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
