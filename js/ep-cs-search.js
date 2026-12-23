/* World 3 "The Library of Boxes", chapter 14 (room 3.3): Finding Mr Zip. Linear search on a deck of cards.
   Toy: cards 7 19 3 42 28 11, targets 42 / 3 / 99. Flipping from the left: 42 takes 4 flips, 3 takes 3, 99 takes all 6 and is not there.
   13 flips in all. Mr Zip's Big Day is a book (shelf number 42), not a person. */
(function(){
PL.word({id:'search',w:'search',say:'SERCH',room:'3.3',
  mean:'Looking through a collection to find one item you want.',
  ex:'Shelby asked Bolt to search for the book called Mr Zip’s Big Day, shelf number 42.',
  root:'It comes from an old word meaning to go round, looking in every part.',
  formal:'A search is an algorithm that looks through a set of data to find a particular value. It can also show that the value is not there.'});
PL.word({id:'linearsearch',w:'linear search',say:'LIN-ee-er SERCH',room:'3.3',
  mean:'A search that checks the items one at a time, from the first onward. It stops when it finds the item or reaches the end.',
  ex:'Bolt flipped the cards one by one: 7, 19, 3, then 42. Found it in 4 flips.',
  root:'Linear means in a line. The search moves along the line from one end.',
  formal:'A linear search checks each item in a list in order, starting at the first. It stops when the target is found or the end of the list is reached.'});

NEXT.concept({id:'srch-each',name:'Look one by one',world:'data',room:'3.3',
  sum:'A linear search checks the items one at a time, from the first one onward. It does not jump to the middle.',
  dinner:'If you lose a sock in a pile of socks, how do you check them one by one?',
  home:'Put 8 cards face down in a row. Flip them from the left, one at a time, until you find the card you want. Count your flips.'});
NEXT.concept({id:'srch-count',name:'Count the flips',world:'data',room:'3.3',
  sum:'The number of flips depends on where the item is. In the deck 7 19 3 42 28 11, finding 42 takes 4 flips and finding 3 takes 3 flips.',
  dinner:'What is the luckiest place for the item to be, and what is the least lucky place?',
  home:'Hide a coin under one of 6 cups in a row. A friend lifts cups from the left. Move the coin, and count the lifts each time.'});
NEXT.concept({id:'srch-notthere',name:'When it is not there',world:'data',room:'3.3',
  sum:'If the item is not in the list, you only know after checking every card. 99 is not in the deck, so Bolt flips all 6 cards and then says “not found”.',
  dinner:'Why must Bolt check all the cards before he says “not there”?',
  home:'Make a row of 6 cards with no 99 among them. Search for 99, count the flips, and then say “not found” out loud.'});

NEXT.misc({id:'m-srch-stopEarly',c:'srch-notthere',
  kid:'You cannot know an item is missing until you have checked every card. So you cannot stop early.',
  parent:'Your child may think the search can stop partway when the item is absent.',
  talk:'Ask: if you stop after three cards, could the missing card be the fourth one?'});
NEXT.misc({id:'m-srch-lucky',c:'srch-count',
  kid:'A search is not always quick. It depends on luck. Card 42 took 4 flips, but 99 took all 6. A longer shelf takes longer.',
  parent:'Your child may think a search always takes the same short time.',
  talk:'Ask: what would be the slowest place for a book to be, and why?'});
NEXT.misc({id:'m-srch-middle',c:'srch-each',
  kid:'Many people first think a linear search starts in the middle. It always starts at the first item and goes one by one.',
  parent:'Your child may think a search jumps to the middle first.',
  talk:'Ask: which card does Bolt look at first, and which card does he look at second?'});
NEXT.misc({id:'m-srch-gone',c:'srch-notthere',
  kid:'It can seem that “not found” means the computer failed. The search worked. It checked every card, and the answer is that the item is not there.',
  parent:'Your child may think a missing result means something went wrong.',
  talk:'Ask: if you look in every cupboard and the biscuit tin is not there, did your search fail?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#e6d4f2" stroke="#7a4f9a" stroke-width="4"/><text x="50" y="64" font-size="'+(txt.length>3?18:30)+'" font-weight="800" text-anchor="middle" fill="#4a2c63">'+txt+'</text></svg>';}

NEXT.episode({
  id:'cs-search',title:'Finding Mr Zip',world:'data',room:'3.3',age:'8+',scene:'library',guest:'shelby',
  concepts:['srch-each','srch-count','srch-notthere'],words:['search','linearsearch'],

  hook:[
    {who:'narrator',say:'Morning at the library. Tall shelves lean over the room like sleepy giants. Ms Shelby meets everyone at the door with a finger on her lips.'},
    {who:'shelby',face:'worry',say:'Whisper, please. I need <b>Mr Zip’s Big Day</b>, shelf number 42. Mr Zip is a book, not a person, so please do not knock on any doors.'},
    {who:'kip',face:'think',say:'But WHY can we not look at the whole shelf at once? I can see it from here. Mostly. There is a cobweb.'},
    {who:'shelby',face:'worry',say:'The muddle came in the night, and nothing is in order. I blame nobody. I blame the night. And what if Mr Zip is not on the shelf at all? Books do wander.'},
    {who:'kip',face:'smug',say:'Books wander? Do they have little legs? Spring legs, like Bolt’s?'},
    {who:'hana',face:'think',say:'We cannot check a whole long shelf yet. So we practise on six cards, face down. Where would you start looking? And when would you stop?'},
    {who:'mina',face:'smug',say:'Start in the middle, obviously. Then I skip half the work. I knew that.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Nobody said which card to look at first. So I am looking at all of them at once. Very dizzy.'},
    {who:'hana',face:'happy',say:'One card at a time, Bolt. Pick it up, look at it, then decide. Now, a guess before the toy: what if the card is not there at all?'}
  ],

  predict:{q:'Six cards lie face down in a row. The card 99 is NOT among them. Bolt flips from the left. How many flips before he can say “not here”?',c:'srch-notthere',truth:'six',opts:[
    {k:'six',label:'6 flips, every card',icon:icon('6')},
    {k:'half',label:'3 flips, then he stops',icon:icon('3'),m:'m-srch-stopEarly'},
    {k:'fail',label:'He cannot. It fails',icon:icon('fail'),m:'m-srch-gone'}]},

  toyTip:'Tap a card to flip it. Go one card at a time from the left. Tap “It is not here” only when you have flipped every card. There are three rounds.',

  toy:{type:'cards',mode:'search',prompt:'Find the card with the number you are given. Flip one card at a time.',
    cards:[7,19,3,42,28,11],targets:[42,3,99]},

  reveal:[
    {who:'hana',face:'happy',say:function(E){
      if(E.pred==='six')return 'You said 6 flips. The toy agrees: Bolt must flip every card before he can say 99 is not here. Well guessed!';
      if(E.pred==='half')return 'You said 3 flips. But 99 could be the fourth, fifth or sixth card. Only after all 6 flips can Bolt be sure.';
      return 'You said it fails. It does not. Bolt flipped all 6 cards, 99 was not there, and “not here” is a real answer.';
    }},
    {who:'hana',face:'think',say:'Look at the cards. From the left, 42 took 4 flips: 7, then 19, then 3, then 42. Found it, so stop. The rest stay face down.'},
    {who:'shelby',face:'think',say:'Four flips, and then he simply stopped? He did not peek at the other two cards?'},
    {who:'hana',face:'happy',say:'No need. The search stops the moment the card is found. Looking further would only waste Bolt’s battery.'},
    {who:'hana',face:'happy',say:'Looking through a collection to find one item is a {{search}}. Checking the items one at a time, from the first onward, is a {{linearsearch}}.'},
    {who:'mina',face:'think',say:'The middle is quicker. The third and fourth cards are in the middle. I would have a point already.'},
    {who:'hana',face:'think',say:'Quicker, if the cards were in order. They are in a muddle. Would the middle card tell you anything about where 42 is?'},
    {who:'mina',face:'worry',say:'Hmm. No. It could be on the left, or on the right. One point back to the notebook.'},
    {who:'hana',face:'happy',say:'So a linear search always starts at the first card and goes one by one. Flips depend on luck. 3 took 3 flips. If 7 had been the card, it would take 1.'},
    {who:'bolt',face:'cheer',say:'Beep-boop. 99. Flip 1, 2, 3, 4, 5, 6. Not here. Torch on. Very thorough. Very slow. Very proud.'},
    {who:'hana',face:'think',say:'Notice what he did NOT do. He did not stop at the third card or the fifth. The sixth card might have been 99. Only after the sixth can he be sure.'},
    {who:'shelby',face:'happy',say:'And “not here” is an answer? Not a failure?'},
    {who:'hana',face:'happy',say:'It is an answer. The search worked. It checked every card, and the answer is that 99 is not there. Like checking every cupboard for a biscuit tin.'},
    {who:'mina',face:'smug',say:'I knew that. I did not know it until just now, but I knew it.'},
    {who:'kip',face:'think',say:'But WHY would a longer shelf be slower? Books do not walk away while Bolt looks.'},
    {who:'hana',face:'think',say:'Here the three rounds took 4, 3 and 6 flips, 13 in all. If a book is missing, Bolt flips every card. So more books on the shelf means more flips.'},
    {who:'shelby',face:'worry',say:'So the unluckiest book is the last one on my long shelf. That is a very long afternoon. Bolt, please bring a cushion.'},
    {who:'hana',face:'happy',say:'The luckiest place is the first card, with just 1 flip. The unluckiest is the last card, or a missing card, with 6 flips on this deck.'}
  ],

  why:[
    {q:'But WHY can Bolt not stop early when 99 is missing?',a:'The missing card could be the very last one. Until every card is checked, he cannot be sure it is not there.'},
    {q:'But WHY did 42 and 3 take different numbers of flips?',a:'A search stops when it finds the card. 42 is the fourth card, so 4 flips. 3 is the third card, so 3 flips. It depends where the card is.'},
    {q:'But WHY does a linear search not start in the middle?',a:'The cards are in no order, so the middle card gives no clue. A linear search starts at the first card and goes one by one.'},
    {q:'But WHY is “not found” a good answer?',a:'The search did its job. It checked every card and found that the card is not there. That is a real answer, not a mistake.'}
  ],

  turn:[
    {type:'teach',c:'srch-notthere',q:'Bolt flips 3 of the 6 cards looking for 99. He finds nothing and says: “99 is not here. Beep-boop.” What do you tell him?',
      opts:['No. Check the other 3 cards',{t:'Well done. Halfway is enough to be sure',m:'m-srch-stopEarly'},{t:'You should have started in the middle',m:'m-srch-middle'}],a:0,
      why:'The 99 could be the fourth, fifth or sixth card. Bolt can only say “not here” after every card is checked. Starting in the middle would not help with cards in a muddle.'},
    {type:'num',c:'srch-count',q:'The cards are 7, 19, 3, 42, 28, 11. Bolt flips from the left to find 3. How many flips does he need?',a:3,unit:'flips',min:0,max:6,step:1,
      wrong:{'1':'m-srch-lucky'},
      why:'He flips 7, then 19, then 3. That is 3 flips, and he stops there. It is not 1 flip, because the 3 is not the first card.'},
    {c:'srch-each',q:'Bolt does a linear search for 42 in the deck 7, 19, 3, 42, 28, 11. Which card does he flip FIRST?',
      opts:['7, the first card',{t:'3 or 42, a card in the middle',m:'m-srch-middle'},{t:'11, the last card'}],a:0,
      why:'A linear search always starts at the first card and goes along one by one. It does not jump to the middle, and it does not start at the end.'},
    {type:'order',c:'srch-each',q:'Put Bolt’s search in order.',
      items:['Flip the first card','Is it the card you want? If yes, stop. Found!','If no, flip the next card','If the cards run out, say “not found”'],
      why:'Start with the first card. Check it, and stop if it is right. If not, go to the next card. Only when no cards are left can you say “not found”.'},
    {type:'num',c:'srch-count',q:'Bolt searched for 42, then 3, then 99. He flipped 4, then 3, then 6 cards. How many flips in all?',a:13,unit:'flips',min:0,max:20,step:1,
      why:'The three rounds took 4 flips, 3 flips and 6 flips: 4 + 3 + 6 = 13. Each round counted its own flips.'},
    {c:'srch-notthere',q:'Bolt checks all 6 cards for 99 and says “not found”. Kip says: “Bolt failed.” Is Kip right?',
      opts:['No. The search worked. 99 is not there',{t:'Yes. A good search always finds the card',m:'m-srch-gone'},{t:'Yes. Bolt should flip some cards twice'}],a:0,
      why:'Bolt checked every card, so the search did its job. The answer is that 99 is not there. A search does not have to find the card to be a good search.'}
  ],

  more:[
    {c:'srch-each',q:'Five closed boxes are in a row, in a muddle. In a linear search, box 1 is not the one. Which box is opened next?',
      opts:['Box 2, the very next one',{t:'Box 3, right in the middle',m:'m-srch-middle'},'Box 5, at the far end'],a:0,
      why:'A linear search goes one by one from the start. After box 1 comes box 2.'},
    {c:'srch-count',q:'The cards are 9, 4, 17 and 6. In a linear search from the left, which number takes the FEWEST flips to find?',
      opts:[{t:'All the same, a search is always quick',m:'m-srch-lucky'},'9, as it is the first card','6, as it is the last card'],a:1,
      why:'The 9 is found on flip 1. The others take more flips, because they are further along.'},
    {type:'num',c:'srch-notthere',q:'A row has 8 cards. The card Bilal wants is not there. How many flips before a linear search can say “not found”?',a:8,unit:'flips',min:0,max:20,step:1,
      wrong:{'4':'m-srch-stopEarly'},
      why:'The missing card could be the last one. So all 8 cards must be checked first.'},
    {c:'srch-each',q:'Aisha uses a linear search to find a red sock in a row of 9 socks. How does she look?',
      opts:[{t:'Start in the middle, then jump about',m:'m-srch-middle'},'Pick any sock until it turns up','From the first sock, one by one'],a:2,
      why:'A linear search starts at the first item and checks each one in turn. It does not jump about.'},
    {type:'num',c:'srch-count',q:'The cards are 5, 14, 8, 30 and 2. A linear search from the left looks for 2. How many flips does it take?',a:5,unit:'flips',min:0,max:20,step:1,
      wrong:{'1':'m-srch-lucky'},
      why:'The flips are 5, 14, 8, 30 and then 2. The card is last, so it takes 5 flips.'},
    {c:'srch-notthere',q:'A program checks every name in a list for “Tester” and says “not found”. What do we know now?',
      opts:['The name is not on the list at all',{t:'The program broke while searching',m:'m-srch-gone'},{t:'It may still be further down the list',m:'m-srch-stopEarly'}],a:0,
      why:'Every name was checked, so the search did its job. The answer is that the name is not there.'}
  ],

  recall:[
    {c:'list-pos',q:'A rack of mugs holds 9, 4 and 6 from position 1 to position 3. Which value is at position 2?',
      opts:['4, the value sitting in position 2',{t:'2, the position number',m:'m-list-posValue'},{t:'6, counting from 0',m:'m-list-zero'}],a:0,
      why:'Position 2 is the second box, and it holds 4. The 2 is only the box number. And we start counting at position 1 here, not 0.'},
    {type:'fill',c:'list-loop',q:'A list holds the values 40, 9 and 25. LENGTH of the list is ___.',bank:['3',{t:'40',m:'m-list-length'},'74'],a:'3',
      why:'LENGTH counts the boxes, and there are 3. The 40 is the biggest value, and 74 is the total of all three.'},
    {c:'var-box',q:'A box is called Ten. The program runs Ten ← 4. What value is in the box now?',
      opts:['4, the value the arrow put in',{t:'10, because the box is called Ten',m:'m-var-name'},{t:'Both 10 and 4'}],a:0,
      why:'The name Ten is only a label. The value inside is what the arrow put there, and that is 4. A box called Ten could hold any number.'},
    {c:'if-else',q:'A plan says: IF the tea is hot THEN wait, ELSE drink. The tea is cold. What does the plan do?',
      opts:['It drinks, as the ELSE part says',{t:'It waits and then drinks too',m:'m-if-both'},{t:'It does nothing at all'}],a:0,
      why:'The tea is not hot, so the answer is no, and only the ELSE part runs. THEN and ELSE never both run.'}
  ],

  gadget:{id:'look-torch',name:'Look-Every-Card Torch',line:'Very thorough. Very slow. Very proud.'},

  next:{beats:[
    {who:'narrator',say:'Bolt lifts a small blue book high. Its cover shows a tiny man in a very big hat: <b>Mr Zip’s Big Day</b>. Found, at last.'},
    {who:'shelby',face:'happy',say:'Found! Thank you, Bolt. Quietly, hooray. But oh, if only the books were IN ORDER, I would not need a torch at all.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Torch battery: very low. Cards flipped today: all of them. Proud of every one. Doing exactly that.'},
    {who:'kip',face:'think',say:'But WHY would order help? A book is still a book.'},
    {who:'hana',face:'think',say:'If you knew the books went from smallest number to biggest, would you still check every single one?'},
    {who:'mina',face:'smug',say:'Ooh, next riddle: how do you turn a muddle into an order? Scoreboard ready.'}
  ],teaser:'A muddle to put in order'}
});
})();
