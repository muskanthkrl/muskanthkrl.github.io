
(function(){var R=[["Trustpilot",2.4,4.2],["Google",3.9,4.4],["Indeed",3.9,4.2],["Ambition",3.2,4.4],["MouthShut",1.9,3.0],["Glassdoor",3.5,4.5]],o='';R.forEach(function(r){o+='<div class="rr"><span>'+r[0]+'</span><div class="rb"><i class="o" style="width:'+r[1]/5*100+'%"></i><em class="o" style="left:'+r[1]/5*100+'%">'+r[1].toFixed(1)+'</em><i class="n" style="width:'+r[2]/5*100+'%"></i><em class="n" style="left:'+r[2]/5*100+'%">'+r[2].toFixed(1)+'</em></div></div>'});document.getElementById('ratings').innerHTML=o;document.getElementById('yr').textContent=new Date().getFullYear()})();
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var f=document.getElementById('form');
if(f){var err=document.getElementById('err'),body=document.getElementById('formBody'),done=document.getElementById('done'),mail,txt;
f.addEventListener('submit',function(e){e.preventDefault();var v=function(i){return document.getElementById(i).value.trim()};
if(!v('f-msg')){err.textContent='Please write a short message.';return}
err.textContent='';txt=v('f-msg');
mail='mailto:thakralmuskan1@gmail.com?subject='+encodeURIComponent('Message from your website')+'&body='+encodeURIComponent(txt);
document.getElementById('preview').textContent=txt;document.getElementById('mailBtn').href=mail;body.style.display='none';done.style.display='block';try{location.href=mail}catch(x){}});
document.getElementById('copyBtn').addEventListener('click',function(){var b=this;navigator.clipboard.writeText('To: thakralmuskan1@gmail.com\n\n'+txt).then(function(){b.textContent='Copied'},function(){b.textContent='Select the text below to copy'})});
document.getElementById('resetBtn').addEventListener('click',function(){f.reset();done.style.display='none';body.style.display='grid'});
}
// reveal on scroll
var els=document.querySelectorAll('.rv');if('IntersectionObserver' in window&&!RM){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(x){io.observe(x)})}else els.forEach(function(x){x.classList.add('in')});
// count up
document.querySelectorAll('[data-n]').forEach(function(b){if(RM||!('IntersectionObserver' in window))return;var o=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;o.disconnect();var n=+b.dataset.n,s=b.dataset.s||'',t0=performance.now();(function t(t1){var k=Math.min(1,(t1-t0)/1300);b.textContent=Math.round(n*(1-Math.pow(1-k,3)))+s;if(k<1)requestAnimationFrame(t)})(t0)})},{threshold:.6});o.observe(b)});
// chat
var body=document.getElementById('chatBody');if(body){var inp=document.getElementById('chatIn'),tabs=document.querySelectorAll('.tab'),run=0;
var S=[[{me:'Help me find 5 LinkedIn post angles for a CMO launching a new product.'},{ai:'Five angles:<ul><li>The decision you almost didn\'t make</li><li>What customers told us that changed the plan</li><li>3 launch mistakes we avoided</li><li>The team behind the launch</li><li>The one metric that matters</li></ul>'},{me:'Love #2. Make it sound like her, not like AI.'},{ai:'Share two of her past posts and I\'ll match her tone, sentence length and vocabulary.'}],[{me:'Give me hook ideas for a webinar on social ads.'},{ai:'1. Clicks are cheap. Leads aren\'t.<br>2. What your affiliates actually want.<br>3. We tested 40 ad creatives. Here\'s what won.'},{me:'Turn #3 into an email subject and a 3-post promo plan.'},{ai:'Subject: "40 creatives. 1 clear winner."<br>Post 1 teaser · Post 2 speaker intro · Post 3 last call.'}]];
function w(ms){return new Promise(function(r){setTimeout(r,ms)})}
function ty(t,id){return new Promise(function(r){var i=0;(function k(){if(id!==run)return r();inp.textContent=t.slice(0,++i);if(i<t.length)setTimeout(k,22);else r()})()})}
function add(c,h){var d=document.createElement('div');d.className='msg '+c;d.innerHTML=h;body.appendChild(d);while(body.children.length>4)body.removeChild(body.firstChild);return d}
async function play(b){var id=++run;body.innerHTML='';inp.textContent='';tabs.forEach(function(t,i){t.classList.toggle('on',i===b)});
if(RM){S[b].forEach(function(m){add(m.me?'me':'bot',m.me||m.ai)});return}
for(var k=0;k<S[b].length;k++){if(id!==run)return;var m=S[b][k];if(m.me){await ty(m.me,id);await w(350);if(id!==run)return;inp.textContent='';add('me',m.me)}else{var th=add('bot','<span class="think"><i></i><i></i><i></i></span>');await w(1200);if(id!==run)return;th.innerHTML=m.ai}await w(1000)}
await w(3000);if(id===run)play((b+1)%2)}
tabs.forEach(function(t){t.addEventListener('click',function(){play(+t.dataset.b)})});play(0)}
// mobile menu
var bg=document.getElementById('burger'),mn=document.getElementById('menu');if(bg){bg.addEventListener('click',function(){var o=mn.classList.toggle('open');bg.setAttribute('aria-expanded',o)});mn.addEventListener('click',function(e){if(e.target.tagName==='A'){mn.classList.remove('open');bg.setAttribute('aria-expanded','false')}})}
})();

