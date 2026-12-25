const PS=window.evPrototypeStore;
RC.applicationSettings??={leaderModeSwitching:true,ambientCapture:true};RC.routingSettings??={technology:true,facilities:true,patientExperience:true};
const protoFields=['mode','screen','type','person','contextPath','sessionKey','hasCapture','saved','cadenceSaved','activeTemplate','promptIndex','covered','seconds','staffFamily','staffCategory','groupName','groupDepartment','groupParticipants','feedbackMethod','feedbackDrafts','cpDrafts','cpWorkDrafts','cpChallenge','cpProposal','cpReward','cpRequestId','cpRedemptionKey','rzDrafts','rzTeam','rzTeamTab','rzAttempt','rzInputScope','rzInputFollowing','rzUnread','opsCaseId','opsCaseFilter','opsHuddleId','opsActionCase','opsActionId','currentIssue','ceRoundId','ceTrail','launchStep','history','historyIndex','screenScroll','planFilter','patientPlanFilter','feed','fxStableSelectors','fxStableContext','fxIssueKey','fxSignalKey','fxCaseSource'];
const protoCurrentUser=()=>PS.users[opsActor()]||(PS.users[opsActor()]={state:{},forms:{},admin:{}});
function protoFormKey(){return S.screen+'|'+(S.currentIssue||'')+'|'+(S.opsCaseId||'')+'|'+(S.cpProposal||'')+'|'+(S.sessionKey||'');}
function protoRemember(){
 if(!PS.ready||PS.restoring||S.cpBooting)return;
 S.screenScroll??={};S.screenScroll[scrollKey(S.screen)]=q('.em-main').scrollTop;
 fxSnapshot();
 const user=protoCurrentUser();user.state={};for(const key of protoFields)if(S[key]!==undefined)user.state[key]=EvoycePersistence.clean(S[key]);
 const fields={};for(const el of qa('[data-em-screen="'+S.screen+'"] input,[data-em-screen="'+S.screen+'"] select,[data-em-screen="'+S.screen+'"] textarea'))if(el.id&&el.type!=='file'&&!el.disabled&&el.getClientRects().length)fields[el.id]=el.type==='checkbox'?el.checked:el.value;
 user.forms[protoFormKey()]={...(user.forms[protoFormKey()]||{}),...fields};
}
function protoRestoreFields(){const fields=protoCurrentUser().forms[protoFormKey()]||{};for(const[id,value]of Object.entries(fields)){const el=q('#'+CSS.escape(id));if(!el||el.type==='file'||el.disabled)continue;if(el.type==='checkbox')el.checked=!!value;else if(el.tagName!=='SELECT'||[...el.options].some(o=>o.value===value))el.value=value;}}
function protoNavigate(screen,values={}){
 const fallback=()=>show(S.mode==='manager'?'today':'feed',false);
 if(!q('[data-em-screen="'+screen+'"]'))return fallback();
 if(values.draft){if(fxRestore(values.draft,true))return;return fallback();}
 if(screen==='issue-detail'){if(FX.canIssue(issues[values.issue||S.currentIssue],opsActor()))return showIssue(values.issue||S.currentIssue);return fallback();}
 if(screen==='case-detail'){const c=XO.cases.find(c=>c.id===(values.case||S.opsCaseId));if(XO.canRead(c,opsActor(),opsManager()))return opsGoCase(c);return fallback();}
 if(screen==='huddle-detail'){const h=XO.huddles.find(h=>h.id===(values.huddle||S.opsHuddleId));if(XO.allowedHuddle(h,opsActor(),opsManager()))return opsGoHuddle(h);return fallback();}
 if(screen==='proposal-detail'){const p=GP.proposal(values.proposal||S.cpProposal);if(p&&GP.canRead(GP.challenge(p.challengeId),opsActor()))return cpOpenProposal(p.id);return fallback();}
 if(screen==='challenge-detail'){const c=GP.challenge(values.challenge||S.cpChallenge);if(c&&GP.canRead(c,opsActor()))return cpOpenChallenge(c.id);return fallback();}
 if(screen==='receipt'){const r=XO.rounds.find(r=>r.id===(values.round||S.ceRoundId));if(!FX.canRound(r,opsActor()))return fallback();S.ceRoundId=r.id;q('#em-receipt-context').textContent=r.person;q('#em-receipt-path').textContent=r.context;q('#em-receipt-recognition').hidden=!r.recognitionId;}
 if(['capture','review','employee-feedback'].includes(screen)&&!S.hasCapture)return fallback();
 if(screen==='action-center'){S.opsActionCase=values.case||'';S.opsActionId=values.action||'';if(S.opsActionId&&!FX.canAction(XO.actions.find(a=>a.id===S.opsActionId),opsActor()))return fallback();}
 if(screen==='my-team'){S.rzTeam=RC.departments.some(d=>d.id===values.team)?values.team:S.rzTeam||GP.team(opsActor());S.rzTeamTab=['overview','people','work'].includes(values.tab)?values.tab:S.rzTeamTab;}
 if(screen==='learning-session'){S.rzAttempt=values.attempt||S.rzAttempt;const a=RX.attempts.find(a=>a.id===S.rzAttempt&&a.actor===opsActor());if(!a)return show('learning',false);}
 if(screen==='follow-through'&&values.kind&&values.id)S.ceTrail={kind:values.kind,id:values.id};
 show(screen,false);
 if(screen==='capture'){pauseCapture();q('#em-record-state').textContent='Paused · Listening demo';}
}
function protoRestoreUser(id){
 const saved=PS.users[id]?.state;
 if(!saved){mode(cpLeader(id)?'manager':'employee',false);if(!cpLeader(id))feed('challenges',false);return;}
 for(const key of protoFields)if(saved[key]!==undefined)S[key]=structuredClone(saved[key]);
 if(saved.feed)feed(saved.feed,false);
 if(!cpLeader(id))S.mode='employee';S.paused=true;S.rzDictating=false;S.navLock=false;
 q('#em-mode').checked=S.mode==='manager';
 if(S.sessionKey&&FX.drafts[id+'|'+S.sessionKey])fxRestore(id+'|'+S.sessionKey,false);
 protoNavigate(S.screen||'feed');protoRestoreFields();if(S.screen==='review')validateReview();S.screenScroll=structuredClone(saved.screenScroll||{});q('.em-main').scrollTop=S.screenScroll?.[scrollKey(S.screen)]||0;
}
const protoPreviousPreview=cpPreview;
cpPreview=function(id){
 if(!RC.employees.some(e=>e.active&&e.id===id))return;
 if(PS.ready){PS.flush();}
 PS.restoring=true;
 try{PS.setActor(id);protoPreviousPreview(id);q('#em-report-title').value='';q('#em-report-copy').value='';q('#em-x-case-form').reset();protoRestoreUser(id);cpPreviewSelect.value=id;}
 finally{PS.restoring=false;}
 document.dispatchEvent(new CustomEvent('ev-demo-account',{detail:{id}}));PS.schedule();
};
const protoPreviousShow=show;
show=function(screen,save=true){protoPreviousShow(screen,save);if(PS.ready&&!PS.restoring&&!S.preparingFeedback){document.dispatchEvent(new CustomEvent('ev-demo-navigation',{detail:{save,screen:S.screen}}));PS.schedule();}};
const protoPreviousMode=mode;
mode=function(value,save=true){if(value==='manager'&&!cpLeader())return;if(value==='employee'&&cpLeader()&&!RC.applicationSettings.leaderModeSwitching)value='manager';protoPreviousMode(value,save);if(PS.ready&&!PS.restoring)PS.schedule();};
PS.bind(protoRemember);
for(const name of ['ev-experience-changed','ev-participation-changed','ev-rounding-config-changed'])document.addEventListener(name,()=>PS.schedule());
root.addEventListener('input',()=>PS.schedule());root.addEventListener('change',()=>PS.schedule());root.addEventListener('click',()=>PS.schedule());
root.addEventListener('pointerdown',e=>{if(e.target.closest('button,a,summary'))PS.flush();},true);
q('.em-main').addEventListener('scroll',()=>PS.schedule(),{passive:true});
window.addEventListener('pagehide',()=>{pauseCapture();PS.flush();});document.addEventListener('visibilitychange',()=>{if(document.hidden){pauseCapture();PS.flush();}});
window.evDemoApp={state:S,navigate:protoNavigate,chooseAccount:cpPreview,setMode:mode,flush:()=>PS.flush(),restoreDraft:key=>fxRestore(key,true),capture:protoRemember,refresh:()=>{navState();syncIssues();fxAllowedHistory();},isLeader:cpLeader,closeMenu,home:()=>show(S.mode==='manager'?'today':'feed'),pause:pauseCapture};
window.evDemoApp.restoreScroll=()=>{const key=scrollKey(S.screen),saved=PS.users[opsActor()]?.state?.screenScroll?.[key];if(Number.isFinite(saved)){S.screenScroll??={};S.screenScroll[key]=saved;}q('.em-main').scrollTop=S.screenScroll?.[key]||0;};
Object.assign(window.evReviewHarness,{preview:cpPreview,mode,show,navigate:protoNavigate});
PS.restoring=true;S.cpBooting=true;const protoInitialActor=PS.actor();cpPreview(RC.employees.some(e=>e.active&&e.id===protoInitialActor)?protoInitialActor:'E005');S.cpBooting=false;PS.restoring=false;updateScores();navState();
const protoRoutingSubmit=FX.submitIssue;FX.submitIssue=function(values,actor){const route=values.department==='IT Support'?'technology':values.department==='Facilities'?'facilities':values.department==='Patient experience'?'patientExperience':'';const disabled=route&&!RC.routingSettings[route],result=protoRoutingSubmit(disabled?{...values,department:''}:values,actor);if(disabled&&result.issue){result.issue.requestedDepartment=values.department;result.issue.team='Intake coordination';result.issue.update='Received · Automatic department routing is paused; intake coordinator will assign.';FX.emit();}return result;};
const protoCapturePanel=opsElement('div',undefined,'em-field');protoCapturePanel.id='app-manual-capture';const protoCaptureLabel=opsElement('label','Conversation notes · Review before saving','em-label');protoCaptureLabel.htmlFor='app-manual-notes';const protoCaptureNotes=opsElement('textarea');protoCaptureNotes.id='app-manual-notes';protoCaptureNotes.placeholder='Capture the person’s words, support needed and agreed next step…';protoCaptureNotes.rows=3;protoCapturePanel.append(protoCaptureLabel,protoCaptureNotes);q('.ce-capture-bar').after(protoCapturePanel);protoCaptureNotes.addEventListener('input',()=>{q('#em-summary').value=protoCaptureNotes.value;PS.schedule();});
const protoPrepareCapture=prepareCapture;prepareCapture=function(){protoPrepareCapture();if(!FX.drafts[opsActor()+'|'+S.sessionKey])q('#em-summary').value='';protoCaptureNotes.value=q('#em-summary').value;protoApplySettings();};
function protoApplySettings(){const on=RC.applicationSettings.ambientCapture;q('.em-mode').hidden=!cpLeader()||!RC.applicationSettings.leaderModeSwitching;q('#em-feedback-listen-tab').hidden=!on;q('#em-feedback-listen-panel').hidden=!on||S.feedbackMethod!=='listen';q('#em-start-listening span').textContent=on?'Start listening demo':'Collect feedback';q('.ce-capture-bar').hidden=!on;q('#ce-open-drafts').hidden=!on;const note=q('.ce-capture-note');if(note)note.textContent=on?'Simulated listening · Add notes and mark coverage yourself.':'Manual capture · Add notes and mark coverage yourself.';if(!on){S.paused=true;stopTimer();if(S.feedbackMethod==='listen')feedbackMethod('type');}if(S.screen==='capture'&&document.activeElement!==protoCaptureNotes)protoCaptureNotes.value=q('#em-summary').value;}
const protoNavState=navState;navState=function(){protoNavState();protoApplySettings();};document.addEventListener('ev-rounding-config-changed',protoApplySettings);protoApplySettings();
