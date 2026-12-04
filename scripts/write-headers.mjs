#!/usr/bin/env node
// Cloudflare Workers assets read response headers from out/_headers. The registry in lib/security-headers.json stays the only source.
import { readFileSync, writeFileSync } from 'node:fs';

const headers = JSON.parse(readFileSync(new URL('../lib/security-headers.json', import.meta.url), 'utf8'));
const lines = ['/*', ...headers.map(({ key, value }) => `  ${key}: ${value}`), ''];

writeFileSync(new URL('../out/_headers', import.meta.url), lines.join('\n'));
console.log(`Wrote out/_headers (${headers.length} headers).`);
