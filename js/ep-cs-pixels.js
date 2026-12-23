/* World 4 "Inside the Machine", chapter 18 (room 4.2): Pictures From Squares. The blocky picture on the parcel lid is a little clock tower.
   Toy: bits pixels 8 x 8, data show. 64 squares, 29 on (1) and 35 off (0); row 1 = 00011000, row 8 = 01111110. Kip's mango = 3 x 3 = 9 pixels. */
(function(){
PL.word({id:'pixel',w:'pixel',say:'PIK-sul',room:'4.2',
  mean:'One tiny square of a picture. Lots of pixels side by side make the whole picture.',
  ex:'Kip said his mango picture was only 9 pixels, so it looked like a yellow blob.',
  root:'The word is short for “picture element”: one small piece of a picture.',
  formal:'A pixel is the smallest single element of a digital image. An image is a grid of pixels, and each pixel is stored as a number.'});
PL.word({id:'resolution',w:'resolution',say:'rez-uh-LOO-shun',room:'4.2',
  mean:'How many pixels a picture has. More pixels in the same space give finer detail.',
  ex:'The clock tower picture had 8 rows of 8 pixels. That is a low resolution, so it looked blocky.',
  root:'It comes from a word meaning to separate into parts. Resolution is how finely a picture is split into pieces.',
  formal:'Resolution is the number of pixels in an image, usually given as width by height. A higher resolution has more pixels and can show more detail.'});

NEXT.concept({id:'pix-grid',name:'A grid of squares',world:'machine',room:'4.2',
  sum:'A picture on a screen is a grid of tiny squares called pixels. The more pixels in the same space, the finer the detail.',
  dinner:'If you look very closely at a picture on a screen, what do you see?',
  home:'Draw an 8 by 8 grid on squared paper. Colour some squares to make a simple picture, such as a house.'});
NEXT.concept({id:'pix-code',name:'Numbers for pixels',world:'machine',room:'4.2',
  sum:'Each pixel is stored as a number. In a black and white picture, one bit per pixel is enough: for example, 0 for white and 1 for black.',
  dinner:'How could you tell a friend which squares to colour, using only 0s and 1s?',
  home:'Draw a small 8 by 8 picture. Write each row as 0s and 1s. Give the numbers to a friend, and see if they redraw your picture.'});
NEXT.concept({id:'pix-text',name:'Letters are numbers',world:'machine',room:'4.2',
  sum:'Letters are stored as numbers too. In one code, A is 65 and B is 66. The computer turns the numbers back into letters on the screen.',
  dinner:'If A is 65 and B is 66, what number do you think C is?',
  home:'Make a code where A is 1, B is 2 and so on. Write a short word as numbers, and ask someone to turn it back into letters.'});

NEXT.misc({id:'m-pix-smooth',c:'pix-code',
  kid:'Zoom in on a smooth picture and you find many tiny squares side by side. A computer stores every one of these pixels as a number.',
  parent:'Your child may think a picture on a screen is stored as a picture, not as numbers.',
  talk:'Ask: how could you describe a black and white picture to a friend using only numbers?'});
NEXT.misc({id:'m-pix-moreBetter',c:'pix-grid',
  kid:'Many people first think more pixels only make a picture bigger. More pixels in the same space mean smaller squares and finer detail, so the picture looks sharper.',
  parent:'Your child may think more pixels means a larger picture, not a clearer one.',
  talk:'Ask: which shows a curved line better, an 8 by 8 grid of squares or an 80 by 80 grid?'});
NEXT.misc({id:'m-pix-colour',c:'pix-code',
  kid:'One bit gives only two choices, like black or white. So one bit cannot store any colour. More colours need more bits for each pixel.',
  parent:'Your child may think a single 0 or 1 holds a full colour.',
  talk:'Ask: with only two choices for each square, how many colours can you show?'});
NEXT.misc({id:'m-pix-text',c:'pix-text',
  kid:'It is easy to think letters are stored as letters. A computer stores letters as numbers. In one code, A is 65.',
  parent:'Your child may think a computer keeps letters in a special letter form.',
  talk:'Ask: if every letter has a number, how could a computer store the word CAB?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#ffe7b0" stroke="#a87a1f" stroke-width="4"/><text x="50" y="64" font-size="'+(txt.length>3?18:30)+'" font-weight="800" text-anchor="middle" fill="#5b3a17">'+txt+'</text></svg>';}

NEXT.episode({
  id:'cs-pixels',title:'Pictures From Squares',world:'machine',room:'4.2',age:'8+',scene:'postoffice',sky:'dusk',
  concepts:['pix-grid','pix-code','pix-text'],words:['pixel','resolution'],

  hook:[
    {who:'narrator',say:'The post office is quiet. Nadir has gone to ring the closing bell. The parcel sits in pigeonhole 13, and the picture on its lid glows in the golden dusk.'},
    {who:'kip',face:'think',say:'The picture is all little squares, on or off, like Nadir’s lamps. But WHY would a picture be made of squares? Pictures are smooth.'},
    {who:'mina',face:'smug',say:'My drawings are smooth. Scoreboard: Mina is right.'},
    {who:'bolt',face:'happy',say:'Beep-boop. I put my eye lamp right on the lid. It is a yellow blur. Doing exactly that.'},
    {who:'hana',face:'think',say:'Too close is not always clearer, Bolt. Let us build this picture ourselves, square by square. First a guess. How would a computer keep it?'}
  ],

  predict:{q:'The lid picture is a grid of squares, black or white. How do you think a computer keeps a picture like this?',c:'pix-code',truth:'numbers',opts:[
    {k:'numbers',label:'As rows of 0s and 1s',icon:icon('0 1')},
    {k:'smooth',label:'As a smooth drawing, not numbers',icon:icon('~'),m:'m-pix-smooth'},
    {k:'letters',label:'As the letters of its name',icon:icon('ABC'),m:'m-pix-text'}]},

  toyTip:'Tap squares to turn them on, and copy the little picture. Each square is a 0 or a 1, and each row reads like a number.',

  toy:{type:'bits',mode:'pixels',prompt:'Make the picture. Each square is one bit: 1 is on, 0 is off.',w:8,h:8,data:'show',
    target:['00011000','00111100','00111100','00100100','00110100','00111100','00111100','01111110']},

  reveal:[
    {who:'hana',face:'happy',say:function(E){
      if(E.pred==='numbers')return 'You said rows of 0s and 1s. The toy agrees: every row of the picture is a line of 0s and 1s, and the whole picture is 8 rows of them. Well guessed!';
      if(E.pred==='smooth')return 'You said a smooth drawing. It looks smooth from far away, but the toy shows it is squares, and each square is only a 0 or a 1. The computer keeps numbers, not a drawing.';
      return 'You said the letters of its name. Computers do keep letters, as we shall see soon. But a picture is kept as a number for every square, a 0 or a 1.';
    }},
    {who:'hana',face:'think',say:'Each little square is a {{pixel}}: one tiny square of a picture. Your picture has 8 rows of 8 pixels. That is 64 pixels in all. 29 are on, and 35 are off.'},
    {who:'kip',face:'think',say:'But WHY only black and white? Pictures on screens have colours.'},
    {who:'hana',face:'happy',say:'One {{bit}} has two states, so one bit for each pixel gives two colours: 1 for black, 0 for white. For more colours, each pixel needs more bits.'},
    {who:'mina',face:'think',say:'The top row is 00011000. Two squares on, in the middle. That is the tip of the tower.'},
    {who:'bolt',face:'happy',say:'Beep-boop. The bottom row is 01111110. Six squares on. Doing exactly that.'},
    {who:'hana',face:'happy',say:'The number of pixels in a picture is its {{resolution}}. This one is 8 by 8, which is low, so the tower looks blocky.'},
    {who:'kip',face:'happy',say:'I drew my mango with 3 by 3 pixels. That is 9. It looks like a yellow blob. Can I fix it by using more pixels?'},
    {who:'hana',face:'think',say:'Would more pixels make your mango bigger, or sharper? Look at the size of the squares.'},
    {who:'kip',face:'wow',say:'Sharper! The same mango, with smaller squares, so you can see the curve. More pixels mean more detail, not a bigger picture.'},
    {who:'hana',face:'happy',say:'Right. And it is not only pictures. Even letters are numbers. In one code, A is 65 and B is 66. The computer turns the numbers back into letters on the screen.'},
    {who:'bolt',face:'happy',say:'Beep-boop. My name starts with B. So I start with 66. Doing exactly that.'}
  ],

  why:[
    {q:'But WHY is a picture made of numbers?',a:'A computer keeps everything as numbers. So it cuts the picture into tiny squares, and gives each square a number. A black and white square is just 0 or 1.'},
    {q:'But WHY do more pixels look sharper?',a:'With more pixels in the same space, each square is smaller. Small squares can follow a curve, so you see more detail.'},
    {q:'But WHY can one bit only give two colours?',a:'A bit is only 0 or 1, so it has two choices, like black or white. More colours need more bits for every pixel.'},
    {q:'But WHY are letters stored as numbers?',a:'A computer keeps everything as numbers. So every letter gets a number in a code, like A is 65. The screen turns the number back into the letter.'}
  ],

  turn:[
    {type:'teach',c:'pix-code',q:'Kip read on a poster: “A picture on a screen is smooth. It is not made of numbers.” Is the poster right?',
      opts:['No, it is tiny squares, and each one is a number',{t:'Yes, a picture is stored as a picture',m:'m-pix-smooth'},{t:'Partly: only black and white ones are numbers'}],a:0,uses:['pixel'],
      why:'A computer stores every pixel as a number. A smooth picture is only very many tiny squares side by side. Colour pictures are numbers too, just with more bits for each pixel.'},
    {type:'num',c:'pix-code',q:'A row of a picture reads 01100110, with 1 for on. How many squares in the row are on?',a:4,unit:'squares',min:0,max:8,step:1,
      why:'Count the 1s: 0 1 1 0 0 1 1 0. There are four 1s, so four squares are on. The 0s are the squares that are off.'},
    {c:'pix-grid',q:'Two pictures fill the same screen. One is 8 by 8 pixels, the other is 80 by 80 pixels. Which one looks sharper?',
      opts:['The 80 by 80 one, its squares are smaller',{t:'Neither, the 80 by 80 one is only bigger',m:'m-pix-moreBetter'},{t:'The 8 by 8 one, its squares are bigger'}],a:0,uses:['resolution'],
      why:'In the same space, 80 by 80 pixels means much smaller squares, so you see more detail. More pixels do not make the picture bigger on the screen. It is the same size.'},
    {c:'pix-code',q:'A pixel is stored with just ONE bit. How many different colours can that pixel show?',
      opts:['Two, like black and white',{t:'Any colour you like, the bit just picks it',m:'m-pix-colour'},{t:'Ten, one for each digit'}],a:0,uses:['bit'],
      why:'One bit is 0 or 1, so it has two choices. For many colours, every pixel needs more bits. Ten is how many digits denary has, but a bit has only two.'},
    {type:'fill',c:'pix-text',q:'A computer stores the letter A as the number ___.',bank:['65',{t:'A',m:'m-pix-text'},'1'],a:'65',
      why:'In this code, A is 65. A computer stores letters as numbers, not as letters. The screen turns 65 back into the shape A.'},
    {hard:true,c:'pix-text',q:'A is 65, and each next letter is one higher. What does a computer store for the word CAB?',
      opts:['67, 65, 66: one per letter',{t:'The letters C, A and B',m:'m-pix-text'},{t:'3, 1, 2: the place of each letter'}],a:0,
      why:'B is 66, so C is 67. CAB is stored as 67, 65, 66. The computer keeps numbers, not letter shapes. C is the third letter, but its code is 67, not 3.'}
  ],

  more:[
    {c:'pix-grid',q:'Aisha draws a circle on an 8 by 8 grid, then on a 32 by 32 grid that fills the same space. What changes?',
      opts:['The edge looks smoother and finer',{t:'The circle just gets much bigger',m:'m-pix-moreBetter'},'The edge looks more blocky'],a:0,
      why:'In the same space, more pixels mean smaller squares. Small squares can follow a curve more closely.'},
    {c:'pix-code',q:'A row is white, black, black, white. 1 means black and 0 means white. How does the computer store it?',
      opts:['As the numbers 1, 0, 0, 1','As the numbers 0, 1, 1, 0',{t:'As a drawing, with no numbers',m:'m-pix-smooth'}],a:1,
      why:'White is 0 and black is 1, so the row is 0, 1, 1, 0. Every pixel is kept as a number.'},
    {c:'pix-text',q:'In one code A is 65, and each next letter is one higher. A computer stores 68. Which letter is it?',
      opts:[{t:'None: letters stay as letters',m:'m-pix-text'},'It is the letter C','It is the letter D'],a:2,
      why:'A is 65, B is 66, C is 67 and D is 68. The computer keeps the number and shows the letter.'},
    {type:'num',c:'pix-grid',q:'A tiny picture is 6 pixels wide and 5 pixels tall. How many pixels are in it?',a:30,unit:'pixels',min:0,max:100,step:1,
      why:'There are 5 rows with 6 pixels in each row: 5 × 6 = 30.'},
    {c:'pix-code',q:'Bilal wants red, blue, green and yellow pixels. Is one bit for each pixel enough?',
      opts:[{t:'Yes, one bit can hold any colour',m:'m-pix-colour'},'No, each pixel needs more bits',{t:'No, as colours cannot be numbers',m:'m-pix-smooth'}],a:1,
      why:'One bit is only 0 or 1, so it gives two colours. Four colours need more bits for each pixel.'},
    {type:'num',c:'pix-text',q:'In one code A is 65, and each next letter is one higher. What number is stored for E?',a:69,min:0,max:200,step:1,
      why:'Count up from A: B is 66, C is 67, D is 68 and E is 69.'}
  ],

  recall:[
    {c:'bin-place',q:'Four lights worth 8, 4, 2 and 1 read 0011. What number is that?',
      opts:['3, adding the 2 and the 1',{t:'12, the left light is worth 1',m:'m-bin-place'},{t:'11, read it as an ordinary number',m:'m-bin-ten'}],a:0,
      why:'The lights worth 2 and 1 are on, so 2 + 1 = 3. The left light is worth the most, 8, not 1. And 0011 is not eleven: binary has places worth 2 and 1.'},
    {c:'srch-notthere',q:'Bolt looks for a card that is NOT in a row of 5 cards. How many cards must he flip before he can be sure it is missing?',
      opts:['All 5, or he may miss it',{t:'Only 3, then he can stop early',m:'m-srch-stopEarly'},{t:'Only 1, then he knows'}],a:0,
      why:'The card could be in any place, so Bolt must flip every card. Only after all 5 can he be sure it is missing.'},
    {c:'if-else',q:'The plan says: IF the lamp is dark THEN switch it on ELSE leave it. The lamp is bright. What runs?',
      opts:['Only the ELSE part',{t:'Both parts, one after the other',m:'m-if-both'},{t:'Only the THEN part'}],a:0,
      why:'The question “is the lamp dark?” is answered no, so only ELSE runs. Never both. The THEN part runs only when the answer is yes.'},
    {c:'loop-count',q:'Bolt runs: repeat 4 times [step, clap]. How many claps does he make in all?',
      opts:['4 claps, one each time round',{t:'2 claps, there are 2 blocks',m:'m-loop-countwrong'},{t:'1 clap, a loop runs once',m:'m-loop-once'}],a:0,
      why:'The number after repeat counts goes, not blocks. The step and clap run 4 times, so there are 4 claps. A loop does not run only once.'}
  ],

  gadget:{id:'pixel-specs',name:'Pixel Specs',line:'See the squares in everything. Kip’s mango is 9 pixels.'},

  next:{beats:[
    {who:'hana',face:'happy',say:'The tower is done, square by square. Look: a little tower with a clock on it.'},
    {who:'narrator',say:'Mina lifts the lid at last. Inside the parcel there is just one small card, with a line of capital letters on it.'},
    {who:'kip',face:'worry',say:'It says PHHW DW WKH FORFN WRZHU. Is that a sneeze?'},
    {who:'bolt',face:'happy',say:'Beep-boop. I tried to say it out loud. My speaker made a noise like a kettle.'},
    {who:'mina',face:'think',say:'It is not a word I know. Nobody is on my scoreboard for this one yet. It looks like a message in disguise.'}
  ],teaser:'A note in nonsense'}
});
})();
