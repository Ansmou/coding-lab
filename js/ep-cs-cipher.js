/* World 4 "Inside the Machine", chapter 19 (room 4.3): Secret Shift. A letter wheel with a key stepper decodes the note found in the parcel.
   Canvas toy: key 0..25. Encode shows HELLO XYZ; decode shows the note PHHW DW WKH FORFN WRZHU (19 letters).
   Key 3: HELLO -> KHOOR, XYZ -> ABC, and the note decodes to MEET AT THE CLOCK TOWER. Key 5 on the note gives KCCR YR RFC AJMAI RMUCP. */
(function(){
PL.word({id:'encryption',w:'encryption',say:'en-KRIP-shun',room:'4.3',
  mean:'Scrambling a message so that only someone with the cipher key can read it. A cipher is a set of rules for scrambling letters.',
  ex:'Someone turned MEET AT THE CLOCK TOWER into PHHW DW WKH FORFN WRZHU. That is encryption.',
  root:'It comes from a Greek word meaning hidden. Encrypted writing hides what a message says, not that the message exists.',
  formal:'Encryption is the process of scrambling data. Anyone without the key to unscramble it cannot understand it.'});
PL.word({id:'cipherkey',w:'cipher key',say:'SY-fer KEE',room:'4.3',
  mean:'The secret number that tells you how to scramble and unscramble a message. In a shift cipher, it is how many places each letter moves.',
  ex:'The note used cipher key 3, so every letter moved 3 places along the alphabet.',
  root:'A door key opens a lock. The cipher key opens the scrambled message.',
  formal:'A cipher key is the information used to encrypt and decrypt a message. In a Caesar cipher, it is the shift number.'});

NEXT.concept({id:'ciph-shift',name:'Shift the letters',world:'machine',room:'4.3',
  sum:'A shift cipher moves every letter along the alphabet by the same number of places. With a shift of 3, A becomes D and HELLO becomes KHOOR. At the end it wraps round, so X becomes A.',
  dinner:'With a shift of 3, what does Z become, and why?',
  home:'Write the alphabet in a row on paper, and write a second row slid along by 3 places. Use it to write a short word in code.'});
NEXT.concept({id:'ciph-key',name:'The key is the number',world:'machine',room:'4.3',
  sum:'The cipher key is the shift number, such as 3. To read the message, you need to know it. To decode, shift each letter back by the same number.',
  dinner:'If you have the scrambled message but not the shift number, why is it hard to read?',
  home:'Make a code wheel from two paper circles. Pick a key, write a short message, and ask a grown-up to decode it using the key.'});
NEXT.concept({id:'ciph-why',name:'Why scramble a message?',world:'machine',room:'4.3',
  sum:'Encryption scrambles a message so that only someone with the key can read it. People can still see the message, but it looks like nonsense.',
  dinner:'Why do people scramble messages even when everyone can see them?',
  home:'Write a short message in code and leave it on the table. Talk about it: does the code hide that a message is there, or only what it says?'});

NEXT.misc({id:'m-ciph-noWrap',c:'ciph-shift',
  kid:'Picture the alphabet as a circle that wraps round. With a shift of 3, X becomes A, Y becomes B and Z becomes C. So Z has a partner.',
  parent:'Your child may think the shift stops at the end of the alphabet.',
  talk:'Ask: if you count 3 letters on from Y, where do you end up?'});
NEXT.misc({id:'m-ciph-hide',c:'ciph-why',
  kid:'It is easy to think encryption hides that a message exists. Everyone can see the scrambled message. Encryption only hides what it says.',
  parent:'Your child may think an encrypted message cannot be seen at all.',
  talk:'Ask: if you see a note full of nonsense letters, do you know there is a message?'});
NEXT.misc({id:'m-ciph-keyPassword',c:'ciph-key',
  kid:'In this cipher, the key is a number, not a secret word. It is the shift, like 3, and it tells you how far to move each letter.',
  parent:'Your child may think the cipher key is a secret word rather than the shift number.',
  talk:'Ask: what does the key 3 tell you to do to each letter?'});
NEXT.misc({id:'m-ciph-backSame',c:'ciph-key',
  kid:'You are not alone if you think you decode by shifting forward again. To decode, shift each letter back by the same number. With key 3, K goes back to H.',
  parent:'Your child may shift in the same direction when decoding.',
  talk:'Ask: if A became D, what must you do to get from D back to A?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#bfe6e1" stroke="#2a7f77" stroke-width="4"/><text x="50" y="64" font-size="30" font-weight="800" text-anchor="middle" fill="#17423f">'+txt+'</text></svg>';}

NEXT.episode({
  id:'cs-cipher',title:'Secret Shift',world:'machine',room:'4.3',age:'8+',scene:'postoffice',sky:'dusk',guest:'nadir',
  concepts:['ciph-shift','ciph-key','ciph-why'],words:['encryption','cipherkey'],

  hook:[
    {who:'narrator',say:'Golden dusk at the post office. Mina unfolds the note from under the parcel lid and holds it under Nadir’s lamp. Five words of nonsense: <b>PHHW DW WKH FORFN WRZHU</b>.'},
    {who:'kip',face:'think',say:'Is that a secret language? I only speak mango. But WHY does it have so many H’s?'},
    {who:'bolt',face:'happy',say:'Beep-boop. Reading it out loud. Puh-huh-huh-wuh. Duh-wuh. Doing exactly that. Nobody is clapping. Beep.'},
    {who:'nadir',face:'happy',say:'Hmm-hmm. I carry nonsense sometimes, but never tidy nonsense. Look, there are spaces between the words, just like ours. Only the letters are odd.'},
    {who:'mina',face:'smug',say:'Easy. It is a hidden message. That is the whole point of a secret code: nobody can tell it is even there. I knew that.'},
    {who:'hana',face:'think',say:'Mina, you are holding it. You can see it. So what, exactly, is hidden?'},
    {who:'mina',face:'worry',say:'The words. Not the paper. I meant the words. Scoreboard stays as it is.'},
    {who:'hana',face:'happy',say:'Good. Here is my Shift Wheel, with two rings of letters. Turn the inside ring and every letter sits over a new partner. The same turn for every letter.'},
    {who:'hana',face:'think',say:'Turn it 3 clicks and A sits over D. But the alphabet ends at Z. Make a guess before you touch the wheel.'}
  ],

  predict:{q:'The wheel is turned 3 clicks, so A becomes D. What does the letter Z become?',c:'ciph-shift',truth:'c',opts:[
    {k:'c',label:'C, the alphabet wraps round',icon:icon('C')},
    {k:'none',label:'Nothing, the alphabet stops',icon:icon('?'),m:'m-ciph-noWrap'},
    {k:'z',label:'Z, it stays the same',icon:icon('Z')}]},

  toyTip:'Set the key to 3 and press Run it. Watch HELLO XYZ change. Then switch on Decode the note, keep the key at 3, and run it again.',

  toy:function(api){
    var S=api.state;
    var AB='ABCDEFGHIJKLMNOPQRSTUVWXYZ',N=AB.length;   /* 26 letters on the wheel */
    var DUR=.4;                                          /* seconds per letter while the message runs */
    var START=1;
    var ENC=['HELLO XYZ'],DEC=['PHHW DW WKH','FORFN WRZHU'];
    var CX=156,CY=170,STEP=Math.PI*2/N;
    var INK='#17423f',INK2='#3d6d68',GOLD='#ffd23f';
    S.key=START;S.kd=START;S.dec=false;S.run=false;S.t=0;S.shown=0;S.done=false;S.clock=0;S.seen={};
    var stepEl,decEl;

    function shift(ch,k){var i=AB.indexOf(ch);return i<0?ch:AB[(((i+k)%N)+N)%N];}
    function lines(){return S.dec?DEC:ENC;}
    function letters(){var out=[];lines().forEach(function(ln,r){for(var c=0;c<ln.length;c++)if(AB.indexOf(ln[c])>-1)out.push({r:r,c:c,ch:ln[c]});});return out;}
    function conv(ch){return S.dec?shift(ch,-S.key):shift(ch,S.key);}
    function outLines(){return lines().map(function(ln){var o='';for(var c=0;c<ln.length;c++)o+=conv(ln[c]);return o;});}
    function wrapped(ch){var i=AB.indexOf(ch);return S.dec?(i-S.key<0):(i+S.key>=N);}
    function wipe(){S.run=false;S.t=0;S.shown=0;S.done=false;}
    function click(el){if(el&&typeof el.onclick==='function')el.onclick();}

    stepEl=api.stepper('Key',0,25,START,function(v){S.key=v;wipe();if(stepEl&&stepEl.querySelector){var l=stepEl.querySelector('.lab');if(l)l.textContent='Key '+v;}});
    if(stepEl&&stepEl.querySelector){var dots=stepEl.querySelector('.dots');if(dots&&dots.style)dots.style.display='none';var l0=stepEl.querySelector('.lab');if(l0)l0.textContent='Key '+START;}
    api.button('Run it ▶',function(){S.kd=S.key;S.run=true;S.t=0;S.shown=0;S.done=false;},'go big');
    decEl=api.toggle('Decode the note',function(on){S.dec=on;wipe();});
    api.button('↺ Start again',function(){
      if(S.dec)click(decEl);
      var bs=(stepEl&&stepEl.querySelectorAll)?stepEl.querySelectorAll('.step'):[];
      for(var i=0;i<30&&S.key!==START;i++){var b=S.key>START?bs[0]:bs[1];if(!b||typeof b.onclick!=='function')break;b.onclick();}
      S.key=START;S.kd=START;S.dec=false;S.seen={};wipe();
    });

    function finish(){
      var o=outLines().join(' '),k=S.key,msg;
      S.done=true;S.shown=letters().length;
      if(k===0){api.say('Key 0 moves nothing, so every letter stays the same. Turn the key up and run it again.','hana');return;}
      if(window.SFX&&SFX.ding)SFX.ding();
      if(S.dec){
        S.seen.dec=1;
        msg=k===3?'Key 3 turns the note into '+o+'!':'Key '+k+' gives '+o+'. Nonsense! Only the right key reads the note. Try key 3.';
      }else{
        S.seen.enc=1;
        msg='Key '+k+': HELLO XYZ becomes '+o+'.'+(k===3?' Now switch on Decode the note.':' Try key 3 next.');
      }
      api.ran({key:k,decode:S.dec,out:o});
      api.say(msg,'hana');
    }

    api.onTick(function(dt){
      S.clock+=dt;
      var d=S.key-S.kd;
      if(Math.abs(d)<.01)S.kd=S.key;else S.kd+=d*Math.min(1,dt*8);
      if(S.run){
        S.t+=dt;
        var n=letters().length;
        S.shown=Math.min(n,Math.floor(S.t/DUR)+1);
        if(S.t>=n*DUR){S.run=false;finish();}
      }
    });

    /* ---------- drawing ---------- */
    function bg(){
      var g=ctx.createLinearGradient(0,0,0,340);g.addColorStop(0,'#eaf6f3');g.addColorStop(1,'#d3ebe6');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
    }
    function ang(pos){return -Math.PI/2+pos*STEP;}
    function wedge(pos,r0,r1,col){
      var a0=ang(pos)-STEP/2,a1=ang(pos)+STEP/2;
      ctx.beginPath();ctx.arc(CX,CY,r1,a0,a1);ctx.arc(CX,CY,r0,a1,a0,true);ctx.closePath();ctx.fillStyle=col;ctx.fill();
    }
    function wheel(cur){
      circ(CX,CY,148,'#fff6dc','#2a7f77',3);
      circ(CX,CY,112,'#bfe6e1','#2a7f77',3);
      circ(CX,CY,80,'#fffdf6','#2a7f77',3);
      if(cur){wedge(cur.pos,112,148,GOLD);wedge(cur.pos,80,112,GOLD);}
      for(var i=0;i<N;i++){
        var a=ang(i);
        txt(AB[i],CX+Math.cos(a)*130,CY+Math.sin(a)*130+6,19,INK,'center','800');
        var b=ang(i-S.kd);
        txt(AB[i],CX+Math.cos(b)*97,CY+Math.sin(b)*97+6,18,'#1f5f58','center','800');
      }
      txt('Key',CX,CY-22,18,INK2,'center','800');
      txt(String(S.key),CX,CY+22,44,INK,'center','800');
    }
    function row(str,y,shownCount,startIdx,hiIdx,isOut){
      var adv=16,x0=336,idx=startIdx;
      for(var c=0;c<str.length;c++){
        var ch=str[c];
        if(AB.indexOf(ch)<0){continue;}
        var x=x0+c*adv+adv/2;
        if(idx===hiIdx){rr2(x-adv/2,y-20,adv,28,6);ctx.fillStyle='rgba(255,210,63,.6)';ctx.fill();}
        if(isOut)txt(idx<shownCount?conv(ch):'_',x,y,21,idx<shownCount?INK:'#9bb8b3','center','800');
        else txt(ch,x,y,21,INK,'center','800');
        idx++;
      }
    }
    api.onDraw(function(){
      bg();
      var L=letters(),cur=null,hi=-1,ls=lines();
      if(S.run&&L.length){
        hi=Math.min(L.length-1,Math.floor(S.t/DUR));
        var ci=AB.indexOf(L[hi].ch);
        cur={pos:S.dec?(((ci-S.key)%N)+N)%N:ci,ch:L[hi].ch};
      }
      wheel(cur);
      panel(318,12,196,316,'rgba(255,253,246,.95)','#8cc5bd');
      txt(S.dec?'Decode':'Scramble',416,42,22,INK,'center','800');
      txt('IN',336,72,17,INK2,'left','800');
      var start=0,outs=ls.map(function(){return 0;}),i,k=0;
      for(i=0;i<ls.length;i++){outs[i]=k;for(var c=0;c<ls[i].length;c++)if(AB.indexOf(ls[i][c])>-1)k++;}
      for(i=0;i<ls.length;i++)row(ls[i],98+i*28,S.shown,outs[i],hi,false);
      txt('OUT',336,168,17,INK2,'left','800');
      for(i=0;i<ls.length;i++)row(ls[i],194+i*28,S.shown,outs[i],hi,true);
      /* status */
      ctx.font='800 19px Quicksand, sans-serif';ctx.fillStyle=INK;ctx.textAlign='left';
      var st;
      if(S.run&&cur){
        st=cur.ch+' becomes '+conv(cur.ch)+'.';
        wrap(st,334,262,170,22);
        if(wrapped(cur.ch)){ctx.fillStyle='#b8550a';ctx.fillText('Wrapped round!',334,286);}
      }else if(S.done){
        wrap(S.key===0?'Key 0 changes nothing.':'Done with key '+S.key+'.',334,262,170,22);
      }else{
        wrap('Pick a key, then press Run it.',334,262,170,22);
      }
      ctx.textAlign='left';
    });
    api.cleanup=function(){};
  },

  reveal:[
    {who:'hana',face:'happy',say:function(E){
      if(E.pred==='c')return 'You said Z becomes C. The toy agrees: with key 3, X, Y and Z become A, B and C. The wheel is a circle, so it wraps round. Well guessed!';
      if(E.pred==='none')return 'You said Z has no partner. But the wheel is a circle with no end. After Z comes A again, so X, Y and Z become A, B and C.';
      return 'You said Z stays as Z. Every letter moves the same number of places, Z too. It wraps round to the start, so Z becomes C.';
    }},
    {who:'hana',face:'think',say:'Look at HELLO. With key 3, H goes to K, E goes to H, L goes to O, and O goes to R. HELLO becomes KHOOR. Every letter moved 3 places, the same each time.'},
    {who:'kip',face:'think',say:'But WHY is it a wheel? A plain line of letters would do. I would put it on the bench, next to the mango.'},
    {who:'hana',face:'smug',say:'And what happens when a line runs out, Kip? A wheel never runs out. Turn it all 26 clicks and every letter is home again. That is why the key stops at 25.'},
    {who:'hana',face:'happy',say:'Now the note. With key 3, PHHW DW WKH FORFN WRZHU becomes MEET AT THE CLOCK TOWER. Each letter moved BACK 3 places. P goes back to M.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Shifting forward 3, again. Doing exactly that. P becomes S. The note now says SKKZ. Beep.'},
    {who:'hana',face:'think',say:'Bolt did exactly what we said, and we never said which way. To read a note, go back by the same number. Going forward only scrambles it twice.'},
    {who:'hana',face:'happy',say:'Scrambling a message so only the right person can read it is {{encryption}}. The number that says how far to move, here 3, is the {{cipherkey}}.'},
    {who:'mina',face:'smug',say:'So the key is a secret word. Like “swordfish”. I knew that. Writing it down.'},
    {who:'hana',face:'think',say:'It is a number, Mina: how far to move each letter. Try key 5 on the note. You get KCCR YR RFC AJMAI RMUCP. Only key 3 makes every word a real one.'},
    {who:'nadir',face:'happy',say:'Hmm-hmm. Everyone at my counter saw this note. Encryption does not hide that a note exists. It hides what the note says.'},
    {who:'kip',face:'think',say:'But WHY scramble a note that everyone can see?'},
    {who:'nadir',face:'happy',say:'A note passes through many hands. Scrambled, it only makes sense to someone who knows the key. The rest see nonsense, and hum.'},
    {who:'hana',face:'smug',say:'One warning. A computer can try all 25 keys in a blink, so real encryption uses far trickier keys. But the idea is the same.'},
    {who:'mina',face:'cheer',say:'MEET AT THE CLOCK TOWER. First to say it out loud. That is me. Scoreboard.'}
  ],

  why:[
    {q:'But WHY does the wheel wrap round?',a:'The alphabet has only 26 letters, and every shift must land on a letter. A wheel has no end, so after Z it comes back to A.'},
    {q:'But WHY go back to decode?',a:'Scrambling moved every letter forward 3 places. To undo it, move every letter back 3. Going forward again only scrambles it more.'},
    {q:'But WHY is the key a number?',a:'The wheel moves letters by counting places, so a number is all it needs. Key 3 says: move 3 places. It is not a word.'},
    {q:'But WHY scramble a note that anyone can see?',a:'Scrambling does not stop people seeing the note. It stops them reading it. Only someone with the key can turn it back into words.'}
  ],

  turn:[
    {type:'teach',c:'ciph-shift',q:'Bolt shows his working: “Key 3, letter Y. One step is Z. There is nothing after Z, so Y gets no partner. Beep.” Where is the slip?',
      opts:['After Z comes A again, so Y becomes B',{t:'No slip: Y really has no partner',m:'m-ciph-noWrap'},'The first step: Y just becomes Z'],a:0,
      why:'The wheel is a circle. Y moves 3 places: Z, then A, then B. So Y becomes B. A letter near the end still has a partner.'},
    {type:'num',c:'ciph-shift',q:'Hana turns the wheel until A sits over E. What key is the wheel on?',a:4,unit:'places',min:0,max:10,step:1,
      why:'Count the places from A to E: B is 1, C is 2, D is 3, E is 4. A moved 4 places, so the key is 4.'},
    {c:'ciph-key',q:'Hana says: “The cipher key is 5.” What does the key tell you?',
      opts:['How many places each letter moves',{t:'A secret word that unlocks the note',m:'m-ciph-keyPassword'},'Which letter of the note to read first'],a:0,uses:['cipherkey'],
      why:'The cipher key is a number. Key 5 means every letter moves 5 places. It is not a word, and it does not pick a letter.'},
    {type:'fill',c:'ciph-key',q:'A note was made with key 3. To decode it, the letter K goes back to ___.',bank:['H',{t:'N',m:'m-ciph-backSame'},'J'],a:'H',
      why:'Decoding goes back 3 places: K, J, I, H. So K becomes H. The N is 3 places forward, and that scrambles the letter even more.'},
    {c:'ciph-why',q:'A card full of nonsense letters sits on the counter. Which is true?',
      opts:['Everyone sees it, only a key holder reads it',{t:'Nobody knows it is a message, so it is hidden',m:'m-ciph-hide'},'Not even the sender can ever read it'],a:0,
      why:'Encryption hides what a message says, not that it exists. Everyone can see the card. The sender can read it too, using the key.'},
    {c:'ciph-shift',q:'Kip uses key 1 on the word ZAP. What does he write?',
      opts:['ABQ',{t:'ZBQ, because Z has no partner',m:'m-ciph-noWrap'},'YZO'],a:0,
      why:'Key 1 moves every letter one place on. Z wraps round to A, A goes to B, and P goes to Q. So ZAP becomes ABQ.'}
  ],

  more:[
    {c:'ciph-shift',q:'With key 2, what does the word YES become?',
      opts:[{t:'YGU',m:'m-ciph-noWrap'},'AGU','WCQ'],a:1,
      why:'Y moves 2 places and wraps round: Z, then A. E goes to G and S goes to U.'},
    {type:'num',c:'ciph-shift',q:'A shift cipher turns the letter X into C. How many places forward did X move?',a:5,unit:'places',min:0,max:25,step:1,
      why:'Count on and wrap round: Y is 1, Z is 2, A is 3, B is 4, C is 5.'},
    {c:'ciph-key',q:'A note was scrambled with key 4. What do you do to read it?',
      opts:['Move every letter back 4 places',{t:'Move every letter forward 4 places',m:'m-ciph-backSame'},'Move only the first letter back 4 places'],a:0,
      why:'Every letter moved forward 4 places, so every letter must go back 4 places.'},
    {c:'ciph-key',q:'Which of these could be the key for Hana’s letter wheel?',
      opts:[{t:'The word MANGO',m:'m-ciph-keyPassword'},'The whole note','The number 7'],a:2,
      why:'In a shift cipher the key is a number. It tells you how many places each letter moves.'},
    {c:'ciph-why',q:'Bilal wants to send a note that only his friend can understand. What should he do?',
      opts:[{t:'Scramble it, so nobody can see there is a note',m:'m-ciph-hide'},'Write it very small, in ordinary words','Scramble it with a key that his friend knows'],a:2,
      why:'Others may still see the note, but it looks like nonsense. His friend has the key and can read it.'},
    {c:'ciph-why',q:'Nadir has no key. He glances at a scrambled note. What can he tell?',
      opts:[{t:'Nothing, as he cannot even see it is a note',m:'m-ciph-hide'},'There is a note, but not what it says','What it says, as long as he reads slowly'],a:1,
      why:'Encryption does not hide that a note exists. It hides what the note says.'}
  ],

  recall:[
    {c:'bin-place',q:'Four lamps are worth 8, 4, 2 and 1 from left to right. Only the 2-lamp is on, so the pattern is 0010. What number is that?',
      opts:['2',{t:'10',m:'m-bin-ten'},{t:'4',m:'m-bin-place'}],a:0,
      why:'Only the 2-lamp is on, so the number is 2. The pattern 0010 is not ten. And the right lamp is worth 1, not the left one, so 4 is wrong too.'},
    {c:'pix-grid',q:'Kip makes a cat picture 8 pixels wide. Mina makes the same cat 80 pixels wide in the same space. What is different?',
      opts:['Mina’s squares are smaller: it is sharper',{t:'Mina’s picture is bigger, but not any sharper',m:'m-pix-moreBetter'},'Kip’s squares are smaller, so his is sharper'],a:0,
      why:'More pixels in the same space means smaller squares and finer detail. Mina’s picture is not bigger, it is sharper.'},
    {c:'bin-onoff',q:'Why do computers use binary, only 0 and 1?',
      opts:['A switch has two states, on and off',{t:'Binary makes the sums much faster',m:'m-bin-why'},'Computers cannot learn digits like 7 or 9'],a:0,
      why:'A switch is either on or off, so two digits are easy to build. Binary is not used for speed in sums.'},
    {c:'srch-notthere',q:'Bolt flips through all 5 cards on a shelf, looking for a green book. It is not there. What is true?',
      opts:['The search worked: the book is not there',{t:'The search failed, so Bolt must try again',m:'m-srch-gone'},{t:'He could have stopped after 2 cards',m:'m-srch-stopEarly'}],a:0,
      why:'Bolt checked every card, so he knows the book is missing. That is a good answer. He could not know before checking the last card.'}
  ],

  gadget:{id:'shift-wheel',name:'Shift Wheel',line:'Turn it 3 clicks. Turn it 26 and nothing happens, loudly.'},

  next:{beats:[
    {who:'nadir',face:'happy',say:'MEET AT THE CLOCK TOWER. Then we shall meet there. Hmm-hmm. I will bring my cap, and Bolt can bring the parcel.'},
    {who:'bolt',face:'cheer',say:'Beep-boop. Bringing the parcel. Doing exactly that. The parcel is now on my head. Beep.'},
    {who:'narrator',scene:'clocktower',say:'At the foot of the clock tower, a small door stands open. Behind the great clock face, something tiny is clicking, quietly and steadily.'},
    {who:'narrator',say:'A thin voice, like a ticking clock, says: <b>Fetch... decode... execute.</b> Then, again: <b>Fetch... decode... execute.</b>'},
    {who:'kip',face:'wow',say:'The tower is talking! Is it a person? Why is it not eating anything?'}
  ],teaser:'A tiny brain in the tower'}
});
})();
