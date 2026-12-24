/* Coding, World 2 "The Clockwork Garden", chapter 11 (room 2.6): Until the Gate Opens. Solves the Case of the Runaway Sprinklers.
   WHILE and REPEAT UNTIL loops (0478 8.1, light). Toy: robot, plan = WHILE Bolt is not on the flag [forward] (2 blocks, max 3).
   Grid row 1 is clear: Bolt starts at its left end, the flag is at the right end: 6 steps, 0 bumps. Same two blocks on a 9-cell row: 8 steps; on a 3-cell row: 2 steps.
   Choosing the other question ("Bolt is on the flag") makes the loop run 0 times: 0 steps. */
(function(){
PL.word({id:'whileloop',w:'WHILE loop',say:'WILE LOOP',room:'2.6',
  mean:'A loop that keeps going while its question is true. It checks the question before every go, so it may not run at all.',
  ex:'Gulnar’s can pours WHILE the soil is dry, so it stops as soon as the soil is wet.',
  root:'It is named after the English word “while”, which means “as long as”.',
  formal:'A WHILE loop is a condition-controlled loop that checks its condition before each repeat. The instructions inside run only while the condition is true, so they may run zero times.'});
PL.word({id:'repeatuntil',w:'REPEAT UNTIL',say:'rih-PEET un-TIL',room:'2.6',
  mean:'A loop that does its steps first and then checks a question. It stops when the answer becomes yes, so it always runs at least once.',
  ex:'Gulnar’s second can does REPEAT pour UNTIL the soil is wet. The soil was wet already, and it still poured once.',
  root:'It says the rule in plain words: repeat the steps until the question is true.',
  formal:'A REPEAT UNTIL loop is a condition-controlled loop that checks its condition after each repeat. It stops when the condition is true, so it always runs at least once.'});

NEXT.concept({id:'while-check',name:'WHILE keeps going while true',world:'loops',room:'2.6',
  sum:'A WHILE loop repeats while its condition is true, and stops when the condition becomes false. It needs a question, not a number.',
  dinner:'Keep stirring WHILE the sugar has not dissolved. When do you stop?',
  home:'Play WHILE with a friend. Say “Keep hopping WHILE my hand is up”. The friend raises and lowers a hand, and you hop or stop.'});
NEXT.concept({id:'while-until',name:'REPEAT UNTIL',world:'loops',room:'2.6',
  sum:'REPEAT UNTIL does its steps first and then checks. It stops when the condition becomes true. It always runs at least once.',
  dinner:'Take a spoonful, then check if the bowl is empty. Does this run at least once, even with an empty bowl?',
  home:'Do REPEAT UNTIL with a cup of water: sip, then check, UNTIL the cup is empty. Say what happens if the cup starts empty.'});
NEXT.concept({id:'while-zero',name:'Check before each go',world:'loops',room:'2.6',
  sum:'WHILE checks before every go. If the condition is false at the start, the steps never run, not even once.',
  dinner:'Bolt is already standing on the flag. What does “WHILE not at the flag, go forward” do?',
  home:'Play “WHILE the music plays, dance”. Start with the music already off. How many times did you dance?'});

NEXT.misc({id:'m-while-count',c:'while-check',
  kid:'WHILE needs a condition, a yes or no question, not a number. Bolt keeps going while the flag is not reached, however far away it is.',
  parent:'Your child may think every loop needs a number of repeats, like a count loop.',
  talk:'Ask: how many steps does Bolt take WHILE he is not at the flag? Does the loop know the number?'});
NEXT.misc({id:'m-while-forever',c:'while-check',
  kid:'It is easy to think WHILE always runs forever. It stops when the condition becomes false. The old sprinkler plan had no way out, which is different.',
  parent:'Your child may mix up WHILE with a loop that never stops.',
  talk:'Ask: what makes the sprinkler stop in the new plan?'});
NEXT.misc({id:'m-while-afterCheck',c:'while-zero',
  kid:'Picture Bolt already on the flag. He asks first, so he takes no steps. WHILE checks before each go, and can run zero times.',
  parent:'Your child may think the check comes at the end of each go.',
  talk:'Ask: a can pours WHILE the soil is dry. If the soil is already wet, does it pour once or not at all?'});
NEXT.misc({id:'m-while-sameUntil',c:'while-until',
  kid:'Lots of people think REPEAT UNTIL can run zero times too. It checks after each go, so it always runs at least once.',
  parent:'Your child may treat REPEAT UNTIL and WHILE as the same loop.',
  talk:'Ask: which loop does its steps first, and which one asks its question first?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#cfeab0" stroke="#4f7a2e" stroke-width="4"/><text x="50" y="62" font-size="28" font-weight="800" text-anchor="middle" fill="#2f4d17">'+txt+'</text></svg>';}

NEXT.episode({
  id:'cs-while',title:'Until the Gate Opens',world:'loops',room:'2.6',age:'10+',scene:'garden',guest:'gulnar',
  concepts:['while-check','while-until','while-zero'],words:['whileloop','repeatuntil'],

  hook:[
    {who:'narrator',say:'The Clockwork Garden is one big puddle. The sprinklers have sprayed since breakfast, and a duck is paddling past the bean poles.'},
    {who:'gulnar',face:'worry',say:'Please be quick, Hana. My boots are full of water. The duck says thank you for the pond, but the beans do not.'},
    {who:'hana',face:'think',say:'Kip said it at the flowchart: keep spraying only WHILE the soil is dry. That small word is the whole fix. But I do not mend what I do not understand. Bolt will practise first.'},
    {who:'kip',face:'worry',say:'But WHY practise first? The garden is a pond! Oh. A wrong fix could make a bigger pond. Fine. I love practising.'},
    {who:'gulnar',face:'happy',say:'Here is a bed. Bolt starts at one end, and my flag stake is at the other end. Today it is 6 steps away.'},
    {who:'mina',face:'smug',say:'Easy. Repeat 6 times, go forward. I counted the cells first. Scoreboard, please.'},
    {who:'gulnar',face:'think',say:'But I plant a longer row every Saturday. If you count wrong, Bolt marches into the lettuces.'},
    {who:'kip',face:'think',say:'But WHY count at all? Bolt could just look. When he gets to the flag, he stops.'},
    {who:'hana',face:'happy',say:'And how would Bolt know he has got there? Let him ask a question before every step. The plan says: WHILE Bolt is not on the flag, go forward. Make a guess first.'}
  ],

  predict:{q:'The plan is: WHILE Bolt is not on the flag, go forward. What will Bolt do?',c:'while-check',truth:'stops',opts:[
    {k:'stops',label:'Stops at the flag',icon:icon('stop')},
    {k:'number',label:'Waits for the number 6',icon:icon('6?'),m:'m-while-count'},
    {k:'forever',label:'Walks on and on',icon:icon('&infin;'),m:'m-while-forever'}]},

  toyTip:'Tap While, then tap Forward so it goes inside. The plan needs only 2 blocks. Tap the question on the While block to swap it, and try both questions. Then press GO.',

  toy:{type:'robot',prompt:'Bolt walks to the flag, but nobody tells him how far. Use a While block.',
    grid:['..#.#..','B.....F','.#...#.'],dir:'E',
    blocks:['fwd','left',{id:'while',conds:['notAtFlag','atFlag']}],goal:'flag',max:3,
    solution:[{while:'notAtFlag',body:['fwd']}],
    label:'Bolt'},

  reveal:[
    {who:'hana',face:'happy',say:function(E){
      if(E.pred==='stops')return 'You said Bolt stops at the flag. The toy agrees: he took 6 steps and stopped. And nobody told him the number 6. Well guessed!';
      if(E.pred==='number')return 'You said Bolt waits for the number 6. Not this plan! It has no number at all. Bolt only asks his question, and the answer decides.';
      return 'You said Bolt walks on and on. That was the old sprinkler plan. This plan has a question, so when the answer turns to no, Bolt stops.';
    }},
    {who:'hana',face:'think',say:'Look at how Bolt thinks. Before every step he asks: am I still away from the flag? If yes, he takes one step and asks again. If no, the loop ends. That is a {{whileloop}}.'},
    {who:'hana',face:'think',say:'Count the plan: a While block and a Forward block, only 2 blocks. Bolt took 6 steps. He asked his question 7 times: once before each step, and once more to find out he had arrived.'},
    {who:'mina',face:'think',say:'I tried the other question by mistake: WHILE Bolt IS on the flag. He sat still. Zero steps. The toy said he stopped 6 steps from the flag.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Question first. Answer: no. Steps taken: zero. Doing exactly that, and exactly nothing.'},
    {who:'hana',face:'happy',say:'That is the big point. A WHILE loop checks BEFORE every go. If the answer is no at the very start, the steps never run, not even once.'},
    {who:'kip',face:'cheer',say:'I have a WHILE loop already! WHILE there is mango in the bag, eat mango. It is my favourite loop.'},
    {who:'mina',face:'smug',say:'And when the bag is empty, the answer is no, and the loop ends. Scoreboard: Kip learned a thing. I noted it down.'},
    {who:'kip',face:'think',say:'But why not just count 6 steps? That worked too!'},
    {who:'hana',face:'think',say:'A {{countloop}} needs its number before it starts. A WHILE loop needs only a question, a {{condition}}. Make the row 9 cells long, and the same two blocks walk 8 steps. Make it 3 cells, and they walk 2.'},
    {who:'gulnar',face:'happy',say:'Lovely! Saturday’s longer row will not scare Bolt at all.'},
    {who:'hana',face:'think',say:'Now your sprinklers, Gulnar. The old chart asked about the soil, but only Yes had an arrow. When the answer was No, it got stuck and never reached Stop. The new plan: WHILE the soil is dry, spray for one minute.'},
    {who:'gulnar',face:'think',say:'And the soil sensor takes a new reading each time. Dry means yes. Wet means no.'},
    {who:'kip',face:'smug',say:'So in the flowchart the old loop had no No arrow. Now the No arrow leads to Stop. That is the {{flowchart}} fixed!'},
    {who:'narrator',say:'Gulnar sets the new plan. The soil is soaking wet, so the first answer is no. The sprinklers wheeze and stop. The garden is quiet, and the duck leaves for a better puddle.'},
    {who:'narrator',say:'The Case of the Runaway Sprinklers is solved. The old plan was a loop with no way out. The new plan has a question that can say no.'},
    {who:'gulnar',face:'cheer',say:'My second can works the other way round. It pours first, and only then it looks: REPEAT pour UNTIL the soil is wet. Bolt, what if the soil is already wet?'},
    {who:'hana',face:'happy',say:'That is {{repeatuntil}}. It does its steps first and checks after, and it stops when the answer becomes yes. So it always runs at least once.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Soil is wet. Pouring once anyway. Splash. Doing exactly that.'},
    {who:'gulnar',face:'worry',say:'The petunias are grateful. Mostly.'},
    {who:'hana',face:'think',say:'So WHILE asks first and may run zero times. REPEAT UNTIL goes first and runs at least once. WHILE goes on while the answer is yes. REPEAT UNTIL goes on until it is yes.'},
    {who:'mina',face:'smug',say:'Score so far: WHILE one, REPEAT UNTIL one. I knew both.'}
  ],

  why:[
    {q:'But WHY does a WHILE loop check before each go?',a:'It only does its steps when the answer is yes, so it asks first. If the answer is no from the start, the steps never run.'},
    {q:'But WHY use a question and not a number?',a:'Often nobody knows the number. How long is the row? How long until the soil is wet? A question finds out while the plan runs, so one plan fits every row.'},
    {q:'But WHY did the old sprinkler never stop?',a:'Its question had only a Yes arrow. When the answer was No, the plan got stuck and never reached Stop. A WHILE loop can follow the answer no. When the answer turns to no, the loop ends.'},
    {q:'But WHY does REPEAT UNTIL always run once?',a:'It does the steps first and checks at the end. By the time it asks its question, the steps have already run one time.'}
  ],

  turn:[
    {type:'teach',c:'while-zero',q:'Bolt stands on the flag. His plan says WHILE I am not on the flag, go forward. He says: “One step first, or none? I cannot decide. Beep-boop.” Help him.',
      opts:['None: he asks the question before going',{t:'One step, and then he checks the question',m:'m-while-afterCheck'},{t:'He walks forever, as WHILE never stops',m:'m-while-forever'}],a:0,
      why:'A WHILE loop asks its question before every go. Bolt is on the flag, so the answer is no and he takes no steps at all. It does not check after a step, and it stops when the answer is no.'},
    {type:'num',c:'while-check',q:'A new row is 9 cells long. Bolt starts on the first cell, and the flag is on the last. The same plan runs. How many steps does he take?',a:8,unit:'steps',min:0,max:12,step:1,
      wrong:{'9':'m-while-count','6':'m-while-count'},
      why:'Bolt stands on cell 1 and the flag is on cell 9, so he needs 8 steps to get there. The plan does not know the number. The 6 was only the old row, and 9 counts the cells, not the steps.'},
    {c:'while-check',q:'Gulnar’s rows change every Saturday. Which plan reaches the flag on any row?',
      opts:['WHILE not on the flag, go forward',{t:'Repeat 6 times, go forward',m:'m-while-count'},{t:'WHILE Bolt is on the flag, go forward'}],a:0,
      why:'The WHILE plan asks a question, so it fits any length. Repeat 6 only fits a flag that is 6 steps away. And “WHILE Bolt is on the flag” is false at the start, so he would not move.'},
    {type:'order',c:'while-check',q:'The new sprinkler plan runs. The soil is dry at first, and wet after one spray. Put what happens in order.',
      items:['Ask: is the soil dry? (Yes)','Spray for one minute','Ask again: is the soil dry? (No)','Stop spraying'],
      why:'The question comes first. If the answer is yes, the sprinkler sprays, and then it asks again. Only when the answer is no does it stop.'},
    {type:'fill',c:'while-until',q:'The soil is wet already. A ___ loop still pours once, and then checks.',bank:['REPEAT UNTIL',{t:'WHILE',m:'m-while-afterCheck'},{t:'repeat forever',m:'m-while-forever'}],a:'REPEAT UNTIL',
      why:'REPEAT UNTIL does its steps first and checks after, so it always pours at least once. A WHILE loop would check first, see wet soil, and pour zero times.'},
    {hard:true,c:'while-until',q:'The soil starts dry, and it takes several pours to make it wet. Which two plans both pour until the soil is wet?',
      opts:['WHILE the soil is dry, pour. REPEAT pour UNTIL the soil is wet.',{t:'WHILE the soil is dry, pour. REPEAT pour UNTIL the soil is dry.',m:'m-while-sameUntil'},{t:'REPEAT pour UNTIL the soil is wet. REPEAT pour UNTIL the soil is dry.',m:'m-while-sameUntil'}],a:0,
      why:'WHILE dry keeps pouring while the soil is dry. REPEAT UNTIL wet keeps pouring until the soil is wet. Both stop when the soil turns wet. REPEAT UNTIL dry would stop after the first pour, because the soil is still dry.'}
  ],

  more:[
    {c:'while-check',q:'A plan says: WHILE the cup is not full, add a spoon of water. When does Bolt stop adding?',
      opts:[{t:'After ten spoons, as WHILE needs a number',m:'m-while-count'},{t:'Never, as a WHILE loop does not stop',m:'m-while-forever'},'When the cup is full, so the answer is no'],a:2,
      why:'Bolt asks before each spoon. Once the cup is full, “not full” is false and the loop ends.'},
    {c:'while-check',q:'Gulnar does not know how far away the shed is. What does a WHILE loop need to get Bolt there?',
      opts:['A yes or no question, such as “not there yet?”',{t:'The number of steps, counted before he starts',m:'m-while-count'},{t:'A second robot to walk ahead and count'}],a:0,
      why:'WHILE needs a condition, not a number. Bolt keeps asking it until the answer is no.'},
    {type:'num',c:'while-until',q:'A tub holds 4 cups of water. A plan says: REPEAT add 2 cups UNTIL the tub holds 10 cups. How many times does Bolt add 2 cups?',a:3,unit:'times',min:0,max:10,step:1,
      why:'He adds, then checks. The tub goes 6, 8, 10. After the third go it holds 10 cups, so he stops.'},
    {c:'while-until',q:'What is true of every REPEAT UNTIL loop?',
      opts:[{t:'It can run zero times, just as WHILE can',m:'m-while-sameUntil'},'Its steps always run at least one time',{t:'It stops as soon as its answer is no'}],a:1,
      why:'REPEAT UNTIL does its steps first and checks after. It stops when the answer is yes.'},
    {c:'while-zero',q:'A plan says: WHILE there is a dirty cup, wash one. All the cups are clean. What does Bolt do?',
      opts:[{t:'Washes one, and then asks about dirt',m:'m-while-afterCheck'},{t:'Washes clean cups until he is told to stop'},'Washes none: the first answer is no'],a:2,
      why:'WHILE asks before every go. There is no dirty cup, so the steps never run.'},
    {c:'while-zero',q:'Bolt ran a plan with a WHILE loop, and its steps ran zero times. How can that be?',
      opts:['Its answer was already no at the start',{t:'It cannot: WHILE checks after one go',m:'m-while-afterCheck'},{t:'Its answer stayed yes the whole time'}],a:0,
      why:'WHILE checks before the first go. If the answer is no then, nothing inside runs.'}
  ],

  recall:[
    {c:'pat-multiply',q:'Kip’s stamp plan says: repeat 3 times [ repeat 4 times [stamp] ]. How many stamps does he make?',
      opts:['12 stamps, as 3 lots of 4 make 12',{t:'7 stamps, because 3 and 4 make 7',m:'m-pat-add'},{t:'4 stamps, as the inner loop runs once',m:'m-pat-innerlast'}],a:0,
      why:'The inner loop makes 4 stamps, and the outer loop runs it 3 times. So multiply: 3 × 4 = 12. Adding 3 and 4 forgets that the inner loop runs every time.'},
    {c:'if-else',q:'A lamp plan says: IF the door is open THEN turn the light on ELSE turn the light off. The door is shut. What happens?',
      opts:['The light goes off, as ELSE runs',{t:'The light goes on, then off again',m:'m-if-both'},{t:'Nothing happens, as there is no yes'}],a:0,
      why:'The answer is no, so only the ELSE part runs. THEN and ELSE never both run on the same go.'},
    {c:'flow-loopback',q:'A washing machine chart has an arrow that always goes back to “Spin”. It has no way out to Stop. What happens?',
      opts:['It spins round and round forever',{t:'It is fine: a chart never needs a Stop',m:'m-flow-noStop'},{t:'It spins just once and then it stops'}],a:0,
      why:'A loop needs a way out. With no exit to Stop, the arrow leads back again and again, and the machine never finishes.'},
    {c:'bug-test',q:'Kip’s baking card worked yesterday. Today he changed one step. What should he do?',
      opts:['Test the whole card again, from the start',{t:'Nothing: it worked once, so it is right',m:'m-bug-once'},{t:'Throw it away and start from nothing',m:'m-bug-restart'}],a:0,
      why:'A change can add a new bug, so test the plan again every time. Working once does not mean working for ever. And one changed step does not mean starting over.'}
  ],

  gadget:{id:'until-can',name:'While-Watering Can',line:'Pours while the soil is dry, then stops. Petunias grateful.'},

  next:{beats:[
    {who:'narrator',say:'The garden hums quietly. Every sprinkler stops when the soil is wet. Kip eats a victory mango, very slowly.'},
    {scene:'gate',who:'narrator',say:'Then the garden gate creaks. Someone in a cardigan is tiptoeing in. A pencil sticks out of her hair.'},
    {who:'shelby',face:'worry',say:'Psst. Hana. I came the quiet way. Something has happened at the library. It has... rearranged itself.'},
    {who:'kip',face:'worry',say:'Books cannot walk! But WHY would a library rearrange itself?'},
    {who:'bolt',face:'worry',say:'Beep? Antenna drooping. Reason: unknown.'},
    {who:'hana',face:'think',say:'Then we go and look, quietly. Kip, put the mango away. Ms Shelby has rules.'}
  ],teaser:'Ms Shelby whispers'}
});
})();
