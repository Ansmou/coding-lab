/* World 4 "Inside the Machine", chapter 17 (room 4.1): Lights On, Lights Off. Postmaster Nadir reads the parcel label made of lights.
   Toy: 4 lights, explore first, then 5 = 0101, 9 = 1001, 13 = 1101. All on = 15, so 4 lights make 16 numbers (0 to 15). The label 1101 = 8 + 4 + 1 = 13. */
(function(){
PL.word({id:'binary',w:'binary',say:'BY-nuh-ree',room:'4.1',
  mean:'A way to write numbers using only 0 and 1. Computers use it because a switch has two states, on and off.',
  ex:'Nadir held up the parcel label. The lights 1101 are binary for 13.',
  root:'It comes from a Latin word meaning two at a time. Binary uses two digits.',
  formal:'Binary is a number system with only two digits, 0 and 1. Each place is worth twice the place to its right: 1, 2, 4, 8 and so on.'});
PL.word({id:'bit',w:'bit',say:'BIT',room:'4.1',
  mean:'One 0 or one 1. It is one light that is either off or on.',
  ex:'Kip counted the bits on Nadir’s label: one, two, three, four.',
  root:'The word is short for “binary digit”.',
  formal:'A bit is a single binary digit, either 0 or 1. It is the smallest unit of data in a computer. Eight bits make one byte.'});
PL.word({id:'denary',w:'denary',say:'DEN-uh-ree',room:'4.1',
  mean:'Our everyday number system, with ten digits from 0 to 9. The number 13 is written in denary.',
  ex:'Mina said the pigeonhole number was 13 in denary, and 1101 in binary.',
  root:'It comes from a Latin word meaning ten at a time. Denary counts in tens.',
  formal:'Denary is the base-10 number system we normally use, with the digits 0 to 9. Each place is worth ten times the place to its right.'});

NEXT.concept({id:'bin-onoff',name:'Lights on, lights off',world:'machine',room:'4.1',
  sum:'A bit is one light that is off (0) or on (1). Computers use binary because a switch has two states, on and off.',
  dinner:'A light switch has two states. What could a computer do with thousands of tiny switches?',
  home:'Use 4 coins, heads up for on and tails up for off. Show a pattern, and ask a grown-up to say which coins are on.'});
NEXT.concept({id:'bin-place',name:'Place values',world:'machine',room:'4.1',
  sum:'Each light is worth twice the one on its right: 8, 4, 2, 1. Add up the lights that are on. The lights 1101 make 8 + 4 + 1 = 13.',
  dinner:'If the lights read 0101, which values are on, and what number is it?',
  home:'Write 8, 4, 2 and 1 on four pieces of paper. Turn them face up for on and face down for off. Make 5, 9 and 13.'});
NEXT.concept({id:'bin-max',name:'The biggest number',world:'machine',room:'4.1',
  sum:'Four lights can make 16 different patterns, the numbers 0 to 15. The pattern 1111 is 15, the biggest. More lights make bigger numbers.',
  dinner:'If you add a fifth light, can you count higher? How do you know?',
  home:'Use your four coins to count from 0 up to 15. Sometimes you must turn more than one coin. Write each pattern down.'});

NEXT.misc({id:'m-bin-ten',c:'bin-place',
  kid:'Read binary 10 light by light: one 2 and no 1s. That is two, not ten. We say it “one zero”.',
  parent:'Your child may read binary digits as an ordinary denary number.',
  talk:'Ask: in the lights 8, 4, 2, 1, which lights are on in 10, and what do they add up to?'});
NEXT.misc({id:'m-bin-place',c:'bin-place',
  kid:'The right light is worth 1, not the left one. The values grow to the left: 1, 2, 4, 8.',
  parent:'Your child may put the smallest place value on the wrong end.',
  talk:'Ask: which light is worth the most in a row of four lights, the left one or the right one?'});
NEXT.misc({id:'m-bin-count',c:'bin-max',
  kid:'It is easy to think 4 lights make only 4 numbers. Each light can be on or off, so 4 lights make 16 patterns, the numbers 0 to 15.',
  parent:'Your child may think the number of lights is the number of values.',
  talk:'Ask: with two lights, how many different patterns can you make?'});
NEXT.misc({id:'m-bin-why',c:'bin-onoff',
  kid:'A common idea is that computers use binary to do sums faster. The real reason is that a switch has two states, on and off, so two digits are easy to build.',
  parent:'Your child may think binary is used because it makes maths quicker.',
  talk:'Ask: which is easier to build, a switch that is on or off, or one with ten different levels?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#ffe7b0" stroke="#a87a1f" stroke-width="4"/><text x="50" y="64" font-size="'+(txt.length>3?18:30)+'" font-weight="800" text-anchor="middle" fill="#5b3a17">'+txt+'</text></svg>';}

NEXT.episode({
  id:'cs-binary',title:'Lights On, Lights Off',world:'machine',room:'4.1',age:'8+',scene:'postoffice',sky:'dusk',guest:'nadir',
  concepts:['bin-onoff','bin-place','bin-max'],words:['binary','bit','denary'],

  hook:[
    {who:'narrator',say:'Golden dusk on Gearwick Lane. The team carries the heavy parcel to the post office, where Postmaster Nadir hums over a wall of numbered pigeonholes.'},
    {who:'nadir',face:'think',say:'Hmm hmm hmm. A parcel with no name and no stamp? Only four little lights on the label. Hmm.'},
    {who:'mina',face:'smug',say:'I can read it. On, on, off, on. Put a tick on my scoreboard.'},
    {who:'bolt',face:'happy',say:'Beep-boop. I blink it back. On, on, off, on. Doing exactly that.'},
    {who:'kip',face:'think',say:'But WHY would anyone write a label with lights? Why not just write the address?'},
    {who:'nadir',face:'happy',say:'The far depot sends labels as lights. Each lamp is on or off, and together they make a number. I think it is a pigeonhole number.'},
    {who:'hana',face:'think',say:'Then let us make numbers with four lamps. First a guess. How many different numbers can four on-or-off lamps make, if all off counts as 0?'}
  ],

  predict:{q:'Four lamps, each one on or off. How many different numbers can they make, counting 0 for all lamps off?',c:'bin-max',truth:'sixteen',opts:[
    {k:'sixteen',label:'16 numbers',icon:icon('16')},
    {k:'four',label:'4 numbers, one a lamp',icon:icon('4'),m:'m-bin-count'},
    {k:'eight',label:'8 numbers, two a lamp',icon:icon('8')}]},

  toyTip:'Tap the lights to turn them on and off, and watch the number. Turn all four on to see the biggest. Then press Ready for a challenge and make 5, 9 and 13.',

  toy:{type:'bits',mode:'number',prompt:'Tap the lights. Each lamp is worth double the one on its right.',bits:4,targets:[5,9,13],place:true,explore:true},

  reveal:[
    {who:'hana',face:'happy',say:function(E){
      if(E.pred==='sixteen')return 'You said 16. The toy agrees: all lamps off is 0, and all four on is 8 + 4 + 2 + 1 = 15. That is 0 up to 15, sixteen numbers. Well guessed!';
      if(E.pred==='four')return 'You said 4. Each lamp has TWO choices, on or off, so the choices multiply: 2 × 2 × 2 × 2 = 16. All four on makes 15, so the numbers are 0 to 15.';
      return 'You said 8. That is three lamps: 2 × 2 × 2 = 8. A fourth lamp doubles it again to 2 × 2 × 2 × 2 = 16. All four on makes 15, so the numbers are 0 to 15.';
    }},
    {who:'hana',face:'think',say:'Each lamp is a {{bit}}: one light, 0 for off and 1 for on. The label on, on, off, on is written 1101.'},
    {who:'nadir',face:'happy',say:'Numbers written with only 0 and 1 are {{binary}}. Computers use it because a switch has two states, on and off. Hmm hmm. Easy to build, hard to mix up.'},
    {who:'kip',face:'think',say:'But WHY not a lamp with ten brightness levels? Then we would not need so many lamps.'},
    {who:'nadir',face:'think',say:'A lamp with ten levels is easy to confuse. Is that level six or seven? On or off, you can always tell.'},
    {who:'hana',face:'happy',say:'Our everyday numbers are {{denary}}, with ten digits, 0 to 9. Binary has two. Each lamp is worth double the one on its right: 1, 2, 4, 8.'},
    {who:'mina',face:'smug',say:'So 1101: the 8 is on, the 4 is on, the 2 is off, the 1 is on. 8 + 4 + 1 = 13. I knew that.'},
    {who:'hana',face:'think',say:'Did you know it before you made 13 in the toy, Mina?'},
    {who:'mina',face:'worry',say:'I knew it... second. Do not write that down.'},
    {who:'bolt',face:'happy',say:'Beep-boop. I read 1101 as one thousand one hundred and one. Doing exactly that.'},
    {who:'hana',face:'happy',say:'Say it as “one, one, zero, one”, Bolt. It is a binary number, and in denary it is 13. The left lamp is the biggest one, worth 8.'}
  ],

  why:[
    {q:'But WHY only 0 and 1?',a:'A switch has two states, on and off. Two digits fit that exactly, so a computer can be built from millions of tiny switches.'},
    {q:'But WHY is the right lamp worth 1?',a:'Each lamp is worth double the one on its right. So you start at 1 on the right, then 2, 4 and 8 as you go left.'},
    {q:'But WHY do four lamps make 16 numbers?',a:'Each lamp has 2 choices, so 2 × 2 × 2 × 2 = 16 patterns. They are the numbers 0 to 15, because all off is 0.'},
    {q:'But WHY is binary 10 not ten?',a:'The places in binary are worth 2 and 1, not 10 and 1. In 10, the 2 is on and the 1 is off, so it makes two.'}
  ],

  turn:[
    {type:'teach',c:'bin-onoff',q:'Kip says: “Computers use binary because 0 and 1 make the sums quicker.” What do you tell him?',
      opts:['No. It is because a switch has only two states',{t:'Yes, 0 and 1 make the sums quicker',m:'m-bin-why'},{t:'Computers cannot count past the number 1'}],a:0,uses:['binary'],
      why:'The real reason is that a switch has two states, on and off, and two digits fit that. It is not about speed. Computers can count far past 1, by using many bits.'},
    {type:'num',c:'bin-place',q:'Nadir’s four lights have the values 8, 4, 2 and 1. They read 1100. What number is that?',a:12,unit:'',min:0,max:20,step:1,
      wrong:{'3':'m-bin-place'},
      why:'The 8 and the 4 are on, so 8 + 4 = 12. The answer 3 comes from putting 1 on the left, but the biggest value, 8, is on the left.'},
    {type:'fill',c:'bin-place',q:'To show 10 with the values 8, 4, 2 and 1, the lights worth 8 and ___ must be on.',bank:['2','1','4'],a:'2',
      why:'8 + 2 = 10, so the 8 and the 2 are on. 8 + 1 would make 9, and 8 + 4 would make 12.'},
    {c:'bin-place',q:'The lights 8, 4, 2, 1 read 0010. What is that number in denary?',
      opts:['2, because the light worth 2 is on',{t:'10, ten, because it says one zero',m:'m-bin-ten'},{t:'1, because only one light is on'}],a:0,uses:['denary'],
      why:'Only the light worth 2 is on, so the number is 2. The digits 10 would be ten only in denary. Binary places are worth 2 and 1, not 10 and 1.'},
    {c:'bin-max',q:'Nadir’s cupboard has 3 lamps. How many different numbers can they make, counting 0?',
      opts:['8, every number from 0 to 7',{t:'Only 3, one for each lamp',m:'m-bin-count'},{t:'6, two for each lamp'}],a:0,
      why:'Each lamp has 2 choices, so 2 × 2 × 2 = 8 patterns, the numbers 0 to 7. One lamp does not mean one number.'},
    {hard:true,c:'bin-max',q:'Eight lamps are worth 128, 64, 32, 16, 8, 4, 2 and 1. All eight are on. What is the biggest number?',
      opts:['255',{t:'256'},{t:'8',m:'m-bin-count'}],a:0,
      why:'128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255. Eight lamps make 256 patterns, but they start at 0, so the biggest number is 255. And 8 is only the count of lamps.'}
  ],

  more:[
    {c:'bin-onoff',q:'Why is a lamp that is just on or off easier to read than a lamp with ten brightness levels?',
      opts:[{t:'On and off let you do sums much faster',m:'m-bin-why'},'A lamp with ten levels can never light up','On and off are very hard to mix up'],a:2,
      why:'With only two states you can always tell which one you see. With ten levels, is it six or seven?'},
    {type:'fill',c:'bin-onoff',q:'Three lamps are on, off, on. Written with 0 and 1, that is ___.',bank:['101','010','111'],a:'101',
      why:'A lamp that is on is 1 and a lamp that is off is 0. So on, off, on is 101.'},
    {type:'num',c:'bin-place',q:'Four lamps are worth 8, 4, 2 and 1. They read 1011. What number is that?',a:11,unit:'',min:0,max:30,step:1,
      wrong:{'13':'m-bin-place'},
      why:'The 8, the 2 and the 1 are on, so 8 + 2 + 1 = 11. The right lamp is worth 1.'},
    {c:'bin-place',q:'Four lamps are worth 8, 4, 2 and 1. Which pattern shows 5?',
      opts:[{t:'1010',m:'m-bin-place'},'0101','0011'],a:1,
      why:'5 is 4 + 1, so the 4 lamp and the 1 lamp are on: 0101. The pattern 1010 is 8 + 2 = 10.'},
    {type:'num',c:'bin-max',q:'Nadir has only 2 lamps, worth 2 and 1. What is the biggest number they can show?',a:3,unit:'',min:0,max:10,step:1,
      wrong:{'2':'m-bin-count'},
      why:'With both lamps on, 2 + 1 = 3. The two lamps can show 0, 1, 2 and 3.'},
    {c:'bin-max',q:'Kip has 4 lamps and wants to show the number 16. Can he?',
      opts:['No, four lamps stop at 15, so he needs more',{t:'No, four lamps can only count as far as 4',m:'m-bin-count'},'Yes, he turns all four of the lamps on'],a:0,
      why:'All four lamps on makes 8 + 4 + 2 + 1 = 15. To reach 16 he needs another lamp.'}
  ],

  recall:[
    {c:'list-pos',q:'A shelf list holds 9, 4 and 6, one value in each box. Which value is in position 1?',
      opts:['9, it is in the first box',{t:'4, as positions start at 0',m:'m-list-zero'},{t:'1, the position number',m:'m-list-posValue'}],a:0,
      why:'In this list the first position is 1, and it holds 9. The position is the box number. The value is what is inside the box.'},
    {c:'bool-and',q:'A lamp lights only when switch A AND switch B are both on. Switch A is on, switch B is off. What does the lamp do?',
      opts:['Stays off, AND needs both',{t:'Lights up, one switch is enough',m:'m-bool-andOne'},{t:'Glows half bright'}],a:0,
      why:'AND needs both switches on. Here only one is on, so the lamp stays off. A lamp is either on or off, never half.'},
    {c:'while-zero',q:'A loop says: WHILE the bucket is empty, add one cup. The bucket is already full. How many cups are added?',
      opts:['None, it checks first',{t:'One, it checks after the first go',m:'m-while-afterCheck'},{t:'It adds cups for ever and ever'}],a:0,
      why:'WHILE checks before each go. The bucket is not empty, so the answer is no, and the loop runs zero times.'},
    {c:'trace-testdata',q:'A lift carries 1 to 6 people. Hana wants test numbers that are most likely to find a bug. Which should she pick?',
      opts:['The edges, 1 and 6',{t:'The middle ones, 3 and 4',m:'m-trace-normalOnly'},{t:'Only the number 100'}],a:0,
      why:'Bugs hide at the edges, so test the edge values 1 and 6. Middle numbers would pass even if the edges were wrong.'}
  ],

  gadget:{id:'bit-lantern',name:'Bit Lantern',line:'Four lamps, sixteen moods.'},

  next:{beats:[
    {who:'nadir',face:'cheer',say:'Thirteen! Pigeonhole 13, the one with the brass hook. Hmm hmm hmm. Mina, you may hold the door.'},
    {who:'narrator',say:'Nadir slides the parcel into pigeonhole 13. It fits with a soft thump. Then Kip peers in, and there on the lid is a picture.'},
    {who:'kip',face:'wow',say:'It is made of tiny black and white squares, like a brick wall. But WHY is a picture made of squares?'},
    {who:'mina',face:'smug',say:'It looks like a tall tower. I saw it first. That is one more on my scoreboard.'},
    {who:'hana',face:'think',say:'Squares that are on or off. Hmm. Where have we seen that before?'}
  ],teaser:'A box covered in squares'}
});
})();
