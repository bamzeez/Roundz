(() => {
  'use strict';
  const P=window.evPrototypeStore,A=window.evDemoApp,D=window.evDemoAdmin,C=window.evRoundingConfig;
  const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
  let applying=false,toastTimer=null,pendingBackup=null,simulateOffline=false,seq=history.state?.evDemo?history.state.seq:0;
  function toast(text){$('#app-toast').textContent=text;$('#app-toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#app-toast').hidden=true,4500);}
  function mobileRoute(){
    const s=A.state,p=new URLSearchParams();
    const mapping={ 'issue-detail':[['issue','currentIssue']], 'case-detail':[['case','opsCaseId']], 'huddle-detail':[['huddle','opsHuddleId']], 'proposal-detail':[['proposal','cpProposal']], 'challenge-detail':[['challenge','cpChallenge']], 'receipt':[['round','ceRoundId']], 'action-center':[['action','opsActionId'],['case','opsActionCase']], 'my-team':[['team','rzTeam'],['tab','rzTeamTab']], 'learning-session':[['attempt','rzAttempt']] };
    for(const [key,field]of mapping[s.screen]||[])if(s[field])p.set(key,s[field]);
    if(['capture','review','employee-feedback'].includes(s.screen)&&s.sessionKey)p.set('draft',C.leaderId+'|'+s.sessionKey);
    if(s.screen==='follow-through'&&s.ceTrail){p.set('kind',s.ceTrail.kind);p.set('id',s.ceTrail.id);}
    return '#/'+s.mode+'/'+s.screen+(p.size?'?'+p:'');
  }
  function view(admin){$('#er-mobile-view').hidden=admin;$('#er-admin-view').hidden=!admin;$('#er-mobile-button').setAttribute('aria-pressed',String(!admin));$('#er-admin-button').setAttribute('aria-pressed',String(admin));document.body.dataset.portal=admin?'admin':'mobile';updateTitle();}
  function updateTitle(){document.title=(document.body.dataset.portal==='admin'?'Administration · ':A.state.screen==='today'?'Today · ':'')+'eVoyce';}
  function saveRoute(route,replace=false){if(applying||P.restoring)return;const current=location.hash;if(current===route){updateBack();return;}const state={evDemo:true,seq:replace?seq:++seq,actor:C.leaderId};history[replace?'replaceState':'pushState'](state,'',route);updateBack();updateTitle();}
  function updateBack(){const b=$('#em-nav-back');if(b)b.disabled=!(history.state?.evDemo&&history.state.seq>0);}
  function route(){
    applying=true;P.restoring=true;
    try{
      const [part,query='']=(location.hash||'').replace(/^#\/?/,'').split('?'),[mode,screen]=part.split('/'),values=Object.fromEntries(new URLSearchParams(query));
      if(mode==='admin'){view(true);D.navigate(D.pages().includes(screen)?screen:'settings');}
      else{
        view(false);
        const effective=mode==='manager'&&A.isLeader()?'manager':'employee';
        if(effective!==A.state.mode)A.setMode(effective,false);
        A.navigate(screen|| (effective==='manager'?'today':'feed'),values);
        if(A.state.screen==='capture')A.pause();
      }
      seq=history.state?.evDemo?history.state.seq:0;
      history.replaceState({evDemo:true,seq,actor:C.leaderId},'',document.body.dataset.portal==='admin'?'#/admin/'+D.current().page:mobileRoute());
      updateBack();updateTitle();
    }finally{P.restoring=false;applying=false;P.schedule();}
  }
  document.addEventListener('ev-demo-navigation',e=>{if(applying||P.restoring)return;view(false);saveRoute(mobileRoute(),e.detail?.save===false);});
  document.addEventListener('ev-demo-admin-navigation',e=>{if(applying||P.restoring)return;view(true);saveRoute('#/admin/'+e.detail.page,e.detail?.save===false);});
  window.addEventListener('popstate',()=>{if(history.state?.actor&&history.state.actor!==C.leaderId){history.replaceState({evDemo:true,seq:0,actor:C.leaderId},'',mobileRoute());seq=0;updateBack();return;}route();});
  window.addEventListener('hashchange',()=>{if(!applying)route();});
  $('#em-nav-back').addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();P.flush();if(history.state?.seq>0)history.back();else A.home();},true);
  $('#er-mobile-button').addEventListener('click',()=>{view(false);saveRoute(mobileRoute());});
  $('#er-admin-button').addEventListener('click',()=>{view(true);const page=P.users[C.leaderId]?.admin?.page||'settings';D.navigate(page);saveRoute('#/admin/'+page);});
  const menuButton=document.createElement('button');menuButton.type='button';menuButton.className='app-workspace-button cursor-interaction';menuButton.id='app-open-workspace';menuButton.textContent='Demo workspace';$('#em-menu .em-menu-panel').append(menuButton);
  const caption=document.createElement('p');caption.className='app-save-caption';caption.id='app-save-caption';caption.textContent='Saved on this browser';menuButton.after(caption);
  menuButton.addEventListener('click',async()=>{await A.closeMenu();openWorkspace();});
  const toolbar=document.createElement('div');toolbar.className='app-admin-tools';toolbar.innerHTML='<span class="app-save-caption" id="app-admin-save">Saved on this browser</span><button type="button" id="app-report-export">Export table</button><button type="button" id="app-admin-mobile">Mobile app</button><button type="button" id="app-admin-workspace">Demo workspace</button>';$('#ev-admin-concept .ea-top').append(toolbar);
  $('#app-admin-workspace').addEventListener('click',openWorkspace);$('#app-admin-mobile').addEventListener('click',()=>$('#er-mobile-button').click());
  function openWorkspace(){const picker=$('#app-account-picker');picker.replaceChildren(...C.employees.filter(e=>e.active).map(e=>{const o=document.createElement('option');o.value=e.id;o.textContent=e.name+' · '+(A.isLeader(e.id)?'Leader':(window.evExperienceOps.roles[e.id]||[]).length?'Case specialist':'Employee');return o;}));picker.value=C.leaderId;$('#app-tools-error').hidden=true;$('#app-workspace').showModal();updateStatus();}
  all('[data-app-close]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
  $('#app-account-picker').addEventListener('change',()=>{const admin=document.body.dataset.portal==='admin';A.chooseAccount($('#app-account-picker').value);if(admin){view(true);D.navigate(P.users[C.leaderId]?.admin?.page||'settings');history.replaceState({evDemo:true,seq:0,actor:C.leaderId},'','#/admin/'+D.current().page);}else{view(false);history.replaceState({evDemo:true,seq:0,actor:C.leaderId},'',mobileRoute());}seq=0;$('#app-workspace').close();updateBack();P.schedule();toast('Using demo account · '+window.evExperienceOps.name(C.leaderId));});
  $('#app-portal').addEventListener('click',()=>{$('#app-workspace').close();$('#er-admin-button').click();});
  function connectivity(){window.evEmployeeExperience.online=navigator.onLine&&!simulateOffline;$('#rz-network').value=window.evEmployeeExperience.online?'online':'offline';$('#rz-network').dispatchEvent(new Event('change'));$('#app-offline-demo').checked=simulateOffline;updateStatus();}
  $('#app-offline-demo').addEventListener('change',()=>{simulateOffline=$('#app-offline-demo').checked;connectivity();});window.addEventListener('online',connectivity);window.addEventListener('offline',connectivity);
  function updateStatus(){const error=P.error,saved=P.saved?.savedAt;const text=error?'Not saved':saved?'Saved · '+new Date(saved).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}):'Saved on this browser';for(const id of ['app-storage-status','app-save-caption','app-admin-save'])$('#'+id).textContent=text;$('#app-connection-status').textContent=window.evEmployeeExperience.online?'Online':'Offline';if(error){$('#app-tools-error').textContent=error;$('#app-tools-error').hidden=false;}}
  document.addEventListener('ev-demo-storage',()=>updateStatus());
  function download(name,content,type){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  function backup(){download('evoyce-demo-'+new Date().toISOString().slice(0,10)+'.json',P.export(),'application/json');toast('Demo backup downloaded.');}
  $('#app-backup').addEventListener('click',backup);
  $('#app-restore-file').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{if(file.size>3000000)throw new Error('Choose a backup under 3 MB.');pendingBackup=P.parse(await file.text());$('#app-restore-summary').textContent=pendingBackup.domains.config.employees.length+' people · '+pendingBackup.domains.operations.cases.length+' cases · '+(pendingBackup.domains.operations.rounds||[]).length+' rounds';$('#app-workspace').close();$('#app-restore-dialog').showModal();}catch(error){$('#app-tools-error').textContent=error.message;$('#app-tools-error').hidden=false;}finally{e.target.value='';}});
  $('#app-confirm-restore').addEventListener('click',()=>{if(!pendingBackup)return;try{P.replace(pendingBackup);location.reload();}catch(error){toast(error.message);}});
  $('#app-reset-open').addEventListener('click',()=>{$('#app-workspace').close();$('#app-reset-dialog').showModal();});
  $('#app-confirm-reset').addEventListener('click',()=>{try{P.reset();location.hash='#/employee/feed';location.reload();}catch{toast('Browser storage could not be reset.');}});
  $('#app-report-export').addEventListener('click',()=>{const tables=all('#ev-admin-concept [data-ea-screen]:not([hidden]) table');if(!tables.length){toast('Open a report or directory table to export.');return;}const escape=value=>{let s=String(value).replace(/\s+/g,' ').trim();if(/^[=+@-]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};const csv=tables.map(table=>[...table.rows].map(row=>[...row.cells].map(c=>escape(c.textContent)).join(',')).join('\r\n')).join('\r\n\r\n');download('evoyce-'+D.current().page+'.csv','\ufeff'+csv,'text/csv;charset=utf-8');toast('Current table exported.');});
  window.addEventListener('storage',e=>{if(e.key!==P.key||!e.newValue)return;if(P.hasNewerRemote(e.newValue)){P.blocked=true;$('#app-conflict').hidden=false;}});
  $('#app-conflict-export').addEventListener('click',backup);$('#app-conflict-reload').addEventListener('click',()=>location.reload());
  document.addEventListener('ev-demo-account',()=>{updateStatus();});
  if(P.initialError)toast(P.initialError);
  connectivity();
  if(location.hash)route();else{view(false);history.replaceState({evDemo:true,seq:0,actor:C.leaderId},'',mobileRoute());updateBack();}
  A.restoreScroll();
  $('#app-loading').hidden=true;document.body.dataset.ready='true';
  window.lucide?.createIcons({attrs:{width:16,height:16}});
  const observer=new MutationObserver(()=>{all('[data-tooltip]').forEach(el=>{if(el.title!==el.dataset.tooltip)el.title=el.dataset.tooltip;});});observer.observe(document.body,{childList:true,subtree:true});
  window.evDemoShell={openWorkspace,route:mobileRoute,toast,download,backup,version:'0.1.0'};
  if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{document.body.dataset.offlineReady='true';}).catch(()=>{});
})();
