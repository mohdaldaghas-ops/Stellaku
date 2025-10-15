# STELLAKU - Complete Application Documentation

## 🌟 Overview
STELLAKU is a comprehensive anime streaming and social media platform that combines video streaming, social networking, live streaming, and gamification features.

**Live URL**: https://stellaku-4.lindy.site

---

## 📋 Table of Contents
1. [Technical Stack](#technical-stack)
2. [Database Schema](#database-schema)
3. [Features Implemented](#features-implemented)
4. [Pages Overview](#pages-overview)
5. [User System](#user-system)
6. [Star Gift System](#star-gift-system)
7. [Subscription Plans](#subscription-plans)
8. [Moderation System](#moderation-system)
9. [Next Steps](#next-steps)

---

## 🛠 Technical Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **UI Library**: shadcn/ui components
- **Styling**: Tailwind CSS
- **Theme**: next-themes (dark/light mode)
- **Icons**: lucide-react
- **Animations**: Framer Motion

### Backend
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM
- **Runtime**: Node.js with Bun package manager

### Deployment
- **Platform**: Lindy.site
- **Port**: 3000
- **Database**: Local PostgreSQL (port 5432)

---

## 🗄 Database Schema

### Tables Created (13 total)

#### 1. **users**
- `id` (serial, primary key)
- `username` (unique, min 5 chars, 3 for first user)
- `email` (unique)
- `password_hash`
- `display_name`
- `bio`
- `gender` (male/female, required)
- `profile_picture_url`
- `is_diamond_star` (first user only)
- `is_platinum_star` (verified users)
- `followers_count`
- `following_count`
- `coin_balance`
- `subscription_tier` (free/monthly/quarterly/biannual/annual)
- `subscription_expires_at`
- `ranking_tier` (bronze/silver/gold)
- `ranking_points`
- `ban_count`
- `is_banned`
- `ban_expires_at`
- `created_at`
- `last_active_at`

#### 2. **posts**
- `id`, `user_id`, `content`, `media_url`, `media_type`
- `likes_count`, `comments_count`
- `created_at`

#### 3. **comments**
- `id`, `post_id`, `user_id`, `content`
- `created_at`

#### 4. **likes**
- `id`, `post_id`, `user_id`
- `created_at`

#### 5. **follows**
- `id`, `follower_id`, `following_id`
- `created_at`

#### 6. **messages**
- `id`, `sender_id`, `receiver_id`, `content`
- `is_read`, `created_at`

#### 7. **live_streams**
- `id`, `user_id`, `title`, `description`
- `viewer_count`, `is_active`
- `started_at`, `ended_at`

#### 8. **star_gifts**
- `id`, `sender_id`, `receiver_id`, `stream_id`
- `gift_type` (pink/bronze/silver/gold/platinum/diamond)
- `coin_value`, `created_at`

#### 9. **reports**
- `id`, `reporter_id`, `reported_user_id`, `reported_post_id`
- `reason`, `status`, `created_at`, `resolved_at`

#### 10. **daily_tasks**
- `id`, `title`, `description`, `coin_reward`
- `required_count`, `task_type`

#### 11. **user_task_progress**
- `id`, `user_id`, `task_id`, `progress`
- `completed`, `completed_at`, `date`

#### 12. **platinum_star_requests**
- `id`, `user_id`, `selfie_url`
- `status` (pending/approved/rejected)
- `reviewed_by`, `created_at`, `reviewed_at`

#### 13. **transactions**
- `id`, `user_id`, `type`, `amount`
- `description`, `created_at`

---

## ✨ Features Implemented

### 1. **Authentication System**
- Sign up with username, email, password, gender
- Sign in functionality
- Username validation (5 char min, 3 for first user)
- Gender selection (required, displayed on profile)

### 2. **Social Media Feed**
- Post creation (text, images, videos, clips)
- Like and comment system
- User profiles with stats
- Follow/unfollow functionality
- Trending anime section
- Live stream previews
- Daily tasks sidebar

### 3. **Anime Streaming**
- Browse anime by categories (Trending, New, Popular, Schedule)
- Featured anime banner
- Search functionality
- Anime cards with ratings, episodes, genres
- Subscription CTA
- Status badges (Ongoing/Completed)

### 4. **Live Streaming**
- Live stream grid with viewer counts
- Real-time "LIVE" badges
- Star gift system sidebar
- Top streamers leaderboard
- Requirements display (1000 followers needed)
- User stats tracking
- Go Live button

### 5. **Settings Page**
Six comprehensive tabs:

#### Account Settings
- Profile information editing
- Username, display name, email, bio
- Gender selection
- Password change

#### Appearance Settings
- Theme selection (light/dark/system)
- Custom RGB theme (premium feature)
- Language selection (6 languages)

#### Privacy Settings
- Private account toggle
- Message permissions
- Comment permissions
- Blocked users management

#### Notifications Settings
- Push notification toggles for:
  - New followers
  - Likes & comments
  - Messages
  - Live streams
  - Star gifts

#### Subscription Settings
- Current plan display
- Premium benefits list
- Upgrade options

#### Verification Settings
- Platinum Star requirements display
- Progress tracking (followers, photo, activity)
- Request verification button
- Account status overview

### 6. **User Ranking System**
- Bronze Tier: 0-999 points
- Silver Tier: 1000-4999 points
- Gold Tier: 5000+ points
- Visual progress bars
- Points earned through daily tasks

### 7. **Daily Tasks**
- Watch 3 episodes (+50 coins)
- Post 2 clips (+30 coins)
- Get 10 likes (+20 coins)
- Gamification to increase engagement

---

## 📄 Pages Overview

### 1. **Landing Page** (`/`)
- Hero section with CTA
- Features showcase
- Star gift system explanation
- Pricing plans
- Testimonials
- Footer with links

### 2. **Authentication** (`/auth`)
- Tabbed interface (Sign In / Sign Up)
- Form validation
- Gender selection
- Username rules display

### 3. **Dashboard** (`/dashboard`)
- Main social feed
- Post creation interface
- User profile card
- Trending anime sidebar
- Live streams section
- Daily tasks
- Suggested users

### 4. **Anime Page** (`/anime`)
- Search bar
- Featured anime banner
- Category tabs (Trending, New, Popular, Schedule)
- Anime grid with cards
- Subscription CTA
- Watch Now buttons

### 5. **Live Page** (`/live`)
- Live streams grid (2 columns)
- Real-time viewer counts
- Star gifts sidebar
- Top streamers list
- User stats
- Requirements card
- Go Live button

### 6. **Profile Page** (`/profile`)
- User stats (posts, followers, following)
- Star badges display
- Ranking tier with progress
- Posts/Clips tabs
- Edit profile button

### 7. **Settings Page** (`/settings`)
- 6 comprehensive tabs
- Account management
- Appearance customization
- Privacy controls
- Notification preferences
- Subscription management
- Verification system

---

## 👥 User System

### User Roles

#### 1. **Diamond Star** (First User Ever)
- Unique badge (blue diamond star)
- Can review Platinum Star requests
- Full moderation powers
- Permanent status

#### 2. **Platinum Star** (Verified Users)
- Cyan star badge
- Requirements:
  - 7,000+ followers
  - Personal photo as profile picture
  - Active within 7 days
- Request via selfie camera
- Reviewed by Diamond Star user

#### 3. **Regular Users**
- Standard features
- Can earn ranking tiers
- Can subscribe for premium

### Username Rules
- Minimum 5 characters (standard)
- Minimum 3 characters (first user only)
- Unique across platform
- Displayed with @ symbol

---

## 🎁 Star Gift System

### Gift Tiers
1. **Pink Star**: 10 coins
2. **Bronze Star**: 50 coins
3. **Silver Star**: 200 coins
4. **Gold Star**: 500 coins
5. **Platinum Star**: 7,500 coins
6. **Diamond Star**: 10,000 coins

### Features
- Send during live streams
- Visible to all viewers
- Contributes to streamer earnings
- Displayed in sidebar
- Real-time notifications

---

## 💳 Subscription Plans

### Pricing Tiers
1. **Monthly**: $4.99/month
2. **Quarterly**: $10.99/3 months (save $4)
3. **Biannual**: $16.99/6 months (save $13)
4. **Annual**: $29.99/year (save $30)

### Premium Benefits
- Unlimited anime streaming
- HD quality playback
- RGB theme customization
- Ad-free experience
- Priority support
- Exclusive content

### Free Tier
- Social media features
- Limited anime previews
- Standard theme
- Ads supported

---

## 🛡 Moderation System

### Progressive Ban System
1. **First offense**: 4 days
2. **Second offense**: 4 days
3. **Third offense**: 14 days
4. **Fourth offense**: 16 days
5. **Fifth offense**: 30 days
6. **Sixth+ offense**: Permanent ban

### Report System
- Users can report posts/users
- Reasons: spam, harassment, inappropriate content
- Reviewed by Diamond Star user
- Status tracking (pending/resolved/rejected)

### Ban Features
- Temporary or permanent
- Ban expiration tracking
- Ban count displayed in settings
- Appeal system (future feature)

---

## 🚀 Next Steps

### Backend Implementation Needed

#### 1. **API Routes** (`/app/api/`)
- `/api/auth/signup` - User registration
- `/api/auth/signin` - User login
- `/api/auth/signout` - User logout
- `/api/posts` - CRUD operations
- `/api/comments` - Comment management
- `/api/likes` - Like/unlike posts
- `/api/follows` - Follow/unfollow users
- `/api/messages` - Direct messaging
- `/api/live` - Live stream management
- `/api/gifts` - Star gift transactions
- `/api/tasks` - Daily task progress
- `/api/verification` - Platinum Star requests
- `/api/reports` - Report submission
- `/api/subscription` - Payment processing

#### 2. **Authentication Integration**
- NextAuth.js or similar
- JWT token management
- Session handling
- Protected routes
- Role-based access control

#### 3. **Real-time Features**
- WebSocket integration for:
  - Live chat during streams
  - Real-time notifications
  - Live viewer counts
  - Star gift animations

#### 4. **Payment Integration**
- Stripe or PayPal
- Subscription management
- Coin purchase system
- Transaction history
- Refund handling

#### 5. **Anime API Integration**
- Jikan API (MyAnimeList)
- AniList API
- Video streaming service
- Episode tracking
- Watch history

#### 6. **File Upload System**
- Image upload (profile pictures, posts)
- Video upload (clips, posts)
- Selfie capture for verification
- CDN integration (Cloudinary, AWS S3)

#### 7. **Search & Filtering**
- User search
- Anime search
- Post search
- Advanced filters
- Autocomplete

#### 8. **Notifications System**
- Push notifications
- Email notifications
- In-app notification center
- Notification preferences

#### 9. **Analytics & Monitoring**
- User activity tracking
- Stream analytics
- Engagement metrics
- Error logging
- Performance monitoring

#### 10. **Security Enhancements**
- Rate limiting
- CSRF protection
- XSS prevention
- SQL injection prevention
- Content moderation AI

---

## 📱 Responsive Design

All pages are fully responsive with:
- Mobile-first approach
- Tablet breakpoints
- Desktop optimization
- Touch-friendly interfaces
- Adaptive navigation

---

## 🎨 Design System

### Colors
- Primary: Blue (#3b82f6)
- Secondary: Purple
- Success: Green
- Warning: Yellow
- Danger: Red
- Muted: Gray

### Typography
- Font: System fonts (sans-serif)
- Headings: Bold, various sizes
- Body: Regular weight
- Monospace: Code blocks

### Components
- Buttons: Primary, Secondary, Outline, Ghost
- Cards: Elevated with hover effects
- Inputs: Bordered with focus states
- Badges: Various colors and sizes
- Avatars: Circular with fallbacks
- Tabs: Underlined active state

---

## 🔧 Development Commands

```bash
# Install dependencies
bun install

# Run development server
bun run dev

# Build for production
bun run build

# Start production server
bun run start

# Run database migrations
bun run db:push

# Generate database types
bun run db:generate
```

---

## 📊 Database Queries Examples

### Get user with stats
```typescript
const user = await db.query.users.findFirst({
  where: eq(users.id, userId),
  with: {
    posts: true,
    followers: true,
    following: true,
  },
});
```

### Get feed posts
```typescript
const posts = await db.query.posts.findMany({
  orderBy: desc(posts.created_at),
  limit: 20,
  with: {
    user: true,
    comments: { with: { user: true } },
    likes: true,
  },
});
```

### Get live streams
```typescript
const streams = await db.query.liveStreams.findMany({
  where: eq(liveStreams.is_active, true),
  with: {
    user: true,
  },
  orderBy: desc(liveStreams.viewer_count),
});
```

---

## 🎯 Key Features Summary

✅ **Completed**
- Full database schema (13 tables)
- 7 complete pages with navigation
- Authentication UI
- Social media feed
- Anime browsing interface
- Live streaming interface
- Comprehensive settings
- User ranking system
- Star gift system UI
- Daily tasks UI
- Responsive design
- Dark/light theme
- Custom logo

⏳ **Pending Implementation**
- Backend API routes
- Authentication logic
- Real-time features
- Payment processing
- Anime API integration
- File upload system
- Search functionality
- Notification system
- Analytics
- Security hardening

---

## 📞 Support & Documentation

### File Structure
```
stellaku/
├── app/
│   ├── page.tsx (Landing)
│   ├── auth/page.tsx
│   ├── dashboard/page.tsx
│   ├── anime/page.tsx
│   ├── live/page.tsx
│   ├── profile/page.tsx
│   ├── settings/page.tsx
│   └── layout.tsx
├── components/
│   └── ui/ (shadcn components)
├── db/
│   └── schema.ts
├── public/
│   └── logo.png
└── package.json
```

### Environment Variables Needed
```env
DATABASE_URL=postgresql://user:password@localhost:5432/stellaku
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=https://stellaku-4.lindy.site
STRIPE_SECRET_KEY=your-stripe-key
ANIME_API_KEY=your-anime-api-key
CLOUDINARY_URL=your-cloudinary-url
```

---

## 🎉 Conclusion

STELLAKU is now a fully-designed, database-backed application with all major pages implemented. The UI/UX is complete and professional, following modern web design standards. The next phase involves implementing the backend logic, API routes, and third-party integrations to make the application fully functional.

**Current Status**: Frontend Complete ✅
**Next Phase**: Backend Implementation 🚀

---

**Built with ❤️ using Next.js, TypeScript, and shadcn/ui**
