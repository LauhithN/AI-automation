// AI Life Automation Dashboard - Complete JavaScript Implementation
// No frameworks, no libraries - pure vanilla JavaScript

// ============================================================================
// DATA: All 23 Automations
// ============================================================================

const AUTOMATIONS = [
  {
    id: 1,
    title: "Speed Up Zenput Data Entry",
    domain: "Primary Work",
    domainNumber: 1,
    shortDescription: "Use text expander to cut 30 min/shift data entry to 5 min",
    what: "Reducing the 30 min/shift of repetitive, identical Zenput data entry down to approximately 5 minutes using pre-filled templates and text expansion shortcuts.",
    why: "You're spending 2-3 hours per week typing the same data. That's 100+ hours per year on a task that barely changes day to day.",
    tools: ["Texpand (Android, free)", "TextExpander (iOS)", "Google Keep for copy-paste templates"],
    steps: ["Screenshot or write down every field you fill in on Zenput production sheet and logs during your next shift", "Create shortcut entries in Texpand — e.g. typing 'ps1' auto-expands to full first section of production sheet", "Create a master note in Google Keep with entire day's standard entries pre-written", "For fields that change daily (dates, quantities), leave as blanks and fill only those manually", "Test the workflow on your next shift and refine templates"],
    proTip: "If Zenput doesn't accept paste in certain fields, check Android accessibility features or the Tasker app for automating repetitive form entries.",
    setupTime: "20-30 minutes",
    maintenance: "Minimal — update only when Zenput forms change",
    difficulty: "Easy",
    cost: "Free",
    impact: "High",
    timeSaved: "2-3 hrs/week",
    phase: 1,
    phaseLabel: "Week 1-2: Foundation"
  },
  {
    id: 2,
    title: "Angry Customer De-escalation Playbook",
    domain: "Primary Work",
    domainNumber: 1,
    shortDescription: "AI-generated scripts for the 10 most common difficult customer scenarios",
    what: "Building a personal reference guide of de-escalation scripts for the most common angry customer situations at your location.",
    why: "Reduces stress and improves response time. Tested phrases ready to deploy instead of improvising under pressure.",
    tools: ["Claude or ChatGPT (free tier)", "Obsidian"],
    steps: ["Write down 8-10 most common angry customer scenarios you face", "Prompt Claude: 'I work drive-through at a fast food restaurant. Here are my 10 most common angry customer situations: [list]. For each, give me a short professional de-escalation script — max 2 sentences — that acknowledges frustration and moves toward resolution quickly.'", "Review outputs and edit them to sound natural in your own voice", "Save the final playbook in Obsidian as 'Customer De-escalation Scripts'", "Keep accessible on phone during shifts — refer to it until responses become automatic"],
    proTip: "After tough customer interactions, add them to the playbook while fresh. Over time it becomes a personal training manual.",
    setupTime: "30 minutes",
    maintenance: "5 minutes occasionally to add new scenarios",
    difficulty: "Easy",
    cost: "Free",
    impact: "Medium",
    timeSaved: "Stress reduction + faster resolution",
    phase: 3,
    phaseLabel: "Month 2: Strategy Layer"
  },
  {
    id: 3,
    title: "Night Shift Power Block Schedule",
    domain: "Primary Work",
    domainNumber: 1,
    shortDescription: "Structured 3-hour productivity schedule for night shift idle time",
    what: "Creating a structured plan that turns 3 hours of nightly idle time into focused, productive work sessions on side hustles.",
    why: "3 hours per night shift is roughly 15+ hours per week — the equivalent of a part-time job dedicated to your apps and content.",
    tools: ["Google Calendar"],
    steps: ["Decide on 3-4 priority activities: coding, X content, YouTube prep, learning", "Create a recurring 'Night Shift Power Block' event in Google Calendar", "Inside the event, create time blocks: 30 min workout, 90 min coding, 30 min X content, 30 min research", "Set phone timers for each block transition", "Weekly 5-min review: Did I stick to blocks? What needs adjusting?"],
    proTip: "Protect the coding block ruthlessly — it's the highest-value activity for your $10K/month goal.",
    setupTime: "15 minutes",
    maintenance: "5 minutes/week to adjust block allocation",
    difficulty: "Easy",
    cost: "Free",
    impact: "Transformative",
    timeSaved: "15 hrs/week redirected",
    phase: 1,
    phaseLabel: "Week 1-2: Foundation"
  },
  {
    id: 4,
    title: "Window Timer Pattern Analysis",
    domain: "Primary Work",
    domainNumber: 1,
    shortDescription: "AI analysis of drive-through timing data to identify optimization patterns",
    what: "Using AI to analyze window timer data to find patterns and improve your average service time.",
    why: "Understanding when slowdowns happen and why gives you an edge with management metrics.",
    tools: ["Claude or ChatGPT", "Tracking web app data"],
    steps: ["Over one week, screenshot or note window timer data at start, mid, and end of shift", "Note which order types or situations cause longest delays", "Paste data into Claude and ask it to identify patterns and suggest workflow changes", "Implement the top suggestion for one week and check if average improves"],
    proTip: "Focus on orders you can control. Some delays (customer indecision, payment issues) are outside your influence.",
    setupTime: "1 week passive data collection + 15 min analysis",
    maintenance: "None — one-time optimization",
    difficulty: "Medium",
    cost: "Free",
    impact: "Low",
    timeSaved: "Indirect — improved metrics",
    phase: 4,
    phaseLabel: "Month 3+: Optimization"
  },
  {
    id: 5,
    title: "Batch and Schedule X Content",
    domain: "Side Hustles",
    domainNumber: 2,
    shortDescription: "Move from daily manual posting to weekly batched scheduling",
    what: "Moving from daily manual X posting (20 replies + 3 posts, 1 hour/day) to a weekly batching system.",
    why: "Batching reduces 7 hours/week to 2-3 hours/week while increasing consistency and quality.",
    tools: ["Typefully (free tier)", "Hypefury (free tier)", "Claude or ChatGPT for draft generation"],
    steps: ["Sign up for Typefully at typefully.com — free tier is enough to start", "Choose one day per week as Content Batching Day", "Copy 10-15 interesting X bookmarks into Claude with prompt to generate 21 post ideas (7 observations, 7 tips, 7 engagement posts)", "Edit AI drafts into your own voice — critical for authenticity", "Load edited posts into Typefully and schedule across the week at optimal times", "Batch reply sessions into two 15-minute windows per day instead of replying throughout"],
    proTip: "Use Typefully's analytics to track which post types get most engagement. After 4 weeks, double down on winning formats.",
    setupTime: "30 minutes",
    maintenance: "2-3 hrs/week for batching, 30 min/day for replies",
    difficulty: "Easy",
    cost: "Free-$15/mo",
    impact: "Transformative",
    timeSaved: "4-5 hrs/week",
    phase: 2,
    phaseLabel: "Week 3-4: Content System"
  },
  {
    id: 6,
    title: "Repurpose YouTube Live Streams into Clips",
    domain: "Side Hustles",
    domainNumber: 2,
    shortDescription: "Auto-extract highlights from daily streams for X, TikTok, and Shorts",
    what: "Automatically extracting highlight clips from daily 1-hour YouTube Live coding streams for X, TikTok, and YouTube Shorts.",
    why: "You create 7 hours of raw video/week and reuse none of it. One stream yields 3-5 clips — that's 20-35 pieces of content per week from existing work.",
    tools: ["Opus Clip (free tier: 10 clips/month, Pro: ~$15-20/mo)", "Gling (similar pricing)", "Descript (free tier, manual backup)"],
    steps: ["Sign up for Opus Clip at opusclip.com — free tier gives 10 clips/month", "After each YouTube Live stream, copy the video URL into Opus Clip", "Opus Clip AI identifies the most engaging moments automatically", "Review generated clips and select the best 2-3 per stream", "Download clips — post directly to X as native video", "Save best clips for TikTok; upload longer highlights as YouTube Shorts"],
    proTip: "During live streams, occasionally pause and summarize: 'So what I just did is...' — this creates natural clip endpoints that Opus Clip picks up on.",
    setupTime: "30 minutes",
    maintenance: "15-20 minutes per stream",
    difficulty: "Medium",
    cost: "$15-30/mo",
    impact: "Transformative",
    timeSaved: "3-5 hrs/week of content created",
    phase: 2,
    phaseLabel: "Week 3-4: Content System"
  },
  {
    id: 7,
    title: "TikTok Content Pipeline",
    domain: "Side Hustles",
    domainNumber: 2,
    shortDescription: "Launch TikTok using repurposed YouTube clips — zero new content creation",
    what: "Launching TikTok presence using repurposed YouTube Live clips rather than creating TikTok-specific content from scratch.",
    why: "Eliminates the need for a separate content workflow. Feed clips from existing streams directly to TikTok.",
    tools: ["CapCut (free, by ByteDance)", "Opus Clip (from automation #6)", "ChatGPT for captions"],
    steps: ["Once MacBook M4 arrives, download CapCut", "Take clips from Opus Clip (automation #6)", "In CapCut: ensure vertical 9:16 format, check auto-captions, add a hook text overlay in first 2 seconds", "Prompt ChatGPT for TikTok captions with relevant hashtags", "Post 1-2 clips per day on TikTok", "Create a 'Day 1 of building Reflexy' series for build-in-public content"],
    proTip: "TikTok rewards the first 1-3 seconds. Front-load the most visually interesting moment — start at deployment, not at the beginning of coding.",
    setupTime: "30 minutes",
    maintenance: "15-20 min/day for editing and posting",
    difficulty: "Medium",
    cost: "Free",
    impact: "High",
    timeSaved: "Eliminates separate content workflow",
    phase: 4,
    phaseLabel: "Month 3+: Optimization"
  },
  {
    id: 8,
    title: "X Engagement Analytics and Optimization",
    domain: "Side Hustles",
    domainNumber: 2,
    shortDescription: "Data-driven content strategy using X Premium analytics",
    what: "Moving from gut-feel content strategy to data-driven decisions about what to post and when.",
    why: "You invest 7+ hours/week in X content. Even a 20% engagement improvement compounds significantly over months.",
    tools: ["X Premium built-in analytics", "Tweethunter (free tier, optional)", "Obsidian"],
    steps: ["Every Sunday, open X Analytics via X Premium", "Identify top 5 posts by impressions and engagement rate", "Categorize each: what type, what topic, what time posted", "Log findings in Obsidian note titled 'X Analytics Weekly Review'", "After 4 weeks, adjust content batch to produce more of what works"],
    proTip: "Engagement rate matters more than impressions. Optimize for rate, not vanity metrics.",
    setupTime: "10 minutes",
    maintenance: "15 minutes/week",
    difficulty: "Easy",
    cost: "Free",
    impact: "Medium",
    timeSaved: "Indirect — higher ROI per post",
    phase: 2,
    phaseLabel: "Week 3-4: Content System"
  },
  {
    id: 9,
    title: "Reflexy Email Collection Landing Page",
    domain: "Side Hustles",
    domainNumber: 2,
    shortDescription: "Automated waitlist page with email capture and welcome sequence",
    what: "Setting up an automated waitlist landing page for Reflexy that collects emails and sends a welcome sequence before the app launches.",
    why: "Validates demand before building the full iOS app. 500+ signups = strong validation. Also builds a launch audience.",
    tools: ["Carrd ($9/year Pro tier)", "Mailchimp (free for up to 500 contacts)", "Buttondown (free tier, alternative)"],
    steps: ["Sign up at carrd.co and choose a simple one-page template", "Create landing page: headline, brief description, screenshot/GIF of web version, email signup form", "Connect form to Mailchimp — create list called 'Reflexy Waitlist'", "Set up automated welcome email with link to web version on Sprantly", "Add landing page link to X bio, YouTube description, and mention in live streams", "Include 'Link in bio' in TikTok clips about building Reflexy"],
    proTip: "Add social proof: 'Join 100+ people waiting for Reflexy' and update the number as signups grow.",
    setupTime: "1-2 hours",
    maintenance: "Check signups weekly, monthly update email to keep list warm",
    difficulty: "Easy",
    cost: "Free-$9/yr",
    impact: "High",
    timeSaved: "Automated lead capture",
    phase: 2,
    phaseLabel: "Week 3-4: Content System"
  },
  {
    id: 10,
    title: "App Marketing Automation",
    domain: "Side Hustles",
    domainNumber: 2,
    shortDescription: "Claude Project for instant marketing copy + Zapier for auto-notifications",
    what: "Automating repetitive parts of marketing — generating copy, posting updates, and creating promotional content.",
    why: "As you ship more apps, marketing each manually becomes unsustainable. This system makes each launch faster.",
    tools: ["Claude Projects", "Zapier (free tier: 100 tasks/month)", "Make (free tier, alternative)"],
    steps: ["Create Claude Project called 'App Marketing' — upload app descriptions and example posts", "Write system prompt defining tone, audience, and output formats (X posts, TikTok captions, App Store descriptions)", "For each update or new feature, paste description into Project to get marketing copy instantly", "Optional: connect GitHub repo to Zapier — tagged releases trigger notification to generate and post content"],
    proTip: "Save highest-performing marketing posts back into the Claude Project as reference material — it learns what works.",
    setupTime: "30-45 min for Claude Project, 1 hour for Zapier",
    maintenance: "15 minutes per app update",
    difficulty: "Medium",
    cost: "Free",
    impact: "Medium",
    timeSaved: "2-3 hrs/week",
    phase: 3,
    phaseLabel: "Month 2: Strategy Layer"
  },
  {
    id: 11,
    title: "Side Hustle Financial Tracking",
    domain: "Side Hustles",
    domainNumber: 2,
    shortDescription: "Free accounting system for tracking all app income and expenses",
    what: "Setting up a basic system to track all income and expenses related to apps and content creation.",
    why: "Zero financial tracking currently. When revenue comes, you need this for taxes. Your AI subscriptions alone are $66+/month.",
    tools: ["Wave (waveapps.com, free, Canadian)", "Google Sheets (alternative)"],
    steps: ["Sign up for Wave at waveapps.com — completely free", "Create a business profile using your own name", "Set up expense categories: AI Tools, Hosting/Domains, Hardware, Marketing, Other", "Enter recurring expenses: Claude Code ($33), ChatGPT Plus ($33), any hosting costs", "As revenue comes in, log under Income — Wave generates profit/loss reports automatically", "At tax time, export report for your tax preparer alongside T4 from Tim Hortons"],
    proTip: "AI subscriptions, MacBook purchase, domains, and hosting are likely tax-deductible business expenses. Track them now to claim deductions later.",
    setupTime: "30 minutes",
    maintenance: "10 minutes/month",
    difficulty: "Easy",
    cost: "Free",
    impact: "Medium",
    timeSaved: "1-2 hrs/month at tax time",
    phase: 3,
    phaseLabel: "Month 2: Strategy Layer"
  },
  {
    id: 12,
    title: "Automated Budget and Expense Tracking",
    domain: "Personal Finance",
    domainNumber: 3,
    shortDescription: "Lightweight budget system for full visibility on your $2K/month",
    what: "Setting up a budget system that shows where your $2,000/month goes without requiring daily effort.",
    why: "You save $513/month but don't know where the remaining $1,487 goes. At this budget, every dollar matters for your $10K investment goal.",
    tools: ["Wealthsimple app (check for built-in tracker)", "Google Sheets (free alternative)"],
    steps: ["Check if Wealthsimple's app has a spending tracker feature — connect bank if available", "If not, create a Google Sheets monthly tracker: Date, Category, Amount, Notes columns", "List all fixed expenses at top: rent, AI subs ($66), phone, FHSA ($250), Solana ($250)", "Every Sunday, spend 5 minutes logging the week's expenses from your bank statement", "Month-end: review totals by category and look for surprises"],
    proTip: "Automate all fixed contributions. If FHSA and Solana aren't auto-debiting, set them up. Pay yourself first.",
    setupTime: "20-30 minutes",
    maintenance: "5 min/week logging, 10 min/month review",
    difficulty: "Easy",
    cost: "Free",
    impact: "High",
    timeSaved: "Financial clarity",
    phase: 1,
    phaseLabel: "Week 1-2: Foundation"
  },
  {
    id: 13,
    title: "Investment and Crypto Alerts",
    domain: "Personal Finance",
    domainNumber: 3,
    shortDescription: "Passive monitoring alerts for FHSA and Solana holdings",
    what: "Setting up passive monitoring for FHSA and Solana so you know about significant changes without checking manually.",
    why: "Set-and-forget is fine, but you should know if Solana drops 30% or your FHSA hits a milestone.",
    tools: ["CoinGecko (free app)", "Phantom Wallet notifications", "Wealthsimple push notifications"],
    steps: ["Open CoinGecko app, create free account, add Solana to watchlist", "Set price alerts: one for -20% drop, one for a target price", "Enable Wealthsimple push notifications for FHSA milestones", "Set quarterly Google Calendar reminder: 'Review portfolio — FHSA + Solana'"],
    proTip: "Don't set alerts for small daily fluctuations — only for movements that would change your decisions.",
    setupTime: "10 minutes",
    maintenance: "Quarterly 15-minute review",
    difficulty: "Easy",
    cost: "Free",
    impact: "Low",
    timeSaved: "Minimal — prevents losses",
    phase: 4,
    phaseLabel: "Month 3+: Optimization"
  },
  {
    id: 14,
    title: "Perplexity Pro Subscription Reminder",
    domain: "Personal Finance",
    domainNumber: 3,
    shortDescription: "Calendar reminder to evaluate before student discount expires in August",
    what: "Setting a reminder to evaluate Perplexity Pro before the student discount expires.",
    why: "Prevents losing access abruptly or paying full price without deciding. At your budget, every $20-30/month matters.",
    tools: ["Google Calendar"],
    steps: ["Create Google Calendar event for July 15, 2026", "In description, note current price, usage, and alternatives (free tier, Claude/ChatGPT for research)", "When reminder hits, evaluate usage over past month and decide"],
    proTip: "Check if Perplexity offers creator or indie hacker discounts before paying full price.",
    setupTime: "2 minutes",
    maintenance: "None until July",
    difficulty: "Easy",
    cost: "Free",
    impact: "Low",
    timeSaved: "Prevents surprise expense",
    phase: 4,
    phaseLabel: "Month 3+: Optimization"
  },
  {
    id: 15,
    title: "AI-Generated Bodyweight Workout Plan",
    domain: "Health & Fitness",
    domainNumber: 4,
    shortDescription: "Progressive 4-week program designed for night shift, limited space, no equipment",
    what: "Creating a progressive bodyweight workout program for limited space at Tim Hortons, no equipment, 30-minute sessions, targeting weight gain.",
    why: "Without structured progressive overload, bodyweight workouts become maintenance not growth. Removes the structure/motivation barrier.",
    tools: ["Claude or ChatGPT (free tier)", "Obsidian", "Hevy app (free)"],
    steps: ["Prompt Claude for a 4-week progressive bodyweight plan: 6ft, 60kg, goal 75-80kg, no equipment, 6x6ft space, 30-min sessions, 5 days/week", "Review output and ask Claude to adjust difficulty if needed", "Save plan in Obsidian as 'Workout Plan — Month 1'", "Download Hevy app and log sets, reps, and how each exercise felt", "After 4 weeks, feed Hevy data back to Claude for next month's progression", "Slot 30-min workout into first block of Night Shift Power Block"],
    proTip: "For weight gain, aim for slow controlled reps close to failure. Ask Claude for harder progressions as you get stronger.",
    setupTime: "20 minutes",
    maintenance: "5 min/day logging, 15 min/month generating next plan",
    difficulty: "Easy",
    cost: "Free",
    impact: "High",
    timeSaved: "Structure + accountability",
    phase: 1,
    phaseLabel: "Week 1-2: Foundation"
  },
  {
    id: 16,
    title: "AI-Generated Weight Gain Meal Plan",
    domain: "Health & Fitness",
    domainNumber: 4,
    shortDescription: "High-calorie plan leveraging free Tim Hortons food + cheap groceries",
    what: "Creating a high-calorie meal plan supplementing free Tim Hortons food with cheap, high-protein grocery items within $50-100/month.",
    why: "You won't gain 15-20kg without a calorie surplus. Need 2,800-3,200 cal/day at your size. Structured plan fills gaps.",
    tools: ["Claude or ChatGPT (free tier)", "MyFitnessPal (free, for calibration)"],
    steps: ["List every free Tim Hortons item you can access during shifts", "Prompt Claude for a 3,000 cal/day, 120g+ protein plan combining Tim Hortons food with cheapest Toronto groceries (eggs, oats, peanut butter, rice, milk)", "Review plan — request substitutions for anything you won't eat", "Track intake in MyFitnessPal for first 2 weeks to verify calorie targets", "Weigh yourself weekly, same day/time/conditions — log in Obsidian", "Target 0.25-0.5kg per week gain"],
    proTip: "Tim Hortons bagels with cream cheese and sausage/egg sandwiches are highest-calorie items. Whole milk is the cheapest calorie-per-dollar grocery addition.",
    setupTime: "30 minutes",
    maintenance: "5 min/day tracking (first 2 weeks only), 1 min weekly weigh-in",
    difficulty: "Easy",
    cost: "Free",
    impact: "High",
    timeSaved: "Enables weight gain goal",
    phase: 1,
    phaseLabel: "Week 1-2: Foundation"
  },
  {
    id: 17,
    title: "Workout Streak Tracking",
    domain: "Health & Fitness",
    domainNumber: 4,
    shortDescription: "Visual accountability system for maintaining workout consistency",
    what: "Creating a visual streak tracking system to motivate workout consistency.",
    why: "You identified motivation as the core issue. Visible streak tracking is one of the most effective habit-formation tools.",
    tools: ["Google Calendar (simplest)", "Loop Habit Tracker (Android, free)", "Streaks (iOS, paid)"],
    steps: ["For maximum simplicity: after each workout, add a green checkmark to that day in Google Calendar", "Alternative: download Loop Habit Tracker, create one habit: '30-min workout', set frequency to daily", "After each workout, check it off — app shows streak, completion %, and visual calendar", "Set personal rule: never miss two days in a row"],
    proTip: "Pair workout with start of night shift idle time. 'When I hit my first idle period, I work out' — this is habit stacking.",
    setupTime: "5 minutes",
    maintenance: "10 seconds/day",
    difficulty: "Easy",
    cost: "Free",
    impact: "Medium",
    timeSaved: "Motivation + consistency",
    phase: 1,
    phaseLabel: "Week 1-2: Foundation"
  },
  {
    id: 18,
    title: "Gmail Inbox Cleanup and Automation",
    domain: "Communication",
    domainNumber: 6,
    shortDescription: "One-time deep clean + permanent auto-filters for a clutter-free inbox",
    what: "One-time deep clean of Gmail plus filters that keep it clean permanently.",
    why: "Cluttered inbox creates decision fatigue. Clean inbox means you only see what matters.",
    tools: ["Clean Email (free trial)", "Unroll.me (free)", "Gmail built-in filters"],
    steps: ["Connect Gmail to clean.email or unroll.me — scan all subscriptions", "Unsubscribe from everything unread in past 30 days — be aggressive", "For newsletters to keep, create Gmail filter: skip inbox, apply label 'Newsletters'", "Create filter for 'noreply' addresses: apply label 'Automated', skip inbox", "Archive everything older than 7 days that hasn't been acted on", "Process inbox once per day at a set time going forward"],
    proTip: "Enable Gmail's Promotions and Social tabs in settings — this alone filters out half the noise.",
    setupTime: "30-60 minutes",
    maintenance: "Essentially zero — filters run automatically",
    difficulty: "Easy",
    cost: "Free",
    impact: "High",
    timeSaved: "10-15 min/day",
    phase: 1,
    phaseLabel: "Week 1-2: Foundation"
  },
  {
    id: 19,
    title: "Builder Network Tracking",
    domain: "Communication",
    domainNumber: 6,
    shortDescription: "Obsidian-based system to track indie hacker connections from X",
    what: "Simple Obsidian system to track builders and developers you interact with on X.",
    why: "Connections without tracking leave value on the table. When you launch apps, these become your launch network.",
    tools: ["Obsidian"],
    steps: ["Create Obsidian note titled 'Builder Network'", "Format: Name / X handle / What they're building / How I know them / Last interaction / Notes", "After notable X interactions, add people to the list (30 seconds per entry)", "Monthly review: identify 2-3 people to DM with something genuinely useful", "Over time, evolve from passive list to active launch network"],
    proTip: "Best DMs aren't 'Hey, love your work.' They're 'I saw your post about X — I ran into the same problem. Here's what worked for me.' Lead with value.",
    setupTime: "10 minutes",
    maintenance: "2-3 min/week adding entries, 15 min/month review",
    difficulty: "Easy",
    cost: "Free",
    impact: "Medium",
    timeSaved: "Foundation for opportunities",
    phase: 2,
    phaseLabel: "Week 3-4: Content System"
  },
  {
    id: 20,
    title: "App Ideation Claude Project",
    domain: "Learning & Development",
    domainNumber: 8,
    shortDescription: "AI-powered decision framework for evaluating which apps to build next",
    what: "Dedicated Claude Project for systematically evaluating app ideas against your criteria.",
    why: "You can't afford 2-3 weeks on apps that won't work. Lightweight evaluation helps you say no to mediocre ideas faster.",
    tools: ["Claude Projects"],
    steps: ["Create Claude Project called 'App Ideation and Evaluation'", "Write system prompt scoring ideas on: TikTok virality, solo buildability (<2 weeks), monetization path, competition, personal fit — each scored 1-5", "Upload brief doc describing your skills, tools, platforms (iOS + web), and $10K/month goal", "For each new idea, dump it into the Project chat for instant evaluation", "Keep running log of all evaluated ideas and scores as your pipeline"],
    proTip: "Review your 'Skip' pile periodically — ideas that scored poorly months ago can become viable when conditions change.",
    setupTime: "30 minutes",
    maintenance: "5 minutes per idea evaluation",
    difficulty: "Easy",
    cost: "Free",
    impact: "High",
    timeSaved: "Prevents wasted build time",
    phase: 3,
    phaseLabel: "Month 2: Strategy Layer"
  },
  {
    id: 21,
    title: "Automated Trend Monitoring for App Ideas",
    domain: "Learning & Development",
    domainNumber: 8,
    shortDescription: "Google Alerts + Perplexity for passive viral app trend detection",
    what: "Setting up passive trend monitoring so promising app ideas come to you instead of hunting manually.",
    why: "Manual monitoring via TikTok/X limits you to what algorithms surface. Broader monitoring catches trends earlier.",
    tools: ["Google Alerts (free)", "Perplexity Pro"],
    steps: ["Create Google Alerts for: 'viral app TikTok', 'trending iOS app', 'indie app launch', 'app of the week', 'viral game app'", "Set delivery to once/day and 'only best results'", "Create Gmail label 'App Trends' and filter Google Alerts into it", "Weekly during night shift: scan App Trends label, run interesting finds through App Ideation Project", "Monthly Perplexity session: 'Top 10 trending app categories on TikTok and App Store this month'"],
    proTip: "Set one alert for direct competitors — 'reflex game app' or 'reaction time app' — to always know what's launching in your space.",
    setupTime: "15 minutes",
    maintenance: "15-20 min/week scanning, 10 min/month Perplexity dive",
    difficulty: "Easy",
    cost: "Free",
    impact: "Medium",
    timeSaved: "Broader trend coverage",
    phase: 3,
    phaseLabel: "Month 2: Strategy Layer"
  },
  {
    id: 22,
    title: "Strategic Insight Extraction from X Bookmarks",
    domain: "Content Consumption",
    domainNumber: 9,
    shortDescription: "Bi-weekly AI analysis of bookmarks to surface patterns and opportunities",
    what: "Periodically analyzing X bookmarks using AI to surface patterns, themes, and opportunities missed through passive reading.",
    why: "You already save and review daily. This adds strategic analysis — turning raw information into actionable insight.",
    tools: ["Claude or ChatGPT (free tier)"],
    steps: ["Every 2 weeks, copy text from 15-20 most interesting recent bookmarks into Claude", "Prompt: 'Analyze these bookmarks: (1) Recurring themes? (2) Skills/tools I should learn? (3) App ideas or market gaps? (4) One contrarian insight?'", "Review analysis — add resonant findings to App Ideation Project or X content ideas", "Save analyses in Obsidian as 'Bookmark Insights — [Month]'"],
    proTip: "After 3-4 months, review the collection to see how your focus has shifted. Self-awareness as a strategy tool.",
    setupTime: "Zero",
    maintenance: "15-20 minutes every 2 weeks",
    difficulty: "Easy",
    cost: "Free",
    impact: "Low",
    timeSaved: "Higher quality insights",
    phase: 4,
    phaseLabel: "Month 3+: Optimization"
  },
  {
    id: 23,
    title: "Weekly Systems Review",
    domain: "Side Hustles",
    domainNumber: 2,
    shortDescription: "15-minute weekly review to keep all automation systems running smoothly",
    what: "A weekly check-in to review which automations are working, which need adjustment, and what's falling through the cracks.",
    why: "Automations fail silently. A quick weekly review prevents small breakdowns from becoming big time sinks.",
    tools: ["Google Calendar", "Obsidian"],
    steps: ["Set a recurring 15-minute Google Calendar event: 'Weekly Systems Review' on Sunday", "Review checklist: Did I batch X content? Did I repurpose streams? Did I log expenses? Did I work out 5x? Did I check analytics?", "Note what worked and what didn't in Obsidian", "Adjust the upcoming week's Night Shift Power Block based on findings"],
    proTip: "Keep this to 15 minutes maximum. It's a quick systems check, not a deep planning session.",
    setupTime: "5 minutes",
    maintenance: "15 minutes/week",
    difficulty: "Easy",
    cost: "Free",
    impact: "High",
    timeSaved: "Keeps all other systems running",
    phase: 3,
    phaseLabel: "Month 2: Strategy Layer"
  }
];

const PHASES = [
  { phase: 1, label: "Week 1-2: Foundation", ids: [1, 3, 12, 15, 16, 17, 18] },
  { phase: 2, label: "Week 3-4: Content System", ids: [5, 6, 8, 9, 19] },
  { phase: 3, label: "Month 2: Strategy Layer", ids: [2, 10, 11, 20, 21, 23] },
  { phase: 4, label: "Month 3+: Optimization", ids: [4, 7, 13, 14, 22] }
];

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

const STORAGE_KEY = "automationDashboard";

function getDefaultState() {
  const state = {
    statuses: {},
    notes: {},
    stepChecks: {},
    lastUpdated: new Date().toISOString()
  };

  AUTOMATIONS.forEach(auto => {
    state.statuses[auto.id] = "not_started";
    state.notes[auto.id] = "";
    state.stepChecks[auto.id] = auto.steps.map(() => false);
  });

  return state;
}

function loadState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return getDefaultState();

    const state = JSON.parse(stored);

    // Ensure all automations are present (in case new ones are added)
    const defaultState = getDefaultState();
    AUTOMATIONS.forEach(auto => {
      if (!state.statuses[auto.id]) state.statuses[auto.id] = defaultState.statuses[auto.id];
      if (!state.notes[auto.id]) state.notes[auto.id] = defaultState.notes[auto.id];
      if (!state.stepChecks[auto.id]) state.stepChecks[auto.id] = defaultState.stepChecks[auto.id];
    });

    return state;
  } catch (e) {
    console.error("Error loading state:", e);
    return getDefaultState();
  }
}

function saveState(state) {
  try {
    state.lastUpdated = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error("Error saving state:", e);
  }
}

function resetState() {
  if (confirm("Are you sure you want to reset all progress? This cannot be undone.")) {
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
  }
}

// ============================================================================
// GLOBAL STATE
// ============================================================================

let globalState = loadState();

// ============================================================================
// RENDERING FUNCTIONS
// ============================================================================

function renderCards(state) {
  const grid = document.getElementById("card-grid");
  grid.innerHTML = "";

  AUTOMATIONS.forEach(auto => {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.id = auto.id;
    card.dataset.domain = auto.domainNumber;
    card.dataset.status = state.statuses[auto.id];
    card.dataset.difficulty = auto.difficulty;
    card.dataset.impact = auto.impact;
    card.dataset.phase = auto.phase;

    const domainClass = `domain-badge domain-${auto.domainNumber}`;

    card.innerHTML = `
      <div class="${domainClass}">${auto.domain}</div>
      <h3>${auto.title}</h3>
      <p class="short-description">${auto.shortDescription}</p>
      <div class="tags">
        <span class="tag tag-difficulty">${auto.difficulty}</span>
        <span class="tag tag-cost">${auto.cost}</span>
        <span class="tag tag-impact">${auto.impact}</span>
        <span class="tag tag-time">${auto.timeSaved}</span>
      </div>
      <div class="card-footer">
        <select class="status-select" data-id="${auto.id}">
          <option value="not_started" ${state.statuses[auto.id] === "not_started" ? "selected" : ""}>Not Started</option>
          <option value="in_progress" ${state.statuses[auto.id] === "in_progress" ? "selected" : ""}>In Progress</option>
          <option value="completed" ${state.statuses[auto.id] === "completed" ? "selected" : ""}>Completed</option>
        </select>
        <button class="btn-view-details" data-id="${auto.id}">View Details</button>
      </div>
    `;

    grid.appendChild(card);
  });

  // Add event listeners
  document.querySelectorAll(".status-select").forEach(select => {
    select.addEventListener("change", handleStatusChange);
  });

  document.querySelectorAll(".btn-view-details").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const id = parseInt(e.target.dataset.id);
      openModal(id);
    });
  });
}

function renderTimeline(state) {
  PHASES.forEach(phaseData => {
    const container = document.querySelector(`.phase-items[data-phase="${phaseData.phase}"]`);
    if (!container) return;

    container.innerHTML = "";

    phaseData.ids.forEach(id => {
      const auto = AUTOMATIONS.find(a => a.id === id);
      if (!auto) return;

      const pill = document.createElement("span");
      pill.className = `timeline-pill status-${state.statuses[id]}`;
      pill.textContent = auto.title.length > 30 ? auto.title.substring(0, 30) + "..." : auto.title;
      pill.dataset.id = id;

      pill.addEventListener("click", () => {
        const card = document.querySelector(`.card[data-id="${id}"]`);
        if (card) {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
          card.classList.add("highlight");
          setTimeout(() => card.classList.remove("highlight"), 2000);
        }
      });

      container.appendChild(pill);
    });
  });
}

function updateStats(state) {
  const completed = Object.values(state.statuses).filter(s => s === "completed").length;
  const inProgress = Object.values(state.statuses).filter(s => s === "in_progress").length;
  const notStarted = Object.values(state.statuses).filter(s => s === "not_started").length;

  document.getElementById("stat-completed").textContent = completed;
  document.getElementById("stat-in-progress").textContent = inProgress;
  document.getElementById("stat-not-started").textContent = notStarted;

  // Progress ring
  const percentage = Math.round((completed / AUTOMATIONS.length) * 100);
  const circumference = 2 * Math.PI * 52; // radius = 52
  const offset = circumference * (1 - percentage / 100);

  const progressRing = document.querySelector(".progress-ring-circle");
  progressRing.style.strokeDasharray = `${circumference} ${circumference}`;
  progressRing.style.strokeDashoffset = circumference;

  // Animate
  setTimeout(() => {
    progressRing.style.strokeDashoffset = offset;
  }, 100);

  document.getElementById("progress-percentage").textContent = `${percentage}%`;

  // Calculate time saved
  let totalHours = 0;
  AUTOMATIONS.forEach(auto => {
    if (state.statuses[auto.id] === "completed") {
      const timeSaved = parseTimeSaved(auto.timeSaved);
      totalHours += timeSaved;
    }
  });

  document.getElementById("time-saved").textContent = totalHours > 0 ? `~${totalHours} hrs/week saved` : "0 hrs/week saved";
}

function parseTimeSaved(timeSavedStr) {
  // Extract numbers from strings like "2-3 hrs/week", "15 hrs/week redirected", etc.
  const match = timeSavedStr.match(/(\d+)-?(\d+)?/);
  if (!match) return 0;

  // If range like "2-3", take the higher number
  if (match[2]) {
    return parseInt(match[2]);
  }

  return parseInt(match[1]);
}

function updateLastUpdated(state) {
  const lastUpdatedEl = document.getElementById("last-updated");
  if (state.lastUpdated) {
    const date = new Date(state.lastUpdated);
    lastUpdatedEl.textContent = `Last updated: ${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;
  }
}

// ============================================================================
// MODAL FUNCTIONS
// ============================================================================

function openModal(automationId) {
  const auto = AUTOMATIONS.find(a => a.id === automationId);
  if (!auto) return;

  const modal = document.getElementById("modal");
  const modalContent = modal.querySelector(".modal-content-inner");

  const domainClass = `domain-badge domain-${auto.domainNumber}`;

  // Build steps HTML with checkboxes
  const stepsHTML = auto.steps.map((step, index) => {
    const isChecked = globalState.stepChecks[auto.id][index] ? "checked" : "";
    return `
      <li>
        <input type="checkbox" class="step-checkbox" data-id="${auto.id}" data-step="${index}" ${isChecked}>
        <span>${step}</span>
      </li>
    `;
  }).join("");

  modalContent.innerHTML = `
    <div class="modal-header">
      <h2>${auto.title}</h2>
      <button class="modal-close" id="modal-close-btn">&times;</button>
    </div>

    <div class="${domainClass}">${auto.domain}</div>

    <div class="modal-section">
      <h4>What</h4>
      <p>${auto.what}</p>
    </div>

    <div class="modal-section">
      <h4>Why</h4>
      <p>${auto.why}</p>
    </div>

    <div class="modal-section">
      <h4>Tools</h4>
      <div class="tools-list">
        ${auto.tools.map(tool => `<span class="tool-pill">${tool}</span>`).join("")}
      </div>
    </div>

    <div class="modal-section">
      <h4>Steps</h4>
      <ol class="steps-list">
        ${stepsHTML}
      </ol>
    </div>

    <div class="modal-section pro-tip-box">
      <h4>Pro Tip</h4>
      <p>${auto.proTip}</p>
    </div>

    <div class="modal-section">
      <h4>Meta Info</h4>
      <div class="meta-grid">
        <div><strong>Setup Time:</strong> ${auto.setupTime}</div>
        <div><strong>Maintenance:</strong> ${auto.maintenance}</div>
        <div><strong>Difficulty:</strong> ${auto.difficulty}</div>
        <div><strong>Cost:</strong> ${auto.cost}</div>
        <div><strong>Impact:</strong> ${auto.impact}</div>
        <div><strong>Time Saved:</strong> ${auto.timeSaved}</div>
      </div>
    </div>

    <div class="modal-section">
      <h4>Status</h4>
      <select class="modal-status-select" data-id="${auto.id}">
        <option value="not_started" ${globalState.statuses[auto.id] === "not_started" ? "selected" : ""}>Not Started</option>
        <option value="in_progress" ${globalState.statuses[auto.id] === "in_progress" ? "selected" : ""}>In Progress</option>
        <option value="completed" ${globalState.statuses[auto.id] === "completed" ? "selected" : ""}>Completed</option>
      </select>
    </div>

    <div class="modal-section">
      <h4>Notes</h4>
      <textarea class="modal-notes" data-id="${auto.id}" placeholder="Add your notes here...">${globalState.notes[auto.id]}</textarea>
    </div>
  `;

  // Show modal
  modal.classList.add("active");
  document.body.style.overflow = "hidden";

  // Add event listeners
  document.getElementById("modal-close-btn").addEventListener("click", closeModal);

  document.querySelectorAll(".step-checkbox").forEach(checkbox => {
    checkbox.addEventListener("change", handleStepCheck);
  });

  document.querySelector(".modal-status-select").addEventListener("change", handleModalStatusChange);

  const notesTextarea = document.querySelector(".modal-notes");
  notesTextarea.addEventListener("input", debounce(handleNotesChange, 500));
}

function closeModal() {
  const modal = document.getElementById("modal");
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

// ============================================================================
// EVENT HANDLERS
// ============================================================================

function handleStatusChange(e) {
  const id = parseInt(e.target.dataset.id);
  const newStatus = e.target.value;

  globalState.statuses[id] = newStatus;
  saveState(globalState);

  // Update card data attribute
  const card = document.querySelector(`.card[data-id="${id}"]`);
  if (card) {
    card.dataset.status = newStatus;
  }

  updateStats(globalState);
  renderTimeline(globalState);
  updateLastUpdated(globalState);
}

function handleModalStatusChange(e) {
  const id = parseInt(e.target.dataset.id);
  const newStatus = e.target.value;

  globalState.statuses[id] = newStatus;
  saveState(globalState);

  // Update card
  const card = document.querySelector(`.card[data-id="${id}"]`);
  if (card) {
    card.dataset.status = newStatus;
    const cardSelect = card.querySelector(".status-select");
    if (cardSelect) cardSelect.value = newStatus;
  }

  updateStats(globalState);
  renderTimeline(globalState);
  updateLastUpdated(globalState);
}

function handleStepCheck(e) {
  const id = parseInt(e.target.dataset.id);
  const stepIndex = parseInt(e.target.dataset.step);

  globalState.stepChecks[id][stepIndex] = e.target.checked;
  saveState(globalState);
  updateLastUpdated(globalState);
}

function handleNotesChange(e) {
  const id = parseInt(e.target.dataset.id);
  globalState.notes[id] = e.target.value;
  saveState(globalState);
  updateLastUpdated(globalState);
}

// ============================================================================
// FILTERING AND SORTING
// ============================================================================

function applyFilters() {
  const domain = document.getElementById("filter-domain").value;
  const status = document.getElementById("filter-status").value;
  const difficulty = document.getElementById("filter-difficulty").value;
  const impact = document.getElementById("filter-impact").value;
  const sort = document.getElementById("sort-by").value;

  const cards = Array.from(document.querySelectorAll(".card"));

  // Filter
  cards.forEach(card => {
    let show = true;

    if (domain !== "all" && card.dataset.domain !== domain) show = false;
    if (status !== "all" && card.dataset.status !== status) show = false;
    if (difficulty !== "all" && card.dataset.difficulty !== difficulty) show = false;
    if (impact !== "all" && card.dataset.impact !== impact) show = false;

    if (!show) {
      card.classList.add("fade-out");
      setTimeout(() => card.classList.add("hidden"), 300);
    } else {
      card.classList.remove("hidden", "fade-out");
    }
  });

  // Sort visible cards
  const visibleCards = cards.filter(card => !card.classList.contains("hidden"));

  if (sort !== "default") {
    visibleCards.sort((a, b) => {
      const autoA = AUTOMATIONS.find(auto => auto.id === parseInt(a.dataset.id));
      const autoB = AUTOMATIONS.find(auto => auto.id === parseInt(b.dataset.id));

      if (sort === "impact") {
        const impactOrder = { "Transformative": 4, "High": 3, "Medium": 2, "Low": 1 };
        return impactOrder[autoB.impact] - impactOrder[autoA.impact];
      } else if (sort === "difficulty") {
        const difficultyOrder = { "Easy": 1, "Medium": 2, "Hard": 3 };
        return difficultyOrder[autoA.difficulty] - difficultyOrder[autoB.difficulty];
      } else if (sort === "timeSaved") {
        return parseTimeSaved(autoB.timeSaved) - parseTimeSaved(autoA.timeSaved);
      }

      return 0;
    });

    // Re-append in sorted order
    const grid = document.getElementById("card-grid");
    visibleCards.forEach(card => grid.appendChild(card));
  }
}

function setupFilterListeners() {
  const filters = [
    "filter-domain",
    "filter-status",
    "filter-difficulty",
    "filter-impact",
    "sort-by"
  ];

  filters.forEach(id => {
    const element = document.getElementById(id);
    if (element) {
      element.addEventListener("change", applyFilters);
    }
  });
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ============================================================================
// RESET FUNCTIONALITY
// ============================================================================

function setupResetButton() {
  const resetBtn = document.getElementById("reset-btn");
  const confirmDialog = document.getElementById("reset-confirm");
  const confirmYes = document.getElementById("reset-confirm-yes");
  const confirmNo = document.getElementById("reset-confirm-no");

  resetBtn.addEventListener("click", () => {
    confirmDialog.style.display = "block";
  });

  confirmYes.addEventListener("click", () => {
    resetState();
  });

  confirmNo.addEventListener("click", () => {
    confirmDialog.style.display = "none";
  });
}

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  // Load state and render
  globalState = loadState();
  renderCards(globalState);
  renderTimeline(globalState);
  updateStats(globalState);
  updateLastUpdated(globalState);

  // Setup listeners
  setupFilterListeners();
  setupResetButton();

  // Modal close on overlay click
  document.getElementById("modal").addEventListener("click", (e) => {
    if (e.target.id === "modal") {
      closeModal();
    }
  });

  // Modal close on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const modal = document.getElementById("modal");
      if (modal.classList.contains("active")) {
        closeModal();
      }
    }
  });

  console.log("AI Life Automation Dashboard initialized");
  console.log(`Loaded ${AUTOMATIONS.length} automations across ${PHASES.length} phases`);
});
