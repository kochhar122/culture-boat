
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

var form=document.getElementById('form');
var rules={
  name:function(v){return v.trim()?'':'Enter your name.'},
  email:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())?'':'Enter a valid email address.'},
  phone:function(v){return v.replace(/\D/g,'').length>=7?'':'Enter a contact number with at least 7 digits.'},
  project:function(v){return v.trim().length>=10?'':'Describe your project in a few words.'}
};
function check(id){
  var el=document.getElementById(id),msg=rules[id](el.value);
  document.querySelector('[data-for="'+id+'"]').textContent=msg;
  el.setAttribute('aria-invalid',msg?'true':'false');
  return !msg;
}
Object.keys(rules).forEach(function(id){document.getElementById(id).addEventListener('blur',function(){check(id)})});
form.addEventListener('submit',function(e){
  e.preventDefault();
  var ok=true,first=null;
  Object.keys(rules).forEach(function(id){if(!check(id)){ok=false;if(!first)first=id}});
  if(!ok){document.getElementById(first).focus();return}
  document.getElementById('who').textContent=document.getElementById('name').value.trim().split(' ')[0];
  app.classList.add('sent');
});