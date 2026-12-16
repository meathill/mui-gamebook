function G(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var j = { exports: {} }, E;
function A() {
  return E || (E = 1, (function(r) {
    var e = Object.prototype.hasOwnProperty, t = "~";
    function a() {
    }
    Object.create && (a.prototype = /* @__PURE__ */ Object.create(null), new a().__proto__ || (t = !1));
    function f(c, i, s) {
      this.fn = c, this.context = i, this.once = s || !1;
    }
    function p(c, i, s, o, g) {
      if (typeof s != "function")
        throw new TypeError("The listener must be a function");
      var d = new f(s, o || c, g), l = t ? t + i : i;
      return c._events[l] ? c._events[l].fn ? c._events[l] = [c._events[l], d] : c._events[l].push(d) : (c._events[l] = d, c._eventsCount++), c;
    }
    function b(c, i) {
      --c._eventsCount === 0 ? c._events = new a() : delete c._events[i];
    }
    function u() {
      this._events = new a(), this._eventsCount = 0;
    }
    u.prototype.eventNames = function() {
      var i = [], s, o;
      if (this._eventsCount === 0) return i;
      for (o in s = this._events)
        e.call(s, o) && i.push(t ? o.slice(1) : o);
      return Object.getOwnPropertySymbols ? i.concat(Object.getOwnPropertySymbols(s)) : i;
    }, u.prototype.listeners = function(i) {
      var s = t ? t + i : i, o = this._events[s];
      if (!o) return [];
      if (o.fn) return [o.fn];
      for (var g = 0, d = o.length, l = new Array(d); g < d; g++)
        l[g] = o[g].fn;
      return l;
    }, u.prototype.listenerCount = function(i) {
      var s = t ? t + i : i, o = this._events[s];
      return o ? o.fn ? 1 : o.length : 0;
    }, u.prototype.emit = function(i, s, o, g, d, l) {
      var y = t ? t + i : i;
      if (!this._events[y]) return !1;
      var n = this._events[y], v = arguments.length, m, h;
      if (n.fn) {
        switch (n.once && this.removeListener(i, n.fn, void 0, !0), v) {
          case 1:
            return n.fn.call(n.context), !0;
          case 2:
            return n.fn.call(n.context, s), !0;
          case 3:
            return n.fn.call(n.context, s, o), !0;
          case 4:
            return n.fn.call(n.context, s, o, g), !0;
          case 5:
            return n.fn.call(n.context, s, o, g, d), !0;
          case 6:
            return n.fn.call(n.context, s, o, g, d, l), !0;
        }
        for (h = 1, m = new Array(v - 1); h < v; h++)
          m[h - 1] = arguments[h];
        n.fn.apply(n.context, m);
      } else {
        var P = n.length, I;
        for (h = 0; h < P; h++)
          switch (n[h].once && this.removeListener(i, n[h].fn, void 0, !0), v) {
            case 1:
              n[h].fn.call(n[h].context);
              break;
            case 2:
              n[h].fn.call(n[h].context, s);
              break;
            case 3:
              n[h].fn.call(n[h].context, s, o);
              break;
            case 4:
              n[h].fn.call(n[h].context, s, o, g);
              break;
            default:
              if (!m) for (I = 1, m = new Array(v - 1); I < v; I++)
                m[I - 1] = arguments[I];
              n[h].fn.apply(n[h].context, m);
          }
      }
      return !0;
    }, u.prototype.on = function(i, s, o) {
      return p(this, i, s, o, !1);
    }, u.prototype.once = function(i, s, o) {
      return p(this, i, s, o, !0);
    }, u.prototype.removeListener = function(i, s, o, g) {
      var d = t ? t + i : i;
      if (!this._events[d]) return this;
      if (!s)
        return b(this, d), this;
      var l = this._events[d];
      if (l.fn)
        l.fn === s && (!g || l.once) && (!o || l.context === o) && b(this, d);
      else {
        for (var y = 0, n = [], v = l.length; y < v; y++)
          (l[y].fn !== s || g && !l[y].once || o && l[y].context !== o) && n.push(l[y]);
        n.length ? this._events[d] = n.length === 1 ? n[0] : n : b(this, d);
      }
      return this;
    }, u.prototype.removeAllListeners = function(i) {
      var s;
      return i ? (s = t ? t + i : i, this._events[s] && b(this, s)) : (this._events = new a(), this._eventsCount = 0), this;
    }, u.prototype.off = u.prototype.removeListener, u.prototype.addListener = u.prototype.on, u.prefixed = t, u.EventEmitter = u, r.exports = u;
  })(j)), j.exports;
}
var L = A();
const R = /* @__PURE__ */ G(L);
class T extends Error {
}
T.prototype.name = "InvalidTokenError";
function D(r) {
  return decodeURIComponent(atob(r).replace(/(.)/g, (e, t) => {
    let a = t.charCodeAt(0).toString(16).toUpperCase();
    return a.length < 2 && (a = "0" + a), "%" + a;
  }));
}
function N(r) {
  let e = r.replace(/-/g, "+").replace(/_/g, "/");
  switch (e.length % 4) {
    case 0:
      break;
    case 2:
      e += "==";
      break;
    case 3:
      e += "=";
      break;
    default:
      throw new Error("base64 string is not of the correct length");
  }
  try {
    return D(e);
  } catch {
    return atob(e);
  }
}
function z(r, e) {
  if (typeof r != "string")
    throw new T("Invalid token specified: must be a string");
  e || (e = {});
  const t = e.header === !0 ? 0 : 1, a = r.split(".")[t];
  if (typeof a != "string")
    throw new T(`Invalid token specified: missing part #${t + 1}`);
  let f;
  try {
    f = N(a);
  } catch (p) {
    throw new T(`Invalid token specified: invalid base64 for part #${t + 1} (${p.message})`);
  }
  try {
    return JSON.parse(f);
  } catch (p) {
    throw new T(`Invalid token specified: invalid json for part #${t + 1} (${p.message})`);
  }
}
var B = typeof global == "object" && global && global.Object === Object && global, F = typeof self == "object" && self && self.Object === Object && self, V = B || F || Function("return this")(), O = V.Symbol, $ = Object.prototype, J = $.hasOwnProperty, M = $.toString, S = O ? O.toStringTag : void 0;
function U(r) {
  var e = J.call(r, S), t = r[S];
  try {
    r[S] = void 0;
    var a = !0;
  } catch {
  }
  var f = M.call(r);
  return a && (e ? r[S] = t : delete r[S]), f;
}
var q = Object.prototype, H = q.toString;
function K(r) {
  return H.call(r);
}
var Y = "[object Null]", Q = "[object Undefined]", C = O ? O.toStringTag : void 0;
function W(r) {
  return r == null ? r === void 0 ? Q : Y : C && C in Object(r) ? U(r) : K(r);
}
var X = Array.isArray;
function Z(r) {
  return r != null && typeof r == "object";
}
var ee = "[object String]";
function te(r) {
  return typeof r == "string" || !X(r) && Z(r) && W(r) == ee;
}
var re = /* @__PURE__ */ ((r) => (r.INIT = "init", r.VERIFYING = "verifying", r.VERIFIED = "verified", r.REFRESH = "refresh", r.ERROR = "error", r))(re || {});
let _;
class ne extends R {
  #t = "";
  #e = {};
  #o = 0;
  #c;
  #i = !1;
  #s = !1;
  #n = !1;
  #l = !1;
  #a;
  #h;
  #r;
  constructor({ googleId: e, prefix: t = "aAuth", root: a = "/api" }) {
    if (super(), this.#c = e, this.#h = t, this.#r = a, this.#a = Date.now() / 1e3 >> 0, this.setAccessToken(localStorage.getItem(this.localKey) || "", !1), this.#t) {
      this.verifyToken().then((f) => {
        f || this.initGoogleIdentity();
      });
      return;
    }
    this.initGoogleIdentity();
  }
  get accessToken() {
    return this.#t;
  }
  get expiredIn() {
    return this.#o ? 0 : this.#o - this.#a;
  }
  get isVerifying() {
    return this.#s;
  }
  get isVerified() {
    return this.#n;
  }
  get localKey() {
    return `${this.#h}-token`;
  }
  get root() {
    return this.#r;
  }
  get user() {
    return this.#e;
  }
  doSignIn() {
    this.initGoogleIdentity();
  }
  doSignOut() {
    const e = this.getRevokeHint();
    this.setAccessToken(""), this.#e = {}, this.#n = !1, clearInterval(_), this.emit("verified", !1), e && "google" in globalThis && "accounts" in globalThis.google && google.accounts.id.revoke(e);
  }
  async store(e, t) {
    t = te(t) ? t : JSON.stringify(t), await fetch(`${this.#r}/store`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${this.#t}`
      },
      body: JSON.stringify({
        key: e,
        value: t
      })
    });
  }
  async retrieve(e) {
    const t = await fetch(`${this.#r}/retrieve`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${this.#t}`
      },
      body: JSON.stringify({
        key: e
      })
    }), { data: a } = await t.json();
    return a?.value;
  }
  initGoogleIdentity() {
    this.#i || (this.emit("init", !0), this.#i = !0, this.ensureGoogleIdentityInitialized().then(() => {
      google.accounts.id.prompt((e) => {
        this.handlePromptMoment(e);
      });
    }).catch((e) => {
      this.#i = !1, this.emit("init", !1), this.emit("error", e.message || String(e));
    }));
  }
  async renderButton(e, t) {
    if (e) {
      try {
        await this.ensureGoogleIdentityInitialized();
      } catch (a) {
        this.emit("error", a.message || String(a));
        return;
      }
      if (!x()) {
        this.emit("error", "Google Identity Services 未加载完成");
        return;
      }
      google.accounts.id.renderButton(e, {
        type: "standard",
        theme: "outline",
        size: "large",
        text: "signin_with",
        ...t
      });
    }
  }
  async ensureGoogleIdentityInitialized() {
    if (await ie(), !x())
      throw new Error("Google Identity Services 未加载完成");
    this.#l || (google.accounts.id.initialize({
      client_id: this.#c,
      callback: (e) => this.onGoogleIdentityCallback(e),
      auto_select: !0,
      ux_mode: "popup"
    }), this.#l = !0);
  }
  handlePromptMoment(e) {
    (e.isNotDisplayed() || e.isSkippedMoment() || e.isDismissedMoment()) && (this.#i = !1, this.emit("init", !1));
  }
  refreshCountDown() {
    this.#a = Date.now() / 1e3 >> 0, this.expiredIn <= 60 && (clearInterval(_), this.refreshToken());
  }
  async refreshToken() {
    this.emit("refresh", !0);
    const e = await fetch(`${this.#r}/refresh-token`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${this.#t}`
      }
    }), { data: t } = await e.json(), { token: a } = t;
    this.setAccessToken(a), this.emit("refresh", !1);
  }
  setAccessToken(e, t = !0) {
    if (this.#t = e, t && localStorage.setItem(this.localKey, e), !e) {
      this.#e = {}, this.#o = 0;
      return;
    }
    try {
      this.#e = z(e);
    } catch {
      this.#e = {};
    }
    this.#o = this.#e.exp || 0, this.expiredIn > 0 && (clearInterval(_), _ = setInterval(() => this.refreshCountDown(), 1e3));
  }
  async verifyToken() {
    this.emit("verifying", !0), this.#s = !0;
    try {
      const e = await fetch(`${this.#r}/verify-auth`, {
        method: "POST",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${this.#t}`
        }
      }), { data: t } = await e.json();
      t && (this.#e = t, this.#n = !0, this.emit("verified", !0));
    } catch (e) {
      this.#n = !1, this.emit("error", e.message || String(e));
    }
    return this.emit("verifying", !1), this.#s = !1, this.#n;
  }
  async onGoogleIdentityCallback(e) {
    this.emit("init", !1), this.#i = !1, this.emit("verifying", !0), this.#s = !0;
    const t = await fetch(`${this.#r}/google-auth`, {
      method: "POST",
      headers: {
        "Content-type": "application/json"
      },
      body: JSON.stringify({
        credential: e.credential
      })
    }), { data: a } = await t.json();
    a || this.emit("error", "Failed to validate user.");
    const { token: f } = a;
    this.setAccessToken(f), this.emit("verifying", !1), this.#s = !1, this.emit("verified", !0), this.#n = !0;
  }
  getRevokeHint() {
    const e = this.#e.email;
    if (typeof e == "string" && e.trim()) return e;
    const t = this.#e.sub;
    return typeof t == "string" && t.trim() ? t : "";
  }
}
let w = null;
function x() {
  return "google" in globalThis && "accounts" in globalThis.google;
}
function ie() {
  return x() ? Promise.resolve() : w || (w = new Promise((r, e) => {
    const t = "https://accounts.google.com/gsi/client", a = document.querySelector(`script[src="${t}"]`), f = a || document.createElement("script");
    function p() {
      r();
    }
    function b() {
      e(new Error("Google Identity Services 加载失败"));
    }
    f.addEventListener("load", p, { once: !0 }), f.addEventListener("error", b, { once: !0 }), a || (f.src = t, f.async = !0, document.head.appendChild(f));
  }), w.catch(() => {
    w = null;
  }), w);
}
let k;
function se(r) {
  return k = k || new ne(r), k;
}
export {
  ne as AwesomeAuth,
  re as AwesomeAuthEvent,
  se as getInstance
};
