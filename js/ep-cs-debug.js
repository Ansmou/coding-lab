/* World 1 "Bolt Wakes Up", chapter 3 (room 1.3): The Wobbly Route.
   Debugging: find the one wrong block, fix it, test again. Toy: robot, 5x5, Bolt starts at column 1, bottom row, facing north,
   flag at column 3, row 2. Card: fwd fwd left fwd fwd = 5 steps, 1 bump, stops 3 steps from the flag. Fix: left becomes right
   (fwd fwd right fwd fwd = 5 blocks, 5 steps, 0 bumps). */
(function(){
PL.word({id:'bug',w:'bug',say:'BUG',room:'1.3',
  mean:'A mistake in a plan or a program that makes it give the wrong result. The mistake is in the plan, not in the robot.',
  ex:'Mina found the bug: one block said left when it should have said right.',
  root:'Engineers called faults bugs long before computers. A real insect stuck in an early computer in 1947 made the word famous.',
  formal:'A bug is a mistake in an algorithm or program that makes it produce wrong results or stop working.'});
PL.word({id:'debug',w:'debug',say:'dee-BUG',room:'1.3',
  mean:'To find a bug, fix it, and test the plan again. Debugging is a careful hunt for one wrong step.',
  ex:'Kip helped Hana debug the wobbly route, and Bolt walked straight to the bakery.',
  root:'The little word “de” can mean take away. To debug is to take the bugs out.',
  formal:'To debug is to find and correct a bug in an algorithm or program. Then you test it again to check the problem has gone.'});

NEXT.concept({id:'bug-find',name:'Finding the bug',world:'steps',room:'1.3',
  sum:'A bug is a mistake in the plan. Most of the plan is usually right. Follow it step by step to find the one place where Bolt goes wrong.',
  dinner:'If Bolt stops two cells short of the goal, how could you find which block is the mistake?',
  home:'Write a short route on paper, such as forward, forward, left, forward. Hide one mistake in it, and ask a friend to find it by walking the route.'});
NEXT.concept({id:'bug-fix',name:'Fixing the bug',world:'steps',room:'1.3',
  sum:'To fix a bug, change only the block that is wrong. You do not need to throw the whole plan away.',
  dinner:'Why is it better to change one wrong block than to start the plan again from nothing?',
  home:'Write the steps for washing hands, with one step in the wrong place. Find it, fix it with a pencil, and read the new order aloud.'});
NEXT.concept({id:'bug-test',name:'Test it again',world:'steps',room:'1.3',
  sum:'After a fix, run the plan again to check it. A plan that worked once must be tested again whenever it changes.',
  dinner:'Why does Hana run the plan again after every fix, even a tiny one?',
  home:'Fix a paper route for Bolt. Then walk the whole route again from the start, to check that it really reaches the goal.'});

NEXT.misc({id:'m-bug-broken',c:'bug-find',
  kid:'Bolt did exactly what the plan said, so the mistake is in the plan. A robot with a bug is not broken or naughty.',
  parent:'Your child may think the robot is broken or being naughty, instead of following a mistaken plan.',
  talk:'Ask: did Bolt follow the plan exactly? So who could find the mistake?'});
NEXT.misc({id:'m-bug-restart',c:'bug-fix',
  kid:'Many people first think you must start again from nothing. You do not. Find the one wrong block, change it, and keep the rest.',
  parent:'Your child may think a plan with a mistake must be thrown away and rewritten.',
  talk:'Ask: if one word in a story is spelt wrong, do you write the whole story again?'});
NEXT.misc({id:'m-bug-allwrong',c:'bug-find',
  kid:'Lots of people think one bug means the whole plan is wrong. Usually only one block is wrong. The rest can be right.',
  parent:'Your child may think a single mistake spoils the whole plan.',
  talk:'Ask: how many blocks were right before Bolt went the wrong way?'});
NEXT.misc({id:'m-bug-once',c:'bug-test',
  kid:'Picture changing one block in a plan that worked. Now it might not. Test it again after every change, as a change can make a new bug.',
  parent:'Your child may think that once a plan has worked, it never needs testing again.',
  talk:'Ask: if you fix one block, why should you run the whole plan again?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#f0c779" stroke="#8a5a2a" stroke-width="4"/><text x="50" y="64" font-size="30" font-weight="800" text-anchor="middle" fill="#5b3a17">'+txt+'</text></svg>';}

NEXT.episode({
  id:'cs-debug',title:'The Wobbly Route',world:'steps',room:'1.3',age:'8+',scene:'workshop',
  concepts:['bug-find','bug-fix','bug-test'],words:['bug','debug'],

  hook:[
    {who:'narrator',say:'Back in the Mend & Make workshop, Bolt shakes soil off his antenna. Hana chalks the bakery route onto the floor grid. On the bench lies Kip’s card: five blocks in blue pen, and one mango smudge.'},
    {who:'kip',face:'cheer',holds:{kip:'mango'},say:'I copied it from Hana’s plan, all by myself! Forward, forward, left, forward, forward. The smudge is only on the middle bit. Walk it again here, Bolt, slowly!'},
    {who:'bolt',face:'happy',say:'Beep-boop. Doing exactly that.'},
    {who:'narrator',say:'Bolt marches two cells ahead. He turns on the spot. He marches one more cell, and then his tin nose goes bonk against the edge of the grid. His antenna wobbles.'},
    {who:'bolt',face:'worry',say:'Beep. Wall ahead. The card said forward, so I am going forward. Nobody said what to do about walls. Still doing exactly that.'},
    {who:'mina',face:'smug',say:'Bolt is broken! I knew it. I am writing it on the scoreboard: Mina one, mango zero.'},
    {who:'hana',face:'think',say:'Broken? Tell me, Mina. What did the card ask Bolt to do?'},
    {who:'kip',face:'think',say:'Forward, forward, left, forward, forward. And he did all of that! So WHY did he end up at the wall and not at the bakery door?'},
    {who:'hana',face:'happy',say:'Good question. Remember, Bolt does each {{command}} in order, a {{sequence}}, and he never guesses what we meant. So where might the trouble be? Make a guess before we test it.'}
  ],

  predict:{q:'Bolt did not reach the bakery door. What went wrong?',c:'bug-find',truth:'oneblock',opts:[
    {k:'oneblock',label:'One block in the plan is wrong',icon:icon('1')},
    {k:'broken',label:'Bolt is broken',icon:icon('?!'),m:'m-bug-broken'},
    {k:'allwrong',label:'The whole plan is wrong',icon:icon('all'),m:'m-bug-allwrong'}]},

  toyTip:'Press GO and watch the wobbly route. Then tap the block you think is wrong, and tap it again to remove it. The toy adds blocks only at the end, so remove the blocks behind it too. Build the fix and press GO.',

  toy:{type:'robot',prompt:'Bolt walks the card. Find the wrong block, fix it, then press GO.',
    grid:['.....','.....','...F.','.....','.B...'],dir:'N',
    blocks:['fwd','left','right'],goal:'flag',
    program:['fwd','fwd','left','fwd','fwd'],
    solution:['fwd','fwd','right','fwd','fwd']},

  reveal:[
    {who:'hana',face:'happy',say:function(E){
      if(E.pred==='oneblock')return 'You said one block is wrong. The toy agrees. Four blocks on the card are right, and one is not. Well guessed!';
      if(E.pred==='broken')return 'You said Bolt is broken. Look again: he did every block on the card exactly. His legs work well. The mistake is in the card.';
      return 'You said the whole plan is wrong. Count the blocks that worked: forward, forward, and the last two forward blocks too. Only one block is wrong.';
    }},
    {who:'hana',face:'think',say:'Bolt followed the card perfectly. That is the whole trouble: the card itself had a mistake. A mistake in a plan is called a {{bug}}.'},
    {who:'kip',face:'think',say:'A bug? Like a beetle? But WHY would a beetle be on a card?'},
    {who:'hana',face:'happy',say:'No beetle. Long ago, engineers called faults bugs. Then a real insect got stuck inside an early computer, and the word became famous. Now it means a mistake in a plan.'},
    {who:'mina',face:'smug',say:'Fine. Then let me find this bug first. A bug-hunt is worth two points.'},
    {who:'hana',face:'happy',say:'Here is a trick for hunting bugs. Put your finger on the card, and be Bolt. Do each block, one at a time. Stop at the first place where you go somewhere you did not mean to go.'},
    {who:'kip',face:'cheer',say:'Finger on the card. Forward, forward. Now I am facing north, like Bolt. Left would turn me towards the edge of the grid. But the flag is on the other side!'},
    {who:'hana',face:'think',say:'Exactly. Bolt starts facing north. Forward twice is fine. Then LEFT turns him towards the west and the edge of the grid. But the flag is to his right. Which block is the bug?'},
    {who:'mina',face:'wow',say:'The turn! It says left. It should say right! I knew that.'},
    {who:'hana',face:'happy',say:'Yes. Only the third block is wrong. The first run showed it: Bolt bumped once and stopped 3 steps from the flag. The other four blocks are fine, so we keep them.'},
    {who:'kip',face:'think',say:'So we do not rewrite the whole card? But WHY not? It would be so much faster to just start again.'},
    {who:'hana',face:'think',say:'Would it? Then you could make a new mistake, in a block that was already right. This toy only adds blocks at the end, so we take out the wrong block and the ones behind it. The first two stay.'},
    {who:'bolt',face:'cheer',say:'Beep-boop! Forward, forward, turn right, forward, forward. Flag! Doing exactly the right thing now.'},
    {who:'hana',face:'happy',say:'Now the last step. We run the card again, to test it. After any change, a plan must be tested again, because a fix can bring a new bug.'},
    {who:'kip',face:'worry',say:'A new bug? From fixing an old one? Like when I fix my sock and then my shoe will not fit?'},
    {who:'hana',face:'think',say:'Close enough. Say we had changed the wrong block by mistake. The card would still be wrong, and only a test would show it. That is why we never trust a fix until Bolt has walked it.'},
    {who:'hana',face:'cheer',say:'Find the bug, fix it, test again. That whole job is to {{debug}}.'},
    {who:'hana',face:'happy',say:'Notice what we did not do. We did not scold Bolt, and we did not throw the card in the bin. A bug is nobody’s fault. It is a mistake to find and fix, like a loose screw on the bench.'},
    {who:'mina',face:'smug',say:'Scoreboard time. Bug found: Mina, two points. Bug made: Kip, one mango smudge.'},
    {who:'kip',face:'cheer',say:'The smudge counts as half a point for me. It was a very good smudge. But now I have a better question.'},
    {who:'kip',face:'happy',say:'So Bolt was never broken?'},
    {who:'hana',face:'smug',say:'Was he ever not doing exactly what the card said?'},
    {who:'bolt',face:'happy',say:'Beep-boop. Never.'}
  ],

  why:[
    {q:'But WHY is Bolt not broken when he walks into a wall?',a:'Because he did every block exactly as written. The card told him to turn left, so he went the wrong way. A robot with broken legs could not follow a card so well. The mistake was in the plan, and people can fix plans.'},
    {q:'But WHY change only one block and not the whole card?',a:'Four blocks were already right. If you write everything again, you could make a new mistake in a block that worked. Fixing one block is faster and safer. Good coders keep what works and change only what does not.'},
    {q:'But WHY test it again if it already worked once?',a:'A fix can bring a new bug. Running the whole plan again shows that the change really works, and that nothing else got spoiled. Even a tiny change needs a new test.'},
    {q:'But WHY does Bolt not just fix the card himself?',a:'Bolt does not guess what you meant. He does exactly what the card says. A person has to look at the plan, see what was meant, and find the block that says something different.'}
  ],

  turn:[
    {c:'bug-find',q:'Bolt does exactly what the card says, but he ends up in the wrong place. Where is the mistake?',
      opts:['In the plan: one block is wrong',{t:'In Bolt: his legs are broken',m:'m-bug-broken'},{t:'In every block, so the plan is useless',m:'m-bug-allwrong'}],a:0,uses:['bug'],
      why:'Bolt follows the card exactly, so the mistake is in the plan. Usually only one block is wrong. Broken legs would not make him follow a card so well.'},
    {type:'teach',c:'bug-fix',q:'Kip says: "One block is wrong, so I will tear up the card and write all new blocks." What do you tell him?',
      opts:['Fix just the wrong block and keep all the rest',{t:'Yes, start again from nothing, it is safest',m:'m-bug-restart'},{t:'Leave it, Bolt will work out the right turn',m:'m-alg-guess'}],a:0,
      why:'Change only the block that is wrong and keep the rest. Starting again could add new mistakes. And Bolt never works out what you meant: he does the card.'},
    {type:'order',c:'bug-find',q:'Put Hana’s debugging steps in order.',
      items:['Run the plan and watch where Bolt goes wrong','Find the one block that sends him the wrong way','Change only that block','Run the whole plan again to test it'],
      why:'First watch where it goes wrong. Next find the block that causes it. Then change that block only. Last, run the whole plan again to test the fix.'},
    {type:'num',c:'bug-find',q:'The card was forward, forward, left, forward, forward. How many of its 5 blocks were right?',a:4,unit:'blocks',min:0,max:5,step:1,
      wrong:{'0':'m-bug-allwrong','1':'m-bug-allwrong'},
      why:'Only the left turn was wrong. The two forward blocks before it and the two after it were right, so 4 of the 5 blocks were fine.'},
    {c:'bug-test',q:'Kip fixed the card and Bolt reached the door. Then Kip changed the second block. What should Hana do?',
      opts:['Run the plan again to test it',{t:'Nothing: it worked once, so it works forever',m:'m-bug-once'},{t:'Throw it away and start again',m:'m-bug-restart'}],a:0,
      why:'After any change, test the plan again. A change can bring a new bug. Throwing the card away is too much: one changed block can be found and fixed.'},
    {type:'fill',c:'bug-fix',q:'To find a bug, fix it and test again is to ___.',bank:['debug',{t:'restart',m:'m-bug-restart'},'forget'],a:'debug',
      why:'To debug is to find the bug, fix it and test again. To restart means to begin from nothing, and that is not needed when only one block is wrong.'}
  ],

  more:[
    {c:'bug-find',q:'Hana’s card has 8 blocks, and Bolt ends up in the wrong place. What is most likely?',
      opts:[{t:'All 8 blocks are wrong, so none can be kept',m:'m-bug-allwrong'},'Most blocks are right, and one has a mistake',{t:'Bolt is naughty and did not follow the card',m:'m-bug-broken'}],a:1,
      why:'Bolt follows the card, so look in the plan. Usually only one block is wrong.'},
    {type:'num',c:'bug-find',q:'Bolt should go forward 3 times, turn right, then go forward once. His card says: forward, forward, forward, left, forward. Which block number is the bug?',a:4,unit:'',min:0,max:10,step:1,
      why:'The first three forward blocks are right. Block 4 says left, but it should say right.'},
    {c:'bug-fix',q:'Bolt should go forward, forward, then turn right. His card says: forward, back, turn right. What should you change?',
      opts:['Only the second block, from back to forward',{t:'All three blocks, by writing a fresh card',m:'m-bug-restart'},'Only the first block, from forward to back'],a:0,
      why:'Only the second block is wrong. Change that one and keep the other two.'},
    {c:'bug-fix',q:'One step in Bilal’s long recipe plan says salt, but it should say sugar. What should he do?',
      opts:[{t:'Bin the recipe and write every step again',m:'m-bug-restart'},'Leave the step as it is and hope for the best','Change that one step and keep the others'],a:2,
      why:'To fix a bug, change only what is wrong. The other steps can stay as they are.'},
    {c:'bug-test',q:'Mina changes one wrong block and says, “It is fixed!” What should happen before anyone trusts it?',
      opts:[{t:'Nothing, as the card ran once last week',m:'m-bug-once'},'A test run, to see that the fix works','A new card, with every block written again'],a:1,
      why:'A fix might be wrong, or bring a new bug. Only a test run shows whether it works.'},
    {c:'bug-test',q:'After fixing a bug in a card, how much of the card should Bolt run as a test?',
      opts:['The whole card, from the first block',{t:'None of it, since it ran once before',m:'m-bug-once'},'Only the one block that was changed'],a:0,
      why:'Run the whole plan again. That shows the fix works and nothing else went wrong.'}
  ],

  recall:[
    {c:'alg-order',q:'A robot gets these tea steps. 1 Pour hot water in the cup. 2 Boil the kettle. 3 Put a teabag in the cup. What is wrong?',
      opts:['The steps are in the wrong order',{t:'Nothing, robots can do steps in any order',m:'m-alg-anyorder'},{t:'Nothing, the robot will guess what you meant',m:'m-alg-guess'}],a:0,
      why:'Steps must be in the right order. The kettle must boil before the water is poured. A robot does not guess a better order: it does the steps as written.'},
    {c:'alg-exact',q:'Which instruction is exact enough for a robot to follow?',
      opts:['Put the plant pot on shelf 2',{t:'Put the pot somewhere nice',m:'m-alg-vague'},{t:'Put the plant pot where I will like it',m:'m-alg-guess'}],a:0,
      why:'A robot needs to be told what and where. “Shelf 2” is exact. “Somewhere nice” is too vague, and a robot cannot guess what you will like.'},
    {c:'seq-turn',q:'Bolt is standing on a cell, facing up. He does one “turn right” command. Where is he now?',
      opts:['In the very same cell, but now facing right',{t:'One cell to the right, facing right',m:'m-seq-turnmoves'},{t:'He does nothing, the turn is not needed',m:'m-seq-skip'}],a:0,
      why:'A turn only changes the way Bolt faces. He stays in his cell. And Bolt always does every block, so he does not skip the turn.'},
    {type:'num',c:'seq-count',q:'A cake box is 3 cells ahead of Bolt and then 2 cells to his right. Bolt moves along rows and columns only. How many forward commands does he need?',
      a:5,unit:'forward commands',min:0,max:8,step:1,wrong:{'3':'m-seq-diagonal','6':'m-seq-turnmoves'},
      why:'3 cells ahead and 2 cells across make 3 + 2 = 5 forward commands. Bolt cannot cut across the corner. The turn is a command, but it is not a forward step.'}
  ],

  gadget:{id:'bug-lens',name:'Bug Lens',line:'Finds mistakes, not beetles. The beetles are relieved.'},

  next:{beats:[
    {who:'narrator',say:'A paper plane glides through the round window and lands on Bolt’s head. A note is tied to its tail, with a floury thumbprint on it.'},
    {who:'hana',face:'think',say:'It is from Baker Bilal. He thanks Bolt for finding the side door. He says the Lane Fair cake is ready to bake, and now it needs flour, eggs AND sugar, from three different shops.'},
    {who:'mina',face:'smug',say:'Three shops, one robot. A long plan. I could write that in one go, and it would be perfect. I never make a bug.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Three shops. Doing exactly that.'},
    {who:'kip',face:'worry',say:'Three shops! That is a LOT of blocks. But WHY can it not all come from one shop?'},
    {who:'hana',face:'happy',say:'Big jobs are easier when we cut them up. Come on. Let us walk to the bakery and ask Bilal.'}
  ],teaser:'One cake, three shops'}
});
})();
