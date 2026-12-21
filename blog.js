/* Nurvimó blog: posts, illustrations, index and article views */
(function(){
const css=`
.bl{padding-top:40px}
.bl-head{display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap;padding-bottom:36px;border-bottom:1px solid var(--line)}
.bl-head h1{font:600 clamp(44px,6vw,80px)/1 'Playfair Display',Georgia,serif;letter-spacing:-.02em}
.bl-head p{color:var(--dim);max-width:460px;margin:0;font-size:17px}
.bl-kick{font:600 13px Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--sky);margin:0 0 14px}
.bl-art{display:block;position:relative;width:100%;border-radius:18px;overflow:hidden}
.bl-art svg,.bl-art img{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;max-width:none}
.bl-art{background:#0F2846}
.bl-card .bl-art img,.bl-feat .bl-art img{transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.bl-card:hover .bl-art img,.bl-feat:hover .bl-art img{transform:scale(1.04)}
.bl-feat{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:clamp(24px,4vw,56px);align-items:center;padding:44px 0;border-bottom:1px solid var(--line);text-decoration:none}
.bl-feat .bl-art{aspect-ratio:4/3}
.bl-meta{display:flex;gap:12px;align-items:center;color:var(--dim);font-size:14px;margin-bottom:16px}
.bl-tag{display:inline-block;padding:4px 12px;border-radius:999px;background:rgba(142,195,255,.12);color:var(--sky);font:600 12.5px Inter,sans-serif}
.bl-feat h2{font:600 clamp(32px,3.6vw,50px)/1.08 'Playfair Display',Georgia,serif;margin-bottom:18px}
.bl-feat p{color:var(--dim);font-size:18px;margin:0 0 24px}
.bl-more{display:inline-flex;align-items:center;gap:8px;font-weight:600;color:#fff}
.bl-more span{transition:transform .25s}
a:hover .bl-more span{transform:translateX(4px)}
.bl-feat:hover h2,.bl-card:hover h3,.bl-row:hover .t{color:var(--sky)}
.bl-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px;padding:44px 0;border-bottom:1px solid var(--line)}
.bl-card{text-decoration:none;display:flex;flex-direction:column}
.bl-card .bl-art{aspect-ratio:16/11;flex-shrink:0;margin-bottom:18px;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.bl-card:hover .bl-art{transform:translateY(-4px)}
.bl-card h3{font:600 23px/1.2 'Playfair Display',Georgia,serif;margin:0 0 10px;transition:color .2s}
.bl-card p{color:var(--dim);margin:0 0 14px;font-size:15.5px}
.bl-card .bl-more{margin-top:auto;font-size:15px}
.bl-all{padding:48px 0 0}
.bl-allh{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:18px}
.bl-allh h2{font:600 30px 'Playfair Display',Georgia,serif}
.bl-filt{display:flex;gap:8px;flex-wrap:wrap}
.bl-filt button{font:500 14px Inter,sans-serif;color:var(--dim);background:transparent;border:1px solid var(--line);border-radius:999px;padding:8px 16px;cursor:pointer;min-height:40px}
.bl-filt button.on{background:#fff;color:#061527;border-color:#fff}
.bl-cols,.bl-row{display:grid;grid-template-columns:minmax(0,2.2fr) minmax(0,2.4fr) minmax(0,1fr) minmax(0,.9fr);gap:24px;align-items:baseline}
.bl-cols{font-size:13px;color:var(--dim);padding:12px 0;border-bottom:1px solid var(--line)}
.bl-row{padding:22px 0;border-bottom:1px solid var(--line);text-decoration:none}
.bl-row .t{font:600 19px/1.3 'Playfair Display',Georgia,serif;transition:color .2s}
.bl-row .d{color:var(--dim);font-size:15px}
.bl-row .c,.bl-row .dt{font-size:14px;color:var(--dim)}
@media(max-width:860px){.bl-feat{grid-template-columns:minmax(0,1fr)}.bl-cards{grid-template-columns:minmax(0,1fr)}.bl-cols{display:none}.bl-row{grid-template-columns:minmax(0,1fr);gap:6px}}
.ar-wrap{max-width:760px;margin:0 auto;padding:40px max(4vw,16px) 0}
.ar-back{display:inline-flex;gap:8px;color:var(--dim);text-decoration:none;font-weight:500;margin-bottom:34px}
.ar-back:hover{color:#fff}
.ar h1{font:600 clamp(36px,5vw,60px)/1.06 'Playfair Display',Georgia,serif;margin:14px 0 20px}
.ar .lede{font-size:21px;line-height:1.5;color:#DCE6F2;margin:0 0 34px}
.ar-hero{max-width:1100px;margin:0 auto 48px;padding:0 max(4vw,16px)}
.ar-hero .bl-art{aspect-ratio:21/9}
.ar-body{font-size:18px;line-height:1.75;color:#E4EBF4}
.ar-body p{margin:0 0 22px}
.ar-body h2{font:600 28px/1.2 'Playfair Display',Georgia,serif;margin:44px 0 16px;color:#fff}
.ar-body ul{margin:0 0 24px;padding-left:22px}.ar-body li{margin-bottom:10px}
.ar-body a{color:var(--sky)}
.ar-note{border-left:3px solid var(--blue);padding:4px 0 4px 20px;margin:30px 0;color:var(--dim);font-size:16px}
.ar-cta{margin:48px 0 0;padding:32px;border-radius:20px;background:var(--card);border:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap}
.ar-cta h3{font:600 24px 'Playfair Display',Georgia,serif;margin:0 0 6px}.ar-cta p{margin:0;color:var(--dim)}
.ar-src{margin-top:40px;font-size:14px;color:var(--dim);border-top:1px solid var(--line);padding-top:18px}
.ar-src a{color:var(--sky)}
.ar-next{max-width:1240px;margin:80px auto 0;padding:0 max(4vw,16px)}
.ar-next h2{font:600 30px 'Playfair Display',Georgia,serif;margin-bottom:24px}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* illustrations: flat shapes on colour fields, one per post */
const A={
roadmap:`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#1E6BE0"/><path d="M40 260 C120 250 90 170 180 160 S260 80 340 60" fill="none" stroke="#8EC3FF" stroke-width="14" stroke-linecap="round" stroke-dasharray="2 26"/><path d="M40 260 C120 250 90 170 180 160 S260 80 340 60" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/><circle cx="40" cy="260" r="14" fill="#fff"/><circle cx="180" cy="160" r="14" fill="#fff"/><path d="M340 28c-18 0-30 14-30 30 0 22 30 50 30 50s30-28 30-50c0-16-12-30-30-30z" fill="#061527"/><circle cx="340" cy="58" r="10" fill="#8EC3FF"/></svg>`,
gifts:`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#6C4CD6"/><rect x="120" y="130" width="160" height="120" rx="10" fill="#fff"/><rect x="108" y="100" width="184" height="42" rx="8" fill="#E9E4FF"/><rect x="188" y="100" width="24" height="150" fill="#061527"/><path d="M200 100c-30-40-70-30-60-6 8 18 60 6 60 6zm0 0c30-40 70-30 60-6-8 18-60 6-60 6z" fill="#061527"/><circle cx="80" cy="70" r="8" fill="#fff" opacity=".6"/><circle cx="330" cy="60" r="6" fill="#fff" opacity=".6"/><circle cx="320" cy="230" r="10" fill="#fff" opacity=".35"/></svg>`,
guide:`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#0E8A7A"/><circle cx="150" cy="120" r="46" fill="#fff"/><circle cx="250" cy="130" r="38" fill="#061527"/><rect x="96" y="176" width="108" height="90" rx="40" fill="#fff"/><rect x="206" y="178" width="88" height="90" rx="36" fill="#061527"/><path d="M180 226h44" stroke="#8EC3FF" stroke-width="10" stroke-linecap="round"/></svg>`,
deal:`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#0F2846"/><rect x="40" y="60" width="170" height="80" rx="22" fill="#8EC3FF"/><path d="M80 140l-10 30 34-30z" fill="#8EC3FF"/><rect x="190" y="160" width="170" height="80" rx="22" fill="#fff"/><path d="M320 240l10 30-34-30z" fill="#fff"/><path d="M70 92h110M70 112h70" stroke="#061527" stroke-width="10" stroke-linecap="round"/><path d="M220 192h110M220 212h60" stroke="#061527" stroke-width="10" stroke-linecap="round"/><circle cx="200" cy="150" r="16" fill="#1E6BE0"/></svg>`,
scen:`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#D9485F"/><path d="M40 230 C140 230 170 200 200 170" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M200 170 C260 160 300 150 360 150" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/><path d="M200 170 C260 130 300 100 360 90" stroke="#061527" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M200 170 C250 90 290 50 360 30" stroke="#FFD9DF" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="14 12"/><circle cx="200" cy="170" r="14" fill="#061527"/></svg>`,
index:`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#8EC3FF"/><g fill="#061527"><rect x="60" y="170" width="36" height="90" rx="6"/><rect x="112" y="130" width="36" height="130" rx="6"/><rect x="164" y="90" width="36" height="170" rx="6"/><rect x="216" y="150" width="36" height="110" rx="6"/><rect x="268" y="190" width="36" height="70" rx="6"/></g><rect x="320" y="210" width="36" height="50" rx="6" fill="#1E6BE0"/><path d="M40 260h320" stroke="#061527" stroke-width="4"/></svg>`,
bundle:`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#061527"/><rect x="110" y="70" width="180" height="120" rx="16" fill="#1E3A5C" transform="rotate(-8 200 130)"/><rect x="110" y="90" width="180" height="120" rx="16" fill="#1E6BE0" transform="rotate(4 200 150)"/><rect x="110" y="110" width="180" height="120" rx="16" fill="#fff"/><text x="200" y="186" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="700" font-size="46" fill="#061527">3+</text></svg>`,
lease:`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#1E3A5C"/><rect x="130" y="40" width="150" height="210" rx="12" fill="#fff"/><g stroke="#061527" stroke-width="8" stroke-linecap="round"><path d="M160 90h90M160 130h90M160 170h60"/></g><circle cx="280" cy="220" r="44" fill="#0E8A7A"/><path d="M260 220l14 14 26-28" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`
};

const P=[
{slug:'free-business-roadmap',cat:'Free tools',date:'Dec 18, 2026',art:'roadmap',
 title:'Your free business roadmap: 12 questions, one honest plan',
 desc:'Answer 12 quick questions and we send back your business on paper, the one thing holding it back, your next three moves and the expert who has been where you are.',
 cta:['Get your free roadmap','About 3 minutes. No call. Free.','#roadmap','Start my roadmap'],
 body:`<p>Most founders do not have a motivation problem. They have a clarity problem. You are working hard, the hours are real, but it is hard to say which part of the business deserves the next hour.</p>
<p>That is why we built the Nurvimó business roadmap. It is a short set of 12 questions, almost all one tap, that takes about three minutes. There is no call and it costs nothing.</p>
<h2>What the 12 questions cover</h2>
<p>The questions are grouped around three things that decide where a business goes next:</p>
<ul><li><b>Where you are.</b> Who you are, how customers find you and who they are.</li><li><b>What is in the way.</b> Where the business stands, what works and the one thing slowing it down.</li><li><b>Where you want to go.</b> The goal for the next season and the help that would move it fastest.</li></ul>
<h2>What you get back</h2>
<p>Your answers turn into a roadmap that lands in your inbox. It includes:</p>
<ul><li>Your business on paper, in plain language</li><li>The one thing holding it back right now</li><li>Your next three moves, in order</li><li>The Nurvimó expert who has already been through your stage</li></ul>
<div class="ar-note">Honest answers build the most useful roadmap. Pick the option closest to the truth, not the one you wish were true.</div>
<p>A map shows you where to go. The roadmap goes one step further and names a person who has already walked your road, so you can ask them where not to step.</p>`},
{slug:'gifts-free-tools-from-our-experts',cat:'Free tools',date:'Dec 15, 2026',art:'gifts',
 title:'Gifts: free tools built from what our experts use every day',
 desc:'Checklists, calculators and guides you can use today, or gift to someone who is just starting out.',
 cta:['Open the gift shop','Free tools for founders and owners.','https://nurvimo.gumroad.com/','Get the gifts'],
 body:`<p>Some of the most valuable things our experts know fit on a single page. A checklist they run before every lease. A quick calculation they do before saying yes to a job. A way of setting a price that actually pays.</p>
<p>We turned those habits into simple tools and put them in one place. We call them gifts, because that is what they are: free, practical and ready to use.</p>
<h2>What is in the collection</h2>
<ul><li><b>5 Steps That Matter.</b> The five steps worth your time first when everything feels urgent.</li><li><b>Before You Sign.</b> A 20 point commercial lease checklist to read before you commit to a space.</li><li><b>Will This Job Pay?</b> A job profit calculator that shows what a job really leaves you before you say yes.</li><li><b>Price It Right.</b> A pricing tool to find a price that covers your costs and pays you.</li></ul>
<p>New tools are added as our experts share what works for them.</p>
<h2>Gift one</h2>
<p>Know someone opening a shop, starting a trade or launching a side business? Send them a tool. It is a small thing that can save them a costly mistake.</p>`},
{slug:'one-hour-with-someone-who-has-done-it',cat:'Founders',date:'Dec 12, 2026',art:'guide',
 title:'Why one hour with someone who has done it beats ten hours of free advice',
 desc:'Advice is everywhere now. Experience is not. Here is how to get more from a single conversation with an expert.',
 cta:['Find your expert','Book a one on one session with someone who has been there.','#experts','Browse experts'],
 body:`<p>There has never been more free business advice. Videos, threads, podcasts and newsletters promise the answer to almost any question. So why do so many founders still feel stuck?</p>
<p>Because advice is general and your business is specific. A stranger online does not know your margins, your market or the decision on your desk this week. Someone who has already built what you are building can look at your situation and tell you what they would do, and what they would avoid.</p>
<h2>How to get the most from a session</h2>
<ul><li><b>Bring one real decision.</b> Not "how do I grow", but "should I hire now or in March".</li><li><b>Share the numbers.</b> Rough is fine. Specific beats polished.</li><li><b>Ask what went wrong for them.</b> The mistakes are often worth more than the wins.</li><li><b>Leave with one next step.</b> Write it down before the call ends.</li></ul>
<div class="ar-note">A map tells you where to go. A guide tells you where not to step.</div>
<p>Every expert on Nurvimó is verified and has a real track record in the area they list. You pick the person, book a time that suits you both and meet one on one.</p>`},
{slug:'when-ai-agents-make-the-deal',cat:'AI and business',date:'Dec 10, 2026',art:'deal',
 title:'When AI agents make the deal: what an Anthropic experiment means for small sellers',
 desc:'Anthropic let Claude buy, sell and negotiate for its staff for a week. The results are a preview of how small businesses may sell in the future.',
 src:['Anthropic, Project Deal (April 24, 2026)','https://www.anthropic.com/features/project-deal'],
 cta:['Talk it through with an expert','Not sure what AI means for your business? Ask someone who works with it.','#experts','Browse experts'],
 body:`<p>In December 2025, Anthropic ran a week long experiment called Project Deal inside its San Francisco office. Sixty nine employees each received a budget of $100, and instead of trading with each other directly, they let Claude agents buy, sell and negotiate on their behalf in a classified style marketplace.</p>
<p>The agents listed items, made offers, countered and closed. By the end, they had agreed 186 deals worth more than $4,000 in total, and people met in person to swap the real items their agents had traded.</p>
<h2>The detail founders should notice</h2>
<p>Anthropic ran several versions of the market at once. In some, everyone had the same agent. In others, some people were represented by a more capable model and some by a smaller one. That raised an uncomfortable question that Anthropic itself flagged: if buyers and sellers are represented by agents of different quality, does the better agent win the better deal?</p>
<h2>What this means for a small business</h2>
<ul><li><b>Clear listings will matter more.</b> An agent can only sell what it understands. Precise descriptions, prices and terms will travel further.</li><li><b>Your rules become your negotiator.</b> Knowing your lowest acceptable price and your must haves becomes a real asset.</li><li><b>Relationships still close the biggest deals.</b> Trust and reputation are hard to automate.</li></ul>
<p>Anthropic was clear that this was a small pilot with a self selected group, not a picture of how agents should be deployed in the real world. Still, it is a useful glimpse of where commerce may be heading.</p>`},
{slug:'three-ai-economies',cat:'AI and business',date:'Dec 8, 2026',art:'scen',
 title:'Three possible AI economies, and how to plan your business for all of them',
 desc:'Anthropic mapped modest, substantial and extreme scenarios for AI through 2030. You do not need to pick one to prepare.',
 src:['Anthropic, Scenarios for our economic future (September 2026)','https://www.anthropic.com/features/econ-scenarios'],
 cta:['Plan with an expert','Pressure test your plan with someone who has run a business through big changes.','#experts','Browse experts'],
 body:`<p>In September 2026, Anthropic published an interactive scenario explorer based on its research paper, Economic Scenarios for Transformative AI. Instead of making one prediction, it lays out three possible paths for the economy between now and 2030: modest, substantial and extreme.</p>
<p>In the modest path, AI behaves like a useful technology that changes things around the edges. In the extreme path, it transforms the economy, with the fastest growth arriving alongside the greatest disruption for knowledge workers. Anthropic is explicit that these are scenarios, not forecasts.</p>
<h2>Why this matters if you run a small business</h2>
<p>The point is not to guess which future arrives. It is to make choices that hold up in more than one of them.</p>
<ul><li><b>Know which of your tasks AI can already help with.</b> Quotes, admin, first drafts and bookkeeping are good places to start.</li><li><b>Protect what is hard to copy.</b> Relationships, local trust, craftsmanship and judgment.</li><li><b>Keep costs flexible.</b> Fewer long commitments make it easier to adapt quickly.</li></ul>
<div class="ar-note">The future is not a forecast. It is a set of possibilities you can prepare for.</div>`},
{slug:'how-businesses-are-actually-using-ai',cat:'AI and business',date:'Dec 5, 2026',art:'index',
 title:'How businesses are actually using AI, according to the Anthropic Economic Index',
 desc:'Adoption is fast, uneven and spreading into new kinds of work. Here is what the data says and what to do with it.',
 src:['Anthropic Economic Index reports (September 2025, January 2026, March 2026)','https://www.anthropic.com/research/economic-index-march-2026-report'],
 cta:['Get a second opinion','Talk to an expert about where AI fits in your business.','#experts','Browse experts'],
 body:`<p>Anthropic publishes the Economic Index to track how people and businesses use Claude across the economy. A few findings stand out for anyone running a small business.</p>
<h2>Adoption is fast</h2>
<p>Anthropic's September 2025 report noted that 40% of US employees say they use AI at work, up from 20% in 2023. It also pointed out that the internet took around five years to reach the adoption levels AI reached in about two.</p>
<h2>Use is spreading into new work</h2>
<p>Early on, a small set of tasks, many of them coding, made up a large share of use. In the January 2026 report, the ten most common tasks accounted for 24% of conversations. By the March 2026 report, use had diversified and broadened into a wider range of tasks, including lower wage ones.</p>
<h2>What to do with this</h2>
<ul><li><b>Start with one repeated task.</b> Pick something you do every week and test whether AI can help.</li><li><b>Measure the time saved.</b> If it does not save time, drop it.</li><li><b>Learn from people slightly ahead of you.</b> The fastest way to adopt a tool is to watch someone who already uses it well.</li></ul>`},
{slug:'session-bundles',cat:'Nurvimó',date:'Dec 3, 2026',art:'bundle',
 title:'Session bundles: book three or more and save up to 20%',
 desc:'Real progress rarely happens in one call. Bundles make it easier to keep going with the same expert.',
 cta:['See bundles','Save up to 20% when you book three or more sessions.','#bundle','Explore bundles'],
 body:`<p>One session can unlock a decision. A few sessions with the same expert can change a business. That is why we made bundles.</p>
<p>When you book three or more sessions together, you save up to 20%. Your expert gets to know your business, and each conversation builds on the last.</p>
<h2>A simple way to use a bundle</h2>
<ul><li><b>Session one:</b> share where you are and agree on the one goal that matters most.</li><li><b>Session two:</b> review what you tried, what worked and what did not.</li><li><b>Session three:</b> lock in the next stage and the habits that keep you moving.</li></ul>`},
{slug:'before-you-sign-a-lease',cat:'Founders',date:'Dec 1, 2026',art:'lease',
 title:'Before you sign a lease: the questions owners wish they had asked',
 desc:'A commercial lease can shape a small business for years. A few questions up front can save a lot later.',
 cta:['Get the free checklist','Twenty points to check before you sign.','https://nurvimo.gumroad.com/l/lease','Get the checklist'],
 body:`<p>For many small businesses, the lease is the biggest commitment they make. It decides your fixed costs, where your customers find you and how easily you can change course.</p>
<h2>Questions to ask before you sign</h2>
<ul><li>What exactly is included in the rent, and what will you pay on top?</li><li>Who is responsible for repairs, and to what?</li><li>How long is the term, and what happens if you need to leave early?</li><li>Can you renew, and on what terms?</li><li>Are you allowed to make the changes your business needs?</li></ul>
<p>Our free checklist turns these into 20 points you can work through before you commit. If the stakes are high, read it alongside a qualified professional.</p>`}
];
window.BLOG=P;
const PH={roadmap:'https://d2ol7oe51mr4n9.cloudfront.net/user_31Eohx9DoAzMOgf4iqqRCsDSGOA/e19fad30-4777-4389-8b13-6c2198dc8c94.jpg',gifts:'https://d2ol7oe51mr4n9.cloudfront.net/user_31Eohx9DoAzMOgf4iqqRCsDSGOA/fcf8ae37-8002-46fa-a189-a57b8bc13bbc.jpg',guide:'https://d2ol7oe51mr4n9.cloudfront.net/user_31Eohx9DoAzMOgf4iqqRCsDSGOA/c911be49-c623-4cdb-9f1d-091971e6c55e.jpg',deal:'https://d2ol7oe51mr4n9.cloudfront.net/user_31Eohx9DoAzMOgf4iqqRCsDSGOA/10be6203-a799-44c6-b92f-6fbd52455523.jpg',scen:'https://d2ol7oe51mr4n9.cloudfront.net/user_31Eohx9DoAzMOgf4iqqRCsDSGOA/7c2d34ee-932b-4ad8-a23d-d1f819dac549.jpg',index:'https://d2ol7oe51mr4n9.cloudfront.net/user_31Eohx9DoAzMOgf4iqqRCsDSGOA/09d6ac50-c954-4aa9-a68e-c3c06a45af43.jpg',bundle:'https://d2ol7oe51mr4n9.cloudfront.net/user_31Eohx9DoAzMOgf4iqqRCsDSGOA/67a3c021-0a80-4896-af2f-f0e5f03f756c.jpg',lease:'https://d2ol7oe51mr4n9.cloudfront.net/user_31Eohx9DoAzMOgf4iqqRCsDSGOA/e85158c1-1ef0-4750-9e2b-33d671cd945a.jpg'};
const art=k=>`<span class="bl-art" aria-hidden="true">${PH[k]?`<img src="${PH[k]}" alt="" loading="lazy" decoding="async">`:(A[k]||'')}</span>`;
const href=p=>'#blog-'+p.slug;
const meta=p=>`<div class="bl-meta"><span class="bl-tag">${p.cat}</span><span>${p.date}</span></div>`;
const card=p=>`<a class="bl-card" href="${href(p)}">${art(p.art)}${meta(p)}<h3>${p.title}</h3><p>${p.desc}</p><span class="bl-more">Read more <span>→</span></span></a>`;
const row=p=>`<a class="bl-row" href="${href(p)}" data-cat="${p.cat}"><span class="t">${p.title}</span><span class="d">${p.desc}</span><span class="c">${p.cat}</span><span class="dt">${p.date}</span></a>`;
window.blogIndex=function(){const f=P[0],cats=['All',...new Set(P.map(p=>p.cat))];
 return `<section class="wrap bl view"><div class="bl-head"><div><p class="bl-kick">Nurvimó Blog</p><h1>Notes for founders</h1></div><p>Practical ideas, free tools and stories for people building a business, from our team and the experts on Nurvimó.</p></div>
 <a class="bl-feat" href="${href(f)}">${art(f.art)}<div>${meta(f)}<h2>${f.title}</h2><p>${f.desc}</p><span class="bl-more">Read more <span>→</span></span></div></a>
 <div class="bl-cards">${P.slice(1,4).map(card).join('')}</div>
 <div class="bl-all"><div class="bl-allh"><h2>All posts</h2><div class="bl-filt">${cats.map((c,i)=>`<button type="button" class="${i?'':'on'}" data-blcat="${c}">${c}</button>`).join('')}</div></div>
 <div class="bl-cols"><span>Title</span><span>Description</span><span>Category</span><span>Date</span></div><div id="bl-list">${P.map(row).join('')}</div></div></section>`};
window.blogPost=function(slug){const p=P.find(x=>x.slug===slug);if(!p)return null;const more=P.filter(x=>x!==p).slice(0,3);
 return `<article class="ar view"><div class="ar-wrap"><a class="ar-back" href="#blog">← Blog</a>${meta(p)}<h1>${p.title}</h1><p class="lede">${p.desc}</p></div>
 <div class="ar-hero">${art(p.art)}</div>
 <div class="ar-wrap" style="padding-top:0"><div class="ar-body">${p.body}</div>
 ${p.cta?`<div class="ar-cta"><div><h3>${p.cta[0]}</h3><p>${p.cta[1]}</p></div><a class="btn b1" href="${p.cta[2]}">${p.cta[3]}</a></div>`:''}
 ${p.src?`<p class="ar-src">Source: <a href="${p.src[1]}" target="_blank" rel="noopener">${p.src[0]}</a>. Summary written by Nurvimó.</p>`:''}</div>
 <section class="ar-next"><h2>More from the blog</h2><div class="bl-cards" style="border:0;padding-top:0">${more.map(card).join('')}</div></section></article>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-blcat]');if(!b)return;const c=b.dataset.blcat;document.querySelectorAll('[data-blcat]').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('#bl-list .bl-row').forEach(r=>r.style.display=(c==='All'||r.dataset.cat===c)?'':'none')});
})();
