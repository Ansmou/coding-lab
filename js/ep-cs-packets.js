/* Coding, World 4 "Inside the Machine", chapter 21 (room 4.5): Parcels of Data. Closes the Case of the Lost Parcel.
   Packets, numbers, internet vs web (0478 2.1 and 3.4 light, 5.1). Toy: cards, mode rebuild, 4 packets.
   Deck as dealt: 3 OPENS, 1 TEA, 4 AT SIX, 2 CAFE, which reads "OPENS TEA AT SIXCAFE " (0 of 4 in the right place).
   Rebuilt: TEA CAFE OPENS AT SIX. The deck is one 4-cycle, so the fewest swaps is 3 (checked with TOYS.cards.model.solve). */
(function(){
PL.word({id:'packet',w:'packet',say:'PAK-it',room:'4.5',
  mean:'A small piece of a message sent over a network. Each packet has a number so the pieces can be put back in order.',
  ex:'Kip shuffled the packets TEA, CAFE, OPENS and AT SIX, and then Bolt put them back in order by their numbers.',
  root:'A packet is a small parcel. Here it is a small parcel of data.',
  formal:'A packet is a small unit of data sent across a network. Each packet carries part of the message, its number and where it is going.'});
PL.word({id:'internet',w:'internet',say:'IN-ter-net',room:'4.5',
  mean:'The huge network of computers joined together all over the world. Messages travel across it in packets.',
  ex:'Nadir said the internet is like the roads. The web is only some of the places you can reach by road.',
  root:'“Inter” means between. The internet joins many networks together.',
  formal:'The internet is a worldwide network of connected computer networks. It carries many services, including the web and email.'});
PL.word({id:'url',w:'URL',say:'YOO-AR-EL',room:'4.5',
  mean:'The address of a web page, such as www.tea-cafe.example. Typing it tells the computer which page to fetch.',
  ex:'Zeba wrote the café page address on a card: www.tea-cafe.example.',
  root:'URL stands for Uniform Resource Locator. It locates, or finds, a page.',
  formal:'A URL, or uniform resource locator, is the address that identifies a web page or other file on the web.'});

NEXT.concept({id:'pkt-split',name:'Split into packets',world:'machine',room:'4.5',
  sum:'A long message is cut into small pieces called packets. Each packet travels on its own across the internet. Machines called routers pass each packet along.',
  dinner:'Why might it be easier to send ten small parcels than one huge parcel?',
  home:'Write a sentence on paper and cut it into 4 strips. Put each strip in its own envelope. Each envelope is a packet.'});
NEXT.concept({id:'pkt-number',name:'Numbers put it back together',world:'machine',room:'4.5',
  sum:'Each packet has a number. Packets can arrive in a muddle, so the receiving computer uses the numbers to put the message back in order.',
  dinner:'If packets 3, 1, 4 and 2 arrive, how does the computer know the right order?',
  home:'Write a sentence on 4 strips of paper and number them 1 to 4. Shuffle them, and then rebuild the sentence using the numbers.'});
NEXT.concept({id:'pkt-web',name:'The internet and the web',world:'machine',room:'4.5',
  sum:'The internet is the network of connected computers. The web is the pages you reach over it, and a URL is a page’s address. Email also uses the internet, but it is not the web.',
  dinner:'If the internet is like the roads, what is the web like?',
  home:'Draw a map with roads between places. Label the roads “internet” and the places that hold pages “web”. Add a post box for email.'});

NEXT.misc({id:'m-pkt-whole',c:'pkt-split',
  kid:'A message is split into packets, and each packet is sent separately. It does not travel in one piece.',
  parent:'Your child may think a message is sent whole, like one parcel.',
  talk:'Ask: why would a long message be split into small pieces?'});
NEXT.misc({id:'m-pkt-sameRoute',c:'pkt-split',
  kid:'Picture two packets leaving together: each can take a different road. Routers pass them along, and the numbers fix the order at the end.',
  parent:'Your child may think every packet follows the same path.',
  talk:'Ask: if two packets take different roads, how does the computer know which one came first?'});
NEXT.misc({id:'m-pkt-webIsNet',c:'pkt-web',
  kid:'It is easy to think the web and the internet are the same. The internet is the network of connected computers. The web is only the pages you reach over it.',
  parent:'Your child may use the words “web” and “internet” to mean the same thing.',
  talk:'Ask: if email travels over the internet, is it part of the web?'});
NEXT.misc({id:'m-pkt-order',c:'pkt-number',
  kid:'Many people first think packets always arrive in order. They can arrive in a muddle. The numbers tell the computer how to put them back.',
  parent:'Your child may think packets arrive in the order they were sent.',
  talk:'Ask: if you did not number the packets, how could you rebuild the message?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#f2dcc0" stroke="#9a6a35" stroke-width="4"/><text x="50" y="62" font-size="'+(txt.length>3?17:30)+'" font-weight="800" text-anchor="middle" fill="#5a3a15">'+txt+'</text></svg>';}

NEXT.episode({
  id:'cs-packets',title:'Parcels of Data',world:'machine',room:'4.5',age:'10+',scene:'postoffice',sky:'dusk',guest:'nadir',
  concepts:['pkt-split','pkt-number','pkt-web'],words:['packet','internet','url'],

  hook:[
    {who:'narrator',say:'Down at the post office, a basket sits on the counter with a cloth over it. Its tag says: From the clock tower. The lamps glow gold, and paper rustles underneath.'},
    {who:'nadir',face:'happy',say:'Hum-hum. The tower’s message was too long for one trip down the hill. So it was cut into four small pieces, tagged 1, 2, 3, 4, and sent in that order. Rebuilding it is our job.'},
    {who:'kip',face:'think',say:'But WHY cut it up? Bolt can carry a whole cake in one go. Why not send the whole message in one go?'},
    {who:'hana',face:'think',say:'And what happens to one huge parcel if it gets stuck on the way?'},
    {who:'kip',face:'worry',say:'Everything is stuck. Even the mango. I would be very sad.'},
    {who:'mina',face:'smug',say:'The tower sent them 1, 2, 3, 4. So they arrive 1, 2, 3, 4. Obviously. I always guess first, and I am usually right. Tick for me.'},
    {who:'nadir',face:'think',say:'Hum. Each piece found its own lane down the hill. I have not lifted the cloth yet.'},
    {who:'hana',face:'happy',say:'Guess first. When we lift the cloth, in what order do the tags lie?'}
  ],

  predict:{q:'The tower sent four pieces in the order 1, 2, 3, 4, each by its own lane. In what order are they in the basket?',c:'pkt-number',truth:'muddle',opts:[
    {k:'muddle',label:'Maybe in a muddle',icon:icon('?')},
    {k:'inorder',label:'Always 1, 2, 3, 4, as sent',icon:icon('1234'),m:'m-pkt-order'},
    {k:'back',label:'Backwards, 4, 3, 2, 1',icon:icon('4321')}]},

  toyTip:'Tap one packet, then another, to swap them. Read the message under the cards. Use the little numbers to put it back in order.',

  toy:{type:'cards',mode:'rebuild',prompt:'The packets arrived in a muddle. Put them back in order by their numbers.',
    cards:[{n:3,t:'OPENS '},{n:1,t:'TEA '},{n:4,t:'AT SIX'},{n:2,t:'CAFE '}],showNumbers:true,join:''},

  reveal:[
    {who:'hana',face:'happy',say:function(E){
      var L=E.last||{};
      var g=E.pred==='muddle'?'You guessed a muddle. Right! The tags lay as 3, 1, 4, 2, and none of the four was in the right place.':
        E.pred==='inorder'?'You said 1, 2, 3, 4, as sent. Fair guess. But the tags lay as 3, 1, 4, 2, a muddle.':
        'You said backwards. Not quite. The tags lay as 3, 1, 4, 2, a muddle with no pattern.';
      return g+(L.swaps?' You rebuilt the message in '+L.swaps+' swaps. The fewest possible is 3.':'');
    }},
    {who:'bolt',face:'happy',say:'Beep-boop. Message received: OPENS TEA AT SIXCAFE. Doing exactly that.'},
    {who:'kip',face:'smug',say:'Sixcafe? That is not a word, a drink or a number.'},
    {who:'hana',face:'think',say:'Each small piece of a message is a {{packet}}. It holds part of the words, and it has a number. A long message is cut into packets, and each packet travels on its own.'},
    {who:'kip',face:'think',say:'But WHY do the packets not travel together, like a team?'},
    {who:'nadir',face:'happy',say:'At every crossroads stands a router, a little machine that passes each packet to the next road. If one road is busy, it picks another. So packets can take different roads.'},
    {who:'mina',face:'think',say:'Different roads, so different speeds. Packet 4 can beat packet 2. They arrive in a muddle, and that is why they have numbers. I knew that.'},
    {who:'hana',face:'happy',say:'The computer that gets them waits for every packet. Then it puts them in order by number: 1 TEA, 2 CAFE, 3 OPENS, 4 AT SIX. If one is missing, it asks for that one only.'},
    {who:'kip',face:'think',say:'So the tower’s {{cpu}} cut the message up?'},
    {who:'hana',face:'think',say:'It followed instructions that cut it up, one tiny step after another. And did it understand the words?'},
    {who:'bolt',face:'happy',say:'Beep-boop. Not one word. Doing exactly that.'},
    {who:'nadir',face:'happy',say:'All the roads, joined together across the world, are the {{internet}}. The web is only some of the places you reach by road: the pages. Email uses the roads too, but it is not a page.'},
    {who:'nadir',face:'happy',say:'And every page has an address, a {{url}}. Zeba’s café page is www.tea-cafe.example. Type it, and the computer fetches that page.'}
  ],

  why:[
    {q:'But WHY is a message cut into packets?',a:'Small packets can use many roads at once. If one packet goes missing, only that one is sent again, not the whole message.'},
    {q:'But WHY do packets arrive in a muddle?',a:'Each packet may take a different road, and a busy road is slower than a free one. So packet 4 can arrive before packet 2.'},
    {q:'But WHY does every packet need a number?',a:'The numbers are the only way to rebuild the right order. Without them the words could be joined any way, like OPENS TEA AT SIXCAFE.'},
    {q:'But WHY is the web not the same as the internet?',a:'The internet is the roads and the machines that join them. The web is only the pages you reach on those roads. Email uses the roads but is not a page.'}
  ],

  turn:[
    {type:'teach',c:'pkt-split',q:'Kip cannot decide. Does a message travel as one big parcel, or as many small pieces? Help him.',
      opts:['Many small pieces, called packets',{t:'One big parcel, so nothing gets lost',m:'m-pkt-whole'},{t:'Small pieces, but only for short messages'}],a:0,
      why:'A message is cut into packets, and each packet travels on its own. One huge piece could get stuck, and then the whole message would be stuck.'},
    {c:'pkt-split',q:'Packet 2 finds a road that is very busy. What can happen?',
      opts:['A router sends it by another road',{t:'It must wait, every packet uses the same road',m:'m-pkt-sameRoute'},{t:'It is thrown away and forgotten'}],a:0,
      why:'A router passes each packet along and can choose another road. Packets do not all use the same road. If a packet does get lost, it is not forgotten. It is sent again.'},
    {type:'num',c:'pkt-number',q:'Packets arrive in the order 2, 4, 1, 3. When the message is rebuilt, which packet number goes third?',a:3,min:1,max:4,step:1,
      wrong:{'1':'m-pkt-order'},uses:['packet'],
      why:'The computer uses the numbers, not the order of arrival. In order they go 1, 2, 3, 4, so packet 3 goes third. Packet 1 only arrived third, and that does not matter.'},
    {type:'order',c:'pkt-split',q:'Put the journey of a message in order.',
      items:['The message is cut into numbered packets','Routers pass each packet along its own road','The packets arrive, maybe in a muddle','The numbers put the message back in order'],
      why:'First the message is cut up and numbered. Then the routers pass the packets along. They arrive in any order, and at the end the numbers rebuild the message.'},
    {type:'fill',c:'pkt-web',q:'Pages you can reach over the network of computers are called the ___.',
      bank:['web',{t:'internet',m:'m-pkt-webIsNet'},'packet'],a:'web',
      why:'The web is the pages. The internet is the network of connected computers that carries them. They are not the same thing.'},
    {c:'pkt-web',transfer:true,uses:['internet'],q:'Auntie Zeba sends an email. It travels over the internet in packets. Is the email a web page?',
      opts:['No, it is email, not a web page',{t:'Yes, the web and the internet are the same',m:'m-pkt-webIsNet'},{t:'Yes, because it has an address'}],a:0,
      why:'Email uses the internet, the roads, but it is not a page on the web. The web is only one of the things that use the roads.'}
  ],

  more:[
    {c:'pkt-split',q:'A long story is sent over the internet as five packets. How do they travel?',
      opts:['Each on its own, maybe by different roads',{t:'All together, tied in one big bundle',m:'m-pkt-whole'},{t:'In a line, always on the very same road',m:'m-pkt-sameRoute'}],a:0,
      why:'Each packet travels on its own. Routers can send them by different roads.'},
    {c:'pkt-number',q:'Packet 1 holds WE, packet 2 holds LIKE and packet 3 holds TEA. They arrive as 3, 1, 2. What does the computer show?',
      opts:[{t:'TEA WE LIKE',m:'m-pkt-order'},'WE LIKE TEA','LIKE TEA WE'],a:1,
      why:'The computer puts the packets in number order: 1, 2, 3. The order they arrived in does not matter.'},
    {c:'pkt-web',q:'Which of these is the web?',
      opts:[{t:'All the joined up computers and roads',m:'m-pkt-webIsNet'},'Every email that anyone has ever sent','The pages you reach over the network'],a:2,
      why:'The web is the pages. The joined up computers and roads are the internet, and email is not a web page.'},
    {c:'pkt-split',q:'A packet reaches a router. What does the router do with it?',
      opts:[{t:'Waits to glue all the packets into one',m:'m-pkt-whole'},'Passes it along to the next road',{t:'Sends it the same way as all the rest',m:'m-pkt-sameRoute'}],a:1,
      why:'A router passes each packet on to a road. It can pick a different road if one is busy.'},
    {c:'pkt-number',q:'What would go wrong if packets had no numbers?',
      opts:[{t:'Nothing, as they always arrive in order',m:'m-pkt-order'},'The routers could not move them at all','The right order could not be worked out'],a:2,
      why:'Packets can arrive in a muddle. Without numbers, the computer cannot tell which piece comes first.'},
    {c:'pkt-web',q:'Bilal types www.tea-cafe.example and a page appears. What did he type?',
      opts:['The address of a page on the web',{t:'The name of the whole internet',m:'m-pkt-webIsNet'},'The number that is on a packet'],a:0,
      why:'A URL is the address of one page. The computer uses it to fetch that page.'}
  ],

  recall:[
    {c:'ciph-why',q:'Kip leaves a scrambled note, QHFN, on the bench. Can a passer-by see there is a note?',
      opts:['Yes, but it looks like nonsense',{t:'No, scrambling makes the note vanish',m:'m-ciph-hide'},{t:'Yes, and they can read it easily'}],a:0,
      why:'Scrambling hides what the note says, not that it is there. Anyone can see the note, but without the key it looks like nonsense.'},
    {c:'pix-code',q:'Nadir’s stamp picture is black and white. How does a computer keep it?',
      opts:['As a list of numbers, one for every pixel',{t:'As a picture, with no numbers at all',m:'m-pix-smooth'},{t:'One 0 or 1 that holds every colour',m:'m-pix-colour'}],a:0,uses:['pixel'],
      why:'Every pixel is kept as a number, such as 0 for white and 1 for black. One 0 or 1 gives only two choices, so it cannot hold every colour.'},
    {c:'cpu-one',q:'A CPU runs a thousand tiny instructions in a blink. How does it do them?',
      opts:['One at a time, very fast',{t:'All at the same moment',m:'m-cpu-all'},{t:'It thinks about each one first',m:'m-cpu-thinks'}],a:0,
      why:'The CPU follows one tiny instruction after another. It is so fast that it can feel like many at once, and it does not think like a person.'},
    {c:'var-total',q:'Bolt’s Total box holds 10. He runs Total ← Total + 5. What does the box hold now?',
      opts:['15. The 10 is gone',{t:'10 and 15 together',m:'m-var-keepsOld'},{t:'Only the 5 he added'}],a:0,
      why:'Total ← Total + 5 reads the old 10, adds 5, and puts 15 in the box. A box holds one value, so the old 10 is gone.'}
  ],

  gadget:{id:'packet-pigeons',name:'Packet Pigeonholes',line:'Every piece gets a number. Even the pieces Kip dropped.'},

  next:{beats:[
    {who:'nadir',face:'happy',say:'TEA CAFE OPENS AT SIX. Hum-hum. Only one place on Gearwick Lane has tea in its name. Auntie Zeba’s café. The parcel in pigeonhole 13 is hers!'},
    {who:'kip',face:'cheer',say:'The lights, the picture, the secret note, the tiny brain, the packets. All that, just to say a café is opening?'},
    {who:'mina',face:'smug',say:'Case solved. I solved it at the same time as everyone, so that is a tie. Write it on my scoreboard.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Delivering the parcel. Right now, exactly.'},
    {scene:'cafe',who:'narrator',say:'Nadir leads the way, with the parcel under his arm. Down at the Tea Café, paper lanterns are lit, and the door is open.'},
    {who:'zeba',face:'happy',say:'There you are! Opening night. Come at six, I wrote. Come in, come in. I need good minds, and a very good secret.'}
  ],teaser:'Opening night at the Tea Café'}
});
})();
