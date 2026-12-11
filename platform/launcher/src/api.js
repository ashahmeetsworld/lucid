// Talks to the Lucid platform service. Token lives only in the main process.
const DEFAULT_API = 'https://lucid-platform.ashahpeters.workers.dev';

class ApiError extends Error {
  constructor(status, body) { super((body && body.message) || ('HTTP ' + status)); this.status = status; this.body = body || {}; this.code = this.body.error; }
}
class OfflineError extends Error { constructor(e) { super('offline'); this.offline = true; this.cause = e; } }

function create({ base, getToken, onSignedOut }) {
  const root = () => (process.env.LUCID_API || base() || DEFAULT_API).replace(/\/$/, '');
  async function call(method, path, body, { timeout = 15000, raw = false } = {}) {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), timeout);
    let r;
    try {
      const headers = {};
      const tok = getToken(); if (tok) headers.authorization = 'Bearer ' + tok;
      if (body !== undefined) headers['content-type'] = 'application/json';
      r = await fetch(root() + path, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined, signal: ctl.signal });
    } catch (e) { throw new OfflineError(e); } finally { clearTimeout(t); }
    if (raw && r.ok) return r;
    let j = null; try { j = await r.json(); } catch {}
    if (r.status === 401 && j && j.error === 'signed_out') onSignedOut && onSignedOut();
    if (!r.ok) throw new ApiError(r.status, j);
    return j;
  }
  return {
    root,
    health: () => call('GET', '/health', undefined, { timeout: 6000 }),
    register: b => call('POST', '/v1/auth/register', b),
    login: b => call('POST', '/v1/auth/login', b),
    recover: b => call('POST', '/v1/auth/recover', b),
    logout: () => call('POST', '/v1/auth/logout'),
    me: () => call('GET', '/v1/me'),
    updateMe: b => call('PATCH', '/v1/me', b),
    changePassword: b => call('POST', '/v1/me/password', b),
    devices: () => call('GET', '/v1/devices'),
    signOutDevice: id => call('DELETE', '/v1/devices/' + encodeURIComponent(id)),
    library: () => call('GET', '/v1/library'),
    played: (g, seconds) => call('POST', `/v1/library/${g}/played`, { seconds }),
    chunk: (g, v, n) => call('GET', `/v1/games/${g}/builds/${encodeURIComponent(v)}/chunks/${n}`, undefined, { timeout: 120000, raw: true }),
    saveHead: (g, slot) => call('GET', `/v1/saves/${g}/${slot}`, undefined, { timeout: 8000 }),
    saveData: (g, slot, version) => call('GET', `/v1/saves/${g}/${slot}/data${version ? '?version=' + version : ''}`, undefined, { timeout: 30000 }),
    saveHistory: (g, slot) => call('GET', `/v1/saves/${g}/${slot}/history`),
    putSave: (g, slot, b) => call('PUT', `/v1/saves/${g}/${slot}`, b, { timeout: 30000 }),
    asset: key => call('GET', '/v1/assets/' + key, undefined, { raw: true, timeout: 30000 }),
  };
}
module.exports = { create, ApiError, OfflineError, DEFAULT_API };
