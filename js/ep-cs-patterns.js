/* World 2 "The Clockwork Garden", chapter 7 (room 2.2): Shapes From Steps. Spot a pattern, then put a loop inside a loop.
   The border of a 4 by 4 flowerbed: repeat 4 [ repeat 3 [forward], turn right ] = 4 blocks, 12 forward steps, 16 commands, 12 cells painted (16 blocks flat). */
(function(){
PL.word({id:'pattern',w:'pattern',say:'PAT-ern',room:'2.2',
  mean:'Something that repeats in a way you can spot, like stripes, or the four equal sides of a square.',
  ex:'Mina spotted the pattern in Gulnar’s flowerbed: walk three, turn, walk three, turn.',
  root:'It comes from an old word for a model to copy. A pattern is a shape you can copy again and again.',
  formal:'A pattern is a set of things that repeats in a regular, predictable way. Spotting patterns helps us write shorter algorithms.'});
PL.word({id:'nested',w:'nested loop',say:'NES-tid LOOP',room:'2.2',
  mean:'A loop inside another loop. The inner loop does all its goes each time the outer loop goes round once.',
  ex:'Bolt painted a square with a nested loop: the outer loop turned, and the inner loop walked three cells.',
  root:'Nested means tucked inside, like a set of boxes that fit one inside another.',
  formal:'A nested loop is a loop placed inside another loop. The inner loop runs completely each time the outer loop repeats once.'});

NEXT.concept({id:'pat-spot',name:'Spot the pattern',world:'loops',room:'2.2',
  sum:'A pattern is a part that repeats. Spot it, and you can write it once inside a loop. A square path repeats “walk, turn” four times.',
  dinner:'Can you find a repeating pattern on a tiled floor or on cloth? Say what repeats.',
  home:'Draw a border pattern on paper with two shapes, such as circle, triangle, circle, triangle. Say which part repeats.'});
NEXT.concept({id:'pat-nest',name:'A loop inside a loop',world:'loops',room:'2.2',
  sum:'A nested loop is a loop inside another loop. The inner loop does all its goes each time the outer loop goes round once.',
  dinner:'A week has 7 days, and each day has 3 meals. Which is the outer loop and which is the inner loop?',
  home:'Use coins to make 3 rows with 4 coins in each row. Say it as “a loop inside a loop”, and count the coins.'});
NEXT.concept({id:'pat-multiply',name:'Count by multiplying',world:'loops',room:'2.2',
  sum:'The inner count times the outer count gives the total number of goes. Repeat 4 times with an inner repeat of 3 gives 4 × 3 = 12 steps.',
  dinner:'A shelf has 5 rows with 6 books in each row. How would a nested loop count the books?',
  home:'Lay out cards in 3 rows of 5. Write it as a nested loop, then multiply to check the total.'});

NEXT.misc({id:'m-pat-add',c:'pat-multiply',
  kid:'Picture 4 rows with 3 steps in each row. That is 4 × 3 = 12 steps, not 7. The counts multiply, because the inner loop runs fully on every outer go.',
  parent:'Your child may add the inner and outer counts instead of multiplying them.',
  talk:'Ask: if you do 3 hops, and you do that 4 times, how many hops is that in all?'});
NEXT.misc({id:'m-pat-innerlast',c:'pat-nest',
  kid:'The inner loop runs all its goes again every time the outer loop goes round.',
  parent:'Your child may think the inner loop is done after its first set of goes.',
  talk:'Ask: each time the outer loop goes round, does the inner loop start again from the beginning?'});
NEXT.misc({id:'m-pat-noPattern',c:'pat-spot',
  kid:'Lots of people think shapes have no repeating part. Most shapes do. A square has the same side four times, and one loop can draw it.',
  parent:'Your child may not see the repeating parts inside a shape or a path.',
  talk:'Ask: what is the same on every side of a square?'});
NEXT.misc({id:'m-pat-turnInside',c:'pat-nest',
  kid:'It is easy to think the turn goes inside the inner loop. Then Bolt would turn after every step. The turn belongs in the outer loop, after the inner loop has finished a side.',
  parent:'Your child may put the turn in the wrong loop, so the shape comes out wrong.',
  talk:'Ask: should Bolt turn after every step, or only at the end of each side?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#cfeab0" stroke="#4f7a2e" stroke-width="4"/><text x="50" y="64" font-size="30" font-weight="800" text-anchor="middle" fill="#2f4d17">'+txt+'</text></svg>';}

NEXT.episode({
  id:'cs-patterns',title:'Shapes From Steps',world:'loops',room:'2.2',age:'10+',scene:'garden',
  concepts:['pat-spot','pat-nest','pat-multiply'],words:['pattern','nested'],

  hook:[
    {who:'narrator',say:'Gulnar’s garden is breezy and bright. A flowerbed is marked out with string: a square, four cells along each side. A cell is one square of soil. The middle is left bare, for a path.'},
    {who:'hana',face:'think',say:'Gulnar has gone to fetch seed packets. She left a note on a stake: <b>Flowers go round the edge only. That is 12 cells. Please mark them with chalk first.</b>'},
    {who:'kip',face:'think',say:'But WHY only the edge? Flowers in the middle would be extra flowers. That is good maths.'},
    {who:'hana',face:'smug',say:'And how would you reach the flowers in the middle, Kip? On tiptoe?'},
    {who:'kip',face:'happy',say:'Oh. The middle is the path. Can I have a mango break? For thinking.'},
    {who:'mina',face:'smug',say:'Every side is the same: walk three steps, then turn right. Do that four times, and you are back at the start. I spotted it first. Scoreboard, please.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Walk three. Turn right. Walk three. Turn right. Doing exactly that. For as long as you keep saying it.'},
    {who:'mina',face:'wow',say:'Written flat, that is 12 forward blocks and 4 turns: 16 blocks! I wrote a shorter way: <b>repeat 4 times [ repeat 3 times [forward], turn right ]</b>.'},
    {who:'kip',face:'worry',say:'So it really is a loop inside a loop. Does the inside one get dizzy?'}
  ],

  predict:{q:'Mina’s plan is: repeat 4 times [ repeat 3 times [forward], turn right ]. How many forward steps does Bolt take in all?',c:'pat-multiply',truth:'twelve',opts:[
    {k:'twelve',label:'12 steps',icon:icon('12')},
    {k:'seven',label:'7 steps',icon:icon('7'),m:'m-pat-add'},
    {k:'three',label:'3 steps',icon:icon('3'),m:'m-pat-innerlast'}]},

  toyTip:'Build the plan with at most 4 blocks. A repeat block can sit inside another repeat block. Tap the number on a repeat to change it, then press GO.',

  toy:{type:'robot',prompt:'Bolt leaves chalk on every cell he stands on. Chalk the dashed border with a loop inside a loop.',
    grid:['B...','....','....','....'],dir:'E',
    blocks:['fwd','right',{id:'repeat',ns:[2,3,4]}],goal:'paint',
    target:['****','*..*','*..*','****'],max:4,
    solution:[{repeat:4,body:[{repeat:3,body:['fwd']},'right']}],
    label:'Bolt'},

  reveal:[
    {who:'hana',face:'happy',say:function(E){
      if(E.pred==='twelve')return 'You said 12. The toy agrees: the big loop goes round 4 times, and each time the small loop walks 3 steps. 4 × 3 = 12. Well guessed!';
      if(E.pred==='seven')return 'You said 7. That adds the 4 and the 3. But the small loop does all 3 steps every time the big loop goes round, so it is 4 × 3 = 12.';
      return 'You said 3. That is just one trip of the small loop. The big loop goes round 4 times, and the small loop starts again each time. 4 × 3 = 12.';
    }},
    {who:'hana',face:'think',say:'Look at Bolt’s border. One side is “walk 3, turn right”. The same part comes back four times. A part that comes back again and again, in a way you can spot, is a {{pattern}}.'},
    {who:'mina',face:'smug',say:'Like stripes on a scarf. I spotted this pattern before Bolt bounced a single spring. Write that down.'},
    {who:'hana',face:'happy',say:'Spot the pattern, and you only have to write that part once. Here, “walk 3” is a {{loop}} that sits inside the big loop. A loop inside another loop is a {{nested}} loop.'},
    {who:'kip',face:'think',say:'But why does the small loop start again? It already did its three steps!'},
    {who:'hana',face:'think',say:'Each time the big loop goes round once, the small loop does ALL its goes. The big loop goes round 4 times, so 3 steps happen 4 times: 4 × 3 = 12 forward steps.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Twelve steps forward. Four turns. Sixteen commands from four blocks. Doing exactly that.'},
    {who:'hana',face:'happy',say:'Written flat, the same border took 16 blocks. With a nested loop it took 4: a big repeat, a small repeat, forward, and turn right. The loops did the counting.'},
    {who:'mina',face:'think',say:'I tried the turn inside the small loop, too. Bolt turned after every step and chalked a tiny square of only 4 cells.'},
    {who:'hana',face:'think',say:'The turn belongs in the big loop, after the small loop has finished a side. Bolt must walk three steps, and only then turn.'},
    {who:'kip',face:'smug',say:'So the counts multiply. If I added them, I would get 7 steps, and Bolt would end up in the pond. Not that I am worried.'}
  ],

  why:[
    {q:'But WHY do the counts multiply?',a:'The small loop does all its goes each time the big loop goes round. 3 steps, done 4 times, make 4 × 3 = 12. Adding 4 + 3 = 7 would leave out most of the steps.'},
    {q:'But WHY does the turn go outside the small loop?',a:'Bolt turns only at a corner, after a whole side. Inside the small loop he would turn after every step and walk in a tiny square.'},
    {q:'But WHY look for a pattern at all?',a:'If you spot the part that repeats, you write it once and put it in a loop. The plan is then short, and much easier to check.'},
    {q:'But WHY is it called a nested loop?',a:'Nested means tucked inside, like boxes that fit one inside another. The small loop is tucked inside the big loop.'}
  ],

  turn:[
    {type:'teach',c:'pat-multiply',q:'Bolt shows his working for repeat 5 times [ repeat 2 times [hop] ]: “Big loop 5. Small loop 2. 5 + 2 = 7 hops. Beep-boop.” Where is the slip?',
      opts:['He added. He should multiply: 5 × 2 = 10',{t:'No slip: the counts add, so 7 hops is right',m:'m-pat-add'},{t:'The small loop runs once, so it is 2 hops',m:'m-pat-innerlast'}],a:0,
      why:'The small loop does its 2 hops every time the big loop goes round. 5 rounds of 2 hops make 5 × 2 = 10. Adding gives 7, which leaves out most of the hops.'},
    {type:'num',c:'pat-multiply',q:'Mina plans: repeat 6 times [ repeat 3 times [stamp] ]. How many stamps does Bolt make in all?',a:18,unit:'stamps',min:0,max:30,step:1,
      wrong:{'9':'m-pat-add','3':'m-pat-innerlast'},
      why:'The small loop stamps 3 times on each of the 6 rounds. 6 × 3 = 18. The 9 comes from adding 6 + 3, and 3 is only one round.'},
    {c:'pat-spot',q:'Bolt chalks the 4 by 4 border from a corner. What is the same on every side?',
      opts:['Walk 3 steps, then turn',{t:'Walk 4 steps, then turn right'},{t:'Nothing, each side is different',m:'m-pat-noPattern'}],a:0,
      why:'Every side is the same: walk 3 steps, then turn. A side of 4 cells needs only 3 steps, because Bolt already stands on the first cell. The sides do repeat.'},
    {type:'fill',c:'pat-nest',q:'In repeat 4 times [ repeat 3 times [forward], turn right ], Bolt turns right ___ times.',bank:['4',{t:'12',m:'m-pat-turnInside'},{t:'7',m:'m-pat-add'}],a:'4',
      why:'The turn sits in the big loop, which goes round 4 times, so Bolt turns 4 times. The 12 is how many steps he takes. And 4 + 3 = 7 is a wrong way to count.'},
    {c:'pat-nest',q:'Bolt must walk round a square with sides of 5 steps. Which plan does it?',
      opts:['repeat 4 [ repeat 5 [forward], turn right ]',{t:'repeat 4 [ repeat 5 [forward, turn right] ]',m:'m-pat-turnInside'},{t:'repeat 5 [forward], then repeat 4 [turn right]',m:'m-pat-add'}],a:0,uses:['nested'],
      why:'The small loop walks 5 steps along a side. Then the big loop turns, and goes round 4 times. A turn inside the small loop would turn after every step. Two loops side by side do not make the shape.'},
    {hard:true,c:'pat-multiply',q:'Bolt faces east on a big empty grid and runs: repeat 3 times [forward, turn left, forward, turn right]. He draws a staircase. How many forward steps does he take in all?',
      opts:['6 steps, because 3 × 2 = 6',{t:'5 steps, because 3 + 2 = 5',m:'m-pat-add'},{t:'3 steps, the number of rounds'}],a:0,
      why:'Each round has 2 forward blocks, and the loop goes round 3 times: 3 × 2 = 6. Adding 3 + 2 = 5 is the wrong way to count. The 3 is only the number of rounds.'}
  ],

  more:[
    {c:'pat-spot',q:'Bolt’s dance is: clap, hop, clap, hop, clap, hop. What part can go inside one loop?',
      opts:[{t:'No part, as each move is a new one',m:'m-pat-noPattern'},'The pair clap, hop, done 3 times','The set clap, hop, clap, done twice'],a:1,
      why:'“Clap, hop” comes back 3 times. Write it once and repeat it 3 times.'},
    {c:'pat-nest',q:'Bilal’s plan is repeat 4 [ repeat 3 [forward, turn right] ]. He wants a square with sides of 3 steps. What goes wrong?',
      opts:[{t:'Nothing, as the turn belongs in there',m:'m-pat-turnInside'},{t:'The inner loop only runs on the first side',m:'m-pat-innerlast'},'Bolt turns after every step, not each side'],a:2,
      why:'The turn is inside the small loop, so Bolt turns after each step. It belongs in the big loop, after the small loop.'},
    {type:'num',c:'pat-multiply',q:'The plan says repeat 7 times [ repeat 4 times [hop] ]. How many hops does Bolt make in all?',a:28,unit:'hops',min:0,max:80,step:1,
      wrong:{'11':'m-pat-add'},
      why:'The inner loop hops 4 times on each of the 7 rounds: 7 × 4 = 28.'},
    {c:'pat-spot',q:'Bolt’s path is: walk 5, turn right, walk 2, turn right, walk 5, turn right, walk 2, turn right. What part repeats?',
      opts:['Walk 5, turn, walk 2, turn',{t:'No part: the sides differ',m:'m-pat-noPattern'},'Just walk 5, turn, four times'],a:0,
      why:'The long side, turn, short side, turn comes back twice. A pattern can hold two different sides.'},
    {c:'pat-nest',q:'The plan says repeat 3 [ repeat 5 [tap] ]. What does the inner loop do each time the outer loop goes round?',
      opts:[{t:'5 taps the first time, then no more',m:'m-pat-innerlast'},'All 5 of its taps, every time','Only 3 taps, one for each round'],a:1,
      why:'The inner loop does all its goes every time the outer loop goes round. So there are 5 taps each round.'},
    {c:'pat-multiply',q:'Plan A: repeat 2 [ repeat 6 [stamp] ]. Plan B: repeat 3 [ repeat 4 [stamp] ]. Which plan makes more stamps?',
      opts:[{t:'Plan A, as 2 + 6 beats 3 + 4',m:'m-pat-add'},'Plan B, as it has more outer rounds','Neither: each of them makes 12'],a:2,
      why:'The counts multiply: 2 × 6 = 12 and 3 × 4 = 12. So both plans make the same number of stamps.'}
  ],

  recall:[
    {c:'loop-repeat',q:'Kip plays: repeat 3 times [ tap the drum ], then bow. What does he do?',
      opts:['Taps 3 times, then bows once',{t:'Taps, bows, taps, bows, taps, bows',m:'m-loop-everything'},{t:'Taps once, then bows',m:'m-loop-once'}],a:0,
      why:'Only the blocks inside the repeat go round 3 times. The bow is after the loop, so it happens once, when the loop has finished.'},
    {c:'seq-turn',q:'Bolt faces east, toward the right side of the screen. He turns left. What happens?',
      opts:['He faces north, in the same cell',{t:'He steps one cell north',m:'m-seq-turnmoves'},{t:'He faces the left side of the screen',m:'m-seq-myleft'}],a:0,
      why:'Left is Bolt’s own left. When he faces east, his left is north. A turn only changes the way he faces, so he stays in the same cell.'},
    {c:'bug-find',q:'A plan of eight blocks leaves Bolt one cell short of the flag. What is most likely true?',
      opts:['One block in the plan has a mistake',{t:'Every block in the plan is wrong',m:'m-bug-allwrong'},{t:'Bolt is broken, so he walked wrong',m:'m-bug-broken'}],a:0,
      why:'Bolt did exactly what the plan said, so the mistake is in the plan. Usually only one block is wrong, and the rest are fine.'},
    {c:'part-plan',q:'A big job is split into three parts. What should you do before you join the parts?',
      opts:['Test each part on its own first',{t:'Join them all, then test only the end',m:'m-part-noTest'},{t:'Shuffle them, the order does not matter',m:'m-part-anyorder'}],a:0,
      why:'A bug is easier to find in a small part, so test each part first. The order matters too, because some parts must come before others.'}
  ],

  gadget:{id:'loop-stamp',name:'Loop Stamp',line:'Stamps a stamp that stamps. Bolt is now covered in tiny Bolts.'},

  next:{beats:[
    {who:'narrator',say:'The border is done: 12 neat chalk marks in a square. Bolt’s antenna wiggles with pride.'},
    {scene:'gate',who:'narrator',say:'Then a breeze flips over a second plan card: “repeat 6 times [forward]”. Bolt reads it, and bounces off down the lane. Forward, forward, forward.'},
    {who:'narrator',say:'At the end of the lane there is a round pond. Splash.'},
    {who:'bolt',face:'worry',say:'Beep-boop. Pond ahead. Nobody said to stop. Doing exactly that.'},
    {who:'kip',face:'think',say:'He did exactly what the plan said. The plan never said: look first.'},
    {who:'hana',face:'think',say:'If only Bolt could CHECK first. Fetch a towel, Kip. Then we will talk about questions.'}
  ],teaser:'Bolt meets the pond'}
});
})();
