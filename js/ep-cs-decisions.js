/* World 2 "The Clockwork Garden", chapter 8 (room 2.3): If It Rains. A yes/no question inside a repeat.
   Pond grid 5 x 4, plan repeat 6 [ if wall ahead then right else forward ] = 4 blocks, 6 steps, 0 bumps, the question asked 6 times (5 no, 1 yes).
   The old plan repeat 6 [forward] bumps 4 times and stops 3 steps from the flag. */
(function(){
PL.word({id:'selection',w:'selection',say:'sih-LEK-shun',room:'2.3',
  mean:'A part of a plan where the computer chooses what to do next, using a yes or no answer.',
  ex:'Gulnar’s umbrella uses selection: if it rains, she opens it.',
  root:'It comes from a Latin word meaning to choose. Selection means choosing a path.',
  formal:'Selection is a programming construct in which a condition is checked. Different instructions run depending on whether it is true or false.'});
PL.word({id:'condition',w:'condition',say:'kun-DISH-un',room:'2.3',
  mean:'A yes or no question the program checks, such as “Is a wall ahead?”.',
  ex:'Bolt checks the condition “Is a wall ahead?” before he takes a step.',
  root:'It comes from a Latin word for an agreement about how things must be. A condition says what must be true for a step to happen.',
  formal:'A condition is a statement that is either true or false. Programs use conditions to decide which instructions to run.'});

NEXT.concept({id:'if-check',name:'Check, then choose',world:'loops',room:'2.3',
  sum:'Selection lets a program choose. It checks a yes or no condition, and runs a block only if the answer is yes. Inside a repeat, it checks again on every go.',
  dinner:'What yes or no question do you ask yourself before you go outside?',
  home:'Write three cards, such as “IF it is raining, take an umbrella”. A friend names the weather, and you say what to do.'});
NEXT.concept({id:'if-else',name:'IF and ELSE',world:'loops',room:'2.3',
  sum:'IF with ELSE gives two paths. If the answer is yes, do the THEN part. If it is no, do the ELSE part. Never both.',
  dinner:'IF the light is green, go, ELSE stop. Can both happen on the same go?',
  home:'Tape two paper squares flat to the floor, labelled THEN and ELSE. A friend calls “yes” or “no”, and you step onto the right square.'});
NEXT.concept({id:'if-sensor',name:'Sensors, not guesses',world:'loops',room:'2.3',
  sum:'A sensor takes a reading of the world. A condition, such as “Is a wall ahead?”, turns that reading into yes or no. The program does not guess.',
  dinner:'How does an automatic door know that someone is there?',
  home:'Clear a room with no steps, and ask a grown-up to stay close. One person walks slowly, eyes closed, hands out. Another says “wall ahead: yes” or “no”. The walker follows: IF wall ahead turn, ELSE step.'});

NEXT.misc({id:'m-if-both',c:'if-else',
  kid:'Lots of people think both THEN and ELSE run. Only one does. If the answer is yes, only THEN runs. If it is no, only ELSE runs.',
  parent:'Your child may think the program does both paths.',
  talk:'Ask: if it is raining, do you take an umbrella and also leave it at home?'});
NEXT.misc({id:'m-if-checkOnce',c:'if-check',
  kid:'Inside a repeat, the IF checks again on every go. That is how Bolt notices the pond edge at each step.',
  parent:'Your child may think a condition is checked one time at the start only.',
  talk:'Ask: why must Bolt check for the pond on every step, and not only at the start?'});
NEXT.misc({id:'m-if-noElse',c:'if-check',
  kid:'Picture “If it is cold, put on a coat.” On a warm day you just carry on. An IF can stand alone, with no ELSE.',
  parent:'Your child may think every IF needs a matching ELSE.',
  talk:'Ask: “If it is cold, put on a coat.” What do you do if it is not cold?'});
NEXT.misc({id:'m-if-guess',c:'if-sensor',
  kid:'A common idea is that the program guesses. It never does. A sensor takes a reading, and the question turns it into yes or no.',
  parent:'Your child may think the computer makes a guess when it is not sure.',
  talk:'Ask: how does the sprinkler find out that the soil is dry?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#cfeab0" stroke="#4f7a2e" stroke-width="4"/><text x="50" y="64" font-size="'+(txt.length>3?18:30)+'" font-weight="800" text-anchor="middle" fill="#2f4d17">'+txt+'</text></svg>';}

NEXT.episode({
  id:'cs-decisions',title:'If It Rains',world:'loops',room:'2.3',age:'8+',scene:'gate',guest:'gulnar',
  concepts:['if-check','if-else','if-sensor'],words:['selection','condition'],

  hook:[
    {who:'narrator',say:'Down the gate lane there is a round pond. Bolt sits beside it, dripping, with a lily pad on his head. Gulnar has come running, her straw hat flapping.'},
    {who:'gulnar',face:'worry',say:'Oh, my petunias! I leave for ten minutes, and there is a robot in my pond. He is being very polite about it.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Pond. Nobody said to stop. Doing exactly that. The water is lovely.'},
    {who:'kip',face:'think',say:'But WHY did he not see the water? He has a big eye lamp!'},
    {who:'hana',face:'think',say:'Did the plan ever tell the eye lamp to look? And what did the plan say, six times over?'},
    {who:'mina',face:'smug',say:'Forward, six times. A smart plan asks a question first: is there water ahead? Yes or no. I knew that.'},
    {who:'gulnar',face:'happy',say:'I do that every morning! Is it raining? If yes, I take my umbrella. If no, I wear my sun hat. Never both. Well, once.'},
    {who:'hana',face:'happy',say:'So let us give Bolt a question too. The pond edge counts as a wall for him. Make a guess first.'}
  ],

  predict:{q:'Bolt’s old plan, repeat 6 times [forward], bumped into the pond 4 times. The new plan is repeat 6 times [ if wall ahead then turn right, else forward ]. How many bumps now?',c:'if-check',truth:'none',opts:[
    {k:'none',label:'0 bumps',icon:icon('0')},
    {k:'same',label:'4 bumps again',icon:icon('4'),m:'m-if-checkOnce'},
    {k:'guess',label:'A few bumps, he guesses',icon:icon('a few'),m:'m-if-guess'}]},

  toyTip:'Tap the if block and choose its question. Fill in its THEN part and its ELSE part. Put it inside a repeat set to 6, then press GO. Four blocks is enough.',

  toy:{type:'robot',prompt:'Get Bolt to the flag round the pond, the dark squares. Put a question inside a repeat.',
    grid:['B..##','...##','.....','..F..'],dir:'E',
    blocks:['fwd','left','right',{id:'repeat',ns:[4,5,6]},{id:'if',conds:['wallAhead','notWallAhead'],else:true}],goal:'flag',max:4,
    solution:[{repeat:6,body:[{if:'wallAhead',then:['right'],else:['fwd']}]}],
    label:'Bolt'},

  reveal:[
    {who:'hana',face:'happy',say:function(E){
      if(E.pred==='none')return 'You said no bumps. The toy agrees: Bolt asked before every step, so he never bumped. Well guessed!';
      if(E.pred==='same')return 'You said 4 bumps, like the old plan. But the question is asked again before EVERY step, not once at the start. So there were 0 bumps.';
      return 'You said he guesses. He never guesses. His eye lamp took a reading, and the question turned it into yes or no. So there were 0 bumps.';
    }},
    {who:'hana',face:'think',say:'Look at the question in Bolt’s plan: <b>Is a wall ahead?</b> A yes or no question that a program checks is a {{condition}}.'},
    {who:'hana',face:'happy',say:'Then the plan chooses. IF the answer is yes, THEN turn right. ELSE, which means otherwise, go forward. Choosing a path like this is {{selection}}.'},
    {who:'mina',face:'smug',say:'Only one path happens on each go. Never both. The answer is yes or no, not yes AND no.'},
    {scene:'garden',who:'narrator',say:'Gulnar leads everyone back up the lane to the flowerbed. The chalk border still shines in the sun.'},
    {who:'gulnar',face:'cheer',say:'Just like my umbrella and my hat! I never wear both. Almost never. It was a very windy day.'},
    {who:'kip',face:'think',say:'But WHY does Bolt not just remember where the pond is?'},
    {who:'hana',face:'think',say:'And if we moved the pond tomorrow, would remembering help him?'},
    {who:'hana',face:'happy',say:'Bolt’s eye lamp is a sensor. A sensor is a part that senses something, here what is ahead. The question turns its reading into yes or no. He never guesses.'},
    {who:'bolt',face:'cheer',say:'Beep-boop. I asked six times. Five answers were no. One answer was yes. Doing exactly that.'},
    {who:'hana',face:'happy',say:'The question sits inside a {{loop}}, so it is asked again on every go. That is how Bolt noticed the pond edge at just the right step.'},
    {who:'mina',face:'think',say:'And when the answer is no? A lone IF just carries on. It needs no ELSE. Only an IF with an ELSE has two paths.'},
    {who:'kip',face:'smug',say:'Four blocks, six goes, no splash. Bolt is the cleanest he has been all week.'}
  ],

  why:[
    {q:'But WHY does the question come inside the repeat?',a:'A pond edge can come at any step. Inside the repeat, the question is asked again before every step, so Bolt turns just in time.'},
    {q:'But WHY do THEN and ELSE never both run?',a:'The answer is yes or no, never both. Yes means do the THEN part. No means do the ELSE part. Like an umbrella or a sun hat, never both.'},
    {q:'But WHY does Bolt not just guess?',a:'A program follows rules. His eye lamp is a sensor. The question turns its reading into yes or no, so there is nothing to guess.'},
    {q:'But WHY is it called selection?',a:'It comes from a Latin word for choosing. The plan chooses a path using a yes or no answer.'}
  ],

  turn:[
    {type:'teach',c:'if-else',q:'Bolt says: “Is a wall ahead? Yes. So I turn right AND I step forward. THEN and ELSE both run. Beep-boop.” What do you tell him?',
      opts:['Only the THEN part runs. The ELSE is skipped',{t:'Yes, both run, THEN first and ELSE second',m:'m-if-both'},{t:'Only ELSE runs when the answer is yes'}],a:0,
      why:'With a yes, only the THEN part runs, and the ELSE part is skipped. With a no, only ELSE runs. It is never both, like taking an umbrella or a sun hat.'},
    {type:'num',c:'if-check',q:'Bolt runs repeat 6 times [ if wall ahead then right else forward ]. How many times does he ask “Is a wall ahead?”',a:6,unit:'times',min:0,max:12,step:1,
      wrong:{'1':'m-if-checkOnce'},
      why:'The question sits inside the repeat, so Bolt asks it once on every go: 6 goes, 6 questions. In the toy, 5 answers were no and 1 was yes. Asking only once, at the start, would have left him bumping the pond.'},
    {type:'fill',c:'if-else',q:'IF it is raining THEN take the umbrella ___ take the sun hat.',bank:['ELSE',{t:'AND',m:'m-if-both'},'REPEAT'],a:'ELSE',
      why:'ELSE means otherwise: the hat is for when it is not raining. AND would mean both at once. REPEAT is for loops, not for choosing.'},
    {c:'if-sensor',q:'Bolt’s eye lamp is a sensor, a part that senses something. Bolt asks “Is a wall ahead?” What answer does that question give his plan?',
      opts:['A clear yes or a clear no',{t:'A guess, such as “maybe”',m:'m-if-guess'},{t:'How many steps away the wall is'}],a:0,
      why:'The sensor takes a reading, and the question turns it into yes or no. The plan does not guess, and this check does not count steps.'},
    {c:'if-check',q:'Mina writes: IF it is cold THEN put on a coat. It is not cold. What does the plan do?',
      opts:['It skips the coat and goes on to the next block',{t:'It stops, because an IF needs an ELSE',m:'m-if-noElse'},{t:'It puts the coat on anyway, to be safe'}],a:0,
      why:'A lone IF needs no ELSE. If the answer is no, the plan skips the THEN part and carries on with the next block.'},
    {hard:true,c:'if-check',q:'Bolt starts in the top-left corner of an empty 3 by 3 room, facing east. He runs repeat 6 times [ if wall ahead then right else forward ]. How many steps forward does he take?',
      opts:['4 steps',{t:'6 steps',m:'m-if-both'},{t:'2 steps',m:'m-if-checkOnce'}],a:0,
      why:'Go 1 and 2: forward. Go 3: a wall, so turn right. Go 4 and 5: forward. Go 6: a wall, so turn right. That is 4 steps forward and 2 turns. A turn is a go, but it is not a step.'}
  ],

  more:[
    {c:'if-check',q:'Bolt tidies a path: repeat 10 times [ forward, if litter here then pick it up ]. The first cell has no litter. What does he do on the next cells?',
      opts:['He checks for litter again on every cell',{t:'He never checks again, as it was a no',m:'m-if-checkOnce'},'He picks up on every cell with no check'],a:0,
      why:'The IF is inside the repeat, so Bolt asks again on every go. One no does not stop the later checks.'},
    {type:'num',c:'if-check',q:'Bolt looks at 4 boxes, one at a time. For each: IF the box is red THEN beep. The boxes are red, blue, red, green. How many beeps?',a:2,unit:'beeps',min:0,max:8,step:1,
      why:'He beeps only when the answer is yes: the first and third boxes. For the others he just carries on.'},
    {c:'if-else',q:'IF the gate is open THEN walk through ELSE ring the bell. The gate is shut. What does Bolt do?',
      opts:[{t:'Walks through, then rings the bell',m:'m-if-both'},'Rings the bell and does not walk','Walks through and does not ring'],a:1,
      why:'The answer to “Is the gate open?” is no, so only the ELSE part runs.'},
    {type:'num',c:'if-else',q:'Each day: IF sunny THEN water 2 pots ELSE water 1 pot. The days are sunny, rainy, sunny, sunny, rainy. Add up the pots watered each day. What is the total?',a:8,unit:'pots',min:0,max:20,step:1,
      wrong:{'15':'m-if-both'},
      why:'Only one part runs each day: 2 + 1 + 2 + 2 + 1 = 8.'},
    {c:'if-sensor',q:'A lamp has a light sensor. Its program asks “Is it dark?” At dusk the sky is dim. How does the program choose on or off?',
      opts:[{t:'It makes its best guess about the dark',m:'m-if-guess'},'It waits until a person tells it to choose','It turns the sensor reading into yes or no'],a:2,
      why:'The sensor takes a reading of the light. The question turns it into yes or no, even when the sky is dim. The program never guesses.'},
    {c:'if-sensor',q:'Bolt’s program asks “Is a wall ahead?” What helps it find the answer?',
      opts:['A sensor that can sense walls',{t:'A program that guesses where walls are',m:'m-if-guess'},'A loop that repeats six times'],a:0,
      why:'A sensor takes a reading of what is ahead. The question turns the reading into yes or no. A loop only repeats, and a program should not guess.'}
  ],

  recall:[
    {c:'pat-multiply',q:'Hana lays tiles with: repeat 3 times [ repeat 5 times [lay a tile] ]. How many tiles does she lay?',
      opts:['15 tiles, because 3 × 5 = 15',{t:'8 tiles, because 3 + 5 = 8',m:'m-pat-add'},{t:'5 tiles, one row only',m:'m-pat-innerlast'}],a:0,
      why:'The small loop lays 5 tiles on each of the 3 rounds: 3 × 5 = 15. Adding 3 + 5 leaves out most of the tiles.'},
    {c:'loop-count',q:'A loop says repeat 4 times and has two blocks inside: sip and nibble. How many blocks does Bolt do in all?',
      opts:['8 blocks, as 4 goes × 2 = 8',{t:'4 blocks, the number after repeat',m:'m-loop-countwrong'},{t:'2 blocks, the ones inside',m:'m-loop-once'}],a:0,
      why:'The number after repeat counts goes, not blocks. 4 goes of 2 blocks make 8 blocks.'},
    {c:'io-process',q:'A calculator gets 3 and 4, and shows 7. What is the process?',
      opts:['The steps that turn 3 and 4 into 7',{t:'The calculator understands what you mean',m:'m-io-thinks'},{t:'The screen that shows the answer, 7'}],a:0,
      why:'The process is the middle part. The calculator follows steps on the input to make the output. It does not understand. The screen only shows the output.'},
    {c:'bug-test',q:'Mina fixes a block, and the plan works. Later she changes another block. What should she do?',
      opts:['Run the whole plan again',{t:'Nothing, it worked once so it is right',m:'m-bug-once'},{t:'Throw it away and write a new plan',m:'m-bug-restart'}],a:0,
      why:'A change can make a new bug, so test the whole plan again after every change. The old fix did not make it right forever, and there is no need to start from nothing.'}
  ],

  gadget:{id:'if-umbrella',name:'If-Umbrella',line:'Opens IF it rains, ELSE it is a walking stick.'},

  next:{beats:[
    {scene:'gate',who:'narrator',say:'Bolt is nearly dry, and he reaches the garden gate with a small squelch. The gate stays shut.'},
    {who:'gulnar',face:'worry',say:'Marvellous work with the pond! But look at my gate. I pulled, I pushed, I even said please.'},
    {who:'hana',face:'think',say:'Gates have questions too. What does the little sign on it say?'},
    {who:'gulnar',face:'think',say:'It says: the lever must be UP, and the bell must have rung. It needs the lever up AND the bell.'},
    {who:'kip',face:'worry',say:'Two questions at once? My head has room for one mango at a time.'}
  ],teaser:'The gate wants two things at once'}
});
})();
