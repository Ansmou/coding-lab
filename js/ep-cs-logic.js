/* World 2 "The Clockwork Garden", chapter 9 (room 2.4): AND, OR, NOT. The garden gate opens only when the lever is UP AND the bell has rung.
   Canvas toy: two switches, a rule (1 AND, 2 OR, 3 NOT), one lamp and a truth table that fills in row by row.
   AND lights the lamp in 1 of 4 rows, OR in 3 of 4, NOT in 1 of 2 (one switch, two rows). */
(function(){
PL.word({id:'boolean',w:'boolean',say:'BOO-lee-un',room:'2.4',
  mean:'An answer that can only be true or false, yes or no, on or off.',
  ex:'Mina’s riddle had a boolean answer: the lamp is either on or off.',
  root:'It is named after George Boole, a teacher who lived over 150 years ago. He wrote about logic using true and false.',
  formal:'Boolean describes data that has only two possible values, true or false. Boolean logic combines true and false values using AND, OR and NOT.'});
PL.word({id:'truthtable',w:'truth table',say:'TROOTH TAY-bul',room:'2.4',
  mean:'A table that lists every way the switches can be set. It shows whether the lamp is on for each one.',
  ex:'Kip filled in the truth table: both switches up gave a lit lamp for AND.',
  root:'It shows what is true and what is false for every choice, so it is called a truth table.',
  formal:'A truth table lists all the possible combinations of inputs to a logic expression or gate. It shows the output for each combination.'});
PL.word({id:'logicgate',w:'logic gate',say:'LOJ-ik GAYT',room:'2.4',
  mean:'A tiny part inside a computer that takes on or off signals and gives one on or off answer. AND, OR and NOT are logic gates.',
  ex:'Gulnar’s garden gate works like an AND gate: it opens only if the lever is up and the bell has rung.',
  root:'A gate lets something through or stops it. A logic gate lets a signal through only when its rule is met.',
  formal:'A logic gate is an electronic circuit that takes one or more inputs, each on or off. It gives one output, on or off, following a rule such as AND, OR or NOT.'});

NEXT.concept({id:'bool-and',name:'AND: both must be on',world:'loops',room:'2.4',
  sum:'AND is true only when both switches are on. A truth table for two switches has 4 rows, and AND lights the lamp in only 1 of them.',
  dinner:'The garden gate opens only if the lever is up AND the bell has rung. When does it stay shut?',
  home:'Play a game. Say “Stand up IF you are wearing socks AND holding a pencil”. See who stands up and who stays down.'});
NEXT.concept({id:'bool-or',name:'OR: at least one',world:'loops',room:'2.4',
  sum:'OR is true when at least one switch is on, and also when both are on. The lamp lights in 3 of the 4 rows. It is off only when both are off.',
  dinner:'The fountain runs if the morning switch OR the evening switch is on. What happens if both are on?',
  home:'Draw a table with four rows on paper. Fill it in for “I eat toast OR I eat cereal”, with every mix of yes and no.'});
NEXT.concept({id:'bool-not',name:'NOT: flip the answer',world:'loops',room:'2.4',
  sum:'NOT flips one answer: on becomes off, and off becomes on. The night lamp is on when it is NOT daylight.',
  dinner:'What is the NOT of “the door is shut”? Can you say it in your own words?',
  home:'A friend says a fact, such as “the window is open”. You say the NOT version. Take turns for one minute.'});

NEXT.misc({id:'m-bool-orBothNo',c:'bool-or',
  kid:'OR needs at least one, so with both on it is still true. OR is false only when both are off.',
  parent:'Your child may think OR means one or the other, but not both.',
  talk:'Ask: if the fountain has a morning switch and an evening switch, and both are on, does the fountain run?'});
NEXT.misc({id:'m-bool-andOne',c:'bool-and',
  kid:'Picture two switches with only one of them on. AND stays off. AND needs both.',
  parent:'Your child may think AND is true when just one of the switches is on.',
  talk:'Ask: the gate needs the lever up AND the bell rung. Will it open with only the bell rung?'});
NEXT.misc({id:'m-bool-notTwice',c:'bool-not',
  kid:'It is easy to think NOT works on two switches. NOT works on only one. It flips that one answer.',
  parent:'Your child may think NOT combines two inputs like AND and OR.',
  talk:'Ask: how many switches does the night lamp use, and what does NOT do to it?'});
NEXT.misc({id:'m-bool-rows',c:'bool-and',
  kid:'Lots of people think a truth table has two rows. With two switches there are four ways to set them, so there are four rows.',
  parent:'Your child may count only “on” and “off” and miss the mixed rows.',
  talk:'Ask: with two switches, can you list all four ways to set them: off-off, off-on, on-off and on-on?'});

function icon(txt){return '<svg viewBox="0 0 100 100"><rect x="12" y="20" width="76" height="64" rx="12" fill="#cfeab0" stroke="#4f7a2e" stroke-width="4"/><text x="50" y="64" font-size="30" font-weight="800" text-anchor="middle" fill="#2f4d17">'+txt+'</text></svg>';}

NEXT.episode({
  id:'cs-logic',title:'AND, OR, NOT',world:'loops',room:'2.4',age:'10+',scene:'gate',
  concepts:['bool-and','bool-or','bool-not'],words:['boolean','truthtable','logicgate'],

  hook:[
    {who:'narrator',say:'Gulnar hurries off to switch off a sprinkler, so the team stays at her tall gate. Beside it are a brass lever, a handle you push up or down, and a small bell on a string.'},
    {who:'narrator',say:'Kip reads the little sign out loud: <b>This gate opens only when the lever is UP and the bell has rung.</b>'},
    {who:'kip',face:'cheer',say:'Easy! I push the lever up. There! The gate opens. ... Why is it still shut? But WHY? I will think about it with a mango.'},
    {who:'kip',face:'worry',say:'Then I try the bell alone. Ding! Lever down. ... Shut again. This gate is very picky, and I did not even bring a present.'},
    {who:'mina',face:'smug',say:'Two things must be true, not one. Lever up AND bell rung. I spotted that before you touched the lever. Scoreboard, please.'},
    {who:'hana',face:'think',say:'And if only one of the two is true, Kip? What do you think the gate does?'},
    {who:'bolt',face:'happy',say:'Beep-boop. Lever: down. Bell: quiet. Nobody told me to do anything. Doing exactly nothing. Beep.'},
    {who:'hana',face:'happy',say:'Good news, Bolt. We will ring it soon. First, let us see the gate’s tiny brain. I made a box with two switches and one lamp.'},
    {who:'hana',face:'happy',say:'Switch A is the lever, switch B is the bell, and the lamp is the gate. The rule is “A AND B”. Make a guess before you flip anything.'}
  ],

  predict:{q:'The rule is “A AND B”. Two switches can be set in 4 ways. In how many of those ways does the lamp light?',c:'bool-and',truth:'one',opts:[
    {k:'one',label:'1 way',icon:icon('1')},
    {k:'three',label:'3 ways',icon:icon('3'),m:'m-bool-andOne'},
    {k:'two',label:'2 ways',icon:icon('2')}]},

  toyTip:'Flip switch A and switch B to light the lamp. Press Fill the table to see all the rows. Then change the Rule: 1 is AND, 2 is OR, 3 is NOT.',

  toy:function(api){
    var S=api.state;
    var NAMES=['AND','OR','NOT'];
    var DUR=1.2;                               /* seconds the lamp shows each row while the table fills in */
    var INK='#2f4d17',INK2='#4a6a30',ON='#f2b01e',OFFC='#b8c2b0';
    S.rule=1;S.a=0;S.b=0;S.rows={};S.fired={};S.run=false;S.t=0;S.clock=0;S.seen={};

    function lamp(rule,a,b){return rule===1?(a&&b):(rule===2?(a||b):!a);}
    function seq(rule){return rule===3?[[0,0],[1,0]]:[[0,0],[0,1],[1,0],[1,1]];}
    function key(rule,a,b){return rule===3?''+a:''+a+b;}
    function litCount(rule){var n=0;seq(rule).forEach(function(r){if(lamp(rule,r[0],r[1]))n++;});return n;}
    function cur(){
      if(S.run){var q=seq(S.rule),i=Math.min(q.length-1,Math.floor(S.t/DUR));return {a:q[i][0],b:q[i][1]};}
      return {a:S.a,b:S.b};
    }
    function complete(){return seq(S.rule).every(function(r){return S.rows[key(S.rule,r[0],r[1])];});}
    function wipe(){S.rows={};S.fired={};S.run=false;S.t=0;}
    function nudge(){
      if(!S.seen[2])return ' Next, try Rule 2.';
      if(!S.seen[3])return ' Now try Rule 3.';
      return '';
    }

    api.stepper('Rule: 1 AND, 2 OR, 3 NOT',1,3,1,function(v){S.rule=v;wipe();});
    api.toggle('Switch A',function(on){S.a=on?1:0;S.run=false;});
    api.toggle('Switch B',function(on){S.b=on?1:0;S.run=false;});
    api.button('Fill the table ▶',function(){S.rows={};S.fired={};S.run=true;S.t=0;},'go big');

    function finish(){
      var r=S.rule,n=litCount(r),tot=seq(r).length;
      S.seen[r]=1;S.fired[r]=1;
      if(window.SFX&&SFX.ding)SFX.ding();
      api.ran({rule:NAMES[r-1],lit:n,rows:tot});
      api.say(NAMES[r-1]+': the lamp lights in '+n+' of '+tot+' rows.'+nudge(),'hana');
    }

    api.onTick(function(dt){
      S.clock+=dt;
      if(S.run){
        S.t+=dt;
        var tot=seq(S.rule).length;
        if(S.t>=tot*DUR){S.run=false;S.t=0;}
      }
      var c=cur();
      var k=key(S.rule,c.a,c.b);
      if(!S.rows[k]){S.rows[k]=1;if(window.SFX&&SFX.pop&&lamp(S.rule,c.a,c.b))SFX.pop();}
      if(complete()&&!S.fired[S.rule])finish();
    });

    /* ---------- drawing ---------- */
    function bg(){
      var g=ctx.createLinearGradient(0,0,0,340);g.addColorStop(0,'#eef6df');g.addColorStop(1,'#dcebc4');
      ctx.fillStyle=g;ctx.fillRect(0,0,520,340);
    }
    function wire(pts,on){
      ctx.strokeStyle=on?ON:OFFC;ctx.lineWidth=5;ctx.lineJoin='round';ctx.lineCap='round';
      ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);ctx.stroke();
    }
    function sw(x,y,on,label,faded){
      ctx.save();if(faded)ctx.globalAlpha=.35;
      rr2(x,y-15,62,30,15);ctx.fillStyle=on?'#7fc26a':'#cfd6c6';ctx.fill();ctx.strokeStyle='#4f7a2e';ctx.lineWidth=3;ctx.stroke();
      circ(on?x+47:x+15,y,11,'#fffdf6','#4f7a2e',3);
      txt(label,x-12,y+7,22,INK,'center','800');
      ctx.restore();
    }
    function bulb(x,y,on){
      if(on){
        ctx.save();ctx.globalAlpha=.25+.12*Math.sin(S.clock*6);circ(x,y,44,ON);ctx.restore();
        for(var i=0;i<8;i++){var an=i*Math.PI/4+.4;line2(x+Math.cos(an)*34,y+Math.sin(an)*34,x+Math.cos(an)*44,y+Math.sin(an)*44,ON,4);}
      }
      circ(x,y,26,on?'#ffe27a':'#e3e6dc','#8a7a3a',3);
      rr2(x-11,y+24,22,12,3);ctx.fillStyle='#8d9cab';ctx.fill();
    }
    function cell(s,x,y,col){txt(s,x,y,19,col||INK,'center','800');}

    api.onDraw(function(){
      bg();
      var r=S.rule,c=cur(),a=c.a,b=c.b,L=!!lamp(r,a,b),rows=seq(r),notMode=(r===3);
      txt('Rule: '+NAMES[r-1],150,32,26,INK,'center','800');
      var sub=r===1?'Lamp is on when A AND B are on':(r===2?'On when A OR B is on, or both':'Lamp is on when A is off');
      txt(sub,150,58,17,INK2,'center','800');
      /* switches and wires */
      sw(50,122,!!a,'A',false);
      sw(50,206,!!b,'B',notMode);
      wire([[112,122],[130,122],[130,150],[150,150]],!!a);
      if(!notMode)wire([[112,206],[130,206],[130,174],[150,174]],!!b);
      rr2(150,134,64,56,10);ctx.fillStyle='#fffdf6';ctx.fill();ctx.strokeStyle='#4f7a2e';ctx.lineWidth=3;ctx.stroke();
      txt(NAMES[r-1],182,168,22,INK,'center','800');
      wire([[214,162],[236,162]],L);
      bulb(266,150,L);
      txt(L?'ON':'OFF',266,226,22,L?'#b87a10':INK2,'center','800');
      if(notMode)txt('B is not used',150,250,17,INK2,'center','800');
      /* status lines */
      var st='A '+(a?'on':'off')+(notMode?'':', B '+(b?'on':'off'))+': lamp '+(L?'ON':'OFF');
      txt(st,150,296,19,INK,'center','800');
      /* truth table */
      txt('Truth table',410,32,22,INK,'center','800');
      panel(310,44,200,248,'rgba(255,253,246,.95)','#a9c48e');
      cell('A',345,72,INK2);cell(notMode?'':'B',410,72,INK2);cell('Lamp',475,72,INK2);
      var curKey=key(r,a,b);
      for(var i=0;i<rows.length;i++){
        var ra=rows[i][0],rb=rows[i][1],k=key(r,ra,rb),y=108+i*44;
        if(k===curKey){rr2(318,y-22,184,36,8);ctx.fillStyle='rgba(255,210,63,.45)';ctx.fill();}
        if(S.rows[k]){
          var lit=!!lamp(r,ra,rb);
          cell(ra?'on':'off',345,y+3);cell(notMode?'-':(rb?'on':'off'),410,y+3);
          cell(lit?'ON':'OFF',475,y+3,lit?'#b87a10':INK2);
        }else{cell('?',345,y+3,OFFC);cell('?',410,y+3,OFFC);cell('?',475,y+3,OFFC);}
      }
      if(complete())txt('Lit in '+litCount(r)+' of '+rows.length+' rows',410,314,19,INK,'center','800');
      else txt('Rows found: '+rows.filter(function(q){return S.rows[key(r,q[0],q[1])];}).length+' of '+rows.length,410,314,19,INK2,'center','800');
      if(!S.run&&!complete())txt('Flip the switches',150,322,17,INK2,'center','800');
    });
    api.cleanup=function(){};
  },

  reveal:[
    {who:'hana',face:'happy',say:function(E){
      if(E.pred==='one')return 'You said 1 way. The toy agrees: only when A is on AND B is on does the lamp light. That is 1 row of 4. Well guessed!';
      if(E.pred==='three')return 'You said 3 ways. That would be the rule OR, which needs just one switch. AND needs both on, and only 1 row of 4 has both.';
      return 'You said 2 ways. Try them: with only A on, or only B on, the lamp stays dark. Only the row with both on lights it, so 1 row of 4.';
    }},
    {who:'hana',face:'think',say:'Each switch is on or off. The lamp is on or off. An answer that can only be one of two values is a {{boolean}}. A switch is like a {{condition}}: on means yes, off means no.'},
    {who:'kip',face:'think',say:'But WHY four rows? A switch is on or off. That is two rows, surely?'},
    {who:'hana',face:'happy',say:'And when A is off, can B be on or off? And when A is on? Count them.'},
    {who:'kip',face:'cheer',say:'Off-off, off-on, on-off, on-on. Four! Two choices, and then two more choices. That is 2 × 2 = 4.'},
    {who:'kip',face:'think',say:'Row 1: lever down, no bell. Shut. Row 2: lever down, bell. Shut. Row 3: lever up, no bell. Shut. That is what I did at the gate!'},
    {who:'hana',face:'happy',say:'A list of every way to set the switches, with what the lamp does each time, is a {{truthtable}}. Two switches always make 4 rows.'},
    {who:'mina',face:'smug',say:'AND lights up in row four only. One row out of four. I knew that, and I knew it first.'},
    {who:'hana',face:'think',say:'Only row 4 has the lever up and the bell rung. Three rows stay dark, even though some of them have one switch on. And what does that tell you about AND?'},
    {who:'kip',face:'think',say:'That AND is strict. It wants everything. Like Bolt.'},
    {who:'hana',face:'think',say:'That is AND: true only when both are true. Now try Rule 2. The fountain by the gate runs if the morning switch OR the evening switch is on.'},
    {who:'kip',face:'think',say:'But what if both switches are on? Does the fountain say “too many” and stop? I would.'},
    {who:'hana',face:'smug',say:'Watch the table. OR means at least one. If one switch is enough, two switches are enough. The lamp lights in 3 rows of 4, and is off only when both are off.'},
    {who:'mina',face:'worry',say:'In my riddles, “tea or juice” means pick one. Not both.'},
    {who:'hana',face:'think',say:'In a riddle, yes. A computer’s OR is different. It says at least one, and both counts too.'},
    {who:'hana',face:'happy',say:'Now Rule 3. Gulnar’s night lamp is on when it is NOT daylight. NOT flips one answer: on becomes off, and off becomes on. It needs only one switch.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Daylight: on. NOT daylight: off. Lamp: off. Two rows. Doing exactly that.'},
    {who:'mina',face:'think',say:'Why only two rows? Because there is only one switch to set. One switch, two settings, so two rows.'},
    {who:'hana',face:'smug',say:'And the word boolean? It is named after George Boole, a teacher who wrote about true and false over 150 years ago. Every computer still uses his idea.'},
    {who:'hana',face:'happy',say:'AND, OR and NOT are the three {{logicgate|logic gates}} we met. A logic gate is a tiny part inside a computer. It takes on or off signals and gives one on or off answer.'},
    {who:'kip',face:'cheer',say:'So our gate is AND, the fountain is OR, and the night lamp is NOT. Three jobs, and I understood all of them. Mango break?'}
  ],

  why:[
    {q:'But WHY does AND need both switches?',a:'AND means this and that. If one is missing, the rule is not met. Of the four rows, only the one with both switches on lights the lamp.'},
    {q:'But WHY does OR still light when both are on?',a:'OR means at least one. If one switch is enough, two are enough too. In a riddle “or” may mean pick one, but in a computer it includes both.'},
    {q:'But WHY are there four rows and not two?',a:'Each switch has two settings. For every setting of A, switch B can be on or off. So 2 × 2 = 4 rows.'},
    {q:'But WHY does NOT use only one switch?',a:'NOT only flips an answer, and one switch has one answer to flip. It does not join two switches like AND and OR do.'}
  ],

  turn:[
    {type:'teach',c:'bool-and',q:'Bolt says: “My shed opens if the key is turned AND the light is green. The key is turned, the light is red. It stays shut.” Kip says it opens. Who is right?',
      opts:['Bolt: AND needs both parts to be true',{t:'Kip: one true part is enough for AND',m:'m-bool-andOne'},'Kip: the key beats the light, so it opens'],a:0,
      why:'Bolt is right, as AND needs both. The key is turned, but the light is not green, so the rule is not met. The tempting answer treats AND like OR.'},
    {type:'num',c:'bool-and',q:'A truth table has one row for every way to set the switches. How many rows does a table for two switches have?',a:4,unit:'rows',min:0,max:8,step:1,
      wrong:{'2':'m-bool-rows'},
      why:'Switch A is on or off, and for each of those, switch B is on or off too. 2 × 2 = 4 rows. The 2 forgets the mixed rows: on-off and off-on.'},
    {c:'bool-or',q:'Bolt’s hall lamp is on if the door sensor OR the stair sensor sees someone. Both sensors see someone. What does the lamp do?',
      opts:['It is on: even one sensor is enough',{t:'It is off: OR does not allow both',m:'m-bool-orBothNo'},'It is on only if the door sensor saw first'],a:0,
      why:'OR means at least one. Two is more than one, so the lamp is on. It would be off only when neither sensor sees anyone.'},
    {type:'num',c:'bool-or',q:'With the rule OR and two switches, in how many of the 4 rows does the lamp light?',a:3,unit:'rows',min:0,max:4,step:1,
      wrong:{'2':'m-bool-orBothNo'},
      why:'OR is off only when both switches are off. The other three rows each have at least one switch on. The 2 leaves out the row with both on.'},
    {c:'bool-not',q:'A NOT lamp has one switch, A. Which of these is true?',
      opts:['A on gives lamp off, and A off gives lamp on',{t:'It checks A and B, and lights if neither is on',m:'m-bool-notTwice'},'A on gives lamp on, and A off gives lamp off'],a:0,
      why:'NOT flips one answer: on becomes off and off becomes on. It does not join two switches. The last answer is not NOT, it just copies the switch.'},
    {type:'fill',c:'bool-and',q:'The ice-cream van plays its tune only when the engine is on ___ the speaker is on.',bank:['AND',{t:'OR',m:'m-bool-andOne'},'NOT'],a:'AND',
      why:'The tune needs both, so the rule is AND. OR would play the tune with only one of them on, and NOT would flip one answer instead.'}
  ],

  more:[
    {c:'bool-and',q:'A lamp uses the rule A AND B. When does it light?',
      opts:[{t:'When A is on, or when B is on',m:'m-bool-andOne'},'Only when A is on and B is on','Only when A and B are both off'],a:1,
      why:'AND needs both switches to be on. If even one is off, the lamp stays off.'},
    {c:'bool-or',q:'A lamp uses the rule A OR B. Which rows of its truth table leave the lamp off?',
      opts:[{t:'The rows with both off, and both on',m:'m-bool-orBothNo'},'The two rows with just one switch on','Only the row with both switches off'],a:2,
      why:'OR means at least one. The lamp is off only when neither switch is on.'},
    {c:'bool-not',q:'A heater is on when it is NOT warm. It is warm now. What does the heater do?',
      opts:['It is off, as NOT flips the answer','It is on, as it is warm',{t:'It waits until a second switch is set',m:'m-bool-notTwice'}],a:0,
      why:'“Warm” is yes, and NOT flips it to no, so the heater is off. NOT needs only one thing to flip.'},
    {c:'bool-and',q:'Aisha writes a truth table for A AND B with 2 rows: both on, and both off. What is missing?',
      opts:[{t:'Nothing, as two switches need two rows',m:'m-bool-rows'},'Two rows, each with just one switch on','One more row, for a third switch'],a:1,
      why:'A can be on while B is off, and B can be on while A is off. Two switches make 4 rows.'},
    {c:'bool-or',q:'A porch light uses the rule A OR B. The light is on. What do we know about the switches?',
      opts:[{t:'Just one of them is on, never both',m:'m-bool-orBothNo'},'Both of them must be on','A is on, or B is on, or both are'],a:2,
      why:'OR needs at least one switch on. It could be A, or B, or both of them.'},
    {type:'num',c:'bool-not',q:'A truth table has one row for every way to set the switches. How many rows does the table for NOT A have?',a:2,unit:'rows',min:0,max:10,step:1,
      wrong:{'4':'m-bool-notTwice'},
      why:'NOT uses only one switch. That switch can be on or off, so there are 2 rows.'}
  ],

  recall:[
    {c:'if-else',q:'Hana’s tea timer: IF the tea is ready THEN ring, ELSE keep waiting. The tea is not ready. What does the timer do?',
      opts:['It keeps waiting and does not ring',{t:'It rings and it keeps waiting',m:'m-if-both'},'It rings, then checks the tea'],a:0,
      why:'An IF with an ELSE has two paths, and only one runs each time. The answer is no, so the ELSE part runs and the THEN part is skipped.'},
    {c:'pat-multiply',q:'Kip’s plan: repeat 3 times [ repeat 4 times [add a mango] ]. How many mangoes does he add in all?',
      opts:['12 mangoes in all',{t:'7 mangoes in all',m:'m-pat-add'},{t:'4 mangoes in all',m:'m-pat-innerlast'}],a:0,
      why:'The inner loop adds 4 mangoes on each of the 3 rounds. 3 × 4 = 12. Adding 3 + 4 gives 7, and 4 is only one round.'},
    {c:'if-check',q:'Bolt runs: repeat 5 times [ forward, if gem here then pick up ]. How many times does he check for a gem?',
      opts:['5 times, once each go',{t:'1 time, at the very start',m:'m-if-checkOnce'},{t:'0 times, an IF needs an ELSE',m:'m-if-noElse'}],a:0,
      why:'The check sits inside the repeat, so it happens again on every go: 5 goes, 5 checks. A lone IF needs no ELSE. With no gem, Bolt just carries on.'},
    {c:'bug-find',q:'Bolt’s plan has a bug and he bumps into a rock. What does bug mean here?',
      opts:['A mistake in the plan',{t:'Bolt is broken inside',m:'m-bug-broken'},{t:'The whole plan is wrong',m:'m-bug-allwrong'}],a:0,
      why:'Bolt did exactly what the plan said, so the mistake is in the plan. Usually only one block is wrong, and the rest are fine.'}
  ],

  gadget:{id:'switchbox',name:'Gate Switchbox',line:'Two switches, one lamp, and Mina already knows every answer.'},

  next:{beats:[
    {who:'hana',face:'happy',say:'Now we know the rule. Kip, push the lever up. Bolt, ring the bell. Both must be true.'},
    {who:'bolt',face:'happy',say:'Beep-boop. Ringing the bell. Ding! Ding! Ding! Nobody said how many times. Doing exactly that.'},
    {who:'narrator',say:'The gate swings open with a long creak. Inside, a chalk board hangs on the garden wall. Shapes cover it, all joined by arrows.'},
    {who:'kip',face:'think',say:'Is that a map? There are shapes and arrows everywhere. Where does it even start?'},
    {who:'mina',face:'smug',say:'It is a plan, drawn as a picture. I knew that before the gate opened.'},
    {who:'hana',face:'think',say:'It is the plan for Gulnar’s sprinklers. Let us carry it to the workshop and follow the arrows, one at a time.'}
  ],teaser:'Shapes with arrows'}
});
})();
