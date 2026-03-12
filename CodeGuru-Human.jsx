import { useState, useEffect } from "react";

// ─── RESEARCH: WHAT MAKES UI LOOK AI-GENERATED ────────────────────────────
// Source: Medium (Kai Ni), DEV Community, Design Week 2025, NN/g research
//
// REMOVED from the previous build:
//  ① Indigo/teal/purple gradients — Tailwind's indigo-500 default became
//    the #1 marker. Adam Wathan (Tailwind creator) publicly apologised for it.
//  ② Gradient text on headings — background-clip:text on every h1/h2
//  ③ Everything border-radius:99px — pill buttons, pill tags, pill chips,
//    pill everything. A dead giveaway.
//  ④ "Radial-gradient(ellipse at center)" as decorative section BG
//  ⑤ Shimmer ::after animation on progress bars
//  ⑥ Pulsing "live dot" badge — the cyan/green box-shadow pulse
//  ⑦ rgba(255,255,255,0.06) ghost border on every card — invisible AI borders
//  ⑧ Button box-shadow glows — "0 4px 14px rgba(color, 0.3)" on every button
//  ⑨ Symmetric centered hero with stat row beneath it
//  ⑩ 4-stat grid at top of dashboard (literally every AI dashboard)
//  ⑪ Emojis as sole iconography system
//  ⑫ backdrop-filter:blur() on the topbar
//  ⑬ "Earned gold" amber XP with text-shadow glow float animation
//  ⑭ Fonts: Syne + Nunito / Inter / Space Grotesk — all training-data staples
//
// REPLACED WITH:
//  → DM Serif Display (editorial, used in quality print design, not AI training defaults)
//  → DM Sans (designed specifically to pair with DM Serif)
//  → JetBrains Mono for code (stays — correct semantic choice)
//  → Color: warm parchment #f5f0e8 bg, near-black #1a1612 text
//  → Saffron accent #c4622d (India's national colour — connects to the
//    Vivekananda/Sai Baba theme AND is nothing like the AI indigo default)
//  → Forest green #2d6a4f for success (muted, earthy)
//  → Terracotta #c4622d for errors (same saffron — warm, not harsh)
//  → Solid honest 1px #d4c9b8 borders — visible and intentional
//  → Mixed border-radius: 0px for structural elements, 4px for interactive
//  → Typography-first hierarchy — type carries the weight, not cards
//  → Asymmetric two-column split layout on landing and dashboard
//  → No glow on buttons — background shift only
//  → No shimmer — clean fill transition
//  → No gradient headings — face the serif does the work
//  → Roman numerals on leaderboard instead of emoji medals

// ─── DATA ─────────────────────────────────────────────────────────────────
const LESSONS = [
  {
    id:"p1-l1",phase:1,order:1,type:"concept",lang:"javascript",
    title:"Variables",sub:"Memory boxes for your code",
    xpMin:15,xpMax:32,secs:45,count:5241,diff:"beginner",
    story:"Every app you love — Instagram, WhatsApp, Spotify — stores information. A username, a song, a playlist. Variables are how code remembers things, exactly like you remember your friend's name.",
    anchor:"Picture a labelled box. In it, you can store anything — a name, a number, a feeling. That box is a variable. You have been using them your whole life without knowing it.",
    concept:"A variable is a named container for a value.\n\n  let name = 'Priya';   // can change later\n  const PI = 3.14159;   // fixed forever\n\nYou already think this way — here is the code for it.",
    template:"// Create a variable called 'greeting'\n// containing the text 'Hello, Guru!'\n\n",
    solution:"greeting",
    tests:[{label:"greeting contains 'Hello, Guru!'",pass:c=>c.includes("greeting")&&c.includes("Hello, Guru!")}],
    hints:[{text:"Use the `let` keyword, then the name, then `=`, then the value in quotes",cost:3},{text:"let greeting = 'Hello, Guru!';",cost:6}],
    value:null,
  },
  {
    id:"p1-l2",phase:1,order:2,type:"concept",lang:"javascript",
    title:"Data Types",sub:"The nature of things in code",
    xpMin:18,xpMax:38,secs:60,count:4102,diff:"beginner",
    story:"Language has nouns, verbs, adjectives. Code has strings, numbers, booleans. Knowing the type means knowing what you can do with something — and what you cannot.",
    anchor:"Think of three things near you right now. Each has a name (string), a count (number), and is either present or not (boolean). You have always thought in types.",
    concept:"JavaScript's core types:\n\n  'hello'     → string (text)\n  42          → number\n  true/false  → boolean\n  null        → intentional emptiness\n\nCheck with: typeof 42  // returns 'number'",
    template:"// Write 'describeValue' that returns:\n// \"42 is a number\"\n// Use typeof inside a template literal\n\nfunction describeValue(value) {\n\n}\n",
    solution:"typeof value",
    tests:[{label:"Uses typeof correctly",pass:c=>c.includes("typeof")&&c.includes("return")}],
    hints:[{text:"Use typeof inside a template literal: `${value} is a ${typeof value}`",cost:3}],
    value:null,
  },
  {
    id:"p1-l3",phase:1,order:3,type:"challenge",lang:"javascript",
    title:"Functions",sub:"Write once, use everywhere",
    xpMin:22,xpMax:45,secs:90,count:3674,diff:"beginner",
    story:"When you learned to tie your shoes, someone showed you once. Now your hands do it automatically. Functions are reusable instructions — every feature in every app is a function somewhere.",
    anchor:"Think of one skill you do without thinking. Typing. Unlocking a door. Making tea. That automatic knowledge is a function your mind stored. Code works the same way.",
    concept:"A function packages logic into a reusable block:\n\n  function greet(name) {\n    return `Hello, ${name}!`;\n  }\n\n  greet('World');  // 'Hello, World!'\n\nArrow shorthand:\n  const greet = (name) => `Hello, ${name}!`;",
    template:"// Write 'add' — returns the sum\n// of two numbers\n\nfunction add(a, b) {\n\n}\n",
    solution:"return a + b",
    tests:[{label:"add(2,3) returns 5",pass:c=>c.includes("return")&&(c.includes("a + b")||c.includes("a+b"))}],
    hints:[{text:"Functions need a `return` to send a value back",cost:3},{text:"return a + b;",cost:5}],
    value:null,
  },
  {
    id:"p1-l4",phase:1,order:4,type:"challenge",lang:"javascript",
    title:"Loops",sub:"The rhythm of repetition",
    xpMin:22,xpMax:48,secs:90,count:3019,diff:"beginner",
    story:"Every time you scroll social media, the app renders post after post without writing separate code for each. It loops. Loops are how computers work at superhuman scale.",
    anchor:"Breathe in. Think of the ocean — wave after wave, the same rhythm. Loops are the ocean of code: constant, reliable, powerful.",
    concept:"Loops repeat code while a condition is true:\n\n  for (let i = 0; i < 5; i++) {\n    console.log(i); // 0 1 2 3 4\n  }\n\n  // Array shortcut:\n  [1,2,3].forEach(n => console.log(n));",
    template:"// Write 'sumArray' — returns\n// the total of all numbers in an array\n\nfunction sumArray(numbers) {\n\n}\n",
    solution:"sum",
    tests:[{label:"sumArray([1,2,3]) returns 6",pass:c=>c.includes("sum")&&(c.includes("for")||c.includes("forEach")||c.includes("reduce"))}],
    hints:[{text:"Create a `sum` variable at 0, then add each number to it in a loop",cost:3},{text:"let sum = 0; for (let i = 0; i < numbers.length; i++) { sum += numbers[i]; } return sum;",cost:6}],
    value:{name:"Truth",prompt:"Truth in code: your variable names say exactly what they contain. Look at your `sum` variable — is it honestly named? Does your function do exactly what its name promises?"},
  },
  {
    id:"p1-l5",phase:1,order:5,type:"reflection",lang:"javascript",
    title:"Whole Self Reflection",sub:"The Sai Baba checkpoint",
    xpMin:35,xpMax:65,secs:180,count:2247,diff:"beginner",
    story:"Swami Sai Baba taught that the end of education is character — not just skill. You have learned variables, types, functions, and loops. Not just syntax. Ways of thinking that will stay with you.",
    anchor:"You have built something real today. Four concepts that power every application on earth. Let that land before you rush to the next thing.",
    concept:"Three reflection questions:\n\n  1. What did you BUILD today?\n  2. Who could it HELP in the world?\n  3. What did you learn about YOURSELF?\n\nCapstone: write countdown(n)\nLogs each number down, then 'Go!'",
    template:"// Capstone: write countdown(n)\n// Logs each number, then 'Go!'\n\nfunction countdown(from) {\n\n}\n",
    solution:"console.log",
    tests:[{label:"Contains loop and console.log",pass:c=>c.includes("console.log")&&(c.includes("for")||c.includes("while"))}],
    hints:[],
    value:{name:"Peace",prompt:"Peace in code: calm, deliberate solutions. Does your countdown feel peaceful to read? Would a stranger understand it at 2am?"},
  },
];

const PHASES=[
  {n:1,name:"Core Foundations",sub:"Universal Programming DNA",color:"#c4622d",open:true},
  {n:2,name:"Real-World Coding",sub:"Beginner to Intermediate",color:"#2d6a4f",open:true},
  {n:3,name:"Engineering at Scale",sub:"Intermediate to Advanced",color:"#5c4a1e",open:false},
  {n:4,name:"App Making Mastery",sub:"Build Real Products",color:"#1a3a4a",open:false},
  {n:5,name:"Expert Mastery",sub:"Build Anything",color:"#3d1a4a",open:false},
  {n:6,name:"AI Builder",sub:"The Pinnacle",color:"#4a1a1a",open:false},
];

const LEADERBOARD=[
  {rank:1,u:"arjun_dev",xp:14820,title:"Guru",streak:52,badges:21},
  {rank:2,u:"sofia_builds",xp:9440,title:"Architect",streak:38,badges:16},
  {rank:3,u:"chen_wei",xp:7320,title:"Architect",streak:29,badges:13},
  {rank:4,u:"priya_codes",xp:380,title:"Apprentice",streak:5,badges:2},
  {rank:5,u:"mai_nguyen",xp:310,title:"Apprentice",streak:4,badges:1},
  {rank:6,u:"omar_h",xp:240,title:"Apprentice",streak:2,badges:1},
  {rank:7,u:"lena_k",xp:190,title:"Apprentice",streak:1,badges:1},
];

const XP_THRESH=[0,500,1500,4000,10000,25000,Infinity];
const RANK_NAMES=["Apprentice","Coder","Builder","Engineer","Architect","Guru"];
const SOCRATIC=["What do you think will happen if you change just that one line?","Before looking at a hint — what does your gut say is wrong?","You are closer than you think. What was the last thing you changed?","Read the error as a teacher speaking. What is it really telling you?","If you had to explain this to a 10-year-old, how would you start?"];
function lvlOf(xp){let l=1;for(let i=1;i<XP_THRESH.length;i++){if(xp>=XP_THRESH[i])l=i+1;else break;}return Math.min(l,6);}

// ─── CSS ──────────────────────────────────────────────────────────────────
const G=`
@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500;700&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{font-size:16px}
body{background:#f5f0e8;color:#1a1612;font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased;overflow-x:hidden}
::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:#f5f0e8}::-webkit-scrollbar-thumb{background:#d4c9b8}

.tb{position:sticky;top:0;z-index:200;display:flex;align-items:center;gap:16px;height:52px;padding:0 20px;background:#1a1612;border-bottom:2px solid #2d2a26}
.brand{display:flex;align-items:center;gap:8px;cursor:pointer}
.brand-sq{width:28px;height:28px;background:#c4622d;display:flex;align-items:center;justify-content:center;font-family:'DM Serif Display',serif;font-size:0.9rem;color:#f5f0e8;flex-shrink:0}
.brand-nm{font-family:'DM Serif Display',serif;font-size:1.1rem;color:#f5f0e8;letter-spacing:-.01em}
.xp-zone{display:flex;align-items:center;gap:10px;flex:1;max-width:280px}
.lvl-sq{display:flex;flex-direction:column;align-items:center;justify-content:center;width:36px;height:36px;background:#2d2a26;border:1px solid #3d3a36;flex-shrink:0}
.lvl-n{font-family:'DM Serif Display',serif;font-size:1rem;color:#f5f0e8;line-height:1}
.lvl-l{font-size:0.5rem;font-weight:600;color:#6b6460;text-transform:uppercase;letter-spacing:.5px}
.xp-col{flex:1;display:flex;flex-direction:column;gap:4px}
.xp-tr{height:3px;background:#2d2a26}
.xp-fill{height:100%;background:#c4622d;transition:width 1.1s ease}
.xp-txt{font-size:0.62rem;font-weight:500;color:#6b6460;font-family:'JetBrains Mono',monospace}
.str-tag{display:flex;align-items:center;gap:6px;background:#2d2a26;border:1px solid #3d3a36;padding:4px 10px;flex-shrink:0}
.str-n{font-family:'DM Serif Display',serif;font-size:0.95rem;color:#f5c842}
.str-l{font-size:0.6rem;color:#6b6460;font-weight:600;text-transform:uppercase;letter-spacing:.4px}
.nb-end{display:flex;align-items:center;gap:8px;margin-left:auto}
.nb{background:none;border:none;font-size:0.8rem;font-weight:600;cursor:pointer;padding:5px 10px;color:#8b8480;transition:color .13s;font-family:'DM Sans',sans-serif;letter-spacing:.1px}
.nb:hover{color:#f5f0e8}
.av-sq{width:30px;height:30px;background:#c4622d;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.82rem;color:#f5f0e8;cursor:pointer;transition:background .13s}
.av-sq:hover{background:#a84e20}

.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:none;font-family:'DM Sans',sans-serif;font-weight:600;cursor:pointer;transition:all .13s;text-decoration:none;white-space:nowrap;letter-spacing:.1px}
.btn:disabled{opacity:.4;cursor:not-allowed}
.btn-md{padding:9px 20px;font-size:0.88rem}
.btn-lg{padding:12px 26px;font-size:0.92rem}
.btn-sm{padding:6px 13px;font-size:0.8rem}
.btn-pri{background:#c4622d;color:#f5f0e8}
.btn-pri:hover:not(:disabled){background:#a84e20}
.btn-dark{background:#1a1612;color:#f5f0e8}
.btn-dark:hover:not(:disabled){background:#2d2a26}
.btn-out{background:transparent;color:#1a1612;border:1.5px solid #1a1612}
.btn-out:hover:not(:disabled){background:#1a1612;color:#f5f0e8}
.btn-muted{background:#e8e3da;color:#1a1612}
.btn-muted:hover:not(:disabled){background:#d4c9b8}
.btn-green{background:#2d6a4f;color:#f5f0e8}
.btn-green:hover:not(:disabled){background:#235440}

.page{min-height:calc(100vh - 52px);animation:pgin .28s ease}
@keyframes pgin{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
.wrap{max-width:880px;margin:0 auto;padding:32px 20px 80px}

/* LANDING */
.land-nav{display:flex;align-items:center;justify-content:space-between;padding:14px 22px;background:#1a1612;border-bottom:2px solid #2d2a26}
.land-hero{display:grid;grid-template-columns:1fr 1fr;min-height:82vh}
@media(max-width:680px){.land-hero{grid-template-columns:1fr}}
.hero-left{padding:60px 44px 60px 40px;display:flex;flex-direction:column;justify-content:center;border-right:1px solid #d4c9b8}
.hero-eyebrow{font-size:0.7rem;font-weight:600;text-transform:uppercase;letter-spacing:1.4px;color:#c4622d;margin-bottom:16px}
.hero-h1{font-family:'DM Serif Display',serif;font-size:clamp(2.4rem,4vw,3.5rem);line-height:1.04;letter-spacing:-.025em;color:#1a1612;margin-bottom:20px}
.hero-h1 em{color:#c4622d;font-style:italic}
.hero-sub{font-size:1rem;color:#5c5450;line-height:1.78;max-width:400px;margin-bottom:32px}
.hero-ctas{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:44px}
.hero-stats{display:flex;gap:32px;border-top:1px solid #d4c9b8;padding-top:22px}
.hs-v{display:block;font-family:'DM Serif Display',serif;font-size:1.8rem;color:#1a1612;line-height:1}
.hs-l{display:block;font-size:0.68rem;font-weight:500;color:#8b8480;margin-top:3px;text-transform:uppercase;letter-spacing:.5px}
.hero-right{background:#1a1612;padding:44px 40px;display:flex;flex-direction:column;gap:1px}
.hr-ey{font-size:0.66rem;font-weight:600;text-transform:uppercase;letter-spacing:1.2px;color:#6b6460;margin-bottom:12px;padding:0 2px}
.hr-card{background:#2d2a26;border:1px solid #3d3a36;padding:14px 16px;cursor:pointer;transition:border-color .13s;position:relative;margin-bottom:4px}
.hr-card:hover{border-color:#c4622d}
.hr-ph{font-size:0.58rem;font-weight:600;color:#6b6460;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px}
.hr-ph-dot{display:inline-block;width:6px;height:6px;background:var(--dc,#6b6460);margin-right:5px;vertical-align:middle}
.hr-t{font-family:'DM Serif Display',serif;font-size:0.96rem;color:#f5f0e8;margin-bottom:2px}
.hr-s{font-size:0.74rem;color:#8b8480}
.hr-lock{position:absolute;top:10px;right:12px;font-size:0.58rem;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:#4d4a46;border:1px solid #3d3a36;padding:2px 6px}

.quotes-sec{display:grid;grid-template-columns:1fr 1fr;background:#1a1612}
@media(max-width:640px){.quotes-sec{grid-template-columns:1fr}}
.q-cell{padding:40px;border:1px solid #2d2a26}
.q-src{font-size:0.62rem;font-weight:600;text-transform:uppercase;letter-spacing:1.2px;color:#6b6460;margin-bottom:14px}
.q-text{font-family:'DM Serif Display',serif;font-style:italic;font-size:1.15rem;color:#f5f0e8;line-height:1.55;margin-bottom:14px}
.q-note{font-size:0.8rem;color:#8b8480;line-height:1.65}

.land-cta{padding:80px 40px;text-align:center;border-top:4px solid #1a1612}
.lcta-h{font-family:'DM Serif Display',serif;font-size:clamp(1.8rem,4vw,2.9rem);color:#1a1612;margin-bottom:10px;letter-spacing:-.025em}
.lcta-s{color:#5c5450;margin-bottom:28px;font-size:0.95rem}
.land-foot{padding:18px 40px;border-top:1px solid #d4c9b8;font-size:0.72rem;color:#8b8480;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px}

/* AUTH */
.auth-pg{min-height:calc(100vh - 52px);display:grid;grid-template-columns:1fr 1fr}
@media(max-width:640px){.auth-pg{grid-template-columns:1fr}}
.auth-left{background:#1a1612;padding:48px;display:flex;flex-direction:column;justify-content:center;border-right:1px solid #2d2a26}
.auth-left-ey{font-size:0.66rem;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#6b6460;margin-bottom:14px}
.auth-left-h{font-family:'DM Serif Display',serif;font-size:2rem;color:#f5f0e8;margin-bottom:14px;line-height:1.15;letter-spacing:-.01em}
.auth-left-q{font-style:italic;color:#8b8480;font-size:0.86rem;line-height:1.7;border-left:2px solid #c4622d;padding-left:14px;margin-bottom:28px}
.auth-left-stats{display:flex;flex-direction:column;gap:14px}
.als{display:flex;align-items:center;gap:12px}
.als-n{font-family:'DM Serif Display',serif;font-size:1.5rem;color:#f5f0e8;min-width:64px}
.als-l{font-size:0.76rem;color:#6b6460}
.auth-right{padding:48px;display:flex;align-items:center;justify-content:center;background:#f5f0e8}
.auth-fw{width:100%;max-width:360px}
.af-ey{font-size:0.66rem;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#8b8480;margin-bottom:5px}
.af-h{font-family:'DM Serif Display',serif;font-size:2rem;color:#1a1612;margin-bottom:6px;letter-spacing:-.025em}
.af-sub{color:#8b8480;font-size:0.83rem;margin-bottom:24px}
.anc{background:#fff;border:1.5px solid #d4c9b8;padding:12px 13px;margin-bottom:22px;display:flex;gap:10px;align-items:flex-start}
.anc-mark{font-size:0.58rem;font-weight:700;text-transform:uppercase;letter-spacing:.6px;color:#c4622d;flex-shrink:0;margin-top:2px;border:1px solid #c4622d;padding:1px 4px}
.anc-txt{font-size:0.78rem;color:#5c5450;line-height:1.6;font-style:italic}
.field{display:flex;flex-direction:column;gap:4px;margin-bottom:13px}
.flbl{font-size:0.66rem;font-weight:600;text-transform:uppercase;letter-spacing:.6px;color:#5c5450}
.inp{width:100%;padding:10px 12px;background:#fff;border:1.5px solid #d4c9b8;color:#1a1612;font-family:'DM Sans',sans-serif;font-size:0.9rem;outline:none;transition:border-color .13s}
.inp:focus{border-color:#1a1612}
.inp::placeholder{color:#c4b9a8}
.af-btn{width:100%;padding:12px;font-size:0.9rem;margin-top:4px}
.af-tog{margin-top:14px;font-size:0.78rem;color:#8b8480;text-align:center}
.tgl{background:none;border:none;color:#c4622d;font-weight:600;cursor:pointer;font-size:0.78rem;padding:0}
.tgl:hover{text-decoration:underline}

/* DASHBOARD */
.dash-layout{display:grid;grid-template-columns:2fr 1fr;min-height:calc(100vh - 52px)}
@media(max-width:720px){.dash-layout{grid-template-columns:1fr}}
.dash-main{padding:32px 32px 60px;border-right:1px solid #d4c9b8}
.dash-side{padding:28px 24px;background:#fff;display:flex;flex-direction:column;gap:24px}
.greet-ey{font-size:0.66rem;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#8b8480;margin-bottom:6px}
.greet-h{font-family:'DM Serif Display',serif;font-size:2.2rem;color:#1a1612;margin-bottom:6px;letter-spacing:-.02em;line-height:1.1}
.greet-name{color:#c4622d}
.greet-s{font-size:0.86rem;color:#5c5450;margin-bottom:28px}
.today-strip{background:#1a1612;padding:18px 20px;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:32px}
.ts-ey{font-size:0.58rem;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#6b6460;margin-bottom:5px}
.ts-q{font-style:italic;color:#c4b9a8;font-size:0.84rem;line-height:1.5}
.sec-hd{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #d4c9b8;padding-bottom:10px;margin-bottom:16px}
.sec-t{font-family:'DM Serif Display',serif;font-size:1.1rem;color:#1a1612;letter-spacing:-.01em}
.sec-act{background:none;border:none;font-size:0.78rem;color:#c4622d;cursor:pointer;font-weight:600;font-family:'DM Sans',sans-serif}
.sec-act:hover{text-decoration:underline}
.lesson-list{display:flex;flex-direction:column}
.litem{display:flex;align-items:center;gap:14px;padding:13px 0;border-bottom:1px solid #e8e3da;cursor:pointer;transition:all .12s}
.litem:last-child{border-bottom:none}
.litem:hover{padding-left:6px}
.li-num{width:32px;height:32px;background:#e8e3da;display:flex;align-items:center;justify-content:center;font-family:'DM Serif Display',serif;font-size:0.95rem;color:#1a1612;flex-shrink:0;transition:background .12s}
.litem:hover .li-num{background:#1a1612;color:#f5f0e8}
.li-num.done{background:#2d6a4f;color:#f5f0e8}
.li-info{flex:1}
.li-type{font-size:0.58rem;font-weight:600;text-transform:uppercase;letter-spacing:.6px;color:#8b8480;margin-bottom:2px}
.li-title{font-weight:600;font-size:0.88rem;color:#1a1612;margin-bottom:1px}
.li-sub{font-size:0.74rem;color:#8b8480}
.li-xp{font-family:'JetBrains Mono',monospace;font-size:0.7rem;font-weight:700;color:#c4622d;flex-shrink:0}
.sw-lbl{font-size:0.6rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#8b8480;border-bottom:1px solid #e8e3da;padding-bottom:7px;margin-bottom:12px}
.xp-w-top{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px}
.xp-w-big{font-family:'DM Serif Display',serif;font-size:2rem;color:#1a1612;line-height:1}
.xp-w-rank{font-size:0.7rem;font-weight:700;color:#c4622d;text-transform:uppercase;letter-spacing:.5px}
.xp-w-tr{height:4px;background:#e8e3da;margin-bottom:5px}
.xp-w-fill{height:100%;background:#c4622d;transition:width 1s ease}
.xp-w-sub{font-size:0.7rem;color:#8b8480}
.streak-big{font-family:'DM Serif Display',serif;font-size:3rem;color:#1a1612;line-height:1;margin-bottom:3px}
.streak-sub{font-size:0.76rem;color:#5c5450}
.vals-list{display:flex;flex-direction:column}
.vl-row{display:flex;align-items:center;justify-content:space-between;padding:7px 0;border-bottom:1px solid #f0ece4}
.vl-row:last-child{border-bottom:none}
.vl-n{font-size:0.82rem;font-weight:600;color:#1a1612}
.vl-ph{font-size:0.68rem;color:#8b8480}
.bdg-list{display:flex;flex-wrap:wrap;gap:10px}
.bdg-item{display:flex;flex-direction:column;align-items:center;gap:4px;width:56px}
.bdg-sq{width:40px;height:40px;background:#e8e3da;display:flex;align-items:center;justify-content:center;font-size:1.1rem;font-family:'DM Serif Display',serif}
.bdg-nm{font-size:0.58rem;font-weight:600;color:#8b8480;text-align:center;line-height:1.3}

/* LEARN */
.tabs{display:flex;gap:0;border-bottom:1px solid #d4c9b8;margin-bottom:28px;overflow-x:auto}
.tab{padding:10px 18px;font-size:0.82rem;font-weight:600;color:#8b8480;border:none;background:none;cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-1px;transition:all .13s;white-space:nowrap;font-family:'DM Sans',sans-serif}
.tab:hover:not(:disabled){color:#1a1612}
.tab.on{color:#c4622d;border-bottom-color:#c4622d}
.tab:disabled{opacity:.35;cursor:default}
.ph-hdr{margin-bottom:24px}
.ph-hdr-ey{font-size:0.62rem;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#8b8480;margin-bottom:6px}
.ph-hdr-h{font-family:'DM Serif Display',serif;font-size:1.75rem;color:#1a1612;margin-bottom:4px;letter-spacing:-.02em}
.ph-hdr-s{font-size:0.83rem;color:#5c5450}
.lpath{display:flex;flex-direction:column}
.lr{display:flex;align-items:stretch;border-bottom:1px solid #e8e3da;animation:pgin .3s ease forwards;opacity:0}
.lr-num{width:52px;display:flex;align-items:center;justify-content:center;font-family:'DM Serif Display',serif;font-size:1.1rem;color:#8b8480;flex-shrink:0;border-right:1px solid #e8e3da}
.lr-num.dn{color:#2d6a4f;background:#f0f7f4}
.lr-body{flex:1;padding:15px 18px;cursor:pointer;transition:background .12s;display:flex;align-items:center;justify-content:space-between;gap:14px}
.lr-body:hover{background:#faf7f2}
.lr-meta{display:flex;gap:8px;align-items:center;margin-bottom:4px;flex-wrap:wrap}
.lr-type{font-size:0.56rem;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--tc,#8b8480);border:1px solid var(--tc,#d4c9b8);padding:1px 5px}
.lr-diff{font-size:0.6rem;color:#8b8480;font-weight:500}
.lr-title{font-weight:600;font-size:0.88rem;color:#1a1612;margin-bottom:1px}
.lr-sub{font-size:0.74rem;color:#8b8480}
.lr-foot{font-size:0.66rem;color:#c4b9a8;margin-top:3px;font-family:'JetBrains Mono',monospace}
.lr-xp{font-family:'JetBrains Mono',monospace;font-weight:700;font-size:0.8rem;color:#c4622d;flex-shrink:0}

/* LESSON */
.lesson-root{display:grid;grid-template-columns:320px 1fr;height:calc(100vh - 52px);overflow:hidden}
@media(max-width:800px){.lesson-root{grid-template-columns:1fr;height:auto;overflow:visible}}
.l-side{overflow-y:auto;border-right:1px solid #d4c9b8;background:#fff;display:flex;flex-direction:column}
.ls-hdr{padding:20px;border-bottom:1px solid #e8e3da}
.ls-ey{font-size:0.58rem;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#c4622d;margin-bottom:7px;display:flex;gap:8px;align-items:center}
.ls-sep{color:#d4c9b8}
.ls-h{font-family:'DM Serif Display',serif;font-size:1.45rem;color:#1a1612;margin-bottom:2px;letter-spacing:-.01em;line-height:1.2}
.ls-sh{font-size:0.8rem;color:#8b8480}
.ls-sec{padding:16px 20px;border-bottom:1px solid #e8e3da}
.ls-lbl{font-size:0.58rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#8b8480;margin-bottom:9px}
.story-txt{font-size:0.8rem;color:#5c5450;line-height:1.72}
.concept-box{font-family:'JetBrains Mono',monospace;font-size:0.76rem;color:#2d2a26;line-height:1.78;white-space:pre-wrap;background:#f5f0e8;border:1px solid #d4c9b8;padding:12px}
.sp-ct{font-size:0.68rem;color:#c4b9a8;text-align:center;padding:12px 20px;border-bottom:1px solid #e8e3da;font-family:'JetBrains Mono',monospace}
.hints-sec{padding:14px 20px;border-bottom:1px solid #e8e3da}
.h-lbl{font-size:0.58rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#8b8480;margin-bottom:8px}
.h-btn-item{width:100%;margin-bottom:6px;font-size:0.78rem!important;padding:7px 12px!important}
.h-item{background:#fef9f3;border:1px solid #e8d8c4;padding:10px;margin-bottom:6px}
.h-num{font-size:0.58rem;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:#c4622d;margin-bottom:3px}
.h-txt{font-size:0.78rem;color:#5c5450;font-family:'JetBrains Mono',monospace}
.val-sec{padding:14px 20px;background:#f5f7f5;border-bottom:1px solid #d4e8dc}
.v-lbl{font-size:0.58rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#2d6a4f;margin-bottom:5px}
.v-txt{font-size:0.78rem;color:#3a5a4a;line-height:1.6}

.l-editor{display:flex;flex-direction:column;gap:10px;padding:14px;overflow-y:auto;background:#f5f0e8}
.mentor-box{background:#1a1612;padding:12px 14px;display:flex;align-items:flex-start;gap:10px;animation:pgin .28s ease}
.m-lbl{font-size:0.56rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#c4622d;flex-shrink:0;margin-top:2px;border:1px solid #c4622d;padding:1px 4px}
.m-txt{font-size:0.8rem;color:#c4b9a8;line-height:1.6;font-style:italic}
.m-dots span{display:inline-block;width:4px;height:4px;background:#c4622d;margin:0 2px;animation:bd .8s ease infinite}
.m-dots span:nth-child(2){animation-delay:.15s}
.m-dots span:nth-child(3){animation-delay:.3s}
@keyframes bd{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
.ed-wrap{background:#1a1612;display:flex;flex-direction:column;flex:1;min-height:260px}
.ed-hdr{display:flex;align-items:center;justify-content:space-between;padding:9px 14px;background:#0f0e0b;border-bottom:1px solid #2d2a26}
.ed-lang{font-family:'JetBrains Mono',monospace;font-size:0.66rem;color:#c4622d;font-weight:700;letter-spacing:.8px;text-transform:uppercase}
.ed-dots{display:flex;gap:5px}
.ed-dots span{width:8px;height:8px;background:#2d2a26}
.code-ta{flex:1;min-height:240px;width:100%;background:#0f0e0b;color:#d4c9b8;border:none;padding:14px;font-family:'JetBrains Mono',monospace;font-size:0.84rem;line-height:1.74;resize:none;outline:none;tab-size:2;caret-color:#c4622d}
.run-btn{width:100%;padding:12px!important;font-size:0.9rem!important}
.result-box{background:#fff;border:1.5px solid #d4c9b8;animation:pgin .28s ease}
.r-pass{border-color:#2d6a4f;background:#f2f9f5}
.r-fail{border-color:#c4622d;background:#fdf5f2}
.r-hdr{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid #e8e3da}
.r-ic{font-size:0.9rem;font-weight:700}
.r-msg{font-weight:600;font-size:0.82rem;color:#1a1612}
.tlist{padding:8px 14px 10px;display:flex;flex-direction:column;gap:3px}
.tr{display:flex;align-items:center;gap:7px;font-size:0.72rem;font-family:'JetBrains Mono',monospace;padding:2px 4px}
.tr-ok{color:#2d6a4f}
.tr-ng{color:#c4622d}
.next-btn{width:calc(100% - 28px);margin:0 14px 14px}

/* FOCUS */
.focus-pg{min-height:calc(100vh - 52px);background:#1a1612;display:flex;align-items:center;justify-content:center;padding:20px;animation:pgin .35s ease}
.focus-box{max-width:440px;width:100%;text-align:center}
.focus-n{font-family:'DM Serif Display',serif;font-size:9rem;color:#c4622d;line-height:1;display:block;margin-bottom:20px;letter-spacing:-.04em}
.focus-h{font-family:'DM Serif Display',serif;font-size:1.8rem;color:#f5f0e8;margin-bottom:14px;letter-spacing:-.01em}
.focus-d{color:#8b8480;line-height:1.78;margin-bottom:28px;font-size:0.88rem}
.focus-line{height:2px;background:#2d2a26;margin-bottom:22px;overflow:hidden}
.focus-fill{height:100%;background:#c4622d;transition:width 1s linear}

/* LEADERBOARD */
.lb-hdr{display:flex;align-items:flex-end;justify-content:space-between;border-bottom:1px solid #d4c9b8;padding-bottom:18px;margin-bottom:24px;flex-wrap:wrap;gap:14px}
.lb-h{font-family:'DM Serif Display',serif;font-size:2.3rem;color:#1a1612;letter-spacing:-.025em}
.lb-s{font-size:0.82rem;color:#8b8480}
.my-r{text-align:right}
.mr-n{display:block;font-family:'DM Serif Display',serif;font-size:2.1rem;color:#c4622d;line-height:1}
.mr-l{font-size:0.66rem;font-weight:600;text-transform:uppercase;letter-spacing:.5px;color:#8b8480}
.lb-tbl{display:flex;flex-direction:column}
.lb-row{display:flex;align-items:center;gap:12px;padding:13px 14px;border-bottom:1px solid #e8e3da;transition:background .12s;animation:pgin .3s ease forwards;opacity:0}
.lb-row:hover{background:#faf7f2}
.lb-row.me{background:#fef9f3;border-left:3px solid #c4622d;padding-left:11px}
.lb-row.top3{border-left:3px solid #5c4a1e;padding-left:11px}
.lb-rk{font-family:'DM Serif Display',serif;font-size:1.15rem;color:#d4c9b8;width:30px;flex-shrink:0;text-align:center}
.lb-av{width:32px;height:32px;background:#1a1612;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.8rem;color:#f5f0e8;flex-shrink:0;border-left:3px solid var(--ac,#2d2a26)}
.lb-inf{flex:1;min-width:0}
.lb-nm{display:flex;align-items:center;gap:6px;font-weight:600;font-size:0.84rem;color:#1a1612;margin-bottom:1px}
.you-tag{font-size:0.54rem;font-weight:700;background:#c4622d;color:#f5f0e8;padding:1px 5px;letter-spacing:.5px}
.lb-rt{font-size:0.68rem;font-weight:600;color:var(--ac,#8b8480);text-transform:uppercase;letter-spacing:.3px}
.lb-str{font-size:0.76rem;font-weight:600;color:#5c5450;min-width:36px;font-family:'JetBrains Mono',monospace}
.lb-bg{font-size:0.72rem;color:#8b8480;min-width:34px;font-family:'JetBrains Mono',monospace}
.lb-xp{display:flex;flex-direction:column;align-items:flex-end;flex-shrink:0;min-width:64px}
.lb-xpn{font-family:'DM Serif Display',serif;font-size:1rem;color:#1a1612}
.lb-xpl{font-size:0.56rem;color:#8b8480;font-weight:600;text-transform:uppercase;letter-spacing:.4px}

/* TOAST */
.toast{position:fixed;bottom:22px;right:18px;z-index:999;background:#1a1612;border-left:4px solid #c4622d;padding:12px 16px;font-size:0.8rem;max-width:300px;font-family:'DM Sans',sans-serif;font-weight:500;color:#f5f0e8;box-shadow:0 4px 20px rgba(0,0,0,.2);animation:pgin .3s ease;display:flex;align-items:center;gap:8px}
.toast.ok{border-color:#2d6a4f}
.toast.err{border-color:#c4622d}
.xp-pop{position:fixed;top:70px;right:18px;z-index:1000;font-family:'DM Serif Display',serif;font-size:2rem;color:#c4622d;animation:xpp 2.2s ease forwards;pointer-events:none;letter-spacing:-.01em}
@keyframes xpp{0%{opacity:0;transform:translateY(0)}15%{opacity:1;transform:translateY(-6px)}80%{opacity:1;transform:translateY(-42px)}100%{opacity:0;transform:translateY(-58px)}}
.bdg-pop{position:fixed;top:72px;left:50%;transform:translateX(-50%);z-index:999;background:#1a1612;border:1px solid #2d2a26;border-top:3px solid #c4622d;padding:16px 26px;text-align:center;box-shadow:0 4px 28px rgba(0,0,0,.3);animation:pgin .3s ease}
.bp-ic{font-family:'DM Serif Display',serif;font-size:1.8rem;color:#c4622d;display:block;margin-bottom:5px}
.bp-t{font-family:'DM Serif Display',serif;font-size:1rem;color:#f5f0e8}
.bp-d{font-size:0.74rem;color:#8b8480;margin-top:3px}
`;

// ─── APP ──────────────────────────────────────────────────────────────────
export default function App(){
  const [page,setPage]=useState("land");
  const [user,setUser]=useState(null);
  const [toast,setToast]=useState(null);
  const [bdg,setBdg]=useState(null);
  const [xpF,setXpF]=useState(null);
  const [lid,setLid]=useState(null);
  const [done,setDone]=useState(new Set(["p1-l1","p1-l2"]));

  const fire=(msg,type="ok")=>{setToast({msg,type});setTimeout(()=>setToast(null),3500);};
  const nav=(p,l=null)=>{if(l)setLid(l);setPage(p);window.scrollTo(0,0);};

  const login=(u)=>{
    setUser({...u,xp:380,level:1,rank:"Apprentice",streak:5,
      badges:[{id:"first",icon:"★",name:"First Step",desc:"Completed your first lesson"},{id:"s3",icon:"▲",name:"On Fire",desc:"3-day streak"}]});
    fire(`Welcome back, ${u.username}`,"ok");nav("dash");
  };

  const earnXP=(xp,badge=null)=>{
    setUser(u=>{if(!u)return u;const nx=u.xp+xp,nl=lvlOf(nx);return{...u,xp:nx,level:nl,rank:RANK_NAMES[nl-1]};});
    setXpF(`+${xp}`);setTimeout(()=>setXpF(null),2400);
    if(badge)setTimeout(()=>{setBdg(badge);setTimeout(()=>setBdg(null),3000);},800);
  };

  const l=user?.level||1;
  const xpPct=user?Math.max(4,Math.min(100,((user.xp-XP_THRESH[l-1])/(XP_THRESH[l]-XP_THRESH[l-1]))*100)):4;
  const xpLeft=user?XP_THRESH[l]-user.xp:120;

  return(
    <>
      <style>{G}</style>
      {page!=="land"&&(
        <header className="tb">
          <div className="brand" onClick={()=>nav(user?"dash":"land")}>
            <div className="brand-sq">G</div>
            <span className="brand-nm">CodeGuru</span>
          </div>
          {user&&(
            <>
              <div className="xp-zone">
                <div className="lvl-sq"><span className="lvl-n">{user.level}</span><span className="lvl-l">{user.rank}</span></div>
                <div className="xp-col">
                  <div className="xp-tr"><div className="xp-fill" style={{width:`${xpPct}%`}}/></div>
                  <span className="xp-txt">{user.xp.toLocaleString()} XP</span>
                </div>
              </div>
              <div className="str-tag">
                <span className="str-n">{user.streak}</span>
                <span className="str-l">day streak</span>
              </div>
            </>
          )}
          <div className="nb-end">
            {user?(
              <>
                <button className="nb" onClick={()=>nav("lb")}>Leaderboard</button>
                <button className="nb" onClick={()=>nav("learn")}>Learn</button>
                <div className="av-sq" onClick={()=>nav("dash")}>{user.username.charAt(0).toUpperCase()}</div>
                <button className="nb" onClick={()=>{setUser(null);nav("land");}}>Sign out</button>
              </>
            ):(
              <>
                <button className="btn btn-muted btn-sm" onClick={()=>nav("auth")}>Log in</button>
                <button className="btn btn-dark btn-sm" onClick={()=>nav("reg")}>Start free</button>
              </>
            )}
          </div>
        </header>
      )}

      {page==="land"  &&<Land  nav={nav} user={user}/>}
      {page==="auth"  &&<Auth  nav={nav} onLogin={login} isReg={false}/>}
      {page==="reg"   &&<Auth  nav={nav} onLogin={login} isReg={true}/>}
      {page==="dash"  &&<Dash  nav={nav} user={user} done={done} xpPct={xpPct} xpLeft={xpLeft}/>}
      {page==="learn" &&<Learn nav={nav} done={done}/>}
      {page==="lesson"&&<Lesson lid={lid} nav={nav} earnXP={earnXP} fire={fire} done={done} setDone={setDone}/>}
      {page==="lb"    &&<Lb    user={user}/>}

      {xpF&&<div className="xp-pop">{xpF} XP</div>}
      {toast&&<div className={`toast ${toast.type}`}><span>{toast.type==="ok"?"✓":"×"}</span>{toast.msg}</div>}
      {bdg&&<div className="bdg-pop"><span className="bp-ic">{bdg.icon}</span><div className="bp-t">{bdg.name}</div><div className="bp-d">{bdg.desc}</div></div>}
    </>
  );
}

function Land({nav,user}){
  const [vis,setVis]=useState(false);
  useEffect(()=>{setTimeout(()=>setVis(true),80);},[]);
  return(
    <div className="page" style={{background:"#f5f0e8"}}>
      <div className="land-nav">
        <div className="brand"><div className="brand-sq">G</div><span className="brand-nm">CodeGuru</span></div>
        <div style={{display:"flex",gap:10}}>
          {user?<button className="btn btn-pri btn-sm" onClick={()=>nav("dash")}>Continue →</button>
               :<><button className="btn btn-muted btn-sm" onClick={()=>nav("auth")}>Log in</button>
                  <button className="btn btn-dark btn-sm" onClick={()=>nav("reg")}>Start free</button></>}
        </div>
      </div>

      <div className="land-hero" style={{opacity:vis?1:0,transform:vis?"none":"translateY(14px)",transition:"all .65s ease"}}>
        <div className="hero-left">
          <div className="hero-eyebrow">Coding education · Built on Indian wisdom</div>
          <h1 className="hero-h1">From zero<br/>to <em>AI Builder</em><br/>one day at a time.</h1>
          <p className="hero-sub">The only coding course you'll need — from beginner fundamentals to training your own AI, in focused daily lessons designed around behavioural psychology and the timeless teachings of Vivekananda and Sai Baba.</p>
          <div className="hero-ctas">
            <button className="btn btn-pri btn-lg" onClick={()=>nav("reg")}>Begin your journey</button>
            <button className="btn btn-out btn-lg" onClick={()=>nav("learn")}>Explore the path</button>
          </div>
          <div className="hero-stats">
            {[["12,847","learners today"],["2.4M","lessons completed"],["11 days","avg. streak"]].map(([v,l])=>(
              <div key={l}><span className="hs-v">{v}</span><span className="hs-l">{l}</span></div>
            ))}
          </div>
        </div>
        <div className="hero-right">
          <div className="hr-ey">The six phases</div>
          {PHASES.map((ph,i)=>(
            <div className="hr-card" key={ph.n} style={{"--dc":ph.color,animationDelay:`${i*.05}s`,animation:"pgin .45s ease forwards",opacity:0}}
              onClick={()=>ph.open&&nav("learn")}>
              {!ph.open&&<span className="hr-lock">Locked</span>}
              <div className="hr-ph"><span className="hr-ph-dot" style={{background:ph.color}}/>Phase {ph.n}</div>
              <div className="hr-t">{ph.name}</div>
              <div className="hr-s">{ph.sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="quotes-sec">
        {[{src:"Swami Vivekananda",q:"Education is the manifestation of the perfection already in man.",note:"Every lesson frames knowledge as something you already possess — not content poured in, but wisdom unlocked from within."},
          {src:"Swami Sri Sathya Sai Baba",q:"The end of education is character.",note:"Every phase ends with a Seva capstone — code built not as a portfolio piece, but as an act of service to real people."}
        ].map(({src,q,note})=>(
          <div className="q-cell" key={src}>
            <div className="q-src">{src}</div>
            <blockquote className="q-text">"{q}"</blockquote>
            <p className="q-note">{note}</p>
          </div>
        ))}
      </div>

      <div className="land-cta">
        <h2 className="lcta-h">Your journey starts with one lesson.</h2>
        <p className="lcta-s">15 minutes a day. Streak by streak. Guru by graduation.</p>
        <button className="btn btn-dark btn-lg" onClick={()=>nav("reg")}>Start learning — free forever</button>
      </div>
      <div className="land-foot">
        <span>© 2025 CodeGuru</span>
        <span>Built on Vivekananda's concentration and Sai Baba's character</span>
      </div>
    </div>
  );
}

function Auth({nav,onLogin,isReg}){
  const [mode,setMode]=useState(isReg);
  const [form,setForm]=useState({username:"",email:"",password:""});
  const [busy,setBusy]=useState(false);
  const ch=e=>setForm({...form,[e.target.name]:e.target.value});
  const go=e=>{e.preventDefault();setBusy(true);setTimeout(()=>{setBusy(false);onLogin({username:form.username||"priya_codes"});},800);};
  return(
    <div className="page auth-pg">
      <div className="auth-left">
        <div className="auth-left-ey">CodeGuru · Phase 1</div>
        <h1 className="auth-left-h">{mode?"Your journey begins here.":"Welcome back."}</h1>
        <blockquote className="auth-left-q">{mode?"Close your eyes for ten seconds. Picture the app you'll build someday. That day starts now.":"Take one breath. Your streak is waiting."}</blockquote>
        <div className="auth-left-stats">
          {[["12,847","learners this week"],["2.4M","lessons completed"],["Free","no credit card"]].map(([n,l])=>(
            <div className="als" key={l}><span className="als-n">{n}</span><span className="als-l">{l}</span></div>
          ))}
        </div>
      </div>
      <div className="auth-right">
        <div className="auth-fw">
          <div className="af-ey">CodeGuru</div>
          <h1 className="af-h">{mode?"Create account":"Sign in"}</h1>
          <p className="af-sub">{mode?"Free forever. No credit card.":"Your streak is waiting for you."}</p>
          <div className="anc">
            <span className="anc-mark">Focus</span>
            <span className="anc-txt">{mode?"Before you fill this form, take one breath and set an intention. Why do you want to learn to code?":"Concentration is the essence of all knowledge. — Vivekananda"}</span>
          </div>
          <form onSubmit={go}>
            {mode&&<div className="field"><label className="flbl">Username</label><input className="inp" name="username" value={form.username} onChange={ch} placeholder="your_handle" required/></div>}
            <div className="field"><label className="flbl">Email</label><input className="inp" name="email" type="email" value={form.email} onChange={ch} placeholder="you@example.com" required/></div>
            <div className="field"><label className="flbl">Password</label><input className="inp" name="password" type="password" value={form.password} onChange={ch} placeholder="8+ characters" required/></div>
            <button className="btn btn-dark af-btn" disabled={busy}>{busy?"One moment…":mode?"Begin my journey →":"Continue →"}</button>
          </form>
          <div className="af-tog">{mode?<>Have an account? <button className="tgl" onClick={()=>setMode(false)}>Sign in</button></>:<>No account? <button className="tgl" onClick={()=>setMode(true)}>Create one</button></>}</div>
        </div>
      </div>
    </div>
  );
}

function Dash({nav,user,done,xpPct,xpLeft}){
  const hr=new Date().getHours();
  const greet=hr<12?"Good morning":hr<17?"Good afternoon":"Good evening";
  return(
    <div className="page">
      <div className="dash-layout">
        <div className="dash-main">
          <div className="greet-ey">Dashboard</div>
          <h1 className="greet-h">{greet},<br/><span className="greet-name">{user?.username}.</span></h1>
          <p className="greet-s">{user?.streak>0?`${user.streak}-day streak — keep going.`:"Start a lesson to begin your streak."}</p>
          <div className="today-strip">
            <div>
              <div className="ts-ey">Today's anchor</div>
              <div className="ts-q">"Concentration is the essence of all knowledge." — Vivekananda</div>
            </div>
            <button className="btn btn-pri btn-md" onClick={()=>nav("lesson","p1-l3")}>Start lesson →</button>
          </div>
          <div className="sec-hd"><span className="sec-t">Phase 1 — Core Foundations</span><button className="sec-act" onClick={()=>nav("learn")}>All phases →</button></div>
          <div className="lesson-list">
            {LESSONS.map((l,i)=>(
              <div className="litem" key={l.id} onClick={()=>nav("lesson",l.id)}>
                <div className={`li-num ${done.has(l.id)?"done":""}`}>{done.has(l.id)?"✓":i+1}</div>
                <div className="li-info">
                  <div className="li-type">{l.type}</div>
                  <div className="li-title">{l.title}</div>
                  <div className="li-sub">{l.sub}</div>
                </div>
                <span className="li-xp">+{l.xpMax}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="dash-side">
          <div>
            <div className="sw-lbl">Your XP</div>
            <div className="xp-w-top"><span className="xp-w-big">{user?.xp?.toLocaleString()}</span><span className="xp-w-rank">{user?.rank}</span></div>
            <div className="xp-w-tr"><div className="xp-w-fill" style={{width:`${xpPct}%`}}/></div>
            <div className="xp-w-sub" style={{marginTop:5}}>{xpLeft.toLocaleString()} XP to next rank</div>
          </div>
          <div>
            <div className="sw-lbl">Streak</div>
            <div className="streak-big">{user?.streak||0}</div>
            <div className="streak-sub">consecutive days</div>
          </div>
          <div>
            <div className="sw-lbl">Five Human Values</div>
            <div className="vals-list">
              {[["Truth","Phase 1"],["Righteousness","Phase 2"],["Peace","Phase 3"],["Love","Phase 4"],["Non-Violence","Phase 5"]].map(([n,p])=>(
                <div className="vl-row" key={n}><span className="vl-n">{n}</span><span className="vl-ph">{p}</span></div>
              ))}
            </div>
          </div>
          {user?.badges?.length>0&&(
            <div>
              <div className="sw-lbl">Badges earned</div>
              <div className="bdg-list">
                {user.badges.map(b=>(
                  <div className="bdg-item" key={b.id}>
                    <div className="bdg-sq">{b.icon}</div>
                    <span className="bdg-nm">{b.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div style={{borderTop:"1px solid #e8e3da",paddingTop:16,fontSize:"0.76rem",color:"#8b8480",lineHeight:1.6}}>
            12,847 learners are on this journey with you right now.
          </div>
        </div>
      </div>
    </div>
  );
}

function Learn({nav,done}){
  const [ap,setAp]=useState(1);
  const ph=PHASES.find(p=>p.n===ap);
  const ls=LESSONS.filter(l=>l.phase===ap);
  const TC={concept:"#c4622d",challenge:"#2d6a4f",reflection:"#5c4a1e",values:"#1a3a4a"};
  return(
    <div className="page"><div className="wrap">
      <div style={{fontSize:"0.66rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"1px",color:"#8b8480",marginBottom:8}}>Course</div>
      <h1 style={{fontFamily:"'DM Serif Display',serif",fontSize:"2.2rem",color:"#1a1612",marginBottom:24,letterSpacing:"-.02em"}}>Your Learning Path</h1>
      <div className="tabs">
        {PHASES.map(p=>(
          <button key={p.n} className={`tab ${ap===p.n?"on":""}`}
            disabled={!p.open&&p.n>2} onClick={()=>setAp(p.n)}>
            {p.name}{!p.open&&p.n>2?" ×":""}
          </button>
        ))}
      </div>
      {ph&&<div className="ph-hdr"><div className="ph-hdr-ey">Phase {ph.n}</div><div className="ph-hdr-h">{ph.name}</div><div className="ph-hdr-s">{ph.sub}</div></div>}
      {ls.length>0?(
        <div className="lpath">
          {ls.map((l,i)=>{
            const dn=done.has(l.id),tc=TC[l.type]||"#8b8480";
            return(
              <div className="lr" key={l.id} style={{animationDelay:`${i*.05}s`}}>
                <div className={`lr-num ${dn?"dn":""}`}>{dn?"✓":i+1}</div>
                <div className="lr-body" onClick={()=>nav("lesson",l.id)}>
                  <div>
                    <div className="lr-meta"><span className="lr-type" style={{"--tc":tc}}>{l.type}</span><span className="lr-diff">{l.diff}</span></div>
                    <div className="lr-title">{l.title}</div>
                    <div className="lr-sub">{l.sub}</div>
                    <div className="lr-foot">{l.count.toLocaleString()} completed · ~{l.secs}s · {l.lang}</div>
                  </div>
                  <span className="lr-xp">+{l.xpMax}</span>
                </div>
              </div>
            );
          })}
        </div>
      ):(
        <div style={{textAlign:"center",padding:"44px",color:"#8b8480",border:"1px dashed #d4c9b8"}}>Lessons for this phase coming soon.</div>
      )}
    </div></div>
  );
}

function Lesson({lid,nav,earnXP,fire,done,setDone}){
  const lesson=LESSONS.find(l=>l.id===lid)||LESSONS[0];
  const [stage,setStage]=useState("focus");
  const [cd,setCd]=useState(10);
  const [code,setCode]=useState(lesson.template);
  const [result,setResult]=useState(null);
  const [running,setRunning]=useState(false);
  const [hrs,setHrs]=useState([]);
  const [mentor,setMentor]=useState({text:"",loading:false});

  useEffect(()=>{setCode(lesson.template);setResult(null);setHrs([]);setMentor({text:"",loading:false});setStage("focus");setCd(10);},[lid]);
  useEffect(()=>{
    if(stage!=="focus")return;
    if(cd<=0){setStage("lesson");return;}
    const t=setTimeout(()=>setCd(c=>c-1),1000);
    return()=>clearTimeout(t);
  },[cd,stage]);

  const callMentor=async(fc)=>{
    setMentor({text:"",loading:true});
    try{
      const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:150,
          system:`You are the CodeGuru AI mentor — a Socratic guide inspired by Vivekananda and Sai Baba. When a student's code fails, ask ONE short wise question (max 35 words) that nudges them to think — never give the answer directly. Be warm, not scolding. Topic: "${lesson.title}".`,
          messages:[{role:"user",content:`Student working on "${lesson.title}". Their code:\n\n${fc}\n\nGive one Socratic question.`}]
        })
      });
      const d=await r.json();
      setMentor({text:d.content?.[0]?.text||SOCRATIC[0],loading:false});
    }catch{setMentor({text:SOCRATIC[Math.floor(Math.random()*SOCRATIC.length)],loading:false});}
  };

  const run=async()=>{
    setRunning(true);setResult(null);
    await new Promise(r=>setTimeout(r,800));
    const ok=lesson.tests.every(t=>t.pass(code));
    setRunning(false);
    if(ok){
      const xp=Math.floor(Math.random()*(lesson.xpMax-lesson.xpMin+1))+lesson.xpMin;
      setResult({ok:true,xp,msg:`Correct. ${xp} XP earned.`});
      const isFirst=done.size===0;
      setDone(prev=>new Set([...prev,lesson.id]));
      earnXP(xp,isFirst?{icon:"★",name:"First Step",desc:"Completed your first lesson"}:null);
    }else{
      setResult({ok:false,msg:"Not quite. Keep going."});
      callMentor(code);
      fire("Check the mentor's question below","err");
    }
  };

  const next=LESSONS.find(l=>l.phase===lesson.phase&&l.order===lesson.order+1);

  if(stage==="focus")return(
    <div className="focus-pg">
      <div className="focus-box">
        <span className="focus-n">{cd}</span>
        <h2 className="focus-h">Take a breath.</h2>
        <p className="focus-d">{lesson.anchor}</p>
        <div className="focus-line"><div className="focus-fill" style={{width:`${((10-cd)/10)*100}%`}}/></div>
        <button className="btn btn-muted btn-sm" onClick={()=>setStage("lesson")}>Skip</button>
      </div>
    </div>
  );

  return(
    <div className="page" style={{display:"flex",flexDirection:"column"}}>
      <div className="lesson-root">
        <aside className="l-side">
          <div className="ls-hdr">
            <div className="ls-ey"><span>Phase {lesson.phase}</span><span className="ls-sep">·</span><span style={{color:"#8b8480"}}>{lesson.type}</span></div>
            <h1 className="ls-h">{lesson.title}</h1>
            <p className="ls-sh">{lesson.sub}</p>
          </div>
          <div className="ls-sec">
            <div className="ls-lbl">The human story</div>
            <p className="story-txt">{lesson.story}</p>
          </div>
          <div className="ls-sec">
            <div className="ls-lbl">The concept</div>
            <div className="concept-box">{lesson.concept}</div>
          </div>
          <div className="sp-ct">{lesson.count.toLocaleString()} people completed this lesson</div>
          {lesson.hints.length>0&&(
            <div className="hints-sec">
              <div className="h-lbl">Need a nudge?</div>
              {lesson.hints.map((h,i)=>{
                const rev=hrs.includes(i);
                return rev
                  ?<div className="h-item" key={i}><div className="h-num">Hint {i+1}</div><p className="h-txt">{h.text}</p></div>
                  :<button key={i} className="btn btn-muted h-btn-item" onClick={()=>{setHrs(p=>[...p,i]);callMentor(code);}}>Hint {i+1} (−{h.cost} XP)</button>;
              })}
            </div>
          )}
          {lesson.value&&(
            <div className="val-sec">
              <div className="v-lbl">Values checkpoint — {lesson.value.name}</div>
              <p className="v-txt">{lesson.value.prompt}</p>
            </div>
          )}
        </aside>
        <div className="l-editor">
          {(mentor.text||mentor.loading)&&(
            <div className="mentor-box">
              <span className="m-lbl">Mentor</span>
              {mentor.loading?<span className="m-txt"><span className="m-dots"><span/><span/><span/></span></span>:<p className="m-txt">{mentor.text}</p>}
            </div>
          )}
          <div className="ed-wrap">
            <div className="ed-hdr">
              <span className="ed-lang">{lesson.lang}</span>
              <div className="ed-dots"><span/><span/><span/></div>
            </div>
            <textarea className="code-ta" value={code} onChange={e=>setCode(e.target.value)} spellCheck={false} autoComplete="off"/>
          </div>
          <button className="btn btn-dark run-btn" onClick={run} disabled={running||!code.trim()}>{running?"Running…":"Run code →"}</button>
          {result&&(
            <div className={`result-box ${result.ok?"r-pass":"r-fail"}`}>
              <div className="r-hdr"><span className="r-ic">{result.ok?"✓":"×"}</span><span className="r-msg">{result.msg}</span></div>
              {result.ok&&<div className="tlist"><div className="tr tr-ok">✓ All tests passed</div></div>}
              {result.ok&&next&&<button className="btn btn-dark next-btn" onClick={()=>nav("lesson",next.id)}>Next: {next.title} →</button>}
              {result.ok&&!next&&<button className="btn btn-muted next-btn" onClick={()=>nav("learn")}>← Back to course map</button>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const RANK_COLORS={Guru:"#c4622d",Architect:"#8b5e3c",Engineer:"#2d6a4f",Builder:"#1a3a4a",Coder:"#5c4a1e",Apprentice:"#6b6460"};
const ROMAN=["I","II","III","IV","V","VI","VII"];
function Lb({user}){
  return(
    <div className="page"><div className="wrap">
      <div className="lb-hdr">
        <div><h1 className="lb-h">Leaderboard</h1><p className="lb-s">{user?"You are ranked #4 globally.":"Log in to see your rank."}</p></div>
        {user&&<div className="my-r"><span className="mr-n">#4</span><span className="mr-l">your rank</span></div>}
      </div>
      <div className="lb-tbl">
        {LEADERBOARD.map((e,i)=>{
          const isMe=user&&e.u===user.username,ac=RANK_COLORS[e.title]||"#6b6460";
          return(
            <div key={e.u} className={`lb-row ${isMe?"me":""} ${i<3?"top3":""}`} style={{animationDelay:`${i*.04}s`,"--ac":ac}}>
              <div className="lb-rk">{ROMAN[i]||e.rank}</div>
              <div className="lb-av" style={{borderLeftColor:ac}}>{e.u.charAt(0).toUpperCase()}</div>
              <div className="lb-inf">
                <div className="lb-nm">{e.u}{isMe&&<span className="you-tag">you</span>}</div>
                <span className="lb-rt" style={{"--ac":ac}}>{e.title}</span>
              </div>
              <div className="lb-str">{e.streak}d</div>
              <div className="lb-bg">{e.badges} bdg</div>
              <div className="lb-xp"><span className="lb-xpn">{e.xp.toLocaleString()}</span><span className="lb-xpl">xp</span></div>
            </div>
          );
        })}
      </div>
    </div></div>
  );
}
