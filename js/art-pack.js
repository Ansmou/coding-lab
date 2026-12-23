/* Coding: subject art (Gearwick Lane). Loaded after art.js.
   Cast: hana (Tinker Hana), kip, mina (outfits per world: steps loops data machine safe), bolt (small robot, all six faces),
   guests: bilal gulnar shelby nadir zeba.
   Scenes (800 x 340, feet at y 334, keep x 120..640 / y 120..334 calm): workshop (home), bakery, garden, gate, library, postoffice, clocktower, cafe.
   Every scene ends with o.inner and honours o.sky ('dusk'|'night'|undefined) and o.world.
   Props are 100 x 100 boxes: world crates steps loops data machine safe; hold props screwdriver mango notebook; radio (for guests on a radio). */
(function(){
'use strict';
if(!ART.ctx)ART.ctx={world:null,scene:null};

/* ---------- tiny drawing helpers ---------- */
var T='font-family="Quicksand,sans-serif" font-weight="700"';
function rc(x,y,w,h,f,rx,st,sw){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"'+(rx?' rx="'+rx+'"':'')+(st?' stroke="'+st+'" stroke-width="'+(sw||2)+'"':'')+'/>';}
function ci(x,y,r,f,st,sw,op){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(st?' stroke="'+st+'" stroke-width="'+(sw||2)+'"':'')+(op!=null?' opacity="'+op+'"':'')+'/>';}
function el(x,y,rx,ry,f,op){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"'+(op!=null?' opacity="'+op+'"':'')+'/>';}
function pa(d,f,st,sw,op){return '<path d="'+d+'" fill="'+(f||'none')+'"'+(st?' stroke="'+st+'" stroke-width="'+(sw||2)+'" stroke-linecap="round" stroke-linejoin="round"':'')+(op!=null?' opacity="'+op+'"':'')+'/>';}
function tx(x,y,s,f,t,a){return '<text x="'+x+'" y="'+y+'" font-size="'+s+'" fill="'+f+'" text-anchor="'+(a||'middle')+'" '+T+'>'+t+'</text>';}
function rnd(i,s){return ((i*9301+s*49297+7)%233280)/233280;}
function glow(x,y,r,c){c=c||'#ffd27a';var id='cdg'+c.slice(1);
  return '<defs><radialGradient id="'+id+'"><stop offset="0" stop-color="'+c+'" stop-opacity=".5"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient></defs><circle cx="'+x+'" cy="'+y+'" r="'+(r*1.5)+'" fill="url(#'+id+')"/>';}
function stars(list,col){var s='<g fill="'+(col||'#fff8d6')+'">';list.forEach(function(p,i){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(i%3===0?2:1.4)+'"/>';});return s+'</g>';}
function rain(x0,y0,w,h,n,seed,col,op){var s='<g stroke="'+(col||'#e3efff')+'" stroke-width="1.6" stroke-linecap="round" opacity="'+(op||.55)+'">',i;
  for(i=0;i<n;i++)s+='<path d="M'+(x0+rnd(i,seed)*w).toFixed(0)+' '+(y0+rnd(i,seed+5)*h).toFixed(0)+' l-5 14"/>';return s+'</g>';}
/* a gear outline: n teeth, outer radius ro, root radius ri */
function gearD(cx,cy,ro,ri,n,rot){var d='',s=Math.PI*2/n,i,a;rot=rot||0;
  var q=function(r,t){return (cx+r*Math.cos(t)).toFixed(1)+' '+(cy+r*Math.sin(t)).toFixed(1);};
  for(i=0;i<n;i++){a=rot+i*s;d+=(i?'L':'M')+q(ri,a-.36*s)+'L'+q(ro,a-.2*s)+'L'+q(ro,a+.2*s)+'L'+q(ri,a+.36*s);}
  return d+'Z';}
function cog(cx,cy,r,col,dk,n,rot){return pa(gearD(cx,cy,r,r*.8,n||10,rot),col,dk,Math.max(1.6,r*.05))+ci(cx,cy,r*.55,'none',dk,Math.max(1.2,r*.05),.45)+ci(cx,cy,r*.26,dk)+ci(cx,cy,r*.1,col);}
/* sky / dusk / night wash over the whole scene, then any lamp glows on top of it */
function tint(o,gl){var s='';
  if(o.sky==='night')s+='<rect width="800" height="340" fill="#8a8ac8" style="mix-blend-mode:multiply"/>';
  else if(o.sky==='dusk')s+='<rect width="800" height="340" fill="#ff8a3d" opacity=".14"/>';
  if(o.sky&&gl)s+=gl;return s;}
function grad(id,a,b,x2,y2){return '<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="'+(x2||0)+'" y2="'+(y2==null?1:y2)+'"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs>';}
function swag(x0,x1,y,sag,n,cols,on){var h=pa('M'+x0+' '+y+' Q'+((x0+x1)/2)+' '+(y+sag*2)+' '+x1+' '+y,'none','#3b2a1d',1.6),i,t,x,yy;
  for(i=0;i<n;i++){t=(i+.5)/n;x=x0+(x1-x0)*t;yy=y+sag*2*t*(1-t)+4;h+=(on?ci(x.toFixed(0),yy.toFixed(0),9,cols[i%cols.length],null,0,.28):'')+ci(x.toFixed(0),yy.toFixed(0),4.2,cols[i%cols.length]);}
  return h;}
function bunting(y,cols,x0,x1){var h=pa('M'+x0+' '+y+' Q'+((x0+x1)/2)+' '+(y+30)+' '+x1+' '+y,'none','#6b4426',2),n=16,i,t,x,yy;
  for(i=0;i<n;i++){t=(i+.5)/n;x=x0+(x1-x0)*t;yy=y+30*2*t*(1-t)+2;h+=pa('M'+(x-9)+' '+(yy-1)+' L'+(x+9)+' '+(yy-1)+' L'+x+' '+(yy+17)+'Z',cols[i%cols.length]);}
  return h;}
function arch(x,y,w,h){return 'M'+x+' '+(y+h)+' V'+(y+w/2)+' Q'+x+' '+y+' '+(x+w/2)+' '+y+' Q'+(x+w)+' '+y+' '+(x+w)+' '+(y+w/2)+' V'+(y+h)+'Z';}

/* ---------- people: base outfit + one per world (steps loops data machine safe); the face, skin and hair never change ---------- */
function NECK(c){return pa('M38 96 Q60 108 82 96 L82 106 Q60 118 38 106Z',c);}
function apron(c,dk){return pa('M52 100 L46 112 M68 100 L74 112','none','#6b4426',3)+pa('M42 110 H78 L88 158 H32Z',c,dk,2)+rc(46,134,28,15,dk,3)+rc(52,124,5,12,'#e2574c',2)+rc(63,126,4,10,'#3f87c9',1.5);}
var GOGGLES=pa('M34 38 Q60 28 86 38','none','#6b4a2a',4)+ci(49,30,9,'#bfe6f2','#8a5a34',3)+ci(71,30,9,'#bfe6f2','#8a5a34',3)+ci(46,27,3,'#fff',null,0,.8)+ci(68,27,3,'#fff',null,0,.8);
function hoodie(dk){return pa('M32 100 Q60 124 88 100 Q92 96 84 94 Q60 110 36 94 Q28 96 32 100Z',dk)+pa('M51 110 V128 M69 110 V128','none','#fff6dc',2)+pa('M40 136 H80 L86 154 H34Z',dk,null,0,.6);}
function rainCoat(dk){return pa('M32 98 Q60 124 88 98 Q94 110 88 118 Q60 134 32 118 Q26 110 32 98Z',dk)+pa('M60 120 V158','none',dk,2.6)+ci(60,132,2.4,'#fff6dc')+ci(60,144,2.4,'#fff6dc')+rc(36,138,20,6,dk,2)+rc(64,138,20,6,dk,2);}
function sou(c,d){return pa('M31 42 Q30 12 60 12 Q90 12 89 42 Q60 35 31 42Z',c)+pa('M22 50 Q60 58 98 50 Q94 38 88 40 Q60 48 32 40 Q26 38 22 50Z',d)+pa('M34 50 Q32 70 40 82 M86 50 Q88 70 80 82','none',d,2);}
var OUT={
  hana:{skin:'#e0b08a',hair:'bun',hairCol:'#d6d6d6',shoes:'#5a3a22',bottom:'#4a4a5a',
    steps:{top:'#e8c26a',extra:apron('#8a5a34','#6b4426')+GOGGLES},
    loops:{top:'#6aa86a',extra:apron('#8a5a34','#6b4426')+GOGGLES+ci(60,136,4,'#ff9fb2')+ci(60,136,1.6,'#fff3a0')},
    data:{top:'#e0a526',shoes:'#3f7a4a',extra:rainCoat('#c98a22')+GOGGLES},
    machine:{top:'#d98a4a',extra:apron('#7a4a2a','#5a3a22')+GOGGLES+cog(34,132,7,'#e8b84a','#a67b1c',6)},
    safe:{top:'#3f7f8a',extra:apron('#7a4a2a','#5a3a22')+GOGGLES+pa('M40 98 Q60 112 80 98 L82 108 Q60 122 38 108Z','#d94b3d')}},
  kip:{skin:'#a8764e',hair:'curly',hairCol:'#2a1a14',bottom:'#4a5a7a',shoes:'#e8e4d8',
    steps:{top:'#4a9d5a',extra:hoodie('#357a44')},
    loops:{top:'#f2c230',extra:pa('M32 40 Q60 28 88 40 L88 46 Q60 34 32 46Z','#e2574c')},
    data:{top:'#d94b3d',shoes:'#f2c230',extra:rainCoat('#b83a30')+sou('#f2c230','#e0a526')},
    machine:{top:'#3b5a8a',extra:hoodie('#2b4570')+cog(60,142,8,'#e8b84a','#a67b1c',8)},
    safe:{top:'#e8742a',extra:hoodie('#c05a1a')}},
  mina:{skin:'#c4895e',hair:'hijab',scarf:'#2a9d8f',glasses:true,bottom:'#3b3560',shoes:'#4a2a5a',
    steps:{top:'#8a5ab0',extra:pa('M52 100 L60 112 L68 100','#fff6dc')},
    loops:{top:'#ee7a6a',extra:pa('M52 100 L60 112 L68 100','#fff6dc')},
    data:{top:'#2b4a8a',shoes:'#d94b3d',extra:rainCoat('#1f3a6b')},
    machine:{top:'#f4e8d0',scarf:'#23857a',extra:pa('M36 118 H84 V122 H36Z','#c9962a',null,0,.8)},
    safe:{top:'#a8456b',extra:pa('M52 100 L60 112 L68 100','#fff6dc')}}
};
function outfitted(key){
  var cache={},set=OUT[key];
  return {fn:function(f,h){
    var w=(ART.ctx&&ART.ctx.world)||'',k=set[w]?w:'steps',o=cache[k];
    if(!o){var b={},p;for(p in set)if(typeof set[p]!=='object')b[p]=set[p];for(p in set[k])b[p]=set[k][p];o=cache[k]=ART.person(b);}
    return o(f,h);
  }};
}
ART.cast.hana=outfitted('hana');
ART.cast.kip=outfitted('kip');
ART.cast.mina=outfitted('mina');

/* ---------- guests (one per world) ---------- */
ART.cast.bilal={fn:ART.person({skin:'#b9825a',hair:'short',hairCol:'#2b1d16',top:'#6aa0d0',bottom:'#4a5a7a',shoes:'#5a3a22',
  extra:el(60,134,35,29,'#6aa0d0')+pa('M40 108 H80 Q96 138 86 162 H34 Q24 138 40 108Z','#fff6e4','#e3dccd',2)+pa('M50 100 L44 110 M70 100 L76 110','none','#e3dccd',3)
  +ci(46,132,6,'#e9dfc9',null,0,.9)+ci(72,146,5,'#e9dfc9',null,0,.9)+ci(66,122,4,'#e9dfc9',null,0,.9)+rc(50,140,20,12,'#f2e8d0',3,'#e3dccd',1.5)
  +ci(42,70,4.5,'#fff',null,0,.7)+ci(78,70,4.5,'#fff',null,0,.7)
  +pa('M47 71 Q54 66 60 70 Q66 66 73 71 Q68 77 60 73 Q52 77 47 71Z','#2b1d16')
  +pa('M38 24 Q30 4 46 2 Q52 -8 60 -2 Q70 -8 76 2 Q92 4 82 24Z','#fff','#e3dccd',1.5)+rc(38,19,44,9,'#fff',3,'#e3dccd',1.5)})};
ART.cast.gulnar={fn:ART.person({skin:'#b97a52',hair:'long',hairCol:'#4a3a30',top:'#f6e7a6',bottom:'#4a8f5a',shoes:'#6b4a2a',
  extra:pa('M40 112 H80 L90 158 H30Z','#4a8f5a')+pa('M44 100 L44 114 M76 100 L76 114','none','#3b7a4a',4)+rc(48,128,24,16,'#3b7a4a',3)+rc(56,120,5,12,'#8a5a34',2)
  +ci(26,147,8.5,'#e2574c')+ci(94,147,8.5,'#e2574c')
  +el(60,33,52,9,'#e8c76a')+pa('M34 33 Q34 4 60 4 Q86 4 86 33Z','#f0d680')+rc(34,24,52,7,'#5fa84f')+ci(82,22,6,'#ff9fb2')+ci(82,22,2.4,'#fff3a0')+pa('M30 33 Q60 40 90 33','none','#c9a14f',1.6)})};
ART.cast.shelby={fn:ART.person({skin:'#f1cfae',hair:'bun',hairCol:'#8a4a2a',glasses:true,top:'#9a7ab5',bottom:'#4a4a6a',shoes:'#3b2a3a',
  extra:pa('M50 100 L60 128 L70 100','#fff6e4')+pa('M44 100 Q60 112 76 100','none','#fff6e4',2)+ci(60,134,2.6,'#e8d4f0')+ci(60,146,2.6,'#e8d4f0')+rc(36,136,16,14,'#876aa3',3)+rc(68,136,16,14,'#876aa3',3)
  +pa('M62 8 L98 -6','none','#f2c230',4.5)+pa('M96 -5.4 L101 -7.4','none','#e2574c',4.5)+ci(46,70,4.5,'#f0a0a0',null,0,.5)+ci(74,70,4.5,'#f0a0a0',null,0,.5)})};
ART.cast.nadir={fn:ART.person({skin:'#a8714a',hair:'short',hairCol:'#2a2018',top:'#2b4a8a',bottom:'#2b3a5a',shoes:'#2a1a14',
  extra:pa('M52 100 L60 114 L68 100','#d94b3d')+rc(32,98,12,5,'#f2c230',2)+rc(76,98,12,5,'#f2c230',2)+ci(60,128,2.4,'#f2c230')+ci(60,140,2.4,'#f2c230')
  +pa('M38 102 L82 154','none','#8a5a34',6)+rc(74,130,34,28,'#a9763f',5,'#6b4426',3)+pa('M74 138 H108','none','#6b4426',2.4)+rc(86,137,10,7,'#e8c76a',2)+rc(82,120,20,11,'#c99a62',2,'#8a5a34',1.6)
  +pa('M47 71 Q54 66 60 70 Q66 66 73 71 Q68 77 60 73 Q52 77 47 71Z','#2a2018')
  +pa('M33 42 Q32 14 60 14 Q88 14 87 42Z','#1f3a6b')+rc(32,34,56,8,'#d94b3d',2)+pa('M30 43 Q60 56 90 43 L88 38 H32Z','#14284e')+ci(60,28,5,'#f2c230','#c98a22',1.5)})};
ART.cast.zeba={fn:ART.person({skin:'#c48a60',hair:'bun',hairCol:'#2a1a1a',top:'#a8456b',bottom:'#f1e2c0',shoes:'#c9962a',
  extra:pa('M32 100 Q60 92 88 102 L100 160 L88 160 Q84 122 60 114 Q42 110 30 114Z','#f2b8c8','#e0708a',2)
  +ci(32,67,3,'#e8b84a')+ci(88,67,3,'#e8b84a')+ci(60,41,1.8,'#c8302e')+pa('M50 20 Q60 8 70 20','none','#a8a8a8',2,.8)
  +'<g fill="none" stroke="#e8b84a" stroke-width="2"><ellipse cx="26" cy="138" rx="8" ry="2.6"/><ellipse cx="26" cy="143" rx="8" ry="2.6"/><ellipse cx="94" cy="138" rx="8" ry="2.6"/><ellipse cx="94" cy="143" rx="8" ry="2.6"/></g>'})};

/* ---------- Bolt (100 x 100, small): tin-can body, ONE big eye lamp that shows the mood, spring legs, a tiny antenna ---------- */
function bolt(f){
  f=f||'happy';
  var K='#1b2430',BD='#8d9cab',COP='#c9702e',LID='#46525e';
  var lc={happy:'#a6ecff',cheer:'#fff08a',wow:'#e6faff',think:'#cdbcff',smug:'#ffd98a',worry:'#ffb894'}[f]||'#a6ecff';
  var pupil=function(x,y,r){return ci(x,y,r,K)+ci(x+r*.4,y-r*.4,r*.34,'#fff');};
  var eye,lid='',mouth,extra='',arms=pa('M22 52 Q11 58 12 67','none',BD,4)+ci(12,69,4.5,COP)+pa('M78 52 Q89 58 88 67','none',BD,4)+ci(88,69,4.5,COP);
  if(f==='cheer'){
    eye=pa('M39 52 Q50 38 61 52','none',K,3.8);
    mouth=pa('M43 70 Q50 82 57 70Z','#5a2a3a');
    arms=pa('M22 50 Q9 44 10 31','none',BD,4)+ci(10,29,4.5,COP)+pa('M78 50 Q91 44 90 31','none',BD,4)+ci(90,29,4.5,COP);
    extra=pa('M88 14 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2Z','#ffd166')+pa('M12 16 l1.6 4 l4 1.6 l-4 1.6 l-1.6 4 l-1.6 -4 l-4 -1.6 l4 -1.6Z','#ffd166');
  }else if(f==='wow'){
    eye=pupil(50,47,3.2);
    mouth=el(50,73,3.4,4.2,'#5a2a3a');
    arms=pa('M22 50 Q8 50 6 38','none',BD,4)+ci(6,36,4.5,COP)+pa('M78 50 Q92 50 94 38','none',BD,4)+ci(94,36,4.5,COP);
    extra=ci(50,47,25,'none',lc,2.2,.7)+pa('M50 -2 V4 M30 4 L34 9 M70 4 L66 9','none','#ffd166',2.4);
  }else if(f==='think'){
    eye=pupil(44,42,5.2);
    lid=pa('M33 33 L67 38 V26 H33Z',LID);
    mouth=pa('M44 73 Q50 70 57 74','none',K,2.4);
    arms=pa('M22 52 Q11 58 12 67','none',BD,4)+ci(12,69,4.5,COP)+pa('M78 52 Q93 52 89 40','none',BD,4)+ci(88,38,4.5,COP);
    extra=ci(86,20,2,'#b9a6f0')+ci(92,12,3,'#b9a6f0')+ci(94,2,4.2,'#b9a6f0');
  }else if(f==='smug'){
    eye=pupil(55,51,5.4);
    lid=pa('M33 30 H67 V46 H33Z',LID)+pa('M33 46 H67','none','#2a343e',1.6);
    mouth=pa('M44 75 Q52 77 58 70','none',K,2.6);
    arms=pa('M22 52 Q8 60 18 70','none',BD,4)+ci(20,72,4.5,COP)+pa('M78 52 Q92 60 82 70','none',BD,4)+ci(80,72,4.5,COP);
  }else if(f==='worry'){
    eye=pupil(50,52,4.3);
    lid=pa('M33 33 H67 V46 L50 38 L33 46Z',LID);
    mouth=pa('M43 74 Q46.5 70 50 74 T57 74','none',K,2.4);
    arms=pa('M22 52 Q12 66 30 76','none',BD,4)+ci(32,77,4.5,COP)+pa('M78 52 Q88 66 70 76','none',BD,4)+ci(68,77,4.5,COP);
    extra=pa('M82 28 Q87 36 82 41 Q77 36 82 28Z','#8fd0f5');
  }else{
    eye=pupil(50,48,6.6);
    mouth=pa('M43 71 Q50 77 57 71','none',K,2.6);
  }
  return '<g class="ch bolt"><ellipse cx="50" cy="97" rx="28" ry="3" fill="rgba(60,40,20,.2)"/>'
    +pa('M38 83 L33 85 L43 87.5 L33 90 L43 92.5 L38 94.5','none','#6b7480',3)+pa('M62 83 L57 85 L67 87.5 L57 90 L67 92.5 L62 94.5','none','#6b7480',3)
    +el(38,96,9,3.2,'#5a6672')+el(62,96,9,3.2,'#5a6672')
    +arms
    +pa('M50 25 Q45 18 51 10','none',BD,2.6)+ci(51,9,7.5,lc,null,0,.3)+ci(51,9,4,lc,'#7f8e9b',1.4)
    +pa('M22 38 Q22 24 50 24 Q78 24 78 38 V76 Q78 84 50 84 Q22 84 22 76Z','#c4d0da','#8d9cab',2.4)
    +el(50,27,26,5,'#dde6ec').replace('/>',' stroke="#8d9cab" stroke-width="1.6"/>')
    +pa('M27 36 V68','none','#fff',3,.55)+ci(28,34,1.8,BD)+ci(72,34,1.8,BD)
    +pa('M22 75 Q50 82 78 75 V76 Q78 84 50 84 Q22 84 22 76Z',COP)+ci(30,80,1.5,'#f0b080')+ci(70,80,1.5,'#f0b080')
    +ci(50,47,26,lc,null,0,.2)+ci(50,47,19,LID)+ci(50,47,16.4,'#2a343e')+ci(50,47,14.6,lc)+ci(50,47,9,'#fff',null,0,.32)
    +'<clipPath id="cdboltc"><circle cx="50" cy="47" r="14.6"/></clipPath><g clip-path="url(#cdboltc)"><g class="eye" style="transform-box:fill-box;transform-origin:center">'+eye+'</g>'+lid+'</g>'
    +pa('M38 38 Q42 33 47 32','none','#fff',2.4,.7)
    +mouth+extra+'</g>';
}
ART.cast.bolt={fn:bolt,small:true};

/* ======================= scenes ======================= */

/* ---------- the workshop (home): Mend & Make, a round window onto the lane ---------- */
function laneWindow(o,cx,cy,r){
  var w=o.world,n=o.sky==='night',sk='#a9defa',ex='',hill='#8fcf63',i,id='cdw'+(w||'x')+(o.sky||'d');
  if(n){sk='#141a42';hill='#1d2d4a';ex=stars([[cx-28,cy-30],[cx+10,cy-36],[cx+30,cy-14],[cx-8,cy-14],[cx+22,cy-34]])+ci(cx+30,cy-26,6,'#fff3b0');}
  else if(w==='loops'){sk='#8fd0f5';ex=el(cx-18,cy-22,14,5,'#fff')+el(cx+22,cy-10,11,4,'#fff')+pa('M'+(cx+8)+' '+(cy-30)+' l7 8 l-7 8 l-7 -8Z','#e2574c')+pa('M'+(cx+8)+' '+(cy-14)+' q-4 8 2 12','none','#fff',1.2);}
  else if(w==='data'){sk='#7f8ca5';hill='#5d7a68';ex=el(cx-16,cy-26,22,8,'#a9b4c4')+el(cx+20,cy-18,18,7,'#99a5b8');}
  else if(w==='machine'){sk='#f0a45a';hill='#8a7a4a';ex=ci(cx+4,cy+8,17,'#ffe08a')+ci(cx+4,cy+8,26,'#ffe08a',null,0,.3);}
  else if(w==='safe'){sk='#3b3470';hill='#2d3a5a';ex=stars([[cx-26,cy-30],[cx+8,cy-38],[cx+28,cy-20],[cx-10,cy-14]])+pa('M'+(cx+22)+' '+(cy-34)+' a8 8 0 1 0 6 12 a6 6 0 1 1 -6 -12Z','#fff3b0');}
  else ex=ci(cx+24,cy-26,9,'#fff3a0')+ci(cx+24,cy-26,15,'#fff3a0',null,0,.3)+el(cx-20,cy-20,13,4.5,'#fff');
  var hs='',cols=['#d98a6a','#e8c27a','#8fb8d6','#c9a0c8'],lit=n||w==='safe',g=cy+r*.5;
  for(i=0;i<5;i++){var hx=cx-r+10+i*(r*2-16)/5,hh=18+(i*7%14);
    hs+=rc(hx.toFixed(0),(g-hh).toFixed(0),20,hh+20,cols[i%4])+pa('M'+(hx-2).toFixed(0)+' '+(g-hh).toFixed(0)+' l12 -10 l12 10Z','#8a4a3a')+rc((hx+7).toFixed(0),(g-hh+7).toFixed(0),6,6,lit?'#ffe27a':'#fff6dc');}
  var rn=(w==='data'||o.sky==='night'&&w==='data')?rain(cx-r,cy-r,r*2,r*2,16,4,'#f0f6ff',.8)+ci(cx-18,cy+10,2.2,'#e3efff',null,0,.8)+ci(cx+16,cy-12,2.6,'#e3efff',null,0,.8)+ci(cx+6,cy+24,2,'#e3efff',null,0,.8):'';
  return '<clipPath id="'+id+'"><circle cx="'+cx+'" cy="'+cy+'" r="'+(r-4)+'"/></clipPath>'+ci(cx,cy,r+6,'#6b4426')
    +'<g clip-path="url(#'+id+')">'+rc(cx-r,cy-r,r*2,r*2,sk)+ex+pa('M'+(cx-r)+' '+(g+4)+' Q'+cx+' '+(g-22)+' '+(cx+r)+' '+(g+4)+' V'+(cy+r)+' H'+(cx-r)+'Z',hill)+hs+rn+'</g>'
    +ci(cx,cy,r-4,'none','#8a5a34',5)+pa('M'+cx+' '+(cy-r+4)+' V'+(cy+r-4)+' M'+(cx-r+4)+' '+cy+' H'+(cx+r-4),'none','#6b4426',4)
    +rc(cx-r-8,cy+r+2,r*2+16,9,'#8a5a34',3);
}
ART.scenes.workshop=function(o){
  var h=rc(0,0,800,266,'#dcbb8c'),i,n=o.sky==='night';
  for(i=1;i<10;i++)h+=pa('M'+(i*80)+' 0 V266','none','#c9a577',2);
  h+=rc(0,0,800,22,'#7a5233')+rc(0,18,800,6,'#5e3d24')
    +swag(0,400,24,12,9,['#ffd27a','#ff9f6a','#9fe0ff','#ffe9a6'],n)+swag(400,800,24,12,9,['#ffe9a6','#9fe0ff','#ff9f6a','#ffd27a'],n)
    /* sign */
    +pa('M306 24 V56 M494 24 V56','none','#5a4a3a',3)+rc(290,54,220,48,'#a9763f',7,'#6b4426',4)+rc(296,60,208,36,'#b98a52',4)
    +tx(400,87,23,'#fff6dc','MEND &amp; MAKE')+cog(312,78,9,'#e0a526','#8a6a1a',8)+cog(488,78,9,'#e0a526','#8a6a1a',8,.3)
    /* shelves */
    +rc(140,112,124,8,'#8a5a34',2)+rc(530,112,110,8,'#8a5a34',2)
    +rc(150,88,22,24,'#d8eef2',4,'#7aa6b0',2)+cog(158,98,6,'#a8b2ba','#6b7480',6)+rc(180,92,26,20,'#c99a62',3,'#8a5a34',2)+cog(232,98,13,'#c9962a','#8a6a1a',9)
    +rc(538,96,28,16,'#c43a30',3)+el(596,100,14,12,'#bcc9d3')+ci(596,100,6,'#a6ecff')+rc(612,100,22,12,'#6b7480',3)
    /* pegboard */
    +rc(12,40,106,198,'#c9a06a',6,'#8a5a34',4);
  for(i=0;i<55;i++)h+=ci(26+(i%5)*21,54+Math.floor(i/5)*17,1.3,'#9a7545');
  h+=pa('M30 58 V112','none','#8a5a34',6)+rc(19,54,24,12,'#8a97a3',3)
    +pa('M62 66 V114','none','#a9b4bf',7)+ci(62,58,9,'none','#a9b4bf',6)+rc(59,46,6,9,'#c9a06a')
    +pa('M86 114 L93 86 M100 114 L93 86','none','#e2574c',5)+pa('M90 86 L93 70 L96 86','none','#8a97a3',4)
    +pa('M30 150 V128 M46 150 V128 M62 150 V128','none','#aab4bf',2.4)+rc(26,150,8,18,'#e8742a',3)+rc(42,150,8,18,'#3f87c9',3)+rc(58,150,8,18,'#5fa84f',3)
    +rc(94,134,14,26,'#a9763f',5)+pa('M94 140 L72 150 L94 158Z','#cfd5db','#8a97a3',1.6)
    +ci(32,206,13,'#f2c230','#c98a22',2.4)+ci(32,206,6,'#fff3b0')+rc(56,196,54,26,'#8a5a34',4)+ci(68,206,4,'#a8b2ba')+ci(82,208,4,'#a8b2ba')+ci(96,206,4,'#a8b2ba')+pa('M58 232 q10 -8 20 0 t20 0','none','#e2574c',3)
    /* left bench */
    +rc(0,244,128,10,'#8a5a34',3)+rc(8,252,9,38,'#6b4426')+rc(108,252,9,38,'#6b4426')+rc(70,224,44,20,'#d94b3d',3)+pa('M84 224 V218 H100 V224','none','#8a1a1a',3)
    /* window and right bench */
    +laneWindow(o,716,112,46)
    +rc(650,224,150,10,'#8a5a34',3)+rc(660,234,9,56,'#6b4426')+rc(780,234,9,56,'#6b4426')
    +rc(670,192,32,32,'#bcc9d3',6,'#7f8e9b',2)+ci(686,206,8,'#a6ecff','#46525e',2)+pa('M722 224 L714 214 L730 208 L714 202 L730 196','none','#6b7480',3)+cog(758,210,14,'#c9962a','#8a6a1a',9)+ci(746,214,4,'#a8b2ba')
    +rc(0,266,800,74,'#9a6b43')+pa('M0 290 H800 M0 316 H800','none','#85592f',2)+pa('M90 266 v24 M250 266 v24 M410 266 v24 M570 266 v24 M730 266 v24 M170 290 v26 M330 290 v26 M490 290 v26 M650 290 v26 M60 316 v24 M260 316 v24 M460 316 v24 M660 316 v24','none','#85592f',2)
    +el(400,312,250,16,'#b04a3a',.28)
    +tint(o,glow(200,46,78)+glow(600,46,78)+glow(400,70,110)+glow(716,112,70,'#9fb8ff'));
  return h+(o.inner||'');
};

/* ---------- the bakery (bright morning, pink and cream) ---------- */
function loaf(x,y,k){
  if(k===0)return el(x,y-8,16,10,'#d99a52')+pa('M'+(x-8)+' '+(y-12)+' l5 7 M'+x+' '+(y-14)+' l5 7 M'+(x+8)+' '+(y-12)+' l5 7','none','#a96a2a',1.8);
  if(k===1)return '<g transform="rotate(-12 '+x+' '+(y-6)+')">'+rc(x-20,y-12,40,12,'#e0a95a',6)+pa('M'+(x-10)+' '+(y-12)+' l4 12 M'+x+' '+(y-12)+' l4 12 M'+(x+10)+' '+(y-12)+' l4 12','none','#b9803a',1.6)+'</g>';
  if(k===2)return ci(x,y-11,11,'#e8b46a')+pa('M'+(x-6)+' '+(y-15)+' l12 8 M'+(x+6)+' '+(y-15)+' l-12 8','none','#b9803a',1.6);
  return pa('M'+(x-14)+' '+y+' Q'+(x-16)+' '+(y-14)+' '+x+' '+(y-16)+' Q'+(x+16)+' '+(y-14)+' '+(x+14)+' '+y+' Q'+x+' '+(y-6)+' '+(x-14)+' '+y+'Z','#e8a845');
}
ART.scenes.bakery=function(o){
  var h=rc(0,0,800,266,'#fbdcb8'),i,k;
  for(i=0;i<10;i+=2)h+=rc(i*80+40,0,40,168,'#f8d3a8');
  h+=rc(0,164,800,102,'#fff1de')+pa('M0 190 H800 M0 216 H800 M0 242 H800','none','#ecd0ac',1.6);
  for(i=0;i<20;i++)h+=pa('M'+(i*40+((i%2)?0:0))+' 164 V266','none','#ecd0ac',1.2,.7);
  h+=rc(0,160,800,8,'#e8a08a');
  for(i=0;i<10;i++)h+=pa('M'+(i*80)+' 0 h80 v28 q-40 20 -80 0Z',i%2?'#fff6e4':'#f2a0a8');
  h+=pa('M0 28 q40 20 80 0 q40 20 80 0 q40 20 80 0 q40 20 80 0 q40 20 80 0 q40 20 80 0 q40 20 80 0 q40 20 80 0 q40 20 80 0 q40 20 80 0','none','#d9707e',2)
    /* signs */
    +pa('M340 44 V58 M460 44 V58','none','#a9763f',3)+rc(318,56,164,44,'#fff6e4',8,'#c9885a',4)+tx(412,76,13,'#b8573f','FRESH BREAD')+tx(412,92,10,'#c9885a','baked this morning')+loaf(334,96,0)
    +rc(528,62,92,54,'#2f5d4a',4,'#a9763f',4)+pa('M542 94 H578 M542 100 H578','none','#e8d4a0',4)+pa('M542 94 H578','none','#e2574c',2.4)+tx(600,88,13,'#f3f1e6','JAM!')+pa('M586 100 l6 -4 l6 4','none','#f3f1e6',1.8)
    /* left shelves */
    +rc(4,64,112,178,'#e8b27a',6,'#c9885a',3);
  for(k=0;k<3;k++){var sy=118+k*58;h+=rc(0,sy,120,7,'#a9763f',2)+loaf(24,sy,(k+1)%4)+loaf(58,sy,(k+2)%4)+loaf(94,sy,k%4);}
  /* window and counter */
  h+=pa(arch(652,40,132,128),'#bfe6fa','#c9885a',6)+ci(740,84,24,'#fff3b0',null,0,.45)+ci(740,84,15,'#ffe27a')+pa('M652 130 Q700 118 784 130 V168 H652Z','#a9d86a',null,0,.9)
    +rc(664,140,14,28,'#e8c27a')+pa('M661 140 l10 -9 l10 9Z','#d98a6a')+rc(690,146,14,22,'#d98a8a')+pa('M687 146 l10 -8 l10 8Z','#8a4a3a')+pa('M718 40 V168 M652 104 H784','none','#c9885a',4)
    +rc(650,214,150,52,'#f2a0a8',4,'#d9707e',2)+rc(656,178,138,38,'#e9f6fb',7,'#8fb8c9',2.4);
  for(i=0;i<4;i++)h+=rc(666+i*32,196,24,14,'#d9a46a',3)+ci(678+i*32,193,12,['#ff9fb2','#fff6dc','#bfe6fa','#ffd27a'][i])+ci(678+i*32,183,3.4,'#e2574c');
  h+=pa('M652 160 L540 340 L690 340 L790 190Z','#fff2b0',null,0,.1)
    +rc(0,266,800,74,'#fbe6d4');
  for(i=0;i<20;i++){h+=rc(i*40,266+((i%2)?0:37),40,37,'#f4cdbd',null,null,0,0).replace('/>',' opacity=".55"/>');h+=rc(i*40,266+((i%2)?37:0),40,37,'#fff1e2').replace('/>',' opacity=".5"/>');}
  h+=ci(140,300,2.6,'#fff',null,0,.8)+ci(520,320,2.2,'#fff',null,0,.8)+ci(330,288,2,'#fff',null,0,.8)
    +tint(o,glow(412,78,80,'#ffe9a6')+glow(740,84,60,'#ffe9a6'));
  return h+(o.inner||'');
};

/* ---------- the clockwork garden (breezy green afternoon) ---------- */
function bedFlowers(x0,cols){var s='',i;
  for(i=0;i<7;i++){var x=x0+i*11,y=262-(i%3)*3;s+=pa('M'+x+' 284 V'+(y+4),'none','#3f8a3a',2)+ci(x,y,5.4,cols[i%cols.length])+ci(x,y,2,'#fff3a0');}
  return s;}
function sprinkler(x,dir){
  var s=rc(x-4,262,8,34,'#b0802a',2)+el(x,298,13,4,'#8a6a1a')+ci(x,258,9,'#c9962a','#8a6a1a',2)+pa('M'+(x-12)+' 252 L'+(x+12)+' 252','none','#8a6a1a',3)+ci(x-12,252,2.6,'#e0a526')+ci(x+12,252,2.6,'#e0a526')
    +pa('M'+x+' 276 H'+(x-dir*11),'none','#8a6a1a',2.4)+el(x-dir*16,276,6,3.4,'#e0a526').replace('/>',' stroke="#8a6a1a" stroke-width="1.4"/>')+el(x-dir*16,276,2.6,6,'#e0a526').replace('/>',' stroke="#8a6a1a" stroke-width="1.4"/>')
    +pa('M'+(x+12*dir)+' 252 Q'+(x+30*dir)+' 224 '+(x+50*dir)+' 250','none','#7cc8f0',2.6).replace('/>',' stroke-dasharray="3 4"/>')
    +pa('M'+(x-12*dir)+' 252 Q'+(x-26*dir)+' 232 '+(x-40*dir)+' 252','none','#7cc8f0',2.4).replace('/>',' stroke-dasharray="3 4"/>');
  return s;}
ART.scenes.garden=function(o){
  var h=grad('cdgs'+(o.sky||'d'),'#86cdf2','#e9f7ff')+'<rect width="800" height="250" fill="url(#cdgs'+(o.sky||'d')+')"/>',i;
  h+=el(130,58,50,13,'#fff',.9)+el(170,48,30,11,'#fff',.9)+el(560,84,46,12,'#fff',.9)+el(600,74,28,10,'#fff',.9)+el(340,34,38,10,'#fff',.8)
    +pa('M30 120 q30 -12 60 0 t60 0 M300 70 q30 -10 60 0 t60 0 M470 40 q26 -9 52 0 t52 0','none','#fff',2.6,.75)
    +pa('M0 150 Q120 110 260 142 T520 138 T800 126 V250 H0Z','#b5e08e')+pa('M0 176 Q160 140 330 170 T640 160 T800 168 V250 H0Z','#9ad473')
    +rc(604,76,22,64,'#d9b37a')+pa('M600 78 L615 56 L630 78Z','#b8573f')+ci(615,96,8,'#fff6dc','#8a6a3a',1.6)+pa('M615 96 V90 M615 96 L619 98','none','#3b2a1d',1.4)
    +pa('M250 100 q10 -6 16 2 q-8 6 -16 -2Z','#7fc050')+pa('M324 118 q10 -6 16 2 q-8 6 -16 -2Z','#8fd060')+pa('M476 92 q10 -6 16 2 q-8 6 -16 -2Z','#7fc050')
    /* hedge */
    +rc(0,176,800,66,'#58a64a');
  for(i=0;i<32;i++)h+=ci(i*26+8,176,18,'#58a64a');
  for(i=0;i<46;i++)h+=ci((rnd(i,3)*800).toFixed(0),(184+rnd(i,9)*52).toFixed(0),3.4,'#6fbf5c',null,0,.7);
  h+=rc(0,236,800,104,'#8fcf63');
  for(i=0;i<6;i++)h+=rc(0,244+i*18,800,9,'#86c85a',null).replace('/>',' opacity=".6"/>');
  /* gate in the hedge (right) */
  h+=rc(686,126,12,118,'#6b4426',3)+rc(784,126,12,118,'#6b4426',3)+pa('M690 154 Q741 96 792 154','none','#6b4426',9)
    +'<clipPath id="cdgg"><path d="M698 244 V160 Q741 120 784 160 V244Z"/></clipPath><g clip-path="url(#cdgg)">'+rc(698,120,86,126,'#d6ecb0');
  for(i=0;i<8;i++)h+=pa('M'+(706+i*10)+' 120 V246','none','#3f4d5e',3.2);
  h+=pa('M698 190 H784 M698 226 H784','none','#3f4d5e',3.4)+'</g>'+cog(741,128,14,'#e0a526','#a67b1c',8)+ci(741,128,4,'#fff6dc')+pa('M730 242 h22','none','#a9763f',3)
    /* beds, sprinklers */
    +'<g transform="translate(62 280) scale(1 .42)">'+pa(gearD(0,0,58,47,12,.2),'#8a5a34','#6b4426',3)+ci(0,0,34,'#5a3a22',null,0,.6)+'</g>'+bedFlowers(26,['#ff9fb2','#fff6dc','#ffd27a','#bfa6f0'])
    +'<g transform="translate(740 282) scale(1 .42)">'+pa(gearD(0,0,58,47,12,.5),'#8a5a34','#6b4426',3)+ci(0,0,34,'#5a3a22',null,0,.6)+'</g>'+bedFlowers(704,['#ffd27a','#ff9fb2','#bfe6fa','#fff6dc'])
    +sprinkler(112,1)+sprinkler(650,-1)
    +pa('M70 318 q10 -6 20 0 M690 322 q10 -6 20 0 M400 326 q10 -5 18 0','none','#7bbf50',2.4);
  h+=tint(o,'');
  return h+(o.inner||'');
};

/* ---------- the lane outside the garden gate (stone, terracotta, cobbles) ---------- */
ART.scenes.gate=function(o){
  var h=grad('cdls'+(o.sky||'d'),'#9ed8f4','#fdf0d2')+'<rect width="800" height="190" fill="url(#cdls'+(o.sky||'d')+')"/>',i,x,j;
  h+=el(220,50,46,11,'#fff',.8)+el(256,42,26,9,'#fff',.8)+el(560,70,42,10,'#fff',.8)
    +pa('M0 140 Q200 120 420 100 T800 70 V190 H0Z','#a8c98a');
  var hs=[[10,100,44,36,'#e8c27a','#c8553d'],[66,96,40,42,'#8fb8d6','#a8452d'],[122,88,50,50,'#f2d0b0','#c8553d'],[190,78,42,60,'#d98a6a','#8a3a2a'],[250,76,50,62,'#c9d6a0','#b8573f'],[318,68,44,70,'#f0c8c8','#a8452d'],[380,64,54,76,'#8fb8d6','#c8553d'],[450,56,46,84,'#e8c27a','#8a3a2a'],[516,50,52,90,'#f2d0b0','#c8553d'],[586,44,46,96,'#c9a0c8','#a8452d'],[650,38,50,104,'#e8c27a','#c8553d'],[716,30,58,110,'#8fb8d6','#a8452d']];
  hs.forEach(function(q,k){h+=rc(q[0],q[1],q[2],q[3]+4,q[4],null,'#00000018',1)+pa('M'+(q[0]-4)+' '+q[1]+' L'+(q[0]+q[2]/2)+' '+(q[1]-20)+' L'+(q[0]+q[2]+4)+' '+q[1]+'Z',q[5])+rc(q[0]+q[2]*.3,q[1]+10,10,12,'#fff6dc',2,'#6b4426',1.6)+rc(q[0]+q[2]*.62,q[1]+10,10,12,'#fff6dc',2,'#6b4426',1.6)+(k%3===0?rc(q[0]+q[2]*.7,q[1]-24,7,14,'#8a4a3a'):'');});
  h+=rc(0,142,800,124,'#cbb89a');
  for(j=0;j<6;j++){h+=pa('M0 '+(164+j*20)+' H800','none','#b8a283',1.6,.8);for(i=0;i<10;i++)h+=pa('M'+(i*84+(j%2?42:0))+' '+(150+j*20)+' v14','none','#b8a283',1.6,.8);}
  h+=rc(0,134,800,12,'#a89478',3)
    +ci(20,140,12,'#5a9a4a')+ci(48,138,10,'#6fbf5c')+ci(88,141,11,'#5a9a4a')+ci(628,140,11,'#5a9a4a')+ci(660,138,10,'#6fbf5c')+ci(780,140,12,'#5a9a4a')+pa('M16 150 q-6 30 0 54 M92 150 q6 24 0 40 M774 150 q6 30 0 54','none','#5a9a4a',5,.9)
    +rc(40,188,80,22,'#2b4a8a',3,'#fff',2)+tx(80,203,9.5,'#fff','GEARWICK LANE')
    /* gate */
    +'<clipPath id="cdlg"><path d="M660 266 V196 Q660 142 722 142 Q784 142 784 196 V266Z"/></clipPath>'
    +pa('M660 266 V196 Q660 142 722 142 Q784 142 784 196 V266Z','#9fd47a')+'<g clip-path="url(#cdlg)">'+ci(690,170,16,'#6fbf5c')+ci(740,160,18,'#5a9a4a')+ci(764,190,14,'#6fbf5c')+pa('M674 166 q6 -26 20 -28','none','#7cc8f0',2.4).replace('/>',' stroke-dasharray="3 4"/>');
  for(i=0;i<8;i++)h+=pa('M'+(670+i*14)+' 130 V266','none','#2f3b4c',4.4);
  h+=pa('M660 200 H784 M660 238 H784','none','#2f3b4c',4)+'</g>'+pa('M660 266 V196 Q660 142 722 142 Q784 142 784 196 V266','none','#8a7a62',9)
    +cog(722,126,15,'#e0a526','#a67b1c',8)+ci(722,126,4.4,'#fff6dc')
    +rc(636,248,22,18,'#c8553d',3)+ci(647,244,7,'#ff9fb2')+ci(642,242,4,'#ffd27a')+rc(786,248,14,18,'#c8553d',3)
    /* lamppost */
    +rc(19,86,7,180,'#3b4658',2)+rc(11,262,23,6,'#3b4658',2)+pa('M13 86 L22 70 L31 86Z','#3b4658')+rc(15,86,14,18,'#ffe9a6',3,'#3b4658',2.4)+rc(14,104,16,4,'#3b4658')+ci(22,95,18,'#ffd27a',null,0,.2)
    +bunting(12,['#e2574c','#f2c230','#3f87c9','#5fa84f'],-10,810)
    +rc(0,266,800,74,'#b9a78f');
  for(j=0;j<4;j++)for(i=0;i<25;i++)h+=el((i*34+(j%2?17:0)).toFixed(0),(278+j*18).toFixed(0),16,7,'#c4b39a').replace('/>',' stroke="#a8967c" stroke-width="1.4" opacity=".85"/>');
  h+=tint(o,glow(22,95,50));
  return h+(o.inner||'');
};

/* ---------- the library of boxes (grey-blue and rainy) ---------- */
function books(x0,x1,yb,seed){
  var cols=['#8a3f3f','#c9962a','#3f6f8a','#4f8a6a','#7a5a8a','#d9d3c0','#a85a3a'],s='',x=x0,i=0,w,hh;
  while(x<x1-8){w=7+((i*5+seed)%5);hh=24+((i*7+seed*3)%14);if(x+w>x1)break;
    s+=rc(x,yb-hh,w,hh,cols[(i*3+seed)%7])+rc(x+1,yb-hh+4,w-2,2,'#fff6dc').replace('/>',' opacity=".5"/>');
    x+=w+1;i++;if(i%9===5){x+=10;}}
  return s;}
ART.scenes.library=function(o){
  var h=grad('cdlw','#73849d','#55657d')+'<rect width="800" height="266" fill="url(#cdlw)"/>',i,k;
  h+=rc(0,172,800,94,'#4d5c74')+rc(0,166,800,8,'#3e4a5f');
  for(i=1;i<10;i++)h+=pa('M'+(i*80)+' 174 V266','none','#445168',2);
  /* windows (rain) */
  [[214,108],[478,108]].forEach(function(w,wi){var id='cdlwin'+wi;
    h+='<clipPath id="'+id+'"><path d="'+arch(w[0],14,w[1],100)+'"/></clipPath>'+pa(arch(w[0],14,w[1],100),'#a2b0c2','#2c3447',6)
      +'<g clip-path="url(#'+id+')">'+el(w[0]+40,50,30,10,'#8895a8')+rain(w[0],14,w[1],100,18,wi+2,'#f2f7ff',.85)+pa('M'+(w[0]+20)+' 40 q2 30 -2 60 M'+(w[0]+80)+' 30 q-3 34 1 70','none','#e3efff',2,.7)+ci(w[0]+30,88,2.4,'#e3efff')+ci(w[0]+76,76,2.2,'#e3efff')+'</g>'
      +pa('M'+(w[0]+w[1]/2)+' 14 V114 M'+w[0]+' 62 H'+(w[0]+w[1]),'none','#2c3447',4);});
  h+=pa('M388 0 V30','none','#3b2a1d',2)+rc(364,30,72,34,'#e8dcc0',5,'#8a6a3a',3)+tx(400,54,19,'#3a4a5f','SHH!')
    +rc(0,0,120,266,'#2c3447')+rc(662,0,138,266,'#2c3447');
  for(k=0;k<4;k++){var yb=62+k*58;h+=books(6,114,yb,k+1)+rc(0,yb,120,6,'#4a3a2e')+books(668,794,yb,k+4)+rc(662,yb,138,6,'#4a3a2e');}
  h+=pa('M678 24 L694 266 M704 24 L720 266','none','#b98a52',5)+pa('M682 60 H708 M686 100 H712 M690 140 H716 M694 180 H720 M698 220 H724','none','#b98a52',4)
    /* pendant lamps */
    +pa('M170 0 V44 M630 0 V44','none','#2a2a2a',2)+pa('M150 62 Q170 36 190 62Z','#2f6f5a')+pa('M610 62 Q630 36 650 62Z','#2f6f5a')+ci(170,64,6,'#ffe9a6')+ci(630,64,6,'#ffe9a6')+glow(170,70,46)+glow(630,70,46)
    +pa('M160 68 L122 200 L218 200 L180 68Z','#ffe9a6',null,0,.1)+pa('M620 68 L582 200 L678 200 L640 68Z','#ffe9a6',null,0,.1)
    /* umbrella stand */
    +rc(14,236,28,32,'#5a3a2a',5)+pa('M22 236 V212 q5 -10 10 0 M32 236 L38 208','none','#d94b3d',4)+pa('M22 236 L26 206','none','#3f87c9',4)+el(34,278,22,5,'#8aa4c4',.7)
    +rc(0,266,800,74,'#3a4558')+pa('M0 290 H800 M0 316 H800','none','#2e3748',2)+pa('M90 266 v24 M250 266 v24 M410 266 v24 M570 266 v24 M730 266 v24 M170 290 v26 M330 290 v26 M490 290 v26 M650 290 v26','none','#2e3748',2)
    +el(400,314,230,16,'#2f5d6a',.55)
    +tint(o,glow(170,70,60)+glow(630,70,60));
  return h+(o.inner||'');
};

/* ---------- the post office (golden dusk) ---------- */
ART.scenes.postoffice=function(o){
  var h=grad('cdpw','#f6d99a','#e8b865')+'<rect width="800" height="266" fill="url(#cdpw)"/>',i,r,c;
  h+=rc(0,190,800,76,'#b0703c')+rc(0,184,800,8,'#7a4a24');
  for(i=0;i<10;i++)h+=rc(i*80+8,200,64,56,'none',3,'#8f5a2c',2);
  /* sign and pigeonholes */
  h+=rc(250,6,300,28,'#a8302a',6,'#e8b84a',3)+tx(400,27,18,'#ffe9a6','POST OFFICE')
    +rc(140,40,480,78,'#6b3f1f',4);
  for(r=0;r<3;r++)for(c=0;c<12;c++){var x=144+c*39.6,y=44+r*25;
    h+=rc(x.toFixed(1),y,36,22,'#3d2412',2);
    if((c*5+r*3)%4<2)h+=rc((x+5).toFixed(1),y+5,26,15,['#fff6e4','#ffe0e6','#e0f0ff','#fff0c0'][(c+r)%4],1.5,'#cbb89a',1)+pa('M'+(x+5).toFixed(1)+' '+(y+5)+' l13 8 l13 -8','none','#cbb89a',1);}
  /* left: parcels */
  h+=rc(8,226,96,40,'#c99a62',3,'#8a5a34',2)+pa('M56 226 V266 M8 246 H104','none','#6b4426',2.4)+rc(22,194,68,32,'#d9b072',3,'#8a5a34',2)+pa('M56 194 V226','none','#6b4426',2.4)+rc(36,166,42,28,'#c99a62',3,'#8a5a34',2)+pa('M57 166 V194','none','#6b4426',2.4)
    +rc(14,232,26,12,'#fff6e4',2)+rc(60,200,22,10,'#fff6e4',2)+ci(64,238,7,'#c8302e')
    /* right: window + post box */
    +pa(arch(654,24,128,128),'#f59a4a','#6b3f1f',7)+ci(716,126,32,'#fff0a0')+ci(716,126,46,'#fff0a0',null,0,.3)
    +'<clipPath id="cdpwc"><path d="'+arch(654,24,128,128)+'"/></clipPath><g clip-path="url(#cdpwc)">'+pa('M654 150 V132 L676 132 V120 L694 120 V132 L720 132 V124 L742 124 V134 L782 134 V152Z','#8a4a3a')+'</g>'+pa('M718 24 V152 M654 90 H782','none','#6b3f1f',4)
    +rc(676,178,62,88,'#c8302e',12,'#8f2a22',3)+rc(686,196,42,8,'#2a1a14',3)+tx(707,224,10,'#ffe9a6','LETTERS')+ci(707,244,6,'#e8b84a')
    +pa('M652 40 L300 340 L560 340 L782 150Z','#fff0b0',null,0,.06)
    +rc(0,266,800,74,'#a8573a');
  for(i=0;i<16;i++)h+=pa('M'+(i*50)+' 266 V340','none','#8f4630',1.8,.7);
  h+=pa('M0 292 H800 M0 318 H800','none','#8f4630',1.8,.7)+rect0(o)
    +tint(o,glow(716,126,70,'#ffd27a')+glow(400,70,120));
  return h+(o.inner||'');
};
function rect0(o){return '<rect width="800" height="340" fill="#ffb347" opacity=".08"/>';}

/* ---------- inside the clock tower (golden dusk, big gears) ---------- */
ART.scenes.clocktower=function(o){
  var h=grad('cdtw','#4a2c18','#9a6228')+'<rect width="800" height="266" fill="url(#cdtw)"/>',i,a,x,y;
  for(i=0;i<9;i++)h+=pa('M0 '+(i*30+12)+' H800','none','#3e2412',1.6,.4);
  for(i=0;i<20;i++)h+=pa('M'+(i*46+(i%2?20:0))+' '+((i%9)*30+12)+' v30','none','#3e2412',1.6,.35);
  /* the clock face, seen from inside */
  h+=ci(400,10,114,'#fff0a0',null,0,.22)+ci(400,10,104,'#ffd980','#5a3a14',11)+ci(400,10,88,'none','#c98a22',2.4,.6);
  for(i=0;i<12;i++){a=i*Math.PI/6;x=Math.cos(a);y=Math.sin(a);h+=pa('M'+(400+x*76).toFixed(1)+' '+(10+y*76).toFixed(1)+' L'+(400+x*88).toFixed(1)+' '+(10+y*88).toFixed(1),'none','#5a3a14',3.4);}
  h+=pa('M400 10 L366 62','none','#3a2410',7)+pa('M400 10 L440 92','none','#3a2410',4.4)+ci(400,10,8,'#3a2410')
    +pa('M330 120 L180 340 L330 340 L384 120Z M470 120 L470 340 L620 340 L470 120Z','#ffe9a0',null,0,.1)
    /* gears and chains */
    +cog(26,226,88,'#b07a2a','#6b4a1a',16,.1)+cog(92,40,42,'#c9962a','#7a5a1a',12,.2)+cog(776,204,90,'#b07a2a','#6b4a1a',16,.3)+cog(710,52,44,'#c9962a','#7a5a1a',12,.1)+cog(656,16,22,'#d9a83a','#7a5a1a',8)
    +pa('M150 0 V82 M640 0 V82','none','#4a3a2a',5).replace('/>',' stroke-dasharray="6 3"/>')+rc(138,82,24,36,'#6b7480',5,'#4a5360',2.4)+rc(628,82,24,36,'#6b7480',5,'#4a5360',2.4)
    +rc(0,0,800,12,'#3e2412')+pa('M0 14 L74 60 M800 14 L726 60','none','#3e2412',9)
    +rc(0,266,800,74,'#6b4423')+pa('M0 290 H800 M0 316 H800','none','#4f3018',2)+pa('M100 266 v24 M300 266 v24 M500 266 v24 M700 266 v24 M200 290 v26 M400 290 v26 M600 290 v26','none','#4f3018',2)
    +el(400,300,220,22,'#ffe9a0',.12);
  for(i=0;i<16;i++)h+=ci((rnd(i,6)*520+140).toFixed(0),(rnd(i,2)*200+60).toFixed(0),1.6,'#fff0c0',null,0,.5);
  h+=tint(o,glow(400,40,150,'#ffe08a'));
  return h+(o.inner||'');
};

/* ---------- the Wi-Fi tea café (lamplit evening) ---------- */
function teapot(x,y,c,k){
  return el(x,y-9,12,9,c)+rc(x-6,y-21,12,5,c,2)+ci(x,y-23,2.4,'#e8b84a')+pa('M'+(x+11)+' '+(y-10)+' q8 -2 9 -10','none',c,3)+pa('M'+(x-11)+' '+(y-14)+' q-9 0 -7 8 q2 4 7 3','none',c,2.4)+pa('M'+(x-8)+' '+(y-8)+' H'+(x+8),'none','#fff',1.4,.5)+(k?ci(x,y-9,3,'#fff6dc'):'');}
ART.scenes.cafe=function(o){
  var h=grad('cdcw','#3f2440','#6d3a5c')+'<rect width="800" height="266" fill="url(#cdcw)"/>',i,k,n=o.sky==='night';
  h+=rc(0,172,800,94,'#2e5a5c')+rc(0,166,800,8,'#1f3f41');
  for(i=1;i<10;i++)h+=pa('M'+(i*80)+' 174 V266','none','#244a4c',2);
  /* window */
  h+=grad('cdcws','#25275e','#f08a5a')+'<clipPath id="cdcwc"><rect x="270" y="22" width="260" height="94" rx="14"/></clipPath><g clip-path="url(#cdcwc)"><rect x="270" y="22" width="260" height="94" fill="url(#cdcws)"/>'+stars([[292,36],[330,52],[372,32],[420,44],[470,30],[510,50],[350,70],[450,66]])+pa('M270 116 V96 L296 96 V84 L318 84 V96 L350 96 V88 L372 88 V100 L420 100 V82 L446 82 V96 L480 96 V86 L500 86 V98 L530 98 V116Z','#2a1a3a')+rc(304,92,5,6,'#ffe27a')+rc(380,94,5,6,'#ffe27a')+rc(454,90,5,6,'#ffe27a')+'</g>'
    +rc(270,22,260,94,'none',14,'#7a4a2a',7)+pa('M400 22 V116 M270 68 H530','none','#7a4a2a',5)+rc(262,116,276,8,'#7a4a2a',3)
    /* string lights */
    +swag(0,400,4,14,10,['#ffd27a','#ff9fb2','#ffe9a6','#9fe0ff'],true)+swag(400,800,4,14,10,['#ffe9a6','#ff9fb2','#ffd27a','#9fe0ff'],true)
    /* pendant lamps */
    +pa('M180 0 V50 M620 0 V50','none','#2a2a2a',2)+pa('M158 72 Q180 46 202 72Z','#f0a040')+pa('M598 72 Q620 46 642 72Z','#f0a040')+ci(180,74,6,'#fff3b0')+ci(620,74,6,'#fff3b0')+glow(180,76,50)+glow(620,76,50)
    /* left shelves of teapots */
    +rc(6,50,108,188,'#2a1a2a',6,'#7a4a2a',3);
  for(k=0;k<3;k++){var sy=122+k*58;h+=rc(2,sy,116,7,'#7a4a2a',2)+teapot(30,sy,['#d9645a','#3f9fa0','#e8b84a'][k],k===1)+teapot(72,sy,['#e8b84a','#d9645a','#9a7ab5'][k],k===0)+rc(96,sy-9,12,9,'#fff6dc',3)+rc(100,sy-17,6,6,'#fff6dc',2);}
  /* right: Wi-Fi neon + counter and urn */
  h+=rc(662,34,122,76,'#2a1630',12,'#ff8fb8',3)+ci(723,72,44,'#ff8fb8',null,0,.14)
    +pa('M696 62 Q723 42 750 62 M704 72 Q723 56 742 72 M712 82 Q723 70 734 82','none','#ff8fb8',4.4)+ci(723,92,3.6,'#ff8fb8')+tx(723,106,11,'#ffd0e0','WI-FI TEA')
    +rc(650,208,150,58,'#8a4a2a',4)+rc(646,200,158,10,'#c9885a',3)+pa('M656 226 H794 M656 246 H794','none','#6b3a1f',2)
    +rc(692,148,50,50,'#c9962a',16,'#8a6a1a',3)+rc(698,138,38,12,'#d9a83a',5,'#8a6a1a',2)+ci(717,134,4,'#8a6a1a')+rc(742,170,14,6,'#8a6a1a',2)+pa('M708 160 q-3 12 0 26','none','#fff',3,.4)
    +'<path class="steam" d="M705 134 q-5 -6 0 -11 q5 -5 0 -10 M728 134 q5 -6 0 -11 q-5 -5 0 -10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/>'
    +rc(660,184,16,16,'#fff6dc',3)+rc(664,176,8,8,'#fff6dc',2)+rc(766,186,20,14,'#d9645a',3)
    +rc(0,266,800,74,'#4a2e2a')+pa('M0 290 H800 M0 316 H800','none','#3a221f',2)+pa('M90 266 v24 M250 266 v24 M410 266 v24 M570 266 v24 M730 266 v24 M170 290 v26 M330 290 v26 M490 290 v26 M650 290 v26','none','#3a221f',2)
    +el(400,312,240,16,'#3a6a6a',.45)
    +'<rect width="800" height="340" fill="#ff9a3a" opacity="'+(n?.04:.07)+'"/>'
    +(n?'<rect width="800" height="340" fill="#0c1033" opacity=".18"/>'+glow(180,76,60)+glow(620,76,60):'')
    +(o.sky==='dusk'?'<rect width="800" height="340" fill="#ff8a3d" opacity=".08"/>':'');
  return h+(o.inner||'');
};

/* ======================= props (100 x 100) ======================= */
var P=ART.props;
/* hold props */
P.screwdriver='<g transform="rotate(38 50 50)"><rect x="46.5" y="6" width="7" height="48" rx="3" fill="#aeb8c2" stroke="#7f8e9b" stroke-width="2"/><path d="M45 6 L50 -2 L55 6Z" fill="#8d9cab"/><rect x="40" y="50" width="20" height="44" rx="9" fill="#e8742a" stroke="#b8561a" stroke-width="3"/><path d="M40 62 H60 M40 72 H60 M40 82 H60" stroke="#b8561a" stroke-width="2.6"/><rect x="40" y="46" width="20" height="8" rx="3" fill="#cfd5db" stroke="#7f8e9b" stroke-width="2"/></g>';
P.mango='<path d="M20 56 Q14 22 50 16 Q88 18 84 58 Q80 90 46 90 Q24 86 20 56Z" fill="#f6a62a" stroke="#d98a1a" stroke-width="3"/><path d="M20 56 Q14 26 40 18 Q30 40 38 68 Q40 82 54 90 Q24 88 20 56Z" fill="#e8603a" opacity=".6"/><path d="M50 16 Q52 4 72 6 Q66 22 50 16Z" fill="#5fa84f" stroke="#3f8a3a" stroke-width="2"/><path d="M50 16 V8" stroke="#6b4a2a" stroke-width="3" stroke-linecap="round"/><path d="M58 30 Q72 34 74 50" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>';
P.notebook='<rect x="22" y="10" width="58" height="82" rx="7" fill="#1f8a7d"/><rect x="26" y="10" width="54" height="82" rx="6" fill="#2a9d8f"/><g fill="#fff6dc"><circle cx="30" cy="22" r="3.6"/><circle cx="30" cy="40" r="3.6"/><circle cx="30" cy="58" r="3.6"/><circle cx="30" cy="76" r="3.6"/></g><text x="56" y="66" font-size="44" font-weight="700" text-anchor="middle" fill="#fff6dc" font-family="Quicksand,sans-serif">?</text><rect x="68" y="10" width="6" height="82" fill="#e2574c" opacity=".9"/><path d="M82 70 L92 38" stroke="#e8b22a" stroke-width="6" stroke-linecap="round"/><path d="M82 70 L80 78" stroke="#3b2a1d" stroke-width="3" stroke-linecap="round"/>';
P.radio='<rect x="8" y="34" width="84" height="54" rx="10" fill="#c9885a" stroke="#8a5a34" stroke-width="4"/><circle cx="34" cy="62" r="16" fill="#f2e8d0" stroke="#8a5a34" stroke-width="3"/><g stroke="#8a5a34" stroke-width="2"><path d="M26 56 H42 M26 62 H42 M26 68 H42"/></g><circle cx="72" cy="52" r="6" fill="#e2574c"/><circle cx="72" cy="72" r="6" fill="#f2c230"/><path d="M24 34 L60 4" stroke="#6b7480" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="4" r="3" fill="#6b7480"/>';
/* world crates */
P.steps=(function(){
  return rc(14,86,24,10,'#e8b56a',2,'#a96a2a',2)+rc(38,80,24,16,'#e8b56a',2,'#a96a2a',2)+rc(62,74,24,22,'#e8b56a',2,'#a96a2a',2)+pa('M14 86 H38 M38 80 H62 M62 74 H86','none','#fff6dc',2.4,.8)
    +pa('M42 22 Q38 12 44 6','none','#8d9cab',3)+ci(44,5,4.4,'#ffd27a','#c98a22',1.6)
    +rc(20,20,60,50,'#c4d0da',13,'#8d9cab',3)+rc(12,36,9,18,COP2(),3)+rc(79,36,9,18,COP2(),3)
    +ci(50,44,17,'#46525e')+ci(50,44,14,'#a6ecff')+ci(50,45,6.4,'#1b2430')+ci(52.6,42.6,2.2,'#fff')+pa('M26 28 Q30 24 36 24','none','#fff',2.4,.7)+pa('M42 64 Q50 69 58 64','none','#1b2430',2.6);
})();
function COP2(){return '#c9702e';}
P.loops=(function(){
  var cx=50,cy=50,r=41,a0=-.6,a1=4.55,x0=cx+r*Math.cos(a0),y0=cy+r*Math.sin(a0),x1=cx+r*Math.cos(a1),y1=cy+r*Math.sin(a1),
      t=a1+Math.PI/2,hx=x1+9*Math.cos(t),hy=y1+9*Math.sin(t),ax=x1+7*Math.cos(a1),ay=y1+7*Math.sin(a1),bx=x1-7*Math.cos(a1),by=y1-7*Math.sin(a1);
  return cog(50,50,29,'#e0a526','#a67b1c',10,.15)+ci(50,50,12,'#fff6dc','#a67b1c',2.4)
    +pa('M'+x0.toFixed(1)+' '+y0.toFixed(1)+' A'+r+' '+r+' 0 1 1 '+x1.toFixed(1)+' '+y1.toFixed(1),'none','#3f87c9',7)
    +pa('M'+hx.toFixed(1)+' '+hy.toFixed(1)+' L'+(ax+0).toFixed(1)+' '+(ay+0).toFixed(1)+' L'+bx.toFixed(1)+' '+by.toFixed(1)+'Z','#3f87c9','#3f87c9',3);
})();
P.data=(function(){
  var s='',b=[[18,68,'3','#c99a62'],[24,42,'2','#d9a96a'],[16,16,'1','#c08a52']],i;
  for(i=0;i<3;i++){var q=b[i];s+=rc(q[0],q[1],64,25,q[3],4,'#8a5a34',2.6)+rc(q[0]+27,q[1],10,25,'#e8cf9a')+rc(q[0]+8,q[1]+7,18,12,'#fff6dc',2,'#8a5a34',1.4)+tx(q[0]+17,q[1]+17,11,'#3b2a1d',q[2]);}
  return s+rc(82,54,12,12,'#fff6dc',2,'#8a5a34',1.4)+tx(88,64,9,'#3b2a1d','7');
})();
P.machine=cog(38,38,31,'#c9962a','#8a6a1a',10,.1)+ci(38,38,11,'#fff6dc','#8a6a1a',2.4)
  +(function(){var s='',i;for(i=0;i<4;i++)s+=rc(50+i*10,38,5,8,'#e8b84a')+rc(50+i*10,86,5,8,'#e8b84a')+rc(40,50+i*10,8,5,'#e8b84a')+rc(88,50+i*10,8,5,'#e8b84a');return s;})()
  +rc(48,46,40,40,'#2b3a4a',6,'#1b2430',2.6)+rc(54,52,28,28,'#3f5a72',3)+ci(58,56,2.4,'#fff6dc')+pa('M62 76 V64 H70 M70 64 L76 70 M62 70 H70','none','#9fe0ff',2.4);
P.safe=pa('M16 62 q-12 -2 -9 14 q4 12 18 10','none','#d9645a',6)+pa('M72 56 Q86 50 92 34 Q94 28 88 30 Q82 36 72 46','#d9645a','#b8453a',2.4)+el(44,60,31,26,'#d9645a')+pa('M16 60 Q44 70 72 60','none','#fff6dc',3,.6)+pa('M22 44 Q44 24 66 44Z','#e8756a','#b8453a',2)+ci(44,24,6,'#e8b84a','#c98a22',2)+pa('M30 38 Q36 32 44 31','none','#fff',3,.5)
  +pa('M53 66 V58 Q53 46 65 46 Q77 46 77 58 V66','none','#8d9cab',5.5)+rc(48,64,34,28,'#e8b84a',6,'#a67b1c',3)+ci(65,76,4.4,'#5a3a14')+rc(63.4,76,3.2,8,'#5a3a14',1.4);

/* ---------- gadgets (one per chapter), 100 x 100 ---------- */
P['exact-spreader']='<g transform="rotate(-28 50 52)">'+rc(4,47,30,14,'#c99a62',7,'#8a5a34',3)+pa('M32 49 H72 Q92 49 92 55 Q92 61 72 61 H32Z','#c4d0da','#8d9cab',3)+pa('M42 52 H70','none','#fff',2.4,.7)+pa('M50 49 Q52 36 62 39 Q68 32 75 42 Q80 49 78 49Z','#d9383a','#a62323',2.4)+ci(61,42,2,'#ffb3a8')+pa('M58 61 Q56 70 60 71 Q64 70 62 61Z','#d9383a')+'</g>'+ci(22,82,9,'none','#e2574c',2.6)+ci(22,82,2.6,'#e2574c')+pa('M22 70 V74 M22 90 V94 M10 82 H14 M30 82 H34','none','#e2574c',2.4);
P['bolt-compass']=pa('M50 16 V8','none','#8d9cab',3)+ci(50,6,3.4,'#a6ecff','#7f8e9b',1.4)+ci(50,54,38,'#e0a526','#a67b1c',4)+ci(50,54,30,'#fff6dc','#a67b1c',2.4)+pa('M50 28 V32 M50 76 V80 M24 54 H28 M72 54 H76','none','#6b4426',2.4)+tx(50,45,9,'#6b4426','N')+'<g transform="rotate(38 50 54)">'+pa('M50 30 L58 54 H42Z','#e2574c','#a62323',2)+pa('M50 78 L58 54 H42Z','#2a9d8f','#1f6f66',2)+'</g>'+ci(50,54,8,'#46525e')+ci(50,54,5.4,'#a6ecff')+ci(51.6,52.4,1.8,'#fff');
P['bug-lens']=pa('M62 62 L90 90','none','#8a5a34',10)+pa('M62 62 L90 90','none','#c99a62',5)+ci(40,40,28,'#e9f9fc')+pa('M29 40 L21 36 M28 48 L20 50 M30 56 L23 62 M51 40 L59 36 M52 48 L60 50 M50 56 L57 62 M37 25 Q34 18 29 19 M43 25 Q46 18 51 19','none','#6b2a1a',2.2)+el(40,46,12,14,'#a8452d')+pa('M40 34 V60','none','#6b2a1a',1.8)+ci(40,31,6.4,'#6b2a1a')+pa('M36 30 Q38 32 40 30 M41 30 Q43 32 45 30 M37.5 35 Q40 37 42.5 35','none','#fff6dc',1.5)+pa('M63 22 Q67 28 63 31 Q59 28 63 22Z','#8fd0f5')+ci(40,40,30,'none','#e0a526',6)+pa('M16 38 Q18 28 26 22','none','#fff',3,.8);
P['job-slicer']=(function(){var s='',i;for(i=0;i<4;i++)s+=rc(8+i*22,58,17,30,'#e8b56a',3,'#a96a2a',2.4)+pa('M'+(11+i*22)+' 63 H'+(22+i*22),'none','#fff6dc',2.4,.8);
  return s+'<g transform="rotate(-10 50 30)">'+rc(18,14,58,20,'#c4d0da',3,'#8d9cab',3)+pa('M24 20 H66','none','#fff',2.4,.7)+rc(76,17,16,14,'#c99a62',5,'#8a5a34',2.4)+ci(30,24,2.6,'#46525e')+'</g>'+pa('M31 38 V50 M53 38 V50 M75 38 V50','none','#e2574c',2.4).replace('/>',' stroke-dasharray="3 3"/>');})();
P['in-out-funnel']=pa('M16 26 H84 L58 54 V66 H42 V54Z','#2a9d8f','#1f6f66',3)+pa('M22 31 H48','none','#fff',2.4,.5)+pa('M36 22 Q32 6 48 5 Q64 6 62 22 Q58 30 48 29 Q38 28 36 22Z','#f6a62a','#d98a1a',2.4)+pa('M47 6 Q53 0 60 3','none','#5fa84f',2.6)+ci(50,71,2.4,'#ff9f6a')+pa('M34 76 L38 97 H62 L66 76Z','#fff6dc','#8a5a34',3)+pa('M35.5 83 H64.5 L62 97 H38Z','#ff9f6a')+pa('M58 68 L62 82','none','#e2574c',3.4);
P['repeat-crank']=pa('M12 18 H62 L54 40 H20Z','#c99a62','#8a5a34',3)+rc(18,40,40,28,'#a9763f',5,'#6b4426',3)+rc(32,68,12,8,'#8d9cab',2,'#6b7480',2)+pa('M58 54 H78','none','#8d9cab',5)+ci(78,54,13,'#e0a526','#a67b1c',3)+ci(78,54,4,'#a67b1c')+pa('M78 54 L90 42','none','#8d9cab',4)+ci(90,41,5.4,'#e2574c','#a62323',2)+el(38,81,2.4,3.6,'#6b4a2a')+el(20,92,3,4.4,'#6b4a2a')+el(32,92,3,4.4,'#6b4a2a')+el(44,92,3,4.4,'#6b4a2a')+el(56,92,3,4.4,'#6b4a2a')+el(68,92,3,4.4,'#6b4a2a')+pa('M72 76 Q82 86 92 74','none','#3f87c9',3)+pa('M95 68 L92 79 L84 73Z','#3f87c9');
P['loop-stamp']=rc(41,6,18,34,'#e0a526',8,'#a67b1c',3)+rc(22,38,56,14,'#c99a62',4,'#8a5a34',3)+rc(28,52,44,8,'#6b4426',2)+rc(22,68,56,26,'none',3,'#e2574c',3)+rc(32,74,36,14,'none',2,'#e2574c',2.6)+rc(41,79,18,4,'#e2574c',1);
P['if-umbrella']=pa('M6 52 Q50 -10 94 52 Q82 43 72 52 Q61 43 50 52 Q39 43 28 52 Q17 43 6 52Z','#e2574c','#a62323',3)+pa('M50 6 V50 M50 8 Q30 22 28 50 M50 8 Q70 22 72 50','none','#a62323',2,.6)+pa('M50 52 V80 Q50 92 39 90','none','#6b4426',4.5)+ci(50,6,3,'#8a5a34')+pa('M84 62 Q88 68 84 71 Q80 68 84 62Z','#8fd0f5')+pa('M72 76 Q76 82 72 85 Q68 82 72 76Z','#8fd0f5')+pa('M90 78 Q94 84 90 87 Q86 84 90 78Z','#8fd0f5')+ci(16,78,6,'#f2c230','#c98a22',1.6)+pa('M16 66 V68 M6 78 H8 M26 78 H24 M9 71 L11 73 M23 71 L21 73','none','#f2c230',2);
P['switchbox']=pa('M50 36 V46','none','#6b7480',3)+pa('M30 10 L33 13 M70 10 L67 13 M20 24 H25 M75 24 H80','none','#e0a526',2.6)+ci(50,24,15,'#ffe27a','#c98a22',3)+rc(43,36,14,8,'#8d9cab',2,'#6b7480',2)+rc(10,44,80,46,'#a9763f',8,'#6b4426',3)+rc(17,50,66,34,'#c99a62',5)+rc(25,58,14,20,'#46525e',5)+pa('M32 68 V57','none','#c4d0da',5)+ci(32,55,4.6,'#e2574c')+rc(61,58,14,20,'#46525e',5)+pa('M68 68 V79','none','#c4d0da',5)+ci(68,80,4.6,'#e2574c')+ci(50,67,3,'#5fa84f');
P['arrow-chalk']='<g transform="translate(0 10)">'+rc(8,8,84,54,'#2f5d4a',4,'#a9763f',5)+pa('M20 36 H66 M54 22 L70 36 L54 50','none','#fff6dc',4.4)+pa('M22 50 H40','none','#fff6dc',2,.3)+rc(6,62,88,8,'#8a5a34',2)+rc(56,56,28,8,'#fff6dc',4,'#cbb89a',1.6)+rc(56,56,8,8,'#e0a526',3)+ci(76,12,1.4,'#fff6dc',null,0,.6)+'</g>'+ci(30,86,1.6,'#fff6dc',null,0,.8)+ci(38,90,1.2,'#fff6dc',null,0,.8);
P['until-can']=pa('M22 44 H66 L62 86 Q62 90 58 90 H30 Q26 90 26 86Z','#2a9d8f','#1f6f66',3)+pa('M26 52 Q10 54 10 68 Q12 80 28 80','none','#1f6f66',5)+pa('M28 44 Q44 22 62 44','none','#1f6f66',4.5)+pa('M64 58 L82 34','none','#1f6f66',6)+pa('M76 24 L92 36 L87 42 L72 30Z','#e0a526','#a67b1c',2.4)+pa('M30 52 V80','none','#fff',3,.4)+ci(94,50,2.4,'#7cc8f0')+ci(90,60,2.4,'#7cc8f0')+ci(86,70,2.4,'#7cc8f0')+el(82,97,10,3,'#8a5a34')+pa('M82 96 V84','none','#3f8a3a',3)+pa('M82 88 Q74 82 72 86 Q76 92 82 88Z','#5fa84f')+pa('M82 85 Q90 78 92 82 Q90 88 82 85Z','#5fa84f');
P['name-box']=pa('M36 40 Q32 18 50 15 Q68 18 64 40Z','#f6a62a','#d98a1a',3)+pa('M50 15 Q52 6 64 7 Q60 16 50 15Z','#5fa84f','#3f8a3a',2)+rc(10,38,80,12,'#d9b072',4,'#8a5a34',3)+rc(14,50,72,42,'#c99a62',5,'#8a5a34',3)+rc(28,58,44,26,'#fff6dc',3,'#8a5a34',2)+pa('M34 66 H66 M34 75 H56','none','#3b2a1d',2.6)+ci(31,61,1.8,'#8a5a34')+ci(69,81,1.8,'#8a5a34');
P['pos-stamper']=(function(){var s='',i;for(i=0;i<3;i++)s+=rc(8+i*28,68,24,24,'#fff6dc',3,'#8a5a34',2.4)+tx(20+i*28,87,16,i?'#3b2a1d':'#e2574c',String(i+1));
  return rc(10,4,16,26,'#e0a526',7,'#a67b1c',3)+rc(5,29,26,12,'#c99a62',3,'#8a5a34',3)+rc(8,41,20,6,'#6b4426',2)+pa('M18 51 V62','none','#e2574c',3)+pa('M13 58 L18 65 L23 58','none','#e2574c',3)+s+pa('M44 20 H92 M44 32 H80','none','#cbb89a',3,.6);})();
P['look-torch']=pa('M46 7 L8 60 L52 60 L46 22Z','#fff2a0',null,0,.55)+rc(8,60,26,34,'#fff6dc',4,'#8a5a34',2.6)+tx(21,84,18,'#e2574c','7')+rc(38,60,26,34,'#3f87c9',4,'#2b5f94',2.6)+pa('M51 68 L58 77 L51 86 L44 77Z','none','#9fd0f5',2)+rc(68,60,26,34,'#3f87c9',4,'#2b5f94',2.6)+pa('M81 68 L88 77 L81 86 L74 77Z','none','#9fd0f5',2)+rc(54,6,36,16,'#e0a526',6,'#a67b1c',3)+rc(44,3,12,22,'#8d9cab',3,'#6b7480',2.4)+pa('M62 10 V18 M70 10 V18 M78 10 V18','none','#a67b1c',2);
P['bubble-tongs']=pa('M50 12 Q28 30 32 62','none','#8d9cab',5.5)+pa('M50 12 Q72 30 68 62','none','#8d9cab',5.5)+pa('M50 12 L42 3 M50 12 L58 3','none','#8d9cab',4)+ci(50,12,5,'#e0a526','#a67b1c',2)+ci(32,63,4.2,'#46525e')+ci(68,63,4.2,'#46525e')+ci(41,72,9.5,'#9fe0ff','#3f87c9',2.6)+ci(59,72,9.5,'#ffb3c8','#d9707e',2.6)+pa('M37 68 Q38 64 42 63','none','#fff',2,.8)+pa('M55 68 Q56 64 60 63','none','#fff',2,.8)+pa('M34 90 Q50 100 66 90','none','#e2574c',3)+pa('M30 84 L34 92 L40 88Z','#e2574c')+pa('M70 84 L66 92 L60 88Z','#e2574c');
P['trace-clipboard']=rc(16,10,62,84,'#a9763f',6,'#6b4426',3)+rc(22,22,50,66,'#fff6e4',3,'#cbb89a',1.6)+pa('M22 38 H72 M22 54 H72 M22 70 H72 M47 22 V88','none','#8fb8c9',1.6)+tx(35,34,11,'#3b2a1d','3')+tx(60,34,11,'#e2574c','5')+tx(35,50,11,'#3b2a1d','4')+tx(60,50,11,'#3b2a1d','9')+tx(35,66,11,'#3b2a1d','7')+tx(60,66,11,'#e2574c','1')+tx(35,83,11,'#3b2a1d','2')+rc(34,5,26,14,'#e0a526',4,'#a67b1c',3)+ci(47,9,2.6,'#a67b1c')+'<g transform="rotate(25 88 66)">'+rc(84,36,8,44,'#e8b22a',2,'#c98a22',1.6)+rc(84,32,8,6,'#e2574c',2)+pa('M84 80 H92 L88 91Z','#f0d0a0')+pa('M86.6 87 H89.4 L88 91Z','#3b2a1d')+'</g>';
P['bit-lantern']=ci(50,56,38,'#ffe27a',null,0,.25)+pa('M30 24 Q50 -4 70 24','none','#6b7480',4)+rc(16,22,68,8,'#6b7480',3,'#46525e',2.4)+rc(22,30,56,52,'#fff3c0',5,'#a67b1c',3)+rc(14,80,72,11,'#6b7480',4,'#46525e',2.4)+ci(33,56,6,'#ffd23a','#c98a22',1.6)+ci(46,56,6,'#6b5a3a','#46341a',1.6)+ci(59,56,6,'#ffd23a','#c98a22',1.6)+ci(72,56,6,'#ffd23a','#c98a22',1.6)+ci(33,56,2.4,'#fff',null,0,.7)+ci(59,56,2.4,'#fff',null,0,.7)+ci(72,56,2.4,'#fff',null,0,.7);
P['pixel-specs']=(function(){var s='',c=['#e2574c','#f2c230','#5fa84f','#3f87c9','#8a5ab0','#ff9fb2','#2a9d8f','#e8742a','#9fe0ff','#fff6dc','#e2574c','#f2c230'],k,i,r;
  for(k=0;k<2;k++)for(i=0;i<3;i++)for(r=0;r<2;r++)s+='<path d="M'+(13+k*46+i*10)+' '+(37+r*15)+'h10v15h-10z" fill="'+c[(i*2+r+k*5)%12]+'"/>';
  return s+rc(8,34,40,34,'none',5,'#2a9d8f',4)+rc(54,34,40,34,'none',5,'#2a9d8f',4)+pa('M48 46 Q51 40 54 46','none','#1f6f66',4)+pa('M8 42 L2 32 M94 42 L98 32','none','#1f6f66',4);})();
P['shift-wheel']=ci(50,50,44,'#2a9d8f','#1f6f66',3)+ci(50,50,38,'none','#fff6dc',4).replace('/>',' stroke-dasharray="1.5 7.6"/>')+ci(50,50,28,'#fff6dc','#a67b1c',3)+tx(50,19,12,'#fff6dc','A')+tx(50,46,13,'#6b4426','D')+ci(50,62,5,'#e0a526','#a67b1c',2)+pa('M64 20 Q84 30 82 52','none','#e2574c',3.4)+pa('M77 46 L82 57 L88 47Z','#e2574c');
P['fde-whistle']=pa('M50 18 Q58 6 66 18','none','#e2574c',3.2)+pa('M62 20 Q70 -2 78 20','none','#3f87c9',3.2)+pa('M74 22 Q84 4 94 22','none','#5fa84f',3.2)+rc(6,46,48,20,'#e0a526',8,'#a67b1c',3)+ci(68,58,22,'#f0c24a','#a67b1c',3)+pa('M54 40 H70','none','#a67b1c',3.4)+ci(68,60,7,'#fff6dc','#a67b1c',2)+ci(88,38,6,'none','#8d9cab',3)+pa('M12 52 H46','none','#fff',2.4,.6);
P['packet-pigeons']=rc(8,30,84,62,'#a9763f',4,'#6b4426',3)+'<g fill="#3d2412"><rect x="14" y="36" width="22" height="24" rx="2"/><rect x="40" y="36" width="22" height="24" rx="2"/><rect x="66" y="36" width="22" height="24" rx="2"/><rect x="14" y="64" width="22" height="24" rx="2"/><rect x="40" y="64" width="22" height="24" rx="2"/><rect x="66" y="64" width="22" height="24" rx="2"/></g><g font-size="13" font-weight="700" fill="#e8c76a" text-anchor="middle" font-family="Quicksand,sans-serif"><text x="25" y="53">1</text><text x="77" y="53">3</text><text x="51" y="81">5</text></g><g fill="#fff6e4" stroke="#cbb89a"><rect x="42" y="44" width="18" height="15" rx="1.5"/><rect x="16" y="72" width="18" height="15" rx="1.5"/><rect x="68" y="72" width="18" height="15" rx="1.5"/></g><path d="M42 44l9 7 9-7M16 72l9 7 9-7M68 72l9 7 9-7" fill="none" stroke="#cbb89a"/>'+el(30,22,15,9,'#9aa4b0')+ci(42,14,5.4,'#9aa4b0')+pa('M46 14 L52 15.4 L46 17Z','#e8a02a')+ci(43,13,1.3,'#1b2430')+pa('M20 21 Q30 15 38 22','none','#6b7480',2.4)+pa('M28 29 V32 M34 29 V32','none','#e8a02a',2);
P['phrase-padlock']=pa('M32 42 V30 Q32 10 50 10 Q68 10 68 30 V42','none','#8d9cab',7)+rc(24,40,52,40,'#e0a526',8,'#a67b1c',3)+ci(50,56,5.4,'#5a3a14')+rc(48.4,56,3.2,12,'#5a3a14',1.4)+pa('M32 46 H44','none','#fff',2.4,.5)+pa('M50 82 V87','none','#8d9cab',3)+pa('M4 92 Q18 82 32 90 T58 90 T84 90 L96 86 L93 94 L96 98','none','#e2574c',6)+pa('M6 92 Q18 83 32 90 T58 90 T84 90','none','#fff6dc',1.8).replace('/>',' stroke-dasharray="3 3"/>');
P['too-good-gauge']=(function(){function pt(a,r){a=a*Math.PI/180;return (50+r*Math.cos(a)).toFixed(1)+' '+(72+r*Math.sin(a)).toFixed(1);}
  function arc(a,b,c){return pa('M'+pt(a,31)+' A31 31 0 0 1 '+pt(b,31),'none',c,8);}
  return pa('M6 72 A44 44 0 0 1 94 72Z','#fff6e4','#8a5a34',3)+arc(188,238,'#5fa84f')+arc(242,298,'#f2c230')+arc(302,352,'#e2574c')+pa('M50 72 L'+pt(338,30),'none','#3b2a1d',3.4)+ci(50,72,6,'#46525e')+rc(6,72,88,18,'#c99a62',4,'#8a5a34',3)+tx(84,30,16,'#e2574c','!');})();
P['think-bell']=pa('M42 20 Q50 8 58 20','none','#8a5a34',4)+pa('M22 74 Q28 70 30 50 Q32 22 50 22 Q68 22 70 50 Q72 70 78 74Z','#e0a526','#a67b1c',3)+pa('M36 36 Q40 28 46 27','none','#fff',3.4,.7)+rc(18,72,64,9,'#f0c24a',4,'#a67b1c',3)+ci(50,87,6,'#8a5a34')+ci(82,16,12,'#fff6dc','#8d9cab',2.4)+tx(82,22,16,'#6b4426','?')+ci(72,32,3,'#fff6dc','#8d9cab',1.6)+ci(76,28,2,'#fff6dc','#8d9cab',1.2);

})();
