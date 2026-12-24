/* Coding, World 5 "The Tea Café", chapter 24 (room 5.3): What Stays Online. THE FINALE of the whole app.
   Personal information, what stays online (copies, cookies, privacy settings), thinking before you post (0478 6, light). Toy: a sort board (OK to share / Keep private), 8 cards: 3 OK, 5 private.
   OK: Favourite colour, A drawing of a cat, Favourite food. Private: Full name, Home address, School name, Birthday, Password. All invented; nothing asks for real details.
   The last beats move to the workshop (scene:'workshop') and close the case, with Bolt adding his own exact rules to the pegboard. */
(function(){
PL.word({id:'personalinfo',w:'personal information',say:'PER-suh-nul in-fer-MAY-shun',room:'5.3',
  mean:'Facts that say who you are or where to find you, such as your full name, home address, school and birthday.',
  ex:'Kip thought hard before he posted. His favourite colour was fine, but his home address stayed private.',
  root:'Personal means belonging to one person. Information means facts. So it is facts that belong to you.',
  formal:'Personal information is any data that can identify a person or help someone find them. Examples are a name, address, school, date of birth or password.'});
PL.word({id:'cookie',w:'cookie',say:'KUK-ee',room:'5.3',
  mean:'A small file that a website saves on your device to remember things, such as pages you looked at. It is not a biscuit.',
  ex:'Zeba’s café page saved a cookie, so it knew which cakes Kip had looked at.',
  root:'Nobody knows for sure. Early programmers used the name “magic cookie” for a small piece of data that is passed along.',
  formal:'A cookie is a small text file that a website stores on a user’s device. It can remember things such as login status, preferences and pages visited.'});
PL.word({id:'privacysettings',w:'privacy settings',say:'PRIV-uh-see SET-ingz',room:'5.3',
  mean:'Choices you can change to decide who can see what you share. A grown-up can help you pick the safest ones.',
  ex:'Zeba set the café page so that only people she chose could see the photos.',
  root:'Privacy means keeping your own things to yourself. Settings are choices you can switch.',
  formal:'Privacy settings are controls in an app or website. They let a user choose who can see their information and what data is shared or collected.'});

NEXT.concept({id:'foot-personal',name:'Personal information',world:'safe',room:'5.3',
  sum:'Personal information tells people who you are or where to find you: full name, home address, phone number, school, birthday and passwords. Keep it private. A favourite colour is fine to share.',
  dinner:'Which is fine to share and which should stay private: your favourite food, or your home address?',
  home:'Make two paper boxes, “OK to share” and “Keep private”. Sort ten cards, such as favourite colour, school name and full name.'});
NEXT.concept({id:'foot-stays',name:'What stays online',world:'safe',room:'5.3',
  sum:'What you post can stay online. Others can copy it, even if you delete it. Websites also save small files called cookies. Think before you post.',
  dinner:'If you post a photo and then delete it, could someone still have a copy? How?',
  home:'Draw a picture, and let two family members copy it quickly. Then try to get every copy back.'});
NEXT.concept({id:'foot-kind',name:'Think before you post',world:'safe',room:'5.3',
  sum:'Before you post, think: is it kind, is it private, and would a grown-up be happy to read it? Being unkind online is still being unkind.',
  dinner:'What three questions could you ask yourself before you post?',
  home:'Make a paper bell and write three questions on it. Ring it before you pretend to post something, and answer the questions.'});

NEXT.misc({id:'m-foot-delete',c:'foot-stays',
  kid:'Picture a friend saving your post before you delete it. Their copy stays. Think before you post, because it may stay.',
  parent:'Your child may think deleting a post removes every copy.',
  talk:'Ask: if a friend took a picture of your post before you deleted it, is it gone?'});
NEXT.misc({id:'m-foot-friendsOnly',c:'foot-personal',
  kid:'It is easy to think private settings mean nobody else can ever see a post. Settings help a lot, but a friend can still copy it. Keep personal information out of posts.',
  parent:'Your child may think privacy settings make a post completely safe.',
  talk:'Ask: if only friends can see a post, can a friend still show it to someone else?'});
NEXT.misc({id:'m-foot-cookieFood',c:'foot-stays',
  kid:'On a website, a cookie is not a biscuit. It is a small file a website saves to remember things, such as pages you looked at. Some cookies follow you from site to site to choose adverts. A grown-up can change cookie choices.',
  parent:'Your child may not know what a website cookie is, or that some cookies track people for adverts.',
  talk:'Ask: what could a website remember about you if it saves a small file?'});
NEXT.misc({id:'m-foot-meanOK',c:'foot-kind',
  kid:'Being unkind online counts. Real people read your words, and posts can stay. Be as kind online as you would be face to face.',
  parent:'Your child may think unkind words online do not matter.',
  talk:'Ask: how would you feel if someone posted that about you?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#f0c779" stroke="#8a5a2a" stroke-width="4"/><text x="50" y="62" font-size="'+(txt.length>4?20:26)+'" font-weight="800" text-anchor="middle" fill="#5b3a17">'+txt+'</text></svg>';}

NEXT.episode({
  id:'safe-footprint',title:'What Stays Online',world:'safe',room:'5.3',age:'8+',scene:'cafe',sky:'night',guest:'zeba',
  concepts:['foot-personal','foot-stays','foot-kind'],words:['personalinfo','cookie','privacysettings'],

  hook:[
    {who:'narrator',scene:'cafe',say:'Click! Bolt’s eye lamp flashes, and his photo pops up on the tablet. It shows everything: the lanterns, the cake stand, the door number, the Lane sign, the clock and Kip with his mango.'},
    {who:'mina',face:'smug',say:'Count what a stranger would learn. The street, the door number, the time, and what Kip looks like. That is a lot for one photo. I knew that.'},
    {who:'kip',face:'think',say:'But WHY does anyone need to know that? It is only a café. And if I do not like it, I can delete it.'},
    {who:'hana',face:'think',say:'Where does a photo go once it is posted? And where does it go when you press delete?'},
    {who:'bolt',face:'happy',say:'Beep-boop. Posting: the photo goes out. Deleting: the photo comes back. Doing exactly that.'},
    {who:'kip',face:'cheer',say:'It comes back! Then I can post first and think later. Brilliant!'},
    {who:'zeba',face:'think',say:'Hmm, let us check that first. I have eight cards of things people sometimes want to post. We will sort them into OK to share and Keep private.'},
    {who:'zeba',face:'happy',say:'First, a guess, before we sort anything.'}
  ],

  predict:{q:'Kip wants to post something about himself. Which kind of fact should he keep private?',c:'foot-personal',truth:'address',opts:[
    {k:'address',label:'His full name and home address',icon:icon('HOME')},
    {k:'delete',label:'Nothing: he can delete it later',icon:icon('DEL'),m:'m-foot-delete'},
    {k:'friends',label:'Nothing: friends-only is safe',icon:icon('FRIEND'),m:'m-foot-friendsOnly'}]},

  toyTip:'Tap a card, then tap its box: OK to share, or Keep private. A wrong box bounces it back with a clue.',

  toy:{type:'sort',prompt:'Is it OK to share this, or should it stay private?',
    bins:[{id:'ok',label:'OK to share'},{id:'keep',label:'Keep private'}],
    items:[
      {t:'Favourite colour',bin:'ok',hint:'It does not say who you are or where to find you.'},
      {t:'A drawing of a cat',bin:'ok',hint:'A drawing shows your art, not your life. Ask a grown-up before you post it.'},
      {t:'Favourite food',bin:'ok',hint:'Lots of people love mango. It does not help anyone find you.'},
      {t:'Full name',bin:'keep',hint:'It says exactly who you are. Keep it out of posts.'},
      {t:'Home address',bin:'keep',hint:'It says where to find you. Never post it, even if only friends can see.',m:'m-foot-friendsOnly'},
      {t:'School name',bin:'keep',hint:'It tells people where you spend your days. Keep it private.'},
      {t:'Birthday',bin:'keep',hint:'It is a fact about you, and facts add up. Keep it private.'},
      {t:'Password',bin:'keep',hint:'A password is a secret. Only a parent or carer may know it.'}
    ]},

  reveal:[
    {who:'hana',face:'happy',say:function(E){var L=E.last||{},w=L.wrong||0;
      var g=E.pred==='address'?'You guessed his full name and home address. Right!':
        E.pred==='delete'?'You guessed nothing, because he can delete it. Fair, but a deleted post may already be copied.':
        'You guessed nothing, because friends-only is safe. Fair, but a friend can still copy a post.';
      return g+' All 8 cards are sorted'+(w?', after '+w+(w===1?' bounce.':' bounces.'):' with no bounces at all!');}},
    {who:'hana',face:'think',say:'Three cards were fine: a colour, a drawing and a food. Five were {{personalinfo}}: facts that say who you are or where to find you.'},
    {who:'kip',face:'think',say:'My favourite food is mango. Everyone knows that. Does it tell anyone where to find me?'},
    {who:'mina',face:'smug',say:'Only where to find your snack bag.'},
    {who:'kip',face:'worry',say:'But WHY is my birthday a secret? Everybody sings it.'},
    {who:'zeba',face:'happy',say:'Friends know it. But a post can reach many people who are not friends. Small facts, such as a name, a street and a birthday, add up like packets joined into a message.'},
    {who:'hana',face:'think',say:'Now, if Kip posted that photo, where would it go?'},
    {who:'zeba',face:'happy',say:'Over the {{internet}} to many screens. Anyone who saw it could save a copy. Delete takes down your post, but not the copies people saved, so think before you post, because it may stay.'},
    {who:'bolt',face:'happy',say:'Beep-boop. I deleted my photo. It is gone from the page. It is not gone from anybody who saved it. Doing exactly that.'},
    {who:'zeba',face:'happy',say:'{{privacysettings}} help. They are choices that decide who can see what you share. A grown-up can help you pick the safest ones.'},
    {who:'kip',face:'think',say:'So with private settings, nobody else can ever see it?'},
    {who:'zeba',face:'think',say:'A friend who can see it can still copy it, or show someone else. Settings help a lot, but they are not magic.'},
    {who:'zeba',face:'happy',say:'My café page saved a small file on this tablet, so it knows which cakes Kip looked at. That file is a {{cookie}}. It is not a biscuit.'},
    {who:'zeba',face:'think',say:'The website reads it like a sticky note, to remember things next time. Some cookies follow you to other websites, to choose adverts. A grown-up can change the cookie choices.'},
    {who:'hana',face:'think',say:'One more check before you post. Is it kind? Real people read your words, and words can stay.'},
    {who:'zeba',face:'happy',say:'Be as kind online as you would be face to face. So before every post, ask three questions: is it kind, is it private, and would a grown-up be happy to read it?'}
  ],

  why:[
    {q:'But WHY can a deleted post still be out there?',a:'Anyone who saw it could save a copy or take a picture of the screen. You can delete yours, but not a copy on someone else’s device.'},
    {q:'But WHY does a website save a cookie?',a:'So it can remember things next time, such as the pages you looked at. The cookie is a small file on your device. A grown-up can choose which cookies to allow.'},
    {q:'But WHY do private settings not make a post completely safe?',a:'Settings choose who can see a post. But a friend who sees it can still copy it or show it to someone else.'}
  ],

  turn:[
    {type:'teach',c:'foot-stays',q:'Kip asks: “If I delete my post, will every copy vanish?” What do you tell him?',
      opts:['No: someone may have saved a copy first',{t:'Yes, as delete wipes away every copy',m:'m-foot-delete'},'No: only grown-ups can still see it'],a:0,
      hint:'Could a friend have saved it before he pressed delete?',
      why:'Delete takes down your post, but not a copy that someone saved first. So think before you post, because it may stay.'},
    {c:'foot-personal',q:'Which one is OK to share in a post?',
      opts:['A drawing of the robot I made',{t:'My home address, for friends only',m:'m-foot-friendsOnly'},'My full name and my birthday'],a:0,
      why:'A drawing does not say who you are or where to find you. An address, a name and a birthday are personal information, even in a friends-only post.'},
    {type:'fill',c:'foot-stays',q:'A website saves a small file called a ___ to remember the pages you looked at.',
      bank:['cookie',{t:'biscuit',m:'m-foot-cookieFood'},'packet'],a:'cookie',
      why:'A cookie is a small file a website saves. It is not a biscuit. A grown-up can change the cookie choices.'},
    {type:'order',c:'foot-stays',q:'Put these in order, first to last.',items:['Kip posts a drawing','A friend saves a copy','Kip deletes his post','The friend still has the drawing'],
      why:'The friend saved a copy before Kip pressed delete. Delete takes down Kip’s post, not the saved copy, so the friend still has the drawing.'},
    {type:'num',c:'foot-personal',q:'Zeba’s board had 8 cards, and 3 were OK to share. How many had to stay private?',a:5,min:0,max:8,step:1,
      why:'8 take away 3 is 5. The five private cards were full name, home address, school name, birthday and password.'},
    {c:'foot-kind',q:'Someone writes “your drawing is silly” under a friend’s post, as a joke. Is that still unkind?',
      opts:['Yes: a real person will read it',{t:'No: it is online, so it is a joke',m:'m-foot-meanOK'},'Only if a grown-up is watching'],a:0,
      why:'A real person reads those words, and they can stay. Being unkind online counts just as much as face to face.'},
    {c:'foot-personal',transfer:true,q:'Mina posts a drawing for friends only. Can a friend still save it and show someone else?',
      opts:['Yes: settings cannot stop copies',{t:'No: friends only means no one else can',m:'m-foot-friendsOnly'},'No: a friend would never save it'],a:0,
      hint:'Settings choose who sees it. Do they stop a copy?',
      why:'Settings choose who can see a post, but a friend who sees it can still save it. Keep personal information out of posts, whatever the settings.'}
  ],

  more:[
    {c:'foot-personal',q:'Bilal wants to post about his day. Which of these should he leave out?',
      opts:['The name of his school',{t:'His favourite colour'},{t:'Nothing, if only friends see it',m:'m-foot-friendsOnly'}],a:0,
      why:'A school name tells people where to find him. Keep it out, even with private settings.'},
    {c:'foot-personal',q:'A game asks Aisha to pick a player name that others can see. Which is the best choice?',
      opts:[{t:'Her full name, for friends only',m:'m-foot-friendsOnly'},'A made-up name, such as PurpleComet',{t:'Her name and the school she goes to'}],a:1,
      why:'A made-up name does not say who she is or where to find her.'},
    {c:'foot-stays',q:'Zeba posts a photo of a cake and deletes it a minute later. Where might the photo still be?',
      opts:[{t:'Nowhere: a minute is too short to copy',m:'m-foot-delete'},{t:'Only inside her delete button'},'With someone who saved a copy of it'],a:2,
      why:'Copying takes only a moment. Delete takes down your post, not a copy that someone else saved.'},
    {c:'foot-stays',q:'A website asks Aisha to choose which cookies it may save. What is the best thing to do?',
      opts:['Ask a grown-up to help her choose',{t:'Say yes, as cookies are only biscuits',m:'m-foot-cookieFood'},{t:'Type in her full name and birthday'}],a:0,
      why:'A cookie is a small file a website saves to remember things. A grown-up can choose which ones to allow.'},
    {c:'foot-kind',q:'Bilal is about to post a joke about a friend. What is a good thing to ask himself first?',
      opts:[{t:'Why check? Words online do not count',m:'m-foot-meanOK'},'Is it kind, and would a grown-up like it?',{t:'Will it make lots of other people laugh?'}],a:1,
      why:'Real people read posts, and posts can stay. Check that it is kind before you share it.'},
    {c:'foot-kind',q:'Aisha is cross and types something unkind to a player she has never met. What is true?',
      opts:[{t:'It does not count, as they have never met',m:'m-foot-meanOK'},{t:'It is fine if she deletes it later on'},'A real person will read it, so it counts'],a:2,
      why:'There is a real person on the other side. Be as kind online as you would be face to face.'}
  ],

  recall:[
    {c:'pass-strong',q:'Mina needs a password for her riddle app. Which should Zeba suggest?',
      opts:['A long, silly sentence of her own',{t:'Her cat’s name with a 1 on the end',m:'m-pass-name'},{t:'A short, tricky mix like Zx9#',m:'m-pass-short'}],a:0,
      why:'Length makes a password hard to guess. A pet’s name is easy for friends to guess, and a short mix is quick to try.'},
    {c:'trick-spot',q:'A message says: “Hurry! Answer in one minute or lose your tablet!” What is the best thing to do?',
      opts:['Stop, take your time and ask a grown-up',{t:'Answer fast, as hurry means it matters',m:'m-trick-hurry'},'Answer now and tell a grown-up later'],a:0,
      why:'Hurry is a trick to stop you thinking. A real message can wait while you ask a grown-up.'},
    {c:'pkt-split',q:'A long email travels over the internet to Nadir. How does it travel?',
      opts:['Cut into small packets with numbers',{t:'In one big piece, all in one go',m:'m-pkt-whole'},{t:'As packets on one road, in order',m:'m-pkt-sameRoute'}],a:0,
      why:'A long message is cut into small numbered packets. Each packet travels on its own, and the numbers put the message back together.'},
    {c:'alg-exact',q:'Hana tells Bolt: “Put the cup down.” What does Bolt do?',
      opts:['He puts it down wherever he is',{t:'He finds the best place to put it',m:'m-alg-guess'},'He does nothing, as it has no place'],a:0,
      why:'A computer does exactly what the steps say. It cannot guess where you meant, so the steps must say where.'}
  ],

  gadget:{id:'think-bell',name:'Think-Before-You-Post Bell',line:'Rings before you post. Has never rung after.'},

  next:{beats:[
    {who:'kip',face:'think',say:'Right. No photo of the sign, the door or me. I will post my drawing of the cake, and a grown-up checks it first.'},
    {who:'zeba',face:'happy',say:'Now that is thinking first. Tinker Hana, I made a little bell for your pegboard. It rings before you post.'},
    {who:'kip',face:'think',say:'But WHY has it never rung after?'},
    {who:'zeba',face:'happy',say:'Because before is best. If I ever slip, I delete the post fast and tell a grown-up.'},
    {who:'narrator',scene:'workshop',say:'Back at the Mend & Make workshop, the pegboard is full of gadgets, from the Exact-O Spreader to the Long-Phrase Padlock. The bell goes on the last hook.'},
    {who:'hana',face:'think',say:'Five cases. A literal robot, runaway sprinklers, muddled shelves, a lost parcel and a golden prize. What did they all have in common?'},
    {who:'kip',face:'think',say:'Somebody trusted a plan or a message, and nobody checked it first.'},
    {who:'mina',face:'smug',say:'Check it, test it, then trust it. I knew that. Final scoreboard: Mina, every case. Kip, mostly mango.'},
    {who:'bolt',face:'happy',say:'Beep-boop. I made my own rules for the pegboard. One: if it asks for a secret, stop. Two: if I am not sure, ask a grown-up. Three: ring the bell before I post. Doing exactly that.'},
    {who:'hana',face:'happy',say:'Exact, kind and safe. Not bad for a tin can that once put the jam on the outside.'},
    {who:'narrator',fx:'tada',say:'The workshop lamp glows. On Gearwick Lane, the café lanterns shine, and a little brass bell rings once, before anyone posts anything. Case closed.'}
  ],teaser:'The end of the case'}
});
})();
