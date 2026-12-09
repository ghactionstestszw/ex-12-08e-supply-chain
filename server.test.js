const test = require('node:test');
const assert = require('node:assert');
test('module file exists', () => assert.ok(require('node:fs').existsSync('src/server.js')));
