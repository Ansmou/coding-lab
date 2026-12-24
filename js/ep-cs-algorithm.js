/* World 1 "Bolt Wakes Up", chapter 1 (room 1.1): Jam Sandwich, Exactly. Case: The Case of the Literal Robot.
   An algorithm is a list of clear steps in the right order; a computer does exactly what the steps say and cannot guess.
   Toy: order (free). Five sandwich steps (PACK fixed facts); Bolt acts them out in the child's order and stops at the first wrong box. */
(function(){
PL.word({id:'algorithm',w:'algorithm',say:'AL-guh-rith-um',room:'1.1',
  mean:'A list of steps, in the right order, that tells someone exactly how to do a job. A recipe is an algorithm.',
  ex:'Hana wrote the jam sandwich algorithm, and Bolt did every step exactly.',
  root:'The word comes from al-Khwarizmi, a scholar who lived over 1,000 years ago and wrote about step-by-step ways to solve sums.',
  formal:'An algorithm is a set of step-by-step instructions that solves a problem or completes a task. Each step must be clear, and the order must be right.'});
PL.word({id:'instruction',w:'instruction',say:'in-STRUK-shun',room:'1.1',
  mean:'One clear step that tells someone what to do. Bolt follows each instruction exactly.',
  ex:'“Spread jam on top of one slice” is an instruction. Bolt did it exactly, jam side up.',
  root:'It comes from a Latin word meaning to build up or to teach. An instruction teaches you what to do.',
  formal:'An instruction is a single step that tells a person or a computer what to do. An algorithm is made of instructions.'});

NEXT.concept({id:'alg-steps',name:'An algorithm is a list of steps',world:'steps',room:'1.1',
  sum:'An algorithm is a list of clear steps that does a job, such as making a sandwich. People follow algorithms too, not only computers.',
  dinner:'What are the steps for brushing your teeth? Could someone who had never done it follow them?',
  home:'Write the steps for making a snack on paper, one step on each line. Ask a grown-up to follow them exactly.'});
NEXT.concept({id:'alg-exact',name:'Exact steps',world:'steps',room:'1.1',
  sum:'A computer does exactly what the steps say. It cannot guess what you meant, so each step must say what to do and where.',
  dinner:'If a step says only “put the cup down”, where could the cup end up?',
  home:'Play robot with a grown-up. They do only what your words say, such as “lift your arm”. Try to get them to pick up a spoon.'});
NEXT.concept({id:'alg-order',name:'Order matters',world:'steps',room:'1.1',
  sum:'Steps must be in the right order. If the steps change places, the result changes too, and often it is a silly one.',
  dinner:'What goes wrong if you spread the jam before you get the bread?',
  home:'Write the steps for getting dressed on separate cards. Shuffle them, then put them back in order. Then swap two cards and see what happens.'});

NEXT.misc({id:'m-alg-guess',c:'alg-exact',
  kid:'A computer does exactly what the steps say. It does not work out what you meant, so the steps must be exact.',
  parent:'Your child may think a computer guesses the plan from a loose hint.',
  talk:'Ask: if you tell a robot “put the jam on”, where might the jam end up?'});
NEXT.misc({id:'m-alg-anyorder',c:'alg-order',
  kid:'Picture spreading jam while the lid is still on the jar. It cannot be done. The order of the steps matters.',
  parent:'Your child may think a plan works whatever order the steps come in.',
  talk:'Ask: what happens if the second slice of bread goes on before the jam?'});
NEXT.misc({id:'m-alg-vague',c:'alg-exact',
  kid:'Lots of people think “make a sandwich” is enough. It is one big wish. An algorithm needs small, clear steps, like “open the jam jar”.',
  parent:'Your child may think one short, general sentence counts as a full set of steps.',
  talk:'Ask: how many small steps are hiding inside the words “make a sandwich”?'});
NEXT.misc({id:'m-alg-onlycomputers',c:'alg-steps',
  kid:'It is easy to think algorithms are only for computers. People use them too. A recipe is one, and so are the steps for tying shoelaces.',
  parent:'Your child may think algorithms belong only to computers.',
  talk:'Ask: can you think of a list of steps you follow at home every day?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#f0c779" stroke="#8a5a2a" stroke-width="4"/><text x="50" y="62" font-size="24" font-weight="800" text-anchor="middle" fill="#5b3a17">'+txt+'</text></svg>';}

NEXT.episode({
  id:'cs-algorithm',title:'Jam Sandwich, Exactly',world:'steps',room:'1.1',age:'8+',scene:'bakery',guest:'bilal',
  concepts:['alg-steps','alg-exact','alg-order'],words:['algorithm','instruction'],

  hook:[
    {who:'narrator',say:'Gearwick Lane, early morning. The smell of warm bread rolls down the hill. In the bakery, Baker Bilal is dusting flour off his apron. Hana has brought a new helper.'},
    {who:'bilal',face:'happy',say:'Welcome, welcome! The Lane Fair starts at noon, and I have a huge cake to deliver. Is this the helper? He is very small and very round.'},
    {who:'hana',face:'happy',say:'This is Bolt. I switched him on an hour ago. He has never made anything. Today he makes his very first jam sandwich.'},
    {who:'kip',face:'cheer',say:'Easy! Everybody knows how to make one. Bolt, make a jam sandwich! And one for me too, please. I am tired of mango.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Making a jam sandwich. Doing exactly that. Step one? Step one? Awaiting step one. Spinning while I wait. Not touching the bread.'},
    {who:'kip',face:'think',say:'But WHY does he not know? A sandwich is just bread and jam!'},
    {who:'hana',face:'think',say:'Is it? What did you actually tell him, Kip? Was that a step, or a wish?'},
    {who:'mina',face:'smug',say:'Easy. Give him the steps. And the order does not matter, because a sandwich is a sandwich. I knew that.'},
    {who:'hana',face:'happy',say:'Hmm. Let us ask Bolt. I have five steps on five cards. Put them in boxes, in any order you like. Bolt will do them exactly as they stand.'}
  ],

  predict:{q:'Hana puts the five steps in a muddle, and Bolt does them in that order. What will Bolt do?',c:'alg-order',truth:'exact',opts:[
    {k:'exact',label:'Do every step exactly where it stands, even too early',icon:icon('OOPS')},
    {k:'works',label:'Work out the right order himself',icon:icon('SMART'),m:'m-alg-guess'},
    {k:'fine',label:'Make a good sandwich, because order does not matter',icon:icon('FINE'),m:'m-alg-anyorder'}]},

  toyTip:'Put the five steps into boxes 1 to 5, in any order you like. Press RUN and watch Bolt. Then fix the order until he cheers.',

  toy:{type:'order',prompt:'Put the five steps in the right order for Bolt. Then press RUN.',free:true,
    items:['Get two slices of bread and the jam jar','Open the jam jar','Spread jam on top of one slice','Put the other slice on top','Put the sandwich on a plate'],
    oops:['Bolt gets the bread out. That one was fine, but the step before it was not!',
      'Bolt tries to open the jam jar. He has not fetched it yet, so he opens the air.',
      'Bolt spreads jam from a jar that is still shut. He spreads the air very carefully.',
      'Bolt puts a slice on top of... nothing that is ready. It lands on his head. Beep.',
      'Bolt puts the sandwich on a plate. There is no sandwich yet. Very neat. Very empty.'],
    good:'A sandwich! Every step in its place. Exactly what you said.'},

  reveal:[
    {who:'hana',face:'happy',say:function(E){
      if(E.pred==='exact')return 'You said Bolt does every step exactly where it stands. Right! When a step came too early, he did it anyway, and something silly happened.';
      if(E.pred==='works')return 'You said Bolt would work out the right order himself. He did not. He did each step exactly where it stood, even when it came too early.';
      return 'You said the order does not matter. Not here. When a step came too early, Bolt did it anyway, and something silly happened.';
    }},
    {who:'bolt',face:'cheer',say:'Beep-boop. Jam sandwich: done. Five steps, in the order on the cards. Exactly what you said. Beep!'},
    {who:'kip',face:'think',say:function(E){var l=E.last||{};return l.misses?'But WHY did he do a step too early? He could see it was not ready!':'Right first time! But WHY would Bolt not fix a muddle himself? He can see the bread!';}},
    {who:'hana',face:'smug',say:'He did not look at the jam. He did the step he was given. A computer is the same: it does exactly what each step says, in the order the steps come.'},
    {who:'hana',face:'think',say:'It cannot guess what you meant. So every step must be clear, and the order must be right.'},
    {who:'hana',face:'happy',say:'A list of clear steps, in the right order, that does a job is an {{algorithm}}. One single step in it is an {{instruction}}.'},
    {who:'bilal',face:'wow',say:'So my cake recipe is an algorithm? I have been writing them all my life!'},
    {who:'hana',face:'happy',say:'It is. So are the steps for tying a shoelace. People follow algorithms every day, not only computers.'},
    {who:'mina',face:'smug',say:'Fine. Order matters. I knew that. I was only testing you all.'},
    {who:'kip',face:'worry',say:'You said it did not matter, Mina!'},
    {who:'mina',face:'smug',say:'That was the test. One point to me on the scoreboard.'}
  ],

  why:[
    {q:'But WHY did Bolt not fix the order himself?',a:'Bolt does exactly what the steps say. He cannot guess what you meant. If a step is in the wrong place, he still does it there, very carefully.'},
    {q:'But WHY is “make a sandwich” not enough?',a:'It is one big wish. Lots of small steps hide inside it: get bread, open the jar, spread the jam and more. Bolt needs each small step to be written down.'},
    {q:'But WHY is it called an algorithm?',a:'The word comes from al-Khwarizmi, a scholar who lived over 1,000 years ago and wrote about step-by-step ways to solve sums.'}
  ],

  turn:[
    {type:'teach',c:'alg-exact',q:'Bolt says: “Hana told me to put the jam on. I put it on the ceiling. She did not say where.” What should Hana change?',
      opts:['Say exactly where: on top of one slice of bread',{t:'Nothing. Bolt should guess she meant the bread',m:'m-alg-guess'},{t:'Say “put the jam on” again, but much louder'}],a:0,
      why:'Bolt does exactly what the words say, and “put the jam on” does not say where. A good step says what and where. Saying it louder changes nothing.'},
    {type:'order',c:'alg-order',q:'Kip brushes his teeth. Put the steps in order.',
      items:['Take the cap off the toothpaste','Squeeze paste onto the brush','Brush all your teeth','Spit out the toothpaste'],
      why:'The cap comes off before you can squeeze. The paste goes on the brush before you brush. Spitting out comes last, after the brushing.'},
    {c:'alg-exact',q:'Bilal gives Bolt a card that says only: “Bake a cake.” Is that enough?',
      opts:['No. Bolt needs many small, clear steps',{t:'Yes. Three short words are enough',m:'m-alg-vague'},{t:'Yes. Bolt will work out the steps himself',m:'m-alg-guess'}],a:0,
      why:'“Bake a cake” is one big wish. Many small steps hide inside it, and Bolt cannot guess them. He needs each step written down.'},
    {c:'alg-steps',q:'Which of these is an algorithm?',
      opts:['The steps you follow to tie a shoelace',{t:'A computer that is very, very fast',m:'m-alg-onlycomputers'},{t:'A drawing of a shoe with a long lace'}],a:0,
      why:'An algorithm is a list of steps in order that does a job. Tying a shoelace has such steps. A computer is a machine, and a drawing has no steps at all.'},
    {type:'fill',c:'alg-steps',q:'A list of clear steps, in the right order, that does a job is an ___.',bank:['algorithm','instruction','ingredient'],a:'algorithm',
      why:'The whole list is the algorithm. One single step in it is an instruction. An ingredient is something you put in a recipe.'},
    {c:'alg-order',q:'Bilal is baking bread. Which step goes right after “Mix the dough”?',
      opts:['Leave the dough to rise',{t:'Take the bread out of the oven',m:'m-alg-anyorder'},{t:'Slice up the bread',m:'m-alg-anyorder'}],a:0,
      why:'The dough must rise before it can be baked. Taking the bread out of the oven or slicing it would come much later. The order changes the result.'}
  ],

  more:[
    {c:'alg-steps',q:'Mina writes down the steps for washing her hands, in order. What has she written?',
      opts:['An algorithm, though no computer is used',{t:'Not an algorithm, as no computer is used',m:'m-alg-onlycomputers'},'Just one single instruction about soap'],a:0,
      why:'A list of steps in order that does a job is an algorithm. People follow algorithms too, not only computers.'},
    {c:'alg-steps',q:'Which of these is an algorithm for planting a seed?',
      opts:[{t:'A photo of a tall flower in a pot'},'Fill the pot, add the seed, cover it, water it',{t:'A computer with a picture of a seed on it',m:'m-alg-onlycomputers'}],a:1,
      why:'An algorithm is a list of clear steps that does a job. A photo and a computer are not lists of steps.'},
    {c:'alg-exact',q:'Kip wants Bolt to water the plant in the red pot. Which step is exact enough?',
      opts:[{t:'Give the plant a drink, you know how',m:'m-alg-guess'},{t:'Look after the plant nicely today',m:'m-alg-vague'},'Pour one cup of water into the red pot'],a:2,
      why:'An exact step says what to do and where. Bolt cannot work out what “a drink” or “nicely” means.'},
    {c:'alg-exact',q:'Mina tells Bolt: “Put the book away.” Bolt puts it in the fridge. What went wrong?',
      opts:['The step did not say where to put it',{t:'Bolt should have known she meant the shelf',m:'m-alg-guess'},'Bolt forgot which book she was holding'],a:0,
      why:'“Away” does not say where. Bolt cannot guess the place she meant, so the step must name it.'},
    {c:'alg-order',q:'Which list is in the right order for having a glass of juice?',
      opts:[{t:'Pour the juice, open the carton, drink it',m:'m-alg-anyorder'},'Open the carton, pour the juice, drink it',{t:'Drink the juice, pour it, open the carton',m:'m-alg-anyorder'}],a:1,
      why:'The carton must be open before you can pour. The juice must be in the glass before you can drink it.'},
    {c:'alg-order',q:'Bolt’s steps are: 1 Shut the lunch box. 2 Put the apple in the box. What happens?',
      opts:['Bolt swaps the steps round and packs the apple',{t:'The apple gets packed, as both steps are there',m:'m-alg-anyorder'},'The box is shut first, so the apple stays out'],a:2,
      why:'Bolt does the steps in the order they come. The box is already shut when he tries to put the apple in.'}
  ],

  recall:[
    {c:'alg-order',q:'Kip is getting ready to go out. Which step must come before “Put on your shoes”?',
      opts:['Put on your socks',{t:'Do up the buckles on your shoes',m:'m-alg-anyorder'},{t:'Walk out of the door',m:'m-alg-anyorder'}],a:0,
      why:'Socks go on before shoes. Doing up the buckles and walking out come after the shoes are on. If the steps change places, the result changes too.'},
    {c:'alg-exact',q:'A robot is told: “Put the cup down.” Is that an exact step?',
      opts:['No, it does not say where to put it',{t:'Yes. The robot will see where the cup belongs',m:'m-alg-guess'},{t:'Yes. Short steps are always best',m:'m-alg-vague'}],a:0,
      why:'The step does not say where, so a robot could put the cup anywhere. A robot does exactly what the words say and cannot guess what you meant.'},
    {c:'alg-steps',q:'Mina says: “A recipe is not an algorithm.” Is she right?',
      opts:['No. A recipe lists steps in order',{t:'Yes. Only computers have algorithms',m:'m-alg-onlycomputers'},{t:'Yes. A recipe has far too many steps'}],a:0,
      why:'A recipe is a list of steps in order that does a job, so it is an algorithm. People follow algorithms too, not only computers.'}
  ],

  gadget:{id:'exact-spreader',name:'Exact-O Spreader',line:'Spreads jam exactly where you say. Last week: the ceiling.'},

  next:{beats:[
    {who:'narrator',say:'The perfect sandwich sits on its plate. Bolt lifts it high, proud as a tin can can be, and marches off to deliver it.'},
    {who:'bolt',face:'cheer',say:'Beep-boop. Delivering the sandwich. Doing exactly that.'},
    {who:'narrator',say:'Bolt marches straight ahead, right across the bakery, and straight into the wall. Bump. The sandwich stays on the plate. His lamp blinks twice.'},
    {who:'bolt',face:'worry',say:'Beep. Nobody said where the door is.'}
  ],teaser:'Walk, Turn, Walk'}
});
})();
