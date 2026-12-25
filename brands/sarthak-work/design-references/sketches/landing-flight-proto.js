// Scratch prototype of The Landing (DESIGN-DIRECTION 4.2). Evidence for its numbers, not a section build.
(function(){
var H=document.documentElement,D=document,MAX=40,R=[],layer,s0,s1,total,live=0,raf=0,slow=0,last=0;
function q(a){return[].slice.call(D.querySelectorAll(a))}
function box(e){var r=e.getBoundingClientRect();return{x:r.left+scrollX,y:r.top+scrollY,w:r.width,h:r.height}}
function arm(){
 stop();
 var H0=D.getElementById('lvh').offsetHeight,S=D.getElementById('svh').offsetHeight,
 src=q('[data-f]').filter(function(e){return e.getClientRects().length}),board=box(D.getElementById('t-all')),cal=box(D.getElementById('cal')),bus=box(D.getElementById('bus')),
 rows=q('.row'),quota=Math.max(3,MAX/rows.length|0),c=0,y=-1,n=0,pitch=13,r=10,rx=board.x-r-3,by=bus.y;
 s0=Math.max(board.y+board.h-S,0)+24;s1=Math.min(cal.y+cal.h+16-H0,H.scrollHeight-innerHeight-8);
 if(s1-s0<120)return finish();
 layer=D.createElement('div');layer.id='fl';layer.setAttribute('aria-hidden','true');
 R=src.map(function(e){
  var a=box(e),d=D.querySelector('[data-t="'+e.dataset.f+'"]'),b=box(d),o=a.y!=y&&y>=0;
  if(o){c+=(a.y-y)+rows[0].offsetHeight*.2;n=0}
  var fly=n++<quota,k=D.createElement('b'),h=Math.min(b.h,b.w),P=[a.x,a.y,a.w,rx,a.y,r,rx,by,r,b.x,by,r,b.x,b.y,h],L=[],t=0,i;
  y=a.y;
  for(i=0;i<4;i++)t+=L[i]=Math.abs(P[i*3+3]-P[i*3])+Math.abs(P[i*3+4]-P[i*3+1]);
  k.className=e.getAttribute('data-c');k.style.cssText='width:'+a.w+'px;height:'+a.w+'px';
  if(fly)layer.appendChild(k);
  var it={e:e,d:d,k:fly&&k,P:P,L:L,t:t,T:c,st:0};if(fly)c+=pitch;return it});
 total=Math.max.apply(0,R.map(function(i){return i.T+i.t}));if(total/(s1-s0)>10)return finish();
 D.getElementById('t-when').appendChild(layer);live=1;frame();
}
function finish(){stop();H.classList.remove('fly')}
function stop(){live=0;if(layer){layer.remove();layer=0}q('.g,.on').forEach(function(e){e.classList.remove('g','on')})}
function pose(i,d){
 var P=i.P,L=i.L,j=0,f;
 while(j<3&&d>L[j]){d-=L[j];j++}
 f=L[j]?d/L[j]:1;if(j==3)f=1-Math.pow(1-f,2);
 var b=j*3,x=P[b]+(P[b+3]-P[b])*f,y=P[b+1]+(P[b+4]-P[b+1])*f,s=P[b+2]+(P[b+5]-P[b+2])*f;
 i.k.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+s/P[2]+')';
}
function frame(){
 raf=0;var y=scrollY,now=performance.now();
 if(!live){if(y<=(s0||0)&&!H.classList.contains('fly')){H.classList.add('fly');arm()}return}
 {if(last&&now-last<120&&now-last>50){if(++slow>2)return finish()}else slow=0;last=now}
 var p=(y-s0)/(s1-s0);if(p>=1)return finish();
 p=Math.max(p,0)*total;
 for(var n=R.length;n--;){var i=R[n],d=p-i.T,st=d<=0?0:d>=i.t?2:1;
  if(st!=i.st){i.st=st;i.e.classList.toggle('g',st>0);i.d.classList.toggle('on',st>1);if(i.k)i.k.style.opacity=st==1?1:0}
  if(st==1&&i.k)pose(i,d)}
}
function go(){if(!raf)raf=requestAnimationFrame(frame)}
addEventListener('scroll',go,{passive:true});
var w=innerWidth;addEventListener('resize',function(){if(innerWidth!=w){w=innerWidth;if(live)arm()}});
q('details').forEach(function(d){d.addEventListener('toggle',function(){if(live)finish()})});
if(H.classList.contains('fly'))(window.requestIdleCallback||setTimeout)(function(){try{arm()}catch(e){finish()}});
})();
