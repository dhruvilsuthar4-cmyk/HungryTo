import test from 'node:test';
import assert from 'node:assert/strict';
import { checkEmail, checkName, checkPhone, checkPassword, cleanText, safeExternalUrl, safeInternalPath } from '../src/security/validation.js';

test('email validation accepts a normal email and rejects malformed values', () => {
  assert.equal(checkEmail('student@example.com'), null);
  assert.ok(checkEmail('not-an-email'));
});

test('name, phone and password validation enforce form requirements', () => {
  assert.equal(checkName('Ravi Patel'), null);
  assert.ok(checkName('123 Ravi'));
  assert.equal(checkPhone('9876543210'), null);
  assert.ok(checkPhone('12345'));
  assert.equal(checkPassword('Student123'), null);
  assert.ok(checkPassword('short'));
});

test('text cleanup removes control characters and angle brackets', () => {
  assert.equal(cleanText(' hello\n<script> ', 30), 'helloscript');
});

test('external and internal links are restricted to safe destinations', () => {
  assert.equal(safeExternalUrl('https://forms.gle/example', ['forms.gle']), 'https://forms.gle/example');
  assert.equal(safeExternalUrl('javascript:alert(1)', ['forms.gle']), null);
  assert.equal(safeInternalPath('/bookings'), '/bookings');
  assert.equal(safeInternalPath('//evil.example'), '/');
});
