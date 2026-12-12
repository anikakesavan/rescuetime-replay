let data = structuredClone(window.RECAP_DATA), index = 0, timer;
const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const number = n => new Intl.NumberFormat('en-US',{maximumFractionDigits:0}).format(n);
const colors=['blue','lime','pink','orange','blue','lime'];
function render(){document.querySelectorAll('[data-name]').forEach(e=>e.textContent=data.name);document.querySelectorAll('[data-year]').forEach(e=>e.textContent=data.year);$('#cards').innerHTML=[['lime','THE BIG PICTURE',number(data.totalHours),'hours of being you.','<svg aria-hidden="true" focusable="false" width="1em" height="1em" style="vertical-align:-.12em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path transform="rotate(0.00 12 12)" stroke-width="1.65" d="M12 1V23"/><path transform="rotate(45.00 12 12)" stroke-width="1.65" d="M12 1V23"/><path transform="rotate(90.00 12 12)" stroke-width="1.65" d="M12 1V23"/><path transform="rotate(135.00 12 12)" stroke-width="1.65" d="M12 1V23"/></svg>',0],['pink','YOUR FOCUS ERA',number(data.focusHours),'hours in your zone.','<svg aria-hidden="true" focusable="false" width="1em" height="1em" style="vertical-align:-.12em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="5" fill="currentColor"/></svg>',1],['blue','YOUR DAILY RHYTHM',data.peakWindow,'Your peak focus window.','<svg aria-hidden="true" focusable="false" width="1em" height="1em" style="vertical-align:-.12em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 5v7h6"/></svg>',3],['orange','THE LONG GAME',data.streakDays+' days','Your longest focus streak.','<svg aria-hidden="true" focusable="false" width="1em" height="1em" style="vertical-align:-.12em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M1 12Q6 2 12 12T23 12"/></svg>',4]].map(c=>`<button class="card ${c[0]}" data-slide="${c[5]}"><span class="label">${c[1]}</span><span class="symbol" aria-hidden="true">${c[4]}</span><div><strong>${esc(c[2])}</strong><p>${c[3]}</p></div></button>`).join('');}
function chapters(){const appRows=[...data.apps].sort((a,b)=>b.hours-a.hours).slice(0,5).map((a,i)=>`<div class="app-row"><span>${i+1}. ${esc(a.name)}</span><b>${number(a.hours)}h</b></div>`).join('');const max=Math.max(1,...data.monthlyFocus);return [`<span class="eyebrow">${esc(data.name).toUpperCase()}, THIS WAS YOUR ${data.year}</span><h2>Oh hey,<br><span class="pop">time traveler.</span></h2><div class="big">${number(data.totalHours)}</div><p>tracked hours. Big ideas, tiny detours, and a whole lot of plot development.</p><span class="wheel" aria-hidden="true"><svg aria-hidden="true" focusable="false" width="1em" height="1em" style="vertical-align:-.12em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path transform="rotate(0.00 12 12)" stroke-width="1.65" d="M12 1V23"/><path transform="rotate(45.00 12 12)" stroke-width="1.65" d="M12 1V23"/><path transform="rotate(90.00 12 12)" stroke-width="1.65" d="M12 1V23"/><path transform="rotate(135.00 12 12)" stroke-width="1.65" d="M12 1V23"/></svg></span>`,`<span class="eyebrow">YOUR FOCUS ERA</span><h2>You were in<br><span class="pop">your zone.</span></h2><div class="big">${number(data.focusHours)}<small style="font-size:30px;letter-spacing:0"> h</small></div><p>of focus time. You, your big ideas, and the beautiful sound of getting into it.</p><span class="wheel" aria-hidden="true"><svg aria-hidden="true" focusable="false" width="1em" height="1em" style="vertical-align:-.12em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="5" fill="currentColor"/></svg></span>`,`<span class="eyebrow">YOUR MOST-PLAYED TOOLS</span><h2>Your digital<br><span class="pop">ride-or-dies.</span></h2>${appRows||'<p>No app data for this year.</p>'}`,`<span class="eyebrow">YOUR DAILY RHYTHM</span><h2>Your brain’s<br><span class="pop">prime time.</span></h2><div class="big" style="font-size:72px;letter-spacing:-4px">${esc(data.peakWindow)}</div><p>Your peak focus window.<br>${esc(data.peakDay)} was your strongest day.</p><span class="wheel" aria-hidden="true"><svg aria-hidden="true" focusable="false" width="1em" height="1em" style="vertical-align:-.12em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 5v7h6"/></svg></span>`,`<span class="eyebrow">SMALL STEPS. REAL MOMENTUM.</span><h2>On a roll?<br><span class="pop">A whole streak.</span></h2><div class="big">${data.streakDays}<small style="font-size:30px;letter-spacing:0"> days</small></div><p>Your longest focus streak.</p><div class="bars" role="img" aria-label="Monthly focus hours: ${data.monthlyFocus.join(', ')}">${data.monthlyFocus.map(h=>`<div style="height:${h/max*100}%" title="${h} hours"></div>`).join('')}</div><div class="months"><span>JAN</span><span>MONTHLY FOCUS</span><span>DEC</span></div>`,`<span class="eyebrow">THAT’S YOUR REPLAY</span><h2>What. A. Year.<br><span class="pop">So very you.</span></h2><p>${esc(data.name)}’s ${data.year}</p><div class="app-row"><span>Tracked time</span><b>${number(data.totalHours)}h</b></div><div class="app-row"><span>Focus time</span><b>${number(data.focusHours)}h</b></div><div class="app-row"><span>Longest streak</span><b>${data.streakDays} days</b></div><p><button id="download">Save recap card</button></p>`];}
function slide(){const views=chapters();$('#story').className=colors[index];$('#slide').innerHTML=views[index];animateChapter();$('#slide').style.animation='none';void $('#slide').offsetWidth;$('#slide').style.animation='';$('#progress').innerHTML=views.map((_,i)=>`<span class="${i<=index?'active':''}"></span>`).join('');$('#position').textContent=`${index+1} / ${views.length}`;$('#prev').disabled=index===0;$('#next').textContent=index===5?'Replay':'Next';$('#download')?.addEventListener('click',download);}
function stop(){clearInterval(timer);timer=null;$('#auto').textContent='Autoplay';}
function openStory(i=0){index=i;slide();$('#story').showModal();}
$('#start').onclick=()=>openStory();$('#cards').onclick=e=>{const b=e.target.closest('[data-slide]');if(b)openStory(+b.dataset.slide)};$('#next').onclick=()=>{index=(index+1)%6;slide()};$('#prev').onclick=()=>{index=Math.max(0,index-1);slide()};$('#close').onclick=()=>$('#story').close();$('#story').addEventListener('close',stop);$('#auto').onclick=()=>{if(timer)return stop();$('#auto').textContent='Pause';timer=setInterval(()=>{if(index===5)return stop();index++;slide()},6500)};document.addEventListener('keydown',e=>{if(!$('#story').open)return;if(e.key==='ArrowRight')$('#next').click();if(e.key==='ArrowLeft')$('#prev').click()});$('#motion').onclick=()=>{let paused=document.body.classList.toggle('paused');$('#motion').textContent=paused?'Resume motion':'Pause motion';$('#motion').setAttribute('aria-pressed',paused);if(paused)stop()};
$('#edit').onclick=()=>{$('#json').value=JSON.stringify(data,null,2);$('#error').textContent='';$('#editor').showModal()};
function validate(d){if(!d||typeof d.name!=='string'||!d.name.trim()||d.name.length>60)throw Error('Use a name between 1 and 60 characters.');if(!Number.isInteger(d.year)||d.year<2000||d.year>2200)throw Error('Use a valid year.');for(const k of ['totalHours','focusHours','streakDays'])if(!Number.isFinite(d[k])||d[k]<0)throw Error(k+' must be a nonnegative number.');if(d.focusHours>d.totalHours)throw Error('Focus hours cannot exceed tracked hours.');if(!Number.isInteger(d.streakDays)||d.streakDays>366)throw Error('Streak days must be a whole number from 0 to 366.');for(const k of ['peakWindow','peakDay'])if(typeof d[k]!=='string'||d[k].length>40)throw Error(k+' must be text under 40 characters.');if(!Array.isArray(d.monthlyFocus)||d.monthlyFocus.length!==12||d.monthlyFocus.some(n=>!Number.isFinite(n)||n<0))throw Error('Provide 12 nonnegative monthly focus values.');if(!Array.isArray(d.apps)||d.apps.some(a=>!a||typeof a.name!=='string'||a.name.length>60||!Number.isFinite(a.hours)||a.hours<0))throw Error('Each app needs a name and nonnegative hours.');return d}
$('#apply').onclick=()=>{try{data=validate(JSON.parse($('#json').value));render();$('#editor').close()}catch(e){$('#error').textContent=e.message}};
function download(){const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1350;const c=canvas.getContext('2d');c.fillStyle='#233cff';c.fillRect(0,0,1080,1350);c.fillStyle='#dcff43';c.font='bold 32px Arial';c.fillText('RESCUETIME / '+data.year,75,100);c.font='bold 115px Arial';['TIME','WELL','YOU.'].forEach((t,i)=>c.fillText(t,70,290+i*115));c.fillStyle='#ff80c8';c.font='bold 50px Arial';c.fillText(data.name+'’s replay',75,700,930);c.fillStyle='#dcff43';c.font='bold 60px Arial';c.fillText(number(data.totalHours)+' tracked hours',75,840);c.fillText(number(data.focusHours)+' focus hours',75,940);c.fillText(data.streakDays+' day streak',75,1040);c.font='25px Arial';c.fillText('RESCUETIME REPLAY • CONCEPT / PROVIDED DATA',75,1260);const a=document.createElement('a');a.download='rescuetime-replay-'+data.year+'.png';a.href=canvas.toDataURL();a.click()}
validate(data);render();

// Stagger each chapter's contents and celebrate the final frame.
function animateChapter(){
  const frame = $('#slide');
  kineticType(frame.querySelector('h2'), ['hop','flip','glide'][index%3]);
  frame.querySelectorAll('.app-row,.bars div').forEach((el,i)=>{
    el.style.setProperty('--delay', (0.18+i*0.065)+'s');
  });
  if(index!==5 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for(let i=0;i<32;i++){
    const angle=i*Math.PI/16, radius=120+(i%5)*42;
    const bit=document.createElement('i');
    bit.className='spark';
    bit.style.cssText='--x:'+Math.cos(angle)*radius+'px;--y:'+Math.sin(angle)*radius+'px;--tone:'+['#ff4098','#233cff','#ff733b','#141414'][i%4];
    bit.onanimationend=()=>bit.remove();
    frame.append(bit);
  }
}

// Keep words together and expose each title as one accessible phrase.
function kineticType(title, mode) {
  title.setAttribute('aria-label', title.innerText.replace(/\s+/g,' ').trim());
  let order=0;
  function split(parent) {
    for(const node of [...parent.childNodes]){
      if(node.nodeType===1){split(node);continue}
      if(node.nodeType!==3)continue;
      const parts=node.textContent.split(/(\s+)/).map(word=>{
        if(!word.trim())return document.createTextNode(word);
        const group=document.createElement('span');
        group.className='type-word';
        group.setAttribute('aria-hidden','true');
        for(const letter of Array.from(word)){
          const glyph=document.createElement('span');
          glyph.className='type-letter';
          glyph.textContent=letter;
          glyph.style.setProperty('--beat',order++ * 34+'ms');
          group.append(glyph);
        }
        return group;
      });
      node.replaceWith(...parts);
    }
  }
  split(title);
  title.classList.add('kinetic',mode);
}
kineticType(document.querySelector('.intro h1'),'hop');
