import fs from 'node:fs';import assert from 'node:assert/strict';import path from 'node:path';import vm from 'node:vm';
const root=path.resolve(import.meta.dirname,'..');
const data=JSON.parse(fs.readFileSync(path.join(root,'data/catalog.json'),'utf8'));
assert.equal(data.modules.length,73,'V3 module count');
assert.equal(new Set(data.modules.map(m=>m.id)).size,73,'Unique module ids');
assert.equal(new Set(data.modules.map(m=>m.group)).size,14,'Fourteen navigation groups');
for(const m of data.modules)assert(m.name&&m.description&&m.kind&&m.features.length>=4,`Incomplete module ${m.id}`);
assert.equal(data.demoOnly,true);
assert.equal(data.version,'3.0.0-target-complete-prototype');
assert.equal(data.runtime.modules,73);
assert.equal(data.runtime.capabilities,371);
assert.equal(data.runtime.workflows,73);
assert.equal(data.runtime.recoveryFlows,73);
assert.equal(data.modules.filter(m=>m.status==='Ready').length,73);
const actionSource=fs.readFileSync(path.join(root,'data/action-first-contract.js'),'utf8');const actionSandbox={window:{}};vm.runInNewContext(actionSource,actionSandbox);const contract=actionSandbox.window.HBX_ACTION_CONTRACT;assert.equal(contract.routes.length,73,'Action contract route count');assert.equal(contract.workspaces.length,8,'Action contract workspace count');assert.equal(new Set(contract.routes.map(r=>r.id)).size,73,'Unique action route ids');for(const route of contract.routes){assert(route.primaryAction,`Missing primary action ${route.name}`);assert(route.controls.length>0,`Missing controls ${route.name}`);assert(route.lifecycle.length>=5,`Incomplete lifecycle ${route.name}`)}
for(const p of ['index.html','action-first.html','data/catalog.js','data/action-first-contract.js','assets/styles.css','assets/action-first.css','assets/app.js','assets/action-first.js'])assert(fs.statSync(path.join(root,p)).size>100);
assert(fs.statSync(path.join(root,'ANTIGRAVITY_UI_UX_IMPLEMENTATION_SPEC.md')).size>100);
console.log('PASS: target prototype exposes 73 catalog modules, 73 action contracts, 8 workspaces, and complete lifecycle controls.');
