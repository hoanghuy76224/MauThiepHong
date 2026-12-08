/* Exact source: https://zenlove.me/iframes/thiep-hong-2, inspected 08 Dec 2026.
   Fields: source layer, target selector, effect, delay. All durations 1.5s, ease.
   The reference uses a one-shot observer: threshold .1, bottom margin -50px. */
(()=>{'use strict';
const canvas=document.getElementById('canvas'),gate=document.getElementById('opening-gate'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const layers=[
[8,'[src="assets/envelope-back.webp"]','none',0],
[9,'.opening-photo','zoomIn',0],
[10,'[src="assets/envelope-front.webp"]','none',0],
[11,'[src="assets/note.webp"]','zoomIn',0],
[12,'[src="assets/bow.webp"]','zoomIn',.5],
[13,'p[style*="top:615px"]','fadeInLeft',0],
[14,'p[style*="top:804px"]','fadeInUp',.5],
[15,'img[style*="top:1572px"]','zoomIn',.5],
[16,'[src="assets/date-card.webp"]','zoomIn',.5],
[17,'p[style*="top:1926px"]','fadeInLeft',.5],
[18,'p[style*="top:1970px"]','fadeInLeft',.5],
[19,'[src="assets/heart.webp"]','none',0],
[20,'p[style*="top:1110px"]','fadeInUp',.5],
[21,'#avatar-groom','zoomIn',.5],
[22,'#avatar-bride','zoomIn',.5],
[23,'p[style*="top:1389px"][style*="left:20px"]','fadeInLeft',.5],
[24,'p[style*="top:1389px"][style*="left:255px"]','fadeInRight',.5],
[25,'[src="assets/amp.webp"]','none',0],
[26,'p[style*="top:1460px"]','fadeInUp',.5],
[27,'#countdown','fadeInUp',.5],
[28,'p[style*="top:2221px"]','fadeInUp',.5],
[29,'img[style*="top:2388px"]','zoomIn',.5],
[30,'p[style*="top:2692px"]','fadeInUp',.5],
[31,'img[style*="top:2761px"]','zoomIn',.5],
[32,'.calendar','zoomIn',.5],
[33,'p[style*="top:3470px"]','fadeInUp',.5],
[34,'img[style*="top:3612px"][style*="left:0"]','zoomIn',.5],
[35,'img[style*="top:3612px"][style*="left:229px"]','zoomIn',.5],
[36,'[src="assets/rings.png"]','none',0],
[37,'h2[style*="top:4059px"]','fadeInUp',.5],
[38,'img[style*="top:4155px"]','zoomIn',.5],
[39,'p[style*="top:4688px"]','fadeInUp',.5],
[40,'[src="assets/flowers.webp"]','none',0],
[41,'[src="assets/paper-note.webp"]','zoomIn',.5],
[42,'p[style*="top:4921px"]','fadeInUp',.5],
[43,'p[style*="top:4968px"]','fadeInUp',.5],
[2,'#album','zoomIn',.5],
[46,'p[style*="top:5710px"]','fadeInUp',.5],
[47,'.invitation-header img','zoomIn',.5],
[48,'.invitation-header h2','fadeInUp',.5],
[49,'.map','zoomIn',.5],
[50,'.event','fadeInUp',.5],
[51,'.tail-photo','zoomIn',.5],
[54,'#rsvp-form','fadeInUp',.5],
[56,'#rsvp h2','fadeInUp',.5],
[58,'.thanks-photo','zoomIn',.5],
[59,'#thankyou-heading','fadeInUp',.5],
[60,'#closing-invite','fadeInUp',.5],
[61,'#couple','fadeInUp',.5],
[62,'#canvas>h1','fadeInUp',0],
[63,'#canvas>p.names','fadeInUp',0]
];
for(const el of canvas.querySelectorAll('.reveal,.seen,.motion-layer,.motion-visible'))el.classList.remove('reveal','seen','motion-layer','motion-visible');
const observer=new IntersectionObserver(entries=>{for(const e of entries){if(!e.isIntersecting)continue;const el=e.target;Object.assign(el.style,{opacity:'1',animationName:el.dataset.motion,animationDuration:'1.5s',animationDelay:el.dataset.motionDelay+'s',animationTimingFunction:'ease',animationFillMode:'both',animationIterationCount:'1'});el.dataset.motionStarted='true';observer.unobserve(el)}},{threshold:.1,rootMargin:'0px 0px -50px 0px'});
for(const [source,selector,effect,delay] of layers)for(const el of canvas.querySelectorAll(selector)){Object.assign(el.dataset,{sourceLayer:String(source),motion:effect,motionDuration:'1.5',motionDelay:String(delay),motionEasing:'ease'});if(effect!=='none'){el.classList.add('reference-motion');if(!reduced.matches)observer.observe(el)}}
// Reference CarouselBox: zoom, 2s transition, 2s rest, two photos.
const slides=[...canvas.querySelectorAll('.cover-slide')];let active=0;
const carouselTimer=setInterval(()=>{if(slides.length<2||reduced.matches||location.hash==='#admin')return;const old=slides[active];active=(active+1)%slides.length;const next=slides[active];old.classList.remove('cover-active','ani-zoom-in');old.classList.add('ani-zoom-out');next.classList.remove('ani-zoom-out');next.classList.add('cover-active','ani-zoom-in');old.style.zIndex='1';next.style.zIndex='2';setTimeout(()=>{old.classList.remove('ani-zoom-out');old.style.zIndex=''},2000)},4000);
function geometry(){const w=gate.clientWidth,h=gate.clientHeight;if(!w||!h)return;const mid=h/2,edge=mid-h*.08,seal=Math.min(120,Math.max(78,w*.26));const curve=(dy=0)=>`M0,${edge+dy} L${w*.2},${edge+dy} C${w*.32},${edge+dy} ${w*.36},${mid+dy} ${w*.5},${mid+dy} C${w*.64},${mid+dy} ${w*.68},${edge+dy} ${w*.8},${edge+dy} L${w},${edge+dy}`;const pocket=curve(-1.5)+` L${w},${h} L0,${h} Z`;const flap=`M0,0 L${w},0 L${w},${edge} L${w*.8},${edge} C${w*.68},${edge} ${w*.64},${mid} ${w*.5},${mid} C${w*.36},${mid} ${w*.32},${edge} ${w*.2},${edge} L0,${edge} Z`;for(const svg of gate.querySelectorAll('svg'))svg.setAttribute('viewBox',`0 0 ${w} ${h}`);gate.querySelector('#gate-pocket-path').setAttribute('d',pocket);gate.querySelector('#gate-flap-path').setAttribute('d',flap);for(const p of gate.querySelectorAll('.gate-curve'))p.setAttribute('d',curve());for(const el of gate.querySelectorAll('svg rect,svg image')){el.setAttribute('width',w);el.setAttribute('height',h)}for(const [k,v] of Object.entries({'--se-tip-x':w/2+'px','--se-tip-y':h/2+'px','--se-seal-size':seal+'px','--se-invite-top':(h/2+seal/2+14)+'px','--se-flap-shift':-h*.8+'px','--se-pocket-shift':h*.55+'px'}))gate.style.setProperty(k,v)}
let opening=false;function open(){if(opening||location.hash==='#admin')return;opening=true;gate.classList.toggle('is-reduced',reduced.matches);gate.classList.add('is-opening');playMusic();setTimeout(()=>{gate.hidden=true;document.body.classList.remove('gate-closed')},reduced.matches?300:2000)}
gate.addEventListener('click',open);gate.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});if(guest)document.getElementById('gate-guest').textContent=guest;
function gateMode(){if(location.hash==='#admin'){gate.hidden=true;document.body.classList.remove('gate-closed')}else if(!opening){gate.hidden=false;document.body.classList.add('gate-closed');geometry()}}
new ResizeObserver(geometry).observe(gate);geometry();gateMode();addEventListener('hashchange',gateMode);
reduced.addEventListener('change',()=>{if(reduced.matches){observer.disconnect();for(const el of canvas.querySelectorAll('.reference-motion'))el.style.opacity='1';clearInterval(carouselTimer)}});
})();
