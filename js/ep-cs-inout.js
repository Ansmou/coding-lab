/* Coding, World 1 "Bolt Wakes Up", chapter 5 (room 1.5): What Goes In, What Comes Out. Closes the Case of the Literal Robot.
   Input, output and process (0478 3.2, light). Toy: a sort board (Input / Output) with 8 things. */
(function(){
PL.word({id:'input',w:'input',say:'IN-put',room:'1.5',
  mean:'What goes into a computer, such as a press of a button, a sound or a picture. Bolt’s ear button is an input.',
  ex:'Kip spoke to Bolt, and the sound went in. That was the input.',
  root:'It means put in. Input is what you put in.',
  formal:'Input is data or signals sent into a computer. It usually comes from an input device such as a keyboard, mouse, microphone or camera.'});
PL.word({id:'output',w:'output',say:'OWT-put',room:'1.5',
  mean:'What comes out of a computer, such as a picture on a screen or a sound from a speaker.',
  ex:'Kip pressed the button, and the speaker played the output: a loud beep.',
  root:'It means put out. Output is what the computer puts out.',
  formal:'Output is data or results sent out from a computer. It usually goes through an output device such as a screen, speaker or printer.'});
PL.word({id:'process',w:'process',say:'PROH-ses',room:'1.5',
  mean:'What the computer does with the input to make the output. It is the middle part: input, process, output.',
  ex:'The blender does the process, said Kip. Mango goes in, and a smoothie comes out.',
  root:'It comes from a Latin word meaning to go forward. A process is a set of steps that goes on until the job is done.',
  formal:'A process is the set of operations a computer carries out on input data to produce output.'});

NEXT.concept({id:'io-input',name:'Input is what goes in',world:'steps',room:'1.5',
  sum:'An input device sends something into a computer, such as a sound, a picture or a press. A keyboard, a mouse, a microphone and a camera are inputs.',
  dinner:'Which parts of a phone or tablet send things in? Which show things out?',
  home:'Look around the room and find three things that send something in. Draw each one in an “In” column on paper.'});
NEXT.concept({id:'io-output',name:'Output is what comes out',world:'steps',room:'1.5',
  sum:'An output device shows or plays what a computer has made. A screen, a speaker and a printer are outputs.',
  dinner:'Why is a speaker an output and a microphone an input?',
  home:'Make a paper chart with the columns “In” and “Out”. Sort ten things that have a button or make a sound.'});
NEXT.concept({id:'io-process',name:'Process: the middle part',world:'steps',room:'1.5',
  sum:'The process is what a computer does with the input to make the output. Input goes in, the process happens in the middle, and output comes out.',
  dinner:'A blender takes in fruit and gives out a smoothie. What is the process?',
  home:'Play “machine”. A grown-up says a number, you double it and say the answer. Say which part was input, process and output.'});

NEXT.misc({id:'m-io-screenin',c:'io-output',
  kid:'A screen shows things, so it is an output. A touchscreen is both, because it also senses your finger.',
  parent:'Your child may think the screen sends information into the computer.',
  talk:'Ask: does the screen tell the computer something, or does the computer tell the screen something?'});
NEXT.misc({id:'m-io-cameraout',c:'io-input',
  kid:'It is easy to think a camera is an output, as pictures come out of it. A camera takes light in and sends it to the computer, so it is an input.',
  parent:'Your child may think a camera is an output because it makes pictures.',
  talk:'Ask: which way does the information travel, into the computer or out of it?'});
NEXT.misc({id:'m-io-thinks',c:'io-process',
  kid:'Lots of people think the machine understands what you mean. It does not. It follows steps on the input to make the output. That is the process.',
  parent:'Your child may think a computer understands things like a person does.',
  talk:'Ask: what steps could a calculator follow to turn 3 and 4 into 7?'});
NEXT.misc({id:'m-io-mouseanimal',c:'io-input',
  kid:'Picture your hand sliding a computer mouse, and the pointer following. This mouse is not an animal. It sends your movement in, so it is an input.',
  parent:'Your child may not connect the word “mouse” with the computer device.',
  talk:'Ask: what does the computer mouse send into the computer when you move it?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#f0c779" stroke="#8a5a2a" stroke-width="4"/><text x="50" y="62" font-size="26" font-weight="800" text-anchor="middle" fill="#5b3a17">'+txt+'</text></svg>';}

NEXT.episode({
  id:'cs-inout',title:'What Goes In, What Comes Out',world:'steps',room:'1.5',age:'8+',scene:'workshop',
  concepts:['io-input','io-output','io-process'],words:['input','output','process'],

  hook:[
    {who:'narrator',say:'Kip is still staring at Bolt’s tin head. He has stopped chewing his mango, which is very rare.'},
    {who:'kip',face:'think',say:'Well? Nobody answered me. When I say “forward”, where do my words GO?'},
    {who:'hana',face:'think',say:'Where do YOU think they go? Bolt, show us the button on the side of your head.'},
    {who:'bolt',face:'happy',say:'Beep-boop. This is my ear button. Under it is a tiny microphone. When the button is pressed, I listen. Doing exactly that.'},
    {who:'mina',face:'smug',say:'Easy. The words go IN. Then Bolt does something, and something comes OUT. I knew that. One point to me.'},
    {who:'kip',face:'worry',say:'In to WHAT? And out of what? Is a screen in or out? Is a camera? But why is it so hard?'},
    {who:'narrator',say:'Hana tips a tray onto the bench. Out slide a keyboard, a mouse, a microphone, a camera, a screen, a speaker and a printer. Last comes a tiny card that says Bolt’s beep.'},
    {who:'bolt',face:'wow',say:'Beep-boop. I am on the tray as a card. I did not know I could be a card.'},
    {who:'hana',face:'happy',say:'Some of these send things IN to a computer. Some bring things OUT of it. We will sort them. First, a guess about the camera.'}
  ],

  predict:{q:'A camera takes a picture. Does the picture go IN to the computer, or OUT of it?',c:'io-input',truth:'in',opts:[
    {k:'in',label:'IN to the computer',icon:icon('IN')},
    {k:'out',label:'OUT of the computer',icon:icon('OUT'),m:'m-io-cameraout'}]},

  toyTip:'Tap a thing, then tap the box it belongs in. A wrong box bounces it back with a clue.',

  toy:{type:'sort',prompt:'Does it send something IN, or bring something OUT?',
    bins:[{id:'in',label:'Input (goes in)'},{id:'out',label:'Output (comes out)'}],
    items:[
      {t:'Keyboard',bin:'in',hint:'You press its buttons, and the letters go into the computer.'},
      {t:'Mouse',bin:'in',hint:'A computer mouse is a device. It sends your hand’s movement in.',m:'m-io-mouseanimal'},
      {t:'Microphone',bin:'in',hint:'It takes your voice in.'},
      {t:'Camera',bin:'in',hint:'The picture travels INTO the computer.',m:'m-io-cameraout'},
      {t:'Screen',bin:'out',hint:'The computer shows its picture on the screen. The picture comes OUT.',m:'m-io-screenin'},
      {t:'Speaker',bin:'out',hint:'The computer plays its sound out of the speaker.'},
      {t:'Printer',bin:'out',hint:'The computer puts words and pictures out on paper.'},
      {t:'Bolt’s beep',bin:'out',hint:'The beep is a sound that comes out of Bolt.'}
    ]},

  reveal:[
    {who:'hana',face:'happy',say:function(E){var L=E.last||{},w=L.wrong||0;return (E.pred==='in'?'You guessed the picture goes IN to the computer. Right!':'You guessed the picture comes OUT. Fair guess, because pictures come from a camera. But follow the picture: it goes INTO the computer.')+' All 8 things are sorted'+(w?', after '+w+(w===1?' bounce.':' bounces.'):' with no bounces at all!');}},
    {who:'hana',face:'think',say:'Anything that sends something IN to a computer is an {{input}}. Four of our things are inputs: the keyboard, mouse, microphone and camera. And Bolt’s ear button!'},
    {who:'mina',face:'smug',say:'And what comes OUT is the {{output}}: the screen, the speaker, the printer and Bolt’s beep. I knew that. Two points.'},
    {who:'kip',face:'think',say:'But I put my eyes on the screen. So the screen is an input?'},
    {who:'hana',face:'think',say:'Who is showing the picture, you or the computer? The computer puts it OUT on the screen. A touchscreen is special: it shows pictures AND feels your finger, so it is both.'},
    {who:'mina',face:'happy',say:'The mouse is not an animal, Kip. It is a small device you slide with your hand. It sends your movement in, so it is an input.'},
    {who:'hana',face:'happy',say:'Now the middle part. What does the computer DO with the input, to make the output? That is the {{process}}. Input, process, output.'},
    {who:'kip',face:'cheer',say:'Like my smoothie! Mango goes IN. The blender does the process. A smoothie comes OUT!'},
    {who:'mina',face:'smug',say:'And the smoothie on your hoodie is also an output.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Kip speaks: input. I follow my steps: process. I walk: output. I do not understand what he MEANS. I only follow the steps. Doing exactly that.'},
    {who:'hana',face:'wow',say:'There it is. A computer never guesses. It takes the input and follows its steps to make the output.'}
  ],

  why:[
    {q:'But WHY is a screen an output?',a:'Because the computer makes the picture and the screen shows it to you. The picture comes out. Your eyes do not send anything into the computer.'},
    {q:'But WHY is a camera an input when pictures come out of it?',a:'Follow the picture. The camera takes light in and sends it to the computer. So it goes INTO the computer, and that makes the camera an input.'},
    {q:'But WHY does Bolt not just understand us?',a:'Because he is a machine. He follows the steps for each input, just as a blender spins its blades. He cannot know what we meant, only what we said.'}
  ],

  turn:[
    {type:'teach',c:'io-output',q:'Kip read on a sticky note: “A screen is an input, because you put your eyes on it.” Is the note right?',
      opts:['No, a screen is an output that shows things',{t:'Yes, your eyes put the picture into the computer',m:'m-io-screenin'},'No, it is neither, it just lights up the room'],a:0,
      hint:'Who makes the picture on a screen, Kip or the computer?',
      why:'The computer makes the picture and the screen shows it. The picture comes out, so a screen is an output. Looking at it sends nothing into the computer.'},
    {type:'fill',c:'io-process',q:'Input goes in, ___ happens in the middle, and output comes out.',
      bank:['process',{t:'understanding',m:'m-io-thinks'},'magic'],a:'process',
      why:'The middle part is the process: the steps the computer follows on the input. It does not understand, and it is not magic. It just follows steps.'},
    {c:'io-input',q:'A camera takes light in from the lane and sends a picture to the computer. What is a camera?',
      opts:['An input, as the picture goes into the computer',{t:'An output, because pictures come out of it',m:'m-io-cameraout'},'A process, because it makes the picture'],a:0,
      hint:'Follow the picture. Does it go into the computer or out of it?',
      why:'The picture travels into the computer, so the camera is an input. The tempting answer looks at where the picture is made. It should look at where it goes.'},
    {c:'io-input',q:'Mina slides a computer mouse across the bench, and the arrow on the screen moves. What is the mouse?',
      opts:['An input: it sends her movement to the computer',{t:'Not a computer part, because a mouse is an animal',m:'m-io-mouseanimal'},'An output, because it makes the arrow move'],a:0,
      why:'A computer mouse is a small device. It sends the movement of her hand into the computer, so it is an input. The screen shows the arrow, and the screen is the output.'},
    {type:'order',c:'io-process',q:'Put Bolt’s journey in order, from first to last.',items:['Input: Kip says “forward”','Process: Bolt follows his steps','Output: Bolt takes a step'],
      why:'First the words go in. Then the process follows the steps. Last, the output comes out as a step.'},
    {c:'io-process',q:'Kip says “go to the door”. What does the process part of Bolt do with those words?',
      opts:['Follows its steps, using those words',{t:'Works out what Kip really wants',m:'m-io-thinks'},'Sends the words back out the same'],a:0,
      why:'The process follows steps on the input to make the output. It does not understand or guess. That is why the steps must be exact.'},
    {c:'io-output',transfer:true,q:'A tablet screen shows a game and also feels your finger tap. What is it?',
      opts:['Both, as it shows a game and feels your tap',{t:'Only an input, because you tap it',m:'m-io-screenin'},'Only an output, because it is a screen'],a:0,
      why:'It shows pictures, which is output, and it feels your finger, which is input. A plain screen is only an output, but a touchscreen does both jobs.'}
  ],

  more:[
    {c:'io-input',q:'On a video call, the camera sends Aisha’s face into the computer. The screen shows Bilal’s face. Which one is the input here?',
      opts:['The camera, as it sends her face in',{t:'Neither, as a camera only gives pictures out',m:'m-io-cameraout'},'The screen, as it shows a face to her'],a:0,
      why:'Her face goes into the computer through the camera, so the camera is an input. The screen shows what comes out.'},
    {c:'io-output',q:'A quiz computer shows your score on a screen and gives a beep. Which of these are its outputs?',
      opts:[{t:'Only the beep, as the screen is an input',m:'m-io-screenin'},'Both the screen and the beeping sound','Only the screen, as sound cannot be output'],a:1,
      why:'The computer puts out both of them. The screen shows the score and the beep is played to you.'},
    {c:'io-process',q:'A photo app gets a picture, turns it black and white, then shows it. Which part is the process?',
      opts:['Showing the new picture on the screen',{t:'Knowing why you want it that way',m:'m-io-thinks'},'Turning the picture black and white'],a:2,
      why:'The process is the middle part: what the computer does to the input. It follows steps to change the picture, and it does not know why.'},
    {c:'io-input',q:'Which of these sends something INTO a computer?',
      opts:[{t:'A mouse that squeaks in a barn',m:'m-io-mouseanimal'},'A mouse you slide with your hand','A printer that prints a picture'],a:1,
      why:'A computer mouse sends the movement of your hand in, so it is an input. A barn mouse is an animal, and a printer is an output.'},
    {c:'io-output',q:'Aisha reads a message on a laptop screen. What job is the screen doing?',
      opts:[{t:'Taking the words in through her eyes',m:'m-io-screenin'},'Working out what the message means','Showing what the computer has made'],a:2,
      why:'A screen shows what comes out of the computer, so it is an output. Her eyes send nothing into the laptop.'},
    {c:'io-process',q:'Bilal says “lights on” to a computer lamp, and the light comes on. What did the computer do in the middle?',
      opts:['Followed its steps for those words',{t:'Understood that the room felt dark',m:'m-io-thinks'},'Nothing: the words lit the lamp alone'],a:0,
      why:'The words are the input and the light is the output. In the middle, the computer follows its steps. It does not understand how the room feels.'}
  ],

  recall:[
    {c:'alg-exact',q:'Mina tells a robot, “Pour the milk.” It pours it on the table, next to the glass. Why?',
      opts:['Her step did not say where',{t:'The robot should have worked out she meant the glass',m:'m-alg-guess'},'The robot likes a messy table'],a:0,
      why:'A robot does exactly what the steps say. “Pour the milk” does not say where, so the robot cannot guess the glass. The step must say where.'},
    {c:'seq-turn',q:'Bolt stands facing Mina, so she sees his eye lamp. He turns left. Whose left is that?',
      opts:['Bolt’s left, as he is turning',{t:'Mina’s left, because she is watching',m:'m-seq-myleft'},'The left of the room'],a:0,
      why:'Left and right belong to the one who is facing the way. Bolt turns to HIS left. Mina faces the other way, so her left is on the other side.'},
    {c:'bug-find',q:'A toy train follows its cards exactly, but it rolls into the wrong tunnel. What is most likely wrong?',
      opts:['One card has a bug in it',{t:'The train is broken and naughty',m:'m-bug-broken'},{t:'All the cards are wrong',m:'m-bug-allwrong'}],a:0,
      why:'The train followed the cards exactly. So the mistake is in the cards, most likely one wrong card. That is a bug. The train is not broken, and one bug does not make every card wrong.'},
    {c:'part-split',q:'Kip is getting ready for a picnic: food, a blanket and games. What is a good way to plan it?',
      opts:['One small job for each thing',{t:'Plan it all as one long list',m:'m-part-onebig'},{t:'Ask Bolt to guess what to pack',m:'m-alg-guess'}],a:0,
      why:'A big job is easier as small jobs: food, then the blanket, then games. One long list is hard to get right and hard to check, and Bolt cannot guess.'}
  ],

  gadget:{id:'in-out-funnel',name:'In-Out Funnel',line:'Mango in, smoothie out. Kip approves the process.'},

  next:{beats:[
    {who:'mina',face:'smug',say:'So here is the Case of the Literal Robot. Bolt was never broken. Everything went IN, and he followed it exactly. The mistake was in what we SAID.'},
    {who:'kip',face:'cheer',say:'The {{instruction}}s! We gave him a bad {{algorithm}}, and he did it perfectly. That is why the jam went on the outside!'},
    {who:'hana',face:'happy',say:'Case closed. Bolt is literal, not broken. Mina, write it on your scoreboard.'},
    {who:'mina',face:'smug',say:'Already done. I wrote it before you finished the sentence.'},
    {who:'narrator',say:'SPLASH! The workshop door bursts open, and a very wet gardener stands there, with a straw hat full of water.'},
    {who:'gulnar',say:'Tinker Hana! My sprinklers will NOT stop! Every flowerbed in the Clockwork Garden is turning into a pond!'},
    {who:'bolt',face:'worry',say:'Beep-boop. Splash. Doing exactly that.'},
    {who:'hana',face:'think',say:'Coats on, everyone. And Gulnar, what do your sprinklers do, exactly?'}
  ],teaser:'Sprinklers that will not stop'}
});
})();
