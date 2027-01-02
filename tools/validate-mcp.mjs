// SPDX-License-Identifier: Apache-2.0
// Offline identity checks complement the official registry validator.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const raw = readFileSync(new URL('../server.json', import.meta.url), 'utf8');
assert(!raw.startsWith('\uFEFF'), 'Save server.json as UTF-8 without BOM');
const server = JSON.parse(raw);
assert.equal(server.$schema, 'https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json');
assert.equal(server.name, 'ai.aiatt/mcp');
assert.equal(server.title, 'AiATT');
assert.match(server.version, /^\d+\.\d+\.\d+$/);
assert(server.description.trim().length > 0 && [...server.description].length <= 100, 'Expected 1–100 characters');
assert.equal(server.websiteUrl, 'https://aiatt.ai');
assert.deepEqual(server.repository, { url: 'https://github.com/RelyYao/aiatt-plugins', source: 'github' });
assert.deepEqual(server.remotes, [{ type: 'streamable-http', url: 'https://aiatt.ai/mcp' }]);
assert.equal(server.packages, undefined, 'AiATT is a hosted server');
const auth = server._meta['io.modelcontextprotocol.registry/publisher-provided'].authentication;
assert.match(auth.oauth, /PKCE/);
assert.match(auth.apiKey, /Bearer/);
console.log('AiATT MCP metadata verified for ' + server.name + ' ' + server.version);
