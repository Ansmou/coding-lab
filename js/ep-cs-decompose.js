/* World 1 "Bolt Wakes Up", chapter 4 (room 1.4): Plan the Parade.
   Decomposition and abstraction. Toy: robot, 5 wide x 4 tall, Bolt starts bottom left facing east, gems at flour (2,3), eggs (2,1),
   sugar (4,1), flag (bakery) at (4,3), rocks at (1,2) and (3,2). Hana's plan in 4 parts:
   flour fwd fwd pick = 3 blocks; eggs left fwd fwd pick = 4; sugar right fwd fwd pick = 4; home right fwd fwd = 3. Total 14 blocks, 14 steps, 3 picks, 0 bumps.
   Testing as you go: after part 1 "picked up 1 of 3 gems"; after part 2 "2 of 3"; after part 3 "stopped 2 steps from the flag". */
(function(){
PL.word({id:'decompose',w:'decompose',say:'dee-kum-POHZ',room:'1.4',
  mean:'To break a big job into small jobs that are easier to plan. Bolt’s shopping trip becomes one small job for each shop.',
  ex:'Bilal decomposed the cake job into flour, eggs, sugar and baking.',
  root:'“De” can mean take apart, and “compose” means put together. To decompose is to take a big job apart.',
  formal:'To decompose a problem is to break it down into smaller, simpler parts that can each be solved on their own.'});
PL.word({id:'abstraction',w:'abstraction',say:'ab-STRAK-shun',room:'1.4',
  mean:'Keeping the parts that matter and hiding the rest. A map shows roads and shops, but not every brick.',
  ex:'Mina said the lane map used abstraction: it showed the shops and hid every flowerpot.',
  root:'It comes from a Latin word meaning to pull away. You pull away the small details and keep what matters.',
  formal:'Abstraction is the process of removing unnecessary detail from a problem so that only the important features remain.'});

NEXT.concept({id:'part-split',name:'Split a big job',world:'steps',room:'1.4',
  sum:'Decomposing means cutting a big job into small jobs. Bolt’s shopping trip becomes three small jobs, one for each shop, and then the way home.',
  dinner:'Tidying a whole bedroom is a big job. How could you split it into smaller jobs?',
  home:'Pick a big job, such as laying the table for six. Write it as three to five small jobs, each on its own scrap of paper.'});
NEXT.concept({id:'part-abstract',name:'Hide the details',world:'steps',room:'1.4',
  sum:'Abstraction means keeping what matters and hiding the rest. A map shows roads and shops but not every brick, which makes it easier to use.',
  dinner:'What does a bus map leave out? Why is it still useful?',
  home:'Draw a map of your street or home on paper. Show only what you need to find the way, and leave the rest out.'});
NEXT.concept({id:'part-plan',name:'Plan, join and test the parts',world:'steps',room:'1.4',
  sum:'Plan each part, put the parts in the right order, and test each part before you join them. A bug is easier to find in a small part.',
  dinner:'If a whole plan fails, why is it easier to find the bug when each part was tested first?',
  home:'Lay out a route on the floor with three stops. Walk each part on its own, then walk all three parts together.'});

NEXT.misc({id:'m-part-onebig',c:'part-split',
  kid:'Small parts are easier to plan and to check than one big job. A plan for the whole job at once is hard to get right.',
  parent:'Your child may think a big job should be planned as one long list.',
  talk:'Ask: would you rather check one long plan or three short ones?'});
NEXT.misc({id:'m-part-anyorder',c:'part-plan',
  kid:'A common idea is that the parts can come in any order. Some must come before others. Bolt must collect everything before he reaches the bakery.',
  parent:'Your child may think the small jobs can be joined in any order.',
  talk:'Ask: which part of the cake job has to come last, and why?'});
NEXT.misc({id:'m-part-mapdetail',c:'part-abstract',
  kid:'Picture a map with every leaf and pebble drawn on it. You could not find your way. A good map keeps only what helps, and hides the rest.',
  parent:'Your child may think a map or model is better when it includes every detail.',
  talk:'Ask: what would a map of our street look like if it showed every leaf?'});
NEXT.misc({id:'m-part-noTest',c:'part-plan',
  kid:'Lots of people think you need not test each part. If you test only at the end, a bug is hard to find. Test every part, and then test them all together.',
  parent:'Your child may think testing is needed only once, at the very end.',
  talk:'Ask: if the whole plan fails and you never tested the parts, where would you look first?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#f0c779" stroke="#8a5a2a" stroke-width="4"/><text x="50" y="64" font-size="30" font-weight="800" text-anchor="middle" fill="#5b3a17">'+txt+'</text></svg>';}

NEXT.episode({
  id:'cs-decompose',title:'Plan the Parade',world:'steps',room:'1.4',age:'8+',scene:'bakery',guest:'bilal',
  concepts:['part-split','part-abstract','part-plan'],words:['decompose','abstraction'],

  hook:[
    {who:'narrator',say:'The bakery smells of warm bread. Baker Bilal stands beside a huge empty cake tin, floury up to his elbows. Bolt trundles in behind the others, one wheel squeaking.'},
    {who:'bilal',face:'cheer',say:'Welcome, friends! The Lane Fair is soon, and my cake tin is empty. I need flour from the flour stall, eggs from the egg stall, and sugar from the sugar stall. Then it all comes here.'},
    {who:'kip',face:'cheer',holds:{kip:'mango'},say:'Easy! I will write ONE plan for the whole trip. Forward, forward, pick, left, forward... hmm. How many blocks is that? Twelve? Fifteen? I lost count when I ate the mango.'},
    {who:'mina',face:'smug',say:'One long plan is fine. I would never test it. Bolt just goes, and it works. I am never wrong.'},
    {who:'hana',face:'think',say:'Never? Then if Bolt ends up in the egg baskets, which of those many blocks has the {{bug}}? Where would you even start looking?'},
    {who:'mina',face:'happy',say:'Maybe I can help differently. Look, I drew a map of Gearwick Lane. Every flowerpot, every cobblestone, even the cat on the wall.'},
    {who:'bilal',face:'think',say:'It is lovely, Mina. But where is my flour stall? I cannot find anything on it. And the cat is looking at me.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Fetching flour, eggs and sugar. Which first? Nobody said. Standing still. Exactly.'},
    {who:'hana',face:'happy',say:'Let us rescue him. How should we plan a trip with three stops and then home? Choose a way, and then we test it in the toy.'}
  ],

  predict:{q:'Bolt must visit three stalls, then reach the bakery. How should we plan the trip?',c:'part-split',truth:'parts',opts:[
    {k:'parts',label:'Plan one stall at a time',icon:icon('3 + 1')},
    {k:'onebig',label:'One long plan for everything',icon:icon('1 big'),m:'m-part-onebig'},
    {k:'notest',label:'Plan it all, test only at the end',icon:icon('end'),m:'m-part-noTest'}]},

  toyTip:'The bottom gem is the flour, and the two top gems are the eggs and the sugar. Build part 1 (to the flour and pick it up) and press GO to test it. Then add part 2, and test again. Last of all, walk to the bakery flag.',

  toy:{type:'robot',prompt:'Plan the trip a part at a time. Test each part with GO.',
    grid:['.....','..G.G','.#.#.','B.G.F'],dir:'E',
    blocks:['fwd','left','right','pick'],goal:'both',
    solution:['fwd','fwd','pick','left','fwd','fwd','pick','right','fwd','fwd','pick','right','fwd','fwd']},

  reveal:[
    {who:'hana',face:'happy',say:function(E){
      if(E.pred==='parts')return 'You said to plan one stall at a time. The toy agrees. Each stall is a small job that is easy to plan and easy to test. Well guessed!';
      if(E.pred==='onebig')return 'You said one long plan for everything. It can work, but it is hard to write and hard to check. Small parts are easier. Let us see how.';
      return 'You said to test only at the end. Then a bug could be anywhere in a long plan. Testing each part as you go finds it much faster.';
    }},
    {who:'hana',face:'think',say:'This is not one job. It is many small jobs hiding inside one big job. To cut a big job into small jobs is to {{decompose}} it. Our trip is flour, eggs, sugar, and then the way to the bakery.'},
    {who:'bilal',face:'happy',say:'That is how I bake, you know. I never make a cake in one go. I mix the batter, then I bake it, then I ice it. Three small jobs make one big cake.'},
    {who:'kip',face:'think',say:'But WHY not do it in one go? Bolt does not get tired.'},
    {who:'hana',face:'happy',say:'Is a long plan easy to check? Each part is small enough to plan well, and to test on its own. If part 2 goes wrong, we know the bug is in part 2, and not in all the rest.'},
    {who:'hana',face:'think',say:'Here is my plan. Part 1, the flour: forward, forward, pick. That is 3 blocks. Part 2, the eggs: left, forward, forward, pick. That is 4 blocks.'},
    {who:'hana',face:'happy',say:'Part 3, the sugar: right, forward, forward, pick. 4 blocks. Then the way home: right, forward, forward. 3 blocks. In all, 3 + 4 + 4 + 3 = 14 blocks.'},
    {who:'hana',face:'think',say:'Look how the parts join. Part 1 ends at the flour stall, and part 2 starts right there. Each part ends where the next one begins.'},
    {who:'bilal',face:'wow',say:'Fourteen! In one long list, I would have lost count too. Even Kip did, and he had a mango to help.'},
    {who:'hana',face:'think',say:'We tested as we built. After part 1, the toy said Bolt picked up 1 of 3 gems. After part 2, 2 of 3. After part 3, he had all 3 but stopped 2 steps from the flag. So the last part was still missing.'},
    {who:'kip',face:'cheer',say:'Test as you go. Like tasting the soup before the whole pot is cooked. Mango soup! But WHY would a part ever fail?'},
    {who:'hana',face:'smug',say:'Because we all make small mistakes, Kip, even with mango. A small part makes a small mistake, and a small mistake is easy to find.'},
    {who:'mina',face:'think',say:'Could we do the parts in any order?'},
    {who:'hana',face:'happy',say:'The three stalls could swap places. But the bakery must come last. Bolt cannot bring ingredients that he has not collected yet.'},
    {who:'mina',face:'smug',say:'And my map? Is it useless?'},
    {who:'hana',face:'think',say:'The toy has a map too. It shows only squares, a few rocks, the stalls and the bakery. No flowerpots, no cobblestones, no cat. Keeping what matters and hiding the rest is called {{abstraction}}.'},
    {who:'bilal',face:'cheer',say:'Now I can find my flour stall at once! The cat is relieved. He did not want to be on a map.'},
    {who:'hana',face:'happy',say:'Bus maps do the same. They show the stops and the lines, and leave out the shops and the trees. You can read them in a second. That is why the toy keeps its map plain.'},
    {who:'kip',face:'think',say:'So the plain map is better than the pretty one? But WHY?'},
    {who:'hana',face:'smug',say:'Would you rather find a stall among ten squares, or among ten thousand cobblestones?'}
  ],

  why:[
    {q:'But WHY is it better to split the trip into small parts?',a:'Each small part is easy to plan and easy to check. A long plan is hard to write, and if it goes wrong, a bug could be anywhere in it. With small parts, you know where to look.'},
    {q:'But WHY must the way to the bakery come last?',a:'Bolt can only bring what he has already collected. Flour, eggs and sugar must come first. The three stalls can swap places with each other, but the way home cannot move.'},
    {q:'But WHY test each part and not only the end?',a:'If every earlier part was tested, a bug can only be in the newest part. If you test only at the end, it could hide anywhere in the whole plan, and finding it takes much longer.'},
    {q:'But WHY does a good map leave things out?',a:'Too many details hide the things you need. A map keeps the roads and stalls, and leaves out flowerpots and cobblestones, so it is easy to read. Choosing what to keep is what abstraction means.'}
  ],

  turn:[
    {type:'order',c:'part-plan',q:'Put the steps for a big job in order.',
      items:['Split the trip into small jobs','Plan one small job','Test that small job','Join the parts and test them all together'],
      why:'First split the big job. Then plan one part, and test it before moving on. When every part works, join them and test the whole plan.'},
    {c:'part-split',q:'Tidying the whole workshop is a big job. What is a good way to decompose it?',
      opts:['Split it into cups, floor and pegboard',{t:'One huge list for the whole workshop',m:'m-part-onebig'},{t:'Hand it to Bolt and let him decide',m:'m-alg-guess'}],a:0,uses:['decompose'],
      why:'Decomposing means cutting a big job into small jobs: the cups, the floor and the pegboard. One huge list is hard to check, and Bolt would not guess what you meant.'},
    {type:'num',c:'part-plan',q:'Hana’s plan has 4 parts: 3 blocks, 4 blocks, 4 blocks and 3 blocks. How many blocks does it have in all?',a:14,unit:'blocks',min:0,max:20,step:1,
      why:'3 + 4 + 4 + 3 = 14 blocks. Each part is small, so it is easier to plan than one long list.'},
    {type:'teach',c:'part-plan',q:'Mina asks: “Why should I test each part? Why not test just once, at the very end?” What do you tell her?',
      opts:['A test on each part makes bugs easy to find',{t:'No need: one test at the very end is enough',m:'m-part-noTest'},'Only the big part needs a test, so test that'],a:0,
      why:'Test every part as you go. Then a bug can only be in the newest part. If you test only at the end, the bug could hide in any of the parts.'},
    {c:'part-plan',q:'Bolt has three stall parts and a part for walking to the bakery. Which part must come last?',
      opts:['The part for walking to the bakery',{t:'Any part: the order never matters',m:'m-part-anyorder'},'The part with the most blocks'],a:0,
      why:'Bolt must collect the flour, eggs and sugar before he hands them over. The three stall parts can swap places, but the way to the bakery must be last.'},
    {c:'part-abstract',q:'Bilal wants a map to find his three stalls. Which map is best?',
      opts:['Stalls, roads and the bakery only',{t:'Everything: flowerpots, cobblestones and cats too',m:'m-part-mapdetail'},'Only the bakery door'],a:0,uses:['abstraction'],
      why:'A good map keeps what matters and hides the rest. A map with every flowerpot is hard to read, and a map with only the bakery cannot show the way to the stalls.'}
  ],

  more:[
    {c:'part-split',q:'Mina wants to put on a puppet show. Which is a good way to decompose this big job?',
      opts:[{t:'Write one long plan for the whole show',m:'m-part-onebig'},'Split it into puppets, stage and story','Think of a really good name for the show'],a:1,
      why:'To decompose is to cut a big job into small jobs. Puppets, stage and story can each be planned alone.'},
    {c:'part-split',q:'Why is it easier to plan a new garden as several small jobs?',
      opts:['Each small job is easy to plan and to check',{t:'It is not: one big plan is easier to get right',m:'m-part-onebig'},'Small jobs mean that nothing needs testing'],a:0,
      why:'A small job is easy to think through. If something goes wrong, you know which part to look in.'},
    {c:'part-abstract',q:'Kip draws a map so a friend can walk to his house. What is best to leave out?',
      opts:['The road his friend must walk along',{t:'Nothing, as a map must show it all',m:'m-part-mapdetail'},'Every flower beside the path'],a:2,
      why:'A map keeps what helps you find the way. The road matters, but each flower does not.'},
    {c:'part-abstract',q:'A treasure map shows only the paths, the pond and the X. Which is true?',
      opts:[{t:'It is a poor map, as it does not show everything',m:'m-part-mapdetail'},'It keeps what matters and hides the rest','It shows every single thing on the island'],a:1,
      why:'This is abstraction. Leaving out details that do not help makes the map easy to read.'},
    {c:'part-plan',q:'Mina tests part 1 of her dance plan, then parts 1 and 2 together. Both tests work. She joins on part 3, and it goes wrong. Where should she look first?',
      opts:['In part 3, or where it joins on',{t:'Anywhere, as testing parts is no help',m:'m-part-noTest'},'In part 1, because it comes first'],a:0,
      why:'Parts 1 and 2 already worked, so the new part is the best place to look. Testing each part makes a bug easier to find.'},
    {c:'part-plan',q:'Bilal’s three parts are baking the cake, icing it and mixing it. Which order works?',
      opts:[{t:'Ice, then mix, then bake',m:'m-part-anyorder'},{t:'Bake, then mix, then ice',m:'m-part-anyorder'},'Mix, then bake, then ice'],a:2,
      why:'The cake must be mixed before it is baked, and baked before it is iced.'}
  ],

  recall:[
    {c:'bug-find',q:'A watering robot waters the fence and not the plants. What should you do first?',
      opts:['Follow the plan to find the wrong block',{t:'Decide the robot is broken or naughty',m:'m-bug-broken'},{t:'Decide the whole plan is wrong and bin it',m:'m-bug-allwrong'}],a:0,
      why:'The robot did what the plan said. So follow the plan step by step to find the one wrong block. The robot is not broken, and the whole plan is rarely wrong.'},
    {c:'bug-test',q:'A drawing robot drew a perfect house. Then Mina changed one block in its plan. What should she do?',
      opts:['Run the plan again to check it',{t:'Nothing, it worked before so it is fine',m:'m-bug-once'},{t:'Write the whole plan again from nothing',m:'m-bug-restart'}],a:0,
      why:'After a change, test the plan again, because a change can make a new bug. Writing everything again is not needed: only the changed block could be the problem.'},
    {c:'seq-commands',q:'A plan for Bolt has one extra turn in the middle that nobody needs. What does Bolt do?',
      opts:['He does it anyway, in order with the rest',{t:'He skips it, because he does not need it',m:'m-seq-skip'},'He stops and waits for someone to fix it'],a:0,
      why:'Bolt does every block, in order, even a silly one. He does not decide which blocks are needed. That is why a plan has to be checked.'},
    {c:'alg-steps',q:'Is a recipe for pancakes an algorithm?',
      opts:['Yes, it is a list of steps in order',{t:'No, only computers have algorithms',m:'m-alg-onlycomputers'},{t:'No, because recipe steps can be in any order',m:'m-alg-anyorder'}],a:0,
      why:'An algorithm is a list of clear steps in the right order, and people use them too. A recipe is one. And its steps do have to be in the right order.'}
  ],

  gadget:{id:'job-slicer',name:'Big-Job Slicer',line:'Cuts big jobs into bite-size ones. Does not work on cake. Bilal checked.'},

  next:{beats:[
    {who:'narrator',say:'Bolt marches back from the lane with a tray: flour, eggs and sugar, nothing broken. Bilal mixes, bakes and ices. Soon a tall, golden cake sits on the fair table.'},
    {who:'bilal',face:'cheer',say:'Not one crumb out of place! Thank you, friends. The cake will lead the Lane Fair parade, and the fair will talk about it all year.'},
    {who:'mina',face:'smug',say:'I knew the parts would work. Scoreboard: Mina, plan; Kip, lost count; Bolt, one cake.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Delivered. Exactly.'},
    {who:'narrator',scene:'workshop',say:'Later, back in the workshop, the smell of cake still hangs in the air. Kip sits on a stool and stares hard at Bolt’s round tin head.'},
    {who:'kip',face:'think',say:'So how does Bolt even HEAR us? He has no ears. Just one big eye lamp. But WHY does he listen to us at all?'}
  ],teaser:'What goes in, what comes out'}
});
})();
