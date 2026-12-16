// @AwesomeComment v0.12.1
// https://github.com/awesome-comment/awesome-comment
import { B as e, F as t, I as n, L as r, M as i, N as a, P as o, R as s, S as c, V as l, b as u, j as d, k as f, u as p, x as m } from "./vendor-auth0-DsBQZ4_0.js";
//#region ../../node_modules/.pnpm/pinia@3.0.4_typescript@6.0.3_vue@3.5.38_typescript@6.0.3_/node_modules/pinia/dist/pinia.mjs
var h = typeof window < "u", g, _ = (e) => g = e, v = Symbol();
function y(e) {
	return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var b;
(function(e) {
	e.direct = "direct", e.patchObject = "patch object", e.patchFunction = "patch function";
})(b ||= {});
var x = typeof window == "object" && window.window === window ? window : typeof self == "object" && self.self === self ? self : typeof global == "object" && global.global === global ? global : typeof globalThis == "object" ? globalThis : { HTMLElement: null };
function S(e, { autoBom: t = !1 } = {}) {
	return t && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type) ? new Blob(["﻿", e], { type: e.type }) : e;
}
function C(e, t, n) {
	let r = new XMLHttpRequest();
	r.open("GET", e), r.responseType = "blob", r.onload = function() {
		O(r.response, t, n);
	}, r.onerror = function() {
		console.error("could not download file");
	}, r.send();
}
function w(e) {
	let t = new XMLHttpRequest();
	t.open("HEAD", e, !1);
	try {
		t.send();
	} catch {}
	return t.status >= 200 && t.status <= 299;
}
function T(e) {
	try {
		e.dispatchEvent(new MouseEvent("click"));
	} catch {
		let t = new MouseEvent("click", {
			bubbles: !0,
			cancelable: !0,
			view: window,
			detail: 0,
			screenX: 80,
			screenY: 20,
			clientX: 80,
			clientY: 20,
			ctrlKey: !1,
			altKey: !1,
			shiftKey: !1,
			metaKey: !1,
			button: 0,
			relatedTarget: null
		});
		e.dispatchEvent(t);
	}
}
var E = typeof navigator == "object" ? navigator : { userAgent: "" }, D = /Macintosh/.test(E.userAgent) && /AppleWebKit/.test(E.userAgent) && !/Safari/.test(E.userAgent), O = h ? typeof HTMLAnchorElement < "u" && "download" in HTMLAnchorElement.prototype && !D ? k : "msSaveOrOpenBlob" in E ? A : j : () => {};
function k(e, t = "download", n) {
	let r = document.createElement("a");
	r.download = t, r.rel = "noopener", typeof e == "string" ? (r.href = e, r.origin === location.origin ? T(r) : w(r.href) ? C(e, t, n) : (r.target = "_blank", T(r))) : (r.href = URL.createObjectURL(e), setTimeout(function() {
		URL.revokeObjectURL(r.href);
	}, 4e4), setTimeout(function() {
		T(r);
	}, 0));
}
function A(e, t = "download", n) {
	if (typeof e == "string") if (w(e)) C(e, t, n);
	else {
		let t = document.createElement("a");
		t.href = e, t.target = "_blank", setTimeout(function() {
			T(t);
		});
	}
	else navigator.msSaveOrOpenBlob(S(e, n), t);
}
function j(e, t, n, r) {
	if (r ||= open("", "_blank"), r && (r.document.title = r.document.body.innerText = "downloading..."), typeof e == "string") return C(e, t, n);
	let i = e.type === "application/octet-stream", a = /constructor/i.test(String(x.HTMLElement)) || "safari" in x, o = /CriOS\/[\d]+/.test(navigator.userAgent);
	if ((o || i && a || D) && typeof FileReader < "u") {
		let t = new FileReader();
		t.onloadend = function() {
			let e = t.result;
			if (typeof e != "string") throw r = null, Error("Wrong reader.result type");
			e = o ? e : e.replace(/^data:[^;]*;/, "data:attachment/file;"), r ? r.location.href = e : location.assign(e), r = null;
		}, t.readAsDataURL(e);
	} else {
		let t = URL.createObjectURL(e);
		r ? r.location.assign(t) : location.href = t, r = null, setTimeout(function() {
			URL.revokeObjectURL(t);
		}, 4e4);
	}
}
var { assign: M } = Object;
function N() {
	let e = d(!0), n = e.run(() => s({})), r = [], i = [], a = t({
		install(e) {
			_(a), a._a = e, e.provide(v, a), e.config.globalProperties.$pinia = a, i.forEach((e) => r.push(e)), i = [];
		},
		use(e) {
			return this._a ? r.push(e) : i.push(e), this;
		},
		_p: r,
		_a: null,
		_e: e,
		_s: /* @__PURE__ */ new Map(),
		state: n
	});
	return a;
}
var P = () => {};
function F(e, t, r, a = P) {
	e.add(t);
	let o = () => {
		e.delete(t) && a();
	};
	return !r && i() && n(o), o;
}
function I(e, ...t) {
	e.forEach((e) => {
		e(...t);
	});
}
var L = (e) => e(), R = Symbol(), z = Symbol();
function B(e, t) {
	e instanceof Map && t instanceof Map ? t.forEach((t, n) => e.set(n, t)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
	for (let n in t) {
		if (!t.hasOwnProperty(n)) continue;
		let r = t[n], i = e[n];
		y(i) && y(r) && e.hasOwnProperty(n) && !o(r) && !a(r) ? e[n] = B(i, r) : e[n] = r;
	}
	return e;
}
var V = Symbol();
function H(e) {
	return !y(e) || !Object.prototype.hasOwnProperty.call(e, V);
}
var { assign: U } = Object;
function W(e) {
	return !!(o(e) && e.effect);
}
function G(e, n, r, i) {
	let { state: a, actions: o, getters: s } = n, c = r.state.value[e], u;
	function d() {
		return c || (r.state.value[e] = a ? a() : {}), U(l(r.state.value[e]), o, Object.keys(s || {}).reduce((n, i) => (n[i] = t(p(() => {
			_(r);
			let t = r._s.get(e);
			return s[i].call(t, t);
		})), n), {}));
	}
	return u = K(e, d, n, r, i, !0), u;
}
function K(t, n, i = {}, l, u, p) {
	let m, h = U({ actions: {} }, i), g = { deep: !0 }, v, y, x = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Set(), C = l.state.value[t];
	!p && !C && (l.state.value[t] = {}), s({});
	let w;
	function T(e) {
		let n;
		v = y = !1, typeof e == "function" ? (e(l.state.value[t]), n = {
			type: b.patchFunction,
			storeId: t,
			events: void 0
		}) : (B(l.state.value[t], e), n = {
			type: b.patchObject,
			payload: e,
			storeId: t,
			events: void 0
		});
		let r = w = Symbol();
		c().then(() => {
			w === r && (v = !0);
		}), y = !0, I(x, n, l.state.value[t]);
	}
	let E = p ? function() {
		let { state: e } = i, t = e ? e() : {};
		this.$patch((e) => {
			U(e, t);
		});
	} : P;
	function D() {
		m.stop(), x.clear(), S.clear(), l._s.delete(t);
	}
	let O = (e, n = "") => {
		if (R in e) return e[z] = n, e;
		let r = function() {
			_(l);
			let n = Array.from(arguments), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
			function o(e) {
				i.add(e);
			}
			function s(e) {
				a.add(e);
			}
			I(S, {
				args: n,
				name: r[z],
				store: k,
				after: o,
				onError: s
			});
			let c;
			try {
				c = e.apply(this && this.$id === t ? this : k, n);
			} catch (e) {
				throw I(a, e), e;
			}
			return c instanceof Promise ? c.then((e) => (I(i, e), e)).catch((e) => (I(a, e), Promise.reject(e))) : (I(i, c), c);
		};
		return r[R] = !0, r[z] = n, r;
	}, k = r({
		_p: l,
		$id: t,
		$onAction: F.bind(null, S),
		$patch: T,
		$reset: E,
		$subscribe(e, n = {}) {
			let r = F(x, e, n.detached, () => i()), i = m.run(() => f(() => l.state.value[t], (r) => {
				(n.flush === "sync" ? y : v) && e({
					storeId: t,
					type: b.direct,
					events: void 0
				}, r);
			}, U({}, g, n)));
			return r;
		},
		$dispose: D
	});
	l._s.set(t, k);
	let A = (l._a && l._a.runWithContext || L)(() => l._e.run(() => (m = d()).run(() => n({ action: O }))));
	for (let e in A) {
		let n = A[e];
		o(n) && !W(n) || a(n) ? p || (C && H(n) && (o(n) ? n.value = C[e] : B(n, C[e])), l.state.value[t][e] = n) : typeof n == "function" && (A[e] = O(n, e), h.actions[e] = n);
	}
	return U(k, A), U(e(k), A), Object.defineProperty(k, "$state", {
		get: () => l.state.value[t],
		set: (e) => {
			T((t) => {
				U(t, e);
			});
		}
	}), l._p.forEach((e) => {
		U(k, m.run(() => e({
			store: k,
			app: l._a,
			pinia: l,
			options: h
		})));
	}), C && p && i.hydrate && i.hydrate(k.$state, C), v = !0, y = !0, k;
}
function q(e, t, n) {
	let r, i = typeof t == "function";
	r = i ? n : t;
	function a(n, a) {
		let o = u();
		return n ||= o ? m(v, null) : null, n && _(n), n = g, n._s.has(e) || (i ? K(e, t, r, n) : G(e, r, n)), n._s.get(e);
	}
	return a.$id = e, a;
}
//#endregion
export { q as n, N as t };
