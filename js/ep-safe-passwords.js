/* Coding, World 5 "The Tea Café", chapter 22 (room 5.1): Keys and Secrets. Opens the Case of the Too-Good-To-Be-True Prize.
   Strong passwords, keeping them secret, two-step checks (0478 6, light). Toy: a sort board (Strong / Weak) with 8 made-up passwords: 4 weak, 4 strong.
   Lengths from the board: Kip2 and Xq7# have 4 characters, password 8, 123456 6, three-red-kites-sing 20, purple-teapot-jumps-7 21, seven-green-owls-nap-4 22.
   The cipher key (ch 19) appears only as a contrast: a key is a number for scrambling, a password proves who you are. */
(function(){
PL.word({id:'password',w:'password',say:'PASS-werd',room:'5.1',
  mean:'A secret word or phrase that proves it is you. Only you and a parent or carer should know it.',
  ex:'Zeba’s tablet password is a long silly sentence, not the word “password”.',
  root:'A pass lets you through a gate, and a word is what you say. A password is the word that lets you through.',
  formal:'A password is a secret set of characters that a user enters to prove who they are. It gives access to an account or device.'});
PL.word({id:'twostep',w:'two-step check',say:'TOO-STEP CHEK',room:'5.1',
  mean:'A second check after your password, such as a code sent to a grown-up’s phone. It helps keep an account safe even if someone learns the password.',
  ex:'Zeba’s tablet asks for her password and then a code. That is two steps.',
  root:'It has two steps, so it is called a two-step check.',
  formal:'A two-step check, also called two-factor authentication, asks for two different pieces of proof. An example is a password and a code sent to a phone.'});

NEXT.concept({id:'pass-strong',name:'Strong passwords',world:'safe',room:'5.1',
  sum:'A strong password is long and hard to guess. A long silly sentence works well. Short words, names and 123456 are weak.',
  dinner:'Which is stronger: “Mango” or “purple-teapot-jumps-7”? Why?',
  home:'Make up three long silly sentences of four words each, as practice only. Choose the one that is easiest to remember.'});
NEXT.concept({id:'pass-secret',name:'Keep it secret',world:'safe',room:'5.1',
  sum:'A password works only while it is secret. Do not share it with friends. Only a parent or carer should know it too.',
  dinner:'Why does sharing a password make it weaker, even with a kind friend?',
  home:'Write a pretend password on paper and seal it in an envelope. Talk with a grown-up about who may open it, and why.'});
NEXT.concept({id:'pass-twostep',name:'A second check',world:'safe',room:'5.1',
  sum:'A two-step check asks for a second proof after the password, such as a code sent to a grown-up’s phone. If a password leaks, the second step can still stop a stranger. Never give the code to anyone who asks for it, and change the leaked password.',
  dinner:'Why is a door with a lock and a bolt harder to open than a door with only a lock?',
  home:'Play two-step door. A friend guards a paper door and asks for a secret word, and then for a special handshake. Both must be right to get in.'});

NEXT.misc({id:'m-pass-name',c:'pass-strong',
  kid:'People who know you can guess your name or a pet’s name. A strong password is long and not about you.',
  parent:'Your child may think a personal word is a good, memorable password.',
  talk:'Ask: who could guess a password that is your pet’s name?'});
NEXT.misc({id:'m-pass-friend',c:'pass-secret',
  kid:'It is easy to think a best friend can have your password. A password works only while it stays secret. Share it with a parent or carer, and no one else.',
  parent:'Your child may think sharing a password with a friend is safe.',
  talk:'Ask: if a friend knows your password and tells someone else, who can open your account?'});
NEXT.misc({id:'m-pass-short',c:'pass-strong',
  kid:'Picture a long silly sentence beside a short clever word. The sentence is harder to guess. Length matters most.',
  parent:'Your child may think a short password with odd letters is enough.',
  talk:'Ask: which is harder to guess, a clever word or a long silly sentence about three red kites?'});
NEXT.misc({id:'m-pass-same',c:'pass-twostep',
  kid:'Use a different password for each place. If you use only one and someone learns it, they can open every place. Ask a grown-up about two-step checks, which add a second lock.',
  parent:'Your child may think one password for everything is easier and just as safe.',
  talk:'Ask: if one lock opens every door in your house, what happens if someone copies the key?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#f2dcc0" stroke="#9a6a35" stroke-width="4"/><text x="50" y="62" font-size="'+(txt.length>3?20:30)+'" font-weight="800" text-anchor="middle" fill="#5a3a15">'+txt+'</text></svg>';}

NEXT.episode({
  id:'safe-passwords',title:'Keys and Secrets',world:'safe',room:'5.1',age:'8+',scene:'cafe',sky:'night',guest:'zeba',
  concepts:['pass-strong','pass-secret','pass-twostep'],words:['password','twostep'],

  hook:[
    {who:'kip',scene:'cafe',face:'cheer',say:'A very good secret? Is it about cake? I am great at keeping cake secrets. For about four minutes.'},
    {who:'zeba',face:'happy',say:'Better than cake, my dear. See this new tablet? It holds my orders, my prices and my café page. Only I may open it, so it needs a secret word.'},
    {who:'narrator',say:'Paper lanterns glow over the cake stand. On the tablet screen, a box blinks: CHOOSE A SECRET WORD.'},
    {who:'kip',face:'cheer',say:'Mango! The best word there is. I will use it for the tablet, my games, my drawing app. Everything.'},
    {who:'bolt',face:'happy',say:'Beep-boop. The screen says choose a secret word. I choose the words “a secret word”. Doing exactly that.'},
    {who:'mina',face:'smug',say:'The best secret word is short and clever, with odd letters, like Xq7#. Tricky to read, quick to type. I knew that.'},
    {who:'hana',face:'think',say:'And if someone wanted to open the tablet, which words would they try first?'},
    {who:'zeba',face:'think',say:'Hmm, let us check that first. I wrote eight made-up words on cards, pretend ones only. We will sort them. First, a guess.'}
  ],

  predict:{q:'Zeba wants the hardest secret word for her tablet. Which kind is hardest for a guesser to guess?',c:'pass-strong',truth:'long',opts:[
    {k:'long',label:'A long silly sentence',icon:icon('LONG')},
    {k:'name',label:'Kip’s name plus a number',icon:icon('Kip2'),m:'m-pass-name'},
    {k:'short',label:'A short, clever mix: Xq7#',icon:icon('Xq7#'),m:'m-pass-short'}]},

  toyTip:'Tap a word, then tap its box: strong or weak. A wrong box bounces it back with a clue. All eight words are made up.',

  toy:{type:'sort',prompt:'Is this secret word strong, or weak?',
    bins:[{id:'strong',label:'Strong: hard to guess'},{id:'weak',label:'Weak: easy to guess'}],
    items:[
      {t:'password',bin:'weak',hint:'It is the very first word anyone tries.'},
      {t:'123456',bin:'weak',hint:'Counting up is the second thing anyone tries.'},
      {t:'Kip2',bin:'weak',hint:'It is Kip’s name and a 2. Anyone who knows Kip could guess it.',m:'m-pass-name'},
      {t:'Xq7#',bin:'weak',hint:'It looks clever, but it has only 4 letters, numbers and signs. A guesser can try every short one fast.',m:'m-pass-short'},
      {t:'purple-teapot-jumps-7',bin:'strong',hint:'Three silly words and a number. Long, and not about anyone.'},
      {t:'three-red-kites-sing',bin:'strong',hint:'It has 20 characters, and knowing Kip does not help to guess it.'},
      {t:'seven-green-owls-nap-4',bin:'strong',hint:'Long and silly. Hard to guess, and easy to remember.'},
      {t:'tall-cakes-ride-the-moon-5',bin:'strong',hint:'A silly picture is easy to remember and very hard to guess.'}
    ]},

  reveal:[
    {who:'hana',face:'happy',say:function(E){var L=E.last||{},w=L.wrong||0;
      var g=E.pred==='long'?'You guessed the long silly sentence. Right!':
        E.pred==='name'?'You guessed Kip’s name plus a number. Fair, because of the number. But a name is easy for friends to guess.':
        'You guessed the short clever mix. Fair, because it looks tricky. But it has only 4 characters.';
      return g+' All 8 words are sorted'+(w?', after '+w+(w===1?' bounce.':' bounces.'):' with no bounces at all!');}},
    {who:'hana',face:'think',say:'Four were weak. “password” and “123456” are the first words anyone tries. “Kip2” holds Kip’s name, and “Xq7#” has only 4 characters (letters, numbers or signs).'},
    {who:'kip',face:'think',say:'But WHY are the long ones stronger? They are only a lot of silly words.'},
    {who:'zeba',face:'happy',say:'Every extra character gives a guesser many more words to try. “three-red-kites-sing” has 20 characters. Trying them all would take a very, very long time.'},
    {who:'mina',face:'worry',say:'So short and clever loses to long and silly. I knew that. Mostly. Do not write that on the scoreboard.'},
    {who:'hana',face:'wow',say:'Now we can name it. A {{password}} is a secret word or phrase that proves it is you. Make it long and silly, and about nothing real.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Setting the tablet password to: password. Doing exactly that.'},
    {who:'zeba',face:'think',say:'Oh, Bolt. That one is in the weak pile. We will choose another.'},
    {who:'kip',face:'think',say:'Can Mina know my passwords? She is my best friend.'},
    {who:'zeba',face:'happy',say:'A password works only while it is secret. Every extra person who knows it could pass it on. Only a parent or carer should know yours.'},
    {who:'kip',face:'think',say:'But WHY not use Mango everywhere? Then I remember only one.'},
    {who:'hana',face:'think',say:'And if one place learns it, how many places can it open?'},
    {who:'kip',face:'worry',say:'All of them. Oh. So a different password for each place.'},
    {who:'zeba',face:'happy',say:'One more lock: my tablet has a {{twostep}}. After my password it asks for a code, and the code goes to my phone.'},
    {who:'hana',face:'think',say:'A stranger who learned the password would still need the phone. Why is a door with a lock and a bolt harder to open?'},
    {who:'mina',face:'smug',say:'Careful: a password is not a {{cipherkey}}. A cipher key is a number that scrambles a note. A password proves it is you.'}
  ],

  why:[
    {q:'But WHY is a long silly sentence stronger than a short clever word?',a:'A guesser tries words one after another. Every extra character gives many more words to try, so a long sentence takes far longer. A silly one is easy for you to remember.'},
    {q:'But WHY must a password stay secret, even from a kind friend?',a:'A password works because only you know it. A friend can pass it on by mistake, and then you cannot tell who has it. Only a parent or carer should know it too.'},
    {q:'But WHY does a two-step check help?',a:'A stranger who learns your password still needs the second step, such as the code on a grown-up’s phone. Two checks are harder to pass than one.'}
  ],

  turn:[
    {type:'teach',c:'pass-secret',q:'Mina says: “I will keep my riddle-app password secret, even from Kip.” Kip says: “But we are a team!” Who is right?',
      opts:['Mina: a friend could pass it on by mistake',{t:'Kip: a friend you trust can know it',m:'m-pass-friend'},'Neither: write it on the front of the notebook'],a:0,
      hint:'What can happen to a secret each time one more person knows it?',
      why:'A password works only while it is secret. A kind friend can pass it on by mistake. Apart from you, only a parent or carer should know it.'},
    {c:'pass-strong',q:'Kip picks his pet fish’s name, Bubbles, as his drawing-app password. Is that a good password?',
      opts:['No: people who know him could guess it',{t:'Yes: nobody else has a fish like his',m:'m-pass-name'},{t:'Yes, if he adds a symbol like # on the end',m:'m-pass-short'}],a:0,
      why:'A pet’s name is easy for friends to guess, and a # is only a tiny change. A strong password is long, silly and not about you.'},
    {type:'fill',c:'pass-twostep',q:'Use a ___ password for each place, so one leak cannot open every place.',
      bank:['different',{t:'same',m:'m-pass-same'},{t:'short',m:'m-pass-short'}],a:'different',
      why:'A leaked password can be tried on every other place. A different password for each place stops one leak from spreading.'},
    {type:'num',c:'pass-strong',q:'On Zeba’s board, “three-red-kites-sing” has 20 characters and “Xq7#” has 4. How many more characters has the long one?',a:16,min:0,max:30,step:1,
      why:'20 take away 4 is 16. Length helps far more than a few odd letters.'},
    {type:'order',c:'pass-twostep',q:'Put the two-step check in order, first to last.',items:['Type the password','A code arrives on a grown-up’s phone','Type the code','The tablet opens'],
      why:'First the password. Then the code arrives, and you type it. Only after both steps does the tablet open.'},
    {c:'pass-twostep',q:'Mina uses one password for her game, riddle app and music. A stranger learns it from the game. What can the stranger open?',
      opts:['All three, as they share that password',{t:'Only the game, as that is where it leaked',m:'m-pass-same'},'Nothing, because the apps are separate'],a:0,
      uses:['password'],
      why:'One password opens every place that uses it, so the stranger can try all three. Three different passwords would have kept two of them safe.'},
    {c:'pass-twostep',transfer:true,uses:['twostep'],q:'Kip’s game asks for his password and then a code from a grown-up’s phone. A stranger learns Kip’s password. What happens?',
      opts:['They are stopped: they need the code',{t:'They get in: one password is enough',m:'m-pass-same'},'The game just gives them the code'],a:0,
      hint:'How many steps are there?',
      why:'The second step is a code on a grown-up’s phone, and the stranger does not have it. So never tell a stranger the code. Ask a grown-up to help change the password too.'}
  ],

  more:[
    {c:'pass-strong',q:'Aisha wants to make a weak password much stronger. What helps most?',
      opts:[{t:'Put her own name in it, then a 1',m:'m-pass-name'},'Make it a long, silly sentence',{t:'Cut it to four odd signs',m:'m-pass-short'}],a:1,
      why:'Length matters most. A long silly sentence that is not about you is hard to guess.'},
    {c:'pass-strong',q:'A poster shows an example password: “nine-blue-goats-knit-socks”. Is that a strong kind of password?',
      opts:[{t:'No: your own name is harder to guess',m:'m-pass-name'},{t:'No: a short mix like Qz!9 is stronger',m:'m-pass-short'},'Yes: it is long, silly and not about you'],a:2,
      why:'Every extra character gives a guesser many more words to try. Make up your own, as everyone can see the one on the poster.'},
    {c:'pass-secret',q:'A player in a game says: “Send me your password and I will give you gold.” What should you do?',
      opts:['Do not send it, and tell a grown-up',{t:'Send it if they say they are your friend',m:'m-pass-friend'},{t:'Send half of it and keep the rest'}],a:0,
      why:'Never share a password, whatever someone offers. Tell a grown-up you trust.'},
    {c:'pass-secret',q:'Who else may know your password?',
      opts:[{t:'Only your very best friend',m:'m-pass-friend'},'Only a parent or carer',{t:'Anyone who asks nicely'}],a:1,
      why:'A password works only while it is secret. Only a parent or carer should know it too.'},
    {c:'pass-twostep',q:'Mina’s music app has a two-step check. Is it now fine to use its password on all her other apps?',
      opts:[{t:'Yes: one password is fine for every app',m:'m-pass-same'},{t:'Yes: that check guards her other apps'},'No: use a different one for each place'],a:2,
      why:'The check guards only the place that has it. A leaked password could open the other apps.'},
    {c:'pass-twostep',q:'Which of these is a two-step check?',
      opts:['A password, then a code on a phone',{t:'One password used for two apps',m:'m-pass-same'},{t:'Typing the password twice, slowly'}],a:0,
      why:'A two-step check asks for a second proof after the password, such as a code.'}
  ],

  recall:[
    {c:'ciph-key',uses:['cipherkey'],q:'Hana scrambles a note with a shift code and says: “The cipher key is 3.” What is the cipher key?',
      opts:['The number that letters move by',{t:'A secret word for the note',m:'m-ciph-keyPassword'},'The first letter of the note'],a:0,
      why:'In a shift cipher the key is a number, the shift. It tells you how far to move each letter. It is not a secret word.'},
    {c:'pkt-number',q:'Three packets arrive in the order 3, 1, 2. When the computer rebuilds the message, which packet goes first?',
      opts:['Packet 1, the lowest number',{t:'Packet 3, the first to arrive',m:'m-pkt-order'},'Packet 2, the one in the middle'],a:0,
      why:'The computer uses the numbers, not the order of arrival. In order they go 1, 2, 3, so packet 1 goes first.'},
    {c:'bool-and',q:'The storeroom light comes on only when the switch is up AND the door is shut. The switch is up and the door is open. Is the light on?',
      opts:['No: AND needs both to be true',{t:'Yes: just one true part is enough',m:'m-bool-andOne'},'It flickers on and off'],a:0,
      why:'AND is true only when both are true. The door is open, so one is false, and the light stays off.'},
    {c:'list-pos',q:'A shelf list has 5 plates in a row. Which position holds the first plate in this app?',
      opts:['Position 1',{t:'Position 0',m:'m-list-zero'},'Position 5'],a:0,
      why:'In this app a list starts at position 1, like the numbers on Ms Shelby’s shelves. Some languages start at 0, but not here.'}
  ],

  gadget:{id:'phrase-padlock',name:'Long-Phrase Padlock',line:'Loves long silly sentences. Hates “password”.'},

  next:{beats:[
    {who:'zeba',face:'happy',say:'Right. My turn. Everyone turn around, and Bolt, point your eye lamp at the wall.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Eye lamp facing the wall. I can see the wall very well. Doing exactly that.'},
    {who:'narrator',say:'Tap, tap, tap. Zeba types a long silly sentence. Her phone buzzes with a code, and she types that too. The tablet clicks open. Nobody saw a single word.'},
    {who:'kip',face:'think',say:'Not even a tiny peek? I would never tell. I promise on my mango.'},
    {who:'zeba',face:'think',say:'Hmm, I believe you. But this one stays with me.'},
    {who:'mina',face:'smug',say:'Scoreboard: Zeba, one strong password. Kip, one weak Mango. Mina, every card right. I knew that.'},
    {who:'narrator',say:'Ding! The tablet beeps. Gold sparkles dance across the screen, with big shiny letters: YOU WON A GOLDEN ROBOT! Kip’s mango stops halfway to his mouth.'}
  ],teaser:'A golden surprise'}
});
})();
