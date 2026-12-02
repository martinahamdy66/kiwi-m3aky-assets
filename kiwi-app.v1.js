(function(){
if(window.__kiwiLesh)return;window.__kiwiLesh=1;
function bottom(){
if(document.querySelector('.k-bottom')||!document.body)return;
var n=document.createElement('nav');n.className='k-bottom';n.setAttribute('aria-label','Quick navigation');
var ic={home:'<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
shop:'<svg viewBox="0 0 24 24"><path d="M6 7h12l1 13H5zM9 7a3 3 0 0 1 6 0"/></svg>',
search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
chat:'<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>'};
n.innerHTML='<a href="/">'+ic.home+'Home</a><a href="/collections/Best-kids-shoes">'+ic.shop+'Shop</a><a href="/search">'+ic.search+'Search</a><a href="https://wa.me/201094064804" target="_blank" rel="noopener">'+ic.chat+'WhatsApp</a>';
document.body.appendChild(n);
}
function run(){bottom()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
new MutationObserver(function(){bottom()}).observe(document.documentElement,{childList:true,subtree:true});
})();

(function(){
function fix(){document.querySelectorAll('main button,main a,form button').forEach(function(e){
var b=getComputedStyle(e).backgroundColor.match(/\d+/g);if(!b)return;
var r=+b[0],g=+b[1],bl=+b[2];
if(g>180&&r>120&&bl<80){e.style.setProperty('background','#1c1c1c','important');e.style.setProperty('color','#fff','important');e.style.setProperty('border-radius','999px','important');}
if(bl>70&&r<70&&g<80){e.style.setProperty('background','#1c1c1c','important');e.style.setProperty('color','#fff','important');e.style.setProperty('border-radius','999px','important');}
});}
document.addEventListener('DOMContentLoaded',fix);setTimeout(fix,1200);setTimeout(fix,3000);
new MutationObserver(function(){clearTimeout(window.__kfix);window.__kfix=setTimeout(fix,300)}).observe(document.body,{childList:true,subtree:true});
})();
(function(){
function logo(h){return '<svg viewBox="180 20 540 335" style="display:block;height:'+h+'px"><g font-family="Poppins,sans-serif" text-anchor="middle" style="text-transform:none"><text x="450" y="230" font-weight="800" font-size="150" fill="#1b1f3b" letter-spacing="-6">kiw<tspan fill="#ff4f5e">i</tspan></text><text x="450" y="315" font-weight="600" font-size="52" fill="#2f5bff" letter-spacing="26">M3AKY</text></g><g fill="#ffc93c"><ellipse cx="573" cy="82" rx="17" ry="23" transform="rotate(14 573 82)"/><circle cx="560" cy="50" r="6"/><circle cx="578" cy="46" r="6"/><circle cx="594" cy="52" r="6"/></g><rect x="370" y="340" width="160" height="7" rx="3.5" fill="#29c3a0"/></svg>'}
function run(){
var hd=document.querySelector('header.default_header');
if(!hd)return;
if(!hd.querySelector('.kiwi-logo')){
var w=document.createElement('span');w.className='kiwi-logo';w.innerHTML=logo(76);
var img=hd.querySelector('img');
if(img){img.style.display='none';img.parentNode.insertBefore(w,img);}
else{var c=hd.querySelector('div');if(c)c.insertBefore(w,c.firstChild);else hd.insertBefore(w,hd.firstChild);}
}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
var n=0,iv=setInterval(function(){run();if(++n>120)clearInterval(iv)},600);
})();
(function(){
var I={
a:'https://files.easy-orders.net/1784380659113877314.png',
b:'https://files.easy-orders.net/1784380499231438862.png',
c:'https://files.easy-orders.net/1784382908145585526.png',
d:'https://files.easy-orders.net/1784382015504417729.png',
e:'https://files.easy-orders.net/1783105666834568135.jpg'
};
window.KIWI_IMG=I;
function star(){return '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M50 2l10 34 33-14-14 30 31 8-31 9 14 30-33-14-10 33-10-33-33 14 14-30-31-9 31-8-14-30 33 14z"/></svg>'}
function isHome(){return location.pathname==='/'||location.pathname===''||location.pathname==='/index.html'}
function build(){
if(!isHome())return 1;
if(document.querySelector('.sh'))return 1;
var main=document.querySelector('main.container_class')||document.querySelector('main');
if(!main)return 0;
if(document.body)document.body.classList.add('khome');
[].forEach.call(main.children,function(c){
var cls=typeof c.className==='string'?c.className:'';
if(/s-wrap|^sp$|sh/.test(cls))return;
if(c.querySelector&&c.querySelector('a[href*="/products/"]')){c.classList.add('k-keep');return}
c.classList.add('kg-hide');
});
var h=document.createElement('section');h.className='sh';
h.innerHTML='<span class="sh-st sh-st1">'+star()+'</span><span class="sh-st sh-st2">'+star()+'</span><span class="sh-st sh-st3">'+star()+'</span><span class="sh-st sh-st4">'+star()+'</span><span class="sh-st sh-st5">'+star()+'</span>'+
'<div class="sh-in"><span class="sh-k">Black Friday</span><h1>25% Off</h1><span class="sh-em">(Almost) Everything</span><a class="sh-cta" href="/collections/Best-kids-shoes">Shop Now</a></div>';
main.insertBefore(h,main.firstChild);
return 1;
}
var n=0,iv=setInterval(function(){build();if(++n>120)clearInterval(iv)},600);
function run(){build()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
(function(){
function build(g){
g.setAttribute('data-kg','1');
var imgs=[].slice.call(g.querySelectorAll('.ab-gallery-slide')).map(function(s){return s.getAttribute('data-src')||(s.querySelector('img')||{}).src}).filter(Boolean);
if(!imgs.length)return;
var w=document.createElement('div');w.className='kg';w.setAttribute('dir','ltr');
w.innerHTML='<div class="kg-top"><span class="kg-no">N° <b class="kg-cur">01</b> / '+String(imgs.length).padStart(2,'0')+'</span><span class="kg-hint">Drag to explore</span></div><div class="kg-track">'+imgs.map(function(s,i){return '<div class="kg-slide'+(i?'':' on')+'"><img draggable="false" src="'+s+'" alt=""></div>'}).join('')+'</div><div class="kg-bar"><button class="kg-a kg-prev" aria-label="prev">&#8592;</button><div class="kg-dots">'+imgs.map(function(s,i){return '<i class="'+(i?'':'on')+'"></i>'}).join('')+'</div><button class="kg-a kg-next" aria-label="next">&#8594;</button></div>';
g.parentNode.insertBefore(w,g);g.classList.add('kg-orig');
var t=w.querySelector('.kg-track'),sl=[].slice.call(t.children),dots=w.querySelectorAll('.kg-dots i'),cur=w.querySelector('.kg-cur'),idx=0;
function act(){var c=t.scrollLeft+t.clientWidth/2,b=0,bd=1e9;sl.forEach(function(s,i){var d=Math.abs(s.offsetLeft+s.offsetWidth/2-c);if(d<bd){bd=d;b=i}});idx=b;sl.forEach(function(s,i){s.classList.toggle('on',i==b)});[].forEach.call(dots,function(d,i){d.classList.toggle('on',i==b)});cur.textContent=String(b+1).padStart(2,'0')}
function go(i){i=Math.max(0,Math.min(sl.length-1,i));t.scrollTo({left:sl[i].offsetLeft-(t.clientWidth-sl[i].offsetWidth)/2,behavior:'smooth'})}
t.addEventListener('scroll',function(){requestAnimationFrame(act)});
w.querySelector('.kg-prev').onclick=function(){go(idx-1)};w.querySelector('.kg-next').onclick=function(){go(idx+1)};
[].forEach.call(dots,function(d,i){d.onclick=function(){go(i)}});
sl.forEach(function(s,i){s.onclick=function(){if(!moved)go(i)}});
var down=false,sx=0,sc=0,moved=false;
t.addEventListener('mousedown',function(e){down=true;moved=false;sx=e.pageX;sc=t.scrollLeft;t.classList.add('drag')});
window.addEventListener('mousemove',function(e){if(!down)return;var d=e.pageX-sx;if(Math.abs(d)>4)moved=true;t.scrollLeft=sc-d});
window.addEventListener('mouseup',function(){if(!down)return;down=false;t.classList.remove('drag');setTimeout(function(){moved=false},50);act();go(idx)});
setTimeout(function(){go(0);act()},100);
var h=[].slice.call(document.querySelectorAll('h2.variation_name')).filter(function(x){return x.textContent.trim()=='Colour'})[0];
if(h){var box=h.parentElement.parentElement,opts=[].slice.call(box.querySelectorAll('.button_variation'));
if(opts.length){var c=document.createElement('div');c.className='kg-colors';c.innerHTML='<span class="kg-cl">Colour</span>'+opts.map(function(o,i){return '<button class="kg-chip" data-i="'+i+'">'+o.textContent.trim()+'</button>'}).join('');
w.appendChild(c);box.classList.add('kg-hide');
var chips=[].slice.call(c.querySelectorAll('.kg-chip'));
function sync(){opts.forEach(function(o,i){chips[i].classList.toggle('on',o.getAttribute('aria-checked')=='true')})}
chips.forEach(function(b,i){b.onclick=function(){opts[i].click();setTimeout(sync,80)}});
new MutationObserver(sync).observe(box,{attributes:true,subtree:true,attributeFilter:['aria-checked','class']});sync()}}
}
setInterval(function(){var g=document.querySelector('.ab-gallery:not([data-kg])');if(g&&g.querySelector('.ab-gallery-slide')&&!g.previousElementSibling?.classList?.contains('kg'))build(g)},700);
})();
(function(){
if(location.pathname!=='/'&&location.pathname!=='/index.html')return;
var I=window.KIWI_IMG||{a:'https://files.easy-orders.net/1784380659113877314.png',b:'https://files.easy-orders.net/1784380499231438862.png',c:'https://files.easy-orders.net/1784382908145585526.png',d:'https://files.easy-orders.net/1784382015504417729.png',e:'https://files.easy-orders.net/1783105666834568135.jpg'};
function cat(href,bg,img,label){return '<a class="sc-t" href="'+href+'"><span class="sc-ph"><img src="'+img+'" alt="" loading="lazy"></span><span class="sc-l">'+label+'</span></a>'}
function gift(href,img,name,d,l){return '<a class="sg-t" href="'+href+'"><span class="sg-ph"><img src="'+img+'" alt="" loading="lazy"></span><span class="sg-n">'+name+'</span><span class="sg-d">'+d+'</span><span class="sg-a">'+l+'</span></a>'}
function ft(icon,t,s){return '<div class="sf-i">'+icon+'<b>'+t+'</b><span>'+s+'</span></div>'}
function build(){
if(document.querySelector('.s-wrap .sc'))return 1;
var hero=document.querySelector('.sh');if(!hero)return 0;
var sp=document.createElement('div');sp.className='sp';sp.textContent='Fast delivery with multiple shipping partners · Cash on delivery';
hero.parentNode.insertBefore(sp,hero);
var wrap=document.createElement('div');wrap.className='s-wrap';
wrap.innerHTML=
'<section class="sc"><div class="sc-g">'+
cat('/collections/park-V20TWKH2','pink',I.b,'Girls')+
cat('/collections/Kidsshoes','blue',I.c,'Boys')+
cat('/collections/Best-kids-shoes','gold',I.e,'Best sellers')+
cat('/collections/Fruts-Canvas','green',I.d,'New in')+
'</div></section>'+
'<section class="se"><div class="se-g">'+
'<div class="se-p se-p1"><div class="se-t"><h3>The Iconic Ballerina</h3><p>Imported materials and a soft bow for every occasion.</p><a href="/collections/park-V20TWKH2">Shop ballerinas</a></div><div class="se-ph"><img src="'+I.b+'" alt="" loading="lazy"></div></div>'+
'<div class="se-p se-p2"><div class="se-t"><h3>Ready for rain and winter</h3><p>Waterproof canvas that is easy to clean.</p><a href="/collections/Fruts-Canvas">Shop canvas</a></div><div class="se-ph"><img src="'+I.c+'" alt="" loading="lazy"></div></div>'+
'</div></section>';
var wrap2=document.createElement('div');wrap2.className='s-wrap s-wrap2';
wrap2.innerHTML=
'<section class="sr"><h2>What our customers say</h2><div class="sr-g">'+
'<div><p class="sr-q">"Honestly, I love your packaging so much."</p><span class="sr-n">Om Geny</span><span class="sr-s">Facebook</span></div>'+
'<div><p class="sr-q">"The Eid order was lovely 🥰 and the way you treat customers says it all."</p><span class="sr-n">Haneen</span><span class="sr-s">Facebook</span></div>'+
'<div><p class="sr-q">"Beautiful, beautiful, beautiful 🥰 I ordered before and honestly loved the packaging and the colours."</p><span class="sr-n">mariam</span><span class="sr-s">Facebook</span></div>'+
'</div><p class="sr-note">Reviews translated from Arabic.</p></section>'+
'<section class="ss"><div class="ss-in"><h2>Imported children\'s shoes</h2>'+
'<p>At KIWI we hand-pick imported children\'s shoes in comfortable materials for their first steps: <a href="/collections/park-V20TWKH2">soft ballerinas for girls</a>, <a href="/collections/Kidsshoes">practical sneakers for boys</a>, and <a href="/collections/Fruts-Canvas">light canvas</a> made for play.</p>'+
'<p>Every pair is chosen by us, and we help you pick the right size on WhatsApp. Cash on delivery after you check your order, with exchange or return within 14 days.</p>'+
'</div></section>'+
'';var wrapF=document.createElement('div');wrapF.className='s-wrap s-wrapf';wrapF.innerHTML='<section class="sf"><div class="sf-g">'+
ft('<svg viewBox="0 0 24 24"><path d="M2 7h11v9H2zM13 10h5l4 4v2h-9z"/><circle cx="6" cy="18" r="1.6"/><circle cx="18" cy="18" r="1.6"/></svg>','Fast delivery','Multiple shipping partners')+
ft('<svg viewBox="0 0 24 24"><path d="M4 8a9 9 0 0 1 16 0M4 8l2 6 3-3M20 8l-2 6-3-3M6 14v4h5"/></svg>','Exchange and returns','Within 14 days of delivery')+
ft('<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>','WhatsApp support','For all your questions')+
ft('<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="13" rx="1.5"/><path d="M2 10h20"/></svg>','Cash on delivery','Pay after you check your order')+
'</div></section>';
hero.parentNode.insertBefore(wrap,hero.nextSibling);
[].forEach.call(document.querySelectorAll('.s-wrap2,.s-wrapf'),function(e){e.remove()});var kid=window.__kwid=(window.__kwid||0)+1;var pn=0,piv=setInterval(function(){if(window.__kwid!==kid||++pn>150)return clearInterval(piv);var ko=document.querySelector('main .ko');if(ko&&ko.parentNode){if(ko.nextElementSibling!==wrapF)ko.parentNode.insertBefore(wrapF,ko.nextSibling)}else if(!wrapF.parentNode&&hero.parentNode)hero.parentNode.insertBefore(wrapF,hero.nextSibling);if(wrap.parentNode&&wrap.nextElementSibling!==wrap2)wrap.parentNode.insertBefore(wrap2,wrap.nextSibling)},300);

[].slice.call(document.querySelectorAll('div.content_container,section')).forEach(function(s){
var t=s.textContent.trim().slice(0,40);
if(/اراء العملاء|آراء العملاء|أراء العملاء|مميزاتنا|تسوق حسب الفئة|Customer reviews|Why choose us|Shop by category/.test(t)&&!s.closest('.s-wrap'))s.style.display='none';
});
return 1;
}
function hideTheme(){
var rx=/أقوي الخصومات|شهادات العملاء|اراء العملاء|أراء العملاء|Best discounts|Customer reviews|Testimonials/;
[].forEach.call(document.querySelectorAll('main > div.content_container, main > div, main > section'),function(c){
if(c.className&&/s-wrap|sp$/.test(c.className))return;
if(c.querySelector('.ab-plist'))return;
if(c.querySelector('.s-wrap')&&c.innerText.length>1500)return;
var t=(c.innerText||'').slice(0,240);
if(rx.test(t)&&!(c.innerText||'').indexOf('كلامكم بيسعدنا')>=0){c.style.setProperty('display','none','important')}
});
}
[300,900,1800,3000,5000].forEach(function(d){setTimeout(hideTheme,d)});
function renameTitle(){[].forEach.call(document.querySelectorAll('.ab-plist-header *'),function(e){if(e.children.length===0&&/أقوي الخصومات|Best discounts/.test(e.textContent))e.textContent='Selected pieces'})}
[300,900,1800,3000,5000,8000].forEach(function(d){setTimeout(renameTitle,d)});
var n=0,iv=setInterval(function(){build();if(++n>120)clearInterval(iv)},600);
function run(){build()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
(function(){
var I={a:'https://files.easy-orders.net/1784380659113877314.png',b:'https://files.easy-orders.net/1784380499231438862.png',c:'https://files.easy-orders.net/1784382908145585526.png',d:'https://files.easy-orders.net/1784382015504417729.png',e:'https://files.easy-orders.net/1783105666834568135.jpg'};
function gift(href,img,name,d,l){return '<a class="sg-t" href="'+href+'"><span class="sg-ph"><img src="'+img+'" alt="" loading="lazy"></span><span class="sg-n">'+name+'</span><span class="sg-d">'+d+'</span><span class="sg-a">'+l+'</span></a>'}
function nav(){var n=[].filter.call(document.querySelectorAll('header.default_header div'),function(d){return d.children.length>3&&[].every.call(d.children,function(ch){return ch.tagName==='A'})})[0]||document.querySelector('header.default_header nav');if(!n)return;var a=n.querySelector('.k-gifts');if(!a){a=document.createElement('a');a.href='/pages/gifts';a.className='k-gifts';a.textContent='GIFTS'}[].forEach.call(document.querySelectorAll('.k-gifts'),function(x){if(x!==a)x.remove()});if(a.parentNode!==n){n.insertBefore(a,n.lastChild)}}
function page(){
if(location.pathname.replace(/\/$/,'')!=='/pages/gifts')return;
var c=document.querySelector('.page_content');if(!c||c.querySelector('.sg'))return;
[].forEach.call(document.querySelectorAll('main h1,main h2,.app_container h1,.app_container h2'),function(h){if(!c.contains(h)&&(h.textContent||'').trim()==='Gifts'){h.style.setProperty('display','none','important');var p=h.parentElement;while(p&&p!==document.body&&(p.textContent||'').trim()==='Gifts'){p.style.setProperty('padding-top','0','important');p.style.setProperty('padding-bottom','0','important');p=p.parentElement}}});c.classList.remove('prose');c.style.maxWidth='none';
c.innerHTML='<div class="sg-bc"><a href="/">Home</a> › Gifts</div>'+
'<section class="sg"><div class="sg-sp"><div class="sg-ph"><img src="'+I.a+'" alt="" loading="lazy"></div><div><h3>The KIWI Gift Guide</h3><p>Whether you know exactly what you want or need an idea, pick a little pair from our selection.</p></div></div>'+
'<div class="sg-h"><h2>Gifts for children</h2></div>'+
'<div class="sg-st">'+
'<a class="sg-s" href="/collections/park-V20TWKH2"><img src="'+I.b+'" alt="" loading="lazy">Ballerinas</a>'+
'<a class="sg-s" href="/collections/Kidsshoes"><img src="'+I.c+'" alt="" loading="lazy">Sneakers</a>'+
'<a class="sg-s" href="/collections/Fruts-Canvas"><img src="'+I.d+'" alt="" loading="lazy">Canvas</a>'+
'<a class="sg-s" href="/collections/Best-kids-shoes"><img src="'+I.e+'" alt="" loading="lazy">Best sellers</a>'+
'<a class="sg-s" href="/collections/Best-kids-shoes"><img src="'+I.a+'" alt="" loading="lazy">New in</a>'+
'</div><div class="sg-g">'+
gift('/collections/park-V20TWKH2',I.a,'Gifts for girls','Soft ballerinas in imported materials for every occasion.','Shop gifts for girls')+
gift('/collections/Kidsshoes',I.c,'Gifts for boys','Practical sneakers made for play.','Shop gifts for boys')+
'</div></section>';
}
function run(){nav();page()}
run();var n=0,iv=setInterval(function(){run();if(++n>80)clearInterval(iv)},400);setInterval(nav,900);
new MutationObserver(function(){clearTimeout(window.__kg);window.__kg=setTimeout(run,250)}).observe(document.documentElement,{childList:true,subtree:true});
})();
(function(){
var D={'اللون':'Color','مقاسات':'Size','رمادي':'Grey','نبيتي':'Burgundy','بيج':'Beige','مينت جرين':'Mint green','تركواز':'Turquoise','تراكواز':'Turquoise','زيتي':'Olive','أبيض':'White','ابيض':'White','كافي':'Coffee','المحافظة':'Governorate','القاهرة':'Cairo','الجيزة':'Giza','مدن جديدة':'New Cities','قليوبية':'Qalyubia','الاسكندرية':'Alexandria','المنوفية':'Monufia','الفيوم':'Fayoum','الغربية':'Gharbia','الشرقية':'Sharqia','الاسماعيلية':'Ismailia','السويس':'Suez','دمياط':'Damietta','راس البر':'Ras El Bar','البحيرة':'Beheira','بورسعيد':'Port Said','طنطا':'Tanta','الدقهلية':'Dakahlia','كفر الشيخ':'Kafr El Sheikh','المنصورة':'Mansoura','الغردقة':'Hurghada','اسيوط':'Assiut','سوهاج':'Sohag','قنا':'Qena','المنيا':'Minya','بني سويف':'Beni Suef','البحر الاحمر':'Red Sea','شرم الشيخ':'Sharm El Sheikh','الوادي الجديد':'New Valley','الاقصر':'Luxor','اسوان':'Aswan','مرسي مطروح':'Marsa Matrouh','منشأة القناطر':'Monshaat El Qanater','ضواحي الجيزه':'Giza Suburbs','سياسة الشحن 🥝':'Shipping Policy 🥝','سياسة الأستبدال والأسترجاع 🥝':'Exchange & Return Policy 🥝','سياسة الدفع عند الاستلام 🥝':'Cash on Delivery Policy 🥝','يرجي كتابة الأسم الحقيقي':'Full name','يرجى كتابة الأسم الحقيقي':'Full name','رقم الهاتف':'Phone number','رقم هاتف بديل':'Alternative phone number','العنوان بالتفصيل':'Detailed address','البريد الالكتروني':'Email','ملاحظات':'Notes'};
var tm=0;
function run(){
tm=0;
var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
while(n=w.nextNode()){var s=n.nodeValue.trim();if(s&&D[s]!==undefined&&!(n.parentNode&&n.parentNode.closest&&n.parentNode.closest('[class*="whatsapp"],[id*="whatsapp"],a[href*="wa.me"]')))n.nodeValue=n.nodeValue.replace(s,D[s]);}
document.querySelectorAll('input[placeholder],textarea[placeholder]').forEach(function(i){var p=i.getAttribute('placeholder').trim();if(D[p]!==undefined)i.setAttribute('placeholder',D[p]);});
}
function sched(){if(!tm)tm=setTimeout(run,250);}
function go(){run();new MutationObserver(sched).observe(document.body,{childList:true,subtree:true,characterData:true});}
if(document.body)go();else document.addEventListener('DOMContentLoaded',go);
})();
(function(){var css='.kb{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);width:min(400px,calc(100% - 24px));background:#fff;border:1px solid #f0e3c4;border-radius:14px;box-shadow:0 8px 28px rgba(27,31,59,.16);padding:10px 14px 8px;z-index:60;font-family:inherit;color:#1b1f3b}'+
'.kb-t{display:flex;justify-content:space-between;font-size:12.5px}.kb-t b{color:#d93a49}.kb-p{color:#d93a49;font-weight:700}'+
'.kb-tr{position:relative;height:4px;background:#f0e3c4;border-radius:4px;margin:14px 10px 6px}.kb-f{position:absolute;left:0;top:0;height:100%;width:0;background:#ff4f5e;border-radius:4px;transition:width .4s}'+
'.kb-n{position:absolute;top:-9px;width:22px;height:22px;border-radius:50%;background:#fff;border:1px solid #f0e3c4;display:grid;place-items:center;font-size:11px;transform:translateX(-50%)}'+
'.kb-l{display:flex;justify-content:space-between;font-size:10px;color:#8a8aa0}'+
'.ko{margin:28px auto;max-width:1200px;padding:0 16px;font-family:inherit}.ko-w{display:grid;grid-template-columns:minmax(0,380px) 1fr;border-radius:20px;overflow:hidden;background:linear-gradient(160deg,#ff4f5e,#d93a49 60%,#8f1f2c);color:#fff7e6}'+
'.ko-c{padding:34px 28px}.ko-e{font-size:10px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;opacity:.85;display:flex;gap:9px;align-items:center;margin-bottom:20px}.ko-e i{width:24px;height:24px;border:1px solid rgba(255,255,255,.4);border-radius:50%;display:inline-block}'+
'.ko h2{font-size:36px;line-height:1.08;font-weight:700;letter-spacing:-1.2px;margin:0;color:#fff!important}.ko-a{display:block;width:48px;height:2px;background:#ffc93c;margin:18px 0}.ko-d{font-size:13px;line-height:1.7;opacity:.9}'+
'.ko-s{margin-top:26px}.ko-i{display:flex;gap:13px;align-items:center;padding:8px 0}.ko-ic{width:39px;height:39px;border-radius:50%;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.35);display:grid;place-items:center;font-size:16px;flex:none}.ko-i div{flex:1}.ko-i strong{display:block;font-size:13px}.ko-i span{font-size:11px;opacity:.8}.ko-i em{font-style:normal;font-size:10px;font-weight:700;letter-spacing:1.2px;opacity:.5}'+
'.ko-pn{margin-top:22px;border:1px solid rgba(255,255,255,.3);border-radius:14px;padding:16px;background:rgba(0,0,0,.12)}.ko-ph{display:flex;justify-content:space-between;font-size:12px;font-weight:700}.ko-tr{height:4px;background:rgba(255,255,255,.25);border-radius:4px;margin:16px 0 12px}.ko-ft{display:flex;justify-content:space-between;font-size:11px;opacity:.85}'+
'.ko-r{display:flex;flex-direction:column;justify-content:center;align-items:center;padding:30px;text-align:center;background:#fff7e6;color:#1b1f3b}.ko-r b{font-size:60px;color:#ff4f5e;line-height:1}.ko-r p{margin:10px 0 18px;font-size:14px}.ko-r a{background:#1b1f3b;color:#fff;padding:12px 28px;border-radius:999px;font-size:13px;text-decoration:none}'+
'@media(max-width:800px){.ko-w{grid-template-columns:1fr}.ko h2{font-size:30px}}';function it(ic,t,s,n){return '<div class="ko-i"><span class="ko-ic">'+ic+'</span><div><strong>'+t+'</strong><span>'+s+'</span></div><em>'+n+'</em></div>'}function build(){if(location.pathname!=='/'||document.querySelector('.ko'))return;var h=document.querySelector('section.sh');if(!h)return;if(!document.getElementById('kcss')){var s=document.createElement('style');s.id='kcss';s.textContent=css;document.head.appendChild(s)}var o=document.createElement('div');o.className='ko k-keep';o.innerHTML='<div class="ko-w"><div class="ko-c"><div class="ko-e"><i></i>Exclusive offer</div><h2>Buy 3. Get 1 Free.<span class="ko-a"></span></h2><div class="ko-d">Add four items to your cart and the lowest-priced one is on us.</div><div class="ko-s">'+
it('&#128717;','Choose any 3 items','Add your favourite pairs to the cart.','01')+it('&#127873;','Your 4th item is free','Add one more and the cheapest is free.','02')+
'</div><div class="ko-pn"><div class="ko-ph"><span>Your offer progress</span><span>0 / 4</span></div><div class="ko-tr"></div><div class="ko-ft"><span>Add your first item to get started.</span><span>&#127873;FREE ITEM</span></div></div></div>'+
'<div class="ko-r"><b>3+1</b><p>Pick any three, get the fourth free.</p><a href="/collections/Best-kids-shoes">Discover the collection</a></div></div>';h.parentNode.insertBefore(o,h.nextSibling);if(!document.querySelector('.kb')){var b=document.createElement('div');b.className='kb';b.innerHTML='<div class="kb-t"><span><span class="kb-m">Add any 3 items and get the 4th <b>FREE.</b></span></span><span class="kb-p">0%</span></div><div class="kb-tr"><div class="kb-f"></div><span class="kb-n" style="left:0">&#128717;</span><span class="kb-n" style="left:100%">&#127873;</span></div><div class="kb-l"><span>First Item</span><span>Free Gift</span></div>';document.body.appendChild(b)}}function upd(){fetch('https://api.easy-orders.net/api/v1/cart-items/guest?guest_id='+JSON.parse(localStorage.getItem('guest-id')).state.guestId+'&limit=100').then(function(r){return r.json()}).then(function(j){var a=Array.isArray(j)?j:(j.data||[]),n=0;a.forEach(function(x){n+=(+x.quantity||0)});var k=Math.min(n,4),pc=Math.round(k/4*100),m=document.querySelector('.kb-m'),p=document.querySelector('.kb-p'),f=document.querySelector('.kb-f');if(!m)return;m.innerHTML=n>=4?'Your <b>FREE gift</b> is unlocked!':(n===0?'Add any 3 items and get the 4th <b>FREE.</b>':'Add <b>'+(4-n)+' more</b> to unlock your <b>FREE gift.</b>');p.textContent=pc+'%';f.style.width=pc+'%';var c=document.querySelector('.ko-ph span:last-child'),t=document.querySelector('.ko-ft span:first-child'),tr=document.querySelector('.ko-tr');if(c){c.textContent=k+' / 4';t.textContent=n>=4?'Unlocked: the cheapest item in your cart is free.':(n===0?'Add your first item to get started.':'Add '+(4-n)+' more to unlock your free item.');tr.style.background='linear-gradient(90deg,#ffc93c '+pc+'%,rgba(255,255,255,.25) '+pc+'%)'}}).catch(function(){});}build();upd();setInterval(upd,3000);var n=0,iv=setInterval(function(){build();if(++n>40)clearInterval(iv)},400);})();
(function(){var CODE='KIWIBF25X',BUSY=0;function qty(){var s=0;[].forEach.call(document.querySelectorAll('button[aria-label="Increase quantity"]'),function(b){var p=b.parentElement&&b.parentElement.querySelector('p');var n=p?parseInt(p.textContent,10):1;s+=isNaN(n)?1:n});if(!s){var l=[].filter.call(document.querySelectorAll('label'),function(x){return x.textContent.trim()=='Items Count'})[0],q=l&&l.parentElement.querySelector('p');s=q?parseInt(q.textContent,10)||0:0}return s}function sw(){if(BUSY)return;var inp=document.getElementById('checkout-coupon-input')||document.getElementById('in-product-coupon-input');if(!inp)return;var sec=inp.closest('.checkout_discount_section');if(!sec)return;var n=qty();if(!n){if(inp.id==='in-product-coupon-input')n=1;else return}var chips=sec.querySelector('.checkout_applied_coupons');var has=chips&&chips.textContent.toUpperCase().indexOf(CODE)>-1;if(n<4&&!has){BUSY=1;var set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;set.call(inp,CODE);inp.dispatchEvent(new Event('input',{bubbles:true}));setTimeout(function(){var b=sec.querySelector('button:not([aria-label])');if(b&&!b.disabled)b.click();setTimeout(function(){BUSY=0},2500)},300);}else if(n>=4&&has){BUSY=1;var c=chips.querySelector('button[aria-label="Cancel"]');if(c)c.click();setTimeout(function(){BUSY=0},2500);}}setInterval(sw,900);})();
