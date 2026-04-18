# Zambia Defence Act Learning System - SPEC.md

## 1. Concept & Vision

**"Learn the Defence Act Through Experience"** — An immersive, scenario-based military legal training app that transforms the Zambia Defence Act from dry legal text into practical, decision-based learning.

Users don't read laws — they **live them** through realistic Zambian military scenarios where their choices have real consequences. Every decision ripples forward into future scenarios.

**Feel:** Like a military legal simulator crossed with a career RPG. Serious but engaging. Every decision matters. Build your reputation. Protect your unit. Rise through the ranks.

---

## 2. Design Language

### Aesthetic Direction
Military command center meets modern mobile app. Deep navy and olive tones, sharp typography, purposeful animations that feel tactical.

### Color Palette
| Role | Color | Hex |
|------|-------|-----|
| Primary (Zambia Army Green) | Military Olive | `#4A5D23` |
| Secondary (Command Blue) | Navy | `#1B2838` |
| Accent (Gold) | Brass | `#C9A227` |
| Background | Dark Slate | `#0F1419` |
| Surface | Charcoal | `#1C2128` |
| Text Primary | Off-White | `#E6EDF3` |
| Text Secondary | Gray | `#8B949E` |
| Success | Green | `#238636` |
| Warning | Amber | `#D29922` |
| Error | Red | `#DA3633` |

### Typography
- **Headings:** Inter (700, 600) — clean, authoritative
- **Body:** Inter (400, 500) — readable, modern
- **Monospace (legal refs):** JetBrains Mono — technical precision
- **Fallbacks:** system-ui, -apple-system, sans-serif
- **Scalable:** Supports 75% to 150% font size for accessibility

### Spatial System
- Base unit: 4px
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64px
- Border radius: 4px (sharp), 8px (default), 12px (cards)
- Card shadows: `0 4px 12px rgba(0,0,0,0.3)`

### Motion Philosophy
- **Entrances:** Fade + slide up, 200ms ease-out
- **State changes:** 150ms ease-in-out
- **Decision feedback:** Pulse + color shift, 300ms
- **Progress:** Smooth linear fills
- **Consequence reveal:** Slide in from right, 250ms
- **XP toast:** Float up + fade, 1.5s duration
- **Timer pulse:** Scale 1.0→1.05 when < 5 seconds
- **Shake animation:** 300ms for wrong answers
- **Sound effects:** Web Audio API for achievements, feedback sounds

### Visual Assets
- Lucide React icons (consistent, military-neutral)
- Rank insignias as SVG components (Zambia-specific)
- Zambia map silhouette for context
- Subtle military texture overlays (optional)

### Accessibility
- WCAG 2.1 AA compliant contrast ratios
- Dark/Light theme toggle
- Font size scaling (75% - 150%)
- Screen reader support with ARIA labels
- Reduced motion mode option
- Customizable sound effects

---

## 3. Layout & Structure

### App Shell - Two-Row Header (Mobile-First)
```
Row 1: [🛡️ Logo] ZDF Academy    [🔍][⚙️][☰]
Row 2: [📚 Courses] [⚔️ Drill] [⚖️ Legal] [🤖 AI Buddy] [▼ More]
```

**Mobile "More" menu:** 4-column grid with icons + labels
**Desktop:** Secondary navigation shows as icon-only bar below primary

### Bottom Navigation
1. **Home** — Dashboard, daily challenge, continue learning
2. **Library** — Browse all course categories
3. **Search** — Global search across all content
4. **Drill** — Quick-fire quiz mode (global)
5. **Profile** — Settings, achievements, squad

### Page Hierarchy
- **Home** → XP, rank, streak, daily challenge, continue learning
- **Courses** → Course library with progress overview
- **Course Detail** → Lessons, Scenarios, Drill paths
- **Course Lessons** → Chapter-based study material
- **Course Scenarios** → Filtered by course
- **Course Drill** → Course-specific recall questions
- **Scenario Detail** → Situation → Choices → Result → Explanation → Legal Basis
- **Drill (Global)** → Both scenario and recall modes
- **Search** → Global search with AI-powered natural language search
- **Progress** → XP, rank, badges, statistics, weakness heatmap
- **Achievements** → Badge gallery
- **Certificates** → Course completion certificates with QR codes
- **Notifications** → In-app and push notification management
- **Legal Library** → Cheat sheets by category
- **Legal Advisor** → AI-powered legal query assistant
- **Leaderboard** → Drill rankings (individual + unit)
- **Consequence Tree** → Decision chain visualization
- **Squad** → Mentorship management with event log
- **Profile** → Settings, role, rank info
- **Onboarding** → First-launch tutorial wizard
- **Materials Upload** → Upload PDF/DOCX for AI content generation
- **Study Buddy** → Chat with Sergeant Mwamba AI
- **Community** → Browse and import shared courses

### Responsive Strategy
- Mobile-first (375px base)
- Tablet (768px) — 2-column scenario grid
- Desktop (1024px+) — Sidebar nav, expanded content area

---

## 4. Features & Interactions

### Core Features

#### 4.1 Course System
Four comprehensive courses covering different aspects of military knowledge:

**Zambia Defence Act**
- Legal framework, discipline, military offenses
- 50 scenarios covering sections 33-48
- 50+ drill recall questions

**Military Customs & Courtesies**
- Historical origins of ranks, saluting, dress regulations
- Officer-NCO relationships
- Military traditions and protocols

**Mess & Military Etiquette**
- Formal dining protocols
- Social etiquette in military settings
- Officer-NCO relationships in mess

**Military Leadership**
- Man management
- Decision-making under pressure
- Discipline and accountability

#### 4.2 Lesson System
Each course has chapter-based study materials:
- Structured chapters with clear learning objectives
- Progress tracking per chapter
- Rich content with bullet points and numbered lists
- Links to related scenarios after completion

#### 4.3 Scenario System (50 Scenarios)
- **Structure:** Title, Role filter, Difficulty, Situation narrative, 3-4 Choices, Result, Consequence Tree, Explanation, Legal Basis, Learning Points
- **Interaction:** Tap choice → immediate visual feedback → consequence reveal → explanation
- **Feedback:** Correct = green glow + XP animation + sound. Wrong = red shake + explanation.
- **Failure Block:** 3 consecutive failures = 24hr cooldown

#### 4.4 Sound Effects System
- Web Audio API for reliable sound playback
- Sounds for: correct, wrong, streak, achievement, level up, timer warning, complete
- Volume control and enable/disable toggle
- Persistent settings via localStorage

#### 4.5 Drill Mode (Global)
- 15 questions per session (scenarios) or 10 (recall)
- 60-second timer per question
- Two modes: **Scenario Mode** (situations) and **Recall Mode** (pure knowledge)
- Category filtering
- Streak bonuses with sound feedback
- Session ends on 3 failures

#### 4.6 Course-Specific Drill
- 10 questions per session
- Course-specific recall questions
- Timer-based with streak bonuses

#### 4.7 Consequence Tree System
Military decisions ripple forward. Wrong choices create consequences in future scenarios.

#### 4.8 Squad Mentorship System (Enhanced)
**For Officers:**
- Manage a virtual squad of 4 soldiers with different personalities
- Track trust level, performance score, strengths, weaknesses
- Event log of all squad interactions
- Counseling sessions with effectiveness tracking
- Leadership score calculation

**For Soldiers:**
- Virtual Platoon Commander with distinct personality
- Building good report unlocks "counseling" options
- Trust meter affects available choices

#### 4.9 Global Search with AI
- Search across scenarios, drill questions, legal references
- Filter by type (scenarios, drill, legal)
- Filter by category and difficulty
- Real-time results
- **AI Mode:** Natural language questions return semantic search results
- Accessible from bottom nav

#### 4.10 Course Certifications
- Printable completion certificates per course
- Unique certificate numbers with QR verification
- Share functionality
- Course progress tracking toward certification
- Professional certificate design with ZDF branding

#### 4.11 Onboarding Tutorial
- First-launch walkthrough (6 steps)
- Role selection wizard with name input
- Feature introduction slides
- Saves progress to localStorage

#### 4.12 Push Notifications
- Streak reminders
- Daily challenge alerts
- Achievement unlocks
- Rank up notifications
- Sound and push permission controls
- In-app notification center

#### 4.13 Military Authentication with Encryption
- **Login Method:** Service Number + NRC Number verification (masked inputs)
- **Security:** AES-256-GCM encryption for all localStorage data
- **Verification:** Against approved_personnel table in Supabase
- **Demo Credentials:** ZDF-001 / NRC-001 (Major General Chanda)
- **Session:** Encrypted in localStorage
- **Logout:** Clears all stored data + encryption keys

#### 4.14 Military Rank System (Verified from Credentials)

**Enlisted Track (NCO/Soldier):**
```
Private (PTE) ──► Lance Corporal (LCPL) ──► Corporal (CPL)
     │                                              │
     └────────► Sergeant (SGT) ──► Staff Sergeant (SSGT)
                           │
     ┌─────────────────────┘
     ▼
Warrant Officer Class II (WOII) ──► WOI ──► Army Sergeant Major (ASM)
```

**Officer Track:**
```
Second Lieutenant (2LT) ──► Lieutenant (LT) ──► Captain (CPT)
        │                                              │
        └────────► Major (MAJ) ──► Lieutenant Colonel (LTC)
                              │
         ┌────────────────────┘
         ▼
   Colonel (COL) ──► Brigadier (BRIG) ──► Major General (MGEN)
```

**Verified Rank Display:**
- User's verified rank is displayed on profile
- Rank determines content relevance (officer vs soldier scenarios)
- Rank is NOT updated by app progression

#### 4.15 Training Level System (Earned Through App)

**Training Levels:** (XP-based progression independent of rank)
```
Recruit (0 XP) ──► Trained (500 XP) ──► Qualified (1500 XP)
                                    │
        ┌───────────────────────────┘
        ▼
Specialist (3500 XP) ──► Expert (6000 XP) ──► Master (10000 XP)
```

| Level | Icon | XP Required | Description |
|-------|------|-------------|-------------|
| Recruit | 🎖️ | 0 | Just starting your military legal training journey |
| Trained | 🎗️ | 500 | Completed basic military legal training modules |
| Qualified | 📜 | 1500 | Demonstrated proficiency in core military law topics |
| Specialist | 💎 | 3500 | Advanced knowledge in multiple military legal areas |
| Expert | 🌟 | 6000 | Expert-level understanding of military law and protocols |
| Master | 👑 | 10000 | Mastered all aspects of military legal training |

**Key Distinction:**
- **Verified Rank:** From login credentials (Service Number + NRC) — reflects actual military position
- **Training Level:** Earned through app completion — reflects mastery of legal training content

#### 4.16 XP & Rewards

| Action | XP | Notes |
|--------|-----|-------|
| Correct answer | +75 | Base (Defence Act scenarios) |
| Streak bonus | +10/consecutive | Max +100 |
| Daily login | +25 | Once per day |
| Daily challenge | +75 | Complete daily scenario |
| Drill correct | +20 | Base |
| Drill streak | +10/consecutive | Max bonus |
| First login bonus | +25 | New user first login |
| Random 2x XP Drop | 5% chance | On any correct answer |

#### 4.17 Achievement Badges (18 Achievements)
| Badge | Requirement | Icon | XP Reward |
|-------|-------------|------|-----------|
| First Steps | Complete 1 scenario | 🎯 | 25 |
| Getting Started | Complete 5 scenarios | 📚 | 50 |
| Dedicated Learner | Complete 10 scenarios | 📖 | 100 |
| Scenario Master | Complete all 50 scenarios | 🏆 | 500 |
| Streak Starter | 3-day XP streak | 🔥 | 30 |
| Streak Builder | 7-day XP streak | ⚡ | 75 |
| Streak Champion | 30-day XP streak | 💫 | 300 |
| Drill Rookie | 80%+ in drill | 💪 | 40 |
| Drill Expert | 100% in drill | 🎖️ | 100 |
| Accuracy Ace | 90% overall accuracy | 🎯 | 150 |
| Legal Novice | Complete 1 legal scenario | ⚖️ | 25 |
| Legal Scholar | Complete 5 legal scenarios | 📜 | 75 |
| Legal Expert | Complete 10 legal scenarios | 🏛️ | 200 |
| Level Up: Trained | Reach Trained level | 🎗️ | 50 |
| Level Up: Qualified | Reach Qualified level | 📜 | 100 |
| Level Up: Specialist | Reach Specialist level | 💎 | 200 |
| Level Up: Expert | Reach Expert level | 🌟 | 300 |
| Level Up: Master | Reach Master level | 👑 | 500 |

#### 4.18 Daily Challenge
- One scenario per day (reset at midnight CAT)
- Same scenario for all users
- Bonus XP: +75 for completion

#### 4.19 Legal Cheat Sheet System
After completing scenarios in a category, unlock summary cards.

#### 4.20 AI Legal Advisor
**Route:** `/legal-advisor`
Upload reference documents (PDF, DOC, DOCX, TXT) and ask questions about military legal situations. Powered by Groq API with OpenAI fallback.

#### 4.21 Material Upload & AI Generation
**Route:** `/materials-upload`
- Upload PDF/DOCX files
- AI automatically generates: study lessons, scenarios, drill questions
- Share generated content to community library

#### 4.22 AI Study Buddy
**Route:** `/study-buddy`
Chat with Sergeant Mwamba AI about military law and uploaded materials.
- Context-aware responses
- Quick question buttons
- Voice input support

#### 4.23 Community Library
**Route:** `/community`
- Browse courses shared by other users
- Import shared courses
- Export/Import JSON for offline sharing

#### 4.24 Trust Meter
Vertical bar showing relationship with Platoon Commander (for soldiers). Color: Green (high) → Yellow (medium) → Red (low). Affects available choices.

#### 4.25 Streak Decay Warning
Shows warning when streak is at risk of decaying (missed login yesterday).

#### 4.26 Weakness Heatmap
Visual grid on Progress page showing mastery by category:
- Green: >80% mastered
- Yellow: 50-80% needs work
- Red: <50% weak area

### Edge Cases
- Timer expires → auto-mark wrong, show correct answer
- Network offline → cached scenarios work, XP queues for sync
- App backgrounded (drill) → timer pauses
- 3 failures on scenario → 24hr lock + legal text modal

### Empty States
- No scenarios completed: "Your journey begins. Complete your first scenario."
- No streak: "Start a new streak today!"
- Offline with no cache: "Connect to download scenarios"
- Squad member unavailable: "Build trust to unlock guidance options"

### Loading States
- Skeleton cards with pulse animation
- Progress bar for drill mode countdown
- Spinner for initial app load (branded logo)

---

## 5. Component Inventory

### 5.1 Header (Two-Row Mobile-First)
- **Row 1:** Logo, Search icon, Profile icon, More menu button
- **Row 2:** Primary navigation pills (Courses, Drill, Legal, AI Buddy)
- **Mobile More Menu:** 4-column grid of secondary nav items
- **Desktop:** Secondary items as icon-only bar below primary nav

### 5.2 ScenarioCard
- **Default:** Dark surface, subtle border
- **Hover:** Lift shadow, border glow (gold)
- **Locked:** Grayscale, lock icon
- **Completed:** Green checkmark badge

### 5.3 ChoiceButton
- **Default:** Surface color, left border accent (olive)
- **Selected:** Gold border, background highlight
- **Correct:** Green border, checkmark icon, glow, sound
- **Wrong:** Red border, X icon, shake animation, sound

### 5.4 ProgressBar
- Height: 8px, rounded
- Background: Surface
- Fill: Gradient (course color)
- Animation: Smooth width transition

### 5.5 RankBadge
- Circular badge with rank abbreviation
- Enlisted: Olive background, gold text
- Officer: Navy background, gold text
- Current rank: Glowing ring animation

### 5.6 XPToast
- "+XP" text floating up and fading
- Green for earned, gold for bonus
- Duration: 1.5s

### 5.7 DrillTimer
- Circular countdown with stroke-dasharray animation
- Color shifts: Green (60s) → Yellow (20s) → Red (10s)

### 5.8 BottomNav
- 5 icons with labels
- Active: Gold icon + text
- Inactive: Gray icon + text
- Includes Search icon

### 5.9 LegalReference
- Monospace text in subtle box
- Copyable to clipboard
- Section number prominent

### 5.10 TrustMeter
- Vertical bar showing relationship
- Color: Green → Yellow → Red
- Affects choices when low

### 5.11 SquadCard
- Soldier name and rank
- Trust/Performance meter
- Personality indicator
- Tap for detailed history

---

## 6. Technical Approach

### Stack
- **Framework:** Next.js 16.2.3 (App Router)
- **Database:** Supabase (PostgreSQL)
- **Auth:** Supabase Auth + Military Service Number/NRC
- **Styling:** Tailwind CSS v4 with CSS variables
- **Icons:** Lucide React
- **State:** React Context (ProgressContext)
- **PDF Parsing:** pdf-parse, mammoth
- **Audio:** Web Audio API
- **PWA:** Service Worker + Cache API
- **Encryption:** Web Crypto API (AES-GCM)
- **AI:** Groq API (llama-3.1-8b-instant)

### Security Features

#### Encryption
- **Algorithm:** AES-256-GCM via Web Crypto API
- **Key Derivation:** PBKDF2 with 100,000 iterations
- **Salt:** Unique per installation, stored separately
- **Device Fingerprint:** Browser-based for key generation
- **Protected Data:** Service Number, NRC Number, user state

#### Session Management
- **Token:** 64-byte cryptographically secure random
- **Storage:** httpOnly, secure, sameSite=strict cookies
- **Expiration:** 7 days
- **Refresh:** Automatic session extension

#### Rate Limiting
- **General API:** 100 requests/minute
- **Auth Endpoints:** 10 requests/minute
- **Content Generation:** 5 requests/minute
- **Upload:** 10 requests/5 minutes

#### Security Headers
- Content-Security-Policy (CSP)
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- X-XSS-Protection
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy
- HSTS (production only)

### Data Model

**User**
```typescript
{
  id: string,
  serviceNumber: string,        // Encrypted
  nrcNumber: string,            // Encrypted
  name: string,
  isVerified: boolean,
  verifiedRank: string | null,
  verifiedRankOfficer: string | null,
  unit: string,
  personnelId: string | null,
  trainingRole: 'officer' | 'soldier',
  trainingLevel: TrainingLevel,
  xpTotal: number,
  xpStreak: number,
  lastLoginDate: string,
  consecutiveFailures: Record<string, number>,
  failureCooldownUntil: Record<string, timestamp | null>,
  completedScenarios: string[],
  achievements: string[],
  drillStats: {
    totalSessions: number,
    highScore: number,
    totalCorrect: number,
    totalAnswered: number
  },
  trustLevel: 'unreliable' | 'developing' | 'reliable' | 'trusted' | 'exemplary',
  trustScore: number,
  streakShieldActive: boolean,
  lastXPDrop: { amount: number; timestamp: string } | null,
  reviewQueue: string[],
  isSynced: boolean,
  lastSyncAt: string | null,
  settings: {
    fontSize: number,
    theme: string,
    reducedMotion: boolean,
    soundEnabled: boolean
  }
}
```

**TrainingLevel**
```typescript
type TrainingLevel = 'recruit' | 'trained' | 'qualified' | 'specialist' | 'expert' | 'master';
```

**Course**
```typescript
{
  id: string,
  title: string,
  description: string,
  icon: string,
  color: string,
  scenarios: Scenario[],
  drillQuestions: DrillQuestion[],
  totalScenarios: number,
  role: 'officer' | 'soldier' | 'both'
}
```

**Scenario**
```typescript
{
  id: string,
  courseId?: string,
  title: string,
  role: 'officer' | 'soldier' | 'both',
  difficulty: 'easy' | 'medium' | 'hard',
  category: string,
  xp_multiplier: number,
  situation: string,
  choices: Choice[],
  reference: string,
  learning_points: string[]
}
```

**SquadMember**
```typescript
{
  id: string,
  name: string,
  rank: string,
  rankAbbr: string,
  role: 'soldier' | 'nco' | 'officer',
  personality: 'eager' | 'cautious' | 'rebellious' | 'steady',
  trustScore: number,
  trustLevel: 'unreliable' | 'developing' | 'reliable' | 'trusted' | 'exemplary',
  performance: number,
  strengths: string[],
  weaknesses: string[],
  completedScenarios: number,
  xp: number,
  lastActive: string
}
```

**Certificate**
```typescript
{
  id: string,
  courseId: string,
  courseName: string,
  courseIcon: string,
  userName: string,
  userRank: string,
  completionDate: string,
  scenariosCompleted: number,
  totalScenarios: number,
  score: number,
  certificateNumber: string,
  certificateNumber: string
}
```

**GeneratedContent**
```typescript
{
  materialId: string,
  materialTitle: string,
  scenarios: Scenario[],
  drillQuestions: GeneratedDrillQuestion[],
  lessons: GeneratedLessons | null,
  generatedAt: string
}
```

**SharedCourse**
```typescript
{
  id: string,
  materialId: string,
  title: string,
  description: string,
  author: string,
  sharedAt: string,
  downloads: number,
  rating: number,
  content: {
    scenarios: SharedScenario[],
    drillQuestions: SharedDrillQuestion[],
    lessons: GeneratedLessons | null
  }
}
```

### API Routes
```
/api/legal-advisor - AI legal advisor (Groq/MiniMax)
/api/study-buddy - AI study chat (Groq)
/api/search - Natural language search (Groq)
/api/materials-upload - PDF/DOCX parsing
/api/generate-content - AI content generation (Groq)
/api/command - Command-level statistics
```

### PWA Features
- Offline support via Service Worker
- Cache strategies: Network-first, Cache-first, Stale-while-revalidate
- Push notification support
- Install prompt
- App shortcuts for Home, Challenge, Drill, Progress

### Offline Strategy
- localStorage for user progress (encrypted)
- Service worker for PWA
- Sync queue for offline changes
- Offline fallback page

---

## 7. File Structure

```
/zambian-defact-trainer
├── app/
│   ├── layout.tsx                    # Root layout with Header, BottomNav
│   ├── page.tsx                      # Home dashboard
│   ├── globals.css                   # Tailwind + CSS variables
│   ├── onboarding/page.tsx           # First-launch tutorial
│   │
│   ├── courses/
│   │   ├── page.tsx                  # Course library
│   │   └── [courseId]/
│   │       ├── page.tsx              # Course detail
│   │       ├── lessons/page.tsx      # Study material
│   │       ├── scenarios/
│   │       │   ├── page.tsx          # Course scenarios
│   │       │   └── [id]/page.tsx     # Scenario detail
│   │       └── drill/page.tsx        # Course-specific drill
│   │
│   ├── scenarios/
│   │   ├── page.tsx                  # All scenarios
│   │   └── [id]/page.tsx             # Scenario detail
│   │
│   ├── drill/page.tsx               # Global drill (scenario + recall)
│   ├── leaderboard/page.tsx          # Rankings (individual + unit)
│   ├── progress/page.tsx             # Stats, heatmap, level progression
│   ├── achievements/page.tsx          # Badge gallery
│   ├── certificates/page.tsx          # Course certificates
│   ├── notifications/page.tsx         # Notification center
│   ├── search/page.tsx               # Global + AI search
│   ├── profile/page.tsx               # Settings & profile
│   ├── legal-library/page.tsx         # Cheat sheets
│   ├── legal-advisor/
│   │   ├── page.tsx                  # AI Legal Advisor UI
│   │   └── route.ts                  # AI API endpoint
│   ├── study-buddy/
│   │   ├── page.tsx                  # AI Study Buddy UI
│   │   └── route.ts                  # Chat API
│   ├── materials-upload/
│   │   ├── page.tsx                  # Upload UI
│   │   └── route.ts                  # Parse API
│   ├── community/
│   │   └── page.tsx                  # Shared courses library
│   ├── squad/page.tsx                 # Mentorship system
│   ├── consequence-tree/[id]/page.tsx # Decision visualization
│   └── api/
│       ├── legal-advisor/route.ts    # AI Legal Advisor
│       ├── study-buddy/route.ts      # AI Chat
│       ├── search/route.ts           # AI Search
│       ├── materials-upload/route.ts  # Document parsing
│       ├── generate-content/route.ts  # AI Content generation
│       └── command/route.ts          # Command API
│
├── components/
│   ├── Header.tsx                    # Two-row mobile header
│   ├── BottomNav.tsx                 # Bottom navigation
│   ├── MilitaryLoginModal.tsx        # Login modal (password inputs)
│   ├── ScenarioCard.tsx             # Scenario list item
│   ├── TrustMeter.tsx               # Trust visualization
│   └── ui/                          # Base UI components
│
├── context/
│   └── ProgressContext.tsx           # User progress state (encrypted)
│
├── hooks/
│   ├── useDailyChallenge.ts          # Daily challenge logic
│   └── useVoice.ts                   # TTS voice hook
│
├── lib/
│   ├── supabase.ts                   # Supabase client
│   ├── crypto.ts                     # AES-256-GCM encryption
│   ├── session.ts                    # Session token management
│   ├── security.ts                   # Rate limiting, CSP headers
│   ├── scenarios.ts                  # 50 Defence Act scenarios
│   ├── drillQuestions.ts             # Recall questions
│   ├── achievements.ts              # Achievement definitions
│   ├── leaderboard.ts                # Leaderboard utilities
│   ├── trustMeter.ts                # Trust system
│   ├── settings.ts                  # App settings
│   ├── sync.ts                      # Cloud sync
│   ├── audio.ts                     # Sound effects system
│   ├── notifications.ts             # Push notifications
│   ├── certificates.ts              # Course certifications
│   ├── analytics.ts               # Learning statistics
│   ├── squad.ts                    # Squad management
│   ├── trainingLevels.ts           # Training level system
│   ├── courses.ts                  # Course registry
│   ├── materialProcessor.ts       # PDF/DOCX parsing
│   ├── userGeneratedContent.ts    # User content storage
│   ├── communityCourses.ts         # Shared courses
│   ├── spacedRepetition.ts        # SM-2 algorithm
│   └── courses/                   # Course content
│       ├── course-lessons.ts
│       ├── military-customs.ts
│       ├── mess-etiquette.ts
│       └── leadership.ts
│
├── defence-act/                      # Source documents
├── supabase/
│   ├── schema.sql                   # Database schema
│   └── rls-setup.sql                # Row Level Security policies
├── public/
│   ├── favicon.svg
│   ├── manifest.json               # PWA manifest
│   └── sw.js                       # Service worker
│
├── types/
│   └── qrcode.d.ts                 # QR code type declarations
│
├── SPEC.md                         # This file
├── DEPLOYMENT.md                  # Deployment guide
├── LICENSE.md
├── CHANGELOG.md
└── package.json
```

---

## 8. Implementation Status

### ✅ Phase 1: Core Foundation
- [x] Project setup (Next.js + Tailwind CSS v4)
- [x] App shell with navigation
- [x] Course system with 4 courses
- [x] Lesson system per course
- [x] Scenario display and choice interaction
- [x] localStorage for offline

### ✅ Phase 2: Consequence & Gamification
- [x] Consequence tree system
- [x] Training level progression UI
- [x] Achievement badges (18)
- [x] Streak tracking
- [x] XP system
- [x] Progress dashboard

### ✅ Phase 3: Advanced Features
- [x] Squad mentorship with event log
- [x] Trust meter
- [x] Legal cheat sheet system
- [x] Failure blocking (24hr cooldown)
- [x] Decision tree visualization
- [x] Drill leaderboard
- [x] Global drill mode (scenario + recall)
- [x] Course-specific drill modes
- [x] Theme support (dark/light)
- [x] AI Legal Advisor
- [x] Sound effects system

### ✅ Phase 4: Military Authentication
- [x] Service Number + NRC login system (masked inputs)
- [x] Verified rank display (from credentials)
- [x] Training level progression (earned through app)
- [x] approved_personnel table in Supabase
- [x] MilitaryLoginModal component
- [x] Dual system: Verified Rank vs Training Level

### ✅ Phase 5: Security & Encryption
- [x] AES-256-GCM encryption for localStorage
- [x] Session token management (httpOnly cookies)
- [x] Rate limiting on API endpoints
- [x] Security headers (CSP, X-Frame-Options, etc.)
- [x] Supabase RLS setup script

### ✅ Phase 6: AI Features
- [x] Material upload system (PDF/DOCX)
- [x] AI content generation (scenarios, drills, lessons)
- [x] AI Study Buddy (Sergeant Mwamba)
- [x] AI-powered natural language search
- [x] Recommendations engine

### ✅ Phase 7: Community Features
- [x] Share generated courses
- [x] Import shared courses
- [x] JSON export/import for offline sharing

### ✅ Phase 8: Mobile Optimization
- [x] Two-row header (mobile-first)
- [x] "More" menu with 4-column grid
- [x] Responsive navigation
- [x] Touch-optimized interactions

### ✅ Phase 9: Deployment Ready
- [x] Supabase schema
- [x] PWA manifest and service worker
- [x] Mobile-responsive design
- [x] Offline support
- [x] Deployment guide
- [x] Security hardening complete

---

## 9. Scenarios (50 Total)

### Categories Covered:
1. **Mutiny and Insubordination** - Sections 38-39
2. **Desertion** - Sections 42-43
3. **Treachery** - Sections 33-37
4. **Malingering** - Section 47
5. **Drunkenness** - Section 48
6. **Conduct to Prejudice** - Section 40
7. **Disobedience** - Section 40

### Difficulty Distribution:
- Easy: ~15 scenarios
- Medium: ~20 scenarios
- Hard: ~15 scenarios

### Role Distribution:
- Officer-specific: ~15 scenarios
- Soldier-specific: ~15 scenarios
- Both ranks: ~20 scenarios

---

## 10. Security Compliance

### Implemented Security Measures:
1. **Input Masking** - Service Number and NRC use `type="password"`
2. **Encryption at Rest** - AES-256-GCM with PBKDF2 key derivation
3. **Session Tokens** - 64-byte cryptographically secure, httpOnly cookies
4. **Rate Limiting** - Per-endpoint limits to prevent abuse
5. **Security Headers** - CSP, X-Frame-Options, XSS Protection, etc.
6. **Supabase RLS** - Row-level security policies ready to deploy
7. **Input Sanitization** - File name and search query sanitization
8. **HSTS** - Force HTTPS in production

### Security Files:
- `lib/crypto.ts` - AES-256-GCM encryption
- `lib/session.ts` - Session token management
- `lib/security.ts` - Rate limiting, CSP, security headers
- `supabase/rls-setup.sql` - Database RLS policies
- `middleware.ts` - Security headers on all responses

---

## 11. Demo Credentials

| Service Number | NRC Number | Rank/Name | Role |
|----------------|------------|-----------|------|
| ZDF-001 | NRC-001 | Major General Chanda | Officer |
| ZDF-002 | NRC-001 | Colonel Mwila | Officer |
| ZDF-003 | NRC-001 | Lt Colonel Phiri | Officer |
| ZDF-101 | NRC-001 | Sergeant Major Chanda | Soldier |
| ZDF-102 | NRC-001 | WO1 Mwila | Soldier |
| ZDF-107 | NRC-001 | Private Banda | Soldier |

---

*Last Updated: 2026-04-18*
*Version: 6.0 (Security Hardening, AI Features, Community, Mobile Header)*
*TypeScript: 0 errors*
*NPM Audit: 0 vulnerabilities*