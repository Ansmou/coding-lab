/* World 1 "Bolt Wakes Up", chapter 2 (room 1.2): Walk, Turn, Walk. Case: The Case of the Literal Robot.
   A sequence is commands one after another; left and right are Bolt's; a turn does not move him; one forward block = one cell.
   Toy: robot 5x5, Bolt starts bottom-left facing north, flag 2 cells ahead and 2 to the right.
   Shortest plan: fwd, fwd, right, fwd, fwd = 5 blocks, 5 steps, 0 bumps (checked with TOYS.robot.simulate). */
(function(){
PL.word({id:'sequence',w:'sequence',say:'SEE-kwens',room:'1.2',
  mean:'Commands done one after another, in order. Bolt does the first, then the second, then the third.',
  ex:'Mina gave Bolt a sequence: forward, forward, turn right, forward.',
  root:'It comes from a Latin word meaning to follow. In a sequence, each command follows the one before.',
  formal:'A sequence is a set of instructions carried out one after another, in the order they are written.'});
PL.word({id:'command',w:'command',say:'kuh-MAND',room:'1.2',
  mean:'One order you give a robot or a computer, such as “forward” or “turn right”.',
  ex:'Kip tapped the forward command, and Bolt took one step.',
  root:'It comes from a word meaning to give an order. A command is an order.',
  formal:'A command is an instruction given to a computer or robot that makes it carry out one action.'});

NEXT.concept({id:'seq-commands',name:'Commands run in order',world:'steps',room:'1.2',
  sum:'A sequence is a list of commands done one after another, in the order written. Bolt does every command, and he does not skip any.',
  dinner:'If you wrote five commands for Bolt, and he did them in a different order, would he reach the same place?',
  home:'Mark a start and a goal on the floor with two socks. Write forward, left and right commands on paper, and walk them out like Bolt.'});
NEXT.concept({id:'seq-turn',name:'Left and right are Bolt’s',world:'steps',room:'1.2',
  sum:'Left and right depend on the way Bolt is facing, not on your side of the screen. A turn changes the way he faces, but it does not move him.',
  dinner:'If you stand where Bolt stands and face the same way, which hand is his left?',
  home:'Stand in different places in a room and face different walls. Each time, point to your own left and right, and say which wall is on each side.'});
NEXT.concept({id:'seq-count',name:'Count the cells',world:'steps',room:'1.2',
  sum:'Each forward command moves Bolt one cell. Count the cells to the goal to know how many forward blocks you need. Bolt moves along rows and columns only.',
  dinner:'A goal is 4 cells ahead and then 2 cells to the right. How many forward commands is that, and how many turns?',
  home:'Draw a grid of 5 by 5 squares on paper. Put a coin on one square, and give another person commands to move it to a goal square.'});

NEXT.misc({id:'m-seq-myleft',c:'seq-turn',
  kid:'Left means Bolt’s left, not the left side of the screen. Bolt is often facing a different way from you.',
  parent:'Your child may use their own left and right instead of the way the robot is facing.',
  talk:'Ask: if you stand in Bolt’s place and face the same way he does, which hand is on the left?'});
NEXT.misc({id:'m-seq-turnmoves',c:'seq-turn',
  kid:'Picture standing on one floor tile and turning round. You face a new way, on the same tile. A turn does not move Bolt to a new cell.',
  parent:'Your child may think a turn block also takes a step.',
  talk:'Ask: when you turn on the spot, do you end up in a new place or the same place?'});
NEXT.misc({id:'m-seq-skip',c:'seq-commands',
  kid:'It is easy to think Bolt skips a block he does not need. He never does. Bolt does every block, in order, even a silly one.',
  parent:'Your child may think the robot only does the useful commands.',
  talk:'Ask: if a plan has one extra command in it, will Bolt notice and leave it out?'});
NEXT.misc({id:'m-seq-diagonal',c:'seq-count',
  kid:'Lots of people think Bolt can cut across a corner. He cannot. Bolt moves one cell at a time along a row or a column.',
  parent:'Your child may think the robot can move diagonally in one command.',
  talk:'Ask: on a grid, how many forward commands does it take to go 3 cells along and 3 cells up?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#f0c779" stroke="#8a5a2a" stroke-width="4"/><text x="50" y="64" font-size="30" font-weight="800" text-anchor="middle" fill="#5b3a17">'+txt+'</text></svg>';}

NEXT.episode({
  id:'cs-sequence',title:'Walk, Turn, Walk',world:'steps',room:'1.2',age:'8+',scene:'workshop',
  concepts:['seq-commands','seq-turn','seq-count'],words:['sequence','command'],

  hook:[
    {who:'narrator',say:'Back in the Mend & Make workshop, Hana chalks a grid of squares on the floor. Bolt stands on one square, a little crooked. There is a white smudge of flour on his forehead, from the bakery wall.'},
    {who:'kip',face:'think',say:'So Bolt can make a sandwich, but he cannot find a door. But WHY? The door is right there!'},
    {who:'hana',face:'think',say:'Bolt does not see a door. He knows only what we tell him. And what have we told him about walking?'},
    {who:'mina',face:'smug',say:'Nothing. I knew that. So we say: go that way. Easy.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Going that way. Which way is that way? Beep. Doing exactly that, as soon as I know.'},
    {who:'hana',face:'happy',say:'Exactly. Bolt needs small orders: forward, turn left, turn right. We give them one after another, and he does them in that order.'},
    {who:'narrator',say:'On the chalk grid, a little flag stands in one square. Bolt faces the top wall. The flag is 2 squares ahead of him and 2 squares to his right.'},
    {who:'kip',face:'cheer',say:'Two ahead, two right. That is four blocks! Forward, forward, right, right. I am a genius.'},
    {who:'hana',face:'think',say:'Is it four? Plan a walk for Bolt on the floor map, and count your blocks. What is the fewest you can use?'}
  ],

  predict:{q:'The flag is 2 squares ahead and 2 squares to the right of Bolt, who faces up. How many blocks make the shortest plan?',c:'seq-count',truth:'five',opts:[
    {k:'five',label:'5 blocks',icon:icon('5')},
    {k:'four',label:'4 blocks',icon:icon('4'),m:'m-seq-turnmoves'},
    {k:'two',label:'2 blocks',icon:icon('2'),m:'m-seq-diagonal'}]},

  toyTip:'Tap blocks to build a plan, then press GO. Try to reach the flag with the fewest blocks, and watch which way Bolt faces after a turn.',

  toy:{type:'robot',prompt:'Bolt faces up. Tap blocks to build a plan that reaches the flag, then press GO.',
    grid:['.....','...#.','..F..','.#...','B....'],dir:'N',
    blocks:['fwd','left','right'],goal:'flag',max:8,
    solution:['fwd','fwd','right','fwd','fwd']},

  reveal:[
    {who:'hana',face:'happy',say:function(E){
      if(E.pred==='five')return 'You said 5 blocks. Right! Forward, forward, turn right, forward, forward is 5 blocks, and nobody can do it with fewer.';
      if(E.pred==='four')return 'You said 4 blocks. A turn does not move Bolt. It is a block of its own, so forward, forward, turn, forward, forward makes 5.';
      return 'You said 2 blocks. Bolt cannot cut across a corner. He moves along rows and columns, so he needs forward, forward, a turn, and forward, forward again: 5 blocks.';
    }},
    {who:'bolt',face:'cheer',say:function(E){
      var l=E.last||{},n=l.blocks,b=l.bumps;
      if(!n)return 'Beep-boop. Flag reached. Doing exactly that.';
      return 'Beep-boop. Flag reached with '+n+' blocks'+(n===5?'. That is the fewest.':'. The fewest is 5, but mine works too.')+(b?' I bumped '+b+(b===1?' time.':' times.'):' No bumps.');
    }},
    {who:'hana',face:'smug',say:'Look at what each block does. A forward block moves Bolt exactly one square. A turn block moves him zero squares. It only changes the way he faces.'},
    {who:'kip',face:'think',say:'But WHY does a turn not move him? It sounds like walking round a corner.'},
    {who:'hana',face:'think',say:'Turn on the spot, Kip. Did you arrive in a new room? A turn changes where Bolt looks. Only forward changes where he stands.'},
    {who:'hana',face:'happy',say:'Each block is a {{command}}: one order for Bolt. Commands done one after another, in order, are a {{sequence}}. Bolt does every command, and none are skipped.'},
    {who:'mina',face:'smug',say:'And left and right? Left is the left of the screen. I knew that.'},
    {who:'hana',face:'think',say:'Is it? Bolt is the one who turns, so left and right are Bolt’s. He faces up, so his right is the right of the screen. If he faced you, his right would be on your left.'},
    {who:'kip',face:'worry',say:'My brain just did a spin. I need mango.'},
    {who:'hana',face:'happy',say:'Your plan is an {{algorithm}} too: clear commands, in the right order. Count the squares, and you know how many forward blocks to use.'}
  ],

  why:[
    {q:'But WHY does a turn not move Bolt?',a:'A turn only changes the way he faces, like you spinning on the spot. You stay on the same square. Only a forward block moves him, and only by one square.'},
    {q:'But WHY can Bolt not cut across the corner?',a:'Bolt moves one square at a time along a row or a column. There is no diagonal block. To go ahead and then sideways, he needs forwards, a turn, and more forwards.'},
    {q:'But WHY is left not the left of the screen?',a:'Bolt is the one who turns, so left and right are his. If he faces you, his left is on your right. Bolt is rarely facing you.'},
    {q:'But WHY does Bolt do blocks he does not need?',a:'Bolt cannot tell which blocks are useful. He does every block, in order, even a silly one. If one block is wrong, he still does it.'}
  ],

  turn:[
    {type:'num',c:'seq-count',q:'Bolt faces north. A gem is 4 squares ahead and 3 squares to his right. How many forward blocks does he need in all?',a:7,unit:'forward blocks',min:0,max:10,step:1,
      wrong:{'4':'m-seq-diagonal','6':'m-seq-turnmoves'},
      why:'Each forward block moves one square. 4 squares ahead and 3 to the right make 4 + 3 = 7 forward blocks, plus one turn. The 4 cuts the corner, and Bolt cannot. The 6 thinks the turn takes a step, and it does not.'},
    {type:'teach',c:'seq-turn',q:'Bolt is facing us. Kip cannot decide: when Bolt turns left, will he face the left or the right side of our screen? Help him.',
      opts:['The right side of our screen, since he faces us',{t:'The left side: left is always the screen’s left',m:'m-seq-myleft'},{t:'The left side, and he moves over one square too',m:'m-seq-turnmoves'}],a:0,
      why:'Left and right are Bolt’s. If he faces us, his left hand is on our right. A turn only changes the way he faces. It does not move him.'},
    {type:'order',c:'seq-commands',q:'Bolt faces up. The flag is 1 square ahead and 2 squares to his right. Put the commands in order.',
      items:['Forward 1 square','Turn right','Forward 2 squares'],
      why:'Forward first takes Bolt up 1 square. The turn makes him face right. Then forward 2 squares takes him to the flag. A turn before the first forward would send him the wrong way.'},
    {c:'seq-commands',q:'A plan says: forward, turn left, turn right, forward. A left turn and a right turn seem to cancel out. What does Bolt do?',
      opts:['He does all four blocks, in order',{t:'He skips both turns, as they cancel',m:'m-seq-skip'},{t:'He stops at the first turn and waits'}],a:0,
      why:'Bolt does every block, in order, even a silly one. He never decides which blocks are useful. After the left and right turns he faces the way he started, and then he goes forward.'},
    {type:'fill',c:'seq-commands',q:'One order for Bolt, such as “turn right”, is called a ___.',bank:['command','sequence','direction'],a:'command',
      why:'One order is a command. Commands done one after another, in order, make a sequence. A direction is only the way something points.'},
    {c:'seq-turn',q:'Bolt faces east, towards the right side of the screen. He turns right. Which way does he face now?',
      opts:['South, towards the bottom of the screen',{t:'East, because right means screen right',m:'m-seq-myleft'},{t:'East, and he also steps one square forward',m:'m-seq-turnmoves'}],a:0,
      why:'Turning right turns Bolt a quarter turn to his own right. From east, that is south. A turn does not move him, and right is his right, not the screen’s right.'}
  ],

  more:[
    {c:'seq-commands',q:'A plan says: forward, forward, turn right. A gem is just one square ahead of Bolt. What does he do when he runs the plan?',
      opts:['He goes two squares on, then turns right',{t:'He stops at the gem and skips the rest',m:'m-seq-skip'},{t:'He turns right first, then goes two squares'}],a:0,
      why:'Bolt does every block, in order. He does not stop at the gem, because no block told him to.'},
    {c:'seq-commands',q:'Plan A says: forward, turn right. Plan B says: turn right, forward. Bolt starts the same way each time. Where does he end up?',
      opts:[{t:'On the same square, because he skips the turn',m:'m-seq-skip'},'On two different squares, one for each plan',{t:'On the same square, as both plans match'}],a:1,
      why:'Plan A moves him ahead and then turns. Plan B turns first, so he moves to his right. Order matters.'},
    {c:'seq-turn',q:'Bolt faces south, towards the bottom of the screen. He turns left. Which way does he face now?',
      opts:[{t:'West, because left is always screen left',m:'m-seq-myleft'},{t:'East, and he also moves one square that way',m:'m-seq-turnmoves'},'East, towards the right side of the screen'],a:2,
      why:'Left is Bolt’s left. When he faces down the screen, his left is on the right side of the screen.'},
    {c:'seq-turn',q:'Bolt runs two blocks: turn left, turn left. Where is he now, and which way does he face?',
      opts:['On the same square, facing the opposite way',{t:'Two squares to the left of the square he was on',m:'m-seq-turnmoves'},{t:'Still on his square, facing the same way'}],a:0,
      why:'A turn never moves Bolt. Two left turns spin him round, so he faces the other way.'},
    {type:'num',c:'seq-count',q:'Bolt must go 3 squares up, then 5 squares right, then 1 square up. How many forward blocks does he need in all?',a:9,unit:'forward blocks',min:0,max:20,step:1,
      why:'Each forward block moves one square. 3 + 5 + 1 makes 9. The turns do not move him.'},
    {c:'seq-count',q:'A gem is 1 square ahead of Bolt and 1 square to his right. How many forward blocks does he need?',
      opts:[{t:'1 block: he can cut right across the corner',m:'m-seq-diagonal'},'2 blocks: one ahead and one to the side',{t:'3 blocks: the turn needs a forward too'}],a:1,
      why:'Bolt moves only along rows and columns. So he goes one square ahead, turns, then goes one more.'}
  ],

  recall:[
    {c:'alg-order',q:'Kip waters a plant. Which step comes right after “Fill the can with water”?',
      opts:['Pour the water on to the plant',{t:'Put the can on the shelf',m:'m-alg-anyorder'},{t:'Wait for the plant to grow'}],a:0,
      why:'The can is full, so now the water goes on the plant. Putting the can away comes at the end. If the steps change places, the result changes too.'},
    {c:'alg-exact',q:'A robot is told: “Go to the shop.” Why might it end up somewhere strange?',
      opts:['The words do not say which way to go',{t:'It guessed which shop, and guessed wrong',m:'m-alg-guess'},{t:'Shops are too far away for a robot'}],a:0,
      why:'A robot does exactly what the words say and cannot guess what you meant. “Go to the shop” does not say which way, so each step must say what to do and where.'},
    {c:'alg-steps',q:'Hana writes: 1 Fill the kettle. 2 Switch it on. 3 Pour the water into a cup. What is her list?',
      opts:['An algorithm: clear steps in order',{t:'Not an algorithm: no computer reads it',m:'m-alg-onlycomputers'},{t:'One big wish, like “make tea”',m:'m-alg-vague'}],a:0,
      why:'It is a list of clear steps, in order, that does a job. That is an algorithm, even if a person follows it. It is not a wish, because every small step is written down.'},
    {c:'alg-exact',q:'Which card is the best instruction for Bolt?',
      opts:['Put the red ball in the blue box',{t:'Tidy the whole room so it looks nice',m:'m-alg-vague'},{t:'Put the ball where it belongs, you know',m:'m-alg-guess'}],a:0,
      why:'This card says what to move and where to put it. The other cards are wishes, and Bolt cannot guess what you meant. A good step is exact.'}
  ],

  gadget:{id:'bolt-compass',name:'Bolt-Compass',line:'Left is Bolt’s left. Bolt is rarely facing you.'},

  next:{beats:[
    {who:'narrator',say:'Hana works out the walk to the bakery’s side door. Kip copies her plan onto a card in blue pen, with a mango in his other hand.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Walking to the bakery door. Doing exactly that.'},
    {who:'narrator',say:'Bolt sets off down the lane. He wobbles. He ends up nose-first in a flower pot, nowhere near the door.'},
    {who:'bolt',face:'worry',say:'Beep. I did every block on the card. Exactly. Beep-boop.'},
    {who:'kip',face:'think',say:'He did every block, and he still got lost? But WHY?'},
    {who:'hana',face:'smug',say:'If Bolt did every block, then one block on the card must be wrong. Everyone writes one sometimes. Now, which one?'}
  ],teaser:'The Wobbly Route'}
});
})();
