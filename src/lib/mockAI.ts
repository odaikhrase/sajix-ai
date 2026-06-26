import { randomInRange, randomChoice, randomChoices, generateId, getDayOfWeek } from './utils';
import type {
  BusinessProfile,
  AnalysisReport,
  ContentIdea,
  ViralHook,
  Caption,
  Trend,
  Competitor,
  CalendarEntry,
  AnalyticsData,
  ContentPillar,
} from '@/types';

// ─── Industry-specific data maps ────────────────────────────────────────────

const industryPillars: Record<string, ContentPillar[]> = {
  restaurant: [
    { title: 'Behind-the-Scenes Kitchen', description: 'Show the magic of food preparation, chef techniques, and daily kitchen life.', icon: '🍳', examples: ['Dough-making time-lapse', 'Chef plating a signature dish', 'Morning prep routine'] },
    { title: 'Customer Reactions', description: 'Capture authentic moments of customers enjoying your food for social proof.', icon: '😍', examples: ['First-bite reactions', 'Family dinner moments', 'Regulars sharing favorites'] },
    { title: 'Limited-Time Offers', description: 'Create urgency with seasonal items, specials, and flash deals.', icon: '⏰', examples: ['Weekend special reveal', 'Seasonal menu drop', 'Happy hour highlight'] },
    { title: 'Local Community', description: 'Embed your brand in the local culture and build neighborhood loyalty.', icon: '🏘️', examples: ['Local event sponsorship', 'Neighborhood spotlight', 'Community charity post'] },
    { title: 'Staff Personality', description: 'Humanize your brand by showcasing the people who make it special.', icon: '👨‍🍳', examples: ['Meet the team', 'Staff picks of the week', 'Day in the life of a chef'] },
  ],
  gym: [
    { title: 'Member Transformations', description: 'Showcase real member results to inspire and attract new clients.', icon: '💪', examples: ['Before & after stories', '90-day challenge results', 'Member spotlight interviews'] },
    { title: 'Training Tips', description: 'Position your gym as an authority with expert fitness education.', icon: '🏋️', examples: ['Form check Reels', 'Common mistake fixes', 'Weekly workout challenge'] },
    { title: 'Coach Highlights', description: 'Feature trainers to build trust and show expertise.', icon: '🎯', examples: ['Coach Q&A sessions', 'Trainer certification milestones', 'Personal trainer spotlights'] },
    { title: 'Motivational Content', description: 'Inspire your community with energy-boosting content.', icon: '🔥', examples: ['Monday motivation quotes', 'Transformation Tuesday', 'Hustle mindset Reels'] },
    { title: 'Class & Event Promos', description: 'Drive attendance and signups with event content.', icon: '📅', examples: ['New class announcement', 'Free trial weekend', 'Holiday fitness challenge'] },
  ],
  barber: [
    { title: 'Fresh Cut Reveals', description: 'The satisfying before/after transformation is highly shareable content.', icon: '✂️', examples: ['Fade transformation', 'Beard sculpt time-lapse', 'First haircut stories'] },
    { title: 'Technique Showcases', description: 'Demonstrate skill and artistry to attract premium clients.', icon: '🪒', examples: ['Razor line art', 'Clipper work close-up', 'Straight razor shave ASMR'] },
    { title: 'Client Stories', description: 'Feature loyal clients and celebrate their looks.', icon: '🙌', examples: ["Regulars in the chair", "Wedding day prep", "Kid's first haircut"] },
    { title: 'Shop Culture', description: 'Showcase the vibe, music, and community of your barbershop.', icon: '💈', examples: ['Shop playlist drops', 'Barbershop banter clips', 'Shop tour walkthrough'] },
    { title: 'Style Trends', description: "Stay relevant by reacting to trending men's grooming looks.", icon: '💫', examples: ['Trend review Reels', 'Celebrity look recreations', 'Style guide for face shapes'] },
  ],
  'auto repair': [
    { title: 'Before & After Repairs', description: 'Visual proof of your skill builds trust and credibility.', icon: '🔧', examples: ['Dent removal transformation', 'Engine before/after', 'Paint job reveal'] },
    { title: 'Educational Maintenance Tips', description: 'Position as a trusted expert with helpful car care content.', icon: '📚', examples: ['When to change your oil', 'Tire pressure tips', 'Common warning light explanations'] },
    { title: 'Customer Testimonials', description: 'Real reviews from satisfied customers are your best marketing.', icon: '⭐', examples: ['Video testimonial drops', 'Google review highlights', 'Return customer stories'] },
    { title: 'Behind-the-Shop', description: 'Show the expertise and equipment behind your service.', icon: '🏭', examples: ['Shop tour', 'New equipment reveal', 'Technician at work'] },
    { title: 'Local Trust Building', description: 'Reinforce your local roots and community involvement.', icon: '🤝', examples: ['Community event sponsorship', 'Local business collaborations', 'Years in business milestone'] },
  ],
  cleaning: [
    { title: 'Transformation Reveals', description: 'Before/after cleaning videos are among the most satisfying on social media.', icon: '✨', examples: ['Deep clean kitchen reveal', 'Carpet restoration', 'Bathroom before/after'] },
    { title: 'Cleaning Hacks', description: 'Educational tips establish you as the go-to cleaning authority.', icon: '💡', examples: ['Remove tough stains fast', '5-minute daily clean routine', 'Green cleaning tips'] },
    { title: 'Team Showcases', description: 'Professional, uniformed team members build trust.', icon: '👥', examples: ['Meet the team', 'Day-in-the-life of a cleaner', 'Team appreciation posts'] },
    { title: 'Client Results', description: 'Real homes and offices after your service speak louder than ads.', icon: '🏠', examples: ['Office deep clean', 'Move-out clean results', 'Post-party cleanup'] },
    { title: 'Trust & Safety', description: 'Highlight certifications, insurance, and processes to ease hesitation.', icon: '🛡️', examples: ['Eco-friendly products used', 'Background check process', 'Satisfaction guarantee posts'] },
  ],
  'real estate': [
    { title: 'Property Tours', description: 'Cinematic home tours showcase your listings and your taste.', icon: '🏡', examples: ['Luxury listing walkthrough', 'Hidden gem neighborhoods', 'Fixer-upper potential reveals'] },
    { title: 'Market Insights', description: 'Position as the local expert with data-driven content.', icon: '📊', examples: ['Monthly market update', 'Is now the time to buy?', 'Neighborhood price trends'] },
    { title: 'Client Success Stories', description: 'Close deals and testimonials humanize your brand.', icon: '🎉', examples: ['Keys handed over moment', 'First home buyer stories', 'Sold in 48 hours case studies'] },
    { title: 'Agent Lifestyle', description: 'Show the real work behind real estate to build authentic trust.', icon: '💼', examples: ['Day in the life of an agent', 'Open house prep', 'Negotiation wins'] },
    { title: 'Local Area Content', description: 'Be the guide to your community beyond just homes.', icon: '🗺️', examples: ['Best restaurants in [area]', 'School district highlights', 'Neighborhood hidden gems'] },
  ],
  dentist: [
    { title: 'Smile Transformations', description: 'Before/after smiles are powerful visual proof of your work.', icon: '😁', examples: ['Invisalign results', 'Veneers reveal', 'Whitening treatment showcase'] },
    { title: 'Patient Education', description: 'Teach dental hygiene tips to build trust and reduce anxiety.', icon: '🦷', examples: ['How to brush correctly', 'Foods that damage teeth', 'Flossing mistakes'] },
    { title: 'Office Culture', description: 'Friendly, welcoming content reduces patient anxiety.', icon: '🏥', examples: ['Office tour', 'Meet the team', 'New technology showcase'] },
    { title: 'Patient Stories', description: 'Real testimonials overcome objections and build credibility.', icon: '💬', examples: ['Fear of dentist conquered', 'Life-changing smile story', 'Family practice testimonials'] },
    { title: 'Promotions & Specials', description: 'Drive appointments with time-sensitive offers.', icon: '🎁', examples: ['New patient special', 'Back to school checkup deal', 'Holiday whitening offer'] },
  ],
  clothing: [
    { title: 'Outfit Inspiration', description: 'Style guides and outfit ideas drive discovery and purchase intent.', icon: '👗', examples: ['Outfit of the week', 'Style for your body type', '5 ways to wear one piece'] },
    { title: 'Behind-the-Brand', description: 'Show design process, fabric selection, and brand story.', icon: '🎨', examples: ['New collection design process', 'Fabric sourcing story', 'Designer inspiration board'] },
    { title: 'Customer Showcases', description: 'Feature real customers wearing your pieces for authentic social proof.', icon: '🤳', examples: ['Customer photo reposts', 'UGC collection highlights', 'Customer style challenges'] },
    { title: 'New Arrivals & Drops', description: 'Build hype for new collections and limited releases.', icon: '📦', examples: ['Unboxing new collection', 'Drop countdown content', 'Sold out alert stories'] },
    { title: 'Lifestyle Integration', description: 'Show your clothes in real lifestyle contexts beyond just fashion.', icon: '🌅', examples: ['Travel with our pieces', 'Work from home style', 'Date night looks'] },
  ],
  nonprofit: [
    { title: 'Impact Stories', description: 'Real stories of change are the most powerful nonprofit content.', icon: '❤️', examples: ['Beneficiary transformation', 'Community project result', 'Donor impact highlight'] },
    { title: 'Mission Content', description: 'Educate your audience about the cause you serve.', icon: '🌍', examples: ['Why we exist', 'Problem awareness posts', 'Statistics that matter'] },
    { title: 'Behind-the-Mission', description: 'Show the hard work and dedication of your team and volunteers.', icon: '🤲', examples: ['Volunteer day footage', 'Staff passion stories', 'Field work documentation'] },
    { title: 'Fundraising & Events', description: 'Drive donations and participation with compelling event content.', icon: '🎪', examples: ['Fundraiser countdown', 'Event recap highlights', 'Donation milestone celebrations'] },
    { title: 'Community Building', description: 'Create a movement around your cause with community content.', icon: '🌱', examples: ['Supporter spotlights', 'Partner organization features', 'Advocate challenges'] },
  ],
  influencer: [
    { title: 'Personal Story', description: 'Authentic personal narrative builds the deepest audience connections.', icon: '📖', examples: ['My journey story', 'Behind the scenes of content creation', 'Real talk moments'] },
    { title: 'Expertise & Value', description: 'Establish authority in your niche with high-value educational content.', icon: '🎓', examples: ['Tutorial content', 'Expert opinion takes', 'Industry myth-busting'] },
    { title: 'Day in the Life', description: 'Lifestyle content satisfies audience curiosity and builds parasocial connection.', icon: '☀️', examples: ['Morning routine Reels', 'What I eat in a day', 'Work day breakdown'] },
    { title: 'Collaboration Content', description: 'Strategic collaborations expand reach and add credibility.', icon: '🤝', examples: ['Brand partnership content', 'Creator collab series', 'Expert guest interviews'] },
    { title: 'Engagement-Driven Posts', description: 'Content designed to spark conversation and community.', icon: '💬', examples: ['Hot takes and polls', 'This or That challenges', 'AMA sessions'] },
  ],
};

function getPillars(industry: string): ContentPillar[] {
  const key = Object.keys(industryPillars).find(k => industry.toLowerCase().includes(k)) || 'restaurant';
  return industryPillars[key] || industryPillars['restaurant'];
}

const industryAudiences: Record<string, string> = {
  restaurant: 'local food lovers, families, young professionals, date-night seekers, and foodies aged 22–45',
  gym: 'fitness enthusiasts, beginners starting their health journey, athletes, and wellness-focused individuals aged 18–40',
  barber: 'men aged 16–45 who care about their appearance, style, and self-care routines',
  'auto repair': 'car owners aged 25–55 who value reliability, fair pricing, and local expertise',
  cleaning: 'homeowners, busy professionals, property managers, and families aged 28–55',
  'real estate': 'first-time homebuyers, move-up buyers, investors, and renters looking to own aged 25–55',
  dentist: 'families, adults seeking cosmetic improvements, and patients with dental anxiety aged 20–60',
  clothing: 'style-conscious individuals aged 18–35 who follow fashion trends and value quality',
  nonprofit: 'mission-aligned donors, volunteers, advocates, and community members of all ages',
  influencer: 'niche-specific followers who relate to your lifestyle and seek your expertise or entertainment',
};

function getAudience(industry: string, targetAudience: string): string {
  if (targetAudience && targetAudience.length > 5) return targetAudience;
  const key = Object.keys(industryAudiences).find(k => industry.toLowerCase().includes(k)) || 'restaurant';
  return industryAudiences[key] || 'local community members and engaged social media users';
}

// ─── analyzeProfile ──────────────────────────────────────────────────────────

export function analyzeProfile(profile: BusinessProfile): AnalysisReport {
  const { businessName, industry, location, products, contentGoal } = profile;
  const pillars = getPillars(industry);
  const audience = getAudience(industry, profile.targetAudience);

  const goalMap: Record<string, string> = {
    'More followers': 'growing a loyal community',
    'More engagement': 'sparking genuine conversations',
    'More leads': 'generating qualified leads',
    'More sales': 'driving direct revenue',
    'Brand awareness': 'maximizing brand visibility',
    'Local visibility': 'dominating local search and awareness',
  };
  const goalText = goalMap[contentGoal] || 'building a strong social presence';

  const overview = `${businessName} is a ${industry.toLowerCase()} business based in ${location}. Based on the profile analysis, this brand has strong potential in the local market with a clear opportunity to dominate Instagram within the ${industry.toLowerCase()} niche. The primary focus should be on ${goalText} by leveraging authentic, platform-native content that resonates with ${audience}. The most effective approach will combine educational value with personality-driven storytelling.`;

  const targetAudienceInsight = `Your ideal audience consists of ${audience}. They are most active on Instagram between 6–9 AM and 7–10 PM on weekdays, with peak engagement on Tuesday, Wednesday, and Friday. They respond strongly to authentic, relatable content over polished advertising. Key pain points include [trust in new businesses, finding quality ${products || industry} locally, and getting value for money]. Your content should speak directly to these motivations.`;

  const strengths = [
    `Strong local presence in ${location} with built-in community trust potential`,
    `${industry} is a high-demand niche with active Instagram communities`,
    `Clear value proposition: ${products || `quality ${industry} services`}`,
    `Authentic brand story that can be leveraged for emotional connection`,
    `Local SEO and geo-tagging opportunities for organic discovery`,
  ];

  const weaknesses = [
    'Instagram profile optimization needs work (bio, highlights, link)',
    'Inconsistent posting frequency reduces algorithmic reach',
    'Limited content variety – need to diversify beyond static posts',
    'Low use of trending audio and Reel formats hurting discovery',
    'Hashtag strategy needs refinement for local and niche targeting',
  ];

  const opportunities = [
    `Partner with local ${location} micro-influencers for authentic reach`,
    `Trending Reels format is underutilized in the ${industry} space locally`,
    `User-generated content program can turn customers into brand advocates`,
    `Instagram Collab posts with complementary local businesses`,
    `Holiday and seasonal content calendar to stay consistently relevant`,
    `Behind-the-scenes content creates differentiation in a crowded market`,
  ];

  const postingStrategy = {
    frequency: '5–7 posts per week (3 Reels, 2 Carousels, 2 Stories daily)',
    bestTimes: ['6:30 AM – 8:00 AM', '12:00 PM – 1:30 PM', '7:00 PM – 9:00 PM'],
    formats: ['Reels (primary growth driver)', 'Carousels (saves & shares)', 'Stories (daily engagement)', 'Lives (monthly Q&A)'],
    description: `To maximize algorithmic reach for ${businessName}, prioritize Reels 3x per week as the primary growth engine. Supplement with carousel posts for educational content (these get saved and re-engaged). Use Stories daily to maintain visibility with current followers. Go Live once per month for direct community interaction.`,
  };

  const scores = {
    engagement: randomInRange(62, 91),
    consistency: randomInRange(54, 88),
    growthPotential: randomInRange(71, 97),
    contentQuality: randomInRange(58, 85),
    audienceAlignment: randomInRange(65, 92),
  };

  const nextSteps = [
    `Optimize your Instagram bio to include "${location}" and a clear CTA with link`,
    'Set up Instagram Shopping or Link in Bio tool (Linktree/Stan Store)',
    `Create your first behind-the-scenes Reel showcasing ${products || 'your service process'}`,
    'Build a Highlights library: Services, Reviews, Behind-the-Scenes, FAQs',
    `Launch a local hashtag strategy: #${location.replace(/\s+/g, '')} #${industry.replace(/\s+/g, '')}`,
    'Engage with 20 local accounts per day (like, comment, follow) for 30 days',
    'Post your first Story poll to gather audience preferences',
    'Set up Instagram Insights to track weekly performance metrics',
  ];

  return {
    id: generateId(),
    createdAt: new Date().toISOString(),
    profile,
    overview,
    targetAudienceInsight,
    contentPillars: pillars,
    strengths,
    weaknesses,
    opportunities,
    postingStrategy,
    scores,
    nextSteps,
  };
}

// ─── generateContentIdeas ────────────────────────────────────────────────────

export function generateContentIdeas(profile: BusinessProfile): ContentIdea[] {
  const { businessName, industry, location, products } = profile;
  const pillars = getPillars(industry);

  const hashtagBase = [
    `#${industry.replace(/\s+/g, '')}`,
    `#${location.replace(/\s+/g, '')}`,
    `#${businessName.replace(/\s+/g, '')}`,
    '#smallbusiness',
    '#local',
    '#instagram',
    '#contentstrategy',
    '#reels',
  ];

  const ideas: Omit<ContentIdea, 'id' | 'saved'>[] = [
    // Reels
    { title: `Behind the Scenes at ${businessName}`, description: `A day-in-the-life Reel showing how ${businessName} operates from morning prep to close. Raw, authentic, and highly engaging.`, format: 'Reel', difficulty: 'Easy', estimatedEngagement: '3.2K–8.5K views', hook: `You've never seen what goes on behind the scenes at ${businessName}...`, hashtags: [...randomChoices(hashtagBase, 5), '#behindthescenes', '#dayinmylife'] },
    { title: 'Before & After Transformation', description: `Show a dramatic before and after of your ${products || 'service'}. Satisfying reveals generate massive saves and shares.`, format: 'Reel', difficulty: 'Easy', estimatedEngagement: '5.1K–15K views', hook: `The transformation you didn't see coming... 👀`, hashtags: [...randomChoices(hashtagBase, 4), '#beforeandafter', '#transformation', '#satisfying'] },
    { title: `Top 3 Things About ${businessName}`, description: 'A quick, punchy Reel listing your top differentiators. Great for new follower conversion.', format: 'Reel', difficulty: 'Easy', estimatedEngagement: '2.8K–6K views', hook: `3 reasons why ${location} locals choose ${businessName} every time...`, hashtags: [...randomChoices(hashtagBase, 4), '#top3', '#whyus', '#localfavorite'] },
    { title: `Meet the Team at ${businessName}`, description: 'Introduce your staff with fun facts and personality. Humanizes the brand and builds community.', format: 'Reel', difficulty: 'Medium', estimatedEngagement: '1.5K–4K views', hook: `The people behind ${businessName} are NOT what you expected...`, hashtags: [...randomChoices(hashtagBase, 4), '#meettheteam', '#teamwork', '#smallbiz'] },
    { title: `${industry} Myth Busted 🚫`, description: `Debunk a common misconception about your industry. Controversial and educational = high engagement.`, format: 'Reel', difficulty: 'Medium', estimatedEngagement: '4.2K–12K views', hook: `Stop believing this ${industry.toLowerCase()} myth immediately...`, hashtags: [...randomChoices(hashtagBase, 4), '#mythbusted', '#didyouknow', '#facts'] },
    { title: 'Trending Audio Challenge', description: `Use the current #1 trending audio and adapt it to your ${industry} context. Trend-jacking boosts discovery.`, format: 'Reel', difficulty: 'Easy', estimatedEngagement: '8K–25K views', hook: 'This trend was made for us... 😂', hashtags: [...randomChoices(hashtagBase, 3), '#trending', '#viral', '#fyp', '#trendingreels'] },
    { title: `How We Make Our ${products || 'Product/Service'}`, description: `A process Reel showing the craftsmanship behind your offering. Highly shareable for proud locals.`, format: 'Reel', difficulty: 'Medium', estimatedEngagement: '3.5K–9K views', hook: `Ever wonder how ${businessName} creates the perfect ${products || 'result'}? Watch this.`, hashtags: [...randomChoices(hashtagBase, 5), '#howwedoit', '#process', '#craftsmanship'] },
    { title: `Customer Reaction to ${businessName}`, description: 'Film an authentic customer reaction or testimonial. Nothing beats social proof in video form.', format: 'Reel', difficulty: 'Easy', estimatedEngagement: '2.2K–7K views', hook: `We asked a first-time customer what they thought of ${businessName}...`, hashtags: [...randomChoices(hashtagBase, 4), '#customerreview', '#testimonial', '#reaction'] },
    // Static Posts
    { title: `5 Reasons to Choose ${businessName}`, description: 'A clean, designed post listing your top 5 value propositions. Great for profile aesthetics and saves.', format: 'Static Post', difficulty: 'Easy', estimatedEngagement: '150–400 likes', hook: `Why ${location} trusts ${businessName} ❤️`, hashtags: [...randomChoices(hashtagBase, 5), '#whyus', '#quality', '#trusted'] },
    { title: 'Customer Quote Card', description: 'Design a beautiful quote card from a real customer review. Simple, credible, and shareable.', format: 'Static Post', difficulty: 'Easy', estimatedEngagement: '120–350 likes', hook: `"${businessName} completely changed the way I..."`, hashtags: [...randomChoices(hashtagBase, 4), '#customerlove', '#review', '#testimonial'] },
    { title: `${businessName} Milestone Post`, description: 'Celebrate a business anniversary, follower count, or achievement. Community celebrates with you.', format: 'Static Post', difficulty: 'Easy', estimatedEngagement: '200–600 likes', hook: `We couldn't have done it without ${location}. Thank you. 🙏`, hashtags: [...randomChoices(hashtagBase, 4), '#milestone', '#grateful', '#thankyou'] },
    { title: 'Product/Service Spotlight', description: `Beautifully designed feature post highlighting your best-selling ${products || 'offer'}.`, format: 'Static Post', difficulty: 'Easy', estimatedEngagement: '100–300 likes', hook: `The one that started it all. Our most-loved ${products || 'offering'} is back.`, hashtags: [...randomChoices(hashtagBase, 5), '#spotlight', '#featured', '#bestseller'] },
    { title: 'Local Love Collaboration Post', description: `Partner with another ${location} business for a collab post. Both audiences cross-pollinate.`, format: 'Static Post', difficulty: 'Medium', estimatedEngagement: '250–700 likes', hook: `${location}'s best just got better. We partnered with...`, hashtags: [...randomChoices(hashtagBase, 4), '#localcollab', '#supportlocal', `#${location.toLowerCase().replace(/\s+/g, '')}business`] },
    // Carousel
    { title: `${pillars[0].title} – Step by Step`, description: `An educational carousel breaking down ${pillars[0].title.toLowerCase()} in 8–10 swipeable slides. Carousels get saved and re-read.`, format: 'Carousel', difficulty: 'Medium', estimatedEngagement: '180–550 likes + 45–120 saves', hook: `Swipe to see how ${businessName} does it differently → →`, hashtags: [...randomChoices(hashtagBase, 5), '#tips', '#howto', '#educational'] },
    { title: 'Common Mistakes in Our Industry', description: `A carousel revealing 7 mistakes people make when choosing a ${industry.toLowerCase()} provider. Positioned as expert advice.`, format: 'Carousel', difficulty: 'Medium', estimatedEngagement: '220–650 likes + 80–200 saves', hook: `7 mistakes people make when choosing a ${industry.toLowerCase()} (and how to avoid them)`, hashtags: [...randomChoices(hashtagBase, 4), '#mistakes', '#tipsandtricks', '#dontmakethismistake'] },
    { title: `The ${businessName} Story`, description: 'Share your founding story, mission, and values in a compelling carousel format.', format: 'Carousel', difficulty: 'Medium', estimatedEngagement: '200–500 likes + 60–150 saves', hook: `It started with a simple idea. Here's the story of ${businessName}.`, hashtags: [...randomChoices(hashtagBase, 4), '#ourstory', '#founders', '#mission'] },
    { title: 'FAQ Carousel – Your Top Questions Answered', description: `Answer the top 8 questions your ${industry} customers ask. Reduces friction and builds trust.`, format: 'Carousel', difficulty: 'Easy', estimatedEngagement: '150–400 likes + 50–130 saves', hook: `You asked. We answered. Everything you wanted to know about ${businessName}.`, hashtags: [...randomChoices(hashtagBase, 5), '#faq', '#questions', '#needtoknow'] },
    // Stories
    { title: 'Daily Poll – This or That', description: `A simple story poll engaging your audience: e.g., "${pillars[0].examples[0]}" vs "${pillars[1].examples[0]}". Quick engagement booster.`, format: 'Story', difficulty: 'Easy', estimatedEngagement: '80–250 responses', hook: 'Quick question for you... 👇', hashtags: [] },
    { title: 'Behind-the-Scenes Story Series', description: 'A 5-part Story sequence showing a process from start to finish in real time. Increases story completion rate.', format: 'Story', difficulty: 'Easy', estimatedEngagement: '60–80% story retention', hook: 'Watch us go from start to finish 👀', hashtags: [] },
    { title: 'Limited Offer Story with Countdown Timer', description: `A Story with an Instagram countdown sticker for a limited ${products || 'service'} offer. Creates urgency and repeat views.`, format: 'Story', difficulty: 'Easy', estimatedEngagement: '120–300 tap-throughs', hook: '⏳ This offer ends in...', hashtags: [] },
    { title: 'Customer DM Feature Story', description: 'Share a positive customer message (with permission) on your Story. Raw social proof that feels authentic.', format: 'Story', difficulty: 'Easy', estimatedEngagement: '90–200 reactions', hook: 'We woke up to this message this morning 🥹', hashtags: [] },
    { title: 'Q&A Session Story', description: 'Use the Questions sticker to collect audience questions for a live Q&A Story series.', format: 'Story', difficulty: 'Easy', estimatedEngagement: '50–150 question submissions', hook: `Ask ${businessName} anything 👇`, hashtags: [] },
  ];

  return ideas.map(idea => ({ ...idea, id: generateId(), saved: false }));
}

// ─── generateHooks ───────────────────────────────────────────────────────────

export function generateHooks(profile: BusinessProfile): ViralHook[] {
  const { businessName, industry, location, products } = profile;

  const hooks: Omit<ViralHook, 'id' | 'saved'>[] = [
    // Funny
    { text: `You won't believe what happened at ${businessName} today... 😂`, category: 'Funny', effectiveness: randomInRange(75, 92) },
    { text: `The one thing we tell customers NOT to do (but they always do it anyway)`, category: 'Funny', effectiveness: randomInRange(70, 88) },
    { text: `POV: You just discovered the best ${industry.toLowerCase()} in ${location} 😭`, category: 'Funny', effectiveness: randomInRange(72, 90) },
    { text: `When the customer says "I could do this myself at home"... 💀`, category: 'Funny', effectiveness: randomInRange(68, 85) },
    // Educational
    { text: `Most people don't know this about ${industry.toLowerCase()}...`, category: 'Educational', effectiveness: randomInRange(78, 94) },
    { text: `The secret behind our best-selling ${products || 'service'} that nobody talks about`, category: 'Educational', effectiveness: randomInRange(76, 93) },
    { text: `Stop making this mistake when choosing a ${industry.toLowerCase()} provider`, category: 'Educational', effectiveness: randomInRange(80, 95) },
    { text: `3 things I wish someone told me before starting ${businessName}`, category: 'Educational', effectiveness: randomInRange(74, 91) },
    // Emotional
    { text: `This is why we do what we do every single day at ${businessName}...`, category: 'Emotional', effectiveness: randomInRange(72, 90) },
    { text: `A customer came to us and said they'd tried everywhere else. Here's what happened.`, category: 'Emotional', effectiveness: randomInRange(75, 92) },
    { text: `We almost gave up on ${businessName}. Then this happened. 🙏`, category: 'Emotional', effectiveness: randomInRange(70, 88) },
    { text: `The moment we knew ${businessName} was something special...`, category: 'Emotional', effectiveness: randomInRange(68, 86) },
    // Sales
    { text: `Limited time: The offer ${location} has been waiting for 🔥`, category: 'Sales', effectiveness: randomInRange(65, 82) },
    { text: `Why ${businessName} customers never go anywhere else for ${products || industry}`, category: 'Sales', effectiveness: randomInRange(70, 87) },
    { text: `This week only: Get [offer] when you visit ${businessName}`, category: 'Sales', effectiveness: randomInRange(63, 80) },
    { text: `If you're looking for the best ${industry.toLowerCase()} in ${location}, stop scrolling.`, category: 'Sales', effectiveness: randomInRange(72, 89) },
    // Community
    { text: `This is why locals in ${location} keep coming back to ${businessName} 🏘️`, category: 'Community', effectiveness: randomInRange(74, 91) },
    { text: `Shoutout to everyone who's been part of the ${businessName} journey 🙌`, category: 'Community', effectiveness: randomInRange(70, 87) },
    { text: `${location}'s best-kept secret? We think it's time to share it.`, category: 'Community', effectiveness: randomInRange(76, 93) },
    { text: `Real talk from a ${location} local about ${businessName}...`, category: 'Community', effectiveness: randomInRange(72, 90) },
    // Controversial
    { text: `Hot take: Most ${industry.toLowerCase()} businesses don't actually care about quality. We do things differently.`, category: 'Controversial', effectiveness: randomInRange(80, 96) },
    { text: `Unpopular opinion: You're probably overpaying for ${industry.toLowerCase()} and not getting the results you deserve`, category: 'Controversial', effectiveness: randomInRange(78, 94) },
    { text: `Why I stopped doing things "the normal way" in ${industry.toLowerCase()}`, category: 'Controversial', effectiveness: randomInRange(75, 92) },
    { text: `The ${industry.toLowerCase()} industry doesn't want you to know this...`, category: 'Controversial', effectiveness: randomInRange(82, 97) },
  ];

  return hooks.map(h => ({ ...h, id: generateId(), saved: false }));
}

// ─── generateCaptions ────────────────────────────────────────────────────────

export function generateCaptions(profile: BusinessProfile): Caption[] {
  const { businessName, industry, location, products, contentGoal } = profile;

  const tones = ['Professional', 'Funny', 'Educational', 'Storytelling', 'Sales-focused', 'Community-focused'];
  const captions: Caption[] = [];

  const captionTemplates = [
    {
      tone: 'Professional',
      text: `At ${businessName}, we don't just provide ${products || industry.toLowerCase()} services — we deliver experiences that exceed expectations every time.\n\nBased in ${location}, our team combines expertise with genuine care for every client we serve. Your success is our mission.\n\nReady to experience the ${businessName} difference? Book your appointment today. 📅`,
      cta: '👉 Link in bio to get started',
      hashtags: [`#${businessName.replace(/\s+/g, '')}`, `#${industry.replace(/\s+/g, '')}`, `#${location.replace(/\s+/g, '')}`, '#professional', '#excellence', '#quality', '#trusted', '#localexperts'],
    },
    {
      tone: 'Funny',
      text: `Real talk: We tried to keep ${businessName} a secret. ${location} had other plans. 😂\n\nSeriously though — we're just out here doing what we love and apparently you guys love it too?? We're not complaining.\n\nIf you haven't tried us yet... what are you waiting for? Your future self is already judging you. 😅`,
      cta: '💬 Drop a "🙋" in the comments if you\'ve been here before!',
      hashtags: [`#${businessName.replace(/\s+/g, '')}`, `#${location.replace(/\s+/g, '')}`, '#foryou', '#funny', '#relatable', '#smallbiz', '#local', '#fyp'],
    },
    {
      tone: 'Educational',
      text: `Here's something most people don't know about ${industry.toLowerCase()}:\n\n✅ Tip 1: Always look for experience over price\n✅ Tip 2: Ask for before/after examples\n✅ Tip 3: Check local reviews, not just Google averages\n✅ Tip 4: Consistency beats one-time quality\n\nAt ${businessName} in ${location}, we built our reputation on all four. 💪\n\nSave this post — you'll want to refer back to it.`,
      cta: '❓ Have a question about ${industry.toLowerCase()}? Comment below!',
      hashtags: [`#${industry.replace(/\s+/g, '')}tips`, '#education', '#didyouknow', `#${location.replace(/\s+/g, '')}`, '#helpful', '#save', '#learnontiktok', '#tips'],
    },
    {
      tone: 'Storytelling',
      text: `I remember the day we opened ${businessName}.\n\nWe had one goal: give ${location} a ${industry.toLowerCase()} experience worth talking about.\n\nFast forward to today — the reviews, the regulars, the community we've built — it still blows us away every single day.\n\nThank you for believing in us from the beginning. We're just getting started. 🙏`,
      cta: '❤️ Tag someone who supported us from Day 1',
      hashtags: [`#${businessName.replace(/\s+/g, '')}`, '#ourstory', '#founders', `#${location.replace(/\s+/g, '')}`, '#grateful', '#smallbusiness', '#journey', '#community'],
    },
    {
      tone: 'Sales-focused',
      text: `⚡ LIMITED TIME — Don't miss this.\n\nFor this week only, ${businessName} is offering [YOUR OFFER HERE] to new and returning customers.\n\n🏙️ Located in ${location}\n📅 Available this week only\n🔥 Only [X] spots remaining\n\nThis is the one you've been waiting for. Don't overthink it.`,
      cta: '📲 DM us "DEAL" or tap the link in bio to claim yours',
      hashtags: [`#${businessName.replace(/\s+/g, '')}`, '#deal', '#limitedtime', `#${location.replace(/\s+/g, '')}`, '#sale', '#offer', '#dontmissout', '#shoplocal'],
    },
    {
      tone: 'Community-focused',
      text: `${location}, you've shown up for us in ways we never expected. ❤️\n\nFrom day one, this community has been the reason ${businessName} exists and thrives.\n\nWe're not just a ${industry.toLowerCase()} business — we're your neighbors. And we take that seriously.\n\nThank you for choosing local. Thank you for choosing us. 🏘️`,
      cta: '🙌 Drop your neighborhood below — we love knowing where our community comes from!',
      hashtags: [`#${location.replace(/\s+/g, '')}`, '#supportlocal', '#community', `#${businessName.replace(/\s+/g, '')}`, '#localfirst', '#shoplocal', '#neighbors', '#together'],
    },
  ];

  captionTemplates.forEach(template => {
    captions.push({
      id: generateId(),
      text: template.text,
      tone: template.tone,
      hashtags: template.hashtags,
      cta: template.cta,
      saved: false,
    });
  });

  return captions;
}

// ─── generateTrends ──────────────────────────────────────────────────────────

export function generateTrends(profile: BusinessProfile): Trend[] {
  const { industry } = profile;

  const universalTrends: Trend[] = [
    { id: generateId(), name: 'Behind-the-Scenes Reveal', platform: 'Instagram Reels', popularity: randomInRange(88, 98), relevance: randomInRange(85, 98), whyItWorks: 'Audiences crave authenticity. Showing the "real" side of a business creates trust and emotional investment that polished ads never can.', suggestedIdea: `Film a time-lapse of your ${industry.toLowerCase()} process from start to finish with trending audio overlay.` },
    { id: generateId(), name: 'POV (Point of View) Format', platform: 'Instagram Reels', popularity: randomInRange(90, 98), relevance: randomInRange(80, 95), whyItWorks: 'POV-style content places the viewer in the experience, dramatically increasing emotional engagement and shares.', suggestedIdea: `"POV: You just discovered the best ${industry.toLowerCase()} in town" — shot from customer\'s entry perspective.` },
    { id: generateId(), name: 'Day in the Life', platform: 'Instagram Reels + Stories', popularity: randomInRange(85, 95), relevance: randomInRange(78, 92), whyItWorks: 'Humanizes brands by showing real people and real effort. Followers feel like insiders, increasing loyalty.', suggestedIdea: 'Follow a team member through their full workday with voiceover narration and personality moments.' },
    { id: generateId(), name: 'Before & After Transformation', platform: 'Instagram Reels', popularity: randomInRange(86, 97), relevance: randomInRange(82, 96), whyItWorks: 'The human brain is wired for transformation content. High completion rates lead to better algorithmic distribution.', suggestedIdea: `Show the transformation your ${industry.toLowerCase()} service creates — dramatic visual split screen.` },
    { id: generateId(), name: 'Trending Audio Lip Sync / Reaction', platform: 'Instagram Reels', popularity: randomInRange(92, 99), relevance: randomInRange(70, 88), whyItWorks: 'Trending audio gets preferential treatment from the algorithm, dramatically increasing reach beyond your current followers.', suggestedIdea: `Find this week\'s #1 trending audio and adapt it to a relatable ${industry.toLowerCase()} moment.` },
    { id: generateId(), name: 'Unexpected Customer Reaction', platform: 'Instagram Reels', popularity: randomInRange(84, 94), relevance: randomInRange(80, 93), whyItWorks: 'Genuine reactions are impossible to fake, making them the most trustworthy form of social proof available.', suggestedIdea: 'Surprise a loyal customer with something special and film their genuine reaction.' },
    { id: generateId(), name: 'Hot Take / Controversial Opinion', platform: 'Instagram Reels + Carousels', popularity: randomInRange(87, 96), relevance: randomInRange(75, 90), whyItWorks: 'Controversial content drives comments (agreement AND disagreement), both of which signal the algorithm to boost the post.', suggestedIdea: `Share a genuine hot take about the ${industry.toLowerCase()} industry that you actually believe in.` },
    { id: generateId(), name: 'Local Business Spotlight', platform: 'Instagram Posts + Reels', popularity: randomInRange(78, 90), relevance: randomInRange(85, 97), whyItWorks: 'Local content gets local engagement. The algorithm rewards geo-relevant engagement, especially from nearby accounts.', suggestedIdea: 'Collaborate with another local business for a mutual spotlight — both audiences see both brands.' },
  ];

  return universalTrends;
}

// ─── generateCompetitors ─────────────────────────────────────────────────────

export function generateCompetitors(profile: BusinessProfile): Competitor[] {
  const { industry, location } = profile;

  const locationParts = location.split(',');
  const city = locationParts[0]?.trim() || location;

  const prefixes = ['Elite', 'Prime', 'Best', 'Pro', 'Top', 'Metro', 'City', 'Urban'];
  const suffixes: Record<string, string[]> = {
    restaurant: ['Kitchen', 'Bistro', 'Eatery', 'Grill', 'Café'],
    gym: ['Fitness', 'Athletics', 'Training', 'Performance', 'Strength'],
    barber: ['Cuts', 'Barbershop', 'Studio', 'Fade', 'Grooming'],
    'auto repair': ['Auto', 'Motors', 'Auto Care', 'Garage', 'Auto Works'],
    cleaning: ['Clean', 'Cleaning Co.', 'Maids', 'Spotless', 'Gleam'],
    'real estate': ['Realty', 'Properties', 'Homes', 'Real Estate Group', 'Estates'],
    dentist: ['Dental', 'Smiles', 'Dental Care', 'Orthodontics', 'Family Dental'],
    clothing: ['Boutique', 'Fashion', 'Style', 'Threads', 'Wear'],
    nonprofit: ['Foundation', 'Initiative', 'Outreach', 'Community org', 'Alliance'],
    influencer: ['Media', 'Creative', 'Digital', 'Brand', 'Studio'],
  };

  const industryKey = Object.keys(suffixes).find(k => industry.toLowerCase().includes(k)) || 'restaurant';
  const sfx = suffixes[industryKey];

  const competitors: Competitor[] = Array.from({ length: 4 }, (_, i) => {
    const prefix = randomChoice(prefixes);
    const suffix = randomChoice(sfx);
    const name = `${city} ${prefix} ${suffix}`;
    const followers = randomChoice(['1.2K', '3.4K', '5.8K', '8.1K', '12K', '22K', '45K']);
    const engagement = `${(Math.random() * 4 + 1.5).toFixed(1)}%`;
    const contentTypes = ['Reels', 'Carousels', 'Stories', 'Static Posts', 'Lives'];
    const frequencies = ['Daily', '5x/week', '3x/week', '2x/week', 'Irregular'];
    const strengths = [
      ['Consistent posting schedule', 'Strong visual branding', 'High engagement rate'],
      ['Great use of trending audio', 'Professional photography', 'Active in comments'],
      ['Strong Story content', 'Good hashtag strategy', 'Collab posts with local brands'],
      ['Viral Reel content', 'Clear call-to-action in every post', 'Strong reviews integration'],
    ];
    const recommendations = [
      `Study their posting schedule — they maintain consistency that drives algorithmic growth. Focus on matching their frequency while differentiating with more authentic behind-the-scenes content.`,
      `They excel at trend adoption but lack authentic storytelling. This is your gap to fill — lead with genuine brand personality they can\'t replicate.`,
      `Their visual production quality is high, but engagement is surface-level. Prioritize community-building through comments, DMs, and Story interactions to build deeper loyalty.`,
      `They dominate Reels discovery but neglect their existing community. Build a stronger relationship with current followers through daily Stories and direct engagement.`,
    ];

    return {
      id: generateId(),
      name,
      handle: `@${name.toLowerCase().replace(/[\s.]/g, '_').replace(/[^a-z0-9_]/g, '')}`,
      followers,
      engagementRate: engagement,
      bestContentType: randomChoice(contentTypes),
      postingFrequency: randomChoice(frequencies),
      strengths: strengths[i],
      recommendation: recommendations[i],
    };
  });

  return competitors;
}

// ─── generateCalendar ────────────────────────────────────────────────────────

export function generateCalendar(profile: BusinessProfile): CalendarEntry[] {
  const { businessName, industry, location, products } = profile;
  const pillars = getPillars(industry);

  const formats = ['Reel', 'Carousel', 'Static Post', 'Story Series', 'Reel', 'Reel', 'Carousel'];
  const days: CalendarEntry[] = [];

  const topics = [
    `Behind-the-scenes at ${businessName}`,
    `Customer spotlight – ${location} local`,
    `Top 5 things about our ${products || industry}`,
    `${pillars[0].title} reveal`,
    `Common mistakes in ${industry.toLowerCase()}`,
    `Meet the ${businessName} team`,
    `${pillars[1].title} showcase`,
    `Limited offer announcement`,
    `Customer reaction video`,
    `Educational tip about ${industry.toLowerCase()}`,
    `${pillars[2].title} content`,
    `${location} community post`,
    `Product/service spotlight: ${products || industry}`,
    `Industry myth busted`,
    `${pillars[3]?.title || pillars[0].title} feature`,
    `FAQ – Your top questions answered`,
    `Trending audio Reel`,
    `Before & after transformation`,
    `Team appreciation post`,
    `Weekend special announcement`,
    `${pillars[4]?.title || pillars[1].title} content`,
    `Day in the life at ${businessName}`,
    `Local business collaboration teaser`,
    `Client success story`,
    `Holiday/event opportunity post`,
    `Motivational Monday content`,
    `Behind-the-scenes process Reel`,
    `New offer or service launch`,
    `Community shoutout post`,
    `Month recap & thank you`,
  ];

  const today = new Date();
  for (let i = 0; i < 30; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const dayOfWeek = getDayOfWeek(date);
    const isWeekend = dayOfWeek === 'Saturday' || dayOfWeek === 'Sunday';

    // Fewer posts on weekends
    if (isWeekend && Math.random() > 0.4) continue;

    const pillar = pillars[i % pillars.length];
    const format = randomChoice(formats) as CalendarEntry['postType'];

    days.push({
      id: generateId(),
      date: date.toISOString().split('T')[0],
      dayOfWeek,
      postType: format,
      topic: topics[i % topics.length],
      hook: `Here's something about ${businessName} that will surprise you...`,
      captionIdea: `Feature ${pillar.title.toLowerCase()} content with an authentic behind-the-scenes angle. Include a question at the end to drive comments.`,
      hashtags: [`#${businessName.replace(/\s+/g, '')}`, `#${location.replace(/\s+/g, '')}`, `#${industry.replace(/\s+/g, '')}`, '#contentcreator', '#smallbiz', '#local'],
      status: i === 0 ? 'Posted' : i <= 2 ? 'Draft' : 'Planned',
    });
  }

  return days;
}

// ─── generateAnalytics ───────────────────────────────────────────────────────

export function generateAnalytics(profile: BusinessProfile): AnalyticsData {
  const today = new Date();

  const followerGrowth = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - 29 + i);
    return {
      date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      followers: 1200 + Math.floor(i * randomInRange(15, 35) + randomInRange(-20, 40)),
    };
  });

  const reach = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - 29 + i);
    return {
      date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      value: randomInRange(800, 5500),
    };
  });

  const engagement = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - 29 + i);
    return {
      date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      rate: parseFloat((Math.random() * 5 + 2).toFixed(1)),
    };
  });

  return {
    followerGrowth,
    reach,
    engagement,
    contentPerformance: [
      { type: 'Reels', score: randomInRange(78, 95) },
      { type: 'Carousels', score: randomInRange(65, 82) },
      { type: 'Stories', score: randomInRange(55, 75) },
      { type: 'Static Posts', score: randomInRange(45, 65) },
      { type: 'Lives', score: randomInRange(60, 80) },
    ],
    bestPostingTimes: ['7:00 AM – 8:30 AM', '12:00 PM – 1:30 PM', '8:00 PM – 10:00 PM'],
    savedIdeasCount: randomInRange(8, 24),
    completedPosts: randomInRange(12, 25),
    totalReach: randomInRange(25000, 85000),
    avgEngagement: parseFloat((Math.random() * 4 + 3).toFixed(1)),
  };
}
