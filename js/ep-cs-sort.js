/* World 3 "The Library of Boxes", chapter 15 (room 3.4): Tidy the Shelf. Bubble sort with the cards toy.
   Row 5 2 8 1 9, smallest first. Pass 1 = 2 swaps (2 5 1 8 9), pass 2 = 1 swap (2 1 5 8 9), pass 3 = 1 swap (1 2 5 8 9): 3 passes, 4 swaps in all.
   A 4th pass makes 0 swaps (the toy itself stops as soon as the row is in order; Bolt needs the check pass). Fewest swaps possible = 4. */
(function(){
PL.word({id:'sort',w:'sort',say:'SORT',room:'3.4',
  mean:'To put things in order, such as numbers from smallest to biggest.',
  ex:'Shelby asked Bolt to sort the shelf, so the books went 1, 2, 3 in order.',
  root:'It comes from an old word for a kind or a group. To sort is to put things in their proper place.',
  formal:'To sort is to arrange data in a particular order, for example numbers from smallest to largest.'});
PL.word({id:'bubblesort',w:'bubble sort',say:'BUB-ul SORT',room:'3.4',
  mean:'A way to sort by comparing two neighbours and swapping them if they are the wrong way round. Big cards drift toward the end.',
  ex:'Kip watched the big cards drift to the end of the row, one swap at a time.',
  root:'Big values slowly float to the end, like bubbles rising in a drink.',
  formal:'A bubble sort repeatedly compares each pair of neighbouring items and swaps them if they are in the wrong order. It stops when a whole pass makes no swaps.'});
PL.word({id:'pass',w:'pass',say:'PASS',room:'3.4',
  mean:'One whole trip along the cards in a bubble sort, comparing each pair of neighbours once.',
  ex:'Mina counted the passes. The cards 5 2 8 1 9 needed three passes with swaps, and then a fourth with none.',
  root:'To pass along means to go past each card in turn, from the first to the last.',
  formal:'In a bubble sort, a pass is one complete run through the list. Each pair of neighbours is compared and swapped when needed.'});

NEXT.concept({id:'sort-compare',name:'Compare two neighbours',world:'data',room:'3.4',
  sum:'Bubble sort looks at two neighbouring cards. If the left one is bigger, they swap. It only ever swaps neighbours.',
  dinner:'In the row 5, 2, 8, which two cards would you swap first? Are they next to each other?',
  home:'Put 5 numbered cards in a muddle. Put them in order using only neighbour swaps, and count your swaps.'});
NEXT.concept({id:'sort-pass',name:'One pass at a time',world:'data',room:'3.4',
  sum:'A pass is one trip along the cards, comparing each pair. One pass does not sort everything. Big cards move toward the end, a little at a time.',
  dinner:'Why might one pass not be enough to put 5 2 8 1 9 in order?',
  home:'Do one pass with 5 cards. Compare each neighbour pair once, left to right, and swap when needed. Write the order after the pass.'});
NEXT.concept({id:'sort-done',name:'Knowing when it is done',world:'data',room:'3.4',
  sum:'Bubble sort is finished when a whole pass makes no swaps. The deck 5 2 8 1 9 takes 3 passes with swaps and a 4th with none. That is 4 swaps in all.',
  dinner:'After pass 3 the cards are in order. Why does Bolt still do a fourth pass?',
  home:'Sort 5 cards using neighbour swaps. When you think you are done, do one more pass to check that nothing swaps.'});

NEXT.misc({id:'m-sort-anyswap',c:'sort-compare',
  kid:'In a bubble sort you swap only neighbours, one pair at a time. You cannot swap any two cards you like.',
  parent:'Your child may think any two items can be swapped in one go.',
  talk:'Ask: can Bolt swap the first card with the last card in one move? Why not?'});
NEXT.misc({id:'m-sort-onePass',c:'sort-pass',
  kid:'It is easy to think one pass sorts everything. One pass moves some cards only. Bolt needs several passes.',
  parent:'Your child may think a single trip along the cards is enough.',
  talk:'Ask: after the first pass of 5 2 8 1 9 the row is 2 5 1 8 9. Is it in order yet?'});
NEXT.misc({id:'m-sort-stopEarly',c:'sort-done',
  kid:'A common idea is that Bolt can stop before a pass with no swaps. He cannot be sure the shelf is in order until a whole pass makes no swaps.',
  parent:'Your child may think the sort can stop as soon as the cards look in order.',
  talk:'Ask: how can Bolt prove that no card is left in the wrong place?'});
NEXT.misc({id:'m-sort-biggestFirst',c:'sort-pass',
  kid:'Watch one pass: the biggest card moves toward the end, like a bubble. So it gets there first. The smallest creeps toward the start more slowly.',
  parent:'Your child may think the small cards travel to the end of the row.',
  talk:'Ask: in a pass, which card keeps getting carried along until it meets a bigger one?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#e6d4f2" stroke="#7a5a95" stroke-width="4"/><text x="50" y="64" font-size="'+(txt.length>3?18:30)+'" font-weight="800" text-anchor="middle" fill="#4a3260">'+txt+'</text></svg>';}

NEXT.episode({
  id:'cs-sort',title:'Tidy the Shelf',world:'data',room:'3.4',age:'10+',scene:'library',
  concepts:['sort-compare','sort-pass','sort-done'],words:['sort','bubblesort','pass'],

  hook:[
    {who:'narrator',say:'Mr Zip’s Big Day has been found, number 42, at last. The rest of the shelf is still a muddle. Ms Shelby has gone to fetch her ladder, so the muddle is all ours.'},
    {who:'kip',face:'think',say:'But WHY can Bolt not just sort it? One word. Sort! Easy!'},
    {who:'bolt',face:'happy',say:'Beep-boop. Sorted. The red books go first, then the thin ones, then the one that smells of mango. Doing exactly that.'},
    {who:'kip',face:'worry',say:'That is my mango book. Put it back. Gently.'},
    {who:'hana',face:'think',say:'Nobody told Bolt which way round. In order means the smallest number first. And how far can Bolt reach with his little arm?'},
    {who:'bolt',face:'happy',say:'Beep-boop. Only the book next door. Doing exactly that.'},
    {who:'mina',face:'smug',say:'So only neighbours can swap. I knew that. Riddle me this: walk along a row once, swapping each neighbour pair that is the wrong way round. Is the row in order?'},
    {who:'hana',face:'happy',say:'Let us test it with five cards: 5 2 8 1 9. Bolt walks along the row, trip after trip. Make a guess first.'}
  ],

  predict:{q:'Bolt walks along the row 5 2 8 1 9. He swaps each pair of neighbours that is the wrong way round. How many trips until the row is in order?',c:'sort-pass',truth:'three',opts:[
    {k:'one',label:'1 trip',icon:icon('1'),m:'m-sort-onePass'},
    {k:'three',label:'3 trips',icon:icon('3')},
    {k:'five',label:'5 trips, one for each card',icon:icon('5')}]},

  toyTip:'Tap a card, then the card next to it, to swap them. Or press Do one pass for me, and watch Bolt walk along the row one pair at a time.',

  toy:{type:'cards',mode:'sort',prompt:'Put the cards in order, smallest first. Try the pass button to see Bolt’s way.',cards:[5,2,8,1,9],dir:'asc'},

  reveal:[
    {who:'hana',face:'happy',say:function(E){
      var L=E.last||{};
      var g=E.pred==='three'?'You said 3 trips. Right! Well guessed!':
        E.pred==='one'?'You said 1 trip. One trip moves only some cards. The row 5 2 8 1 9 needs 3 trips.':
        'You said 5 trips, one for each card. Fair guess, but Bolt needs only 3.';
      return g+(L.swaps?' Your row took '+L.swaps+' swaps. The fewest possible is 4.':'');
    }},
    {who:'hana',face:'think',say:'Putting cards in order, smallest first, is to {{sort}}. Bolt’s way is a {{bubblesort}}. He looks at two neighbours and swaps them if the left one is bigger.'},
    {who:'hana',face:'happy',say:'One whole trip along the row is a {{pass}}. In pass 1, Bolt swaps 5 and 2, then 8 and 1. That is 2 swaps, and the row became 2 5 1 8 9.'},
    {who:'mina',face:'think',say:'Still not in order! The 1 is stuck behind the 2 and the 5. One pass moves only some cards.'},
    {who:'kip',face:'smug',say:'So the big cards drift to the right, like a bubble in my mango juice. But WHY does the 1 not run to the left?'},
    {who:'hana',face:'think',say:'The 5 drifted until it met the 8. Then the 8 drifted until it met the 9. And how far can a small card creep in one pass?'},
    {who:'kip',face:'think',say:'Only one place, because Bolt swaps only neighbours. The big cards run. The small cards creep.'},
    {who:'hana',face:'happy',say:'Pass 2 made 1 swap, 5 and 1. Pass 3 made 1 swap, 2 and 1. Now the row is 1 2 5 8 9. Add up: 2 + 1 + 1 makes 4 swaps in all.'},
    {who:'bolt',face:'cheer',say:'Beep-boop. The row looks in order. Stopping now.'},
    {who:'hana',face:'think',say:'The toy peeks and stops by itself. Can you peek at the whole row, Bolt? Or do you only look at two cards at a time?'},
    {who:'mina',face:'smug',say:'Do one more pass! If no pair needs a swap, every card is in its place. That fourth pass makes 0 swaps. A bubble sort is finished when a pass makes no swaps. I knew that.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Pass 4. Zero swaps. Now I am sure. Doing exactly that.'},
    {who:'hana',face:'happy',say:'The shelf is an {{array}}, so every book has a numbered place. A tidy array is easier to {{search}}. Ms Shelby will be pleased.'}
  ],

  why:[
    {q:'But WHY does Bolt swap only neighbours?',a:'His arm reaches only the book next door. A bubble sort uses one simple step again and again: compare two neighbours, and swap them if the left one is bigger.'},
    {q:'But WHY is it called a bubble sort?',a:'The big cards drift toward the end of the row, a little at a time, like bubbles rising in a drink.'},
    {q:'But WHY is one pass not enough?',a:'In one pass a small card can creep only one place left. The 1 in 5 2 8 1 9 had three places to go, so Bolt needed 3 passes with swaps.'},
    {q:'But WHY does Bolt do a pass with no swaps at the end?',a:'He cannot see the whole row at once. A pass with no swaps proves that every neighbour pair is in the right order.'}
  ],

  turn:[
    {type:'teach',c:'sort-compare',q:'In a bubble sort, the 5 and the 9 are far apart. Kip says: “Bolt cannot swap them in one big jump.” Bolt says a jump is quicker. Who is right?',
      opts:['Kip: a bubble sort swaps only neighbours',{t:'Bolt: any two cards can swap in one go',m:'m-sort-anyswap'},{t:'Bolt, if they are the biggest and smallest'}],a:0,
      why:'A bubble sort swaps only two cards that stand side by side. Bolt cannot jump over the cards between them. Cards in a row are fixed in their places until a neighbour swap moves them.'},
    {type:'num',c:'sort-pass',q:'Bolt does pass 1 on the row 5 2 8 1 9. How many swaps does he make?',a:2,unit:'swaps',min:0,max:8,step:1,
      wrong:{'4':'m-sort-onePass'},uses:['pass'],
      why:'5 and 2 swap, 5 and 8 stay, 8 and 1 swap, 8 and 9 stay. That is 2 swaps. The 4 is the number of swaps in all the passes together. One pass does not do them all.'},
    {type:'order',c:'sort-compare',q:'Put the steps of one bubble-sort pass in order.',
      items:['Start with the first two cards','Compare the two neighbours','Swap them if the left one is bigger','Move one place along and repeat to the end'],
      why:'A pass starts at the left. At each pair, Bolt compares first and swaps only if the left card is bigger. Then he steps along one place, until he reaches the end of the row.'},
    {type:'fill',c:'sort-done',q:'Bolt may stop only after a pass with ___ swaps.',bank:['no',{t:'four',m:'m-sort-stopEarly'},'one'],a:'no',
      why:'A pass with no swaps proves that every pair is in order. Four was the number of swaps in all, not a sign that Bolt is done. A pass with one swap shows something was still wrong.'},
    {c:'sort-done',q:'After pass 3 the row is 1 2 5 8 9, and it looks in order. What does Bolt do next?',
      opts:['Do one more pass, to check for swaps',{t:'Stop at once, it looks in order',m:'m-sort-stopEarly'},{t:'Start again from the muddled row'}],a:0,
      why:'Bolt only looks at two cards at a time. He is sure the row is in order only when a whole pass makes no swaps. Stopping early is a guess, and Bolt never guesses.'},
    {c:'sort-pass',q:'Bolt does one pass on the row 3 9 4. Which card ends at the right-hand end?',
      opts:['The 9, the biggest card',{t:'The 3, the smallest card',m:'m-sort-biggestFirst'},{t:'The 4, the card in the end place'}],a:0,uses:['pass'],
      why:'3 and 9 stay. Then 9 and 4 swap, so the row becomes 3 4 9. The biggest card drifts to the end, like a bubble. The smallest card moves left, and only one place at a time.'}
  ],

  more:[
    {c:'sort-compare',q:'In a bubble sort, Bolt looks at two neighbours: 4 on the left and 7 on the right. What does he do?',
      opts:[{t:'Swaps them, so the 7 goes on the left'},'Leaves them, as the left one is smaller',{t:'Swaps the 7 with a card far along the row',m:'m-sort-anyswap'}],a:1,
      why:'He swaps only if the left card is bigger. 4 is smaller than 7, so they stay where they are.'},
    {c:'sort-compare',q:'Bolt starts a bubble sort on the row 6 2 9. What is his first swap?',
      opts:[{t:'Swap the 6 and 9, jumping past the 2',m:'m-sort-anyswap'},{t:'Swap the 2 and the 9, so 9 moves to the middle'},'Swap the 6 and the 2, which sit together'],a:2,
      why:'He starts with the first two neighbours. 6 is bigger than 2, so those two swap.'},
    {type:'num',c:'sort-pass',q:'Bolt does one pass on the row 4 3 2 1. How many swaps does he make?',a:3,unit:'swaps',min:0,max:10,step:1,
      why:'The 4 swaps with the 3, then the 2, then the 1. That is 3 swaps, and the row is 3 2 1 4.'},
    {c:'sort-pass',q:'Bolt does one pass on the row 7 5 3. What does the row look like after it?',
      opts:['5 3 7: only the 7 has found its place',{t:'3 5 7: one pass puts the whole row right',m:'m-sort-onePass'},{t:'3 7 5: the smallest card moves first',m:'m-sort-biggestFirst'}],a:0,
      why:'7 and 5 swap to make 5 7 3. Then 7 and 3 swap to make 5 3 7. It needs another pass.'},
    {c:'sort-done',q:'Bolt finishes a pass in which he made 2 swaps. Is his bubble sort finished?',
      opts:[{t:'Yes, two swaps mean it is sorted',m:'m-sort-stopEarly'},'No, he needs a pass with no swaps',{t:'No, he must always make 4 swaps first'}],a:1,
      why:'Only a whole pass with no swaps shows that every pair is in order. The number of swaps depends on the row.'},
    {type:'num',c:'sort-done',q:'Bolt bubble sorts the row 1 3 2 4. How many passes does he do, counting the last pass that checks?',a:2,unit:'passes',min:0,max:8,step:1,
      why:'Pass 1 swaps the 3 and the 2. Pass 2 makes no swaps, so Bolt knows he is done.'}
  ],

  recall:[
    {c:'srch-notthere',q:'Hana looks through 5 sock cards for a purple one. She has flipped 3 cards, and none is purple. Can she say “not here”?',
      opts:['No, 2 of the cards are still face down',{t:'Yes, 3 cards is enough to be sure',m:'m-srch-stopEarly'},{t:'Yes, the other 2 must be the same'}],a:0,
      why:'She can only say “not here” after she has checked every card. Two cards are still face down, and one of them could be purple.'},
    {c:'list-change',q:'A list called Jars holds 3, 8 and 6. The program runs Jars[2] ← 0. What does Jars hold now?',
      opts:['3, 0, 6: only box 2 changes',{t:'Only 0, a list holds one value',m:'m-list-oneBox'},{t:'3, 8, 0: counting from 0',m:'m-list-zero'}],a:0,
      why:'Only box 2 changes, so the 8 becomes 0. The other two boxes keep 3 and 6. Here box 2 is the second box, because we count from 1.'},
    {c:'var-assign',q:'Hana writes Pebbles ← 4. What does the arrow do?',
      opts:['Puts 4 into the box called Pebbles',{t:'Says Pebbles and 4 are equal both ways',m:'m-var-equals'},{t:'Takes 4 out of the Pebbles box'}],a:0,
      why:'The arrow is one-way. The value on the right goes into the box on the left. It does not mean the two are the same in both directions.'},
    {c:'while-until',q:'A plan says REPEAT ring the bell UNTIL the door opens. The door is already open. How many times does the bell ring?',
      opts:['Once, then it checks the door',{t:'Never, the door is already open',m:'m-while-sameUntil'},{t:'Forever, it never checks'}],a:0,
      why:'REPEAT UNTIL does its steps first and checks after. So the bell rings once, then the check sees the open door and stops. Only WHILE can run zero times.'}
  ],

  gadget:{id:'bubble-tongs',name:'Bubble Tongs',line:'Swaps neighbours only. Very polite.'},

  next:{beats:[
    {scene:'workshop',who:'narrator',say:'The last book clicks into its place. Everyone walks back to the workshop. Rain taps on the round window, and the lamp is lit.'},
    {who:'kip',face:'think',say:'The shelves are tidy. But WHY did Bolt muddle them in the first place? He did it overnight, with his own tidy-up rule.'},
    {who:'hana',face:'think',say:'Bolt’s rule is written on a card on the bench. And what is the best way to test a rule without a computer?'},
    {who:'mina',face:'worry',say:'Do it ourselves, on paper? But we are not computers.'},
    {who:'hana',face:'happy',say:'Tonight we are. Pencils out. Let us be the computer.'}
  ],teaser:'Pencils out for a night shift'}
});
})();
