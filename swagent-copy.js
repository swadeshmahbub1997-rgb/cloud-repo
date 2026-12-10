// Swagent copy bank + mixer. Edit the lists below to change what the engine writes.
// Placeholders filled from the offer settings: {off} {views} {ViewsCap} {code} {domain} {niche}
(function(){
'use strict';
const BANK = {
  niches:['fashion','food','beauty','tech','real estate','e-commerce','education','fitness','restaurant','lifestyle'],
  hooks:[
    ['Why chase one big star?','Go wide with many small ones.'],
    ['One influencer, one audience.','Many creators, many audiences.'],
    ['Big reach doesn’t need a big budget.','{views}+ views, small spend.'],
    ['Small creators. Loyal fans.','Bigger results.'],
    ['Stop waiting for one big influencer.','Start with many small ones.'],
    ['Brands pay. Creators grow.','Everyone wins.'],
    ['Less spend. More views.','{off}% off your first campaign.'],
    ['We shoot it. They share it.','You grow.'],
    ['Choto influencers,','boro results.'],
    ['Your next {views} viewers','already follow someone.'],
    ['Can’t book a celebrity?','Book a crowd of creators.'],
    ['One campaign.','Dozens of creator feeds.']
  ],
  ctas:['Learn more','Book Now','Get Offer','Contact Us','Sign Up','Get Quote','Send Message','Apply Now','Get Started'],
  codeCtas:['Copy Code','Claim Code','Get {off}% Off','Use Code'],
  footHls:['{ViewsCap}+ Views. Small Budget.','More Reach. Real Results.','{off}% Off Your First Campaign','Many Creators. One Big Audience.',
           'Shoot. Share. Grow.','Brands Pay. Creators Grow. You Win.','Your Brand in More Feeds','KPI Targets Agreed Upfront'],
  footSubs:['Get {off}% off with Swagent','Influencer marketing by Swadesh','Micro, mid and macro creators','Brand shoot + final edit included'],
  bodies:[
    'One big influencer is hard to book and costs a lot. With Swagent, dozens of small creators share your {niche} brand with their audiences at once, so you reach far more people. 🤝',
    'Brands pay creators. Creators grow. Your {niche} brand gets their audience. That’s the Swagent model, plus a full brand shoot, cinematography and final edit by our team.',
    'Want {views}+ views without a celebrity budget? Swagent connects {niche} brands with micro, mid and macro creators, with KPI targets agreed upfront: views, likes, leads and customers.',
    'Choto influencers, boro results. 💥 We bring dozens of small creators together for your {niche} brand, so one campaign shows up in many more feeds.',
    'Launching something new in {niche}? Get {off}% off your first Swagent campaign. We shoot it, small creators share it, and you watch the views add up.',
    'Your {niche} brand deserves more than one shout-out. Swagent runs your campaign across a whole network of small creators, with KPI targets set before we start.',
    'From brand shoot to final edit to creator posts, Swagent handles it all. Get {off}% off your first {niche} campaign and target {views}+ views.',
    'Small creators have loyal, engaged followers. Put your {niche} brand in front of dozens of those audiences at once with Swagent. {off}% off your first campaign. T&Cs apply.'
  ],
  body2s:['Get {off}% off your first campaign and aim for {views}+ views on a small budget… T&Cs apply.',
          'Use code {code} for {off}% off your first campaign. T&Cs apply.',
          'Book a free strategy call and get your KPI plan. {off}% off for new brands. T&Cs apply.'],
  offerLines:[
    '<b>Get {off}% off</b> your first campaign and reach {views}+ views through a network of small influencers',
    '<b>Save {off}%</b> on your first influencer campaign, including brand shoot, cinematography and final edit',
    '<b>{off}% off</b> for new brands: target {views}+ views with KPI goals agreed upfront',
    '<b>Get {off}% off</b> and put your {niche} brand in front of dozens of creator audiences this month',
    '<b>Launch for less:</b> {off}% off your first Swagent campaign with micro, mid and macro creators',
    '<b>Big reach, small budget:</b> {off}% off your first campaign, targeting {views}+ views'
  ],
  kickers:{network:'Many small creators',grid:'Creator crowd',growth:'Watch views grow',bignum:'Your target',phone:'Seen in every feed',versus:'1 star vs many',camera:'We shoot it',kpi:'KPIs upfront'},
  badges:['🎯 {ViewsCap}+ Views','{off}% OFF','🎬 Shoot + Edit Included','📈 KPI Targets Upfront','🤝 Everyone Wins'],
  notes:['Dozens of choto influencers.<br>One big audience.','Brands pay. Creators grow.<br>You get the audience.','Choto influencers.<br>Boro results.','Shoot, share, grow.<br>All in one campaign.'],
  mids:['<b>We’re there</b> to connect your brand with creators who grow with you','<b>We shoot it.</b> They share it. You grow.',
        '<b>Brands pay, creators grow,</b> and you get their audience.','<b>KPI targets</b> for views, likes, leads and customers, agreed upfront'],
  strips:['Micro · Mid · Macro creators','Shoot + edit included','KPIs agreed upfront','{views}+ views target'],
  stamps:['{off}% OFF','{code}','{off}% OFF'],
  paths:['brands/5-lakh-views','brands/first-campaign-20','brands/creator-network','brands/kpi-campaigns','brands/brand-shoots'],
  cards:[
    {title:'Many Small Creators',visual:'grid',cap:'{off}% off your<br>first campaign'},
    {title:'{ViewsCap}+ Views',visual:'growth',cap:'Big reach,<br>small budget'},
    {title:'Brand Shoots Included',visual:'camera',cap:'Shoot, edit<br>and deliver'},
    {title:'Your Brand at the Centre',visual:'network',cap:'Creators share,<br>you grow'},
    {title:'In Every Feed',visual:'phone',cap:'Real posts by<br>real creators'},
    {title:'KPIs Agreed Upfront',visual:'growth',cap:'Views, likes,<br>leads, customers'}
  ]
};

const FORMATS=['single','carousel','offer'];
const THEMES=['sunset','ocean','candy','midnight','citrus','tropical'];
const VISUALS=['network','grid','growth','bignum','phone','versus','camera','kpi'];
const pick=(arr,i)=>arr[((i%arr.length)+arr.length)%arr.length];

// Offer settings → every placeholder value
function offerSettings(o={}){
  const lakh=+o.lakh>0?+o.lakh:5, n=Math.round(lakh*100000);
  const indian=String(n).replace(/(\d)(?=(\d\d)+\d$)/g,'$1,');
  return {off:String(o.off||20), views:`${lakh} lakh`, ViewsCap:`${lakh} Lakh`, short:`${lakh}L+`, long:`${indian}+`,
          code:o.code||'SWAGENT20', domain:(o.domain||'swagent.com').replace(/^https?:\/\/(www\.)?/,'').replace(/\/+$/,''),
          validTill:o.validTill||'31 December 2026'};
}
const fill=(s,S,niche)=>s.replace(/\{(\w+)\}/g,(m,k)=>k==='niche'?niche:(S[k]!==undefined?S[k]:m));

// Build n ads. opts: {formats, themes, visuals, niches, batch, offer}
// Each list advances with r (how many times this format has come up) plus a per-format offset,
// so every format cycles through every option and neighbouring ads differ.
function buildAds(n=50, opts={}){
  const out=[], B=BANK, fmts=opts.formats&&opts.formats.length?opts.formats:FORMATS,
        ths=opts.themes&&opts.themes.length?opts.themes:THEMES, vis=opts.visuals&&opts.visuals.length?opts.visuals:VISUALS,
        nic=opts.niches&&opts.niches.length?opts.niches:B.niches, S=offerSettings(opts.offer), start=(opts.batch||0)*n;
  for(let i=start;i<start+n;i++){
    const fi=i%fmts.length, f=fmts[fi], fo=FORMATS.indexOf(f), r=Math.floor(i/fmts.length), niche=pick(nic,r*3+fo*7);
    const v=pick(vis,r+fo*3), hook=pick(B.hooks,r*5+fo*4), F=s=>fill(s,S,niche);
    out.push({
      id:i+1, format:f, theme:pick(ths,r*5+fo*2), visual:v, niche, seed:i*3, S,
      layout:(r+Math.floor(r/8))%2?'stacked':'split', shape:pick(['chevron','slash','blob'],r),
      hookS:F(hook[0]), hookB:F(hook[1]),
      cta:F(f==='offer'?pick(B.codeCtas,r):pick(B.ctas,r*4+fo*3)), code:S.code,
      body:F(pick(B.bodies,r*3+fo*2)), body2:F(pick(B.body2s,r)),
      offerLine:F(pick(B.offerLines,r)), kicker:B.kickers[v], badge:F(pick(B.badges,r*2+fo)), note:pick(B.notes,r),
      mid:pick(B.mids,r+fo), stripTxt:F(pick(B.strips,r*3+fo)), stamp:F(pick(B.stamps,r)),
      footHl:F(pick(B.footHls,r*3+fo*2)), footSub:F(pick(B.footSubs,r+fo)), url:S.domain+'/'+pick(B.paths,r*2+fo),
      cards:[pick(B.cards,r*2+i%2),pick(B.cards,r*2+1+i%2)].map(c=>({visual:c.visual,title:F(c.title),cap:F(c.cap)}))
    });
  }
  return out;
}
window.SwagentCopy={BANK,FORMATS,THEMES,VISUALS,buildAds,offerSettings};
})();
