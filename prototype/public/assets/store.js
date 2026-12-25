(function (global) {
  'use strict';
  const KEY = 'evoyce.functional.workspace.v1';
  const APP = 'evoyce-local-demo';
  const SCHEMA = 1;
  const BLOCKED = new Set(['__proto__', 'constructor', 'prototype']);
  const DOMAIN_KEYS = ['config', 'operations', 'participation', 'experience', 'assurance'];
  const MODEL_KEYS = ['evRoundingConfig', 'evExperienceOps', 'evParticipation', 'evEmployeeExperience', 'evWorkflowAssurance'];
  function clean(value, depth = 0) {
    if (depth > 60) throw new Error('The backup is too deeply nested.');
    if (value === null || typeof value === 'string' || typeof value === 'boolean') return value;
    if (typeof value === 'number') return Number.isFinite(value) ? value : null;
    if (Array.isArray(value)) return value.map(v => clean(v, depth + 1));
    if (typeof value !== 'object') return undefined;
    const out = {};
    for (const [key, v] of Object.entries(value)) {
      if (BLOCKED.has(key) || typeof v === 'function' || v === undefined) continue;
      out[key] = clean(v, depth + 1);
    }
    return out;
  }
  function merge(target, source) {
    for (const [key, value] of Object.entries(source || {})) {
      if (BLOCKED.has(key) || typeof target[key] === 'function') continue;
      if (Array.isArray(value)) {
        if (Array.isArray(target[key])) target[key].splice(0, target[key].length, ...clean(value));
        else target[key] = clean(value);
      } else if (value && typeof value === 'object') {
        if (!target[key] || typeof target[key] !== 'object' || Array.isArray(target[key])) target[key] = {};
        merge(target[key], value);
      } else target[key] = value;
    }
    return target;
  }
  function validate(value) {
    if (!value || value.app !== APP || value.schema !== SCHEMA || !value.domains || !value.users || typeof value.users!=='object' || Array.isArray(value.users)) throw new Error('Choose an eVoyce prototype backup with schema version 1.');
    for (const key of DOMAIN_KEYS) if (!value.domains[key] || typeof value.domains[key] !== 'object' || Array.isArray(value.domains[key])) throw new Error('The backup is missing its ' + key + ' records.');
    const d = value.domains;
    for (const [obj, key] of [[d.config, 'employees'], [d.config, 'patients'], [d.config, 'departments'], [d.config, 'units'], [d.operations, 'cases'], [d.operations, 'actions'], [d.operations, 'huddles'], [d.participation, 'proposals'], [d.participation, 'requests'], [d.experience, 'recognitions']]) {
      if (!Array.isArray(obj[key]) || obj[key].length > 10000 || obj[key].some(r => !r || typeof r.id !== 'string')) throw new Error('Invalid ' + key + ' records in this backup.');
      if (new Set(obj[key].map(r => r.id)).size !== obj[key].length) throw new Error('Duplicate ' + key + ' IDs in this backup.');
    }
    if (!d.config.employees.length || !d.config.roundingProgram || !d.config.templates || !d.assurance.policy || !d.assurance.issues) throw new Error('The backup is missing required configuration.');
    const copy = clean(value);
    if (JSON.stringify(copy).length > 3000000) throw new Error('This demo backup exceeds the 3 MB limit.');
    return copy;
  }
  function create(storage, session, events) {
    let saved = null, error = '', timer = null, booted = false, busy = false, writer = null;
    const users = {};
    try { const raw = storage.getItem(KEY); if (raw) { saved = validate(JSON.parse(raw)); merge(users, saved.users); } }
    catch (e) { error = 'The saved demo could not be loaded. Export or reset it from Demo workspace.'; }
    const store = { key: KEY, users, restoring: false, blocked:!!error, generation: saved?.generation || 0, initialError: error, get saved() { return saved; }, get ready() { return booted; }, get error() { return error; } };
    function status(message) { error = message || ''; if (events?.dispatchEvent) events.dispatchEvent(new CustomEvent('ev-demo-storage', { detail: { error, savedAt: saved?.savedAt } })); }
    store.actor = () => { try { return session.getItem('evoyce.demo.actor') || saved?.activeActor || 'E005'; } catch { return saved?.activeActor || 'E005'; } };
    store.setActor = id => { try { session.setItem('evoyce.demo.actor', id); } catch {} };
    store.capture = () => {
      const domains = {};
      MODEL_KEYS.forEach((key, i) => { domains[DOMAIN_KEYS[i]] = clean(global[key]); });
      delete domains.config.leaderId;
      delete domains.experience.online;
      return { app: APP, schema: SCHEMA, generation: store.generation + 1, savedAt: new Date().toISOString(), activeActor: store.actor(), domains, users: clean(users) };
    };
    store.hydrate = () => {
      if (!saved) return;
      MODEL_KEYS.forEach((key, i) => { if (global[key]) { const source = clean(saved.domains[DOMAIN_KEYS[i]]); if (key === 'evWorkflowAssurance') delete source.issues; merge(global[key], source); } });
      global.evEmployeeExperience.online = typeof navigator === 'undefined' || navigator.onLine;
      const F = global.evWorkflowAssurance, original = F.attachIssues;
      F.attachIssues = object => { const restored = clean(saved.domains.assurance.issues); for (const key of Object.keys(object)) delete object[key]; merge(object, restored); original(object); F.issues = object; };
    };
    store.bind = fn => { writer = fn; booted = true; };
    store.flush = () => {
      if (!booted || store.restoring || busy || store.blocked) return false;
      clearTimeout(timer); busy = true;
      try { if (writer) writer(); const next = store.capture(); storage.setItem(KEY, JSON.stringify(next)); saved = next; store.generation = next.generation; status(''); return true; }
      catch { status('Changes are not saved. Browser storage is unavailable or full. Export a backup before leaving.'); return false; }
      finally { busy = false; }
    };
    store.schedule = () => { if (!booted || store.restoring) return; clearTimeout(timer); timer = setTimeout(store.flush, 180); };
    store.export = () => { store.flush(); return JSON.stringify(store.capture(), null, 2); };
    store.parse = text => { if (typeof text !== 'string' || text.length > 3000000) throw new Error('Choose a demo backup under 3 MB.'); return validate(JSON.parse(text)); };
    store.replace = value => { const next = validate(value); storage.setItem(KEY, JSON.stringify(next)); saved = next; clearTimeout(timer); store.restoring=true; booted=false; return true; };
    store.reset = () => { storage.removeItem(KEY); session.removeItem('evoyce.demo.actor'); clearTimeout(timer); store.restoring=true; booted=false; };
    store.hasNewerRemote = raw => { try { const next = validate(JSON.parse(raw)); return next.savedAt >= (saved?.savedAt || '') && next.savedAt !== saved?.savedAt && JSON.stringify(next.domains) !== JSON.stringify(saved?.domains); } catch { return false; } };
    return store;
  }
  global.EvoycePersistence = { clean, merge, validate, create, KEY, APP, SCHEMA };
  if (typeof module !== 'undefined' && module.exports) module.exports = global.EvoycePersistence;
  if (typeof document !== 'undefined') {
    let disk,session;
    try{disk=global.localStorage;session=global.sessionStorage;}catch{const denied={getItem:()=>{throw Error('Storage denied');},setItem:()=>{throw Error('Storage denied');},removeItem:()=>{throw Error('Storage denied');}};disk=denied;session=denied;}
    global.evPrototypeStore = create(disk,session,document);
  }
})(typeof window === 'undefined' ? globalThis : window);
