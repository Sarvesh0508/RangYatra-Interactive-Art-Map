const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');const app=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
test('separated app assets are loaded',()=>{assert.match(html,/href="styles\.css"/);assert.match(html,/src="app\.js" defer/);assert.doesNotMatch(html,/<style\b/i);});
test('map interactions remain present',()=>{for(const name of ['refreshMarkers','renderList','setFilter','renderFeaturedChips','resolvePhotos'])assert.ok(app.includes(name),name);});
test('curated dataset contains 16 locations',()=>{const data=app.match(/const places = \[([\s\S]*?)\n\];/);assert.ok(data);assert.equal((data[1].match(/\bname\s*:/g)||[]).length,16);});
test('no recognizable API credentials in app source',()=>{assert.doesNotMatch(html+app,/AIza[0-9A-Za-z_-]{30,}|gh[pousr]_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9_-]{20,}/);});
