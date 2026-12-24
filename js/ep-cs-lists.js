/* World 3 "The Library of Boxes", chapter 13 (room 3.2): A Shelf of Boxes. Positions versus values in a list.
   Toy: Shelf = [12,7,30,5]. Pick a box (1 to 4): Bolt reads it, totals the whole shelf (12+7+30+5 = 54, LENGTH = 4),
   then sets only that box to 0. 15 steps for every choice. Shelf[3] holds 30. */
(function(){
PL.word({id:'array',w:'array',say:'uh-RAY',room:'3.2',
  mean:'A row of numbered boxes, like books on a shelf. Each box holds one value. We also call it a list.',
  ex:'Ms Shelby’s shelf is an array: four boxes in a row holding 12, 7, 30 and 5.',
  root:'It comes from an old word meaning to put in order. An array is values lined up in order.',
  formal:'An array is a data structure that stores a fixed number of values of the same data type under one name. Each value is found by its index.'});
PL.word({id:'index',w:'index',say:'IN-deks',room:'3.2',
  mean:'The number of a box in a list. In this app, the first box is number 1.',
  ex:'Shelby asked for Shelf[3], the box at index 3, and Bolt fetched the book numbered 30.',
  root:'It comes from a Latin word for a pointing finger. The index points at one box.',
  formal:'An index is the number that shows the position of an item in an array. In this app the first index is 1, but many programming languages start at 0.'});

NEXT.concept({id:'list-pos',name:'Positions in a list',world:'data',room:'3.2',
  sum:'A list is numbered boxes in a row. In this app, the first box is position 1. The position is the box number, not the value inside.',
  dinner:'If Shelf[3] holds 30, what is the position and what is the value?',
  home:'Put 4 cups in a row and number them 1 to 4 with paper. Hide a different number of buttons in each. Ask which one is in position 3.'});
NEXT.concept({id:'list-change',name:'Changing one box',world:'data',room:'3.2',
  sum:'A list holds many values, one in each box. You can change one box without touching the others. Shelf[2] ← 9 changes only box 2.',
  dinner:'If Shelf holds 12, 7, 30, 5 and you change position 2 to 9, what are the four values now?',
  home:'Write a list of 4 numbers on paper. Change the value in one box, and check that the other three stay the same.'});
NEXT.concept({id:'list-loop',name:'Visit every box',world:'data',room:'3.2',
  sum:'A loop can visit every position, one after another. FOR Pos ← 1 TO 4 uses positions 1, 2, 3 and 4. LENGTH is how many boxes there are.',
  dinner:'How could a loop total all the numbers in a list of 8 books?',
  home:'Line up 6 cards with numbers on them. Walk along the row and add up the numbers, like a loop going through positions 1 to 6.'});

NEXT.misc({id:'m-list-zero',c:'list-pos',
  kid:'Here the first position is 1, like the shelf numbers Ms Shelby uses. Some programming languages start at 0, but we start at 1.',
  parent:'Your child may have heard that computers count from 0 and expect it here.',
  talk:'Ask: when you count books on a shelf, what number do you say for the first book?'});
NEXT.misc({id:'m-list-posValue',c:'list-pos',
  kid:'Picture position 2 with a 7 inside it. The 2 is the box number. The 7 is the value inside.',
  parent:'Your child may mix up the number of a box with the value in it.',
  talk:'Ask: house number 2 has a family of seven in it. Is the 2 the house number or the family size?'});
NEXT.misc({id:'m-list-oneBox',c:'list-change',
  kid:'It is easy to think a list holds only one value. A list has many boxes, and each box holds one value. You can change one box at a time.',
  parent:'Your child may think a list is a single value rather than many boxes.',
  talk:'Ask: if a shelf has four books, how many values does the list hold?'});
NEXT.misc({id:'m-list-length',c:'list-loop',
  kid:'Count the boxes in a list of 12, 7, 30 and 5: there are four. So LENGTH is 4. It is how many boxes, not the biggest value.',
  parent:'Your child may think LENGTH is the largest number in the list.',
  talk:'Ask: for a shelf of 12, 7, 30 and 5, how many boxes are there?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#e6d4f2" stroke="#7a4f9a" stroke-width="4"/><text x="50" y="64" font-size="'+(txt.length>3?18:30)+'" font-weight="800" text-anchor="middle" fill="#4a2c63">'+txt+'</text></svg>';}

NEXT.episode({
  id:'cs-lists',title:'A Shelf of Boxes',world:'data',room:'3.2',age:'10+',scene:'workshop',sky:'night',
  concepts:['list-pos','list-change','list-loop'],words:['array','index'],

  hook:[
    {who:'narrator',say:'Night in the workshop. Rain drums on the round window. Bolt’s long list lies unrolled on the bench, and Kip has fetched the lamp and a fresh bag of mango.'},
    {who:'shelby',radio:true,face:'worry',say:'Psst. Hana? Ms Shelby again, whispering, because libraries at night must be whispered in. I opened box 3 a second time. Still no book 42. Only a book about turnips.'},
    {who:'bolt',face:'happy',say:'Beep-boop. I wrote exactly what the list said. Box 3. Book 42. Doing exactly that. Is the lamp supposed to be this bright?'},
    {who:'kip',face:'think',say:'But WHY does a book need a box number AND a book number? Two numbers for one book. My mango bag only has one.'},
    {who:'hana',face:'think',say:'Are they the same kind of number? Or do they do two different jobs? Let us look at a small list of the same kind.'},
    {who:'narrator',say:'Hana sets four little boxes in a row on the bench and names the row Shelf. A slip in each box shows a book number. The boxes are numbered 1 to 4 from the left, the way Ms Shelby counts.'},
    {who:'mina',face:'smug',say:'Easy. Box 2 holds 2, and box 3 holds 3. One point to me already. I knew that.'},
    {who:'hana',face:'happy',say:'A point before the toy has run? Brave. Make a guess about box 3 first, and then we shall see.'}
  ],

  predict:{q:'The row called Shelf has four boxes. From box 1 to box 4 they hold 12, 7, 30 and 5. What is in box 3?',c:'list-pos',truth:'thirty',opts:[
    {k:'thirty',label:'The number 30',icon:icon('30')},
    {k:'three',label:'The number 3',icon:icon('3'),m:'m-list-posValue'},
    {k:'five',label:'The number 5',icon:icon('5'),m:'m-list-zero'}]},

  toyTip:'Pick a box number, then press RUN ALL and watch Shelf. Try two different boxes. Use STEP to go slowly.',

  toy:{type:'code',prompt:'Pick a box, then run Bolt’s program and watch the boxes of Shelf.',
    lines:['INPUT Pos','OUTPUT "Box " & Pos & " holds " & Shelf[Pos]','Total ← 0','FOR I ← 1 TO LENGTH(Shelf)','    Total ← Total + Shelf[I]','NEXT I','OUTPUT "All the books add up to " & Total','Shelf[Pos] ← 0','OUTPUT "Box " & Pos & " now holds " & Shelf[Pos]'],
    watch:['Pos','Shelf','Total','I'],lists:{Shelf:[12,7,30,5]},
    inputs:[{name:'Pos',label:'Which box to open?',options:[1,2,3,4]}],need:2,table:false,
    expect:{'1':'Box 1 holds 12 All the books add up to 54 Box 1 now holds 0','2':'Box 2 holds 7 All the books add up to 54 Box 2 now holds 0','3':'Box 3 holds 30 All the books add up to 54 Box 3 now holds 0','4':'Box 4 holds 5 All the books add up to 54 Box 4 now holds 0'}},

  reveal:[
    {who:'hana',face:'happy',say:function(E){
      if(E.pred==='thirty')return 'You said 30. The toy agrees: Shelf[3] holds 30. Well guessed! Which number was the box and which was the book?';
      if(E.pred==='three')return 'You said 3. That is the box number, not what is inside it. Box 3 holds the book number 30.';
      return 'You said 5. That is what you get if you start counting at 0. Here box 1 is the first box, so box 3 holds 30.';
    }},
    {who:'hana',face:'think',say:'Look at the row on the screen. Numbered boxes in a row, each holding one value, make an {{array}}. We also call it a list.'},
    {who:'hana',face:'happy',say:'Think of a row of lockers. Each door has a number painted on it, and a book inside. The painted number stays put. The book inside can change.'},
    {who:'kip',face:'think',say:'So the painted number is the box, and the book is what is in the box. Is that it?'},
    {who:'hana',face:'think',say:'Almost. The painted number has a name, and so does the book number. What are the two names?'},
    {who:'hana',face:'happy',say:'Every box has a number, its {{index}}. In this app the first box is index 1. Shelf[3] means the box at index 3, and it holds the value 30. The book number inside is the value.'},
    {who:'mina',face:'smug',say:'So 3 is the box and 30 is the book. Two numbers, two jobs. I knew that. I only said it wrong first, and nobody saw.'},
    {who:'kip',face:'think',say:'But WHY does the first box start at 1? I heard computers start at 0.'},
    {who:'hana',face:'think',say:'Some programming languages do start at 0. In this app we start at 1, like Ms Shelby’s shelves. Does it matter, as long as everyone knows which one is in use?'},
    {who:'bolt',face:'worry',say:'Beep-boop. Looking for Shelf[0]. Box zero. I cannot find it. I have checked under the bench twice.'},
    {who:'mina',face:'smug',say:'Of course you cannot. There is no box zero here. The first box is box 1. Hana, a point for noticing that before Bolt.'},
    {who:'hana',face:'happy',say:'Now Ms Shelby’s problem is clearer. Bolt’s long list says box 3 should hold book 42. The real box 3 holds some other book. A box number is not a book number.'},
    {who:'shelby',radio:true,face:'think',say:'So the list and my real shelf disagree. Oh dear. Who moved my book? Not that I am blaming anyone. I am blaming the rain.'},
    {who:'hana',face:'happy',say:'Next, the loop. FOR I ← 1 TO LENGTH(Shelf) visits box 1, 2, 3 and 4 in turn. LENGTH is how many boxes there are. Here that is 4.'},
    {who:'kip',face:'smug',say:'So LENGTH is the biggest book, 30!'},
    {who:'hana',face:'think',say:'Count the boxes. How many are there? LENGTH counts boxes. It does not look at the size of what is inside them.'},
    {who:'bolt',face:'cheer',say:'Beep-boop. Total ← Total + Shelf[I]. 12 and 7 and 30 and 5. Total is 54. Doing exactly that.'},
    {who:'hana',face:'happy',say:'The last lines changed one box. Shelf[Pos] ← 0 put 0 in the box you opened. The other three kept their books. A list holds many values, one in each box.'},
    {who:'kip',face:'think',say:'So if I eat the mango in box 2, do the other three boxes still have their mango? Asking for a friend. The friend is me.'},
    {who:'hana',face:'think',say:'Look at the boxes on the screen. Three kept their numbers. What does that tell you about changing one box?'},
    {who:'hana',face:'happy',say:'Each box works like the named box from last time, a {{variable}}. You fill it with the arrow ←, and that is to {{assign}} a value.'},
    {who:'mina',face:'smug',say:'Score so far. Kip: one question. Mina: one point. Bolt: fifty-four. I am counting that as a total, not a score.'}
  ],

  why:[
    {q:'But WHY do the boxes have numbers?',a:'So a program can ask for exactly one box, like Shelf[3]. Without a number it would not know which box you mean.'},
    {q:'But WHY is the box number not the book number?',a:'The box number says where. The book number says what is inside. Box 3 holds book 30 today and could hold another book tomorrow.'},
    {q:'But WHY does LENGTH count boxes?',a:'A loop must know when to stop. The number of boxes tells it how many goes it needs, so it visits each box once.'},
    {q:'But WHY do we start at 1 here?',a:'It is how Ms Shelby numbers her shelves. Many programming languages start at 0, but in this app the first box is 1. Always say which one you use.'}
  ],

  turn:[
    {type:'teach',c:'list-pos',q:'Bolt cannot decide. “Shelf[2] is box number 2. So is its value 2, or is it something else? Beep-boop.” Help him.',
      opts:['The 2 is the box number. Shelf[2] holds 7',{t:'It is 2: box 2 always holds the value 2',m:'m-list-posValue'},{t:'Box 2 holds 30, because counting starts at 0',m:'m-list-zero'}],a:0,
      why:'The 2 only says which box. What is inside is the value, and Shelf[2] holds 7. Box 2 could hold any number. Here we start counting at 1, not 0.'},
    {type:'num',c:'list-pos',q:'Shelf holds 12, 7, 30 and 5 from box 1 to box 4. What value does Shelf[1] hold?',a:12,min:0,max:60,step:1,
      wrong:{'1':'m-list-posValue','7':'m-list-zero'},
      why:'Box 1 is the first box, and it holds 12. The 1 is the box number, not the value. And 7 is the second box, which you reach only if you start counting at 0.'},
    {type:'fill',c:'list-loop',q:'The loop says FOR I ← 1 TO LENGTH(Shelf). For Shelf with 12, 7, 30 and 5, LENGTH(Shelf) is ___.',bank:['4',{t:'30',m:'m-list-length'},'54'],a:'4',
      why:'LENGTH counts the boxes, and there are 4. The 30 is the biggest value, not the number of boxes. And 54 is the total of all the books.'},
    {c:'list-change',q:'In the toy, Pos is 2 and Bolt runs Shelf[Pos] ← 0. What does Shelf hold afterwards, from box 1 to box 4?',
      opts:['12, 0, 30, 5',{t:'Just 0 on its own',m:'m-list-oneBox'},{t:'12, 7, 0, 5',m:'m-list-zero'}],a:0,
      why:'Only box 2 changes, so 7 becomes 0 and the other three stay: 12, 0, 30, 5. A list is many boxes. Shelf[2] is the second box, not the third.'},
    {type:'num',c:'list-loop',q:'Bolt adds up every book number in Shelf (12, 7, 30 and 5) with his loop. What does Total show at the end?',a:54,min:0,max:100,step:1,
      why:'The loop visits box 1, 2, 3 and 4 and adds each value: 12 + 7 + 30 + 5 = 54. In the toy, Total showed 54 for every box you opened.'},
    {hard:true,c:'list-loop',q:'Bolt visits all four boxes of Shelf (12, 7, 30, 5). He keeps the biggest value he has seen in a box called Biggest. What is in Biggest at the end?',
      opts:['30, the biggest value in a box',{t:'4, because that is LENGTH',m:'m-list-length'},{t:'3, the box that holds 30',m:'m-list-posValue'}],a:0,
      why:'The biggest value in the boxes is 30. LENGTH is how many boxes there are, and 3 is only the box number where 30 sits.'}
  ],

  more:[
    {c:'list-pos',q:'A list called Jars holds 6, 2, 9 and 4 from box 1 to box 4. Which box holds the value 9?',
      opts:[{t:'Box 2',m:'m-list-zero'},'Box 3',{t:'Box 9',m:'m-list-posValue'}],a:1,
      why:'Count from 1: box 1 holds 6, box 2 holds 2 and box 3 holds 9. The box number is not the value inside.'},
    {c:'list-change',q:'A list called Cups holds 5, 8 and 2. The program runs Cups[3] ← 7. What does Cups hold now, from box 1 to box 3?',
      opts:[{t:'Only the 7',m:'m-list-oneBox'},'5, 7, 2','5, 8, 7'],a:2,
      why:'Only box 3 changes, so the 2 becomes 7. The 5 and the 8 stay where they are.'},
    {c:'list-loop',q:'The loop says FOR Pos ← 1 TO LENGTH(Bags). Bags holds 50, 3 and 7. Which boxes does the loop visit?',
      opts:['Boxes 1, 2 and 3, each one once',{t:'Boxes 1 all the way up to 50',m:'m-list-length'},'Box 1 and box 3, the two ends'],a:0,
      why:'LENGTH is how many boxes there are, and Bags has 3. The loop visits boxes 1, 2 and 3.'},
    {type:'num',c:'list-pos',q:'A list called Marks holds 8, 3, 15 and 6 from box 1 to box 4. What value does Marks[3] hold?',a:15,min:0,max:50,step:1,
      wrong:{'3':'m-list-posValue','6':'m-list-zero'},
      why:'Marks[3] means the third box: 8, then 3, then 15. The 3 in the brackets is only the box number.'},
    {c:'list-change',q:'A list called Nums holds 4, 4, 4 and 4. Aisha wants only box 2 to hold 1. Which line does it?',
      opts:[{t:'Nums ← 1',m:'m-list-oneBox'},'Nums[2] ← 1','Nums[1] ← 2'],a:1,
      why:'Nums[2] ← 1 puts 1 into box 2 and leaves the other boxes alone. Nums[1] ← 2 would put 2 into box 1.'},
    {type:'num',c:'list-loop',q:'A list holds 20, 45, 11, 9, 32 and 7. What is the LENGTH of this list?',a:6,min:0,max:60,step:1,
      wrong:{'45':'m-list-length'},
      why:'LENGTH counts the boxes, and there are 6 of them. It does not matter how big the values are.'}
  ],

  recall:[
    {c:'var-total',q:'A box called Score holds 10. Then the program runs Score ← Score + 5. What is in Score now?',
      opts:['15, the old 10 is replaced',{t:'10 and 15, both are kept',m:'m-var-keepsOld'},{t:'5, the new number only'}],a:0,
      why:'Score ← Score + 5 reads the old 10, adds 5, and puts 15 in the box. The old 10 is gone, because a box holds only one value.'},
    {c:'var-assign',q:'Which line puts the number 7 into a box called Lives?',
      opts:['Lives ← 7',{t:'7 ← Lives',m:'m-var-equals'},{t:'Lives ← Lives + 7'}],a:0,
      why:'The arrow points from the value to the box, so Lives ← 7 puts 7 into Lives. The arrow works one way only, so 7 ← Lives does not do the same job.'},
    {c:'while-zero',q:'A plan says: WHILE the bucket is empty, fill it. At the start the bucket is already full. How many times does it fill?',
      opts:['0 times, it checks first',{t:'1 time, it always goes once',m:'m-while-afterCheck'},{t:'Forever, it never stops',m:'m-while-forever'}],a:0,
      why:'A WHILE loop checks before each go. The bucket is full, so the answer is no and the loop never starts. Only REPEAT UNTIL goes once before it checks.'},
    {c:'bool-and',q:'A lamp turns on when the switch is up AND the battery is in. The switch is up, but the battery is out. Is the lamp on?',
      opts:['No, AND needs both',{t:'Yes, one of the two is true',m:'m-bool-andOne'},{t:'Yes, but only dimly'}],a:0,
      why:'AND is true only when both parts are true. The battery is out, so the lamp stays off. One true part is enough only for OR.'}
  ],

  gadget:{id:'pos-stamper',name:'Position Stamper',line:'Starts at 1, because Ms Shelby says so.'},

  next:{beats:[
    {who:'narrator',say:'The four little boxes sit neat on the bench. Bolt hums. Then the radio crackles again, louder this time.'},
    {who:'shelby',radio:true,face:'worry',say:'Hana? I have counted the boxes on the real shelf. There are far too many to check by eye. Where IS book 42? The shelf is long, and nothing is in order.'},
    {who:'bolt',face:'happy',say:'Beep-boop. I can fetch Shelf[1]. I can fetch Shelf[2]. Which box holds book 42? Nobody told me. Doing exactly that, which is nothing.'},
    {who:'kip',face:'worry',say:'So many boxes? I can only keep track of one mango at a time.'},
    {who:'hana',face:'think',say:'How would you look for one book when nothing is in order? Come first thing in the morning. And bring a good torch.'}
  ],teaser:'Too many boxes, no order'}
});
})();
