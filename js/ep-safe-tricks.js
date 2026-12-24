/* Coding, World 5 "The Tea Café", chapter 23 (room 5.2): Real or Trick? Solves the Case of the Too-Good-To-Be-True Prize.
   Spotting phishing and scams, logos and links, strangers online, telling a grown-up (0478 6, light). Toy: a sort board (Fine / Trick) with 9 messages: 4 fine, 5 trick. */
(function(){
PL.word({id:'phishing',w:'phishing',say:'FISH-ing',room:'5.2',
  mean:'A trick message that pretends to be from someone you trust. It tries to get you to share secrets or click a bad link.',
  ex:'The golden robot prize message was phishing: it pretended to be a prize.',
  root:'It sounds like “fishing”, and it works the same way. The sender uses tempting bait, such as a prize, and waits to see who takes it.',
  formal:'Phishing is a type of fraud. Messages pretend to come from a trusted source, to trick people into giving away private information or visiting harmful sites.'});
PL.word({id:'scam',w:'scam',say:'SKAM',room:'5.2',
  mean:'A trick to cheat people out of money, things or secrets. A prize you did not enter for is often a scam.',
  ex:'Zeba said a free golden robot was a scam, and Kip put down his mango.',
  root:'Nobody is sure where the word comes from. People have used it for a trick or a cheat for more than 50 years.',
  formal:'A scam is a dishonest scheme designed to cheat someone out of money, goods or personal information.'});

NEXT.concept({id:'trick-spot',name:'Spot a trick message',world:'safe',room:'5.2',
  sum:'Trick messages often offer a prize that is too good to be true, tell you to hurry, or ask for secrets. Stop and think when you see these signs.',
  dinner:'Which signs made the golden robot message look like a trick?',
  home:'Write six made-up messages on cards, three fine and three tricks. Ask someone to sort them and say which signs they spotted.'});
NEXT.concept({id:'trick-link',name:'Check the link and the logo',world:'safe',room:'5.2',
  sum:'A logo can be copied, so it does not prove a message is real. Look at the web address. Odd spelling is a warning, but good spelling is not proof. If you are not sure, do not click. Ask a grown-up to check with the shop.',
  dinner:'If a message has a shop’s picture on it, how can you check it is really from the shop?',
  home:'Write two made-up web addresses on paper, www.tea-cafe.example and www.tea-kafe.example. Spot which one is spelt wrong.'});
NEXT.concept({id:'trick-tell',name:'Tell a grown-up',world:'safe',room:'5.2',
  sum:'If a message feels wrong, do not answer it, and do not delete it yet. Show it to a grown-up. They may keep it, report it or block the sender. If you already clicked, you can still tell a grown-up, and no one is in trouble.',
  dinner:'Who would you tell if a message felt strange, and what would you say?',
  home:'Practise saying to a grown-up: “I got a message and it feels strange.” Take turns being the child and the grown-up.'});

NEXT.misc({id:'m-trick-official',c:'trick-link',
  kid:'Tricksters can copy logos easily, so a logo does not prove a message is real. Check the address, and ask a grown-up.',
  parent:'Your child may trust a message because it looks official.',
  talk:'Ask: how easy is it to draw a copy of a shop’s logo?'});
NEXT.misc({id:'m-trick-hurry',c:'trick-spot',
  kid:'It is easy to think a message that says hurry is important. Hurry is a trick to stop you thinking. Real messages can wait while you ask a grown-up.',
  parent:'Your child may think a message with a deadline must be urgent and true.',
  talk:'Ask: why might a trickster want you to hurry?'});
NEXT.misc({id:'m-trick-friendlyStranger',c:'trick-spot',
  kid:'Picture a friendly name on a screen: you cannot know who is really typing. Never meet someone you only know online, and tell a grown-up.',
  parent:'Your child may think a kind-sounding online stranger is safe.',
  talk:'Ask: how can you know who is really typing the words on the other side?'});
NEXT.misc({id:'m-trick-tooLate',c:'trick-tell',
  kid:'You are not alone if you want to hide a click. Do not hide it. Tell a grown-up straight away. Anyone can click a trick message by mistake, and you are not in trouble.',
  parent:'Your child may feel afraid of blame and hide a mistake.',
  talk:'Ask: what would you do if you clicked something by mistake, and what would I say?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#f0c779" stroke="#8a5a2a" stroke-width="4"/><text x="50" y="62" font-size="26" font-weight="800" text-anchor="middle" fill="#5b3a17">'+txt+'</text></svg>';}

NEXT.episode({
  id:'safe-tricks',title:'Real or Trick?',world:'safe',room:'5.2',age:'8+',scene:'cafe',sky:'night',guest:'zeba',
  concepts:['trick-spot','trick-link','trick-tell'],words:['phishing','scam'],

  hook:[
    {who:'narrator',scene:'cafe',say:'Under the gold letters, smaller words blink: Send your {{password}} and address in ONE minute! A tiny cup logo shines in the corner.'},
    {who:'kip',face:'cheer',say:'A GOLDEN ROBOT! Bolt, you would have a brother! My finger is already over the Send button, and it is shaking.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Brother detected. I will help Kip send it. Doing exactly that.'},
    {who:'zeba',face:'think',say:'Hmm, let us check that first. Nobody has pressed anything, and nobody is in trouble. Let us look at it together, like detectives.'},
    {who:'mina',face:'smug',say:'Kip never entered a prize draw. So how did he win? I knew that. One point to me.'},
    {who:'kip',face:'think',say:'But why would anyone send a fake prize? What do they want? Is a prize not a prize?'},
    {who:'hana',face:'think',say:'And how could you tell a real message from a trick one? Zeba, do you have more messages?'},
    {who:'narrator',say:'Zeba tips her message basket onto the table. Nine messages slide out, some fine and some not.'},
    {who:'hana',face:'happy',say:'We will sort them. First, a guess about the golden robot.'}
  ],

  predict:{q:'The message says you won a golden robot, and you must send your password in one minute. Real prize, or a trick?',c:'trick-spot',truth:'trick',opts:[
    {k:'trick',label:'A trick',icon:icon('TRICK')},
    {k:'logo',label:'Real: it has the café logo',icon:icon('LOGO'),m:'m-trick-official'},
    {k:'hurry',label:'Real: it says hurry, so it matters',icon:icon('HURRY'),m:'m-trick-hurry'}]},

  toyTip:'Tap a message, then tap the box it belongs in. A wrong box bounces it back with a clue.',

  toy:{type:'sort',prompt:'Is this message fine to read, or a trick?',
    bins:[{id:'fine',label:'Fine: safe to read'},{id:'trick',label:'Trick: tell a grown-up'}],
    items:[
      {t:'Receipt: 2 teas, 1 cake',bin:'fine',hint:'It only says what you bought. It asks for nothing secret.'},
      {t:'Bilal: your cake is ready',bin:'fine',hint:'A person you know, with an ordinary message. Nothing is asked.'},
      {t:'Hana: bring the spanners',bin:'fine',hint:'Someone you know, asking for something ordinary. No secrets.'},
      {t:'Zeba’s menu: today’s cakes',bin:'fine',hint:'Just a list of cakes. It asks you for nothing.'},
      {t:'Win a golden robot, free!',bin:'trick',hint:'You never entered, and it wants your password. Too good to be true.'},
      {t:'Hurry or lose your account',bin:'trick',hint:'Hurry is a trick to stop you thinking. Real messages can wait.',m:'m-trick-hurry'},
      {t:'Cup logo: click to check',bin:'trick',hint:'A logo is only a picture, and anyone can copy it. Check the address instead.',m:'m-trick-official'},
      {t:'Link: www.tea-kafe.example',bin:'trick',hint:'The café’s address is tea-cafe. This one has a k. A spelling slip is a warning.'},
      {t:'New friend: let us meet!',bin:'trick',hint:'You cannot know who is typing. Never meet someone you only know online.',m:'m-trick-friendlyStranger'}
    ]},

  reveal:[
    {who:'hana',face:'happy',say:function(E){var L=E.last||{},w=L.wrong||0;return (E.pred==='trick'?'You guessed a trick. Right!':E.pred==='logo'?'You guessed it was real because of the logo. Fair, because it looked neat. But a logo is only a picture.':'You guessed it was real because it said hurry. Fair, because hurry sounds important. But hurry is part of the trick.')+' All 9 messages are sorted'+(w?', after '+w+(w===1?' bounce.':' bounces.'):' with no bounces at all!');}},
    {who:'hana',face:'think',say:'Five of the nine were tricks. Each trick had a sign: a prize you never entered, a hurry, a copied logo, an odd link, or a stranger who wants to meet.'},
    {who:'kip',face:'think',say:'But why does a trickster say hurry?'},
    {who:'zeba',face:'think',say:'So you will not stop to think or ask. A real message can wait while you ask a grown-up. A trick cannot wait.'},
    {who:'mina',face:'worry',say:'The cup logo looked perfect, though. It had the cup and the steam and everything.'},
    {who:'zeba',face:'happy',say:'A logo is only a picture, and anyone can copy a picture. Look at the web address instead. This {{url}} says tea-kafe, but ours says tea-cafe.'},
    {who:'kip',face:'think',say:'And the new friend who wants to meet me? He sounded so nice!'},
    {who:'hana',face:'think',say:'You cannot know who is really typing. A kind voice online can belong to anyone. So never meet someone you only know online. Tell a grown-up.'},
    {who:'hana',face:'wow',say:'The golden robot message is {{phishing}}. It works like fishing: a tempting prize is the bait, and the sender waits to see who bites.'},
    {who:'zeba',face:'happy',say:'Phishing is one kind of {{scam}}. A scam is a trick to cheat people out of money, things or secrets.'},
    {who:'kip',face:'worry',say:'I nearly bit. Am I in trouble?'},
    {who:'zeba',face:'happy',say:'No, my dear. Nobody is. Even if you had pressed Send, you could tell a grown-up straight away, and we would fix it together.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Passwords sent: zero. Doing exactly that.'},
    {who:'narrator',fx:'tada',say:'Case solved! The prize message was never a prize. It was a phishing trick, and now everyone can spot it.'}
  ],

  why:[
    {q:'But WHY can a trick message not wait?',a:'A trickster wants you to act before you think. If you stop and ask a grown-up, the trick falls apart. A real message does not mind waiting.'},
    {q:'But WHY does a logo not prove a message is real?',a:'A logo is only a picture, and anyone can copy a picture. So check the web address for odd spelling, and ask a grown-up.'},
    {q:'But WHY tell a grown-up even after you clicked?',a:'Anyone can click a trick by mistake. A grown-up can help you fix it quickly, and nobody is in trouble. Hiding it only gives the trick more time.'}
  ],

  turn:[
    {type:'teach',c:'trick-spot',q:'Kip says: “The message said hurry, so it must be important. I should be quick!” What do we teach him?',
      opts:['Hurry is a trick: stop and ask a grown-up',{t:'He is right: hurry means it is important',m:'m-trick-hurry'},{t:'Fast is fine if the logo looks right',m:'m-trick-official'}],a:0,
      hint:'Why might a trickster want you to be quick?',
      why:'Hurry is a trick to stop you thinking. A real message can wait while you ask a grown-up. A neat logo does not make it safe either.'},
    {type:'fill',c:'trick-link',uses:['url'],q:'Before you click a link, look at the web ___ for odd spelling, such as tea-kafe.',
      bank:['address',{t:'logo',m:'m-trick-official'},'colour'],a:'address',
      why:'The web address, called a URL, is where a link really goes. A logo can be copied, so it proves nothing. Odd spelling in the address is a warning.'},
    {type:'order',c:'trick-tell',q:'A message feels strange. Put the best steps in order, first to last.',items:['Stop: do not click or answer','Show it to a grown-up you trust','Report it, and only then delete it'],
      why:'First stop, so you do not click or answer. Then show it to a grown-up, so they can see what was sent. They may keep a picture of it and report it. Delete comes last.'},
    {c:'trick-spot',q:'A kind chat message says: “I am 10 too! Let us meet at the park.” You have never met them. What is best?',
      opts:['Do not go: tell a grown-up straight away',{t:'Go: they are friendly, so it is safe',m:'m-trick-friendlyStranger'},'Reply with the name of your park'],a:0,
      hint:'Can you know who is really typing?',
      why:'You cannot know who is typing online, however kind the words are. Never meet someone you only know online, and tell a grown-up straight away.'},
    {c:'trick-tell',q:'Kip clicked a strange link by mistake and the page looks odd. What should he do?',
      opts:['Tell a grown-up: he is not in trouble',{t:'Hide the page so that no one gets cross',m:'m-trick-tooLate'},'Click the next link to try to fix it'],a:0,
      why:'Anyone can click a trick by mistake. A grown-up can help fix it, and nobody is in trouble. Hiding it only gives the trick more time.'},
    {c:'trick-spot',transfer:true,q:'A page with a perfect logo says: “Your tablet has a problem! Click NOW to fix it.” What is the safest thing?',
      opts:['Do not click it: show it to a grown-up',{t:'Click now, as the logo looks real',m:'m-trick-official'},{t:'Click fast, before the problem gets worse',m:'m-trick-hurry'}],a:0,
      hint:'Look for two signs: a copied logo and a hurry.',
      why:'This page has two signs of a trick: a logo anyone can copy, and a hurry. Do not click. Show it to a grown-up.'}
  ],

  more:[
    {c:'trick-spot',q:'A message says: “You have won a free bike! Send your password today.” Why should you stop?',
      opts:[{t:'Do not stop: reply fast or lose the bike',m:'m-trick-hurry'},{t:'A bike is far too big for a message'},'A surprise prize is asking for a secret'],a:2,
      why:'A prize that is too good to be true, and a request for a secret, are signs of a trick.'},
    {c:'trick-spot',q:'You have chatted with someone online for a month, and they seem lovely. Do you now know who they are?',
      opts:['No: you still cannot know who is typing',{t:'Yes: a kind friend online is safe to meet',m:'m-trick-friendlyStranger'},{t:'Yes: a month is long enough to be sure'}],a:0,
      why:'Anyone can type kind words. Never meet someone you only know online, and tell a grown-up.'},
    {c:'trick-link',q:'A message has your school’s logo on it. Does the logo prove that the school sent it?',
      opts:[{t:'Yes: only a school has it',m:'m-trick-official'},'No, as anyone can copy a logo',{t:'Yes: it looks neat and sharp, so it is real'}],a:1,
      why:'A logo is only a picture, and pictures can be copied. Check the web address and ask a grown-up.'},
    {c:'trick-link',q:'Your club’s web address says star-club. A link in a message says star-klub. What should you do?',
      opts:[{t:'Click it if the club logo is there too',m:'m-trick-official'},{t:'Click it: one letter makes no difference'},'Do not click it, as the spelling is odd'],a:2,
      why:'Odd spelling in a web address is a warning. One changed letter can lead somewhere else. Show it to a grown-up.'},
    {c:'trick-tell',q:'A strange message pops up on Aisha’s tablet. She is not sure what it is. What is best?',
      opts:['Do not answer, and show a grown-up',{t:'Say nothing, in case she gets told off',m:'m-trick-tooLate'},{t:'Answer it to ask if it is real'}],a:0,
      why:'If a message feels wrong, do not answer it. Tell a grown-up. Nobody is in trouble.'},
    {c:'trick-tell',q:'Bilal replied to a trick message yesterday. Is it too late to tell anyone?',
      opts:[{t:'Yes: now it is best to keep it to himself',m:'m-trick-tooLate'},'No: tell a grown-up, no one is in trouble',{t:'Yes: nobody can help once a day has passed'}],a:1,
      why:'It is never wrong to tell a grown-up. Anyone can fall for a trick, and a grown-up can help.'}
  ],

  recall:[
    {c:'pass-secret',q:'Kip’s best friend says: “Tell me your game password. I am your best friend.” What should Kip do?',
      opts:['Keep it secret, even from a best friend',{t:'Share it, as a best friend can be trusted',m:'m-pass-friend'},'Post it where all your friends can find it'],a:0,
      why:'A password works only while it is secret. Even a kind friend can pass it on by mistake. Only a parent or carer should know it.'},
    {c:'pkt-web',q:'Nadir says the web and the internet are the same thing. Is he right?',
      opts:['No: the web is pages on the internet',{t:'Yes: they are just the same thing',m:'m-pkt-webIsNet'},'No: the web is wires, the internet is pages'],a:0,
      why:'The internet is the network of connected computers. The web is only the pages you reach over it. Email also uses the internet, but it is not the web.'},
    {c:'ciph-why',q:'Hana scrambles a note into nonsense letters and leaves it on the bench. What does the scrambling hide?',
      opts:['It hides what the note says',{t:'It hides that a note is there',m:'m-ciph-hide'},'Nothing: anyone can still read it'],a:0,
      why:'Everyone can still see that a note is there. Scrambling hides only what it says, from people without the key.'},
    {c:'srch-notthere',q:'Bolt checks every peg on the pegboard for a spanner. No peg has one. What does “not found” mean here?',
      opts:['No spanner is on any of the pegs',{t:'The search went wrong and failed',m:'m-srch-gone'},'He must check the pegs forever'],a:0,
      why:'Bolt looked at every peg, so the search worked. The answer is that the spanner is not there. That is a real answer, not a failure.'}
  ],

  gadget:{id:'too-good-gauge',name:'Too-Good Gauge',line:'The needle jumps when a prize is too good to be true. It is jumping now.'},

  next:{beats:[
    {who:'narrator',say:'Zeba shows the message to the Lane’s tablet helper, so every shop is warned. Then she taps Delete, and the golden letters vanish. She pins a card by the till: STOP. THINK. TELL.'},
    {who:'kip',face:'cheer',say:'Phew! Case solved. Zeba, can I post a photo of the café on ChatterPost? With the sign, the lamps, and me in my green hoodie?'},
    {who:'hana',face:'think',say:'And what could a stranger learn from that photo? And would it ever go away again?'},
    {who:'zeba',face:'think',say:'Hmm, let us check that first.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Photo of everything, coming up. Doing exactly that.'}
  ],teaser:'Kip wants to post a photo'}
});
})();
