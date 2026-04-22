# The Brief — Personal Intelligence Feed

Your custom AI-powered newsfeed covering fine art, culture, high jewelry, design, and NYC.

---

## Deploy to Vercel (5 minutes)

### Step 1 — Get your Anthropic API key
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign in (or create a free account)
3. Go to **API Keys** → **Create Key**
4. Copy it — you'll need it in Step 3

### Step 2 — Put the project on GitHub
1. Go to [github.com](https://github.com) and create a free account if you don't have one
2. Click **New repository** → name it `the-brief` → click **Create repository**
3. Upload this entire folder (drag and drop all files into the repo page)

### Step 3 — Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **Add New Project** → import your `the-brief` repo
3. Before clicking Deploy, click **Environment Variables** and add:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** your API key from Step 1
4. Click **Deploy**

That's it. In ~2 minutes you'll have a live URL like `the-brief.vercel.app` you can bookmark.

---

## Local development (optional)

```bash
npm install
# Create a .env.local file with: ANTHROPIC_API_KEY=your_key_here
npm run dev
# Open http://localhost:3000
```

---

## Customizing topics

Edit the `CATEGORIES` array in `app/Newsfeed.js` to change or add feed topics.
