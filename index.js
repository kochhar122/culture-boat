var app=document.getElementById('app'),burger=document.getElementById('burger');
function toggle(open){app.classList.toggle('open',open);burger.setAttribute('aria-expanded',open);burger.setAttribute('aria-label',open?'Close menu':'Open menu')}
burger.addEventListener('click',function(){toggle(!app.classList.contains('open'))});
document.querySelectorAll('.menu .cols a').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();toggle(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape')toggle(false)});
var tw=document.getElementById('tw'),td=document.getElementById('td');
if(!window.matchMedia('(prefers-reduced-motion:reduce)').matches){
  (function loop(t){
    td.setAttribute('scale',(7+4*Math.sin(t/1200)).toFixed(2));
    var f=.01+.004*Math.sin(t/2500);
    tw.setAttribute('baseFrequency',f.toFixed(4)+' '+(f*1.2).toFixed(4));
    requestAnimationFrame(loop);
  })(0);
}