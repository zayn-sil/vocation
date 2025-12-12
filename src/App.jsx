import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Sparkles,
  Calendar as CalendarIcon, 
  Settings, 
  LogOut, 
  Plus, 
  Clock, 
  ChevronRight, 
  ChevronLeft,
  Menu,
  X,
  Edit2,
  Trash2,
  BookOpen,
  Save,
  CheckCircle,
  Mail,
  MessageSquare,
  FileText,
  Zap,
  Award,
  Play,
  Heart,
  Lightbulb,
  Scissors,
  Download,
  Copy,
  Check,
  Volume2
} from 'lucide-react';

/**
 * BIBLE VERSES
 */
const BIBLE_VERSES = [
  { text: "Go into all the world and preach the gospel to all creation.", reference: "Mark 16:15" },
  { text: "How beautiful are the feet of those who bring good news!", reference: "Romans 10:15" },
  { text: "Let your light shine before others, that they may see your good deeds.", reference: "Matthew 5:16" },
  { text: "Always be prepared to give an answer for the hope that you have.", reference: "1 Peter 3:15" },
  { text: "Whatever you do, work at it with all your heart, as working for the Lord.", reference: "Colossians 3:23" }
];

const getRandomVerse = () => BIBLE_VERSES[Math.floor(Math.random() * BIBLE_VERSES.length)];

/**
 * WEEKLY NEWSLETTERS
 */
const WEEKLY_NEWSLETTERS = [
  {
    week: 1,
    title: "You're Already Doing Great",
    message: "Hey friend! 👋 I'm Zayn, and I built Vocation because I believe in YOU. You might feel overwhelmed by tech, but guess what? You're here. That's brave. That's beautiful. This week, just explore. Click around. There's no wrong way to learn. You've got this! 💚",
    techTip: "Start with your phone's camera. That's it. Your iPhone or Android is a professional-grade camera. This week, take 5 photos of your church. Natural light is your friend. That's your content for the week!"
  },
  {
    week: 2,
    title: "Progress Over Perfection",
    message: "It's me again! Quick reminder: Your first post doesn't need to be perfect. Your congregation wants to hear from YOU - authentically. A blurry photo with a heartfelt caption beats a perfect post with no soul. Post something today. Right now. I'm cheering you on! 🎉",
    techTip: "Try Canva's mobile app this week. Search 'church' in templates. Pick one. Change the text. Done. You just designed something professional in 3 minutes. See? You're a designer now!"
  }
];

const getWeeklyNewsletter = () => WEEKLY_NEWSLETTERS[Math.floor(Date.now() / (7 * 24 * 60 * 60 * 1000)) % WEEKLY_NEWSLETTERS.length];

/**
 * STORAGE
 */
const STORAGE_KEYS = {
  USER: 'vocation_user',
  USERS: 'vocation_users',
  PROGRESS: 'vocation_progress'
};

const generateId = () => `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
const getFromStorage = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
};
const saveToStorage = (key, value) => localStorage.setItem(key, JSON.stringify(value));

/**
 * SUNDAY SCHOOL WITH FULL CONTENT
 */
const SUNDAY_SCHOOL_COURSES = [
  {
    id: 'free-tools',
    title: '30 Free Tools Every Church Needs',
    description: 'Zero budget? No problem. Master these free tools.',
    icon: '🎁',
    lessons: [
      {
        id: 1,
        title: 'Free Design Tools That Look Professional',
        duration: '8 min',
        content: `
# Free Design Tools That Look Professional

You don't need expensive software like Adobe Creative Suite to create beautiful content for your church. In fact, some of the best tools are completely free.

## Why Free Tools Are Good Enough

Professional designers use expensive software because they need advanced features 99% of churches will never use. For social media graphics, announcements, and presentations, free tools are MORE than enough.

## The Essential Free Design Tools

### 1. Canva (canva.com)
**What it does:** Create graphics, social media posts, presentations, posters
**Why you need it:** Templates for EVERYTHING. Seriously, search "church" and you'll find thousands of pre-made designs.
**The catch:** Free version has everything you need. Pro version adds more templates, but not necessary.

**How to use it:**
1. Go to canva.com and create free account
2. Search for what you need (e.g., "Instagram post")
3. Pick a template you like
4. Click text to edit it
5. Click images to replace them
6. Download and post!

**Pro tip:** Create one post with your church colors and fonts, then duplicate it every week. Just change the text. Boom - consistent branding!

### 2. Unsplash (unsplash.com)
**What it does:** Provides free, high-quality photos
**Why you need it:** Stock photos that don't look cheesy
**The catch:** None! Completely free, no attribution required.

**How to find the right photos:**
- Search for emotions, not objects ("hope" not "cross")
- Nature photos work great for verses
- People photos add warmth to announcements

### 3. Remove.bg (remove.bg)
**What it does:** Removes backgrounds from photos instantly
**Why you need it:** Make your pastor's photo look professional on graphics
**The catch:** Free for standard resolution (perfect for social media)

**When to use it:**
- Staff photos for graphics
- Product photos for fundraisers
- Isolating objects for designs

### 4. Coolors (coolors.co)
**What it does:** Generates color palettes
**Why you need it:** Pick professional colors for your church brand
**The catch:** None!

**How to pick your church colors:**
1. Go to coolors.co
2. Press spacebar until you see 2-3 colors you love
3. Screenshot it
4. Use those SAME colors in everything

**Color psychology for churches:**
- Blue: Trust, peace (most common for churches)
- Green: Growth, renewal
- Purple: Spirituality, royalty
- Orange: Energy, community

### 5. Google Fonts (fonts.google.com)
**What it does:** Free fonts for everything
**Why you need it:** Typography matters more than you think
**The catch:** None!

**Font pairing tips:**
- One bold font for headlines
- One simple font for body text
- Never use more than 2 fonts

## Your Action Plan

This week, do this:
1. Create a Canva account
2. Search "church Instagram post"
3. Pick ANY template
4. Change the text to your next announcement
5. Download and post it

That's it. You just became a designer.

## Common Mistakes to Avoid

❌ Using too many fonts (stick to 2!)
❌ Using too many colors (pick 2-3 max)
❌ Cramming too much text (less is more!)
❌ Using low-quality photos (use Unsplash!)
❌ Inconsistent branding (reuse same template!)

## The Truth About Design

You don't need to be creative. You need to be consistent. Pick ONE template, change the text weekly, and post it. That's professional church communications.

Ready to try? Open Canva right now. I'll wait.
        `
      },
      {
        id: 2,
        title: 'Free Communication Tools',
        duration: '10 min',
        content: `
# Free Communication Tools That Keep Your Church Connected

Email, forms, messaging - all free. Here's how to set them up today.

## Why You Need Digital Communication

People check their phones 96 times per day. If you're not communicating digitally, you're invisible to most of your congregation.

## The Essential Free Communication Tools

### 1. Mailchimp (mailchimp.com)
**What it does:** Email newsletters
**Free tier:** Up to 500 subscribers, 1,000 emails/month
**Why it's enough:** Most churches have under 500 active email readers

**Setting up your first newsletter:**
1. Go to mailchimp.com, create free account
2. Import your email list (copy/paste from Excel works!)
3. Choose a template (pick "Simple")
4. Write your message
5. Schedule or send now

**What to send:**
- Weekly: Sermon recap + upcoming events
- Monthly: Bigger announcements
- Special: Event invitations

**Pro tip:** Send Tuesday morning at 9am. Best open rates!

### 2. Google Forms (forms.google.com)
**What it does:** Surveys, RSVPs, sign-ups
**Cost:** 100% free forever
**Why you need it:** Stop using paper sign-up sheets!

**Common church uses:**
- Event RSVPs
- Prayer requests
- Volunteer sign-ups
- Feedback surveys
- Bible study registrations

**Creating your first form:**
1. Go to forms.google.com
2. Click "+ Blank"
3. Add your questions
4. Click "Send" to get the link
5. Share link via email/social

**Pro tip:** Enable "Collect email addresses" so you can follow up!

### 3. WhatsApp Business (whatsapp.com/business)
**What it does:** Group messaging
**Cost:** Free
**Why it works:** People already have WhatsApp

**How to use it for church:**
- Leadership team group
- Volunteer coordinator group
- Prayer chain
- Youth group chat
- Small group coordination

**Setting up a church group:**
1. Download WhatsApp Business
2. Create group
3. Add members (max 256)
4. Set group description
5. Pin important messages

**Group rules to set:**
- No political discussions
- Prayer requests only, or social chat (pick one!)
- No spam/chain messages
- Respectful communication always

### 4. Linktree (linktr.ee)
**What it does:** One link for all your resources
**Free tier:** Unlimited links, basic customization
**Why you need it:** Instagram/TikTok only allow ONE link in bio

**What to link:**
- Sunday service livestream
- Give/donate page
- Event registration
- Sermon podcast
- Contact form
- Small group finder

**Setup in 5 minutes:**
1. Go to linktr.ee, sign up free
2. Add your links (title + URL)
3. Customize colors to match church brand
4. Put link in Instagram bio
5. Done!

### 5. Calendly (calendly.com)
**What it does:** Easy meeting scheduling
**Free tier:** One event type, unlimited bookings
**Perfect for:** Pastor meetings, counseling appointments, volunteer interviews

**How it works:**
1. Set your availability (e.g., Tuesdays 2-5pm)
2. Share your Calendly link
3. People book themselves
4. Gets added to your calendar automatically

**Church uses:**
- Pastoral care appointments
- New member meetings
- Volunteer interviews
- Counseling sessions

## Your Action Plan

This week:
1. Set up Mailchimp
2. Import your email list
3. Send ONE simple newsletter
4. Subject: "Update from [Your Church]"
5. Content: One paragraph + one event

That's it. You're now doing digital communications!

## Common Questions

**Q: What if people don't open emails?**
A: They won't at first. Keep sending weekly. It takes 3-4 emails before people start opening regularly.

**Q: How many tools do I need?**
A: Start with just email (Mailchimp). Add others as needed.

**Q: What about privacy?**
A: Never share email lists. Always include unsubscribe option (Mailchimp does this automatically).

Ready? Go set up Mailchimp right now. Your first newsletter will take 15 minutes.
        `
      }
    ]
  },
  {
    id: 'sermon-content',
    title: 'Turn Your Sermon Into a Week of Content',
    description: 'One sermon = 20+ pieces of content',
    icon: '✂️',
    lessons: [
      {
        id: 1,
        title: 'The Content Goldmine You Already Have',
        duration: '8 min',
        content: `
# The Content Goldmine You Already Have

Your pastor just gave you 30-45 minutes of premium content every single Sunday. Let's turn it into a week's worth of posts.

## Why Sermon Content Works

Your sermon is:
- ✅ Biblically solid (already vetted!)
- ✅ Relevant to your congregation
- ✅ On-brand for your church
- ✅ Free to use
- ✅ Created weekly (consistent!)

You literally have a content machine producing new material every 7 days.

## The Sermon Breakdown Formula

One 30-minute sermon contains:

### 1. Main Title = 1 announcement post
"This Sunday: [Sermon Title]"
Use this on Saturday to promote service

### 2. Opening Story = 1 Facebook post
Every sermon starts with a story/illustration
Post this Monday with caption: "Yesterday, Pastor shared..."

### 3. Three Main Points = 3 Instagram posts
Most sermons have 3 points
Turn each into a quote graphic

### 4. Key Scripture = 1 verse post
The main Bible passage
Beautiful text on image (use Canva)

### 5. Application = 1 email newsletter
"This Week's Challenge"
How to live out the message

### 6. Full Sermon = 1 YouTube video
Upload full service recording
Great for people who missed church

## Total: 8 pieces of content from ONE sermon!

## Your Weekly Content Calendar

Here's how to break it down:

**Saturday:**
- Post: Sermon announcement
- Platform: Instagram Story + Facebook
- Example: "Tomorrow: Finding Hope in Hard Times. Join us 10am!"

**Sunday:**
- Post: Full sermon video
- Platform: YouTube
- Plus: Instagram Story during service ("We're live!")

**Monday:**
- Post: Opening story/illustration
- Platform: Facebook
- Example: "Yesterday Pastor shared about..."

**Tuesday:**
- Post: Main point #1 quote
- Platform: Instagram feed
- Example: Quote graphic with first main point

**Wednesday:**
- Post: Key scripture
- Platform: Instagram + Facebook
- Example: Verse image with reference

**Thursday:**
- Post: Main point #2 quote
- Platform: Instagram feed

**Friday:**
- Post: Application/challenge
- Platform: Email newsletter
- Example: "This week, try..."

## How to Capture Content During Service

Bring a notebook to church. While listening, write down:

1. Sermon title (exactly as stated)
2. Opening story (1-2 sentence summary)
3. Main point #1 (exact quote if possible)
4. Main point #2 (exact quote)
5. Main point #3 (exact quote)
6. Key scripture (reference)
7. Application (what should people do?)

Takes 5 minutes. Gives you the whole week's content.

## Pro Tips

**Record the sermon audio on your phone**
- Helps you get exact quotes later
- Can create audiogram clips
- Reference for accuracy

**Take photos during service**
- Worship team
- Congregation (get permission!)
- Pastor preaching
- Use throughout the week

**Screenshot sermon slides**
- If your pastor uses PowerPoint
- Instant graphics!
- Just add your logo

## Common Mistakes

❌ Waiting until Monday to plan content
✅ Capture everything Sunday, schedule Monday

❌ Using every single point from sermon
✅ Pick the BEST 3-5 pieces

❌ Posting same time every day
✅ Vary times: morning, lunch, evening

❌ Only posting on one platform
✅ Repurpose for Instagram, Facebook, email

## Your Action Plan

This Sunday:
1. Bring notebook to service
2. Write down sermon title, 3 main points, key scripture
3. Take 3 photos during service
4. Monday: Turn into posts

That's it. One sermon, one week of content.

Next lesson: Creating Instagram carousels in Canva!
        `
      }
    ]
  }
];

/**
 * UI COMPONENTS - SLEEK DARK STYLE
 */
const Button = ({ children, onClick, variant = 'primary', className = '', icon: Icon, disabled = false, type = 'button' }) => {
  const variants = {
    primary: "bg-gradient-to-r from-[#84CC16] to-[#65A30D] text-black hover:from-[#65A30D] hover:to-[#84CC16] font-semibold",
    secondary: "bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-[#84CC16]/50 font-medium",
    ghost: "text-white/70 hover:text-white hover:bg-white/5 font-medium",
    danger: "bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 font-medium"
  };

  return (
    <button 
      type={type}
      onClick={onClick} 
      disabled={disabled}
      className={`flex items-center justify-center px-6 py-3 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed backdrop-blur-sm ${variants[variant]} ${className}`}
    >
      {Icon && <Icon size={18} className="mr-2" />}
      {children}
    </button>
  );
};

const Card = ({ children, className = '', onClick, glow = false }) => (
  <div 
    onClick={onClick} 
    className={`bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl transition-all duration-300 hover:bg-white/[0.07] hover:border-white/20 ${glow ? 'shadow-[0_0_30px_rgba(132,204,22,0.15)]' : ''} ${onClick ? 'cursor-pointer' : ''} ${className}`}
  >
    {children}
  </div>
);

const Input = ({ label, type = 'text', value, onChange, placeholder, required = false, className = '' }) => (
  <div className="mb-4">
    {label && (
      <label className="block text-sm font-medium text-white/70 mb-2">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
    )}
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className={`w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl focus:outline-none focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 transition-all text-white placeholder-white/30 ${className}`}
    />
  </div>
);

const TextArea = ({ label, value, onChange, placeholder, rows = 4 }) => (
  <div className="mb-4">
    {label && <label className="block text-sm font-medium text-white/70 mb-2">{label}</label>}
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={rows}
      className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl focus:outline-none focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 transition-all text-white placeholder-white/30 resize-none"
    />
  </div>
);

const Select = ({ label, value, onChange, options, required = false }) => (
  <div className="mb-4">
    {label && (
      <label className="block text-sm font-medium text-white/70 mb-2">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
    )}
    <select
      value={value}
      onChange={onChange}
      required={required}
      className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl focus:outline-none focus:border-[#84CC16] text-white font-medium"
    >
      {options.map(opt => (
        <option key={opt.value} value={opt.value} className="bg-[#0A0A0A]">{opt.label}</option>
      ))}
    </select>
  </div>
);

/**
 * V LOGO COMPONENT
 */
const VLogo = ({ size = 40 }) => (
  <div 
    className="relative flex items-center justify-center"
    style={{ width: size, height: size }}
  >
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path 
        d="M8 6L20 32L32 6" 
        stroke="#84CC16" 
        strokeWidth="4" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M8 6L20 32L32 6" 
        stroke="#000000" 
        strokeWidth="4" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        style={{ transform: 'translate(1px, 1px)' }}
      />
    </svg>
  </div>
);

/**
 * AUTH SCREEN
 */
const AuthScreen = ({ onLogin }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    church: '',
    denomination: '',
    churchSize: '',
    role: '',
    techComfort: '',
    pronouns: ''
  });
  const [error, setError] = useState('');
  const [verse] = useState(getRandomVerse());

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const users = getFromStorage(STORAGE_KEYS.USERS, []);

    if (isSignUp) {
      if (users.find(u => u.email === formData.email)) {
        setError('Email already exists');
        return;
      }

      const newUser = {
        id: generateId(),
        ...formData,
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      saveToStorage(STORAGE_KEYS.USERS, users);
      saveToStorage(STORAGE_KEYS.USER, newUser);
      onLogin(newUser);
    } else {
      const user = users.find(u => u.email === formData.email && u.password === formData.password);
      if (!user) {
        setError('Invalid email or password');
        return;
      }
      saveToStorage(STORAGE_KEYS.USER, user);
      onLogin(user);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#0A0A0A] to-black flex flex-col justify-center items-center p-4">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-96 h-96 bg-[#84CC16]/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#84CC16]/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Bible Verse */}
        <Card className="mb-8" glow>
          <div className="p-6 text-center">
            <p className="text-lg text-white/90 mb-2 font-light italic">"{verse.text}"</p>
            <p className="text-sm text-[#84CC16] font-semibold">— {verse.reference}</p>
          </div>
        </Card>

        {/* Auth Card */}
        <Card>
          <div className="p-8">
            <div className="flex items-center justify-center gap-3 mb-6">
              <VLogo size={50} />
              <div>
                <h1 className="text-4xl font-bold text-white">VOCATION</h1>
                <p className="text-sm text-white/50">Amplify Your Calling</p>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
              {isSignUp && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="First Name"
                      value={formData.firstName}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                      required
                    />
                    <Input
                      label="Last Name"
                      value={formData.lastName}
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                      required
                    />
                  </div>
                  <Input
                    label="Church Name"
                    value={formData.church}
                    onChange={(e) => setFormData({...formData, church: e.target.value})}
                    required
                  />
                  <Select
                    label="Your Role"
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                    required
                    options={[
                      { value: '', label: 'Select...' },
                      { value: 'pastor', label: 'Pastor/Minister' },
                      { value: 'communications', label: 'Communications Director' },
                      { value: 'volunteer', label: 'Volunteer' },
                      { value: 'staff', label: 'Staff Member' }
                    ]}
                  />
                </>
              )}
              
              <Input
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
              
              <Input
                label="Password"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
              />

              {error && (
                <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
                  {error}
                </div>
              )}

              <Button type="submit" className="w-full py-4 text-base mb-4">
                {isSignUp ? 'Create Account' : 'Sign In'}
              </Button>
            </form>

            <button
              onClick={() => {
                setIsSignUp(!isSignUp);
                setError('');
              }}
              className="w-full text-sm text-white/50 hover:text-white transition-colors"
            >
              {isSignUp ? 'Have an account? Sign in' : "Don't have an account? Sign up"}
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

/**
 * SUNDAY SCHOOL WITH FULL ARTICLES
 */
const SundaySchool = () => {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [completedLessons, setCompletedLessons] = useState(getFromStorage(STORAGE_KEYS.PROGRESS, {}));

  const toggleLesson = (courseId, lessonId) => {
    const key = `${courseId}-${lessonId}`;
    const updated = { ...completedLessons, [key]: !completedLessons[key] };
    setCompletedLessons(updated);
    saveToStorage(STORAGE_KEYS.PROGRESS, updated);
  };

  const getCourseProgress = (courseId) => {
    const course = SUNDAY_SCHOOL_COURSES.find(c => c.id === courseId);
    if (!course) return 0;
    const completed = course.lessons.filter(l => completedLessons[`${courseId}-${l.id}`]).length;
    return Math.round((completed / course.lessons.length) * 100);
  };

  // Lesson Detail View
  if (selectedLesson) {
    const course = SUNDAY_SCHOOL_COURSES.find(c => c.id === selectedCourse);
    const lesson = course.lessons.find(l => l.id === selectedLesson);
    const isCompleted = completedLessons[`${selectedCourse}-${selectedLesson}`];

    return (
      <div className="space-y-6 max-w-4xl mx-auto animate-fade-in">
        <button
          onClick={() => setSelectedLesson(null)}
          className="flex items-center text-white/70 hover:text-white transition-colors"
        >
          <ChevronLeft size={20} className="mr-1" />
          Back to Lessons
        </button>

        <Card glow>
          <div className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <div className="text-sm text-white/50 mb-2">{course.title}</div>
                <h2 className="text-3xl font-bold text-white mb-2">{lesson.title}</h2>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-[#84CC16]/20 border border-[#84CC16]/30 rounded-full text-xs font-semibold text-[#84CC16]">
                    {lesson.duration}
                  </span>
                </div>
              </div>
              <button
                onClick={() => toggleLesson(selectedCourse, selectedLesson)}
                className={`p-4 rounded-xl border transition-all ${
                  isCompleted 
                    ? 'bg-[#84CC16]/20 border-[#84CC16]/30 text-[#84CC16]' 
                    : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                }`}
              >
                {isCompleted ? <CheckCircle size={28} /> : <Play size={28} />}
              </button>
            </div>

            <div className="prose prose-invert prose-lg max-w-none">
              <div 
                className="text-white/80 leading-relaxed space-y-6"
                style={{ whiteSpace: 'pre-wrap' }}
              >
                {lesson.content}
              </div>
            </div>
          </div>
        </Card>

        <Button 
          onClick={() => {
            if (!isCompleted) {
              toggleLesson(selectedCourse, selectedLesson);
            }
            setSelectedLesson(null);
          }}
          className="w-full py-4"
          icon={isCompleted ? Check : CheckCircle}
        >
          {isCompleted ? 'Continue' : 'Mark Complete & Continue'}
        </Button>
      </div>
    );
  }

  // Course Detail View
  if (selectedCourse) {
    const course = SUNDAY_SCHOOL_COURSES.find(c => c.id === selectedCourse);
    const progress = getCourseProgress(selectedCourse);

    return (
      <div className="space-y-6 animate-fade-in">
        <button
          onClick={() => setSelectedCourse(null)}
          className="flex items-center text-white/70 hover:text-white transition-colors"
        >
          <ChevronLeft size={20} className="mr-1" />
          Back to Courses
        </button>

        <div>
          <div className="text-6xl mb-4">{course.icon}</div>
          <h2 className="text-4xl font-bold text-white mb-2">{course.title}</h2>
          <p className="text-xl text-white/60 mb-4">{course.description}</p>
          
          <div className="flex items-center gap-4">
            <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#84CC16] to-[#65A30D] transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-2xl font-bold text-white">{progress}%</span>
          </div>
        </div>

        <div className="space-y-4">
          {course.lessons.map((lesson, idx) => {
            const isCompleted = completedLessons[`${course.id}-${lesson.id}`];
            return (
              <Card key={lesson.id} className={isCompleted ? 'opacity-60' : ''}>
                <div className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="text-3xl font-bold text-white/20">
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-white mb-1">{lesson.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-white/50">
                        <span className="flex items-center gap-1">
                          <Clock size={14} />
                          {lesson.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {isCompleted && (
                      <span className="px-3 py-1 bg-[#84CC16]/20 border border-[#84CC16]/30 rounded-full text-xs font-semibold text-[#84CC16]">
                        DONE
                      </span>
                    )}
                    <button
                      onClick={() => setSelectedLesson(lesson.id)}
                      className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors font-semibold text-sm text-white"
                    >
                      {isCompleted ? 'REVIEW' : 'START'}
                    </button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  // Course List View
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-4xl font-bold text-white mb-2">Sunday School</h2>
        <p className="text-xl text-white/60">Learn digital ministry at your own pace</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SUNDAY_SCHOOL_COURSES.map(course => {
          const progress = getCourseProgress(course.id);
          return (
            <Card 
              key={course.id}
              onClick={() => setSelectedCourse(course.id)}
            >
              <div className="p-6">
                <div className="text-5xl mb-4">{course.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-2">{course.title}</h3>
                <p className="text-sm text-white/60 mb-4">{course.description}</p>
                
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#84CC16] to-[#65A30D]"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="font-bold text-sm text-white">{progress}%</span>
                </div>
                
                <div className="text-sm text-white/50">
                  {course.lessons.length} lessons
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

/**
 * ENHANCED CONTENT STUDIO
 */
const ContentStudio = () => {
  const [prompt, setPrompt] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [contentType, setContentType] = useState('social');
  const [tone, setTone] = useState('friendly');
  const [length, setLength] = useState('medium');

  const tones = [
    { value: 'friendly', label: 'Friendly' },
    { value: 'professional', label: 'Professional' },
    { value: 'inspirational', label: 'Inspirational' },
    { value: 'casual', label: 'Casual' }
  ];

  const lengths = [
    { value: 'short', label: 'Short' },
    { value: 'medium', label: 'Medium' },
    { value: 'long', label: 'Long' }
  ];

  const generateContent = () => {
    if (!prompt.trim()) return;
    setLoading(true);

    setTimeout(() => {
      const tonePrefix = {
        friendly: "🌟",
        professional: "📋",
        inspirational: "✨",
        casual: "👋"
      }[tone];

      const lengthMultiplier = {
        short: 1,
        medium: 2,
        long: 3
      }[length];

      let content = `${tonePrefix} ${prompt}\n\n`;
      
      if (contentType === 'social') {
        content += `Join us this Sunday as we explore this important topic together.\n\n`;
        if (lengthMultiplier >= 2) {
          content += `We believe this message will encourage and inspire you. Bring a friend and be part of our community!\n\n`;
        }
        if (lengthMultiplier === 3) {
          content += `Service times: 9:00 AM and 11:00 AM\nKids ministry available for all ages.\n\n`;
        }
        content += `#Church #Faith #Community #SundayService`;
      } else if (contentType === 'email') {
        content += `Dear Church Family,\n\nWe're excited to share about ${prompt.toLowerCase()}.\n\n`;
        if (lengthMultiplier >= 2) {
          content += `This is an important opportunity for our community to come together and grow in faith.\n\n`;
        }
        if (lengthMultiplier === 3) {
          content += `We've prepared something special for this occasion and can't wait to share it with you. Mark your calendars and invite your friends and family.\n\n`;
        }
        content += `Blessings,\nYour Church Team`;
      }

      // Auto-correct common mistakes
      content = content.replace(/\bteh\b/gi, 'the');
      content = content.replace(/\brecieve\b/gi, 'receive');
      content = content.replace(/\boccured\b/gi, 'occurred');
      
      setOutput(content);
      setLoading(false);
    }, 1500);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-4xl font-bold text-white mb-2">Content Studio</h2>
        <p className="text-xl text-white/60">AI-powered content creation</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { id: 'social', label: 'Social Post' },
          { id: 'email', label: 'Email' },
          { id: 'announcement', label: 'Announcement' },
          { id: 'sermon', label: 'Sermon Promo' }
        ].map(type => (
          <button
            key={type.id}
            onClick={() => setContentType(type.id)}
            className={`p-4 rounded-xl border font-semibold transition-all ${
              contentType === type.id
                ? 'bg-[#84CC16]/20 border-[#84CC16]/50 text-[#84CC16]'
                : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'
            }`}
          >
            {type.label}
          </button>
        ))}
      </div>

      <Card>
        <div className="p-6 space-y-4">
          <TextArea
            label="What do you want to say?"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., 'Join us for our annual fall festival'"
            rows={3}
          />

          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Tone"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              options={tones}
            />
            <Select
              label="Length"
              value={length}
              onChange={(e) => setLength(e.target.value)}
              options={lengths}
            />
          </div>

          <Button 
            onClick={generateContent} 
            disabled={loading || !prompt.trim()}
            className="w-full"
            icon={Sparkles}
          >
            {loading ? 'GENERATING...' : 'GENERATE CONTENT'}
          </Button>

          {output && (
            <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded-xl">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-semibold text-white/50 uppercase tracking-wider">Generated Content</span>
                <button 
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 text-xs font-semibold text-[#84CC16] hover:text-[#65A30D] transition-colors"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'COPIED!' : 'COPY'}
                </button>
              </div>
              <p className="text-white/80 leading-relaxed whitespace-pre-wrap">{output}</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

/**
 * SERMON CLIP EDITOR
 */
const SermonClipEditor = () => {
  const [videoFile, setVideoFile] = useState(null);
  const [startTime, setStartTime] = useState('00:00');
  const [endTime, setEndTime] = useState('00:30');
  const [clipTitle, setClipTitle] = useState('');

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-4xl font-bold text-white mb-2">Sermon Clip Editor</h2>
        <p className="text-xl text-white/60">Turn sermons into shareable clips</p>
      </div>

      <Card>
        <div className="p-6 space-y-6">
          <div className="border-2 border-dashed border-white/20 rounded-xl p-12 text-center hover:border-[#84CC16]/50 transition-colors cursor-pointer">
            <Scissors size={48} className="mx-auto mb-4 text-white/30" />
            <p className="text-white/70 mb-2">Drop your sermon video here</p>
            <p className="text-sm text-white/40">or click to browse</p>
            <input 
              type="file" 
              accept="video/*"
              className="hidden"
              onChange={(e) => setVideoFile(e.target.files[0])}
            />
          </div>

          {videoFile && (
            <>
              <Input
                label="Clip Title"
                value={clipTitle}
                onChange={(e) => setClipTitle(e.target.value)}
                placeholder="e.g., Finding Hope in Hard Times"
              />

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Start Time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  placeholder="00:00"
                />
                <Input
                  label="End Time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  placeholder="00:30"
                />
              </div>

              <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                <p className="text-sm text-white/60 mb-2">Clip Duration</p>
                <p className="text-2xl font-bold text-white">30 seconds</p>
              </div>

              <Button className="w-full" icon={Scissors}>
                CREATE CLIP
              </Button>
            </>
          )}
        </div>
      </Card>

      <Card>
        <div className="p-6">
          <h3 className="text-xl font-bold text-white mb-4">Pro Tips</h3>
          <ul className="space-y-3 text-white/70">
            <li className="flex items-start gap-3">
              <Zap size={20} className="text-[#84CC16] flex-shrink-0 mt-0.5" />
              <span>Keep clips under 60 seconds for social media</span>
            </li>
            <li className="flex items-start gap-3">
              <Zap size={20} className="text-[#84CC16] flex-shrink-0 mt-0.5" />
              <span>Choose powerful quotes or key moments</span>
            </li>
            <li className="flex items-start gap-3">
              <Zap size={20} className="text-[#84CC16] flex-shrink-0 mt-0.5" />
              <span>Add captions for viewers who watch without sound</span>
            </li>
          </ul>
        </div>
      </Card>
    </div>
  );
};

/**
 * DASHBOARD
 */
const Dashboard = () => {
  const user = getFromStorage(STORAGE_KEYS.USER);
  const completedLessons = getFromStorage(STORAGE_KEYS.PROGRESS, {});
  const newsletter = getWeeklyNewsletter();
  const totalLessons = SUNDAY_SCHOOL_COURSES.reduce((sum, c) => sum + c.lessons.length, 0);
  const completed = Object.keys(completedLessons).filter(k => completedLessons[k]).length;
  const progress = Math.round((completed / totalLessons) * 100);

  return (
    <div className="space-y-6 animate-fade-in">
      <Card glow>
        <div className="p-8">
          <h1 className="text-5xl font-bold text-white mb-2">
            Welcome back, {user.firstName}!
          </h1>
          <p className="text-xl text-white/60">{user.church}</p>
        </div>
      </Card>

      <Card>
        <div className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[#84CC16]/20 border border-[#84CC16]/30 rounded-xl flex items-center justify-center flex-shrink-0">
              <Heart size={24} className="text-[#84CC16]" />
            </div>
            <div className="flex-1">
              <div className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-1">
                From Zayn, Founder
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{newsletter.title}</h3>
              <p className="text-white/70 leading-relaxed mb-4">
                {newsletter.message}
              </p>
              <div className="p-4 bg-[#84CC16]/10 border border-[#84CC16]/20 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb size={18} className="text-[#84CC16]" />
                  <span className="font-semibold text-sm text-white">This Week's Tech Tip</span>
                </div>
                <p className="text-sm text-white/70 leading-relaxed">
                  {newsletter.techTip}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="p-6">
            <Award size={32} className="text-[#84CC16] mb-3" />
            <div className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-1">
              Lessons Completed
            </div>
            <div className="text-4xl font-bold text-white">{completed}/{totalLessons}</div>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <div className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-3">
              Progress
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-[#84CC16] to-[#65A30D]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-3xl font-bold text-white">{progress}%</span>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <Sparkles size={32} className="text-[#84CC16] mb-3" />
            <div className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-1">
              Content Created
            </div>
            <div className="text-4xl font-bold text-white">0</div>
          </div>
        </Card>
      </div>
    </div>
  );
};

/**
 * SETTINGS
 */
const SettingsView = ({ user, onUpdateUser }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    church: user.church,
    role: user.role || '',
    pronouns: user.pronouns || ''
  });

  const handleSave = () => {
    const updatedUser = { ...user, ...formData };
    const allUsers = getFromStorage(STORAGE_KEYS.USERS, []);
    const updatedUsers = allUsers.map(u => u.id === user.id ? updatedUser : u);
    saveToStorage(STORAGE_KEYS.USERS, updatedUsers);
    saveToStorage(STORAGE_KEYS.USER, updatedUser);
    onUpdateUser(updatedUser);
    setIsEditing(false);
  };

  return (
    <div className="max-w-2xl space-y-6 animate-fade-in">
      <div>
        <h2 className="text-4xl font-bold text-white mb-2">Settings</h2>
        <p className="text-xl text-white/60">Manage your account</p>
      </div>

      <Card>
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-white">Profile</h3>
            {!isEditing ? (
              <Button variant="secondary" icon={Edit2} onClick={() => setIsEditing(true)}>
                EDIT
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button variant="secondary" onClick={() => setIsEditing(false)}>
                  CANCEL
                </Button>
                <Button icon={Save} onClick={handleSave}>
                  SAVE
                </Button>
              </div>
            )}
          </div>

          {isEditing ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="First Name"
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                />
                <Input
                  label="Last Name"
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                />
              </div>
              <Input
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
              <Input
                label="Church Name"
                value={formData.church}
                onChange={(e) => setFormData({...formData, church: e.target.value})}
              />
              <Input
                label="Pronouns (Optional)"
                value={formData.pronouns}
                onChange={(e) => setFormData({...formData, pronouns: e.target.value})}
                placeholder="e.g., she/her, he/him, they/them"
              />
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white/50 mb-1">Name</label>
                <p className="text-white font-medium">{user.firstName} {user.lastName}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-white/50 mb-1">Email</label>
                <p className="text-white font-medium">{user.email}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-white/50 mb-1">Church</label>
                <p className="text-white font-medium">{user.church}</p>
              </div>
              {user.pronouns && (
                <div>
                  <label className="block text-sm font-medium text-white/50 mb-1">Pronouns</label>
                  <p className="text-white font-medium">{user.pronouns}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </Card>

      <Card glow>
        <div className="p-6">
          <h3 className="text-xl font-bold text-white mb-2">About Vocation</h3>
          <p className="text-white/70 leading-relaxed">
            Built with ❤️ by Zayn. Vocation exists to empower church communicators with the skills and tools to share their message authentically online.
          </p>
        </div>
      </Card>
    </div>
  );
};

/**
 * MAIN APP
 */
export default function App() {
  const [user, setUser] = useState(null);
  const [activeView, setActiveView] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const storedUser = getFromStorage(STORAGE_KEYS.USER);
    if (storedUser) setUser(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEYS.USER);
    setUser(null);
  };

  const NavItem = ({ id, label, icon: Icon }) => (
    <button
      onClick={() => { 
        setActiveView(id); 
        setIsMobileMenuOpen(false); 
      }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
        activeView === id 
        ? 'bg-[#84CC16]/20 text-[#84CC16]' 
        : 'text-white/70 hover:text-white hover:bg-white/5'
      }`}
    >
      <Icon size={20} />
      {label}
    </button>
  );

  if (!user) {
    return <AuthScreen onLogin={setUser} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#0A0A0A] to-black flex">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#84CC16]/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#84CC16]/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-72 border-r border-white/10 backdrop-blur-xl relative z-10 sticky top-0 h-screen">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <VLogo size={40} />
            <div>
              <h1 className="text-2xl font-bold text-white">VOCATION</h1>
              <p className="text-xs text-white/50">Amplify Your Calling</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <NavItem id="dashboard" label="Dashboard" icon={LayoutDashboard} />
          <NavItem id="content" label="Content Studio" icon={Sparkles} />
          <NavItem id="clips" label="Sermon Clips" icon={Scissors} />
          <NavItem id="school" label="Sunday School" icon={BookOpen} />
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <NavItem id="settings" label="Settings" icon={Settings} />
          <button 
            onClick={handleLogout} 
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all"
          >
            <LogOut size={20} />
            Log Out
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full bg-black/80 backdrop-blur-xl border-b border-white/10 z-50 px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <VLogo size={32} />
          <span className="text-xl font-bold text-white">VOCATION</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-white">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-xl z-40 pt-20 md:hidden">
          <nav className="p-4 space-y-2">
            <NavItem id="dashboard" label="Dashboard" icon={LayoutDashboard} />
            <NavItem id="content" label="Content Studio" icon={Sparkles} />
            <NavItem id="clips" label="Sermon Clips" icon={Scissors} />
            <NavItem id="school" label="Sunday School" icon={BookOpen} />
            <div className="h-px bg-white/10 my-4" />
            <NavItem id="settings" label="Settings" icon={Settings} />
            <button 
              onClick={handleLogout} 
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-red-400 hover:bg-red-500/10"
            >
              <LogOut size={20} />
              Log Out
            </button>
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 mt-20 md:mt-0 overflow-y-auto relative z-10">
        {activeView === 'dashboard' && <Dashboard />}
        {activeView === 'content' && <ContentStudio />}
        {activeView === 'clips' && <SermonClipEditor />}
        {activeView === 'school' && <SundaySchool />}
        {activeView === 'settings' && <SettingsView user={user} onUpdateUser={setUser} />}
      </main>

      <style jsx global>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(132, 204, 22, 0.3);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(132, 204, 22, 0.5);
        }
      `}</style>
    </div>
  );
}
