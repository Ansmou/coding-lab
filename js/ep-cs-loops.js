/* Coding, World 2 "The Clockwork Garden", chapter 6 (room 2.1): Don't Say It Twice. Starts the Case of the Runaway Sprinklers.
   Loops and count loops (0478 7.1, light). Toy: robot picks up 5 seed packets in a row. Flat: 10 blocks. With repeat 5 [forward, pick up]: 3 blocks. */
(function(){
PL.word({id:'loop',w:'loop',say:'LOOP',room:'2.1',
  mean:'A part of a plan that repeats. You write it once, and the computer does it again and again.',
  ex:'Gulnar put “pick up a seed” inside a loop, and the crank did it again and again.',
  root:'A loop is a shape that goes round and comes back to where it started. A repeating plan comes back to its start.',
  formal:'A loop is a set of instructions that is repeated. Loops let a program do the same thing many times without writing it out each time.'});
PL.word({id:'countloop',w:'count loop',say:'KOWNT LOOP',room:'2.1',
  mean:'A loop that repeats an exact number of times, such as “repeat 4 times”.',
  ex:'Bolt did a count loop: repeat 4 times, go forward and pick up a seed.',
  root:'It counts. You say the number, and the loop stops when it has counted that many.',
  formal:'A count-controlled loop repeats a set of instructions a fixed number of times, decided before the loop starts.'});

NEXT.concept({id:'loop-repeat',name:'A loop repeats',world:'loops',room:'2.1',
  sum:'A loop repeats part of a plan again and again. You write the part once, and Bolt does it as many times as you say.',
  dinner:'What do you do again and again every morning? Could you say it as a loop?',
  home:'Play “Simon says” with a loop. Say “repeat 4 times: clap, stamp”, and do it. Then make up a loop of your own.'});
NEXT.concept({id:'loop-count',name:'Repeat a number of times',world:'loops',room:'2.1',
  sum:'A count loop says how many times to repeat. Repeat 3 means do everything inside it 3 times. The number counts goes, not blocks.',
  dinner:'A loop says repeat 3 times and has two blocks inside. How many blocks does Bolt do in all?',
  home:'Write “repeat 3 times: hop, spin” on paper. Do it, and count out loud how many hops and spins you did.'});
NEXT.concept({id:'loop-short',name:'Loops make plans shorter',world:'loops',room:'2.1',
  sum:'A loop does the same job as a long plan, but it needs fewer blocks. A pair of blocks written out many times becomes one loop with a count.',
  dinner:'Why is “repeat 10 times: clap” easier to read than writing “clap” ten times?',
  home:'Write the steps for planting five seeds in a row, once the long way and once with a loop. Count the lines in each.'});

NEXT.misc({id:'m-loop-once',c:'loop-repeat',
  kid:'Picture Repeat 4 as four goes, one after another. All the blocks inside run on every go, not just once.',
  parent:'Your child may think a loop block is the same as one go.',
  talk:'Ask: if a loop says repeat 4 times: clap, how many claps do you hear?'});
NEXT.misc({id:'m-loop-countwrong',c:'loop-count',
  kid:'Lots of people think repeat 3 means 3 blocks. It means do the blocks inside it 3 times. The number counts goes, not blocks.',
  parent:'Your child may read the repeat number as a number of blocks.',
  talk:'Ask: if repeat 3 has two blocks inside, how many blocks does Bolt actually do?'});
NEXT.misc({id:'m-loop-everything',c:'loop-repeat',
  kid:'Only the blocks inside the repeat repeat. Blocks after it happen once, when the loop has finished.',
  parent:'Your child may think a loop covers every block that comes after it.',
  talk:'Ask: which blocks sit inside the repeat, and which block comes after it?'});
NEXT.misc({id:'m-loop-same',c:'loop-short',
  kid:'It is easy to think a loop makes Bolt do something new. It does not. A loop does the same job as the long plan, with fewer blocks to write.',
  parent:'Your child may think a loop changes what the robot does, not how the plan is written.',
  talk:'Ask: if you write “clap” four times, or “repeat 4 times: clap”, what is different about the claps?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#f0c779" stroke="#8a5a2a" stroke-width="4"/><text x="50" y="62" font-size="28" font-weight="800" text-anchor="middle" fill="#5b3a17">'+txt+'</text></svg>';}

NEXT.episode({
  id:'cs-loops',title:'Don’t Say It Twice',world:'loops',room:'2.1',age:'8+',scene:'garden',guest:'gulnar',
  concepts:['loop-repeat','loop-count','loop-short'],words:['loop','countloop'],

  hook:[
    {who:'narrator',say:'The Clockwork Garden is a happy mess of brass and flowers. Sprinklers spin in every bed. Water pours out of Gulnar’s hat each time she nods.'},
    {who:'gulnar',face:'worry',say:'Thank you for coming! The sprinklers keep spraying, and I cannot catch them. Meanwhile my seed packets have floated away. Five of them lie in a row along this bed.'},
    {who:'hana',face:'think',say:'Sprinklers repeat things, so we should learn how repeating works first. Bolt, here is a small job: pick up all five packets.'},
    {who:'kip',face:'cheer',say:'Easy! Forward, pick up. Forward, pick up. Forward, pick up. Forward... which one am I on? I need a mango.'},
    {who:'hana',face:'think',say:'If you write every single block, how many do you need for five packets?'},
    {who:'mina',face:'smug',say:'Forward and pick up make two blocks. Five packets, so ten blocks. I knew that.'},
    {who:'kip',face:'worry',say:'My finger hurts already. Is there a way to say it just ONCE? But why do I have to say it ten times?'},
    {who:'gulnar',face:'happy',say:'My crank does it! One turn, five seeds. Two turns, and I hide the crank. Last time, the whole garden got seeds.'},
    {who:'hana',face:'happy',say:'Then we will say it like a crank: “repeat 5 times: forward, pick up”. Make a guess before you build it.'}
  ],

  predict:{q:'Writing every block takes 10. How many blocks does “repeat 5 times: forward, pick up” take?',c:'loop-count',truth:'three',opts:[
    {k:'three',label:'3 blocks',icon:icon('3')},
    {k:'five',label:'5 blocks',icon:icon('5'),m:'m-loop-countwrong'},
    {k:'ten',label:'10 blocks',icon:icon('10')}]},

  toyTip:'Tap a block to add it. Tap repeat and the next blocks go inside it. Tap the repeat number to change it. The plan can hold only 4 blocks. Then press GO.',

  toy:{type:'robot',prompt:'Bolt picks up all five seed packets. Make the plan short!',
    grid:['.#..#.','BGGGGG','......'],dir:'E',
    blocks:['fwd','pick',{id:'repeat',ns:[3,4,5]}],goal:'gems',max:4,
    solution:[{repeat:5,body:['fwd','pick']}]},

  reveal:[
    {who:'hana',face:'happy',say:function(E){var L=E.last||{};var g=E.pred==='three'?'You guessed 3 blocks. Yes: repeat, forward, pick up.':E.pred==='five'?'You guessed 5 blocks, because of the 5 in “repeat 5”. Fair guess. But that 5 counts goes, not blocks.':'You guessed 10 blocks. That is the long way. A loop is here to make the plan shorter.';return g+(L.blocks?' Your plan used '+L.blocks+' blocks, and Bolt still did '+L.steps+' commands.':'');}},
    {who:'hana',face:'think',say:'A {{loop}} is a part of the plan that repeats. You write it once, and Bolt does it again and again.'},
    {who:'gulnar',face:'cheer',say:'Just like my crank! One turn, five seeds.'},
    {who:'hana',face:'happy',say:'“Repeat 5 times” is a {{countloop}}. It says the exact number of times. The 5 counts GOES. It does not count blocks.'},
    {who:'kip',face:'think',say:'So “repeat 5: forward, pick up” is 3 blocks. But Bolt does 10 commands?'},
    {who:'hana',face:'happy',say:'Two blocks inside, five goes: 10 commands. That is a {{sequence}} of 10, written in just 3 blocks. The long plan has 10 blocks and does the very same job.'},
    {who:'mina',face:'think',say:'So the loop does nothing new? It is the same job, only shorter to write?'},
    {who:'hana',face:'smug',say:'Exactly. A loop changes how you write the plan. It does not change what Bolt does.'},
    {who:'hana',face:'happy',say:'One more rule. Only the blocks INSIDE the repeat go round. A block after it happens once, when the loop has finished.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Repeat 5 times: beep. Beep. Beep. Beep. Beep. Beep-boop. Doing exactly that.'},
    {who:'kip',face:'cheer',say:'Repeat 5 times: eat a mango. I LIKE this loop.'},
    {who:'hana',face:'think',say:'And what happens at the end of the loop, Kip?'},
    {who:'kip',face:'worry',say:'I run out of mango. Sad.'},
    {who:'gulnar',face:'cheer',say:'Five packets, three blocks! The crank would be proud.'}
  ],

  why:[
    {q:'But WHY does repeat 5 not mean 5 blocks?',a:'Repeat 5 means do what is inside it 5 times. The number counts goes, not blocks. Forward and pick up are two blocks, done five times, so 10 commands.'},
    {q:'But WHY use a loop when the long plan works too?',a:'The long plan has 10 blocks, so it is easy to lose count or write one wrong. The loop has 3. For 50 packets you only change the number.'},
    {q:'But WHY does a block after the repeat not repeat too?',a:'Only the blocks inside the repeat are part of the loop. A block after it waits until the loop has finished, then it happens once.'}
  ],

  turn:[
    {type:'teach',c:'loop-count',q:'Kip says: “Repeat 4 times with two blocks inside makes Bolt do just 4 commands.” What do we tell him?',
      opts:['The two blocks run 4 times: 8 commands',{t:'He is right: the 4 counts the commands',m:'m-loop-countwrong'},{t:'Bolt runs the two blocks once, then stops',m:'m-loop-once'}],a:0,
      why:'The 4 counts goes, not blocks. Two blocks done 4 times is 8 commands. The tempting answers forget the loop goes round again and again.'},
    {type:'num',c:'loop-count',q:'The plan says repeat 3 times: forward, pick up. How many commands does Bolt do?',a:6,unit:'commands',min:0,max:12,step:1,
      wrong:{'3':'m-loop-countwrong','2':'m-loop-once'},
      hint:'Two blocks inside. How many goes?',
      why:'Two blocks inside, done 3 times: 2 × 3 = 6 commands. The 3 counts goes, not commands. The 2 is just one go.'},
    {c:'loop-repeat',q:'The plan says repeat 3 times: forward. After the repeat comes pick up. How many times does Bolt pick up?',
      opts:['Once, after the loop',{t:'Three times: the repeat covers it too',m:'m-loop-everything'},'Four times: three, and one more'],a:0,
      why:'Only forward is inside the repeat. Pick up comes after it, so it happens once, when the loop has finished. Bolt walks 3 cells, then picks up one packet.'},
    {type:'order',c:'loop-repeat',q:'The plan says repeat 2 times: forward, pick up. Put what Bolt does in order.',
      items:['Forward, first go','Pick up, first go','Forward, second go','Pick up, second go'],
      why:'A loop goes round the whole inside each time. First go: forward, pick up. Second go: forward, pick up.'},
    {c:'loop-short',q:'Compare “repeat 5 times: forward, pick up” with the same two blocks written out five times. What is true?',
      opts:['Same job, but the loop is shorter',{t:'The loop does a trick the long plan cannot',m:'m-loop-same'},'The long plan is shorter to write'],a:0,
      why:'Both plans make Bolt do exactly the same commands. The loop just needs fewer blocks. It is a shorter way to write, not a new trick.'},
    {type:'fill',c:'loop-repeat',q:'Only the blocks ___ the repeat go round again and again.',
      bank:['inside',{t:'inside and after',m:'m-loop-everything'},'outside'],a:'inside',
      why:'The loop holds only the blocks inside the repeat. A block after the repeat is not part of it, and it happens just once.'},
    {type:'num',c:'loop-short',transfer:true,q:'Gulnar wants Bolt to pick up 9 packets. Written with a loop, repeat 9 times: forward, pick up. How many blocks is that?',a:3,unit:'blocks',min:0,max:20,step:1,
      wrong:{'9':'m-loop-countwrong'},
      why:'Repeat, forward and pick up are 3 blocks. The 9 only counts goes. The long way would be 18 blocks, but the loop stays at 3.'}
  ],

  more:[
    {c:'loop-repeat',q:'The plan says repeat 3 times: spin. After the repeat comes jump. What does Bolt do?',
      opts:[{t:'Spin, jump',m:'m-loop-once'},'Spin, spin, spin, jump',{t:'Spin, jump, spin, jump, spin, jump',m:'m-loop-everything'}],a:1,
      why:'Spin is inside the repeat, so it happens 3 times. Jump is after the loop, so it happens once at the end.'},
    {type:'num',c:'loop-count',q:'The plan says repeat 6 times: step, clap, turn right. How many commands does Bolt do in all?',a:18,unit:'commands',min:0,max:60,step:1,
      wrong:{'6':'m-loop-countwrong'},
      why:'There are 3 blocks inside, done 6 times: 3 × 6 = 18. The 6 counts goes, not commands.'},
    {c:'loop-short',q:'Which plan does the same job as: beep, blink, beep, blink, beep, blink?',
      opts:['repeat 3 times: beep, blink',{t:'No loop can, as a loop does a new thing',m:'m-loop-same'},'repeat 6 times: beep, blink'],a:0,
      why:'The pair “beep, blink” comes 3 times. A loop does the same job with fewer blocks.'},
    {type:'num',c:'loop-repeat',q:'The plan says repeat 5 times: hop. After the repeat come sit and then wave. How many commands does Bolt do?',a:7,unit:'commands',min:0,max:30,step:1,
      wrong:{'15':'m-loop-everything','3':'m-loop-once'},
      why:'Only hop is inside the loop, so there are 5 hops. Sit and wave happen once each: 5 + 2 = 7.'},
    {c:'loop-count',q:'Bolt does “dig, drop, forward” once for each patch. Gulnar has 7 patches in a row. What goes in the gap: repeat ___ times?',
      opts:[{t:'21, one for each command done',m:'m-loop-countwrong'},{t:'3, one for each block inside',m:'m-loop-countwrong'},'7, as each patch needs one go'],a:2,
      why:'The number after repeat counts goes. There are 7 patches, so Bolt needs 7 goes.'},
    {type:'num',c:'loop-short',q:'Aisha writes “hop, clap” out 8 times in full. A loop does the same job with 3 blocks. How many blocks does the loop save?',a:13,unit:'blocks',min:0,max:40,step:1,
      why:'Written out, there are 2 × 8 = 16 blocks. The loop uses 3, so it saves 16 − 3 = 13.'}
  ],

  recall:[
    {c:'io-process',q:'A calculator gets 3 and 4 and shows 7. What does the middle part do?',
      opts:['Follows steps to add them',{t:'Understands that you want a sum',m:'m-io-thinks'},'Sends the 3 and 4 straight out'],a:0,
      why:'The process follows steps on the input to make the output. It does not understand or guess what you want.'},
    {c:'seq-count',q:'Gulnar’s watering can is 3 cells ahead and then 3 cells to Bolt’s right. Bolt moves only along rows and columns. Which plan works?',
      opts:['Forward 3, turn right, forward 3',{t:'Cut across: forward 3, no turn at all',m:'m-seq-diagonal'},'Forward 6, with no turn'],a:0,
      why:'Bolt cannot cut a corner. He goes 3 ahead, turns right, and goes 3 more. A turn is a command of its own.'},
    {c:'bug-test',q:'Hana fixes one wrong block in a plan, and it works. Next week she changes another block. What should she do?',
      opts:['Test the whole plan again',{t:'Nothing: it worked once, so it is right for ever',m:'m-bug-once'},{t:'Throw it away and start again',m:'m-bug-restart'}],a:0,
      why:'A change can make a new bug, so run the plan again. You do not throw it away, because most blocks are still right.'},
    {c:'part-abstract',q:'Mina draws a map of the garden for a visitor. What should it show?',
      opts:['Paths and beds, not every leaf',{t:'Everything, even every flower petal',m:'m-part-mapdetail'},'Only the front gate'],a:0,
      why:'A good map keeps what helps you find the way and hides the rest. A map with every petal would be too busy to use.'}
  ],

  gadget:{id:'repeat-crank',name:'Repeat Crank',line:'One turn, five seeds. Two turns, Gulnar hides the crank.'},

  next:{beats:[
    {who:'narrator',say:'Five seed packets sit safe in Gulnar’s hat, next to a small puddle. A very small snail slides by, holding a petal. It does not look worried.'},
    {who:'gulnar',face:'happy',say:'Now for my new flowerbed. Flowers go round the edge of a square, and the middle stays a path. I will fetch more seeds while you think.'},
    {who:'kip',face:'think',say:'Four sides, all the same. So that is a repeat. But walking along one side is a repeat too...'},
    {who:'mina',face:'wow',say:'A repeat inside a repeat. A loop... of loops?'},
    {who:'bolt',face:'worry',say:'Beep-boop. Loop of loops. Doing exactly that. Please say how.'}
  ],teaser:'A loop of loops'}
});
})();
