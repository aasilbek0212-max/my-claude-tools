/* Chat-side fun for the bot, no game page needed:
   1. Snowball rally: anyone sends a snowball into any chat (inline or /snowball), and people keep throwing it back
      with one button. Each throw edits the same message, so the chat sees a live rally with the best shooter.
   2. Snow fortune: /fortune gives each person one kind New Year fortune a day, with a button to share it. */
'use strict';
const { tx } = require('./texts');

const MAX_THROWS = 40;           // after this the rally ends, so a message never grows for ever
const COOLDOWN = 1200;           // ms between two throws on one message
const rallies = new Map();       // message key -> { names, last, lastName, lines, hits, t }

function clean(s) { return String(s || '').replace(/[<>\u0000-\u001f​-‏‪-‮]/g, '').trim().slice(0, 24) || '?'; }
function pick(a, r) { return a[Math.floor(r * a.length) % a.length]; }
function hash(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let x = seed || 1; return () => { x ^= x << 13; x >>>= 0; x ^= x >> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; }

/* the message a fresh rally starts with */
function rallyStart(id, name, l, playUrl) {
  const T = tx(l);
  return { text: T.sbStart(clean(name)), kb: rallyKb(l, /^\d{1,15}$/.test(String(id)) ? String(id) : 0, 0, playUrl) };
}
function rallyKb(l, last, n, playUrl) {
  const T = tx(l), rows = [[{ text: T.sbBack, callback_data: `sb:${last}:${n}:${l}` }]];
  if (playUrl) rows.push([{ text: T.sbPlay, url: playUrl }]);
  return { inline_keyboard: rows };
}

/* someone pressed "throw it back". key: inline_message_id, or chat:message for normal messages.
   Returns { toast } only (nothing to edit), or { toast, text, kb } to edit the message. */
function rallyTap({ key, from, data, playUrl, now = Date.now(), rand = Math.random }) {
  const m = /^sb:(\d+):(\d+):(uz|en|ru)$/.exec(data || ''); if (!m) return null;
  const l = m[3], T = tx(l), lastId = m[1], n = +m[2];
  const me = String(from.id), name = clean(from.first_name);
  let r = rallies.get(key);
  if (!r) { r = { lastName: '', lines: [], hits: {}, t: -1e15 }; rallies.set(key, r); trim(); }
  if (n >= MAX_THROWS) return { toast: T.sbOver };
  if (lastId !== '0' && lastId === me) return { toast: n === 0 ? T.sbOwn : T.sbWait };
  if (now - r.t < COOLDOWN) return { toast: T.sbFlying };
  r.t = now;
  const target = r.lastName || T.sbSomeone;
  const roll = rand();
  let line, toast;
  if (n === 0) { line = T.sbFirst(name); toast = T.sbToastHit; r.hits[name] = (r.hits[name] || 0) + 1; }
  else if (roll < 0.55) { line = pick(T.sbHit, rand())(name, target); toast = T.sbToastHit; r.hits[name] = (r.hits[name] || 0) + 1; }
  else if (roll < 0.8) { line = pick(T.sbMiss, rand())(name, target); toast = T.sbToastMiss; }
  else { line = pick(T.sbOdd, rand())(name, target); toast = T.sbToastOdd; }
  r.lastName = name; r.lines.push(line); if (r.lines.length > 4) r.lines.shift();
  const throws = n + 1;
  const best = Object.entries(r.hits).sort((a, b) => b[1] - a[1])[0];
  const over = throws >= MAX_THROWS;
  const text = T.sbRally(throws, r.lines, best ? best[0] : '', best ? best[1] : 0, over);
  return { toast, text, kb: over ? { inline_keyboard: [[{ text: T.sbPlay, url: playUrl || 'https://t.me' }]] } : rallyKb(l, me, throws, playUrl) };
}
function trim() { if (rallies.size <= 5000) return; const old = [...rallies.entries()].sort((a, b) => a[1].t - b[1].t).slice(0, 1000); for (const [k] of old) rallies.delete(k); }

/* one fortune per person per day; the same all day, a new one tomorrow */
function fortune(userId, name, day, l) {
  const T = tx(l), r = rng(hash(userId + '|' + day) || 7);
  const f = pick(T.ftList, r()), color = pick(T.ftColors, r()), num = 1 + Math.floor(r() * 31), power = 60 + Math.floor(r() * 41);
  return T.ftCard(clean(name), f, color, num, power);
}

module.exports = { rallyStart, rallyTap, fortune, MAX_THROWS, _rallies: rallies };
