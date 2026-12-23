/* Coding, World 4 "Inside the Machine", chapter 20 (room 4.4): The Tiny Brain. Clock tower at dusk, no guest on stage (Nadir by radio).
   The CPU, fetch-decode-execute, memory versus storage, one tiny step at a time (0478 3.1, and 3.3 light touch).
   Toy: order, STRICT, 6 items = 2 cards x 3 jobs: fetch, decode, execute "Ring the bell", then the same for "Light the lamp".
   The right order is the order written in items, so a perfect run is 0 misses (checked with TOYS.order.model.solve). 6 jobs for 2 cards, 3 jobs per card.
   A wrong box shows the hint of the step being placed (hint 3, fetching card 2 early, says the CPU does one card at a time). */
(function(){
PL.word({id:'cpu',w:'CPU',say:'SEE-PEE-YOO',room:'4.4',
  mean:'The tiny brain of a computer. It follows instructions one at a time, very fast. It does not think like a person.',
  ex:'Nadir hummed along while the clock tower’s CPU did fetch, decode, execute.',
  root:'CPU stands for Central Processing Unit. It is the central part that does the processing.',
  formal:'The CPU, or central processing unit, is the part of a computer that fetches instructions from memory. It decodes them and carries them out.'});
PL.word({id:'memory',w:'memory',say:'MEM-uh-ree',room:'4.4',
  mean:'The computer’s working space. It holds what the computer is using right now, and it is wiped when the power goes off. Storage is different: it keeps things after switch-off.',
  ex:'Kip said the tower’s memory held the next instruction, like a tray on the workbench.',
  root:'It comes from the idea of keeping something in mind. The computer holds things in its working space while it works.',
  formal:'Memory is the part of a computer where the instructions and data being used are held while the computer is working. Main memory loses its contents when the power is switched off.'});
PL.word({id:'fde',w:'fetch-decode-execute',say:'FECH dih-KOHD EK-sih-kyoot',room:'4.4',
  mean:'The three jobs the CPU does for every instruction. Fetch it from memory, decode it to see what it means, and execute it, which means do it.',
  ex:'Nadir whistled three toots for each instruction: fetch, decode, execute.',
  root:'The name is just the three steps in order. Fetch means go and get, decode means work out the meaning, and execute means carry out.',
  formal:'The fetch-decode-execute cycle is how a CPU runs instructions again and again. It gets an instruction from memory, works out what it means and carries it out.'});

NEXT.concept({id:'cpu-fde',name:'Fetch, decode, execute',world:'machine',room:'4.4',
  sum:'For every instruction, the CPU does three jobs in order: fetch it from memory, decode what it means, then execute it.',
  dinner:'Why must the CPU fetch an instruction before it can decode it?',
  home:'Play CPU. A friend hands you a note that says “clap”. First fetch the note, then read it, then do it. Repeat with another note.'});
NEXT.concept({id:'cpu-memory',name:'Memory holds things for now',world:'machine',room:'4.4',
  sum:'Memory is the working space where the instructions and data in use are held. When the power goes off, memory is wiped. Storage keeps things after switch-off.',
  dinner:'What would you lose if you switched a computer off before you saved your work?',
  home:'Put some toys on a tray to play with. That is memory. Then put them back in a box. That is storage. Say which one you keep after you finish.'});
NEXT.concept({id:'cpu-one',name:'One step at a time',world:'machine',room:'4.4',
  sum:'The CPU follows one tiny instruction after another. It does not understand like a person. It is very fast, so it seems to do many things at once.',
  dinner:'If someone does a thousand tiny jobs very fast, one after another, might it look as if they happened at once?',
  home:'Move ten coins into a cup, one at a time, as fast as you can. Ask a friend watching if it looked like one move or many.'});

NEXT.misc({id:'m-cpu-all',c:'cpu-one',
  kid:'The CPU follows one tiny instruction at a time. It is so fast that it can feel like many at once.',
  parent:'Your child may think the CPU carries out all the instructions together.',
  talk:'Ask: how can a machine that does one tiny job at a time still feel very fast?'});
NEXT.misc({id:'m-cpu-memoryForever',c:'cpu-memory',
  kid:'Picture switching the power off: memory, the working space, is wiped clean. Storage is what keeps things.',
  parent:'Your child may mix up memory with storage.',
  talk:'Ask: where does a computer keep your saved photos when the power is off?'});
NEXT.misc({id:'m-cpu-thinks',c:'cpu-one',
  kid:'It can seem that the CPU understands like a person. It does not. It follows tiny instructions exactly, one after another.',
  parent:'Your child may think the CPU thinks or understands.',
  talk:'Ask: does the CPU know what a clock tower is, or does it just follow instructions?'});
NEXT.misc({id:'m-cpu-order',c:'cpu-fde',
  kid:'A common idea is that the CPU can execute before it decodes. It cannot. It must fetch first, then decode, and then execute.',
  parent:'Your child may mix up the order of the three jobs.',
  talk:'Ask: how can the CPU do an instruction if it has not worked out what it means?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#f4e2a8" stroke="#9a7b1c" stroke-width="4"/><text x="50" y="'+(txt.length>3?60:64)+'" font-size="'+(txt.length>3?20:30)+'" font-weight="800" text-anchor="middle" fill="#5a470b">'+txt+'</text></svg>';}

NEXT.episode({
  id:'cs-cpu',title:'The Tiny Brain',world:'machine',room:'4.4',age:'10+',scene:'clocktower',sky:'dusk',
  concepts:['cpu-fde','cpu-memory','cpu-one'],words:['cpu','memory','fde'],

  hook:[
    {who:'narrator',say:'Halfway up the tower stair, Nadir stops, puffing. The steps are too steep for his heavy bag. He lifts the parcel off Bolt’s head, hands Hana a small radio, and goes back down to his counter.'},
    {who:'hana',face:'think',say:'Is it a person, Kip? Does a person tick? Let us climb up and look before we guess.'},
    {who:'narrator',say:'At the top, behind the great gears, sits a small brass box with a tiny whistle on its lid. Beside it is a tray with two slots. In slot 1 glows a card: <b>Ring the bell</b>. In slot 2: <b>Light the lamp</b>.'},
    {who:'narrator',say:'Outside the round window the sky is gold. Far below, the lamps of Gearwick Lane are coming on, one by one.'},
    {who:'nadir',radio:true,face:'happy',say:'Hum-hum. That little box is the tower’s tiny brain. For every card it reads, it toots three times. I hum along down here. Nobody ever told the postmaster why three.'},
    {who:'kip',face:'think',say:'But WHY three toots? One toot is plenty. I only need one crunch for one piece of mango.'},
    {who:'bolt',face:'happy',say:'Beep-boop. One toot. Exactly one. Toot. Toot. Toot. That was three. I do not know why. Beep.'},
    {who:'mina',face:'smug',say:'Easy. It is a brain, so it thinks. It looks at both cards at once and decides what to do. Brains are quick like that. I knew that.'},
    {who:'hana',face:'think',say:'Does it, Mina? Then why does it need three toots at all? Two cards wait on the tray, and there is one tiny brain. Guess first: how will it deal with them?'}
  ],

  predict:{q:'The tiny brain has two cards on its tray: Ring the bell, and Light the lamp. How does it deal with them?',c:'cpu-one',truth:'one',opts:[
    {k:'one',label:'All of card 1, and then card 2',icon:icon('1, 2')},
    {k:'both',label:'Both cards at the same moment',icon:icon('1+2'),m:'m-cpu-all'},
    {k:'think',label:'Thinks about both and picks one',icon:icon('?'),m:'m-cpu-thinks'}]},

  toyTip:'Tap a job, then tap the box where it belongs. A wrong box bounces it back, and the hint tells you why. You are the tiny brain: do the jobs one after another.',

  toy:{type:'order',prompt:'Be the tiny brain. Put the six jobs in order, one after another.',
    items:['Fetch “Ring the bell” from the tray','Decode “Ring the bell”: what does it mean?','Execute “Ring the bell”: do it','Fetch “Light the lamp” from the tray','Decode “Light the lamp”: what does it mean?','Execute “Light the lamp”: do it'],
    hints:['Nothing can happen to a card the CPU has not fetched. Fetching comes first.',
      'Decode needs the card in hand, so fetch it first. And it comes before doing.',
      'It cannot do a card before it knows what it means. Decode comes before execute.',
      'The CPU does one card at a time. It fetches card 2 only after card 1 is done.',
      'You cannot decode a card you have not fetched. Fetch card 2 first.',
      'Execute is the last job. Fetch and decode card 2 before you do it.']},

  reveal:[
    {who:'hana',face:'happy',say:function(E){
      var L=E.last||{},m=L.misses,g,t='';
      if(E.pred==='one')g='You said the tiny brain does all of card 1, and then card 2. Yes! In the toy, card 2 could not even start until card 1 was done.';
      else if(E.pred==='both')g='You said it does both cards at the same moment. Not quite. In the toy, card 2 could not even start until card 1 was done.';
      else g='You said it thinks about both and picks. Not quite. It chose nothing. It did card 1, and then card 2, in the order on the tray.';
      if(typeof m==='number')t=m===0?' And you made no wrong tries. Perfect!':' You made '+m+' wrong '+(m===1?'try':'tries')+' on the way. Each one showed you a rule.';
      return g+t;
    }},
    {who:'bolt',face:'cheer',say:'Beep-boop. Fetch, decode, execute. Fetch, decode, execute. That is six jobs for two cards. Six toots. Doing exactly that.'},
    {who:'kip',face:'think',say:'Execute? That is a big word. Does it mean eat? Because I execute mango all day.'},
    {who:'hana',face:'smug',say:'Execute only means carry out, or do. You execute a plan when you do it. So yes, Kip, you execute snack time.'},
    {who:'hana',face:'happy',say:'The tower’s tiny brain is a {{cpu}}. Every computer has one. Each card is an {{instruction}}, and for each one the CPU does the same three jobs in order. That is called {{fde}}.'},
    {who:'hana',face:'think',say:'Fetch means go and get the card from the tray. Decode means work out what it says. Execute means do it. Take away one job, and the bell never rings.'},
    {who:'hana',face:'smug',say:'Bolt, show us with Kip’s mango bag. Fetch it, decode it, execute it.'},
    {who:'bolt',face:'cheer',say:'Beep-boop. Fetching the bag. Decoding: the bag says mango. Executing: holding the bag high above my head. Kip is jumping. Doing exactly that.'},
    {who:'kip',face:'worry',say:'Bolt! That is not a card. That is my snack!'},
    {who:'hana',face:'happy',say:'When the last job of a card is done, the CPU goes back and fetches the next card. Fetch, decode, execute, again and again, all day and all night.'},
    {who:'kip',face:'think',say:'Does it never get tired? And does my tablet have one too? Is it as big as a mango?'},
    {who:'hana',face:'smug',say:'Is a clock ever tired, Kip? Every computer has a CPU, even a washing machine. A real one is about the size of a stamp, or smaller.'},
    {who:'nadir',radio:true,face:'happy',say:'Hum-hum. A stamp! At last, something at this tower that I understand.'},
    {who:'kip',face:'think',say:'But WHY three jobs? Why not just ring the bell?'},
    {who:'hana',face:'think',say:'Could you clap before someone handed you a note that says “clap”? Or before you had read it?'},
    {who:'mina',face:'smug',say:'But a brain that follows a card must know what a bell is. It understands. I knew that.'},
    {who:'bolt',face:'happy',say:'Beep-boop. The card says “Ring the bell”. I do not know what a bell is. I would still do it. Doing exactly that.'},
    {who:'hana',face:'smug',say:'The CPU is the same as Bolt. It follows tiny instructions exactly. It does not understand, and it does not guess. It is only very, very fast.'},
    {who:'kip',face:'think',say:'But WHERE did it fetch the cards from? The tray?'},
    {who:'hana',face:'happy',say:'Yes. The tray is the tower’s {{memory}}. It is the working space, where the cards in use right now wait. Memory is only for now.'},
    {who:'narrator',say:'Hana flips the tower’s switch off. The two cards on the tray stop glowing and go blank. She flips the switch on again. The slots stay empty.'},
    {who:'kip',face:'worry',say:'The cards are gone! Poor tower! Where did its instructions go?'},
    {who:'bolt',face:'happy',say:'Beep-boop. Fetching the big instruction book from the cupboard. The book did not go blank. Copying two cards back onto the tray. Beep.'},
    {who:'hana',face:'happy',say:'Good. Memory is wiped when the power goes off. The cupboard is storage, and storage keeps things after switch-off. The tray is for now. The cupboard stays.'},
    {who:'mina',face:'smug',say:'Tray for now. Cupboard for later. Two things I now know. Scoreboard, please.'},
    {who:'kip',face:'think',say:'But the tower rang the bell AND lit the lamp at the very same time. I saw it!'},
    {who:'nadir',radio:true,face:'happy',say:'Hum-hum. Count my toots, Kip. Three, then the bell. Three more, then the lamp. One card after another. It only looks like together, because the tiny brain is so fast.'},
    {who:'hana',face:'think',say:'A flip book shows one drawing at a time. Flip it fast, and it looks like one moving picture. A real CPU does millions of tiny instructions in a blink.'},
    {who:'mina',face:'smug',say:'Millions of steps in a blink. I want a CPU for my scoreboard. It would never forget one of my points.'},
    {who:'bolt',face:'happy',say:'Beep-boop. A faster me. I am honoured. Beep. Also a little dizzy.'}
  ],

  why:[
    {q:'But WHY must the CPU fetch a card before it decodes it?',a:'It cannot read a card it does not have, and it cannot do a card before it knows what it means. So the order is always fetch, then decode, then execute.'},
    {q:'But WHY does it look as if the tower does two jobs at once?',a:'The CPU does one tiny step, then the next, so fast that your eyes cannot see the gaps. A flip book works the same way: one drawing at a time.'},
    {q:'But WHY is memory wiped when the power goes off?',a:'Memory holds things using electricity. When the power stops, it cannot hold on. Storage keeps things in another way, so they are still there after switch-off.'},
    {q:'But WHY does the CPU not understand what it does?',a:'It is made of tiny switches that follow each instruction exactly. It does not know what a bell is. It only does what the card says, just as Bolt does.'}
  ],

  turn:[
    {type:'teach',c:'cpu-fde',q:'Bolt says: “I will do each card first, and decode it later. That is quicker. Beep.” What do we tell him?',
      opts:['Decode first. It needs the meaning before it acts',{t:'Good idea. Doing the card first is quicker',m:'m-cpu-order'},{t:'No need to decode. The CPU already knows every card',m:'m-cpu-thinks'}],a:0,
      why:'The CPU must decode a card to learn what it means before it can execute it. It does not guess, and it does not just know. Doing the card first would be a guess.'},
    {type:'num',c:'cpu-fde',q:'The whistle toots three times for every card, once for each job. The tower runs 4 cards. How many toots is that?',a:12,unit:'toots',min:0,max:20,step:1,
      why:'Each card needs 3 jobs: fetch, decode and execute. Four cards need 4 × 3 = 12 jobs, so 12 toots. In the toy, 2 cards needed 6 jobs.'},
    {type:'order',c:'cpu-fde',q:'Kip plays tiny CPU. Mina gives him notes. Put his jobs in order.',
      items:['Kip takes the first note from Mina','Kip reads the note: it says “clap”','Kip claps his hands','Kip takes the next note from Mina'],
      why:'Kip fetches the note, then decodes it by reading it, then executes it by clapping. Only then does he fetch the next note, one card at a time.'},
    {c:'cpu-memory',q:'Hana switches the tower off for the night. Next morning, what is on the memory tray?',uses:['memory'],
      opts:['Empty. The power went off, so it was wiped',{t:'The same cards. Memory keeps everything for ever',m:'m-cpu-memoryForever'},{t:'Just the last card it was working on'}],a:0,
      why:'Memory is wiped when the power goes off, so the tray is empty. It does not keep even one card. Only storage, like the cupboard, keeps things overnight.'},
    {type:'fill',c:'cpu-fde',q:'The job of working out what a card means is to ___ it.',bank:['decode',{t:'execute',m:'m-cpu-order'},'fetch'],a:'decode',
      why:'Decode means work out the meaning. Fetch means go and get the card, and execute means do it. Doing a card is not the same as understanding it.'},
    {c:'cpu-one',q:'A CPU draws a picture of many pixels in a blink, and the picture seems to appear all at once. What is really going on?',
      opts:['It does tiny steps one by one, very fast',{t:'It does every step at the very same moment',m:'m-cpu-all'},{t:'It looks at the whole picture and understands it',m:'m-cpu-thinks'}],a:0,
      why:'The CPU follows one tiny instruction after another. It is so fast that we cannot see the gaps. It does not do them all together, and it does not understand the picture.'},
    {c:'cpu-memory',transfer:true,uses:['memory'],q:'Kip types a story on a tablet. The battery dies before he saves it. He charges the tablet. Is the story still there?',
      opts:['No. It was only held in memory and was never saved',{t:'Yes. Memory keeps things when the power goes off',m:'m-cpu-memoryForever'},{t:'Yes. The CPU remembers every word it read'}],a:0,
      why:'The story was held in memory, the working space, and memory is wiped when the power goes off. Saving copies it into storage, which keeps it. The CPU does not keep anything.'}
  ],

  more:[
    {c:'cpu-fde',q:'The tower’s tiny brain, its CPU, has just fetched a card. What does it do next with that card?',
      opts:['Decode it, to work out what it means',{t:'Execute it, then find out what it means',m:'m-cpu-order'},'Put it back on the tray without using it'],a:0,
      why:'The order is fetch, decode, execute. The CPU cannot do a card before it knows what the card means.'},
    {type:'num',c:'cpu-fde',q:'A CPU did 18 jobs. It did fetch, decode and execute for every card. How many cards did it run?',a:6,unit:'cards',min:0,max:20,step:1,
      why:'Each card needs 3 jobs. 6 cards need 6 × 3 = 18 jobs.'},
    {c:'cpu-memory',q:'Mina wants to keep a drawing for next week. The computer will be off. Where must it be saved?',
      opts:[{t:'In memory, which holds it while the power is off',m:'m-cpu-memoryForever'},'In the CPU, which remembers all of its pictures','In storage, which keeps things after switch-off'],a:2,
      why:'Memory is wiped when the power goes off. Storage keeps things, so the drawing must be saved there.'},
    {c:'cpu-memory',q:'What is a computer’s memory for?',
      opts:[{t:'Keeping all your files, even when it is off',m:'m-cpu-memoryForever'},'Holding the instructions and data in use now','Working out what each instruction means'],a:1,
      why:'Memory is the working space, only for now. Working out what an instruction means is the CPU’s job.'},
    {c:'cpu-one',q:'A card for the tower’s CPU says “Show a cat”. What does this CPU understand about cats?',
      opts:[{t:'It knows what a cat is, just as you do',m:'m-cpu-thinks'},'Nothing. It just follows tiny instructions','It guesses what a cat is before it starts'],a:1,
      why:'The CPU does not understand like a person, and it does not guess. It follows tiny instructions exactly.'},
    {c:'cpu-one',q:'The tower’s tiny brain has 100 cards waiting on its tray. How does this CPU get through them?',
      opts:[{t:'All 100 together, in one go',m:'m-cpu-all'},'Only the ones that it thinks are useful','One after another, but very quickly'],a:2,
      why:'This CPU does one card at a time, just as it did with the bell and the lamp. It is so fast that it can seem like all at once.'}
  ],

  recall:[
    {c:'bin-max',q:'Bolt has four lamps in a row. What is the biggest number he can show with them?',
      opts:['15, by adding up all four lamps',{t:'4, one number for each lamp',m:'m-bin-count'},{t:'8, the biggest lamp on its own'}],a:0,
      why:'With all four lamps on, the number is 8 + 4 + 2 + 1 = 15. Four lamps do not make just four numbers. Each lamp is on or off, so there are 16 patterns, 0 to 15.'},
    {c:'pix-text',q:'Mina types the letter A on a keyboard. What does the computer keep for it?',
      opts:['A number, 65 in one common code',{t:'The letter A, kept as a letter shape',m:'m-pix-text'},{t:'Nothing, until she prints it'}],a:0,
      why:'A computer stores letters as numbers, and in one code A is 65. It does not keep a little letter shape. It stores the number as soon as she types.'},
    {c:'ciph-key',uses:['cipherkey'],q:'Mina scrambles a note with cipher key 2. In her note, a letter shows as C. What was the real letter?',
      opts:['A, two places back',{t:'E, two places forward again',m:'m-ciph-backSame'},{t:'B, only one place back'}],a:0,
      why:'To decode, move each letter back by the key. C back 2 places is B, then A. Moving forward again would only scramble it even more.'},
    {c:'sort-pass',q:'Bolt does one pass over the cards 5, 2, 8, 1, 9 and gets 2, 5, 1, 8, 9. Is the row in order now?',
      opts:['Not yet. Bolt needs to do more passes',{t:'In order. One pass sorts every card',m:'m-sort-onePass'},{t:'In order, because 2 comes before 5'}],a:0,
      why:'The 1 is still after the 5 and the 8, so the row is not in order. One pass moves some cards a little. Bolt needs more passes, until a pass makes no swaps.'}
  ],

  gadget:{id:'fde-whistle',name:'Fetch-Decode-Execute Whistle',line:'Three toots per instruction. Nadir hums along.'},

  next:{beats:[
    {who:'narrator',say:'The whistle gives three last toots, and the box goes quiet. Then the thin voice from inside it says something new: <b>Last instruction. Rebuild message.</b>'},
    {who:'kip',face:'wow',say:'Rebuild what? Nobody gave the tower a message. Is it talking in its sleep? And WHY would a tower sleep?'},
    {who:'hana',face:'think',say:'It does not guess, and it does not understand. Whoever wrote that card knew exactly what it would do. Rebuild what, and from what?'},
    {who:'nadir',radio:true,face:'think',say:'Hum-hum. Hana? Something has just arrived at my counter, all by itself. Come down, all of you. And bring your questions.'},
    {who:'bolt',face:'cheer',say:'Beep-boop. Going down. Fetch the stairs. Decode the stairs. Execute the stairs. Doing exactly that.'}
  ],teaser:'Something at the counter'}
});
})();
