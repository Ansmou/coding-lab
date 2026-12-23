/* World 2 "The Clockwork Garden", chapter 10 (room 2.5): Follow the Arrows. Gulnar's sprinkler plan drawn as a flowchart.
   Canvas toy: a token follows the arrows. Start -> diamond "Is the soil dry?" -> Yes: Spray 1 minute -> back to the diamond.
   The OLD chart has no arrow for No (4 shapes, 3 arrows), so pressing No gets stuck and Stop is never reached.
   With "Add the No arrow" on (4 arrows), Yes, Yes, No sprays 2 minutes and reaches Stop; Yes, Yes, Yes, No sprays 3. */
(function(){
PL.word({id:'flowchart',w:'flowchart',say:'FLOH-chart',room:'2.5',
  mean:'A picture of an algorithm made of shapes joined by arrows. You follow the arrows from Start to Stop.',
  ex:'Hana drew the sprinkler flowchart on the workshop wall, and Kip followed the arrows with his finger.',
  root:'The steps flow along the arrows like water in a stream, and the picture is drawn as a chart.',
  formal:'A flowchart is a diagram that shows the steps of an algorithm using standard shapes joined by arrows. Ovals show start and stop, rectangles show processes, and diamonds show decisions.'});
PL.word({id:'decisionbox',w:'decision box',say:'dih-SIZH-un BOKS',room:'2.5',
  mean:'The diamond shape in a flowchart. It asks a yes or no question and has one arrow out for each answer.',
  ex:'The diamond asked “Is the soil dry?”, and Kip had to choose Yes or No.',
  root:'It is the place where the flowchart decides which way to go, so it is called a decision box.',
  formal:'A decision box is the diamond-shaped symbol in a flowchart. It holds a condition and has two exit arrows, one for yes and one for no.'});

NEXT.concept({id:'flow-symbols',name:'Flowchart shapes',world:'loops',room:'2.5',
  sum:'A flowchart uses shapes with jobs: ovals for Start and Stop, rectangles for steps, and diamonds for questions. Arrows join them.',
  dinner:'Which shape asks a question, and how many arrows leave it?',
  home:'Draw a flowchart for getting out of bed on paper. Use a Start oval, step rectangles, and a diamond asking “Is it raining?”.'});
NEXT.concept({id:'flow-trace',name:'Follow the arrows',world:'loops',room:'2.5',
  sum:'To trace a flowchart, start at Start and follow the arrows in one direction only. At a diamond, take the arrow that matches the answer.',
  dinner:'What do you do at a diamond when the answer is No?',
  home:'Put a coin on the Start of the flowchart you drew. Slide it along the arrows, and say aloud what happens at each diamond.'});
NEXT.concept({id:'flow-loopback',name:'Arrows that loop back',world:'loops',room:'2.5',
  sum:'An arrow can lead back to an earlier shape, which makes a loop. A loop needs a way out to Stop, or the chart never ends.',
  dinner:'What would happen if the arrow always went back, and the diamond had no No exit?',
  home:'Draw a flowchart with a loop back, such as “Is the cup full? No: pour more”. Add the Yes arrow that leads to Stop.'});

NEXT.misc({id:'m-flow-diamondDo',c:'flow-symbols',
  kid:'A diamond asks a yes or no question. It has two arrows out, one for Yes and one for No.',
  parent:'Your child may think a diamond is a step to carry out, not a question.',
  talk:'Ask: which shapes do things, and which shape asks a question?'});
NEXT.misc({id:'m-flow-anyway',c:'flow-trace',
  kid:'Picture a one-way street. An arrow shows one direction only, so follow it from the tail to the point.',
  parent:'Your child may think the arrows are just lines that join shapes.',
  talk:'Ask: what would a one-way street sign mean if you could drive either way?'});
NEXT.misc({id:'m-flow-noStop',c:'flow-loopback',
  kid:'Many people first think a flowchart needs no Stop. It does. Without a way out, the chart goes round forever, like the old sprinkler chart.',
  parent:'Your child may think a flowchart can end without a Stop, or that a loop can run with no way out.',
  talk:'Ask: where does the old sprinkler chart go when the soil is wet?'});
NEXT.misc({id:'m-flow-shapes',c:'flow-symbols',
  kid:'Lots of people think the shape does not matter. Each shape has a job: an oval starts or stops, a rectangle does a step, and a diamond asks a question.',
  parent:'Your child may think flowchart shapes are only for decoration.',
  talk:'Ask: why do you think a question gets its own special shape?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#cfeab0" stroke="#4f7a2e" stroke-width="4"/><text x="50" y="64" font-size="30" font-weight="800" text-anchor="middle" fill="#2f4d17">'+txt+'</text></svg>';}

NEXT.episode({
  id:'cs-flowcharts',title:'Follow the Arrows',world:'loops',room:'2.5',age:'8+',scene:'workshop',
  concepts:['flow-symbols','flow-trace','flow-loopback'],words:['flowchart','decisionbox'],

  hook:[
    {who:'narrator',say:'Back in the workshop, Hana props Gulnar’s chalk board on the bench. It shows four shapes joined by three arrows. The heading says <b>The Sprinkler Plan</b>.'},
    {who:'hana',face:'happy',say:'Gulnar drew her sprinkler’s plan as a picture, not as words. A picture of steps is easy to read, if you know where to begin. Where would you begin?'},
    {who:'kip',face:'think',say:'With the arrow nearest my mango. Wait. Why is one shape a diamond, when all the others are round or square? But WHY?'},
    {who:'mina',face:'smug',say:'Four shapes, three arrows. The top oval says Start. I counted everything first. Scoreboard, please.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Arrow found. Nobody said which end to begin at. Starting at the pointy end. Doing exactly that.'},
    {who:'hana',face:'think',say:'And what does the pointy end of an arrow tell you, Bolt? Hmm. We will come to that.'},
    {who:'hana',face:'happy',say:'The diamond has a question in it: “Is the soil dry?”. Before we follow the arrows, make a guess. What is the diamond’s job?'}
  ],

  predict:{q:'Gulnar’s chart has one diamond, with the words “Is the soil dry?”. What is the diamond’s job?',c:'flow-symbols',truth:'ask',opts:[
    {k:'ask',label:'It asks a question',icon:icon('ASK')},
    {k:'job',label:'It does a job, like spraying',icon:icon('DO'),m:'m-flow-diamondDo'},
    {k:'end',label:'It ends the chart',icon:icon('END')}]},

  toyTip:'The chart starts by itself. At the diamond, press YES or NO. The old chart has no arrow for No. Switch on Add the No arrow to give it one.',

  toy:function(api){
    var S=api.state;
    var SPEED=380;                              /* pixels per second along an arrow */
    var CHALK='#fff6dc',DIM='#8fb3a2',RED='#ff9a8a',GOLD='#ffd23f';
    var PATH={start:[[120,56],[120,98]],yes:[[206,150],[302,150]],back:[[360,121],[360,80],[160,80],[160,122]],no:[[120,202],[120,264]]};
    function plen(p){var L=0;for(var i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return L;}
    function along(p,d){
      for(var i=1;i<p.length;i++){
        var l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);
        if(d<=l||i===p.length-1){var f=l?Math.min(1,d/l):1;return [p[i-1][0]+(p[i][0]-p[i-1][0])*f,p[i-1][1]+(p[i][1]-p[i-1][1])*f];}
        d-=l;
      }
      return p[p.length-1];
    }
    S.exit=false;S.clock=0;
    function reset(){
      S.at='start';S.mv=null;S.queue=[];S.pause=.5;S.sprays=0;S.stuck=false;S.done=false;S.pos=[120,56];
      S.msg='Follow the arrows, starting at Start.';
    }
    reset();

    function go(key,to){
      var p=[S.pos].concat(PATH[key]);
      S.mv={pts:p,to:to,d:0,len:plen(p),key:key};
    }
    function advance(){
      if(S.at==='start')go('start','q');
      else if(S.at==='spray')go('back','q');
    }
    function arrive(to){
      var p=S.mv.pts;S.pos=p[p.length-1];S.at=to;S.mv=null;
      if(to==='q'){
        S.msg='Is the soil dry? Press YES or NO.';
        if(S.queue.length){var w=S.queue.shift();if(w==='yes')yes();else no();}
      }
      else if(to==='spray'){S.sprays++;S.pause=.7;S.msg='Spray 1 minute. Then follow the arrow back.';if(window.SFX&&SFX.pop)SFX.pop();}
      else if(to==='stop'){
        S.done=true;S.msg='Stop! The chart ended after '+S.sprays+(S.sprays===1?' spray.':' sprays.');
        if(window.SFX&&SFX.ding)SFX.ding();
        api.ran({reached:true,sprays:S.sprays,exit:true});
        api.say('The chart reached Stop after '+S.sprays+(S.sprays===1?' minute':' minutes')+' of spraying.','hana');
      }
    }
    function busy(){return !!S.mv||S.pause>0||S.at!=='q';}
    function yes(){
      if(S.done)return;
      if(busy()){if(S.queue.length<3)S.queue.push('yes');return;}
      S.stuck=false;S.msg='YES. Follow the Yes arrow.';go('yes','spray');
    }
    function no(){
      if(S.done)return;
      if(busy()){if(S.queue.length<3)S.queue.push('no');return;}
      if(S.exit){S.msg='NO. Follow the No arrow.';go('no','stop');}
      else{
        S.stuck=true;S.msg='There is no arrow for No! The chart is stuck.';
        if(window.SFX&&SFX.thud)SFX.thud();
        api.ran({reached:false,sprays:S.sprays,exit:false});
        api.say('There is no arrow for No. The chart is stuck, and Stop can never be reached.','hana');
      }
    }

    api.button('YES ✔',yes,'go big');
    api.button('NO ✖',no);
    api.toggle('Add the No arrow',function(on){S.exit=on;reset();});
    api.button('↺ Start again',function(){reset();});

    api.onTick(function(dt){
      S.clock+=dt;
      if(S.mv){
        S.mv.d+=SPEED*dt;
        if(S.mv.d>=S.mv.len)arrive(S.mv.to);
      }else if(S.pause>0){
        S.pause-=dt;
        if(S.pause<=0){S.pause=0;advance();}
      }
    });

    /* ---------- drawing ---------- */
    function bg(){
      rr2(4,4,512,332,14);ctx.fillStyle='#2f5d4a';ctx.fill();ctx.strokeStyle='#a9763f';ctx.lineWidth=8;ctx.stroke();
    }
    function oval(cx,cy,col,dim){
      ctx.beginPath();ctx.ellipse(cx,cy,52,19,0,0,Math.PI*2);ctx.strokeStyle=col;ctx.lineWidth=3;ctx.stroke();
    }
    function polyArrow(pts,col,dash){
      for(var i=1;i<pts.length-1;i++)line2(pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],col,3,dash);
      var n=pts.length;arrow(pts[n-2][0],pts[n-2][1],pts[n-1][0],pts[n-1][1],col,3);
    }
    api.onDraw(function(){
      bg();
      txt('Gulnar’s sprinkler chart',370,34,20,CHALK,'center','800');
      txt(S.exit?'New chart: No goes to Stop':'Old chart: No has no arrow',370,58,17,S.exit?GOLD:RED,'center','800');
      /* shapes */
      var stopDim=!S.exit&&!S.done;
      oval(120,36,CHALK);txt('Start',120,43,19,CHALK,'center','800');
      oval(120,285,stopDim?DIM:CHALK);txt('Stop',120,292,19,stopDim?DIM:CHALK,'center','800');
      var waitQ=(S.at==='q'&&!S.mv&&S.pause<=0&&!S.done);
      ctx.beginPath();ctx.moveTo(36,150);ctx.lineTo(120,100);ctx.lineTo(204,150);ctx.lineTo(120,200);ctx.closePath();
      ctx.strokeStyle=waitQ?GOLD:CHALK;ctx.lineWidth=waitQ?4+1.5*Math.sin(S.clock*6):3;ctx.stroke();
      txt('Is the soil',120,146,17,CHALK,'center','800');txt('dry?',120,168,17,CHALK,'center','800');
      rr2(304,123,112,54,8);ctx.strokeStyle=(S.at==='spray'&&!S.mv)?GOLD:CHALK;ctx.lineWidth=3;ctx.stroke();
      txt('Spray',360,146,17,CHALK,'center','800');txt('1 minute',360,167,17,CHALK,'center','800');
      /* arrows */
      polyArrow(PATH.start,CHALK);
      polyArrow(PATH.yes,CHALK);txt('Yes',254,138,18,CHALK,'center','800');
      polyArrow(PATH.back,CHALK);txt('Loop back',260,72,17,CHALK,'center','800');
      if(S.exit){polyArrow(PATH.no,CHALK);txt('No',148,238,18,CHALK,'center','800');}
      else{line2(120,202,120,228,RED,3,[6,5]);txt('No?',150,224,18,RED,'center','800');}
      /* spray drops */
      if(S.at==='spray'&&!S.mv){
        for(var i=0;i<5;i++){var ph=(S.clock*2+i*.2)%1;circ(330+i*17,118-ph*22,3,'#8fd3f4');}
      }
      /* the token */
      var tp=S.mv?along(S.mv.pts,S.mv.d):S.pos;
      var sx=(S.stuck?Math.sin(S.clock*40)*3:0);
      circ(tp[0]+sx,tp[1],11,GOLD,'#a9763f',3);
      /* messages */
      txt('Sprayed: '+S.sprays+(S.sprays===1?' minute':' minutes'),238,234,20,GOLD,'left','800');
      ctx.font='800 19px Quicksand, sans-serif';ctx.fillStyle=S.stuck?RED:CHALK;ctx.textAlign='left';
      wrap(S.msg,238,262,268,22);
    });
    api.cleanup=function(){};
  },

  reveal:[
    {who:'hana',face:'happy',say:function(E){
      var L=E.last||{};
      var g=E.pred==='ask'?'You said the diamond asks a question. Yes! It asks “Is the soil dry?”, and it has one arrow out for each answer.':E.pred==='job'?'You said the diamond does a job. The job, Spray 1 minute, is in the box. The diamond only asks a question, and then the chart chooses an arrow.':'You said the diamond ends the chart. Ending is for the ovals, Start and Stop. The diamond only asks a question, and the chart goes on.';
      if(L.reached)g+=' Your trace reached Stop after '+L.sprays+(L.sprays===1?' spray.':' sprays.');
      else if(L.reached===false)g+=' Your trace got stuck at the diamond. We will see why.';
      return g;
    }},
    {who:'hana',face:'think',say:'A {{flowchart}} is a picture of an {{algorithm}}. Each shape is a step, and the arrows show which step comes next. You start at Start and follow the arrows until you reach Stop.'},
    {who:'hana',face:'happy',say:'The shapes have jobs. An oval is Start or Stop. A rectangle is a step to do, like “Spray 1 minute”. A diamond asks a yes or no question. It is a {{decisionbox}}.'},
    {who:'kip',face:'think',say:'But WHY does the question get its own shape? Why not a rectangle, like the spray?'},
    {who:'hana',face:'smug',say:'A step has one way out. And how many ways out does a yes or no question have?'},
    {who:'kip',face:'cheer',say:'Two! Yes and no. So it needs two arrows, and a special shape to warn you. Clever. Can I have a mango for that?'},
    {who:'hana',face:'happy',say:'Now the arrows. An arrow goes one way only, from its tail to its point. Bolt, which end do we start at?'},
    {who:'bolt',face:'happy',say:'Beep-boop. The tail end. Following the arrow to the pointy end. Doing exactly that. Please do not ask me to go backwards.'},
    {who:'kip',face:'worry',say:'I tried backwards with the Arrow Chalk. I ended up back at Start, and very confused.'},
    {who:'hana',face:'think',say:'Look at the arrow after “Spray 1 minute”. It points back to the diamond, so the chart asks the question again. An arrow that goes back makes a {{loop}}.'},
    {who:'hana',face:'happy',say:'The diamond holds a {{condition}}, a yes or no question. Each time round, the chart asks it again and takes the arrow that matches the answer.'},
    {who:'mina',face:'think',say:'The old chart has four shapes, but only three arrows. The diamond has a Yes arrow. Where is the No arrow?'},
    {who:'hana',face:'think',say:'Press NO on the old chart. The chart is stuck. Only the Yes arrow leads on, and it loops back. Nothing leads to Stop, so the sprinkler can only go round and round.'},
    {who:'kip',face:'worry',say:'So that is why the garden floods. It never reaches Stop!'},
    {who:'hana',face:'happy',say:'Now switch on Add the No arrow, and press YES, YES, then NO. The chart sprays 2 minutes, takes the No arrow, and reaches Stop.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Yes, yes, no. Two sprays. Stop. Doing exactly that. It is a very tidy chart now.'},
    {who:'hana',face:'think',say:'Here is a chart you can picture. “Is there mango left?” If Yes, eat one piece and go back and ask again. If No, go to Stop. What does Kip do?'},
    {who:'kip',face:'cheer',say:'I eat, ask, eat, ask, eat, ask... until the bag is empty. Then Stop. And a very sad face.'},
    {who:'mina',face:'smug',say:'A loop needs a way out. I will write that on the scoreboard, in big letters.'}
  ],

  why:[
    {q:'But WHY do arrows go only one way?',a:'A flowchart shows which step comes first, then next. If you could follow an arrow either way, you could not tell the order. Follow it from the tail to the point.'},
    {q:'But WHY does the diamond have two arrows out?',a:'A yes or no question has two answers, so the chart needs a way for each one. A step like a spray has only one way out.'},
    {q:'But WHY does a flowchart need a Stop?',a:'Stop is the way out. Without it a loop can go round for ever, like the old sprinkler chart. Every answer needs an arrow that leads somewhere.'},
    {q:'But WHY are there different shapes?',a:'The shape tells you the job before you read the words. An oval starts or stops, a rectangle does a step, and a diamond asks a question.'}
  ],

  turn:[
    {type:'teach',c:'flow-symbols',q:'Bolt says: “The diamond means do something, so I will spray when I reach it.” What do we tell him?',
      opts:['A diamond asks a question',{t:'Yes, a diamond is a job to do',m:'m-flow-diamondDo'},{t:'Spraying goes in an oval',m:'m-flow-shapes'}],a:0,
      why:'A diamond asks a yes or no question, and the chart follows the matching arrow. The job, spraying, goes in a rectangle. The tempting answer mixes up the two.'},
    {type:'order',c:'flow-trace',q:'Mina’s tea chart has a loop. The kettle is cold the first time, then hot. Put what the chart does after Start in order.',
      items:['Ask: Is the kettle hot? (No)','Wait 1 minute','Ask again: Is the kettle hot? (Yes)','Pour the tea','Stop'],
      why:'Follow the arrows. The first answer is No, so the chart waits and loops back to ask again. The second answer is Yes, so it pours the tea and stops.'},
    {c:'flow-trace',q:'An arrow points from “Pour the tea” to “Stop”. How do you follow it?',
      opts:['From “Pour the tea” to “Stop”',{t:'Either way, it is just a line',m:'m-flow-anyway'},'From “Stop” back to “Pour the tea”'],a:0,
      why:'An arrow shows one direction only, from its tail to its point. Going from Stop back to Pour the tea is against the arrow, like going the wrong way down a one-way street.'},
    {type:'num',c:'flow-loopback',q:'Use the chart with a No arrow, 1 minute a spray. You answer Yes, Yes, Yes, then No. How many minutes does it spray?',a:3,unit:'minutes',min:0,max:8,step:1,
      wrong:{'4':'m-flow-diamondDo'},
      why:'Each Yes goes to Spray once, so 3 Yeses make 3 minutes. The No goes to Stop. The 4 counts the diamond as a spray, but a diamond only asks a question.'},
    {c:'flow-loopback',q:'A chart has a loop back arrow. Its diamond has a Yes arrow but no No arrow. What happens when the answer is No?',
      opts:['It is stuck, and never reaches Stop',{t:'It stops by itself, so no Stop is needed',m:'m-flow-noStop'},'It goes back round one more time'],a:0,
      why:'With no arrow for No, nothing leads out of the loop, so the chart cannot reach Stop. A chart does not stop by itself. Every answer needs an arrow.'},
    {type:'fill',c:'flow-symbols',q:'In a flowchart, a question goes inside a ___, with two arrows out.',bank:['diamond','oval',{t:'any shape',m:'m-flow-shapes'}],a:'diamond',
      why:'Each shape has a job. A diamond asks a yes or no question, an oval starts or stops, and a rectangle does a step. The shape tells you the job.'}
  ],

  more:[
    {c:'flow-symbols',q:'Gulnar wants “Fill the can” in her flowchart. Which shape should hold it?',
      opts:[{t:'A diamond, as it is something to do',m:'m-flow-diamondDo'},'An oval, as it starts or stops a chart','A rectangle, because filling is a step to do'],a:2,
      why:'A rectangle holds a step to do. A diamond asks a question, and an oval is for Start or Stop.'},
    {c:'flow-symbols',q:'Which of these belongs inside a diamond?',
      opts:['Is the can empty?',{t:'Pour in the water',m:'m-flow-diamondDo'},'Stop, all is done'],a:0,
      why:'A diamond asks a yes or no question. Pouring is a step, and Stop goes in an oval.'},
    {c:'flow-trace',q:'A chart asks “Is the cup dirty?”. Yes leads to Wash, then Stop. No leads to Stop. The cup is clean. What happens?',
      opts:['It washes the cup and then stops','It goes to Stop without washing the cup',{t:'It goes back along an arrow to Start',m:'m-flow-anyway'}],a:1,
      why:'The answer is No, so follow the No arrow. It leads to Stop, and arrows are never followed backwards.'},
    {type:'num',c:'flow-trace',q:'Start, then Clap, then Clap, then ask “Again?”. Yes goes back to the first Clap. No goes to Stop. You answer Yes once, then No. How many claps?',a:4,unit:'claps',min:0,max:12,step:1,
      why:'Two claps the first time. Yes sends you back for two more. Then No leads to Stop: 4 claps.'},
    {type:'num',c:'flow-loopback',q:'A chart asks “Is the bucket full?”. No leads to Pour 1 cup, then back to the question. Yes leads to Stop. The answers are No 5 times, then Yes. How many cups?',a:5,unit:'cups',min:0,max:12,step:1,
      why:'Each No pours one cup and loops back. After 5 cups the answer is Yes, so the chart stops.'},
    {c:'flow-loopback',q:'A chart has an arrow that loops back. What does it need so that it can finish?',
      opts:[{t:'Nothing more, as it will stop by itself',m:'m-flow-noStop'},'A second arrow that loops back as well','A way out of the loop that leads to Stop'],a:2,
      why:'Without a way out to Stop, the chart can go round for ever. It will not stop by itself.'}
  ],

  recall:[
    {c:'bool-and',q:'Bolt’s toy cupboard opens only if the red button is pressed AND the blue button is pressed. Only red is pressed. What happens?',
      opts:['It stays shut',{t:'It opens: one button is enough',m:'m-bool-andOne'},'It opens after a short wait'],a:0,
      why:'AND needs both. One button is not enough, so the cupboard stays shut. It would open only when red and blue are both pressed.'},
    {c:'if-sensor',q:'A bakery door opens when someone stands near it. How does the door’s program know to open?',
      opts:['A sensor helps it answer yes or no',{t:'It guesses if someone is coming',m:'m-if-guess'},{t:'It runs both choices at once',m:'m-if-both'}],a:0,
      why:'A sensor takes a reading. The question “Is someone near?” turns it into yes or no. The program never guesses, and an IF takes one path, not both.'},
    {c:'loop-count',q:'Gulnar’s plan says: repeat 4 times [ water, wave ]. How many commands does the sprinkler carry out in all?',
      opts:['8 commands',{t:'4 commands in all',m:'m-loop-countwrong'},{t:'2 commands in all',m:'m-loop-once'}],a:0,
      why:'Two commands inside, done 4 times: 2 × 4 = 8. The 4 counts goes, not commands, and the loop does not stop after one go.'},
    {c:'io-input',q:'A camera on Bolt’s head sends pictures in to his brain. Is the camera an input or an output?',
      opts:['An input, it sends pictures in',{t:'An output, it makes pictures',m:'m-io-cameraout'},'Neither of them, it is a gadget'],a:0,
      why:'An input is what goes in to the machine. The camera sends pictures in, so it is an input. A screen is the one that shows pictures out.'}
  ],

  gadget:{id:'arrow-chalk',name:'Arrow Chalk',line:'Draws arrows that only go one way. Kip tried backwards.'},

  next:{beats:[
    {who:'narrator',say:'Hana rubs a chalk-dusty thumb on her apron. The new chart sits on the bench: a Start, a question, a Spray, and a No arrow that leads to Stop.'},
    {who:'kip',face:'think',say:'The sprinkler asks “Is the soil dry?” each time round. If yes, it sprays. If no, it stops. That is not “repeat for ever” at all.'},
    {who:'mina',face:'smug',say:'The loop is the same, but now the question decides when it ends. I spotted that before the chalk dried.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Asking the question each time. Doing exactly that. Please give me a soil sensor.'},
    {who:'kip',face:'cheer',say:'So it needs to keep spraying ONLY WHILE the soil is dry!'},
    {who:'hana',face:'think',say:'A loop with a question in it. Hmm. Is there a name for that?'}
  ],teaser:'A loop with a question'}
});
})();
