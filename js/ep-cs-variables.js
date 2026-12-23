/* Coding, World 3 "The Library of Boxes", chapter 12 (room 3.1): Boxes With Names. Starts the Case of the Muddled Shelves.
   Variables, assignment, data types (0478 8.1, light). Toy: code. INPUT PerDay; Total <- 0; FOR Day <- 1 TO 4; Total <- Total + PerDay; NEXT Day; OUTPUT Total.
   PerDay 3 -> 12, 5 -> 20, 8 -> 32 (12 steps each). With 5 the Total box goes 5, 10, 15, 20. */
(function(){
PL.word({id:'variable',w:'variable',say:'VAIR-ee-uh-bul',room:'3.1',
  mean:'A box with a name that holds a value. The value can change while the program runs.',
  ex:'Kip’s Mango box is a variable. It started at 0 and went up each day.',
  root:'To vary means to change. A variable is a box whose contents can change.',
  formal:'A variable is a named storage location in a program that holds a value. The value can change while the program runs.'});
PL.word({id:'assign',w:'assign',say:'uh-SYN',room:'3.1',
  mean:'To put a value into a box. In our code we write an arrow, like Total ← 0.',
  ex:'Hana wrote Total ← 0 to assign zero to the Total box before Kip counted the mango.',
  root:'To assign is to give something a place or a job. We give the box its value.',
  formal:'To assign is to store a value in a variable. In pseudocode this is written with an arrow, such as Total ← 5. The value on the right goes into the variable on the left.'});
PL.word({id:'datatype',w:'data type',say:'DAY-tuh TYPE',room:'3.1',
  mean:'The kind of thing a box holds, such as a whole number or text. The number 5 and the text “5” are different kinds.',
  ex:'Mina held up a card with “5” on it and asked Bolt: is this text or a number?',
  root:'Data means the facts a computer stores. The type says what kind of facts they are.',
  formal:'A data type tells a computer what kind of value a variable holds. Examples are a whole number, a decimal, text, or true or false.'});

NEXT.concept({id:'var-box',name:'A box with a name',world:'data',room:'3.1',
  sum:'A variable is a box with a name that holds a value. The name is a label. The value inside can change, and it can be a number or text.',
  dinner:'If a box is called Mango and holds 5, which is the name and which is the value?',
  home:'Take a cup and label it “Coins”. Put 3 coins inside. Say the name and the value, then change the value.'});
NEXT.concept({id:'var-assign',name:'Putting a value in',world:'data',room:'3.1',
  sum:'The arrow ← puts a value into a box. Total ← 0 means put 0 into Total. A new value replaces the old one.',
  dinner:'If Score ← 3 and then Score ← 7, what is in Score now?',
  home:'Write Score ← 0 on paper. Pick a number card each time and write the new value, crossing out the old one.'});
NEXT.concept({id:'var-total',name:'Keeping a running total',world:'data',room:'3.1',
  sum:'To total, start a box at 0 and add to it each time round a loop. Total ← Total + 5 for 4 days gives 20.',
  dinner:'Kip eats 5 pieces of dried mango each day for 4 days. What is the Total after each day?',
  home:'Pick four number cards one at a time. Keep a running total on paper, and write the Total after each card.'});

NEXT.misc({id:'m-var-keepsOld',c:'var-total',
  kid:'A box holds only one value. Total ← Total + 5 reads the old total, adds 5, and puts the new total in. The old one is gone.',
  parent:'Your child may think a variable keeps its earlier values as well as its new one.',
  talk:'Ask: Total holds 10, and you do Total ← Total + 5. What is in the box now, and where did the 10 go?'});
NEXT.misc({id:'m-var-equals',c:'var-assign',
  kid:'It is easy to think ← means “is equal” both ways. It is a one-way arrow. The value on the right goes into the box on the left.',
  parent:'Your child may read the arrow as an equals sign that works in both directions.',
  talk:'Ask: in Total ← 0, which side is the box and which side is the value?'});
NEXT.misc({id:'m-var-name',c:'var-box',
  kid:'Picture a box called Mango with 20 inside. Mango is only the label on the box. The value is the 20.',
  parent:'Your child may think a variable’s name tells you what it holds.',
  talk:'Ask: if a box is called Five, could it hold 100?'});
NEXT.misc({id:'m-var-textNum',c:'var-box',
  kid:'At first it can seem that “5” and 5 are the same. The text “5” is only a picture of a digit. The number 5 can be added up. They are different kinds of data.',
  parent:'Your child may not see the difference between text that looks like a number and a real number.',
  talk:'Ask: can you add the text “5” to the text “3” and get 8?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#e6d4f2" stroke="#7a4f9a" stroke-width="4"/><text x="50" y="62" font-size="28" font-weight="800" text-anchor="middle" fill="#4a2a66">'+txt+'</text></svg>';}

NEXT.episode({
  id:'cs-variables',title:'Boxes With Names',world:'data',room:'3.1',age:'8+',scene:'library',guest:'shelby',
  concepts:['var-box','var-assign','var-total'],words:['variable','assign','datatype'],

  hook:[
    {who:'narrator',say:'Rain taps on the windows of the Gearwick Lane library. It is tall and quiet and smells of old paper. Books lean on each other at odd angles, like a crowd that has lost its way.'},
    {who:'shelby',face:'worry',say:'Welcome. Do not run. Do not eat. Kip, I can see the mango.'},
    {who:'kip',face:'worry',say:'It is dried mango! It is nearly a book. But WHY can I not eat it here?'},
    {who:'shelby',face:'think',say:'Because a sticky page can never be un-stuck. Now, look. Every box in my library has a label. This one is called Mango. It holds Kip’s mango count. Currently 0.'},
    {who:'hana',face:'happy',say:'Ms Shelby’s labels are a good picture of how a program remembers things. Kip will eat some mango each day for 4 days. How would Bolt keep count?'},
    {who:'kip',face:'think',say:'He could just remember. A computer is clever! But WHY does it need a box?'},
    {who:'hana',face:'smug',say:'And where does a computer keep a number while it waits for the next one?'},
    {who:'bolt',face:'happy',say:'Beep-boop. Box called Total. Contents: nothing. Please advise.'},
    {who:'hana',face:'happy',say:'Zero, Bolt. Nothing is counted yet, so the total starts at 0. We will use three boxes: PerDay, Day and Total. Make a guess before you press anything.'}
  ],

  predict:{q:'Bolt puts 0 in Total. Then, for 4 days, he does Total ← Total + 5. That means: add 5 to Total, and put the answer back. What is in Total at the end?',c:'var-total',truth:'twenty',opts:[
    {k:'twenty',label:'Just 20',icon:icon('20')},
    {k:'all',label:'Four numbers: 5, 10, 15 and 20',icon:icon('all'),m:'m-var-keepsOld'},
    {k:'five',label:'Just 5',icon:icon('5')}]},

  toyTip:'Pick how many pieces Kip eats each day, then press STEP to go one line at a time, or RUN ALL. Watch the boxes at the top. Try at least two different numbers.',

  toy:{type:'code',prompt:'Kip eats the same number of mango pieces each day for 4 days. Watch the boxes change.',
    lines:['INPUT PerDay','Total ← 0','FOR Day ← 1 TO 4','    Total ← Total + PerDay','NEXT Day','OUTPUT Total'],
    watch:['PerDay','Total','Day'],
    inputs:[{name:'PerDay',label:'Pieces of mango a day?',options:[3,5,8]}],
    need:2,table:true,
    expect:{'3':'12','5':'20','8':'32'}},

  reveal:[
    {who:'hana',face:'happy',say:function(E){
      if(E.pred==='twenty')return 'You said 20. Right! With 5 a day, Total goes 5, 10, 15, and ends on 20. Well guessed!';
      if(E.pred==='all')return 'You said the box holds 5, 10, 15 and 20 together. A box holds only one value at a time. With 5 a day, Total goes 5, 10, 15, and then ends on 20.';
      return 'You said 5. That is only the first day. The loop goes round 4 times, so Total goes 5, 10, 15, and then ends on 20.';
    }},
    {who:'hana',face:'think',say:'Look at the boxes at the top: PerDay, Day and Total. Each has a name on top and a value inside. A box with a name that holds a value that can change is a {{variable}}.'},
    {who:'shelby',face:'happy',say:'Just like my labelled boxes! The label says what the box is called. What sits inside may change.'},
    {who:'kip',face:'think',say:'But why is it called Total? Why not Mango?'},
    {who:'hana',face:'think',say:'You may name it what you like. The name is only a label. A box called Five could hold 100.'},
    {who:'shelby',face:'worry',say:'Please do not. I would faint, quietly.'},
    {who:'hana',face:'happy',say:'Now the arrow. Total ← 0 puts 0 into the box called Total. To put a value into a box is to {{assign}} it.'},
    {who:'mina',face:'smug',say:'So the arrow means equals. I knew that.'},
    {who:'hana',face:'think',say:'Equals reads both ways. This arrow goes one way only: the value on the right goes into the box on the left.'},
    {who:'kip',face:'worry',say:'But WHY is Total on both sides of Total ← Total + PerDay? Total plus PerDay equals Total? That is nonsense!'},
    {who:'hana',face:'think',say:'Read it like Bolt. First the right side: take what is in Total now, and add PerDay. Then put that answer into Total.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Total was 5. Add 5 makes 10. Total is now 10. The 5 has gone. Doing exactly that.'},
    {who:'hana',face:'happy',say:'A box holds one value at a time. The new value replaces the old. Start Total at 0, add each time round the {{loop}}, and you get a running total: 5, 10, 15, 20.'},
    {who:'hana',face:'think',say:'The program stays the same, and only the PerDay box changes. Pick 3 and Total ends at 12. Pick 8 and Total ends at 32.'},
    {who:'bolt',face:'wow',say:'Beep-boop. Total is 32. Kip has eaten a whole mango farm.'},
    {who:'mina',face:'smug',say:'Look what I found. A card with a “5” on it. Bolt, is that text or a number?'},
    {who:'hana',face:'think',say:'Each box holds a kind of thing, called a {{datatype}}. The number 5 can be added up. The text “5” is only a picture of a digit, like a label.'},
    {who:'kip',face:'think',say:'Can I add the text 5 and the text 3?'},
    {who:'hana',face:'smug',say:'You can stick them side by side as “53”. But the number 5 plus the number 3 makes 8. They are different data types.'},
    {who:'shelby',face:'happy',say:'Boxes with names, and one thing in each. I adore them. It is the best way to keep order.'}
  ],

  why:[
    {q:'But WHY does Total not hold the old value as well?',a:'A box holds one value. The program reads the old total, adds, and puts the new total in. The new value replaces the old one.'},
    {q:'But WHY is the arrow one-way?',a:'It says which way the value travels: from the right side into the box on the left. An equals sign reads both ways, and the arrow does not.'},
    {q:'But WHY start Total at 0?',a:'Before you add to a box, it needs a starting value. Starting at 0 means nothing is counted yet, so the first 5 makes 5.'},
    {q:'But WHY do boxes need names?',a:'PerDay, Day and Total all hold numbers. A name tells the program which box to read and which one to change.'}
  ],

  turn:[
    {type:'teach',c:'var-total',q:'Bolt says: “Total holds 10. I do Total ← Total + 5. Now Total holds 10 and 15 together. Beep-boop.” What do you tell him?',
      opts:['Total is only 15: the 10 was replaced',{t:'Yes: Total keeps both 10 and 15',m:'m-var-keepsOld'},{t:'Total is only 5: just what was added'}],a:0,
      why:'Total ← Total + 5 reads the old total, adds 5, and puts the new total in. The box holds one value, so the 10 is gone. Total is 15, not 15 and 10, and not just the 5.'},
    {type:'num',c:'var-total',q:'Kip picks 3 pieces a day for 4 days. What is in Total at the end?',a:12,unit:'pieces',min:0,max:40,step:1,
      why:'Total starts at 0. Each day it goes up by 3: 3, 6, 9, 12. After 4 days it holds 12, the same as the toy.'},
    {type:'fill',c:'var-assign',q:'To put 7 into the box called Score, we write: Score ___ 7',bank:['←',{t:'=',m:'m-var-equals'},{t:'→'}],a:'←',
      why:'The arrow ← puts the value on its right into the box on its left. An equals sign reads both ways, and in this code it asks a question. The arrow → points the wrong way.'},
    {c:'var-box',q:'A box is called Five. Which is true?',
      opts:['It could hold 100, or any value',{t:'It must hold 5, because of its name',m:'m-var-name'},{t:'It can only hold the word “five”'}],a:0,
      why:'The name is only a label. A box called Five could hold 100, or 3, or anything the program puts in. The name does not decide what is inside.'},
    {c:'var-box',q:'Mina has the number 5 and the text “5”. Which one can Bolt add to 3 to make 8?',
      opts:['Only the number 5',{t:'Both, as a 5 is a 5',m:'m-var-textNum'},{t:'Only the text “5”',m:'m-var-textNum'}],a:0,uses:['datatype'],
      why:'The number 5 can be added up. The text “5” is only a picture of a digit, so it is a different data type. Adding it to 3 does not make 8.'},
    {hard:true,c:'var-assign',q:'Bolt runs: A ← 3, then B ← 5, then A ← B, then B ← A. What do A and B hold at the end?',
      opts:['Both A and B now hold 5',{t:'A holds 5 and B holds 3',m:'m-var-equals'},{t:'Both boxes hold 3 and 5',m:'m-var-keepsOld'}],a:0,
      why:'A ← B copies the 5 into A, and the 3 is gone. Then B ← A copies that same 5 into B. So both hold 5. The arrow goes one way, and a box holds one value.'}
  ],

  more:[
    {c:'var-box',q:'A box called Cats holds 2. Later the program puts 9 into it. What is true?',
      opts:[{t:'The name must change to fit the 9',m:'m-var-name'},'The name stays, and the value changes',{t:'The value is stuck at 2 for ever, as it began'}],a:1,
      why:'The name is only a label on the box. The value inside can change.'},
    {c:'var-box',q:'Mina has the text “4” and another text “4”. She sticks them side by side. What does she get?',
      opts:[{t:'8, as text adds up like numbers',m:'m-var-textNum'},{t:'Just one “4”, as the two are the same'},'“44”, which is still text, not a sum'],a:2,
      why:'Text is stuck together, not added. The numbers 4 and 4 would make 8, but these are text.'},
    {type:'num',c:'var-assign',q:'Bolt runs Stars ← 8, and then Stars ← 3. What number is in Stars now?',a:3,unit:'stars',min:0,max:20,step:1,
      why:'The arrow puts a value into the box. The new value, 3, replaces the old value, 8.'},
    {c:'var-assign',q:'Fruit holds 4 and Snacks holds 9. Kip runs Snacks ← Fruit. What do the boxes hold now?',
      opts:['Snacks holds 4 and Fruit still holds 4',{t:'Fruit holds 9, as the arrow works both ways',m:'m-var-equals'},{t:'Snacks holds 4 and Fruit is now empty'}],a:0,
      why:'The value on the right is copied into the box on the left. Fruit is only read, so it keeps its 4.'},
    {type:'num',c:'var-total',q:'Coins starts at 0. A loop does Coins ← Coins + 6 and goes round 5 times. What is in Coins at the end?',a:30,unit:'coins',min:0,max:100,step:1,
      why:'Coins goes 6, 12, 18, 24, 30. Each time round adds 6 to the running total.'},
    {c:'var-total',q:'Points starts at 10, not at 0. Then a loop does Points ← Points + 5, and goes round 3 times. What is in Points at the end?',
      opts:[{t:'All of 10, 15, 20 and 25 at once',m:'m-var-keepsOld'},'Just 25, as the box began at 10',{t:'Just 15, as 3 lots of 5 make 15'}],a:1,
      why:'Points began at 10, so it goes 15, 20, 25. To total only what you add, start the box at 0.'}
  ],

  recall:[
    {c:'while-zero',q:'A fountain plan says: WHILE the pond is not full, add a bucket. The pond is already full. How many buckets are added?',
      opts:['None: the loop asks its question first',{t:'One bucket, and then the loop checks',m:'m-while-afterCheck'},{t:'Buckets forever, as WHILE never stops',m:'m-while-forever'}],a:0,
      why:'A WHILE loop asks its question before every go. The pond is full, so the answer is no, and the loop does not run at all.'},
    {c:'io-input',q:'A barcode reader reads the number on a library card and sends it into the computer. What is the reader?',
      opts:['An input device, because it sends data in',{t:'An output device, as it looks at things',m:'m-io-cameraout'},{t:'The process, as it works on the card'}],a:0,
      why:'An input device sends information into the computer. The reader does not show anything. It only sends the number in.'},
    {c:'flow-symbols',q:'Ms Shelby draws a flowchart. Which shape should hold the question “Is the book late?”',
      opts:['A diamond, with Yes and No arrows',{t:'Any shape, as only the words count',m:'m-flow-shapes'},{t:'A rectangle, like all the other steps'}],a:0,
      why:'A question goes in a diamond, which has one arrow for Yes and one for No. A rectangle is a step to do, and it has only one way out. The shape tells you the job.'},
    {c:'alg-exact',q:'Ms Shelby tells Bolt: “Put the book away.” What is the problem?',
      opts:['It does not say where to put it',{t:'Nothing. Bolt picks the right shelf',m:'m-alg-guess'},{t:'Nothing. It is a clear step',m:'m-alg-vague'}],a:0,
      why:'Bolt does exactly what the words say. “Put the book away” does not say where. A good step says what to do and where.'}
  ],

  gadget:{id:'name-box',name:'Labelled Box',line:'The box called Mango holds the mango count. Currently 0. Kip.'},

  next:{beats:[
    {who:'shelby',face:'worry',say:'Now the real puzzle. Bolt’s list of shelves says book 42 is in box 3. I have looked in box 3. It is not there.'},
    {who:'kip',face:'think',say:'Maybe book 42 hid! Books like to hide. But WHY would it hide in a box?'},
    {who:'bolt',face:'worry',say:'Beep. List says box 3. Doing exactly what the list says.'},
    {scene:'workshop',who:'narrator',say:'Back at the workshop, Hana unrolls Bolt’s list. It is a long row of numbered boxes, with a book number in each.'},
    {who:'hana',face:'think',say:'A row of numbered boxes. We need to learn how a list works before we find book 42. Fetch the lamp, Kip.'}
  ],teaser:'Where is book 42?'}
});
})();
