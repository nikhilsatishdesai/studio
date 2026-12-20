const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
function clock(){$('#clock').textContent=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit',hour12:true}).format(new Date())}
clock();setInterval(clock,15000)
const frames=[['ira','teekhi','TEEKHI'],['boy','republic','Republic of Ideas'],['sun','skin','Skin Report'],['villa','villa','Azure Cliff'],['poster_rain','taal','TAAL Athletics'],['train','motion','Motion studies']]
let pos=0
$('#deck').innerHTML=frames.map(([k,id,t])=>`<a href="#project/${id}" aria-label="View ${t}"><img draggable="false" src="${src(k)}" alt="${t}"></a>`).join('')
function spin(dir){
 pos=(pos+dir+frames.length)%frames.length
 all('#deck a').forEach((a,i)=>{let d=(i-pos+frames.length)%frames.length;a.className=['front','right','far','far','far','left'][d];a.inert=d>1&&d<5})
 $('#chosen').href='#project/'+frames[pos][1];$('#chosen').textContent=frames[pos][2]+' ↗'
}
spin(0);$('#prev').onclick=()=>spin(-1);$('#next').onclick=()=>spin(1)
let start
$('#deck').ontouchstart=e=>start=e.touches[0].clientX
$('#deck').ontouchend=e=>{let d=e.changedTouches[0].clientX-start;if(Math.abs(d)>38){e.preventDefault();spin(d<0?1:-1)}}
const filters=['All','Film','Campaigns','Animation','Design','Client']
$('.filters').innerHTML=filters.map((k,i)=>`<button aria-pressed="${i===0}">${k}</button>`).join('')
$('#collection').innerHTML=projects.map((p,i)=>`<a class="card" href="#project/${p.key}" data-cat="${p.cat}"><div class="cardImg"><img src="${src(p.cover)}" alt="" loading="${i<2?'eager':'lazy'}"><span>↗</span></div><div class="descr"><h3>${p.title}</h3><span>${p.type}</span></div></a>`).join('')
const posters=$('.card[href$="taal"] .cardImg')
posters.querySelector('img').remove()
posters.insertAdjacentHTML('afterbegin',['rain','over','mud'].map(n=>'<img loading="lazy" src="media/poster_'+n+'.webp" alt="">').join(''))
all('.filters button').forEach(b=>b.onclick=()=>{all('.filters button').forEach(x=>x.setAttribute('aria-pressed',b===x));all('.card').forEach(c=>c.hidden=b.textContent!=='All'&&!c.dataset.cat.split(' ').includes(b.textContent))})
$('#thumbs').innerHTML=['a','b','c'].map((n,i)=>photo('cn5_thumb_'+n,'Thumbnail option '+(i+1))).join('')
const study=$('#study'),viewer=$('#viewer')
let opener=null
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#project/"]')
 if(a&&!study.open)opener=a
 const b=e.target.closest('[data-film],[data-photo]')
 if(!b)return
 let {name,photo:key,film:id,start}=b.dataset
 let m=document.createElement(id?'video':'img')
 m.src=id?'media/'+id+'.mp4':src(key)
 $('#caption').textContent=name
 if(id){m.controls=true;m.playsInline=true;m.setAttribute('aria-label',name);if(start)m.currentTime=+start}
 else m.alt=name
 $('#screen').replaceChildren(m);viewer.showModal()
 if(id)m.play().catch(()=>{})
})
viewer.onclose=()=>{$('#screen video')?.pause();$('#screen').replaceChildren()}
function route(){
 let p=projects.find(p=>location.hash==='#project/'+p.key)
 if(viewer.open)viewer.close()
 if(!p){if(study.open)study.close();return}
 const next=projects[(projects.indexOf(p)+1)%projects.length]
 $('#story').innerHTML=`<div class="eyebrow">${p.meta}</div><h2 id="caseName">${p.title}</h2><p class="summary">${p.lead}</p><div class="credits">${p.tools}</div>${p.body}${p.meta.startsWith('Spec')?'<p class="fine">Self-initiated project for a fictional brand. Campaign models are AI-generated.</p>':''}<a class="next" href="#project/${next.key}">Next project &nbsp; / &nbsp; ${next.title} ↗</a>`
 if(!study.open)study.showModal()
 study.scrollTop=0;$('#back').focus({preventScroll:true})
}
function dismiss(){study.close();history.replaceState(null,'',location.pathname+location.search+(opener?.classList.contains('card')?'#work':'#top'));opener?.focus({preventScroll:true})}
$('#back').onclick=()=>{study.close();location.hash='work';$('#work').scrollIntoView()}
study.oncancel=e=>{e.preventDefault();dismiss()}
for(let d of [viewer,study])d.onclick=e=>{if(e.target.closest('.close')||e.target===d){if(d===study)dismiss();else d.close()}}
window.addEventListener('hashchange',route);route()
$('#copy').onclick=async function(){try{await navigator.clipboard.writeText('nikhilsatishdesai@gmail.com');this.textContent='Copied';setTimeout(()=>this.textContent='Copy email',1800)}catch{let r=document.createRange();r.selectNodeContents($('.reach a'));getSelection().removeAllRanges();getSelection().addRange(r);this.textContent='Email selected'}}

