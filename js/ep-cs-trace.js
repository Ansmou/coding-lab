/* World 3 "The Library of Boxes", chapter 16 (room 3.5): Be the Computer. A dry run with a trace table solves the Case of the Muddled Shelves.
   Bolt's rule: INPUT Book; IF Book < 12 THEN Place ← "Junior" ELSE Place ← "Big". Book 5 -> Junior, 12 -> Big (wrong), 20 -> Big.
   Each run = 4 steps and 2 trace rows (Book, then Place). With Book <= 12 a hand dry run gives Junior, Junior, Big. */
(function(){
PL.word({id:'dryrun',w:'dry run',say:'DRY RUN',room:'3.5',
  mean:'Following a program step by step on paper, as if you were the computer, without running it.',
  ex:'Hana did a dry run of Bolt’s shelf rule with a pencil and a sheet of paper.',
  root:'It means a practice with nothing real happening, like a drill. “Dry” means nothing real is used.',
  formal:'A dry run is working through an algorithm by hand, step by step. You see what it does without running it on a computer.'});
PL.word({id:'tracetable',w:'trace table',say:'TRAYS TAY-bul',room:'3.5',
  mean:'A table where you write down the value of each variable after every step of a program.',
  ex:'Mina filled in a trace table for the shelf rule: Book 5, then Book 12, then Book 20.',
  root:'To trace is to follow a path. The table follows the program along its path, row by row.',
  formal:'A trace table is a table used in a dry run. It has a column for each variable and output, and a row for each step, so the values can be checked.'});
PL.word({id:'testdata',w:'test data',say:'TEST DAY-tuh',room:'3.5',
  mean:'The values you try in a program to see if it works. Good test data includes normal values and values at the edge.',
  ex:'Hana tested the shelf rule with the book numbers 5, 12 and 20.',
  root:'To test is to try something out. Data is the facts you give the program.',
  formal:'Test data is the set of input values used to check that an algorithm or program works. It should include normal data, extreme data at the edge of what is allowed, and data outside what is allowed.'});

NEXT.concept({id:'trace-table',name:'A table of steps',world:'data',room:'3.5',
  sum:'A trace table has a column for each box and a new row each time a box changes. You fill it in as if you were the computer, and write down every new value.',
  dinner:'Why is it useful to write down every step and not only the final answer?',
  home:'Make a table with the columns Day and Total. Add 3 each day for 4 days, and write a new row for each day.'});
NEXT.concept({id:'trace-testdata',name:'Choose test data',world:'data',room:'3.5',
  sum:'Test data is the inputs you try. Try normal values, a value at the very edge, and one that should not be allowed. Normal numbers alone can miss a bug.',
  dinner:'A rule says books 1 to 12 go on the Junior shelf. Which numbers would you test?',
  home:'Make a rule such as “ages 8 to 12 can join”. Write test ages that are normal, at the edge, and outside. Check each one.'});
NEXT.concept({id:'trace-find',name:'Find the bug with a trace',world:'data',room:'3.5',
  sum:'A dry run with good test data shows where the output goes wrong. Book 12 gave Big, so the rule Book < 12 is a bug. Book <= 12 fixes it.',
  dinner:'What is the difference between “less than 12” and “less than or equal to 12”?',
  home:'Write 10, 11, 12 and 13 on cards. Mark which are “less than 12” and which are “12 or less”. Compare the two sets.'});

NEXT.misc({id:'m-trace-normalOnly',c:'trace-testdata',
  kid:'The bug hid at the edge, at 12. Normal numbers are not enough, so test the edge values and the odd ones too.',
  parent:'Your child may think a few ordinary test values prove a program works.',
  talk:'Ask: which book number was at the edge of the Junior shelf rule?'});
NEXT.misc({id:'m-trace-skipRows',c:'trace-table',
  kid:'It is easy to think you only write the last value. A trace table keeps a row for every change, so you can see exactly where a value goes wrong.',
  parent:'Your child may skip steps and record only the final answer.',
  talk:'Ask: if you write only the last value, how could you find the step that went wrong?'});
NEXT.misc({id:'m-trace-lessEq',c:'trace-find',
  kid:'Try it with 12: is 12 < 12? No. So Book < 12 means 11 or less. To include 12, we write Book <= 12.',
  parent:'Your child may think “less than” also covers the number itself.',
  talk:'Ask: is 12 less than 12? And is 12 less than or equal to 12?'});
NEXT.misc({id:'m-trace-run',c:'trace-table',
  kid:'You are not alone if you think you need a computer to trace a program. A dry run is done by hand, on paper. It can find bugs before the program ever runs.',
  parent:'Your child may think a trace needs a computer.',
  talk:'Ask: how could you test a recipe without cooking it?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#e6d4f2" stroke="#7a5a95" stroke-width="4"/><text x="50" y="64" font-size="'+(txt.length>3?18:30)+'" font-weight="800" text-anchor="middle" fill="#4a3260">'+txt+'</text></svg>';}

NEXT.episode({
  id:'cs-trace',title:'Be the Computer',world:'data',room:'3.5',age:'10+',scene:'workshop',sky:'night',guest:'shelby',
  concepts:['trace-table','trace-testdata','trace-find'],words:['dryrun','tracetable','testdata'],

  hook:[
    {who:'narrator',say:'Night at the workshop. Rain drums on the round window, and the lamp makes a warm circle on the bench. Ms Shelby arrives with her cardigan buttoned one button off.'},
    {who:'shelby',face:'worry',say:'Psst. I wrote Bolt a rule card, and he tidied my library with it overnight. Most books went to the right shelf. Not all of them. I cannot find what is wrong.'},
    {who:'bolt',face:'happy',say:'Beep-boop. I followed the card exactly, every step. Doing exactly that, all night long.'},
    {who:'kip',face:'think',say:'But WHY do we not just run the rule again, and watch? Bolt is right here.'},
    {who:'hana',face:'think',say:'And if it muddled the shelves a second time? The rule is on this card. We will not run it. We will be the computer.'},
    {who:'mina',face:'smug',say:'The card is meant to send books 1 to 12 to the Junior shelf, and the rest to Big. It looks fine to me. Tick for Mina.'},
    {who:'shelby',face:'think',say:'Looks fine is how it looked to me. Looking is not the same as checking.'},
    {who:'hana',face:'happy',say:'Right. We will try three books: 5, 12 and 20. Make a guess first. Which of the three will the rule put on the right shelf?'}
  ],

  predict:{q:'The rule is meant to put books 1 to 12 on the Junior shelf and the rest on the Big shelf. Hana tries books 5, 12 and 20. How many go on the right shelf?',c:'trace-testdata',truth:'two',opts:[
    {k:'all',label:'All 3 are right',icon:icon('3'),m:'m-trace-normalOnly'},
    {k:'two',label:'2 are right, 1 is wrong',icon:icon('2')},
    {k:'one',label:'Only 1 is right',icon:icon('1')}]},

  toyTip:'Pick a book number, then press STEP again and again. Watch the boxes and the table fill in. Do all three books: 5, 12 and 20.',

  toy:{type:'code',prompt:'Be the computer. Pick a book number, then press STEP and read the table.',
    lines:['INPUT Book','IF Book < 12 THEN','    Place ← "Junior"','ELSE','    Place ← "Big"','ENDIF','OUTPUT Place'],
    watch:['Book','Place'],table:true,
    inputs:[{name:'Book',label:'Pick a book number',options:[5,12,20]}],need:3,
    expect:{'5':'Junior','12':'Big','20':'Big'}},

  reveal:[
    {who:'hana',face:'happy',say:function(E){
      if(E.pred==='two')return 'You said 2 are right. The toy agrees: book 5 went Junior, book 12 went Big, and book 20 went Big. Books 5 and 20 are right. Book 12 is wrong.';
      if(E.pred==='all')return 'You said all 3. Books 5 and 20 are right, but book 12 went to Big. It should be on Junior, because Junior is for books 1 to 12.';
      return 'You said only 1. Book 5 went Junior and book 20 went Big, so those two are right. Only book 12 is wrong: it went to Big.';
    }},
    {who:'hana',face:'think',say:'What you just did is a {{dryrun}}. You followed the rule step by step, as if you were the computer, and nothing real had to happen.'},
    {who:'hana',face:'happy',say:'The table at the bottom is a {{tracetable}}. Each time a {{variable}} gets a value, a new row is written. Each run made 2 rows: first Book, then Place.'},
    {who:'mina',face:'think',say:'A row for every change. Not only the last one. Then you can see exactly where a value goes wrong.'},
    {who:'hana',face:'happy',say:'The books 5, 12 and 20 are your {{testdata}}: the values you feed in to see if the rule works. Good test data has normal values, and also values at the edge.'},
    {who:'shelby',face:'wow',say:'5 and 20 are ordinary books. But 12 sits at the very edge of the Junior shelf. That is where the trouble hid.'},
    {who:'kip',face:'think',say:'But WHY did 12 go wrong? The rule says Junior if Book is less than 12. And 12 is 12.'},
    {who:'hana',face:'think',say:'Is 12 less than 12? That is the {{condition}} the IF asks.'},
    {who:'kip',face:'worry',say:'No. 12 is not less than 12. So the answer is no, and it goes to the ELSE part. Big shelf.'},
    {who:'hana',face:'happy',say:'Book < 12 means 11 or less. To include 12, we write Book <= 12, which means less than or equal to 12. A dry run with that gives Junior, Junior, Big. All three right.'},
    {who:'bolt',face:'happy',say:'Beep-boop. I did exactly what the card said. The card said less than 12.'},
    {who:'hana',face:'happy',say:'You did, Bolt. That mistake in the rule is a {{bug}}, and the rule had it from the start. Nobody is to blame. Instructions need exact symbols.'},
    {who:'shelby',face:'cheer',say:'One little symbol, and a whole book on the wrong shelf. Case closed. Thank you, my dears.'},
    {who:'mina',face:'smug',say:'I found it second, after the table. I will write that on my scoreboard in small letters.'}
  ],

  why:[
    {q:'But WHY not just run the rule on Bolt?',a:'A dry run finds a bug before anything is muddled, and it needs only a pencil and paper. You can do it with no computer at all.'},
    {q:'But WHY write a row at every step?',a:'With every row you can point to the step where a value goes wrong. If you write only the last value, you see that it is wrong, but not where.'},
    {q:'But WHY test 12, and not only 5 and 20?',a:'Bugs hide at the edges. Books 5 and 20 passed the test. Only book 12, at the edge of the Junior shelf, showed the mistake.'},
    {q:'But WHY does < not count 12?',a:'The sign < means strictly less than. 12 is not less than 12, so the answer is no. The sign <= means less than or equal to, so 12 counts.'}
  ],

  turn:[
    {type:'teach',c:'trace-table',q:'Kip says: “In a trace table I only need the last value. Why write every row?” What do you tell him?',
      opts:['Each row shows where it went wrong',{t:'You are right, the last row is enough',m:'m-trace-skipRows'},{t:'More rows make the table look neat'}],a:0,
      why:'A row for every change lets you see the exact step where a value goes wrong. The last value shows only that something is wrong, not where.'},
    {type:'num',c:'trace-table',q:'In the toy, how many rows does the trace table have after ONE whole run of the rule? (Hint: one row each time a box gets a value.)',a:2,unit:'rows',min:0,max:6,step:1,
      wrong:{'1':'m-trace-skipRows'},uses:['tracetable'],
      why:'Book gets its value first, which makes row 1. Place gets its value next, which makes row 2. Writing only the last row would give 1 row and would hide where Book came from.'},
    {type:'fill',c:'trace-find',q:'To put book 12 on the Junior shelf, the rule needs Book ___ 12.',bank:['<=',{t:'<',m:'m-trace-lessEq'},'>'],a:'<=',
      why:'<= means less than or equal to, so 12 passes the question. The sign < leaves 12 out, because 12 is not less than 12. The sign > is the wrong way round.'},
    {c:'trace-testdata',q:'A club lets in children aged 8 to 12. Hana wants test ages that are most likely to find a mistake. Which should she pick?',
      opts:['Ages at the edges, like 8 and 12',{t:'Ages in the middle, like 9, 10 and 11',m:'m-trace-normalOnly'},{t:'Just one age, like 10'}],a:0,uses:['testdata'],
      why:'Bugs hide at the edges, so test the edge values 8 and 12, and values just outside. Normal ages in the middle would pass even with a bug at the edge, like the one in Bolt’s rule. One age alone tests far too little.'},
    {c:'trace-find',q:'Is the question Book < 12 true when Book is 12?',
      opts:['No, 12 is not less than 12',{t:'Yes, the rule includes 12 itself',m:'m-trace-lessEq'},{t:'It depends on the shelf'}],a:0,uses:['condition'],
      why:'Less than 12 means 11 or lower. 12 is not less than 12, so the answer is no. Only <= includes the number itself. The shelf does not change the answer.'},
    {c:'trace-table',q:'Mina has no computer at all. Can she still test Bolt’s rule?',
      opts:['Yes, by hand on paper',{t:'No, a trace needs the computer to run it',m:'m-trace-run'},{t:'No, only Bolt can run his own rule'}],a:0,uses:['dryrun'],
      why:'A dry run is done by hand, with pencil and paper. It can find a bug before a program ever runs. Anybody can follow the steps, not just Bolt.'}
  ],

  more:[
    {type:'num',c:'trace-table',q:'Score starts at 2. Then Score ← Score + 3 runs, and then Score ← Score + 4. Trace it. What goes in the last row for Score?',a:9,unit:'points',min:0,max:20,step:1,
      why:'The rows for Score are 2, then 5, then 9. Each step uses the value from the row before.'},
    {c:'trace-table',q:'Coins should go 1, then 3, then 5. Your trace table shows 1, then 3, then 4. What does the table tell you?',
      opts:[{t:'Nothing yet: only the last value matters',m:'m-trace-skipRows'},{t:'The first row is wrong: it starts at 1'},'The third row is wrong: 4 should be 5'],a:2,
      why:'The first two rows match. The third does not, so look at the step that made that row.'},
    {c:'trace-testdata',q:'A game gives a star for a score of 10 or more. Which scores are the best test data?',
      opts:['9, 10 and 11, around the winning edge',{t:'20, 30 and 40, all nice normal scores',m:'m-trace-normalOnly'},{t:'Just 50, because one winner is plenty to try'}],a:0,
      why:'Bugs often hide at the edge. Testing just below, on and just above 10 checks it well.'},
    {c:'trace-testdata',q:'A ride is for children aged 7 or older. Hana tests ages 9 and 12, and both work. Is the rule well tested?',
      opts:[{t:'Yes: two normal ages are quite enough',m:'m-trace-normalOnly'},'No: she has not tried the edge, such as 7',{t:'Yes: if 9 and 12 work, then every age works'}],a:1,
      why:'Ages 9 and 12 are far from the edge. She should test 7, and an age too young, such as 6.'},
    {c:'trace-find',q:'A rule says: IF Age < 8 THEN small ride ELSE big ride. Children aged 8 should get the small ride too. What is the fix?',
      opts:[{t:'Change nothing: < 8 already includes 8',m:'m-trace-lessEq'},{t:'Change the question to Age > 8'},'Change the question to Age <= 8'],a:2,
      why:'Age <= 8 means 8 or less, so an 8-year-old now gets the small ride.'},
    {c:'trace-find',q:'A rule says: IF Pages < 10 THEN say Short ELSE say Long. Trace it with Pages 10. What does it say?',
      opts:['Long, because 10 is not less than 10',{t:'Short, because < includes 10 as well',m:'m-trace-lessEq'},{t:'Both words, Short first and then Long'}],a:0,
      why:'10 < 10 is not true, so the ELSE part runs and it says Long.'}
  ],

  recall:[
    {c:'sort-done',q:'Bolt sorts the row 2 1 3. After pass 1 the row is 1 2 3. Can he stop?',
      opts:['Not yet, one more pass to check',{t:'Yes, the row is in order, so he can stop',m:'m-sort-stopEarly'},{t:'No, he must always do 3 passes'}],a:0,
      why:'A bubble sort is finished only when a whole pass makes no swaps. Pass 2 is the check. He does not always need 3 passes; it depends on the row.'},
    {c:'srch-count',q:'Bolt looks for Mr Zip’s card in a row of 6 cards, flipping from the left. What is the most flips he could need?',
      opts:['6 flips, if it is the last card',{t:'1 flip, a search is always quick',m:'m-srch-lucky'},{t:'3 flips, he starts in the middle',m:'m-srch-middle'}],a:0,
      why:'A linear search flips one by one from the first card, so the luckiest case is 1 flip and the unluckiest is 6. It does not start in the middle.'},
    {c:'list-change',q:'A shelf list holds 3, 8 and 5. Hana writes Shelf[2] ← 1, which changes position 2. What does the list hold now?',
      opts:['3, 1 and 5',{t:'Only 1',m:'m-list-oneBox'},{t:'3, 8, 5 and 1'}],a:0,
      why:'Changing one box does not touch the others. Position 2 now holds 1, and positions 1 and 3 stay the same. A list has many boxes, not one.'},
    {c:'var-total',q:'The box Coins holds 10. Then Coins ← Coins + 5 runs once. What does Coins hold now?',
      opts:['15',{t:'10 and 15, both are kept',m:'m-var-keepsOld'},{t:'5'}],a:0,
      why:'The step reads the old value 10, adds 5, and puts 15 in the box. The old 10 is gone, because a box holds only one value.'}
  ],

  gadget:{id:'trace-clipboard',name:'Trace Clipboard',line:'Writes down everything. Mina borrowed it for her scoreboard.'},

  next:{beats:[
    {who:'shelby',face:'cheer',say:'Book 12 is on the Junior shelf, where it belongs. The Case of the Muddled Shelves is solved. I shall bring biscuits tomorrow.'},
    {who:'kip',face:'happy',say:'Biscuits! And a rule with <= in it. Bolt, say it with me: less than or equal to.'},
    {who:'bolt',face:'cheer',say:'Beep-boop. Less than or equal to. Doing exactly that.'},
    {who:'narrator',say:'THUMP. Something heavy lands on the doorstep. Outside, in the rain, sits a parcel with no name and no stamp.'},
    {who:'mina',face:'wow',say:'There is a label on top, made of tiny lights. Four lights: on, on, off, on. What kind of label is that?'}
  ],teaser:'A label made of lights'}
});
})();
