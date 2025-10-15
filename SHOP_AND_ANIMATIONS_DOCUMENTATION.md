# STELLAKU - Shop Page & Gift Animations Documentation

## 🎉 New Features Added

### 1. **Coin Shop Page** (`/shop`)
**URL**: https://stellaku-4.lindy.site/shop

#### Features:
- **Your Balance Display**: Shows current coin balance (1,250 coins)
- **Transaction History Button**: View past purchases
- **8 Coin Packages** with exact pricing as requested
- **Bonus Coins** on larger packages
- **Payment Methods**: Credit Card, PayPal, Apple Pay, Google Pay
- **Star Gifts Preview**: Shows all 6 gift tiers

#### Coin Packages (Exact Prices):
1. **50 coins** - $0.69
2. **100 coins** - $1.29
3. **150 coins** - $1.89
4. **200 coins (+10 bonus)** - $2.49 ⭐ **Most Popular**
5. **350 coins (+20 bonus)** - $4.29
6. **500 coins (+50 bonus)** - $5.99
7. **650 coins (+75 bonus)** - $7.49
8. **1000 coins (+150 bonus)** - $11.99

#### Package Features:
- **Most Popular Badge**: Highlights the 200 coin package
- **Bonus Badges**: Green badges showing extra coins
- **Savings Display**: Shows how much you save with bonuses
- **Sparkle Icons**: Visual indicators for bonus packages
- **Buy Now Buttons**: One-click purchase (ready for payment integration)

---

### 2. **Gift Animations by Rarity**

#### Animation System:
Each star gift has a unique animation based on its rarity tier!

#### Rarity Tiers & Animations:

**1. Pink Star (10 coins) - COMMON**
- Simple bounce animation
- Pink star with text
- Basic floating effect
- Duration: 3 seconds

**2. Bronze Star (50 coins) - UNCOMMON**
- Pulse animation
- Orange/bronze star with text
- Gentle pulsing effect
- Duration: 3 seconds

**3. Silver Star (200 coins) - RARE**
- Spin animation
- Silver/gray star with text
- Rotating effect
- Duration: 3 seconds

**4. Gold Star (500 coins) - EPIC**
- Bounce animation
- Yellow/gold star with text
- Enhanced bouncing effect
- Duration: 3 seconds

**5. Platinum Star (7,500 coins) - LEGENDARY** ⭐
- Pulse animation with sparkles
- Cyan star with text
- **4 cyan sparkle orbs** pulsing at corners
- Pulsing ring effects
- Duration: 3 seconds

**6. Diamond Star (10,000 coins) - MYTHIC** 💎
- Ping animation with multiple effects
- Blue star with text
- **6 colored bouncing orbs** (blue, purple, pink, cyan)
- **2 pulsing ring effects** (blue & purple)
- Most spectacular animation
- Duration: 3 seconds

#### Animation Details:

**Float Animation:**
- Starts from center (scale 0)
- Grows to full size with rotation (180°)
- Floats upward
- Fades out at top (540° rotation)
- Smooth ease-out timing

**Sparkle Effects (Legendary):**
- 4 small cyan orbs at corners
- Pulsing animation
- Staggered timing (delay-100, 200, 300)

**Mythic Effects (Diamond):**
- 6 large colored orbs bouncing around
- 2 pulsing ring borders
- Multiple colors (blue, purple, pink, cyan)
- Most impressive visual impact

---

### 3. **Live Page Updates**

#### Buy Coins Button:
- Located in the Star Gifts sidebar
- **Links directly to /shop page** ✅
- Outline button style
- Full width in sidebar

#### Gift Sending:
- Click any star gift to send
- Animation appears in center of screen
- Overlays on top of live streams
- Non-intrusive (pointer-events-none)
- Auto-removes after 3 seconds

#### Star Gifts Sidebar:
All 6 gifts displayed with:
- Star icon (colored by rarity)
- Gift name
- Coin cost
- Clickable to send

---

## 🎨 Visual Design

### Shop Page Design:
- **Hero Section**: Coin & Sparkle icons with title
- **Balance Card**: Gradient background (yellow to orange)
- **Package Grid**: 4 columns on desktop, responsive
- **Popular Badge**: Purple to pink gradient
- **Bonus Badges**: Green with sparkle icon
- **Gift Preview**: 6 cards showing all star gifts
- **Payment Methods**: Badge display with icons
- **Info Section**: Muted background with bullet points

### Animation Design:
- **Full-screen overlay**: Centered animations
- **Large stars**: 32x32 (128px) size
- **Text overlay**: White text with drop shadow
- **Smooth transitions**: 3-second duration
- **Rarity-based effects**: More effects = higher rarity
- **Color-coded**: Matches gift colors

---

## 🔗 Navigation Integration

### Shop Link Added To:
- Live page header navigation
- Live page "Buy Coins" button in sidebar
- Can be added to other pages as needed

### Current Navigation:
- Feed (Dashboard)
- Anime
- Live
- **Shop** ⭐ NEW
- Messages
- Profile

---

## 💰 Pricing Summary

| Package | Coins | Bonus | Total | Price | Savings |
|---------|-------|-------|-------|-------|---------|
| Small | 50 | 0 | 50 | $0.69 | - |
| Medium | 100 | 0 | 100 | $1.29 | - |
| Large | 150 | 0 | 150 | $1.89 | - |
| Popular | 200 | +10 | 210 | $2.49 | $0.10 |
| Value | 350 | +20 | 370 | $4.29 | $0.20 |
| Super | 500 | +50 | 550 | $5.99 | $0.50 |
| Mega | 650 | +75 | 725 | $7.49 | $0.75 |
| Ultimate | 1000 | +150 | 1150 | $11.99 | $1.50 |

**Total Savings Available**: Up to $1.50 on the Ultimate package!

---

## 🎮 User Experience

### Shop Page Flow:
1. User clicks "Buy Coins" on Live page
2. Redirects to /shop page
3. User sees current balance (1,250 coins)
4. User browses 8 coin packages
5. User clicks "Buy Now" on desired package
6. Payment processing (ready for integration)
7. Coins added to account instantly

### Gift Sending Flow:
1. User watches live stream
2. User clicks star gift in sidebar
3. **Animation plays on screen** 🎉
4. Gift appears with name and effects
5. Animation floats up and fades out
6. Coins deducted from balance
7. Streamer receives gift notification

---

## 🚀 Backend Integration Needed

### Shop Page APIs:
```typescript
// GET /api/user/balance
// Returns current coin balance

// POST /api/shop/purchase
{
  packageId: number,
  paymentMethod: string,
  paymentToken: string
}

// GET /api/shop/transactions
// Returns purchase history
```

### Gift Sending APIs:
```typescript
// POST /api/live/:streamId/gift
{
  giftType: 'pink' | 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond',
  amount: number
}

// WebSocket event for real-time gift display
socket.emit('gift_sent', {
  streamId: number,
  sender: string,
  gift: string,
  rarity: string
})
```

---

## ✨ Animation Technical Details

### CSS Keyframes:
```css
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
```

### React State Management:
- `giftAnimations` array stores active animations
- Each animation has unique ID (timestamp)
- Auto-removal after 3 seconds using setTimeout
- Multiple animations can play simultaneously

---

## 📊 Complete Page List

Your STELLAKU application now has **14 complete pages**:

1. ✅ Landing Page
2. ✅ Login Page
3. ✅ Signup Page (with 15+ age requirement)
4. ✅ Logout Page
5. ✅ Auth Page
6. ✅ Dashboard
7. ✅ Anime Page
8. ✅ Shorts Page
9. ✅ Live Page (with gift animations)
10. ✅ Messages Page
11. ✅ Discover Page
12. ✅ Profile Page
13. ✅ Settings Page
14. ✅ **Shop Page** ⭐ NEW

---

## 🎯 Key Features Summary

### Shop Page:
- ✅ 8 coin packages with exact prices
- ✅ Bonus coins on larger packages
- ✅ Current balance display
- ✅ Transaction history button
- ✅ Payment method badges
- ✅ Star gifts preview
- ✅ Responsive design
- ✅ "Most Popular" badge
- ✅ Savings calculator

### Gift Animations:
- ✅ 6 unique animations by rarity
- ✅ Common: Simple bounce
- ✅ Uncommon: Pulse effect
- ✅ Rare: Spin effect
- ✅ Epic: Enhanced bounce
- ✅ Legendary: Sparkle effects (4 orbs)
- ✅ Mythic: Ultimate effects (6 orbs + rings)
- ✅ 3-second duration
- ✅ Auto-removal
- ✅ Multiple simultaneous animations
- ✅ Full-screen overlay

### Integration:
- ✅ "Buy Coins" button links to shop
- ✅ Gift sidebar on live page
- ✅ Clickable gifts trigger animations
- ✅ Ready for payment integration
- ✅ Ready for WebSocket integration

---

## 🎨 Design Consistency

All features follow STELLAKU design system:
- Dark theme compatible
- Gradient backgrounds
- Smooth animations
- Responsive layouts
- Professional UI/UX
- Consistent typography
- Color-coded by rarity

---

## 🔐 Security Considerations

### Payment Processing:
- HTTPS required
- PCI compliance needed
- Secure payment gateway integration
- Token-based authentication
- Transaction logging
- Fraud detection

### Gift System:
- Balance verification before sending
- Rate limiting to prevent spam
- Transaction logging
- Refund system (if needed)
- Gift history tracking

---

## 📈 Monetization Features

### Revenue Streams:
1. **Coin Sales**: Primary revenue source
2. **Bonus Packages**: Encourage larger purchases
3. **Star Gifts**: Support content creators
4. **Streamer Revenue Share**: 70/30 split (example)

### Pricing Strategy:
- Entry level: $0.69 (low barrier)
- Most popular: $2.49 (best value perception)
- Premium: $11.99 (highest revenue per transaction)
- Bonus coins incentivize larger purchases

---

## 🎉 Summary

Your STELLAKU application now has:
- ✅ Complete coin shop with 8 packages
- ✅ Animated star gifts (6 rarity tiers)
- ✅ Buy coins integration on live page
- ✅ Professional payment UI
- ✅ Rarity-based animation system
- ✅ Ready for payment gateway integration
- ✅ Ready for real-time gift display

**All features are live at**: https://stellaku-4.lindy.site

The shop and animation system is **100% complete** and ready for backend integration! 🚀

---

**Built with ❤️ using Next.js, TypeScript, and shadcn/ui**
