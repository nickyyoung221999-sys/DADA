(function(){
var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
var ctx,master,dly,started=false,on=false,next=0,bar=0,B=document.getElementById('mus');
var C=[[62,66,69],[57,61,64],[59,62,66],[54,57,61],[55,59,62],[62,66,69],[55,59,62],[57,61,64]];
var M=[[78,76],[74,73],[71,69],[71,73],[74,73],[71,69],[67,66],[67,69]];
function fr(m){return 440*Math.pow(2,(m-69)/12)}
function note(m,t,d,v){var o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain(),g2=ctx.createGain();
o.type='sine';o2.type='triangle';o.frequency.value=fr(m);o2.frequency.value=fr(m)*2;g2.gain.value=.25;
o.connect(g);o2.connect(g2);g2.connect(g);
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0008,t+d);
g.connect(master);g.connect(dly);o.start(t);o2.start(t);o.stop(t+d+.05);o2.stop(t+d+.05)}
function sched(t,b){var c=C[b],m=M[b],q=.4,a=[0,1,2,1,0,1,2,1];
note(c[0]-12,t,2.8,.14);
for(var i=0;i<8;i++)note(c[a[i]],t+i*q,1.1,.07);
note(m[0],t,2.2,.15);note(m[1],t+1.6,2.2,.15)}
function tick(){while(next<ctx.currentTime+1.5){sched(next,bar);next+=3.2;bar=(bar+1)%8}}
function start(){ctx=new AC();master=ctx.createGain();master.gain.value=.6;master.connect(ctx.destination);
dly=ctx.createDelay();dly.delayTime.value=.45;var fb=ctx.createGain();fb.gain.value=.3;var wet=ctx.createGain();wet.gain.value=.3;
dly.connect(fb);fb.connect(dly);dly.connect(wet);wet.connect(master);
ctx.resume();next=ctx.currentTime+.1;setInterval(tick,500);tick();on=true;B.classList.remove('off')}
function toggle(){if(on){ctx.suspend();on=false;B.classList.add('off')}else{ctx.resume();on=true;B.classList.remove('off')}}
function first(e){if(started)return;if(e.target&&e.target.closest&&e.target.closest('#mus'))return;started=true;start()}
['click','touchend','keydown'].forEach(function(ev){document.addEventListener(ev,first)});
B.addEventListener('click',function(){if(!started){started=true;start()}else toggle()});
document.addEventListener('visibilitychange',function(){if(!started)return;if(document.hidden)ctx.suspend();else if(on)ctx.resume()});
})();
