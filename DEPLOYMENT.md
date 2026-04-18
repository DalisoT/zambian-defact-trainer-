# Zambia Defence Act Learning System - Deployment Guide

## Complete Deployment Checklist

### Phase 1: Supabase Setup (15 minutes)

1. **Create Supabase Project**
   - Go to https://supabase.com
   - Create new project
   - Choose closest region to Zambia (Johannesburg recommended)
   - Save your password securely!

2. **Run the Schema**
   - In Supabase Dashboard, go to **SQL Editor**
   - Click **New Query**
   - Copy contents from `supabase-schema.sql`
   - Click **Run**
   - Wait for "Success" message

3. **Get Your API Keys**
   - Go to **Settings > API**
   - Copy these values:
     - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
     - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

4. **Enable Email Auth (optional but recommended)**
   - Go to **Authentication > Providers**
   - Enable Email provider
   - Disable "Confirm email" for easier testing (enable in production)

---

### Phase 2: Update Environment Variables

Create or update `.env.local`:

```env
# Supabase (from Phase 1)
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# MiniMax AI (get from https://platform.minimaxi.com/)
MINIMAX_API_KEY=your-minimax-api-key
MINIMAX_GROUP_ID=your-group-id

# Optional: OpenAI fallback
OPENAI_API_KEY=your-openai-key
```

---

### Phase 3: Deploy to Vercel (10 minutes)

1. **Push to GitHub**
   ```bash
   cd zambian-defact-trainer
   git init
   git add .
   git commit -m "Initial deployment"
   git branch -M main
   git remote add origin https://github.com/yourusername/zambian-defact-trainer.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to https://vercel.com
   - Click **New Project**
   - Import your GitHub repo
   - Click **Deploy**

3. **Add Environment Variables**
   - In Vercel dashboard, go to **Settings > Environment Variables**
   - Add each variable from `.env.local`
   - **Important**: Select all environments (Production, Preview, Development)

4. **Redeploy**
   - Vercel will auto-deploy
   - Click **Redeploy** if environment variables take time to apply

---

### Phase 4: Post-Deployment (5 minutes)

1. **Test Authentication**
   - Go to your deployed URL
   - Try signing up / signing in

2. **Test Cloud Sync**
   - Complete a scenario
   - Check Supabase `user_progress` table - should have new entry

3. **Test MiniMax AI**
   - Go to Legal Advisor
   - Submit a scenario question
   - Check Vercel logs if it fails

---

## Troubleshooting

### "Table does not exist" errors
- Schema didn't run properly
- Go to Supabase SQL Editor and run `supabase-schema.sql` again

### "Auth session not found"
- Clear browser cookies
- Or disable Confirmed Email in Supabase Auth settings for testing

### MiniMax API not working
- Check API key is correct
- Check Vercel environment variables are set
- Check Vercel logs for specific error

### App is slow on mobile
- This is expected for Next.js on free tier
- Consider upgrading to paid plan for production

---

## Production Checklist

Before going live with real users:

- [ ] Enable email confirmation in Supabase Auth
- [ ] Set up proper CORS in Supabase
- [ ] Add custom domain to Vercel
- [ ] Set up analytics (Vercel Analytics or Google Analytics)
- [ ] Add privacy policy and terms of service
- [ ] Test on multiple devices
- [ ] Set up error monitoring (Sentry)
- [ ] Configure rate limiting on AI endpoints

---

## Architecture Notes

### Why Supabase instead of just localStorage?

| Feature | localStorage Only | Supabase |
|---------|------------------|----------|
| Multi-device sync | ❌ | ✅ |
| Team progress tracking | ❌ | ✅ |
| Leaderboards | ❌ | ✅ |
| Squad management | ❌ | ✅ |
| Offline support | ✅ | ✅ (with sync) |

### What works offline?

- All scenarios (cached on first load)
- Drill mode
- XP and progress (queued for sync)
- Legal Advisor (needs internet)

### What needs internet?

- Authentication
- Cloud sync
- Legal Advisor AI
- Daily challenge fetch

---

## Cost Estimation

| Service | Free Tier | Paid Tier |
|---------|-----------|-----------|
| Supabase | 500MB DB, 2GB transfer | ~$25/month |
| Vercel | 100GB bandwidth | ~$20/month |
| MiniMax API | Pay per use | Pay per use |
| **Total** | **~Free** | **~$45+/month** |

For personal/military use, free tiers are likely sufficient.
