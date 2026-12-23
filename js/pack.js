/* Story Lab: the SUBJECT PACK (runtime part). Everything subject-dependent that the engine needs lives here.
   The engine files (core, brain, engine, art, sfx, simlib, toykit) must never name a subject, a cast member or a world.
   Full format: references/pack-format.md in the story-lab skill. Subject: Coding and computational thinking. */
window.PACK={
  /* ---- identity ---- */
  subject:'Coding and computational thinking',
  syllabus:'A first look at the ideas behind Cambridge IGCSE Computer Science 0478 and O Level 2210, for ages 8 to 12 (foundation ideas only, not exam preparation)',
  title:'Coding',                         /* browser tab + og title (index.html <title> must match) */
  sign:['Gearwick Lane','Coding'],        /* the wooden sign on the home screen: small line, big line */
  keyPrefix:'codingLab_',                 /* NEVER change after publishing */
  voiceLang:'en-GB',
  wordsLabel:'coding words',
  openWorlds:true,                        /* every world's first chapter is open from the start */

  /* ---- the cast (Gearwick Lane). bilal, gulnar, shelby, nadir and zeba are GUESTS: not on PACK.stage, they join chapters via episode.guest / beat who. ---- */
  cast:{
    hana:{name:'Tinker Hana',art:'hana',color:'#f0c987',voice:[175,.3],hold:'screwdriver'},
    kip:{name:'Kip',art:'kip',color:'#a6e0a0',voice:[420,.45],hold:'mango'},
    mina:{name:'Mina',art:'mina',color:'#8fd8d2',voice:[320,.35],hold:'notebook'},
    bolt:{name:'Bolt',art:'bolt',color:'#c9d6e6',voice:[640,.28],small:true,sfx:'pop'},
    bilal:{name:'Baker Bilal',art:'bilal',color:'#ffe0b0',voice:[190,.4]},
    gulnar:{name:'Gardener Gulnar',art:'gulnar',color:'#cfeab0',voice:[280,.35]},
    shelby:{name:'Ms Shelby',art:'shelby',color:'#e6d4f2',voice:[300,.3]},
    nadir:{name:'Postmaster Nadir',art:'nadir',color:'#f2c9a0',voice:[160,.4]},
    zeba:{name:'Auntie Zeba',art:'zeba',color:'#f7c6d0',voice:[270,.35]},
    narrator:{name:'The story',color:'#e8dcc8',voice:[230,.2]}
  },
  roles:{teacher:'hana',asker:'kip',pupil:'bolt',riddler:'mina'},
  avatars:['kip','mina','bolt'],          /* buddies on the "Who is exploring?" screen */
  stage:{people:{kip:[290,.86],hana:[395,.98],mina:[500,.86]},small:{bolt:[558,332,.45]}},   /* all inside x 226..574: that is all a tall phone shows */
  scene:'workshop',                       /* the home scene; chapters and beats move elsewhere with scene:'bakery' etc. */

  /* ---- worlds: one crate each on the bench ---- */
  worlds:[
    {id:'steps',name:'Bolt Wakes Up',prop:'steps',serial:'The Case of the Literal Robot'},
    {id:'loops',name:'The Clockwork Garden',prop:'loops',serial:'The Case of the Runaway Sprinklers'},
    {id:'data',name:'The Library of Boxes',prop:'data',serial:'The Case of the Muddled Shelves'},
    {id:'machine',name:'Inside the Machine',prop:'machine',serial:'The Case of the Lost Parcel'},
    {id:'safe',name:'The Tea Café',prop:'safe',serial:'The Case of the Too-Good-To-Be-True Prize'}
  ],

  /* ---- words the engine says (in the cast's voice) ---- */
  text:{
    greets:['Welcome back, {name}! Mind the springs on the floor. Bolt is still loose.','Ah, {name}! The kettle is on and there is a puzzle on the bench.','Bolt has been waiting by the door all morning. He did exactly what I told him. Do not ask.'],
    soon:['That crate is still bolted shut.','Not ready yet. Bolt is sitting on the plans. Very literally.'],
    riddleCrate:'Mina’s Riddles',
    riddleIntro:['Mina blocks the door with her notebook. Riddle first. Story after.','Mina taps her pencil on the door. “Riddle me this, and then you may pass.”'],
    riddleOpen:'Mina flips her notebook open. Riddle me this!',
    riddleDone:'Mina nods. “I knew you would get that one. I knew.”',
    riddleStep:'Mina steps aside. The story can begin!',
    confHint:'Good coders always say how sure they are.',
    turnIntro:'Your Turn to Play! Choose, then tell me how sure you are.',
    gadgetTitle:'A new gadget for the workshop wall!',
    gadgetBtn:'Hang it on the wall ➤',
    askWho:'a grown-up'
  },

  /* ---- no home-language helper in this app ---- */
  helper:null,

  /* ---- the grown-ups page ---- */
  grownups:{note:'Coding is a first look at how computers think: giving exact instructions, loops and decisions, data, how a computer works inside, and staying safe online. Children play with small toys that run only the fixed blocks and pseudocode we built, so nothing a child does can run arbitrary code. It uses plain-language ideas first, and the Cambridge-style pseudocode appears gradually. It follows the topic areas of Cambridge IGCSE Computer Science 0478 and O Level 2210 at a child-sized, foundation level; it is not exam preparation. There are no accounts, no timers and no speed scores, and nothing leaves the device.',links:[{href:'/learnwithfamza/',text:'Learn with Famza'}]},

  /* ---- a button on the home bench & welcome screen back to the family hub ---- */
  homeLink:{text:'🦉 Learn with Famza',href:'/learnwithfamza/coding/'},

  /* ---- the ready check before a 12+ chapter: this app has no 12+ chapters, so it is never shown ---- */

  /* ---- toy types this subject uses (the checker fails an episode that uses another one) ---- */
  toyTypes:['canvas','sort','robot','code','cards','bits','order']
};
