// @AwesomeComment v0.12.1
// https://github.com/awesome-comment/awesome-comment
//#region \0rolldown/runtime.js
var e = Object.defineProperty, t = (t, n) => {
	let r = {};
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n || e(r, Symbol.toStringTag, { value: "Module" }), r;
};
//#endregion
//#region ../../node_modules/.pnpm/@vue+shared@3.5.38/node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function n(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var r = {}, i = [], a = () => {}, o = () => !1, s = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), c = (e) => e.startsWith("onUpdate:"), l = Object.assign, u = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, d = Object.prototype.hasOwnProperty, f = (e, t) => d.call(e, t), p = Array.isArray, m = (e) => w(e) === "[object Map]", h = (e) => w(e) === "[object Set]", g = (e) => w(e) === "[object Date]", _ = (e) => w(e) === "[object RegExp]", v = (e) => typeof e == "function", y = (e) => typeof e == "string", b = (e) => typeof e == "symbol", x = (e) => typeof e == "object" && !!e, S = (e) => (x(e) || v(e)) && v(e.then) && v(e.catch), C = Object.prototype.toString, w = (e) => C.call(e), ee = (e) => w(e).slice(8, -1), te = (e) => w(e) === "[object Object]", T = (e) => y(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, ne = /* @__PURE__ */ n(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), re = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, ie = /-\w/g, E = re((e) => e.replace(ie, (e) => e.slice(1).toUpperCase())), ae = /\B([A-Z])/g, oe = re((e) => e.replace(ae, "-$1").toLowerCase()), se = re((e) => e.charAt(0).toUpperCase() + e.slice(1)), D = re((e) => e ? `on${se(e)}` : ""), O = (e, t) => !Object.is(e, t), ce = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, le = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, ue = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, de = (e) => {
	let t = y(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, fe, pe = () => fe ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {}, me = /* @__PURE__ */ n("Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol");
function he(e) {
	if (p(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = y(r) ? ye(r) : he(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	} else if (y(e) || x(e)) return e;
}
var ge = /;(?![^(]*\))/g, _e = /:([^]+)/, ve = /\/\*[^]*?\*\//g;
function ye(e) {
	let t = {};
	return e.replace(ve, "").split(ge).forEach((e) => {
		if (e) {
			let n = e.split(_e);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function be(e) {
	let t = "";
	if (y(e)) t = e;
	else if (p(e)) for (let n = 0; n < e.length; n++) {
		let r = be(e[n]);
		r && (t += r + " ");
	}
	else if (x(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
function xe(e) {
	if (!e) return null;
	let { class: t, style: n } = e;
	return t && !y(t) && (e.class = be(t)), n && (e.style = he(n)), e;
}
var Se = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Ce = /* @__PURE__ */ n(Se);
Se + "";
function we(e) {
	return !!e || e === "";
}
function Te(e, t) {
	if (e.length !== t.length) return !1;
	let n = !0;
	for (let r = 0; n && r < e.length; r++) n = Ee(e[r], t[r]);
	return n;
}
function Ee(e, t) {
	if (e === t) return !0;
	let n = g(e), r = g(t);
	if (n || r) return n && r ? e.getTime() === t.getTime() : !1;
	if (n = b(e), r = b(t), n || r) return e === t;
	if (n = p(e), r = p(t), n || r) return n && r ? Te(e, t) : !1;
	if (n = x(e), r = x(t), n || r) {
		if (!n || !r || Object.keys(e).length !== Object.keys(t).length) return !1;
		for (let n in e) {
			let r = e.hasOwnProperty(n), i = t.hasOwnProperty(n);
			if (r && !i || !r && i || !Ee(e[n], t[n])) return !1;
		}
	}
	return String(e) === String(t);
}
function De(e, t) {
	return e.findIndex((e) => Ee(e, t));
}
var Oe = (e) => !!(e && e.__v_isRef === !0), ke = (e) => y(e) ? e : e == null ? "" : p(e) || x(e) && (e.toString === C || !v(e.toString)) ? Oe(e) ? ke(e.value) : JSON.stringify(e, Ae, 2) : String(e), Ae = (e, t) => Oe(t) ? Ae(e, t.value) : m(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[je(t, r) + " =>"] = n, e), {}) } : h(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => je(e)) } : b(t) ? je(t) : x(t) && !p(t) && !te(t) ? String(t) : t, je = (e, t = "") => b(e) ? `Symbol(${e.description ?? t})` : e;
function Me(e) {
	return e == null ? "initial" : typeof e == "string" ? e === "" ? " " : e : String(e);
}
//#endregion
//#region ../../node_modules/.pnpm/@vue+reactivity@3.5.38/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var k, Ne = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && k && (k.active ? (this.parent = k, this.index = (k.scopes ||= []).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) for (e = 0, t = this.scopes.length; e < t; e++) this.scopes[e].pause();
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) for (e = 0, t = this.scopes.length; e < t; e++) this.scopes[e].resume();
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = k;
			try {
				return k = this, e();
			} finally {
				k = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = k, k = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (k === this) k = this.prevScope;
			else {
				let e = k;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				for (t = 0, n = this.scopes.length; t < n; t++) this.scopes[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function Pe(e) {
	return new Ne(e);
}
function Fe() {
	return k;
}
function Ie(e, t = !1) {
	k && k.cleanups.push(e);
}
var A, Le = /* @__PURE__ */ new WeakSet(), Re = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, k && (k.active ? k.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Le.has(this) && (Le.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || He(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, rt(this), Ge(this);
		let e = A, t = $e;
		A = this, $e = !0;
		try {
			return this.fn();
		} finally {
			Ke(this), A = e, $e = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Ye(e);
			this.deps = this.depsTail = void 0, rt(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Le.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		qe(this) && this.run();
	}
	get dirty() {
		return qe(this);
	}
}, ze = 0, Be, Ve;
function He(e, t = !1) {
	if (e.flags |= 8, t) {
		e.next = Ve, Ve = e;
		return;
	}
	e.next = Be, Be = e;
}
function Ue() {
	ze++;
}
function We() {
	if (--ze > 0) return;
	if (Ve) {
		let e = Ve;
		for (Ve = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Be;) {
		let t = Be;
		for (Be = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function Ge(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ke(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Ye(r), Xe(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function qe(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Je(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Je(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === it) || (e.globalVersion = it, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !qe(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = A, r = $e;
	A = e, $e = !0;
	try {
		Ge(e);
		let n = e.fn(e._value);
		(t.version === 0 || O(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		A = n, $e = r, Ke(e), e.flags &= -3;
	}
}
function Ye(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Ye(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Xe(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
function Ze(e, t) {
	e.effect instanceof Re && (e = e.effect.fn);
	let n = new Re(e);
	t && l(n, t);
	try {
		n.run();
	} catch (e) {
		throw n.stop(), e;
	}
	let r = n.run.bind(n);
	return r.effect = n, r;
}
function Qe(e) {
	e.effect.stop();
}
var $e = !0, et = [];
function tt() {
	et.push($e), $e = !1;
}
function nt() {
	let e = et.pop();
	$e = e === void 0 ? !0 : e;
}
function rt(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = A;
		A = void 0;
		try {
			t();
		} finally {
			A = e;
		}
	}
}
var it = 0, at = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, ot = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!A || !$e || A === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== A) t = this.activeLink = new at(A, this), A.deps ? (t.prevDep = A.depsTail, A.depsTail.nextDep = t, A.depsTail = t) : A.deps = A.depsTail = t, st(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = A.depsTail, t.nextDep = void 0, A.depsTail.nextDep = t, A.depsTail = t, A.deps === t && (A.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, it++, this.notify(e);
	}
	notify(e) {
		Ue();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			We();
		}
	}
};
function st(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) st(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var ct = /* @__PURE__ */ new WeakMap(), lt = /* @__PURE__ */ Symbol(""), ut = /* @__PURE__ */ Symbol(""), dt = /* @__PURE__ */ Symbol("");
function ft(e, t, n) {
	if ($e && A) {
		let t = ct.get(e);
		t || ct.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new ot()), r.map = t, r.key = n), r.track();
	}
}
function pt(e, t, n, r, i, a) {
	let o = ct.get(e);
	if (!o) {
		it++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Ue(), t === "clear") o.forEach(s);
	else {
		let i = p(e), a = i && T(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === dt || !b(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(dt)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(lt)), m(e) && s(o.get(ut)));
				break;
			case "delete":
				i || (s(o.get(lt)), m(e) && s(o.get(ut)));
				break;
			case "set":
				m(e) && s(o.get(lt));
				break;
		}
	}
	We();
}
function mt(e, t) {
	let n = ct.get(e);
	return n && n.get(t);
}
function ht(e) {
	let t = /* @__PURE__ */ j(e);
	return t === e ? t : (ft(t, "iterate", dt), /* @__PURE__ */ rn(e) ? t : t.map(sn));
}
function gt(e) {
	return ft(e = /* @__PURE__ */ j(e), "iterate", dt), e;
}
function _t(e, t) {
	return /* @__PURE__ */ nn(e) ? cn(/* @__PURE__ */ tn(e) ? sn(t) : t) : sn(t);
}
var vt = {
	__proto__: null,
	[Symbol.iterator]() {
		return yt(this, Symbol.iterator, (e) => _t(this, e));
	},
	concat(...e) {
		return ht(this).concat(...e.map((e) => p(e) ? ht(e) : e));
	},
	entries() {
		return yt(this, "entries", (e) => (e[1] = _t(this, e[1]), e));
	},
	every(e, t) {
		return xt(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return xt(this, "filter", e, t, (e) => e.map((e) => _t(this, e)), arguments);
	},
	find(e, t) {
		return xt(this, "find", e, t, (e) => _t(this, e), arguments);
	},
	findIndex(e, t) {
		return xt(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return xt(this, "findLast", e, t, (e) => _t(this, e), arguments);
	},
	findLastIndex(e, t) {
		return xt(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return xt(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return Ct(this, "includes", e);
	},
	indexOf(...e) {
		return Ct(this, "indexOf", e);
	},
	join(e) {
		return ht(this).join(e);
	},
	lastIndexOf(...e) {
		return Ct(this, "lastIndexOf", e);
	},
	map(e, t) {
		return xt(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return wt(this, "pop");
	},
	push(...e) {
		return wt(this, "push", e);
	},
	reduce(e, ...t) {
		return St(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return St(this, "reduceRight", e, t);
	},
	shift() {
		return wt(this, "shift");
	},
	some(e, t) {
		return xt(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return wt(this, "splice", e);
	},
	toReversed() {
		return ht(this).toReversed();
	},
	toSorted(e) {
		return ht(this).toSorted(e);
	},
	toSpliced(...e) {
		return ht(this).toSpliced(...e);
	},
	unshift(...e) {
		return wt(this, "unshift", e);
	},
	values() {
		return yt(this, "values", (e) => _t(this, e));
	}
};
function yt(e, t, n) {
	let r = gt(e), i = r[t]();
	return r !== e && !/* @__PURE__ */ rn(e) && (i._next = i.next, i.next = () => {
		let e = i._next();
		return e.done || (e.value = n(e.value)), e;
	}), i;
}
var bt = Array.prototype;
function xt(e, t, n, r, i, a) {
	let o = gt(e), s = o !== e && !/* @__PURE__ */ rn(e), c = o[t];
	if (c !== bt[t]) {
		let t = c.apply(e, a);
		return s ? sn(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, _t(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function St(e, t, n, r) {
	let i = gt(e), a = i !== e && !/* @__PURE__ */ rn(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = _t(e, t)), n.call(this, t, _t(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? _t(e, c) : c;
}
function Ct(e, t, n) {
	let r = /* @__PURE__ */ j(e);
	ft(r, "iterate", dt);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ an(n[0]) ? (n[0] = /* @__PURE__ */ j(n[0]), r[t](...n)) : i;
}
function wt(e, t, n = []) {
	tt(), Ue();
	let r = (/* @__PURE__ */ j(e))[t].apply(e, n);
	return We(), nt(), r;
}
var Tt = /* @__PURE__ */ n("__proto__,__v_isRef,__isVue"), Et = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(b));
function Dt(e) {
	b(e) || (e = String(e));
	let t = /* @__PURE__ */ j(this);
	return ft(t, "has", e), t.hasOwnProperty(e);
}
var Ot = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Jt : qt : i ? Kt : Gt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = p(e);
		if (!r) {
			let e;
			if (a && (e = vt[t])) return e;
			if (t === "hasOwnProperty") return Dt;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ M(e) ? e : n);
		if ((b(t) ? Et.has(t) : Tt(t)) || (r || ft(e, "get", t), i)) return o;
		if (/* @__PURE__ */ M(o)) {
			let e = a && T(t) ? o : o.value;
			return r && x(e) ? /* @__PURE__ */ Qt(e) : e;
		}
		return x(o) ? r ? /* @__PURE__ */ Qt(o) : /* @__PURE__ */ Xt(o) : o;
	}
}, kt = class extends Ot {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = p(e) && T(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ nn(i);
			if (!/* @__PURE__ */ rn(n) && !/* @__PURE__ */ nn(n) && (i = /* @__PURE__ */ j(i), n = /* @__PURE__ */ j(n)), !a && /* @__PURE__ */ M(i) && !/* @__PURE__ */ M(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : f(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ M(e) ? e : r);
		return e === /* @__PURE__ */ j(r) && (o ? O(n, i) && pt(e, "set", t, n, i) : pt(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = f(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && pt(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return (!b(t) || !Et.has(t)) && ft(e, "has", t), n;
	}
	ownKeys(e) {
		return ft(e, "iterate", p(e) ? "length" : lt), Reflect.ownKeys(e);
	}
}, At = class extends Ot {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, jt = /* @__PURE__ */ new kt(), Mt = /* @__PURE__ */ new At(), Nt = /* @__PURE__ */ new kt(!0), Pt = /* @__PURE__ */ new At(!0), Ft = (e) => e, It = (e) => Reflect.getPrototypeOf(e);
function Lt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ j(i), o = m(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, u = i[e](...r), d = n ? Ft : t ? cn : sn;
		return !t && ft(a, "iterate", c ? ut : lt), l(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: s ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function Rt(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function zt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ j(r), a = /* @__PURE__ */ j(n);
			e || (O(n, a) && ft(i, "get", n), ft(i, "get", a));
			let { has: o } = It(i), s = t ? Ft : e ? cn : sn;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && ft(/* @__PURE__ */ j(t), "iterate", lt), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ j(n), i = /* @__PURE__ */ j(t);
			return e || (O(t, i) && ft(r, "has", t), ft(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ j(a), s = t ? Ft : e ? cn : sn;
			return !e && ft(o, "iterate", lt), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return l(n, e ? {
		add: Rt("add"),
		set: Rt("set"),
		delete: Rt("delete"),
		clear: Rt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ j(this), r = It(n), i = /* @__PURE__ */ j(e), a = !t && !/* @__PURE__ */ rn(e) && !/* @__PURE__ */ nn(e) ? i : e;
			return r.has.call(n, a) || O(e, a) && r.has.call(n, e) || O(i, a) && r.has.call(n, i) || (n.add(a), pt(n, "add", a, a)), this;
		},
		set(e, n) {
			!t && !/* @__PURE__ */ rn(n) && !/* @__PURE__ */ nn(n) && (n = /* @__PURE__ */ j(n));
			let r = /* @__PURE__ */ j(this), { has: i, get: a } = It(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ j(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? O(n, s) && pt(r, "set", e, n, s) : pt(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ j(this), { has: n, get: r } = It(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ j(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && pt(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ j(this), t = e.size !== 0, n = e.clear();
			return t && pt(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Lt(r, e, t);
	}), n;
}
function Bt(e, t) {
	let n = zt(e, t);
	return (t, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? t : Reflect.get(f(n, r) && r in t ? n : t, r, i);
}
var Vt = { get: /* @__PURE__ */ Bt(!1, !1) }, Ht = { get: /* @__PURE__ */ Bt(!1, !0) }, Ut = { get: /* @__PURE__ */ Bt(!0, !1) }, Wt = { get: /* @__PURE__ */ Bt(!0, !0) }, Gt = /* @__PURE__ */ new WeakMap(), Kt = /* @__PURE__ */ new WeakMap(), qt = /* @__PURE__ */ new WeakMap(), Jt = /* @__PURE__ */ new WeakMap();
function Yt(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function Xt(e) {
	return /* @__PURE__ */ nn(e) ? e : en(e, !1, jt, Vt, Gt);
}
// @__NO_SIDE_EFFECTS__
function Zt(e) {
	return en(e, !1, Nt, Ht, Kt);
}
// @__NO_SIDE_EFFECTS__
function Qt(e) {
	return en(e, !0, Mt, Ut, qt);
}
// @__NO_SIDE_EFFECTS__
function $t(e) {
	return en(e, !0, Pt, Wt, Jt);
}
function en(e, t, n, r, i) {
	if (!x(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Yt(ee(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function tn(e) {
	return /* @__PURE__ */ nn(e) ? /* @__PURE__ */ tn(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function nn(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function rn(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function an(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function j(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ j(t) : e;
}
function on(e) {
	return !f(e, "__v_skip") && Object.isExtensible(e) && le(e, "__v_skip", !0), e;
}
var sn = (e) => x(e) ? /* @__PURE__ */ Xt(e) : e, cn = (e) => x(e) ? /* @__PURE__ */ Qt(e) : e;
// @__NO_SIDE_EFFECTS__
function M(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function N(e) {
	return un(e, !1);
}
// @__NO_SIDE_EFFECTS__
function ln(e) {
	return un(e, !0);
}
function un(e, t) {
	return /* @__PURE__ */ M(e) ? e : new dn(e, t);
}
var dn = class {
	constructor(e, t) {
		this.dep = new ot(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ j(e), this._value = t ? e : sn(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ rn(e) || /* @__PURE__ */ nn(e);
		e = n ? e : /* @__PURE__ */ j(e), O(e, t) && (this._rawValue = e, this._value = n ? e : sn(e), this.dep.trigger());
	}
};
function fn(e) {
	e.dep && e.dep.trigger();
}
function pn(e) {
	return /* @__PURE__ */ M(e) ? e.value : e;
}
function mn(e) {
	return v(e) ? e() : pn(e);
}
var hn = {
	get: (e, t, n) => t === "__v_raw" ? e : pn(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ M(i) && !/* @__PURE__ */ M(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function gn(e) {
	return /* @__PURE__ */ tn(e) ? e : new Proxy(e, hn);
}
var _n = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new ot(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
};
function vn(e) {
	return new _n(e);
}
// @__NO_SIDE_EFFECTS__
function yn(e) {
	let t = p(e) ? Array(e.length) : {};
	for (let n in e) t[n] = Cn(e, n);
	return t;
}
var bn = class {
	constructor(e, t, n) {
		this._object = e, this._defaultValue = n, this.__v_isRef = !0, this._value = void 0, this._key = b(t) ? t : String(t), this._raw = /* @__PURE__ */ j(e);
		let r = !0, i = e;
		if (!p(e) || b(this._key) || !T(this._key)) do
			r = !/* @__PURE__ */ an(i) || /* @__PURE__ */ rn(i);
		while (r && (i = i.__v_raw));
		this._shallow = r;
	}
	get value() {
		let e = this._object[this._key];
		return this._shallow && (e = pn(e)), this._value = e === void 0 ? this._defaultValue : e;
	}
	set value(e) {
		if (this._shallow && /* @__PURE__ */ M(this._raw[this._key])) {
			let t = this._object[this._key];
			if (/* @__PURE__ */ M(t)) {
				t.value = e;
				return;
			}
		}
		this._object[this._key] = e;
	}
	get dep() {
		return mt(this._raw, this._key);
	}
}, xn = class {
	constructor(e) {
		this._getter = e, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
	}
	get value() {
		return this._value = this._getter();
	}
};
// @__NO_SIDE_EFFECTS__
function Sn(e, t, n) {
	return /* @__PURE__ */ M(e) ? e : v(e) ? new xn(e) : x(e) && arguments.length > 1 ? Cn(e, t, n) : /* @__PURE__ */ N(e);
}
function Cn(e, t, n) {
	return new bn(e, t, n);
}
var wn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new ot(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = it - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && A !== this) return He(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Je(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function Tn(e, t, n = !1) {
	let r, i;
	return v(e) ? r = e : (r = e.get, i = e.set), new wn(r, i, n);
}
var En = {
	GET: "get",
	HAS: "has",
	ITERATE: "iterate"
}, Dn = {
	SET: "set",
	ADD: "add",
	DELETE: "delete",
	CLEAR: "clear"
}, On = {}, kn = /* @__PURE__ */ new WeakMap(), An = void 0;
function jn() {
	return An;
}
function Mn(e, t = !1, n = An) {
	if (n) {
		let t = kn.get(n);
		t || kn.set(n, t = []), t.push(e);
	}
}
function Nn(e, t, n = r) {
	let { immediate: i, deep: o, once: s, scheduler: c, augmentJob: l, call: d } = n, f = (e) => o ? e : /* @__PURE__ */ rn(e) || o === !1 || o === 0 ? Pn(e, 1) : Pn(e), m, h, g, _, y = !1, b = !1;
	if (/* @__PURE__ */ M(e) ? (h = () => e.value, y = /* @__PURE__ */ rn(e)) : /* @__PURE__ */ tn(e) ? (h = () => f(e), y = !0) : p(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ tn(e) || /* @__PURE__ */ rn(e)), h = () => e.map((e) => {
		if (/* @__PURE__ */ M(e)) return e.value;
		if (/* @__PURE__ */ tn(e)) return f(e);
		if (v(e)) return d ? d(e, 2) : e();
	})) : h = v(e) ? t ? d ? () => d(e, 2) : e : () => {
		if (g) {
			tt();
			try {
				g();
			} finally {
				nt();
			}
		}
		let t = An;
		An = m;
		try {
			return d ? d(e, 3, [_]) : e(_);
		} finally {
			An = t;
		}
	} : a, t && o) {
		let e = h, t = o === !0 ? Infinity : o;
		h = () => Pn(e(), t);
	}
	let x = Fe(), S = () => {
		m.stop(), x && x.active && u(x.effects, m);
	};
	if (s && t) {
		let e = t;
		t = (...t) => {
			let n = e(...t);
			return S(), n;
		};
	}
	let C = b ? Array(e.length).fill(On) : On, w = (e) => {
		if (!(!(m.flags & 1) || !m.dirty && !e)) if (t) {
			let n = m.run();
			if (e || o || y || (b ? n.some((e, t) => O(e, C[t])) : O(n, C))) {
				g && g();
				let e = An;
				An = m;
				try {
					let e = [
						n,
						C === On ? void 0 : b && C[0] === On ? [] : C,
						_
					];
					C = n, d ? d(t, 3, e) : t(...e);
				} finally {
					An = e;
				}
			}
		} else m.run();
	};
	return l && l(w), m = new Re(h), m.scheduler = c ? () => c(w, !1) : w, _ = (e) => Mn(e, !1, m), g = m.onStop = () => {
		let e = kn.get(m);
		if (e) {
			if (d) d(e, 4);
			else for (let t of e) t();
			kn.delete(m);
		}
	}, t ? i ? w(!0) : C = m.run() : c ? c(w.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function Pn(e, t = Infinity, n) {
	if (t <= 0 || !x(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ M(e)) Pn(e.value, t, n);
	else if (p(e)) for (let r = 0; r < e.length; r++) Pn(e[r], t, n);
	else if (h(e) || m(e)) e.forEach((e) => {
		Pn(e, t, n);
	});
	else if (te(e)) {
		for (let r in e) Pn(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && Pn(e[r], t, n);
	}
	return e;
}
//#endregion
//#region ../../node_modules/.pnpm/@vue+runtime-core@3.5.38/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var Fn = [];
function In(e) {
	Fn.push(e);
}
function Ln() {
	Fn.pop();
}
function Rn(e, t) {}
var zn = {
	SETUP_FUNCTION: 0,
	0: "SETUP_FUNCTION",
	RENDER_FUNCTION: 1,
	1: "RENDER_FUNCTION",
	NATIVE_EVENT_HANDLER: 5,
	5: "NATIVE_EVENT_HANDLER",
	COMPONENT_EVENT_HANDLER: 6,
	6: "COMPONENT_EVENT_HANDLER",
	VNODE_HOOK: 7,
	7: "VNODE_HOOK",
	DIRECTIVE_HOOK: 8,
	8: "DIRECTIVE_HOOK",
	TRANSITION_HOOK: 9,
	9: "TRANSITION_HOOK",
	APP_ERROR_HANDLER: 10,
	10: "APP_ERROR_HANDLER",
	APP_WARN_HANDLER: 11,
	11: "APP_WARN_HANDLER",
	FUNCTION_REF: 12,
	12: "FUNCTION_REF",
	ASYNC_COMPONENT_LOADER: 13,
	13: "ASYNC_COMPONENT_LOADER",
	SCHEDULER: 14,
	14: "SCHEDULER",
	COMPONENT_UPDATE: 15,
	15: "COMPONENT_UPDATE",
	APP_UNMOUNT_CLEANUP: 16,
	16: "APP_UNMOUNT_CLEANUP"
}, Bn = {
	sp: "serverPrefetch hook",
	bc: "beforeCreate hook",
	c: "created hook",
	bm: "beforeMount hook",
	m: "mounted hook",
	bu: "beforeUpdate hook",
	u: "updated",
	bum: "beforeUnmount hook",
	um: "unmounted hook",
	a: "activated hook",
	da: "deactivated hook",
	ec: "errorCaptured hook",
	rtc: "renderTracked hook",
	rtg: "renderTriggered hook",
	0: "setup function",
	1: "render function",
	2: "watcher getter",
	3: "watcher callback",
	4: "watcher cleanup function",
	5: "native event handler",
	6: "component event handler",
	7: "vnode hook",
	8: "directive hook",
	9: "transition hook",
	10: "app errorHandler",
	11: "app warnHandler",
	12: "ref function",
	13: "async component loader",
	14: "scheduler flush",
	15: "component update",
	16: "app unmount cleanup function"
};
function Vn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		Un(e, t, n);
	}
}
function Hn(e, t, n, r) {
	if (v(e)) {
		let i = Vn(e, t, n, r);
		return i && S(i) && i.catch((e) => {
			Un(e, t, n);
		}), i;
	}
	if (p(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(Hn(e[a], t, n, r));
		return i;
	}
}
function Un(e, t, n, i = !0) {
	let a = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = t && t.appContext.config || r;
	if (t) {
		let r = t.parent, i = t.proxy, a = `https://vuejs.org/error-reference/#runtime-${n}`;
		for (; r;) {
			let t = r.ec;
			if (t) {
				for (let n = 0; n < t.length; n++) if (t[n](e, i, a) === !1) return;
			}
			r = r.parent;
		}
		if (o) {
			tt(), Vn(o, null, 10, [
				e,
				i,
				a
			]), nt();
			return;
		}
	}
	Wn(e, n, a, i, s);
}
function Wn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var Gn = [], Kn = -1, qn = [], Jn = null, Yn = 0, Xn = /* @__PURE__ */ Promise.resolve(), Zn = null;
function Qn(e) {
	let t = Zn || Xn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function $n(e) {
	let t = Kn + 1, n = Gn.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = Gn[r], a = ar(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function er(e) {
	if (!(e.flags & 1)) {
		let t = ar(e), n = Gn[Gn.length - 1];
		!n || !(e.flags & 2) && t >= ar(n) ? Gn.push(e) : Gn.splice($n(t), 0, e), e.flags |= 1, tr();
	}
}
function tr() {
	Zn ||= Xn.then(or);
}
function nr(e) {
	p(e) ? qn.push(...e) : Jn && e.id === -1 ? Jn.splice(Yn + 1, 0, e) : e.flags & 1 || (qn.push(e), e.flags |= 1), tr();
}
function rr(e, t, n = Kn + 1) {
	for (; n < Gn.length; n++) {
		let t = Gn[n];
		if (t && t.flags & 2) {
			if (e && t.id !== e.uid) continue;
			Gn.splice(n, 1), n--, t.flags & 4 && (t.flags &= -2), t(), t.flags & 4 || (t.flags &= -2);
		}
	}
}
function ir(e) {
	if (qn.length) {
		let e = [...new Set(qn)].sort((e, t) => ar(e) - ar(t));
		if (qn.length = 0, Jn) {
			Jn.push(...e);
			return;
		}
		for (Jn = e, Yn = 0; Yn < Jn.length; Yn++) {
			let e = Jn[Yn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		Jn = null, Yn = 0;
	}
}
var ar = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function or(e) {
	try {
		for (Kn = 0; Kn < Gn.length; Kn++) {
			let e = Gn[Kn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), Vn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; Kn < Gn.length; Kn++) {
			let e = Gn[Kn];
			e && (e.flags &= -2);
		}
		Kn = -1, Gn.length = 0, ir(e), Zn = null, (Gn.length || qn.length) && or(e);
	}
}
var sr, cr = [];
function lr(e, t) {
	sr = e, sr ? (sr.enabled = !0, cr.forEach(({ event: e, args: t }) => sr.emit(e, ...t)), cr = []) : typeof window < "u" && window.HTMLElement && !(window.navigator?.userAgent)?.includes("jsdom") ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((e) => {
		lr(e, t);
	}), setTimeout(() => {
		sr || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, cr = []);
	}, 3e3)) : cr = [];
}
var P = null, ur = null;
function dr(e) {
	let t = P;
	return P = e, ur = e && e.type.__scopeId || null, t;
}
function fr(e) {
	ur = e;
}
function pr() {
	ur = null;
}
var mr = (e) => hr;
function hr(e, t = P, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && ls(-1);
		let i = dr(t), a;
		try {
			a = e(...n);
		} finally {
			dr(i), r._d && ls(1);
		}
		return a;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function gr(e, t) {
	if (P === null) return e;
	let n = Zs(P), i = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let [a, o, s, c = r] = t[e];
		a && (v(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && Pn(o), i.push({
			dir: a,
			instance: n,
			value: o,
			oldValue: void 0,
			arg: s,
			modifiers: c
		}));
	}
	return e;
}
function _r(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (tt(), Hn(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), nt());
	}
}
function vr(e, t) {
	if (Ns) {
		let n = Ns.provides, r = Ns.parent && Ns.parent.provides;
		r === n && (n = Ns.provides = Object.create(r)), n[e] = t;
	}
}
function yr(e, t, n = !1) {
	let r = Ps();
	if (r || Qa) {
		let i = Qa ? Qa._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && v(t) ? t.call(r && r.proxy) : t;
	}
}
function br() {
	return !!(Ps() || Qa);
}
var xr = /* @__PURE__ */ Symbol.for("v-scx"), Sr = () => yr(xr);
function Cr(e, t) {
	return Dr(e, null, t);
}
function wr(e, t) {
	return Dr(e, null, { flush: "post" });
}
function Tr(e, t) {
	return Dr(e, null, { flush: "sync" });
}
function Er(e, t, n) {
	return Dr(e, t, n);
}
function Dr(e, t, n = r) {
	let { immediate: i, deep: o, flush: s, once: c } = n, u = l({}, n), d = t && i || !t && s !== "post", f;
	if (Bs) {
		if (s === "sync") {
			let e = Sr();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = a, e.resume = a, e.pause = a, e;
		}
	}
	let p = Ns;
	u.call = (e, t, n) => Hn(e, p, t, n);
	let m = !1;
	s === "post" ? u.scheduler = (e) => {
		F(e, p && p.suspense);
	} : s !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : er(e);
	}), u.augmentJob = (e) => {
		t && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = Nn(e, t, u);
	return Bs && (f ? f.push(h) : d && h()), h;
}
function Or(e, t, n) {
	let r = this.proxy, i = y(e) ? e.includes(".") ? kr(r, e) : () => r[e] : e.bind(r, r), a;
	v(t) ? a = t : (a = t.handler, n = t);
	let o = Ls(this), s = Dr(i, a.bind(r), n);
	return o(), s;
}
function kr(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Ar = /* @__PURE__ */ new WeakMap(), jr = /* @__PURE__ */ Symbol("_vte"), Mr = (e) => e.__isTeleport, Nr = (e) => e && (e.disabled || e.disabled === ""), Pr = (e) => e && (e.defer || e.defer === ""), Fr = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Ir = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Lr = (e, t) => {
	let n = e && e.to;
	return y(n) ? t ? t(n) : null : n;
}, Rr = {
	name: "Teleport",
	__isTeleport: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		let { mc: u, pc: d, pbc: f, o: { insert: p, querySelector: m, createText: h, createComment: g, parentNode: _ } } = l, v = Nr(t.props), { dynamicChildren: y } = t, b = (e, t, n) => {
			e.shapeFlag & 16 && u(e.children, t, n, i, a, o, s, c);
		}, x = (e = t) => {
			let n = Nr(e.props), r = e.target = Lr(e.props, m), a = Ur(r, e, h, p);
			r && (o !== "svg" && Fr(r) ? o = "svg" : o !== "mathml" && Ir(r) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(r), n || (b(e, r, a), Hr(e, !1)));
		}, S = (e) => {
			let t = () => {
				Ar.get(e) === t && (Ar.delete(e), Nr(e.props) && (b(e, _(e.el) || n, e.anchor), Hr(e, !0)), x(e));
			};
			Ar.set(e, t), F(t, a);
		};
		if (e == null) {
			let e = t.el = h(""), i = t.anchor = h("");
			if (p(e, n, r), p(i, n, r), Pr(t.props) || a && a.pendingBranch) {
				S(t);
				return;
			}
			v && (b(t, n, i), Hr(t, !0)), x();
		} else {
			t.el = e.el;
			let r = t.anchor = e.anchor, u = Ar.get(e);
			if (u) {
				u.flags |= 8, Ar.delete(e), S(t);
				return;
			}
			t.targetStart = e.targetStart;
			let p = t.target = e.target, h = t.targetAnchor = e.targetAnchor, g = Nr(e.props), _ = g ? n : p, b = g ? r : h;
			if (o === "svg" || Fr(p) ? o = "svg" : (o === "mathml" || Ir(p)) && (o = "mathml"), y ? (f(e.dynamicChildren, y, _, i, a, o, s), Ro(e, t, !0)) : c || d(e, t, _, b, i, a, o, s, !1), v) g ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : zr(t, n, r, l, 1);
			else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
				let e = t.target = Lr(t.props, m);
				e && zr(t, e, null, l, 0);
			} else g && zr(t, p, h, l, 1);
			Hr(t, v);
		}
	},
	remove(e, t, n, { um: r, o: { remove: i } }, a) {
		let { shapeFlag: o, children: s, anchor: c, targetStart: l, targetAnchor: u, target: d, props: f } = e, p = a || !Nr(f), m = Ar.get(e);
		if (m && (m.flags |= 8, Ar.delete(e)), d && (i(l), i(u)), a && i(c), !m && o & 16) for (let e = 0; e < s.length; e++) {
			let i = s[e];
			r(i, t, n, p, !!i.dynamicChildren);
		}
	},
	move: zr,
	hydrate: Br
};
function zr(e, t, n, { o: { insert: r }, m: i }, a = 2) {
	a === 0 && r(e.targetAnchor, t, n);
	let { el: o, anchor: s, shapeFlag: c, children: l, props: u } = e, d = a === 2;
	if (d && r(o, t, n), !Ar.has(e) && (!d || Nr(u)) && c & 16) for (let e = 0; e < l.length; e++) i(l[e], t, n, 2);
	d && r(s, t, n);
}
function Br(e, t, n, r, i, a, { o: { nextSibling: o, parentNode: s, querySelector: c, insert: l, createText: u } }, d) {
	function f(e, n) {
		let r = n;
		for (; r;) {
			if (r && r.nodeType === 8) {
				if (r.data === "teleport start anchor") t.targetStart = r;
				else if (r.data === "teleport anchor") {
					t.targetAnchor = r, e._lpa = t.targetAnchor && o(t.targetAnchor);
					break;
				}
			}
			r = o(r);
		}
	}
	function p(e, t) {
		t.anchor = d(o(e), t, s(e), n, r, i, a);
	}
	let m = t.target = Lr(t.props, c), h = Nr(t.props);
	if (m) {
		let c = m._lpa || m.firstChild;
		t.shapeFlag & 16 && (h ? (p(e, t), f(m, c), t.targetAnchor || Ur(m, t, u, l, s(e) === m ? e : null)) : (t.anchor = o(e), f(m, c), t.targetAnchor || Ur(m, t, u, l), d(c && o(c), t, m, n, r, i, a))), Hr(t, h);
	} else h && t.shapeFlag & 16 && (p(e, t), t.targetStart = e, t.targetAnchor = o(e));
	return t.anchor && o(t.anchor);
}
var Vr = Rr;
function Hr(e, t) {
	let n = e.ctx;
	if (n && n.ut) {
		let r, i;
		for (t ? (r = e.el, i = e.anchor) : (r = e.targetStart, i = e.targetAnchor); r && r !== i;) r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid), r = r.nextSibling;
		n.ut();
	}
}
function Ur(e, t, n, r, i = null) {
	let a = t.targetStart = n(""), o = t.targetAnchor = n("");
	return a[jr] = o, e && (r(a, e, i), r(o, e, i)), o;
}
var Wr = /* @__PURE__ */ Symbol("_leaveCb"), Gr = /* @__PURE__ */ Symbol("_enterCb");
function Kr() {
	let e = {
		isMounted: !1,
		isLeaving: !1,
		isUnmounting: !1,
		leavingVNodes: /* @__PURE__ */ new Map()
	};
	return Ki(() => {
		e.isMounted = !0;
	}), Yi(() => {
		e.isUnmounting = !0;
	}), e;
}
var qr = [Function, Array], Jr = {
	mode: String,
	appear: Boolean,
	persisted: Boolean,
	onBeforeEnter: qr,
	onEnter: qr,
	onAfterEnter: qr,
	onEnterCancelled: qr,
	onBeforeLeave: qr,
	onLeave: qr,
	onAfterLeave: qr,
	onLeaveCancelled: qr,
	onBeforeAppear: qr,
	onAppear: qr,
	onAfterAppear: qr,
	onAppearCancelled: qr
}, Yr = (e) => {
	let t = e.subTree;
	return t.component ? Yr(t.component) : t;
}, Xr = {
	name: "BaseTransition",
	props: Jr,
	setup(e, { slots: t }) {
		let n = Ps(), r = Kr();
		return () => {
			let i = t.default && ii(t.default(), !0), a = i && i.length ? Zr(i) : n.subTree ? ws() : void 0;
			if (!a) return;
			let o = /* @__PURE__ */ j(e), { mode: s } = o;
			if (r.isLeaving) return ti(a);
			let c = ni(a);
			if (!c) return ti(a);
			let l = ei(c, o, r, n, (e) => l = e);
			c.type !== L && ri(c, l);
			let u = n.subTree && ni(n.subTree);
			if (u && u.type !== L && !ms(u, c) && Yr(n).type !== L) {
				let e = ei(u, o, r, n);
				if (ri(u, e), s === "out-in" && c.type !== L) return r.isLeaving = !0, e.afterLeave = () => {
					r.isLeaving = !1, n.job.flags & 8 || n.update(), delete e.afterLeave, u = void 0;
				}, ti(a);
				s === "in-out" && c.type !== L ? e.delayLeave = (e, t, n) => {
					let i = $r(r, u);
					i[String(u.key)] = u, e[Wr] = () => {
						t(), e[Wr] = void 0, delete l.delayedLeave, u = void 0;
					}, l.delayedLeave = () => {
						n(), delete l.delayedLeave, u = void 0;
					};
				} : u = void 0;
			} else u &&= void 0;
			return a;
		};
	}
};
function Zr(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== L) {
			t = n;
			break;
		}
	}
	return t;
}
var Qr = Xr;
function $r(e, t) {
	let { leavingVNodes: n } = e, r = n.get(t.type);
	return r || (r = /* @__PURE__ */ Object.create(null), n.set(t.type, r)), r;
}
function ei(e, t, n, r, i) {
	let { appear: a, mode: o, persisted: s = !1, onBeforeEnter: c, onEnter: l, onAfterEnter: u, onEnterCancelled: d, onBeforeLeave: f, onLeave: m, onAfterLeave: h, onLeaveCancelled: g, onBeforeAppear: _, onAppear: v, onAfterAppear: y, onAppearCancelled: b } = t, x = String(e.key), S = $r(n, e), C = (e, t) => {
		e && Hn(e, r, 9, t);
	}, w = (e, t) => {
		let n = t[1];
		C(e, t), p(e) ? e.every((e) => e.length <= 1) && n() : e.length <= 1 && n();
	}, ee = {
		mode: o,
		persisted: s,
		beforeEnter(t) {
			let r = c;
			if (!n.isMounted) if (a) r = _ || c;
			else return;
			t[Wr] && t[Wr](!0);
			let i = S[x];
			i && ms(e, i) && i.el[Wr] && i.el[Wr](), C(r, [t]);
		},
		enter(t) {
			if (S[x] === e) return;
			let r = l, i = u, o = d;
			if (!n.isMounted) if (a) r = v || l, i = y || u, o = b || d;
			else return;
			let s = !1;
			t[Gr] = (e) => {
				s || (s = !0, C(e ? o : i, [t]), ee.delayedLeave && ee.delayedLeave(), t[Gr] = void 0);
			};
			let c = t[Gr].bind(null, !1);
			r ? w(r, [t, c]) : c();
		},
		leave(t, r) {
			let i = String(e.key);
			if (t[Gr] && t[Gr](!0), n.isUnmounting) return r();
			C(f, [t]);
			let a = !1;
			t[Wr] = (n) => {
				a || (a = !0, r(), C(n ? g : h, [t]), t[Wr] = void 0, S[i] === e && delete S[i]);
			};
			let o = t[Wr].bind(null, !1);
			S[i] = e, m ? w(m, [t, o]) : o();
		},
		clone(e) {
			let a = ei(e, t, n, r, i);
			return i && i(a), a;
		}
	};
	return ee;
}
function ti(e) {
	if (Pi(e)) return e = xs(e), e.children = null, e;
}
function ni(e) {
	if (!Pi(e)) return Mr(e.type) && e.children ? Zr(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && v(n.default)) return n.default();
	}
}
function ri(e, t) {
	e.shapeFlag & 6 && e.component ? (e.transition = t, ri(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function ii(e, t = !1, n) {
	let r = [], i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a], s = n == null ? o.key : String(n) + String(o.key == null ? a : o.key);
		o.type === I ? (o.patchFlag & 128 && i++, r = r.concat(ii(o.children, t, s))) : (t || o.type !== L) && r.push(s == null ? o : xs(o, { key: s }));
	}
	if (i > 1) for (let e = 0; e < r.length; e++) r[e].patchFlag = -2;
	return r;
}
// @__NO_SIDE_EFFECTS__
function ai(e, t) {
	return v(e) ? /* @__PURE__ */ l({ name: e.name }, t, { setup: e }) : e;
}
function oi() {
	let e = Ps();
	return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function si(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function ci(e) {
	let t = Ps(), n = /* @__PURE__ */ ln(null);
	if (t) {
		let i = t.refs === r ? t.refs = {} : t.refs;
		Object.defineProperty(i, e, {
			enumerable: !0,
			get: () => n.value,
			set: (e) => n.value = e
		});
	}
	return n;
}
function li(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var ui = /* @__PURE__ */ new WeakMap();
function di(e, t, n, i, a = !1) {
	if (p(e)) {
		e.forEach((e, r) => di(e, t && (p(t) ? t[r] : t), n, i, a));
		return;
	}
	if (ji(i) && !a) {
		i.shapeFlag & 512 && i.type.__asyncResolved && i.component.subTree.component && di(e, t, n, i.component.subTree);
		return;
	}
	let s = i.shapeFlag & 4 ? Zs(i.component) : i.el, c = a ? null : s, { i: l, r: d } = e, m = t && t.r, h = l.refs === r ? l.refs = {} : l.refs, g = l.setupState, _ = /* @__PURE__ */ j(g), b = g === r ? o : (e) => li(h, e) ? !1 : f(_, e), x = (e, t) => !(t && li(h, t));
	if (m != null && m !== d) {
		if (fi(t), y(m)) h[m] = null, b(m) && (g[m] = null);
		else if (/* @__PURE__ */ M(m)) {
			let e = t;
			x(m, e.k) && (m.value = null), e.k && (h[e.k] = null);
		}
	}
	if (v(d)) Vn(d, l, 12, [c, h]);
	else {
		let t = y(d), r = /* @__PURE__ */ M(d);
		if (t || r) {
			let i = () => {
				if (e.f) {
					let n = t ? b(d) ? g[d] : h[d] : x(d) || !e.k ? d.value : h[e.k];
					if (a) p(n) && u(n, s);
					else if (p(n)) n.includes(s) || n.push(s);
					else if (t) h[d] = [s], b(d) && (g[d] = h[d]);
					else {
						let t = [s];
						x(d, e.k) && (d.value = t), e.k && (h[e.k] = t);
					}
				} else t ? (h[d] = c, b(d) && (g[d] = c)) : r && (x(d, e.k) && (d.value = c), e.k && (h[e.k] = c));
			};
			if (c) {
				let t = () => {
					i(), ui.delete(e);
				};
				t.id = -1, ui.set(e, t), F(t, n);
			} else fi(e), i();
		}
	}
}
function fi(e) {
	let t = ui.get(e);
	t && (t.flags |= 8, ui.delete(e));
}
var pi = !1, mi = () => {
	pi ||= (console.error("Hydration completed but contains mismatches."), !0);
}, hi = (e) => e.namespaceURI.includes("svg") && e.tagName !== "foreignObject", gi = (e) => e.namespaceURI.includes("MathML"), _i = (e) => {
	if (e.nodeType === 1) {
		if (hi(e)) return "svg";
		if (gi(e)) return "mathml";
	}
}, vi = (e) => e.nodeType === 8;
function yi(e) {
	let { mt: t, p: n, o: { patchProp: r, createText: i, nextSibling: a, parentNode: o, remove: c, insert: l, createComment: u } } = e, d = (e, t) => {
		if (!t.hasChildNodes()) {
			n(null, e, t), ir(), t._vnode = e;
			return;
		}
		f(t.firstChild, e, null, null, null), ir(), t._vnode = e;
	}, f = (n, r, s, c, u, d = !1) => {
		d ||= !!r.dynamicChildren;
		let b = vi(n) && n.data === "[", x = () => g(n, r, s, c, u, b), { type: S, ref: C, shapeFlag: w, patchFlag: ee } = r, te = n.nodeType;
		r.el = n, ee === -2 && (d = !1, r.dynamicChildren = null);
		let T = null;
		switch (S) {
			case ns:
				te === 3 ? (n.data !== r.children && (mi(), n.data = r.children), T = a(n)) : r.children === "" ? (l(r.el = i(""), o(n), n), T = n) : T = x();
				break;
			case L:
				y(n) ? (T = a(n), v(r.el = n.content.firstChild, n, s)) : T = te !== 8 || b ? x() : a(n);
				break;
			case rs:
				if (b && (n = a(n), te = n.nodeType), te === 1 || te === 3) {
					T = n;
					let e = !r.children.length;
					for (let t = 0; t < r.staticCount; t++) e && (r.children += T.nodeType === 1 ? T.outerHTML : T.data), t === r.staticCount - 1 && (r.anchor = T), T = a(T);
					return b ? a(T) : T;
				} else x();
				break;
			case I:
				T = b ? h(n, r, s, c, u, d) : x();
				break;
			default: if (w & 1) T = (te !== 1 || r.type.toLowerCase() !== n.tagName.toLowerCase()) && !y(n) ? x() : p(n, r, s, c, u, d);
			else if (w & 6) {
				r.slotScopeIds = u;
				let e = o(n);
				if (T = b ? _(n) : vi(n) && n.data === "teleport start" ? _(n, n.data, "teleport end") : a(n), t(r, e, null, s, c, _i(e), d), ji(r) && !r.type.__asyncResolved) {
					let t;
					b ? (t = R(I), t.anchor = T ? T.previousSibling : e.lastChild) : t = n.nodeType === 3 ? Ss("") : R("div"), t.el = n, r.component.subTree = t;
				}
			} else w & 64 ? T = te === 8 ? r.type.hydrate(n, r, s, c, u, d, e, m) : x() : w & 128 && (T = r.type.hydrate(n, r, s, c, _i(o(n)), u, d, e, f));
		}
		return C != null && di(C, null, c, r), T;
	}, p = (e, t, n, i, a, o) => {
		o ||= !!t.dynamicChildren;
		let { type: l, props: u, patchFlag: d, shapeFlag: f, dirs: p, transition: h } = t, g = l === "input" || l === "option";
		if (g || d !== -1) {
			p && _r(t, null, n, "created");
			let l = !1;
			if (y(e)) {
				l = Lo(null, h) && n && n.vnode.props && n.vnode.props.appear;
				let r = e.content.firstChild;
				if (l) {
					let e = r.getAttribute("class");
					e && (r.$cls = e), h.beforeEnter(r);
				}
				v(r, e, n), t.el = e = r;
			}
			if (f & 16 && !(u && (u.innerHTML || u.textContent))) {
				let r = m(e.firstChild, t, e, n, i, a, o);
				for (r && !Si(e, 1) && mi(); r;) {
					let e = r;
					r = r.nextSibling, c(e);
				}
			} else if (f & 8) {
				let n = t.children;
				n[0] === "\n" && (e.tagName === "PRE" || e.tagName === "TEXTAREA") && (n = n.slice(1));
				let { textContent: r } = e;
				r !== n && r !== n.replace(/\r\n|\r/g, "\n") && (Si(e, 0) || mi(), e.textContent = t.children);
			}
			if (u) {
				if (g || !o || d & 48) {
					let t = e.tagName.includes("-");
					for (let i in u) (g && (i.endsWith("value") || i === "indeterminate") || s(i) && !ne(i) || i[0] === "." || t && !ne(i)) && r(e, i, null, u[i], void 0, n);
				} else if (u.onClick) r(e, "onClick", null, u.onClick, void 0, n);
				else if (d & 4 && /* @__PURE__ */ tn(u.style)) for (let e in u.style) u.style[e];
			}
			let _;
			(_ = u && u.onVnodeBeforeMount) && ks(_, n, t), p && _r(t, null, n, "beforeMount"), ((_ = u && u.onVnodeMounted) || p || l) && $o(() => {
				_ && ks(_, n, t), l && h.enter(e), p && _r(t, null, n, "mounted");
			}, i);
		}
		return e.nextSibling;
	}, m = (e, t, r, o, s, c, u) => {
		u ||= !!t.dynamicChildren;
		let d = t.children, p = d.length, m = !1;
		for (let t = 0; t < p; t++) {
			let h = u ? d[t] : d[t] = Ts(d[t]), g = h.type === ns;
			e ? (g && !u && t + 1 < p && Ts(d[t + 1]).type === ns && (l(i(e.data.slice(h.children.length)), r, a(e)), e.data = h.children), e = f(e, h, o, s, c, u)) : g && !h.children ? l(h.el = i(""), r) : (m || (m = !0, Si(r, 1) || mi()), n(null, h, r, null, o, s, _i(r), c));
		}
		return e;
	}, h = (e, t, n, r, i, s) => {
		let { slotScopeIds: c } = t;
		c && (i = i ? i.concat(c) : c);
		let d = o(e), f = m(a(e), t, d, n, r, i, s);
		return f && vi(f) && f.data === "]" ? a(t.anchor = f) : (mi(), l(t.anchor = u("]"), d, f), f);
	}, g = (e, t, r, i, s, l) => {
		if (Si(e.parentElement, 1) || mi(), t.el = null, l) {
			let t = _(e);
			for (;;) {
				let n = a(e);
				if (n && n !== t) c(n);
				else break;
			}
		}
		let u = a(e), d = o(e);
		return c(e), n(null, t, d, u, r, i, _i(d), s), r && (r.vnode.el = t.el, po(r, t.el)), u;
	}, _ = (e, t = "[", n = "]") => {
		let r = 0;
		for (; e;) if (e = a(e), e && vi(e) && (e.data === t && r++, e.data === n)) {
			if (r === 0) return a(e);
			r--;
		}
		return e;
	}, v = (e, t, n) => {
		let r = t.parentNode;
		r && r.replaceChild(e, t);
		let i = n;
		for (; i;) i.vnode.el === t && (i.vnode.el = i.subTree.el = e), i = i.parent;
	}, y = (e) => e.nodeType === 1 && e.tagName === "TEMPLATE";
	return [d, f];
}
var bi = "data-allow-mismatch", xi = {
	0: "text",
	1: "children",
	2: "class",
	3: "style",
	4: "attribute"
};
function Si(e, t) {
	if (t === 0 || t === 1) for (; e && !e.hasAttribute(bi);) e = e.parentElement;
	let n = e && e.getAttribute(bi);
	if (n == null) return !1;
	if (n === "") return !0;
	{
		let e = n.split(",");
		return t === 0 && e.includes("children") ? !0 : e.includes(xi[t]);
	}
}
var Ci = pe().requestIdleCallback || ((e) => setTimeout(e, 1)), wi = pe().cancelIdleCallback || ((e) => clearTimeout(e)), Ti = (e = 1e4) => (t) => {
	let n = Ci(t, { timeout: e });
	return () => wi(n);
};
function Ei(e) {
	let { top: t, left: n, bottom: r, right: i } = e.getBoundingClientRect(), { innerHeight: a, innerWidth: o } = window;
	return (t > 0 && t < a || r > 0 && r < a) && (n > 0 && n < o || i > 0 && i < o);
}
var Di = (e) => (t, n) => {
	let r = new IntersectionObserver((e) => {
		for (let n of e) if (n.isIntersecting) {
			r.disconnect(), t();
			break;
		}
	}, e);
	return n((e) => {
		if (e instanceof Element) {
			if (Ei(e)) return t(), r.disconnect(), !1;
			r.observe(e);
		}
	}), () => r.disconnect();
}, Oi = (e) => (t) => {
	if (e) {
		let n = matchMedia(e);
		if (n.matches) t();
		else return n.addEventListener("change", t, { once: !0 }), () => n.removeEventListener("change", t);
	}
}, ki = (e = []) => (t, n) => {
	y(e) && (e = [e]);
	let r = !1, i = (e) => {
		r || (r = !0, a(), t(), e.target.dispatchEvent(new e.constructor(e.type, e)));
	}, a = () => {
		n((t) => {
			for (let n of e) t.removeEventListener(n, i);
		});
	};
	return n((t) => {
		for (let n of e) t.addEventListener(n, i, { once: !0 });
	}), a;
};
function Ai(e, t) {
	if (vi(e) && e.data === "[") {
		let n = 1, r = e.nextSibling;
		for (; r;) {
			if (r.nodeType === 1) {
				if (t(r) === !1) break;
			} else if (vi(r)) if (r.data === "]") {
				if (--n === 0) break;
			} else r.data === "[" && n++;
			r = r.nextSibling;
		}
	} else t(e);
}
var ji = (e) => !!e.type.__asyncLoader;
// @__NO_SIDE_EFFECTS__
function Mi(e) {
	v(e) && (e = { loader: e });
	let { loader: t, loadingComponent: n, errorComponent: r, delay: i = 200, hydrate: a, timeout: o, suspensible: s = !0, onError: c } = e, l = null, u, d = 0, f = () => (d++, l = null, p()), p = () => {
		let e;
		return l || (e = l = t().catch((e) => {
			if (e = e instanceof Error ? e : Error(String(e)), c) return new Promise((t, n) => {
				c(e, () => t(f()), () => n(e), d + 1);
			});
			throw e;
		}).then((t) => e !== l && l ? l : (t && (t.__esModule || t[Symbol.toStringTag] === "Module") && (t = t.default), u = t, t)));
	};
	return /* @__PURE__ */ ai({
		name: "AsyncComponentWrapper",
		__asyncLoader: p,
		__asyncHydrate(e, t, n) {
			let r = !1;
			(t.bu ||= []).push(() => r = !0);
			let i = () => {
				r || n();
			}, o = a ? () => {
				let n = a(i, (t) => Ai(e, t));
				n && (t.bum ||= []).push(n);
			} : i;
			u ? o() : p().then(() => !t.isUnmounted && o());
		},
		get __asyncResolved() {
			return u;
		},
		setup() {
			let e = Ns;
			if (si(e), u) return () => Ni(u, e);
			let t = (t) => {
				l = null, Un(t, e, 13, !r);
			};
			if (s && e.suspense || Bs) return p().then((t) => () => Ni(t, e)).catch((e) => (t(e), () => r ? R(r, { error: e }) : null));
			let a = /* @__PURE__ */ N(!1), c = /* @__PURE__ */ N(), d = /* @__PURE__ */ N(!!i), f, m;
			return Xi(() => {
				f != null && clearTimeout(f), m != null && clearTimeout(m);
			}), i && (m = setTimeout(() => {
				e.isUnmounted || (d.value = !1);
			}, i)), o != null && (f = setTimeout(() => {
				if (!e.isUnmounted && !a.value && !c.value) {
					let e = /* @__PURE__ */ Error(`Async component timed out after ${o}ms.`);
					t(e), c.value = e;
				}
			}, o)), p().then(() => {
				e.isUnmounted || (a.value = !0, e.parent && Pi(e.parent.vnode) && e.parent.update());
			}).catch((n) => {
				if (e.isUnmounted) {
					l = null;
					return;
				}
				t(n), c.value = n;
			}), () => {
				if (a.value && u) return Ni(u, e);
				if (c.value && r) return R(r, { error: c.value });
				if (n && !d.value) return Ni(n, e);
			};
		}
	});
}
function Ni(e, t) {
	let { ref: n, props: r, children: i, ce: a } = t.vnode, o = R(e, r, i);
	return o.ref = n, o.ce = a, delete t.vnode.ce, o;
}
var Pi = (e) => e.type.__isKeepAlive, Fi = {
	name: "KeepAlive",
	__isKeepAlive: !0,
	props: {
		include: [
			String,
			RegExp,
			Array
		],
		exclude: [
			String,
			RegExp,
			Array
		],
		max: [String, Number]
	},
	setup(e, { slots: t }) {
		let n = Ps(), r = n.ctx;
		if (!r.renderer) return () => {
			let e = t.default && t.default();
			return e && e.length === 1 ? e[0] : e;
		};
		let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), o = null, s = n.suspense, { renderer: { p: c, m: l, um: u, o: { createElement: d } } } = r, f = d("div");
		r.activate = (e, t, n, r, i) => {
			let a = e.component;
			l(e, t, n, 0, s), c(a.vnode, e, t, n, a, s, r, e.slotScopeIds, i), F(() => {
				a.isDeactivated = !1, a.a && ce(a.a);
				let t = e.props && e.props.onVnodeMounted;
				t && ks(t, a.parent, e);
			}, s);
		}, r.deactivate = (e) => {
			let t = e.component;
			Vo(t.m), Vo(t.a), l(e, f, null, 1, s), F(() => {
				t.da && ce(t.da);
				let n = e.props && e.props.onVnodeUnmounted;
				n && ks(n, t.parent, e), t.isDeactivated = !0;
			}, s);
		};
		function p(e) {
			Vi(e), u(e, n, s, !0);
		}
		function m(e) {
			i.forEach((t, n) => {
				let r = Qs(ji(t) ? t.type.__asyncResolved || {} : t.type);
				r && !e(r) && h(n);
			});
		}
		function h(e) {
			let t = i.get(e);
			t && (!o || !ms(t, o)) ? p(t) : o && Vi(o), i.delete(e), a.delete(e);
		}
		Er(() => [e.include, e.exclude], ([e, t]) => {
			e && m((t) => Ii(e, t)), t && m((e) => !Ii(t, e));
		}, {
			flush: "post",
			deep: !0
		});
		let g = null, _ = () => {
			g != null && (Uo(n.subTree.type) ? F(() => {
				i.set(g, Hi(n.subTree));
			}, n.subTree.suspense) : i.set(g, Hi(n.subTree)));
		};
		return Ki(_), Ji(_), Yi(() => {
			i.forEach((e) => {
				let { subTree: t, suspense: r } = n, i = Hi(t);
				if (e.type === i.type && e.key === i.key) {
					Vi(i);
					let e = i.component.da;
					e && F(e, r);
					return;
				}
				p(e);
			});
		}), () => {
			if (g = null, !t.default) return o = null;
			let n = t.default(), r = n[0];
			if (n.length > 1) return o = null, n;
			if (!ps(r) || !(r.shapeFlag & 4) && !(r.shapeFlag & 128)) return o = null, r;
			let s = Hi(r);
			if (s.type === L) return o = null, s;
			let c = s.type, l = Qs(ji(s) ? s.type.__asyncResolved || {} : c), { include: u, exclude: d, max: f } = e;
			if (u && (!l || !Ii(u, l)) || d && l && Ii(d, l)) return s.shapeFlag &= -257, o = s, r;
			let p = s.key == null ? c : s.key, m = i.get(p);
			return s.el && (s = xs(s), r.shapeFlag & 128 && (r.ssContent = s)), g = p, m ? (s.el = m.el, s.component = m.component, s.transition && ri(s, s.transition), s.shapeFlag |= 512, a.delete(p), a.add(p)) : (a.add(p), f && a.size > parseInt(f, 10) && h(a.values().next().value)), s.shapeFlag |= 256, o = s, Uo(r.type) ? r : s;
		};
	}
};
function Ii(e, t) {
	return p(e) ? e.some((e) => Ii(e, t)) : y(e) ? e.split(",").includes(t) : _(e) ? (e.lastIndex = 0, e.test(t)) : !1;
}
function Li(e, t) {
	zi(e, "a", t);
}
function Ri(e, t) {
	zi(e, "da", t);
}
function zi(e, t, n = Ns) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (Ui(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) Pi(e.parent.vnode) && Bi(r, t, n, e), e = e.parent;
	}
}
function Bi(e, t, n, r) {
	let i = Ui(t, e, r, !0);
	Xi(() => {
		u(r[t], i);
	}, n);
}
function Vi(e) {
	e.shapeFlag &= -257, e.shapeFlag &= -513;
}
function Hi(e) {
	return e.shapeFlag & 128 ? e.ssContent : e;
}
function Ui(e, t, n = Ns, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			tt();
			let i = Ls(n), a = Hn(t, n, e, r);
			return i(), nt(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Wi = (e) => (t, n = Ns) => {
	(!Bs || e === "sp") && Ui(e, (...e) => t(...e), n);
}, Gi = Wi("bm"), Ki = Wi("m"), qi = Wi("bu"), Ji = Wi("u"), Yi = Wi("bum"), Xi = Wi("um"), Zi = Wi("sp"), Qi = Wi("rtg"), $i = Wi("rtc");
function ea(e, t = Ns) {
	Ui("ec", e, t);
}
var ta = "components", na = "directives";
function ra(e, t) {
	return sa(ta, e, !0, t) || e;
}
var ia = /* @__PURE__ */ Symbol.for("v-ndc");
function aa(e) {
	return y(e) ? sa(ta, e, !1) || e : e || ia;
}
function oa(e) {
	return sa(na, e);
}
function sa(e, t, n = !0, r = !1) {
	let i = P || Ns;
	if (i) {
		let n = i.type;
		if (e === ta) {
			let e = Qs(n, !1);
			if (e && (e === t || e === E(t) || e === se(E(t)))) return n;
		}
		let a = ca(i[e] || n[e], t) || ca(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function ca(e, t) {
	return e && (e[t] || e[E(t)] || e[se(E(t))]);
}
function la(e, t, n, r) {
	let i, a = n && n[r], o = p(e);
	if (o || y(e)) {
		let n = o && /* @__PURE__ */ tn(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ rn(e), s = /* @__PURE__ */ nn(e), e = gt(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? cn(sn(e[n])) : sn(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		i = Array(e);
		for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
	} else if (x(e)) if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
	else {
		let n = Object.keys(e);
		i = Array(n.length);
		for (let r = 0, o = n.length; r < o; r++) {
			let o = n[r];
			i[r] = t(e[o], o, r, a && a[r]);
		}
	}
	else i = [];
	return n && (n[r] = i), i;
}
function ua(e, t) {
	for (let n = 0; n < t.length; n++) {
		let r = t[n];
		if (p(r)) for (let t = 0; t < r.length; t++) e[r[t].name] = r[t].fn;
		else r && (e[r.name] = r.key ? (...e) => {
			let t = r.fn(...e);
			return t && (t.key = r.key), t;
		} : r.fn);
	}
	return e;
}
function da(e, t, n = {}, r, i) {
	if (P.ce || P.parent && ji(P.parent) && P.parent.ce) {
		let e = Object.keys(n).length > 0;
		return t !== "default" && (n.name = t), os(), fs(I, null, [R("slot", n, r && r())], e ? -2 : 64);
	}
	let a = e[t];
	a && a._c && (a._d = !1), os();
	let o = a && fa(a(n)), s = n.key || o && o.key, c = fs(I, { key: (s && !b(s) ? s : `_${t}`) + (!o && r ? "_fb" : "") }, o || (r ? r() : []), o && e._ === 1 ? 64 : -2);
	return !i && c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), a && a._c && (a._d = !0), c;
}
function fa(e) {
	return e.some((e) => ps(e) ? !(e.type === L || e.type === I && !fa(e.children)) : !0) ? e : null;
}
function pa(e, t) {
	let n = {};
	for (let r in e) n[t && /[A-Z]/.test(r) ? `on:${r}` : D(r)] = e[r];
	return n;
}
var ma = (e) => e ? zs(e) ? Zs(e) : ma(e.parent) : null, ha = /* @__PURE__ */ l(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => ma(e.parent),
	$root: (e) => ma(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => za(e),
	$forceUpdate: (e) => e.f ||= () => {
		er(e.update);
	},
	$nextTick: (e) => e.n ||= Qn.bind(e.proxy),
	$watch: (e) => Or.bind(e)
}), ga = (e, t) => e !== r && !e.__isScriptSetup && f(e, t), _a = {
	get({ _: e }, t) {
		if (t === "__v_skip") return !0;
		let { ctx: n, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (t[0] !== "$") {
			let e = s[t];
			if (e !== void 0) switch (e) {
				case 1: return i[t];
				case 2: return a[t];
				case 4: return n[t];
				case 3: return o[t];
			}
			else if (ga(i, t)) return s[t] = 1, i[t];
			else if (a !== r && f(a, t)) return s[t] = 2, a[t];
			else if (f(o, t)) return s[t] = 3, o[t];
			else if (n !== r && f(n, t)) return s[t] = 4, n[t];
			else Pa && (s[t] = 0);
		}
		let u = ha[t], d, p;
		if (u) return t === "$attrs" && ft(e.attrs, "get", ""), u(e);
		if ((d = c.__cssModules) && (d = d[t])) return d;
		if (n !== r && f(n, t)) return s[t] = 4, n[t];
		if (p = l.config.globalProperties, f(p, t)) return p[t];
	},
	set({ _: e }, t, n) {
		let { data: i, setupState: a, ctx: o } = e;
		return ga(a, t) ? (a[t] = n, !0) : i !== r && f(i, t) ? (i[t] = n, !0) : f(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(n[c] || e !== r && c[0] !== "$" && f(e, c) || ga(t, c) || f(o, c) || f(i, c) || f(ha, c) || f(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? f(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
}, va = /* @__PURE__ */ l({}, _a, {
	get(e, t) {
		if (t !== Symbol.unscopables) return _a.get(e, t, e);
	},
	has(e, t) {
		return t[0] !== "_" && !me(t);
	}
});
function ya() {
	return null;
}
function ba() {
	return null;
}
function xa(e) {}
function Sa(e) {}
function Ca() {
	return null;
}
function wa() {}
function Ta(e, t) {
	return null;
}
function Ea() {
	return Oa("useSlots").slots;
}
function Da() {
	return Oa("useAttrs").attrs;
}
function Oa(e) {
	let t = Ps();
	return t.setupContext ||= Xs(t);
}
function ka(e) {
	return p(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function Aa(e, t) {
	let n = ka(e);
	for (let e in t) {
		if (e.startsWith("__skip")) continue;
		let r = n[e];
		r ? p(r) || v(r) ? r = n[e] = {
			type: r,
			default: t[e]
		} : r.default = t[e] : r === null && (r = n[e] = { default: t[e] }), r && t[`__skip_${e}`] && (r.skipFactory = !0);
	}
	return n;
}
function ja(e, t) {
	return !e || !t ? e || t : p(e) && p(t) ? e.concat(t) : l({}, ka(e), ka(t));
}
function Ma(e, t) {
	let n = {};
	for (let r in e) t.includes(r) || Object.defineProperty(n, r, {
		enumerable: !0,
		get: () => e[r]
	});
	return n;
}
function Na(e) {
	let t = Ps(), n = Bs, r = e();
	Rs(), n && Is(!1);
	let i = () => {
		Ls(t), n && Is(!0);
	}, a = () => {
		Ps() !== t && t.scope.off(), Rs(), n && Is(!1);
	};
	return S(r) && (r = r.catch((e) => {
		throw i(), Promise.resolve().then(() => Promise.resolve().then(a)), e;
	})), [r, () => {
		i(), Promise.resolve().then(a);
	}];
}
var Pa = !0;
function Fa(e) {
	let t = za(e), n = e.proxy, r = e.ctx;
	Pa = !1, t.beforeCreate && La(t.beforeCreate, e, "bc");
	let { data: i, computed: o, methods: s, watch: c, provide: l, inject: u, created: d, beforeMount: f, mounted: m, beforeUpdate: h, updated: g, activated: _, deactivated: y, beforeDestroy: b, beforeUnmount: S, destroyed: C, unmounted: w, render: ee, renderTracked: te, renderTriggered: T, errorCaptured: ne, serverPrefetch: re, expose: ie, inheritAttrs: E, components: ae, directives: oe, filters: se } = t;
	if (u && Ia(u, r, null), s) for (let e in s) {
		let t = s[e];
		v(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		x(t) && (e.data = /* @__PURE__ */ Xt(t));
	}
	if (Pa = !0, o) for (let e in o) {
		let t = o[e], i = ec({
			get: v(t) ? t.bind(n, n) : v(t.get) ? t.get.bind(n, n) : a,
			set: !v(t) && v(t.set) ? t.set.bind(n) : a
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (c) for (let e in c) Ra(c[e], r, n, e);
	if (l) {
		let e = v(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			vr(t, e[t]);
		});
	}
	d && La(d, e, "c");
	function D(e, t) {
		p(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (D(Gi, f), D(Ki, m), D(qi, h), D(Ji, g), D(Li, _), D(Ri, y), D(ea, ne), D($i, te), D(Qi, T), D(Yi, S), D(Xi, w), D(Zi, re), p(ie)) if (ie.length) {
		let t = e.exposed ||= {};
		ie.forEach((e) => {
			Object.defineProperty(t, e, {
				get: () => n[e],
				set: (t) => n[e] = t,
				enumerable: !0
			});
		});
	} else e.exposed ||= {};
	ee && e.render === a && (e.render = ee), E != null && (e.inheritAttrs = E), ae && (e.components = ae), oe && (e.directives = oe), re && si(e);
}
function Ia(e, t, n = a) {
	p(e) && (e = Wa(e));
	for (let n in e) {
		let r = e[n], i;
		i = x(r) ? "default" in r ? yr(r.from || n, r.default, !0) : yr(r.from || n) : yr(r), /* @__PURE__ */ M(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function La(e, t, n) {
	Hn(p(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Ra(e, t, n, r) {
	let i = r.includes(".") ? kr(n, r) : () => n[r];
	if (y(e)) {
		let n = t[e];
		v(n) && Er(i, n);
	} else if (v(e)) Er(i, e.bind(n));
	else if (x(e)) if (p(e)) e.forEach((e) => Ra(e, t, n, r));
	else {
		let r = v(e.handler) ? e.handler.bind(n) : t[e.handler];
		v(r) && Er(i, r, e);
	}
}
function za(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Ba(c, e, o, !0)), Ba(c, t, o)), x(t) && a.set(t, c), c;
}
function Ba(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Ba(e, a, n, !0), i && i.forEach((t) => Ba(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = Va[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var Va = {
	data: Ha,
	props: qa,
	emits: qa,
	methods: Ka,
	computed: Ka,
	beforeCreate: Ga,
	created: Ga,
	beforeMount: Ga,
	mounted: Ga,
	beforeUpdate: Ga,
	updated: Ga,
	beforeDestroy: Ga,
	beforeUnmount: Ga,
	destroyed: Ga,
	unmounted: Ga,
	activated: Ga,
	deactivated: Ga,
	errorCaptured: Ga,
	serverPrefetch: Ga,
	components: Ka,
	directives: Ka,
	watch: Ja,
	provide: Ha,
	inject: Ua
};
function Ha(e, t) {
	return t ? e ? function() {
		return l(v(e) ? e.call(this, this) : e, v(t) ? t.call(this, this) : t);
	} : t : e;
}
function Ua(e, t) {
	return Ka(Wa(e), Wa(t));
}
function Wa(e) {
	if (p(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function Ga(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function Ka(e, t) {
	return e ? l(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function qa(e, t) {
	return e ? p(e) && p(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : l(/* @__PURE__ */ Object.create(null), ka(e), ka(t ?? {})) : t;
}
function Ja(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = l(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = Ga(e[r], t[r]);
	return n;
}
function Ya() {
	return {
		app: null,
		config: {
			isNativeTag: o,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var Xa = 0;
function Za(e, t) {
	return function(n, r = null) {
		v(n) || (n = l({}, n)), r != null && !x(r) && (r = null);
		let i = Ya(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: Xa++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: ac,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && v(e.install) ? (a.add(e), e.install(c, ...t)) : v(e) && (a.add(e), e(c, ...t))), c;
			},
			mixin(e) {
				return i.mixins.includes(e) || i.mixins.push(e), c;
			},
			component(e, t) {
				return t ? (i.components[e] = t, c) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, c) : i.directives[e];
			},
			mount(a, o, l) {
				if (!s) {
					let u = c._ceVNode || R(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, Zs(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (Hn(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = Qa;
				Qa = c;
				try {
					return e();
				} finally {
					Qa = t;
				}
			}
		};
		return c;
	};
}
var Qa = null;
function $a(e, t, n = r) {
	let i = Ps(), a = E(t), o = oe(t), s = eo(e, a), c = vn((s, c) => {
		let l, u = r, d;
		return Tr(() => {
			let t = e[a];
			O(l, t) && (l = t, c());
		}), {
			get() {
				return s(), n.get ? n.get(l) : l;
			},
			set(e) {
				let s = n.set ? n.set(e) : e;
				if (!O(s, l) && !(u !== r && O(e, u))) return;
				let f = i.vnode.props, p = !!(f && (t in f || a in f || o in f) && (`onUpdate:${t}` in f || `onUpdate:${a}` in f || `onUpdate:${o}` in f));
				p || (l = e, c()), i.emit(`update:${t}`, s), O(e, u) && (O(e, s) && !O(s, d) || p && u !== r && !O(s, l)) && c(), u = e, d = s;
			}
		};
	});
	return c[Symbol.iterator] = () => {
		let e = 0;
		return { next() {
			return e < 2 ? {
				value: e++ ? s || r : c,
				done: !1
			} : { done: !0 };
		} };
	}, c;
}
var eo = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${E(t)}Modifiers`] || e[`${oe(t)}Modifiers`];
function to(e, t, ...n) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || r, a = n, o = t.startsWith("update:"), s = o && eo(i, t.slice(7));
	s && (s.trim && (a = n.map((e) => y(e) ? e.trim() : e)), s.number && (a = n.map(ue)));
	let c, l = i[c = D(t)] || i[c = D(E(t))];
	!l && o && (l = i[c = D(oe(t))]), l && Hn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, Hn(u, e, 6, a);
	}
}
var no = /* @__PURE__ */ new WeakMap();
function ro(e, t, n = !1) {
	let r = n ? no : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!v(e)) {
		let r = (e) => {
			let n = ro(e, t, !0);
			n && (s = !0, l(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (x(e) && r.set(e, null), null) : (p(a) ? a.forEach((e) => o[e] = null) : l(o, a), x(e) && r.set(e, o), o);
}
function io(e, t) {
	return !e || !s(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), f(e, t[0].toLowerCase() + t.slice(1)) || f(e, oe(t)) || f(e, t));
}
function ao(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = dr(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = Ts(u.call(t, e, d, f, m, p, h)), y = s;
		} else {
			let e = t;
			v = Ts(e.length > 1 ? e(f, {
				attrs: s,
				slots: o,
				emit: l
			}) : e(f, null)), y = t.props ? s : so(s);
		}
	} catch (t) {
		is.length = 0, Un(t, e, 1), v = R(L);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(c) && (y = co(y, a)), b = xs(b, y, !1, !0));
	}
	return n.dirs && (b = xs(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && ri(b, n.transition), v = b, dr(_), v;
}
function oo(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (ps(r)) {
			if (r.type !== L || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var so = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || s(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, co = (e, t) => {
	let n = {};
	for (let r in e) (!c(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
	return n;
};
function lo(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? uo(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (fo(o, r, n) && !io(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? o ? uo(r, o, l) : !0 : !!o;
	return !1;
}
function uo(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (fo(t, e, a) && !io(n, a)) return !0;
	}
	return !1;
}
function fo(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && x(r) && x(i) ? !Ee(r, i) : r !== i;
}
function po({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var mo = {}, ho = () => Object.create(mo), go = (e) => Object.getPrototypeOf(e) === mo;
function _o(e, t, n, r = !1) {
	let i = {}, a = ho();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), yo(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	n ? e.props = r ? i : /* @__PURE__ */ Zt(i) : e.type.props ? e.props = i : e.props = a, e.attrs = a;
}
function vo(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ j(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (io(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) if (f(a, o)) u !== a[o] && (a[o] = u, l = !0);
				else {
					let t = E(o);
					i[t] = bo(c, s, t, u, e, !1);
				}
				else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		yo(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) (!t || !f(t, a) && ((r = oe(a)) === a || !f(t, r))) && (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = bo(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) (!t || !f(t, e)) && (delete a[e], l = !0);
	}
	l && pt(e.attrs, "set", "");
}
function yo(e, t, n, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (t) for (let r in t) {
		if (ne(r)) continue;
		let l = t[r], u;
		a && f(a, u = E(r)) ? !o || !o.includes(u) ? n[u] = l : (c ||= {})[u] = l : io(e.emitsOptions, r) || (!(r in i) || l !== i[r]) && (i[r] = l, s = !0);
	}
	if (o) {
		let t = /* @__PURE__ */ j(n), i = c || r;
		for (let r = 0; r < o.length; r++) {
			let s = o[r];
			n[s] = bo(a, t, s, i[s], e, !f(i, s));
		}
	}
	return s;
}
function bo(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = f(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && v(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Ls(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === oe(n)) && (r = !0));
	}
	return r;
}
var xo = /* @__PURE__ */ new WeakMap();
function So(e, t, n = !1) {
	let a = n ? xo : t.propsCache, o = a.get(e);
	if (o) return o;
	let s = e.props, c = {}, u = [], d = !1;
	if (!v(e)) {
		let r = (e) => {
			d = !0;
			let [n, r] = So(e, t, !0);
			l(c, n), r && u.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!s && !d) return x(e) && a.set(e, i), i;
	if (p(s)) for (let e = 0; e < s.length; e++) {
		let t = E(s[e]);
		Co(t) && (c[t] = r);
	}
	else if (s) for (let e in s) {
		let t = E(e);
		if (Co(t)) {
			let n = s[e], r = c[t] = p(n) || v(n) ? { type: n } : l({}, n), i = r.type, a = !1, o = !0;
			if (p(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = v(t) && t.name;
				if (n === "Boolean") {
					a = !0;
					break;
				} else n === "String" && (o = !1);
			}
			else a = v(i) && i.name === "Boolean";
			r[0] = a, r[1] = o, (a || f(r, "default")) && u.push(t);
		}
	}
	let m = [c, u];
	return x(e) && a.set(e, m), m;
}
function Co(e) {
	return e[0] !== "$" && !ne(e);
}
var wo = (e) => e === "_" || e === "_ctx" || e === "$stable", To = (e) => p(e) ? e.map(Ts) : [Ts(e)], Eo = (e, t, n) => {
	if (t._n) return t;
	let r = hr((...e) => To(t(...e)), n);
	return r._c = !1, r;
}, Do = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (wo(n)) continue;
		let i = e[n];
		if (v(i)) t[n] = Eo(n, i, r);
		else if (i != null) {
			let e = To(i);
			t[n] = () => e;
		}
	}
}, Oo = (e, t) => {
	let n = To(t);
	e.slots.default = () => n;
}, ko = (e, t, n) => {
	for (let r in t) (n || !wo(r)) && (e[r] = t[r]);
}, Ao = (e, t, n) => {
	let r = e.slots = ho();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (ko(r, t, n), n && le(r, "_", e, !0)) : Do(t, r);
	} else t && Oo(e, t);
}, jo = (e, t, n) => {
	let { vnode: i, slots: a } = e, o = !0, s = r;
	if (i.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? o = !1 : ko(a, t, n) : (o = !t.$stable, Do(t, a)), s = t;
	} else t && (Oo(e, t), s = { default: 1 });
	if (o) for (let e in a) !wo(e) && s[e] == null && delete a[e];
}, F = $o;
function Mo(e) {
	return Po(e);
}
function No(e) {
	return Po(e, yi);
}
function Po(e, t) {
	let n = pe();
	n.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = a, insertStaticContent: _ } = e, v = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !ms(e, t) && (r = be(e), he(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case ns:
				y(e, t, n, r);
				break;
			case L:
				b(e, t, n, r);
				break;
			case rs:
				e ?? x(t, n, r, o);
				break;
			case I:
				ae(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? w(e, t, n, r, i, a, o, s, c) : d & 6 ? oe(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, Ce);
		}
		u != null && i ? di(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && di(e.ref, null, a, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, S = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, C = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, w = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) ee(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), re(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, ee = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && T(e.children, d, null, r, i, Fo(e, a), s, u), _ && _r(e, null, r, "created"), te(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !ne(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && ks(f, r, e);
		}
		_ && _r(e, null, r, "beforeMount");
		let v = Lo(i, g);
		v && g.beforeEnter(d), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && F(() => {
			try {
				f && ks(f, r, e), v && g.enter(d), _ && _r(e, null, r, "mounted");
			} finally {}
		}, i);
	}, te = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Uo(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				te(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, T = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) v(null, e[l] = s ? Es(e[l]) : Ts(e[l]), t, n, r, i, a, o, s);
	}, re = (e, t, n, i, a, o, s) => {
		let l = t.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = t;
		u |= e.patchFlag & 16;
		let m = e.props || r, h = t.props || r, g;
		if (n && Io(n, !1), (g = h.onVnodeBeforeUpdate) && ks(g, n, t, e), f && _r(t, e, n, "beforeUpdate"), n && Io(n, !0), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? ie(e.dynamicChildren, d, l, n, i, Fo(t, a), o) : s || ue(e, t, l, null, n, i, Fo(t, a), o, !1), u > 0) {
			if (u & 16) E(l, m, h, n, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], i = m[r], o = h[r];
					(o !== i || r === "value") && c(l, r, i, o, a, n);
				}
			}
			u & 1 && e.children !== t.children && p(l, t.children);
		} else !s && d == null && E(l, m, h, n, a);
		((g = h.onVnodeUpdated) || f) && F(() => {
			g && ks(g, n, t, e), f && _r(t, e, n, "updated");
		}, i);
	}, ie = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s];
			v(c, l, c.el && (c.type === I || !ms(c, l) || c.shapeFlag & 198) ? m(c.el) : n, null, r, i, a, o, !0);
		}
	}, E = (e, t, n, i, a) => {
		if (t !== n) {
			if (t !== r) for (let r in t) !ne(r) && !(r in n) && c(e, r, t[r], null, a, i);
			for (let r in n) {
				if (ne(r)) continue;
				let o = n[r], s = t[r];
				o !== s && r !== "value" && c(e, r, s, o, a, i);
			}
			"value" in n && c(e, "value", t.value, n.value, a);
		}
	}, ae = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), T(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (ie(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && Ro(e, t, !0)) : ue(e, t, n, f, i, a, s, c, l);
	}, oe = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : se(t, n, r, i, a, o, c) : D(e, t, c);
	}, se = (e, t, n, r, i, a, o) => {
		let s = e.component = Ms(e, r, i);
		if (Pi(e) && (s.ctx.renderer = Ce), Vs(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, O, o), !e.el) {
				let r = s.subTree = R(L);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else O(s, e, t, n, i, a, o);
	}, D = (e, t, n) => {
		let r = t.component = e.component;
		if (lo(e, t, n)) if (r.asyncDep && !r.asyncResolved) {
			le(r, t, n);
			return;
		} else r.next = t, r.update();
		else t.el = e.el, r.vnode = t;
	}, O = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Bo(e);
					if (n) {
						t && (t.el = c.el, le(e, t, o)), n.asyncDep.then(() => {
							F(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				Io(e, !1), t ? (t.el = c.el, le(e, t, o)) : t = c, n && ce(n), (d = t.props && t.props.onVnodeBeforeUpdate) && ks(d, s, t, c), Io(e, !0);
				let f = ao(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), be(p), e, i, a), t.el = f.el, u === null && po(e, f.el), r && F(r, i), (d = t.props && t.props.onVnodeUpdated) && F(() => ks(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = ji(t);
				if (Io(e, !1), l && ce(l), !m && (o = c && c.onVnodeBeforeMount) && ks(o, d, t), Io(e, !0), s && Te) {
					let t = () => {
						e.subTree = ao(e), Te(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = ao(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && F(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					F(() => ks(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && ji(d.vnode) && d.vnode.shapeFlag & 256) && e.a && F(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Re(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => er(u), Io(e, !0), l();
	}, le = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, vo(e, t.props, r, n), jo(e, t.children, n), tt(), rr(e), nt();
	}, ue = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				fe(l, d, n, r, i, a, o, s, c);
				return;
			} else if (f & 256) {
				de(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && ye(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? fe(l, d, n, r, i, a, o, s, c) : ye(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && T(d, n, r, i, a, o, s, c));
	}, de = (e, t, n, r, a, o, s, c, l) => {
		e ||= i, t ||= i;
		let u = e.length, d = t.length, f = Math.min(u, d), p;
		for (p = 0; p < f; p++) {
			let r = t[p] = l ? Es(t[p]) : Ts(t[p]);
			v(e[p], r, n, null, a, o, s, c, l);
		}
		u > d ? ye(e, a, o, !0, !1, f) : T(t, n, r, a, o, s, c, l, f);
	}, fe = (e, t, n, r, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let r = e[u], i = t[u] = l ? Es(t[u]) : Ts(t[u]);
			if (ms(r, i)) v(r, i, n, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let r = e[f], i = t[p] = l ? Es(t[p]) : Ts(t[p]);
			if (ms(r, i)) v(r, i, n, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, i = e < d ? t[e].el : r;
				for (; u <= p;) v(null, t[u] = l ? Es(t[u]) : Ts(t[u]), n, i, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) he(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? Es(t[u]) : Ts(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let r = e[u];
				if (y >= b) {
					he(r, a, o, !0);
					continue;
				}
				let i;
				if (r.key != null) i = g.get(r.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && ms(r, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? he(r, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(r, t[i], n, null, a, o, s, c, l), y++);
			}
			let w = x ? zo(C) : i;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, i = t[e], f = t[e + 1], p = e + 1 < d ? f.el || Ho(f) : r;
				C[u] === 0 ? v(null, i, n, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? me(i, n, p, 2) : _--);
			}
		}
	}, me = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) {
			me(e.component.subTree, t, n, r);
			return;
		}
		if (d & 128) {
			e.suspense.move(t, n, r);
			return;
		}
		if (d & 64) {
			c.move(e, t, n, Ce);
			return;
		}
		if (c === I) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) me(u[e], t, n, r);
			o(e.anchor, t, n);
			return;
		}
		if (c === rs) {
			S(e, t, n);
			return;
		}
		if (r !== 2 && d & 1 && l) if (r === 0) l.persisted && !a[Wr] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), F(() => l.enter(a), i));
		else {
			let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
				e.ctx.isUnmounted ? s(a) : o(a, t, n);
			}, d = () => {
				let e = a._isLeaving || !!a[Wr];
				a._isLeaving && a[Wr](!0), l.persisted && !e ? u() : r(a, () => {
					u(), c && c();
				});
			};
			i ? i(a, u, d) : d();
		}
		else o(a, t, n);
	}, he = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if (d === -2 && (i = !1), s != null && (tt(), di(s, null, n, e, !0), nt()), p != null && (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !ji(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && ks(_, t, e), u & 6) ve(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && _r(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, Ce, r) : l && !l.hasOnce && (a !== I || d > 0 && d & 64) ? ye(l, t, n, !1, !0) : (a === I && d & 384 || !i && u & 16) && ye(c, t, n), r && ge(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && F(() => {
			_ && ks(_, t, e), h && _r(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, ge = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e;
		if (t === I) {
			_e(n, r);
			return;
		}
		if (t === rs) {
			C(e);
			return;
		}
		let a = () => {
			s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (e.shapeFlag & 1 && i && !i.persisted) {
			let { leave: t, delayLeave: r } = i, o = () => t(n, a);
			r ? r(e.el, a, o) : o();
		} else a();
	}, _e = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, ve = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Vo(c), Vo(l), r && ce(r), i.stop(), a && (a.flags |= 8, he(o, e, t, n)), s && F(s, t), F(() => {
			e.isUnmounted = !0;
		}, t);
	}, ye = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) he(e[o], t, n, r, i);
	}, be = (e) => {
		if (e.shapeFlag & 6) return be(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[jr];
		return n ? h(n) : t;
	}, xe = !1, Se = (e, t, n) => {
		let r;
		e == null ? t._vnode && (he(t._vnode, null, null, !0), r = t._vnode.component) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e, xe ||= (xe = !0, rr(r), ir(), !1);
	}, Ce = {
		p: v,
		um: he,
		m: me,
		r: ge,
		mt: se,
		mc: T,
		pc: ue,
		pbc: ie,
		n: be,
		o: e
	}, we, Te;
	return t && ([we, Te] = t(Ce)), {
		render: Se,
		hydrate: we,
		createApp: Za(Se, we)
	};
}
function Fo({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Io({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Lo(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ro(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (p(r) && p(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Es(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Ro(t, a)), a.type === ns && (a.patchFlag === -1 && (a = i[e] = Es(a)), a.el = t.el), a.type === L && !a.el && (a.el = t.el);
	}
}
function zo(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function Bo(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Bo(t);
}
function Vo(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Ho(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? Ho(t.subTree) : null;
}
var Uo = (e) => e.__isSuspense, Wo = 0, Go = {
	name: "Suspense",
	__isSuspense: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		if (e == null) qo(t, n, r, i, a, o, s, c, l);
		else {
			if (a && a.deps > 0 && !e.suspense.isInFallback) {
				t.suspense = e.suspense, t.suspense.vnode = t, t.el = e.el;
				return;
			}
			Jo(e, t, n, r, i, o, s, c, l);
		}
	},
	hydrate: Xo,
	normalize: Zo
};
function Ko(e, t) {
	let n = e.props && e.props[t];
	v(n) && n();
}
function qo(e, t, n, r, i, a, o, s, c) {
	let { p: l, o: { createElement: u } } = c, d = u("div"), f = e.suspense = Yo(e, i, r, t, d, n, a, o, s, c);
	l(null, f.pendingBranch = e.ssContent, d, null, r, f, a, o), f.deps > 0 ? (Ko(e, "onPending"), Ko(e, "onFallback"), l(null, e.ssFallback, t, n, r, null, a, o), es(f, e.ssFallback)) : f.resolve(!1, !0);
}
function Jo(e, t, n, r, i, a, o, s, { p: c, um: l, o: { createElement: u } }) {
	let d = t.suspense = e.suspense;
	d.vnode = t, t.el = e.el;
	let f = t.ssContent, p = t.ssFallback, { activeBranch: m, pendingBranch: h, isInFallback: g, isHydrating: _ } = d;
	if (h) d.pendingBranch = f, ms(h, f) ? (c(h, f, d.hiddenContainer, null, i, d, a, o, s), d.deps <= 0 ? d.resolve() : g && (_ || (c(m, p, n, r, i, null, a, o, s), es(d, p)))) : (d.pendingId = Wo++, _ ? (d.isHydrating = !1, d.activeBranch = h) : l(h, i, d), d.deps = 0, d.effects.length = 0, d.hiddenContainer = u("div"), g ? (c(null, f, d.hiddenContainer, null, i, d, a, o, s), d.deps <= 0 ? d.resolve() : (c(m, p, n, r, i, null, a, o, s), es(d, p))) : m && ms(m, f) ? (c(m, f, n, r, i, d, a, o, s), d.resolve(!0)) : (c(null, f, d.hiddenContainer, null, i, d, a, o, s), d.deps <= 0 && d.resolve()));
	else if (m && ms(m, f)) c(m, f, n, r, i, d, a, o, s), es(d, f);
	else if (Ko(t, "onPending"), d.pendingBranch = f, f.shapeFlag & 512 ? d.pendingId = f.component.suspenseId : d.pendingId = Wo++, c(null, f, d.hiddenContainer, null, i, d, a, o, s), d.deps <= 0) d.resolve();
	else {
		let { timeout: e, pendingId: t } = d;
		e > 0 ? setTimeout(() => {
			d.pendingId === t && d.fallback(p);
		}, e) : e === 0 && d.fallback(p);
	}
}
function Yo(e, t, n, r, i, a, o, s, c, l, u = !1) {
	let { p: d, m: f, um: p, n: m, o: { parentNode: h, remove: g } } = l, _, v = ts(e);
	v && t && t.pendingBranch && (_ = t.pendingId, t.deps++);
	let y = e.props ? de(e.props.timeout) : void 0, b = a, x = {
		vnode: e,
		parent: t,
		parentComponent: n,
		namespace: o,
		container: r,
		hiddenContainer: i,
		deps: 0,
		pendingId: Wo++,
		timeout: typeof y == "number" ? y : -1,
		activeBranch: null,
		isFallbackMountPending: !1,
		pendingBranch: null,
		isInFallback: !u,
		isHydrating: u,
		isUnmounted: !1,
		effects: [],
		resolve(e = !1, n = !1) {
			let { vnode: r, activeBranch: i, pendingBranch: o, pendingId: s, effects: c, parentComponent: l, container: u, isInFallback: d } = x, g = !1;
			if (x.isHydrating) x.isHydrating = !1;
			else if (!e) {
				g = i && o.transition && o.transition.mode === "out-in";
				let e = !1;
				g && (i.transition.afterLeave = () => {
					s === x.pendingId && (f(o, u, a === b && !e ? m(i) : a, 0), nr(c), d && r.ssFallback && (r.ssFallback.el = null));
				}), i && !x.isFallbackMountPending && (h(i.el) === u && (a = m(i), e = !0), p(i, l, x, !0), !g && d && r.ssFallback && F(() => r.ssFallback.el = null, x)), g || f(o, u, a, 0);
			}
			x.isFallbackMountPending = !1, es(x, o), x.pendingBranch = null, x.isInFallback = !1;
			let y = x.parent, S = !1;
			for (; y;) {
				if (y.pendingBranch) {
					y.effects.push(...c), S = !0;
					break;
				}
				y = y.parent;
			}
			!S && !g && nr(c), x.effects = [], v && t && t.pendingBranch && _ === t.pendingId && (t.deps--, t.deps === 0 && !n && t.resolve()), Ko(r, "onResolve");
		},
		fallback(e) {
			if (!x.pendingBranch) return;
			let { vnode: t, activeBranch: n, parentComponent: r, container: i, namespace: a } = x;
			Ko(t, "onFallback");
			let o = m(n), l = () => {
				x.isFallbackMountPending = !1, x.isInFallback && (d(null, e, i, o, r, null, a, s, c), es(x, e));
			}, u = e.transition && e.transition.mode === "out-in";
			u && (x.isFallbackMountPending = !0, n.transition.afterLeave = l), x.isInFallback = !0, p(n, r, null, !0), u || l();
		},
		move(e, t, n) {
			x.activeBranch && f(x.activeBranch, e, t, n), x.container = e;
		},
		next() {
			return x.activeBranch && m(x.activeBranch);
		},
		registerDep(e, t, n) {
			let r = !!x.pendingBranch;
			r && x.deps++;
			let i = e.vnode.el;
			e.asyncDep.catch((t) => {
				Un(t, e, 0);
			}).then((a) => {
				if (e.isUnmounted || x.isUnmounted || x.pendingId !== e.suspenseId) return;
				Rs(), e.asyncResolved = !0;
				let { vnode: s } = e;
				Us(e, a, !1), i && (s.el = i);
				let c = !i && e.subTree.el;
				t(e, s, h(i || e.subTree.el), i ? null : m(e.subTree), x, o, n), c && (s.placeholder = null, g(c)), po(e, s.el), r && --x.deps === 0 && x.resolve();
			});
		},
		unmount(e, t) {
			x.isUnmounted = !0, x.activeBranch && p(x.activeBranch, n, e, t), x.pendingBranch && p(x.pendingBranch, n, e, t);
		}
	};
	return x;
}
function Xo(e, t, n, r, i, a, o, s, c) {
	let l = t.suspense = Yo(t, r, n, e.parentNode, document.createElement("div"), null, i, a, o, s, !0), u = c(e, l.pendingBranch = t.ssContent, n, l, a, o);
	return l.deps === 0 && l.resolve(!1, !0), u;
}
function Zo(e) {
	let { shapeFlag: t, children: n } = e, r = t & 32;
	e.ssContent = Qo(r ? n.default : n), e.ssFallback = r ? Qo(n.fallback) : R(L);
}
function Qo(e) {
	let t;
	if (v(e)) {
		let n = cs && e._c;
		n && (e._d = !1, os()), e = e(), n && (e._d = !0, t = as, ss());
	}
	return p(e) && (e = oo(e)), e = Ts(e), t && !e.dynamicChildren && (e.dynamicChildren = t.filter((t) => t !== e)), e;
}
function $o(e, t) {
	t && t.pendingBranch ? p(e) ? t.effects.push(...e) : t.effects.push(e) : nr(e);
}
function es(e, t) {
	e.activeBranch = t;
	let { vnode: n, parentComponent: r } = e, i = t.el;
	for (; !i && t.component;) t = t.component.subTree, i = t.el;
	n.el = i, r && r.subTree === n && (r.vnode.el = i, po(r, i));
}
function ts(e) {
	let t = e.props && e.props.suspensible;
	return t != null && t !== !1;
}
var I = /* @__PURE__ */ Symbol.for("v-fgt"), ns = /* @__PURE__ */ Symbol.for("v-txt"), L = /* @__PURE__ */ Symbol.for("v-cmt"), rs = /* @__PURE__ */ Symbol.for("v-stc"), is = [], as = null;
function os(e = !1) {
	is.push(as = e ? null : []);
}
function ss() {
	is.pop(), as = is[is.length - 1] || null;
}
var cs = 1;
function ls(e, t = !1) {
	cs += e, e < 0 && as && t && (as.hasOnce = !0);
}
function us(e) {
	return e.dynamicChildren = cs > 0 ? as || i : null, ss(), cs > 0 && as && as.push(e), e;
}
function ds(e, t, n, r, i, a) {
	return us(vs(e, t, n, r, i, a, !0));
}
function fs(e, t, n, r, i) {
	return us(R(e, t, n, r, i, !0));
}
function ps(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function ms(e, t) {
	return e.type === t.type && e.key === t.key;
}
function hs(e) {}
var gs = ({ key: e }) => e ?? null, _s = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : y(e) || /* @__PURE__ */ M(e) || v(e) ? {
	i: P,
	r: e,
	k: t,
	f: !!n
} : e);
function vs(e, t = null, n = null, r = 0, i = null, a = e === I ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && gs(t),
		ref: t && _s(t),
		scopeId: ur,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: P
	};
	return s ? (Ds(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= y(n) ? 8 : 16), cs > 0 && !o && as && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && as.push(c), c;
}
var R = ys;
function ys(e, t = null, n = null, r = 0, i = null, a = !1) {
	if ((!e || e === ia) && (e = L), ps(e)) {
		let r = xs(e, t, !0);
		return n && Ds(r, n), cs > 0 && !a && as && (r.shapeFlag & 6 ? as[as.indexOf(e)] = r : as.push(r)), r.patchFlag = -2, r;
	}
	if ($s(e) && (e = e.__vccOpts), t) {
		t = bs(t);
		let { class: e, style: n } = t;
		e && !y(e) && (t.class = be(e)), x(n) && (/* @__PURE__ */ an(n) && !p(n) && (n = l({}, n)), t.style = he(n));
	}
	let o = y(e) ? 1 : Uo(e) ? 128 : Mr(e) ? 64 : x(e) ? 4 : v(e) ? 2 : 0;
	return vs(e, t, n, r, i, o, a, !0);
}
function bs(e) {
	return e ? /* @__PURE__ */ an(e) || go(e) ? l({}, e) : e : null;
}
function xs(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Os(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && gs(l),
		ref: t && t.ref ? n && a ? p(a) ? a.concat(_s(t)) : [a, _s(t)] : _s(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== I ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && xs(e.ssContent),
		ssFallback: e.ssFallback && xs(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce
	};
	return c && r && ri(u, c.clone(u)), u;
}
function Ss(e = " ", t = 0) {
	return R(ns, null, e, t);
}
function Cs(e, t) {
	let n = R(rs, null, e);
	return n.staticCount = t, n;
}
function ws(e = "", t = !1) {
	return t ? (os(), fs(L, null, e)) : R(L, null, e);
}
function Ts(e) {
	return e == null || typeof e == "boolean" ? R(L) : p(e) ? R(I, null, e.slice()) : ps(e) ? Es(e) : R(ns, null, String(e));
}
function Es(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : xs(e);
}
function Ds(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (p(t)) n = 16;
	else if (typeof t == "object") if (r & 65) {
		let n = t.default;
		n && (n._c && (n._d = !1), Ds(e, n()), n._c && (n._d = !0));
		return;
	} else {
		n = 32;
		let r = t._;
		!r && !go(t) ? t._ctx = P : r === 3 && P && (P.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
	}
	else v(t) ? (t = {
		default: t,
		_ctx: P
	}, n = 32) : (t = String(t), r & 64 ? (n = 16, t = [Ss(t)]) : n = 8);
	e.children = t, e.shapeFlag |= n;
}
function Os(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = be([t.class, r.class]));
		else if (e === "style") t.style = he([t.style, r.style]);
		else if (s(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(p(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !c(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function ks(e, t, n, r = null) {
	Hn(e, t, 7, [n, r]);
}
var As = Ya(), js = 0;
function Ms(e, t, n) {
	let i = e.type, a = (t ? t.appContext : e.appContext) || As, o = {
		uid: js++,
		vnode: e,
		type: i,
		parent: t,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new Ne(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: t ? t.provides : Object.create(a.provides),
		ids: t ? t.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: So(i, a),
		emitsOptions: ro(i, a),
		emit: null,
		emitted: null,
		propsDefaults: r,
		inheritAttrs: i.inheritAttrs,
		ctx: r,
		data: r,
		props: r,
		attrs: r,
		slots: r,
		refs: r,
		setupState: r,
		setupContext: null,
		suspense: n,
		suspenseId: n ? n.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = to.bind(null, o), e.ce && e.ce(o), o;
}
var Ns = null, Ps = () => Ns || P, Fs, Is;
{
	let e = pe(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Fs = t("__VUE_INSTANCE_SETTERS__", (e) => Ns = e), Is = t("__VUE_SSR_SETTERS__", (e) => Bs = e);
}
var Ls = (e) => {
	let t = Ns;
	return Fs(e), e.scope.on(), () => {
		e.scope.off(), Fs(t);
	};
}, Rs = () => {
	Ns && Ns.scope.off(), Fs(null);
};
function zs(e) {
	return e.vnode.shapeFlag & 4;
}
var Bs = !1;
function Vs(e, t = !1, n = !1) {
	t && Is(t);
	let { props: r, children: i } = e.vnode, a = zs(e);
	_o(e, r, a, t), Ao(e, i, n || t);
	let o = a ? Hs(e, t) : void 0;
	return t && Is(!1), o;
}
function Hs(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, _a);
	let { setup: r } = n;
	if (r) {
		tt();
		let n = e.setupContext = r.length > 1 ? Xs(e) : null, i = Ls(e), a = Vn(r, e, 0, [e.props, n]), o = S(a);
		if (nt(), i(), (o || e.sp) && !ji(e) && si(e), o) {
			if (a.then(Rs, Rs), t) return a.then((n) => {
				Us(e, n, t);
			}).catch((t) => {
				Un(t, e, 0);
			});
			e.asyncDep = a;
		} else Us(e, a, t);
	} else Js(e, t);
}
function Us(e, t, n) {
	v(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : x(t) && (e.setupState = gn(t)), Js(e, n);
}
var Ws, Gs;
function Ks(e) {
	Ws = e, Gs = (e) => {
		e.render._rc && (e.withProxy = new Proxy(e.ctx, va));
	};
}
var qs = () => !Ws;
function Js(e, t, n) {
	let r = e.type;
	if (!e.render) {
		if (!t && Ws && !r.render) {
			let t = r.template || za(e).template;
			if (t) {
				let { isCustomElement: n, compilerOptions: i } = e.appContext.config, { delimiters: a, compilerOptions: o } = r, s = l(l({
					isCustomElement: n,
					delimiters: a
				}, i), o);
				r.render = Ws(t, s);
			}
		}
		e.render = r.render || a, Gs && Gs(e);
	}
	{
		let t = Ls(e);
		tt();
		try {
			Fa(e);
		} finally {
			nt(), t();
		}
	}
}
var Ys = { get(e, t) {
	return ft(e, "get", ""), e[t];
} };
function Xs(e) {
	return {
		attrs: new Proxy(e.attrs, Ys),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Zs(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(gn(on(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in ha) return ha[n](e);
		},
		has(e, t) {
			return t in e || t in ha;
		}
	}) : e.proxy;
}
function Qs(e, t = !0) {
	return v(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function $s(e) {
	return v(e) && "__vccOpts" in e;
}
var ec = (e, t) => /* @__PURE__ */ Tn(e, t, Bs);
function tc(e, t, n) {
	try {
		ls(-1);
		let r = arguments.length;
		return r === 2 ? x(t) && !p(t) ? ps(t) ? R(e, null, [t]) : R(e, t) : R(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && ps(n) && (n = [n]), R(e, t, n));
	} finally {
		ls(1);
	}
}
function nc() {
	return;
	function e(t, n, r) {
		let i = t[r];
		if (p(i) && i.includes(n) || x(i) && n in i || t.extends && e(t.extends, n, r) || t.mixins && t.mixins.some((t) => e(t, n, r))) return !0;
	}
}
function rc(e, t, n, r) {
	let i = n[r];
	if (i && ic(i, e)) return i;
	let a = t();
	return a.memo = e.slice(), a.cacheIndex = r, n[r] = a;
}
function ic(e, t) {
	let n = e.memo;
	if (n.length != t.length) return !1;
	for (let e = 0; e < n.length; e++) if (O(n[e], t[e])) return !1;
	return cs > 0 && as && as.push(e), !0;
}
var ac = "3.5.38", oc = a, sc = Bn, cc = sr, lc = lr, uc = {
	createComponentInstance: Ms,
	setupComponent: Vs,
	renderComponentRoot: ao,
	setCurrentRenderingInstance: dr,
	isVNode: ps,
	normalizeVNode: Ts,
	getComponentPublicInstance: Zs,
	ensureValidVNode: fa,
	pushWarningContext: In,
	popWarningContext: Ln
}, dc = void 0, fc = typeof window < "u" && window.trustedTypes;
if (fc) try {
	dc = /* @__PURE__ */ fc.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var pc = dc ? (e) => dc.createHTML(e) : (e) => e, mc = "http://www.w3.org/2000/svg", hc = "http://www.w3.org/1998/Math/MathML", gc = typeof document < "u" ? document : null, _c = gc && /* @__PURE__ */ gc.createElement("template"), vc = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? gc.createElementNS(mc, e) : t === "mathml" ? gc.createElementNS(hc, e) : n ? gc.createElement(e, { is: n }) : gc.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => gc.createTextNode(e),
	createComment: (e) => gc.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => gc.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), !(i === a || !(i = i.nextSibling)););
		else {
			_c.innerHTML = pc(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = _c.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, yc = "transition", bc = "animation", xc = /* @__PURE__ */ Symbol("_vtc"), Sc = {
	name: String,
	type: String,
	css: {
		type: Boolean,
		default: !0
	},
	duration: [
		String,
		Number,
		Object
	],
	enterFromClass: String,
	enterActiveClass: String,
	enterToClass: String,
	appearFromClass: String,
	appearActiveClass: String,
	appearToClass: String,
	leaveFromClass: String,
	leaveActiveClass: String,
	leaveToClass: String
}, Cc = /* @__PURE__ */ l({}, Jr, Sc), wc = /* @__PURE__ */ ((e) => (e.displayName = "Transition", e.props = Cc, e))((e, { slots: t }) => tc(Qr, Dc(e), t)), Tc = (e, t = []) => {
	p(e) ? e.forEach((e) => e(...t)) : e && e(...t);
}, Ec = (e) => e ? p(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function Dc(e) {
	let t = {};
	for (let n in e) n in Sc || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: n = "v", type: r, duration: i, enterFromClass: a = `${n}-enter-from`, enterActiveClass: o = `${n}-enter-active`, enterToClass: s = `${n}-enter-to`, appearFromClass: c = a, appearActiveClass: u = o, appearToClass: d = s, leaveFromClass: f = `${n}-leave-from`, leaveActiveClass: p = `${n}-leave-active`, leaveToClass: m = `${n}-leave-to` } = e, h = Oc(i), g = h && h[0], _ = h && h[1], { onBeforeEnter: v, onEnter: y, onEnterCancelled: b, onLeave: x, onLeaveCancelled: S, onBeforeAppear: C = v, onAppear: w = y, onAppearCancelled: ee = b } = t, te = (e, t, n, r) => {
		e._enterCancelled = r, jc(e, t ? d : s), jc(e, t ? u : o), n && n();
	}, T = (e, t) => {
		e._isLeaving = !1, jc(e, f), jc(e, m), jc(e, p), t && t();
	}, ne = (e) => (t, n) => {
		let i = e ? w : y, o = () => te(t, e, n);
		Tc(i, [t, o]), Mc(() => {
			jc(t, e ? c : a), Ac(t, e ? d : s), Ec(i) || Pc(t, r, g, o);
		});
	};
	return l(t, {
		onBeforeEnter(e) {
			Tc(v, [e]), Ac(e, a), Ac(e, o);
		},
		onBeforeAppear(e) {
			Tc(C, [e]), Ac(e, c), Ac(e, u);
		},
		onEnter: ne(!1),
		onAppear: ne(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => T(e, t);
			Ac(e, f), e._enterCancelled ? (Ac(e, p), Rc(e)) : (Rc(e), Ac(e, p)), Mc(() => {
				e._isLeaving && (jc(e, f), Ac(e, m), Ec(x) || Pc(e, r, _, n));
			}), Tc(x, [e, n]);
		},
		onEnterCancelled(e) {
			te(e, !1, void 0, !0), Tc(b, [e]);
		},
		onAppearCancelled(e) {
			te(e, !0, void 0, !0), Tc(ee, [e]);
		},
		onLeaveCancelled(e) {
			T(e), Tc(S, [e]);
		}
	});
}
function Oc(e) {
	if (e == null) return null;
	if (x(e)) return [kc(e.enter), kc(e.leave)];
	{
		let t = kc(e);
		return [t, t];
	}
}
function kc(e) {
	return de(e);
}
function Ac(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.add(t)), (e[xc] || (e[xc] = /* @__PURE__ */ new Set())).add(t);
}
function jc(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.remove(t));
	let n = e[xc];
	n && (n.delete(t), n.size || (e[xc] = void 0));
}
function Mc(e) {
	requestAnimationFrame(() => {
		requestAnimationFrame(e);
	});
}
var Nc = 0;
function Pc(e, t, n, r) {
	let i = e._endId = ++Nc, a = () => {
		i === e._endId && r();
	};
	if (n != null) return setTimeout(a, n);
	let { type: o, timeout: s, propCount: c } = Fc(e, t);
	if (!o) return r();
	let l = o + "end", u = 0, d = () => {
		e.removeEventListener(l, f), a();
	}, f = (t) => {
		t.target === e && ++u >= c && d();
	};
	setTimeout(() => {
		u < c && d();
	}, s + 1), e.addEventListener(l, f);
}
function Fc(e, t) {
	let n = window.getComputedStyle(e), r = (e) => (n[e] || "").split(", "), i = r(`${yc}Delay`), a = r(`${yc}Duration`), o = Ic(i, a), s = r(`${bc}Delay`), c = r(`${bc}Duration`), l = Ic(s, c), u = null, d = 0, f = 0;
	t === yc ? o > 0 && (u = yc, d = o, f = a.length) : t === bc ? l > 0 && (u = bc, d = l, f = c.length) : (d = Math.max(o, l), u = d > 0 ? o > l ? yc : bc : null, f = u ? u === yc ? a.length : c.length : 0);
	let p = u === yc && /\b(?:transform|all)(?:,|$)/.test(r(`${yc}Property`).toString());
	return {
		type: u,
		timeout: d,
		propCount: f,
		hasTransform: p
	};
}
function Ic(e, t) {
	for (; e.length < t.length;) e = e.concat(e);
	return Math.max(...t.map((t, n) => Lc(t) + Lc(e[n])));
}
function Lc(e) {
	return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Rc(e) {
	return (e ? e.ownerDocument : document).body.offsetHeight;
}
function zc(e, t, n) {
	let r = e[xc];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Bc = /* @__PURE__ */ Symbol("_vod"), Vc = /* @__PURE__ */ Symbol("_vsh"), Hc = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[Bc] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Uc(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), Uc(e, !0), r.enter(e)) : r.leave(e, () => {
			Uc(e, !1);
		}) : Uc(e, t));
	},
	beforeUnmount(e, { value: t }) {
		Uc(e, t);
	}
};
function Uc(e, t) {
	e.style.display = t ? e[Bc] : "none", e[Vc] = !t;
}
function Wc() {
	Hc.getSSRProps = ({ value: e }) => {
		if (!e) return { style: { display: "none" } };
	};
}
var Gc = /* @__PURE__ */ Symbol("");
function Kc(e) {
	let t = Ps();
	if (!t) return;
	let n = t.ut = (n = e(t.proxy)) => {
		Array.from(document.querySelectorAll(`[data-v-owner="${t.uid}"]`)).forEach((e) => Jc(e, n));
	}, r = () => {
		let r = e(t.proxy);
		t.ce ? Jc(t.ce, r) : qc(t.subTree, r), n(r);
	};
	qi(() => {
		nr(r);
	}), Ki(() => {
		Er(r, a, { flush: "post" });
		let e = new MutationObserver(r);
		e.observe(t.subTree.el.parentNode, { childList: !0 }), Xi(() => e.disconnect());
	});
}
function qc(e, t) {
	if (e.shapeFlag & 128) {
		let n = e.suspense;
		e = n.activeBranch, n.pendingBranch && !n.isHydrating && n.effects.push(() => {
			qc(n.activeBranch, t);
		});
	}
	for (; e.component;) e = e.component.subTree;
	if (e.shapeFlag & 1 && e.el) Jc(e.el, t);
	else if (e.type === I) e.children.forEach((e) => qc(e, t));
	else if (e.type === rs) {
		let { el: n, anchor: r } = e;
		for (; n && (Jc(n, t), n !== r);) n = n.nextSibling;
	}
}
function Jc(e, t) {
	if (e.nodeType === 1) {
		let n = e.style, r = "";
		for (let e in t) {
			let i = Me(t[e]);
			n.setProperty(`--${e}`, i), r += `--${e}: ${i};`;
		}
		n[Gc] = r;
	}
}
var Yc = /(?:^|;)\s*display\s*:/;
function Xc(e, t, n) {
	let r = e.style, i = y(n), a = !1;
	if (n && !i) {
		if (t) if (y(t)) for (let e of t.split(";")) {
			let t = e.slice(0, e.indexOf(":")).trim();
			n[t] ?? Qc(r, t, "");
		}
		else for (let e in t) n[e] ?? Qc(r, e, "");
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Qc(r, i, "") : nl(e, i, !y(t) && t ? t[i] : void 0, o) || Qc(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[Gc];
			e && (n += ";" + e), r.cssText = n, a = Yc.test(n);
		}
	} else t && e.removeAttribute("style");
	Bc in e && (e[Bc] = a ? r.display : "", e[Vc] && (r.display = "none"));
}
var Zc = /\s*!important$/;
function Qc(e, t, n) {
	if (p(n)) n.forEach((n) => Qc(e, t, n));
	else if (n ??= "", t.startsWith("--")) e.setProperty(t, n);
	else {
		let r = tl(e, t);
		Zc.test(n) ? e.setProperty(oe(r), n.replace(Zc, ""), "important") : e[r] = n;
	}
}
var $c = [
	"Webkit",
	"Moz",
	"ms"
], el = {};
function tl(e, t) {
	let n = el[t];
	if (n) return n;
	let r = E(t);
	if (r !== "filter" && r in e) return el[t] = r;
	r = se(r);
	for (let n = 0; n < $c.length; n++) {
		let i = $c[n] + r;
		if (i in e) return el[t] = i;
	}
	return t;
}
function nl(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && y(r) && n === r;
}
var rl = "http://www.w3.org/1999/xlink";
function il(e, t, n, r, i, a = Ce(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(rl, t.slice(6, t.length)) : e.setAttributeNS(rl, t, n) : n == null || a && !we(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : b(n) ? String(n) : n);
}
function al(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? pc(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		(r !== i || !("_value" in e)) && (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = we(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function ol(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function sl(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var cl = /* @__PURE__ */ Symbol("_vei");
function ll(e, t, n, r, i = null) {
	let a = e[cl] || (e[cl] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = dl(t);
		r ? ol(e, n, a[t] = hl(r, i), s) : o && (sl(e, n, o, s), a[t] = void 0);
	}
}
var ul = /(?:Once|Passive|Capture)$/;
function dl(e) {
	let t;
	if (ul.test(e)) {
		t = {};
		let n;
		for (; n = e.match(ul);) e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
	}
	return [e[2] === ":" ? e.slice(3) : oe(e.slice(2)), t];
}
var fl = 0, pl = /* @__PURE__ */ Promise.resolve(), ml = () => fl ||= (pl.then(() => fl = 0), Date.now());
function hl(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (p(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && Hn(e, t, 5, a);
			}
		} else Hn(r, t, 5, [e]);
	};
	return n.value = e, n.attached = ml(), n;
}
var gl = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, _l = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? zc(e, r, o) : t === "style" ? Xc(e, n, r) : s(t) ? c(t) || ll(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : vl(e, t, r, o)) ? (al(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && il(e, t, r, o, a, t !== "value")) : e._isVueCE && (yl(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !y(r))) ? al(e, E(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), il(e, t, r, o));
};
function vl(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && gl(t) && v(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return gl(t) && y(n) ? !1 : t in e;
}
function yl(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = E(t);
	return Array.isArray(n) ? n.some((e) => E(e) === r) : Object.keys(n).some((e) => E(e) === r);
}
var bl = {};
// @__NO_SIDE_EFFECTS__
function xl(e, t, n) {
	let r = /* @__PURE__ */ ai(e, t);
	te(r) && (r = l({}, r, t));
	class i extends wl {
		constructor(e) {
			super(r, e, n);
		}
	}
	return i.def = r, i;
}
var Sl = /* @__NO_SIDE_EFFECTS__ */ ((e, t) => /* @__PURE__ */ xl(e, t, mu)), Cl = typeof HTMLElement < "u" ? HTMLElement : class {}, wl = class e extends Cl {
	constructor(e, t = {}, n = pu) {
		super(), this._def = e, this._props = t, this._createApp = n, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && n !== pu ? this._root = this.shadowRoot : e.shadowRoot === !1 ? this._root = this : (this.attachShadow(l({}, e.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot);
	}
	connectedCallback() {
		if (!this.isConnected) return;
		!this.shadowRoot && !this._resolved && this._parseSlots(), this._connected = !0;
		let t = this;
		for (; t &&= t.assignedSlot || t.parentNode || t.host;) if (t instanceof e) {
			this._parent = t;
			break;
		}
		this._instance || (this._resolved ? this._mount(this._def) : t && t._pendingResolve ? this._pendingResolve = t._pendingResolve.then(() => {
			this._pendingResolve = void 0, this._resolveDef();
		}) : this._resolveDef());
	}
	_setParent(e = this._parent) {
		e && (this._instance.parent = e._instance, this._inheritParentContext(e));
	}
	_inheritParentContext(e = this._parent) {
		e && this._app && Object.setPrototypeOf(this._app._context.provides, e._instance.provides);
	}
	disconnectedCallback() {
		this._connected = !1, Qn(() => {
			this._connected || (this._ob &&= (this._ob.disconnect(), null), this._app && this._app.unmount(), this._instance && (this._instance.ce = void 0), this._app = this._instance = null, this._teleportTargets &&= (this._teleportTargets.clear(), void 0));
		});
	}
	_processMutations(e) {
		for (let t of e) this._setAttr(t.attributeName);
	}
	_resolveDef() {
		if (this._pendingResolve) return;
		for (let e = 0; e < this.attributes.length; e++) this._setAttr(this.attributes[e].name);
		this._ob = new MutationObserver(this._processMutations.bind(this)), this._ob.observe(this, { attributes: !0 });
		let e = (e, t = !1) => {
			this._resolved = !0, this._pendingResolve = void 0;
			let { props: n, styles: r } = e, i;
			if (n && !p(n)) for (let e in n) {
				let t = n[e];
				(t === Number || t && t.type === Number) && (e in this._props && (this._props[e] = de(this._props[e])), (i ||= /* @__PURE__ */ Object.create(null))[E(e)] = !0);
			}
			this._numberProps = i, this._resolveProps(e), this.shadowRoot && this._applyStyles(r), this._mount(e);
		}, t = this._def.__asyncLoader;
		t ? this._pendingResolve = t().then((t) => {
			t.configureApp = this._def.configureApp, e(this._def = t, !0);
		}) : e(this._def);
	}
	_mount(e) {
		this._app = this._createApp(e), this._inheritParentContext(), e.configureApp && e.configureApp(this._app), this._app._ceVNode = this._createVNode(), this._app.mount(this._root);
		let t = this._instance && this._instance.exposed;
		if (t) for (let e in t) f(this, e) || Object.defineProperty(this, e, { get: () => pn(t[e]) });
	}
	_resolveProps(e) {
		let { props: t } = e, n = p(t) ? t : Object.keys(t || {});
		for (let e of Object.keys(this)) e[0] !== "_" && n.includes(e) && this._setProp(e, this[e]);
		for (let e of n.map(E)) Object.defineProperty(this, e, {
			get() {
				return this._getProp(e);
			},
			set(t) {
				this._setProp(e, t, !0, !this._patching);
			}
		});
	}
	_setAttr(e) {
		if (e.startsWith("data-v-")) return;
		let t = this.hasAttribute(e), n = t ? this.getAttribute(e) : bl, r = E(e);
		t && this._numberProps && this._numberProps[r] && (n = de(n)), this._setProp(r, n, !1, !0);
	}
	_getProp(e) {
		return this._props[e];
	}
	_setProp(e, t, n = !0, r = !1) {
		if (t !== this._props[e] && (this._dirty = !0, t === bl ? delete this._props[e] : (this._props[e] = t, e === "key" && this._app && (this._app._ceVNode.key = t)), r && this._instance && this._update(), n)) {
			let n = this._ob;
			n && (this._processMutations(n.takeRecords()), n.disconnect()), t === !0 ? this.setAttribute(oe(e), "") : typeof t == "string" || typeof t == "number" ? this.setAttribute(oe(e), t + "") : t || this.removeAttribute(oe(e)), n && n.observe(this, { attributes: !0 });
		}
	}
	_update() {
		let e = this._createVNode();
		this._app && (e.appContext = this._app._context), du(e, this._root);
	}
	_createVNode() {
		let e = {};
		this.shadowRoot || (e.onVnodeMounted = e.onVnodeUpdated = this._renderSlots.bind(this));
		let t = R(this._def, l(e, this._props));
		return this._instance || (t.ce = (e) => {
			this._instance = e, e.ce = this, e.isCE = !0;
			let t = (e, t) => {
				this.dispatchEvent(new CustomEvent(e, te(t[0]) ? l({ detail: t }, t[0]) : { detail: t }));
			};
			e.emit = (e, ...n) => {
				t(e, n), oe(e) !== e && t(oe(e), n);
			}, this._setParent();
		}), t;
	}
	_applyStyles(e, t, n) {
		if (!e) return;
		if (t) {
			if (t === this._def || this._styleChildren.has(t)) return;
			this._styleChildren.add(t);
		}
		let r = this._nonce, i = this.shadowRoot, a = n ? this._getStyleAnchor(n) || this._getStyleAnchor(this._def) : this._getRootStyleInsertionAnchor(i), o = null;
		for (let s = e.length - 1; s >= 0; s--) {
			let c = document.createElement("style");
			r && c.setAttribute("nonce", r), c.textContent = e[s], i.insertBefore(c, o || a), o = c, s === 0 && (n || this._styleAnchors.set(this._def, c), t && this._styleAnchors.set(t, c));
		}
	}
	_getStyleAnchor(e) {
		if (!e) return null;
		let t = this._styleAnchors.get(e);
		return t && t.parentNode === this.shadowRoot ? t : (t && this._styleAnchors.delete(e), null);
	}
	_getRootStyleInsertionAnchor(e) {
		for (let t = 0; t < e.childNodes.length; t++) {
			let n = e.childNodes[t];
			if (!(n instanceof HTMLStyleElement)) return n;
		}
		return null;
	}
	_parseSlots() {
		let e = this._slots = {}, t;
		for (; t = this.firstChild;) {
			let n = t.nodeType === 1 && t.getAttribute("slot") || "default";
			(e[n] || (e[n] = [])).push(t), this.removeChild(t);
		}
	}
	_renderSlots() {
		let e = this._getSlots(), t = this._instance.type.__scopeId;
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = r.getAttribute("name") || "default", a = this._slots[i], o = r.parentNode;
			if (a) for (let e of a) {
				if (t && e.nodeType === 1) {
					let n = t + "-s", r = document.createTreeWalker(e, 1);
					e.setAttribute(n, "");
					let i;
					for (; i = r.nextNode();) i.setAttribute(n, "");
				}
				o.insertBefore(e, r);
			}
			else for (; r.firstChild;) o.insertBefore(r.firstChild, r);
			o.removeChild(r);
		}
	}
	_getSlots() {
		let e = [this];
		this._teleportTargets && e.push(...this._teleportTargets);
		let t = /* @__PURE__ */ new Set();
		for (let n of e) {
			let e = n.querySelectorAll("slot");
			for (let n = 0; n < e.length; n++) t.add(e[n]);
		}
		return Array.from(t);
	}
	_injectChildStyle(e, t) {
		this._applyStyles(e.styles, e, t);
	}
	_beginPatch() {
		this._patching = !0, this._dirty = !1;
	}
	_endPatch() {
		this._patching = !1, this._dirty && this._instance && this._update();
	}
	_hasShadowRoot() {
		return this._def.shadowRoot !== !1;
	}
	_removeChildStyle(e) {}
};
function Tl(e) {
	let t = Ps();
	return t && t.ce || null;
}
function El() {
	let e = Tl();
	return e && e.shadowRoot;
}
function Dl(e = "$style") {
	{
		let t = Ps();
		if (!t) return r;
		let n = t.type.__cssModules;
		return n && n[e] || r;
	}
}
var Ol = /* @__PURE__ */ new WeakMap(), kl = /* @__PURE__ */ new WeakMap(), Al = /* @__PURE__ */ Symbol("_moveCb"), jl = /* @__PURE__ */ Symbol("_enterCb"), Ml = /* @__PURE__ */ ((e) => (delete e.props.mode, e))({
	name: "TransitionGroup",
	props: /* @__PURE__ */ l({}, Cc, {
		tag: String,
		moveClass: String
	}),
	setup(e, { slots: t }) {
		let n = Ps(), r = Kr(), i, a;
		return Ji(() => {
			if (!i.length) return;
			let t = e.moveClass || `${e.name || "v"}-move`;
			if (!Ll(i[0].el, n.vnode.el, t)) {
				i = [];
				return;
			}
			i.forEach(Nl), i.forEach(Pl);
			let r = i.filter(Fl);
			Rc(n.vnode.el), r.forEach((e) => {
				let n = e.el, r = n.style;
				Ac(n, t), r.transform = r.webkitTransform = r.transitionDuration = "";
				let i = n[Al] = (e) => {
					e && e.target !== n || (!e || e.propertyName.endsWith("transform")) && (n.removeEventListener("transitionend", i), n[Al] = null, jc(n, t));
				};
				n.addEventListener("transitionend", i);
			}), i = [];
		}), () => {
			let o = /* @__PURE__ */ j(e), s = Dc(o), c = o.tag || I;
			if (i = [], a) for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.el && t.el instanceof Element && !t.el[Vc] && (i.push(t), ri(t, ei(t, s, r, n)), Ol.set(t, Il(t.el)));
			}
			a = t.default ? ii(t.default()) : [];
			for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.key != null && ri(t, ei(t, s, r, n));
			}
			return R(c, null, a);
		};
	}
});
function Nl(e) {
	let t = e.el;
	t[Al] && t[Al](), t[jl] && t[jl]();
}
function Pl(e) {
	kl.set(e, Il(e.el));
}
function Fl(e) {
	let t = Ol.get(e), n = kl.get(e), r = t.left - n.left, i = t.top - n.top;
	if (r || i) {
		let t = e.el, n = t.style, a = t.getBoundingClientRect(), o = 1, s = 1;
		return t.offsetWidth && (o = a.width / t.offsetWidth), t.offsetHeight && (s = a.height / t.offsetHeight), (!Number.isFinite(o) || o === 0) && (o = 1), (!Number.isFinite(s) || s === 0) && (s = 1), Math.abs(o - 1) < .01 && (o = 1), Math.abs(s - 1) < .01 && (s = 1), n.transform = n.webkitTransform = `translate(${r / o}px,${i / s}px)`, n.transitionDuration = "0s", e;
	}
}
function Il(e) {
	let t = e.getBoundingClientRect();
	return {
		left: t.left,
		top: t.top
	};
}
function Ll(e, t, n) {
	let r = e.cloneNode(), i = e[xc];
	i && i.forEach((e) => {
		e.split(/\s+/).forEach((e) => e && r.classList.remove(e));
	}), n.split(/\s+/).forEach((e) => e && r.classList.add(e)), r.style.display = "none";
	let a = t.nodeType === 1 ? t : t.parentNode;
	a.appendChild(r);
	let { hasTransform: o } = Fc(r);
	return a.removeChild(r), o;
}
var Rl = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return p(t) ? (e) => ce(t, e) : t;
};
function zl(e) {
	e.target.composing = !0;
}
function Bl(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var Vl = /* @__PURE__ */ Symbol("_assign");
function Hl(e, t, n) {
	return t && (e = e.trim()), n && (e = ue(e)), e;
}
var Ul = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e[Vl] = Rl(i);
		let a = r || i.props && i.props.type === "number";
		ol(e, t ? "change" : "input", (t) => {
			t.target.composing || e[Vl](Hl(e.value, n, a));
		}), (n || a) && ol(e, "change", () => {
			e.value = Hl(e.value, n, a);
		}), t || (ol(e, "compositionstart", zl), ol(e, "compositionend", Bl), ol(e, "change", Bl));
	},
	mounted(e, { value: t }) {
		e.value = t ?? "";
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[Vl] = Rl(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? ue(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, Wl = {
	deep: !0,
	created(e, t, n) {
		e[Vl] = Rl(n), ol(e, "change", () => {
			let t = e._modelValue, n = Yl(e), r = e.checked, i = e[Vl];
			if (p(t)) {
				let e = De(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (h(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(Xl(e, r));
		});
	},
	mounted: Gl,
	beforeUpdate(e, t, n) {
		e[Vl] = Rl(n), Gl(e, t, n);
	}
};
function Gl(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (p(t)) i = De(t, r.props.value) > -1;
	else if (h(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = Ee(t, Xl(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var Kl = {
	created(e, { value: t }, n) {
		e.checked = Ee(t, n.props.value), e[Vl] = Rl(n), ol(e, "change", () => {
			e[Vl](Yl(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[Vl] = Rl(r), t !== n && (e.checked = Ee(t, r.props.value));
	}
}, ql = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		let i = h(t);
		ol(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? ue(Yl(e)) : Yl(e));
			e[Vl](e.multiple ? i ? new Set(t) : t : t[0]), e._assigning = !0, Qn(() => {
				e._assigning = !1;
			});
		}), e[Vl] = Rl(r);
	},
	mounted(e, { value: t }) {
		Jl(e, t);
	},
	beforeUpdate(e, t, n) {
		e[Vl] = Rl(n);
	},
	updated(e, { value: t }) {
		e._assigning || Jl(e, t);
	}
};
function Jl(e, t) {
	let n = e.multiple, r = p(t);
	if (!(n && !r && !h(t))) {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = Yl(a);
			if (n) if (r) {
				let e = typeof o;
				e === "string" || e === "number" ? a.selected = t.some((e) => String(e) === String(o)) : a.selected = De(t, o) > -1;
			} else a.selected = t.has(o);
			else if (Ee(Yl(a), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
				return;
			}
		}
		!n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function Yl(e) {
	return "_value" in e ? e._value : e.value;
}
function Xl(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var Zl = {
	created(e, t, n) {
		$l(e, t, n, null, "created");
	},
	mounted(e, t, n) {
		$l(e, t, n, null, "mounted");
	},
	beforeUpdate(e, t, n, r) {
		$l(e, t, n, r, "beforeUpdate");
	},
	updated(e, t, n, r) {
		$l(e, t, n, r, "updated");
	}
};
function Ql(e, t) {
	switch (e) {
		case "SELECT": return ql;
		case "TEXTAREA": return Ul;
		default: switch (t) {
			case "checkbox": return Wl;
			case "radio": return Kl;
			default: return Ul;
		}
	}
}
function $l(e, t, n, r, i) {
	let a = Ql(e.tagName, n.props && n.props.type)[i];
	a && a(e, t, n, r);
}
function eu() {
	Ul.getSSRProps = ({ value: e }) => ({ value: e }), Kl.getSSRProps = ({ value: e }, t) => {
		if (t.props && Ee(t.props.value, e)) return { checked: !0 };
	}, Wl.getSSRProps = ({ value: e }, t) => {
		if (p(e)) {
			if (t.props && De(e, t.props.value) > -1) return { checked: !0 };
		} else if (h(e)) {
			if (t.props && e.has(t.props.value)) return { checked: !0 };
		} else if (e) return { checked: !0 };
	}, Zl.getSSRProps = (e, t) => {
		if (typeof t.type != "string") return;
		let n = Ql(t.type.toUpperCase(), t.props && t.props.type);
		if (n.getSSRProps) return n.getSSRProps(e, t);
	};
}
var tu = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], nu = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => tu.some((n) => e[`${n}Key`] && !t.includes(n))
}, ru = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = nu[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, iu = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, au = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = oe(n.key);
		if (t.some((e) => e === r || iu[e] === r)) return e(n);
	}));
}, ou = /* @__PURE__ */ l({ patchProp: _l }, vc), su, cu = !1;
function lu() {
	return su ||= Mo(ou);
}
function uu() {
	return su = cu ? su : No(ou), cu = !0, su;
}
var du = ((...e) => {
	lu().render(...e);
}), fu = ((...e) => {
	uu().hydrate(...e);
}), pu = ((...e) => {
	let t = lu().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = gu(e);
		if (!r) return;
		let i = t._component;
		!v(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, hu(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
}), mu = ((...e) => {
	let t = uu().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let t = gu(e);
		if (t) return n(t, !0, hu(t));
	}, t;
});
function hu(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function gu(e) {
	return y(e) ? document.querySelector(e) : e;
}
var _u = !1, vu = () => {
	_u || (_u = !0, eu(), Wc());
}, yu = /* @__PURE__ */ t({
	BaseTransition: () => Qr,
	BaseTransitionPropsValidators: () => Jr,
	Comment: () => L,
	DeprecationTypes: () => null,
	EffectScope: () => Ne,
	ErrorCodes: () => zn,
	ErrorTypeStrings: () => sc,
	Fragment: () => I,
	KeepAlive: () => Fi,
	ReactiveEffect: () => Re,
	Static: () => rs,
	Suspense: () => Go,
	Teleport: () => Vr,
	Text: () => ns,
	TrackOpTypes: () => En,
	Transition: () => wc,
	TransitionGroup: () => Ml,
	TriggerOpTypes: () => Dn,
	VueElement: () => wl,
	assertNumber: () => Rn,
	callWithAsyncErrorHandling: () => Hn,
	callWithErrorHandling: () => Vn,
	camelize: () => E,
	capitalize: () => se,
	cloneVNode: () => xs,
	compatUtils: () => null,
	compile: () => bu,
	computed: () => ec,
	createApp: () => pu,
	createBlock: () => fs,
	createCommentVNode: () => ws,
	createElementBlock: () => ds,
	createElementVNode: () => vs,
	createHydrationRenderer: () => No,
	createPropsRestProxy: () => Ma,
	createRenderer: () => Mo,
	createSSRApp: () => mu,
	createSlots: () => ua,
	createStaticVNode: () => Cs,
	createTextVNode: () => Ss,
	createVNode: () => R,
	customRef: () => vn,
	defineAsyncComponent: () => Mi,
	defineComponent: () => ai,
	defineCustomElement: () => xl,
	defineEmits: () => ba,
	defineExpose: () => xa,
	defineModel: () => wa,
	defineOptions: () => Sa,
	defineProps: () => ya,
	defineSSRCustomElement: () => Sl,
	defineSlots: () => Ca,
	devtools: () => cc,
	effect: () => Ze,
	effectScope: () => Pe,
	getCurrentInstance: () => Ps,
	getCurrentScope: () => Fe,
	getCurrentWatcher: () => jn,
	getTransitionRawChildren: () => ii,
	guardReactiveProps: () => bs,
	h: () => tc,
	handleError: () => Un,
	hasInjectionContext: () => br,
	hydrate: () => fu,
	hydrateOnIdle: () => Ti,
	hydrateOnInteraction: () => ki,
	hydrateOnMediaQuery: () => Oi,
	hydrateOnVisible: () => Di,
	initCustomFormatter: () => nc,
	initDirectivesForSSR: () => vu,
	inject: () => yr,
	isMemoSame: () => ic,
	isProxy: () => an,
	isReactive: () => tn,
	isReadonly: () => nn,
	isRef: () => M,
	isRuntimeOnly: () => qs,
	isShallow: () => rn,
	isVNode: () => ps,
	markRaw: () => on,
	mergeDefaults: () => Aa,
	mergeModels: () => ja,
	mergeProps: () => Os,
	nextTick: () => Qn,
	nodeOps: () => vc,
	normalizeClass: () => be,
	normalizeProps: () => xe,
	normalizeStyle: () => he,
	onActivated: () => Li,
	onBeforeMount: () => Gi,
	onBeforeUnmount: () => Yi,
	onBeforeUpdate: () => qi,
	onDeactivated: () => Ri,
	onErrorCaptured: () => ea,
	onMounted: () => Ki,
	onRenderTracked: () => $i,
	onRenderTriggered: () => Qi,
	onScopeDispose: () => Ie,
	onServerPrefetch: () => Zi,
	onUnmounted: () => Xi,
	onUpdated: () => Ji,
	onWatcherCleanup: () => Mn,
	openBlock: () => os,
	patchProp: () => _l,
	popScopeId: () => pr,
	provide: () => vr,
	proxyRefs: () => gn,
	pushScopeId: () => fr,
	queuePostFlushCb: () => nr,
	reactive: () => Xt,
	readonly: () => Qt,
	ref: () => N,
	registerRuntimeCompiler: () => Ks,
	render: () => du,
	renderList: () => la,
	renderSlot: () => da,
	resolveComponent: () => ra,
	resolveDirective: () => oa,
	resolveDynamicComponent: () => aa,
	resolveFilter: () => null,
	resolveTransitionHooks: () => ei,
	setBlockTracking: () => ls,
	setDevtoolsHook: () => lc,
	setTransitionHooks: () => ri,
	shallowReactive: () => Zt,
	shallowReadonly: () => $t,
	shallowRef: () => ln,
	ssrContextKey: () => xr,
	ssrUtils: () => uc,
	stop: () => Qe,
	toDisplayString: () => ke,
	toHandlerKey: () => D,
	toHandlers: () => pa,
	toRaw: () => j,
	toRef: () => Sn,
	toRefs: () => yn,
	toValue: () => mn,
	transformVNodeArgs: () => hs,
	triggerRef: () => fn,
	unref: () => pn,
	useAttrs: () => Da,
	useCssModule: () => Dl,
	useCssVars: () => Kc,
	useHost: () => Tl,
	useId: () => oi,
	useModel: () => $a,
	useSSRContext: () => Sr,
	useShadowRoot: () => El,
	useSlots: () => Ea,
	useTemplateRef: () => ci,
	useTransitionState: () => Kr,
	vModelCheckbox: () => Wl,
	vModelDynamic: () => Zl,
	vModelRadio: () => Kl,
	vModelSelect: () => ql,
	vModelText: () => Ul,
	vShow: () => Hc,
	version: () => ac,
	warn: () => oc,
	watch: () => Er,
	watchEffect: () => Cr,
	watchPostEffect: () => wr,
	watchSyncEffect: () => Tr,
	withAsyncContext: () => Na,
	withCtx: () => hr,
	withDefaults: () => Ta,
	withDirectives: () => gr,
	withKeys: () => au,
	withMemo: () => rc,
	withModifiers: () => ru,
	withScopeId: () => mr
}), bu = () => {}, xu = "$auth0", Su = Symbol(xu);
function Cu(e, t) {
	var n = {};
	for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && typeof Object.getOwnPropertySymbols == "function") {
		var i = 0;
		for (r = Object.getOwnPropertySymbols(e); i < r.length; i++) t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
	}
	return n;
}
var wu = { timeoutInSeconds: 60 }, Tu = 1e4, Eu = "memory", Du = {
	name: "auth0-spa-js",
	version: "2.19.2"
}, Ou = () => Date.now(), ku = "default", z = class e extends Error {
	constructor(t, n) {
		super(n), this.error = t, this.error_description = n, Object.setPrototypeOf(this, e.prototype);
	}
	static fromPayload(t) {
		let { error: n, error_description: r } = t;
		return new e(n, r);
	}
}, Au = class e extends z {
	constructor(t, n, r) {
		let i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : null;
		super(t, n), this.state = r, this.appState = i, Object.setPrototypeOf(this, e.prototype);
	}
}, ju = class e extends z {
	constructor(t, n, r, i) {
		let a = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : null;
		super(t, n), this.connection = r, this.state = i, this.appState = a, Object.setPrototypeOf(this, e.prototype);
	}
}, Mu = class e extends z {
	constructor() {
		super("timeout", "Timeout"), Object.setPrototypeOf(this, e.prototype);
	}
}, Nu = class e extends Mu {
	constructor(t) {
		super(), this.popup = t, Object.setPrototypeOf(this, e.prototype);
	}
}, Pu = class e extends z {
	constructor(t) {
		super("cancelled", "Popup closed"), this.popup = t, Object.setPrototypeOf(this, e.prototype);
	}
}, Fu = class e extends z {
	constructor() {
		super("popup_open", "Unable to open a popup for loginWithPopup - window.open returned `null`"), Object.setPrototypeOf(this, e.prototype);
	}
}, Iu = class e extends z {
	constructor(t, n, r, i) {
		super(t, n), this.mfa_token = r, this.mfa_requirements = i, Object.setPrototypeOf(this, e.prototype);
	}
}, Lu = class e extends z {
	constructor(t, n) {
		super("missing_refresh_token", `Missing Refresh Token (audience: '${Bu(t, ["default"])}', scope: '${Bu(n)}')`), this.audience = t, this.scope = n, Object.setPrototypeOf(this, e.prototype);
	}
}, Ru = class e extends z {
	constructor(t, n) {
		super("missing_scopes", `Missing requested scopes after refresh (audience: '${Bu(t, ["default"])}', missing scope: '${Bu(n)}')`), this.audience = t, this.scope = n, Object.setPrototypeOf(this, e.prototype);
	}
}, zu = class e extends z {
	constructor(t) {
		super("use_dpop_nonce", "Server rejected DPoP proof: wrong nonce"), this.newDpopNonce = t, Object.setPrototypeOf(this, e.prototype);
	}
};
function Bu(e) {
	return e && !(arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : []).includes(e) ? e : "";
}
var Vu = () => window.crypto, Hu = () => {
	let e = "";
	for (; e.length < 43;) {
		let t = Vu().getRandomValues(new Uint8Array(43 - e.length));
		for (let n of t) e.length < 43 && n < 198 && (e += "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_~."[n % 66]);
	}
	return e;
}, Uu = (e) => btoa(e), Wu = [
	{
		key: "name",
		type: ["string"]
	},
	{
		key: "version",
		type: ["string", "number"]
	},
	{
		key: "env",
		type: ["object"]
	}
], Gu = function(e) {
	let t = arguments.length > 1 && arguments[1] !== void 0 && arguments[1];
	return Object.keys(e).reduce((n, r) => {
		if (t && r === "env") return n;
		let i = Wu.find((e) => e.key === r);
		return i && i.type.includes(typeof e[r]) && (n[r] = e[r]), n;
	}, {});
}, Ku = (e) => {
	var { clientId: t } = e, n = Cu(e, ["clientId"]);
	return new URLSearchParams(((e) => Object.keys(e).filter((t) => e[t] !== void 0).reduce((t, n) => Object.assign(Object.assign({}, t), { [n]: e[n] }), {}))(Object.assign({ client_id: t }, n))).toString();
}, qu = async (e) => await Vu().subtle.digest({ name: "SHA-256" }, new TextEncoder().encode(e)), Ju = (e) => ((e) => decodeURIComponent(atob(e).split("").map((e) => "%" + ("00" + e.charCodeAt(0).toString(16)).slice(-2)).join("")))(e.replace(/_/g, "/").replace(/-/g, "+")), Yu = (e) => {
	let t = new Uint8Array(e);
	return ((e) => {
		let t = {
			"+": "-",
			"/": "_",
			"=": ""
		};
		return e.replace(/[+/=]/g, (e) => t[e]);
	})(window.btoa(String.fromCharCode(...Array.from(t))));
}, Xu = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, Zu = {}, Qu = {};
Object.defineProperty(Qu, "__esModule", { value: !0 });
var $u = function() {
	function e() {
		var e = this;
		this.locked = /* @__PURE__ */ new Map(), this.addToLocked = function(t, n) {
			var r = e.locked.get(t);
			r === void 0 ? n === void 0 ? e.locked.set(t, []) : e.locked.set(t, [n]) : n !== void 0 && (r.unshift(n), e.locked.set(t, r));
		}, this.isLocked = function(t) {
			return e.locked.has(t);
		}, this.lock = function(t) {
			return new Promise(function(n, r) {
				e.isLocked(t) ? e.addToLocked(t, n) : (e.addToLocked(t), n());
			});
		}, this.unlock = function(t) {
			var n = e.locked.get(t);
			if (n !== void 0 && n.length !== 0) {
				var r = n.pop();
				e.locked.set(t, n), r !== void 0 && setTimeout(r, 0);
			} else e.locked.delete(t);
		};
	}
	return e.getInstance = function() {
		return e.instance === void 0 && (e.instance = new e()), e.instance;
	}, e;
}();
Qu.default = function() {
	return $u.getInstance();
};
var ed = Xu && Xu.__awaiter || function(e, t, n, r) {
	return new (n ||= Promise)(function(i, a) {
		function o(e) {
			try {
				c(r.next(e));
			} catch (e) {
				a(e);
			}
		}
		function s(e) {
			try {
				c(r.throw(e));
			} catch (e) {
				a(e);
			}
		}
		function c(e) {
			e.done ? i(e.value) : new n(function(t) {
				t(e.value);
			}).then(o, s);
		}
		c((r = r.apply(e, t || [])).next());
	});
}, td = Xu && Xu.__generator || function(e, t) {
	var n, r, i, a, o = {
		label: 0,
		sent: function() {
			if (1 & i[0]) throw i[1];
			return i[1];
		},
		trys: [],
		ops: []
	};
	return a = {
		next: s(0),
		throw: s(1),
		return: s(2)
	}, typeof Symbol == "function" && (a[Symbol.iterator] = function() {
		return this;
	}), a;
	function s(a) {
		return function(s) {
			return function(a) {
				if (n) throw TypeError("Generator is already executing.");
				for (; o;) try {
					if (n = 1, r && (i = 2 & a[0] ? r.return : a[0] ? r.throw || ((i = r.return) && i.call(r), 0) : r.next) && !(i = i.call(r, a[1])).done) return i;
					switch (r = 0, i && (a = [2 & a[0], i.value]), a[0]) {
						case 0:
						case 1:
							i = a;
							break;
						case 4: return o.label++, {
							value: a[1],
							done: !1
						};
						case 5:
							o.label++, r = a[1], a = [0];
							continue;
						case 7:
							a = o.ops.pop(), o.trys.pop();
							continue;
						default:
							if (!((i = (i = o.trys).length > 0 && i[i.length - 1]) || a[0] !== 6 && a[0] !== 2)) {
								o = 0;
								continue;
							}
							if (a[0] === 3 && (!i || a[1] > i[0] && a[1] < i[3])) {
								o.label = a[1];
								break;
							}
							if (a[0] === 6 && o.label < i[1]) {
								o.label = i[1], i = a;
								break;
							}
							if (i && o.label < i[2]) {
								o.label = i[2], o.ops.push(a);
								break;
							}
							i[2] && o.ops.pop(), o.trys.pop();
							continue;
					}
					a = t.call(e, o);
				} catch (e) {
					a = [6, e], r = 0;
				} finally {
					n = i = 0;
				}
				if (5 & a[0]) throw a[1];
				return {
					value: a[0] ? a[1] : void 0,
					done: !0
				};
			}([a, s]);
		};
	}
}, nd = Xu;
Object.defineProperty(Zu, "__esModule", { value: !0 });
var rd = Qu, id = "browser-tabs-lock-key", ad = {
	key: function(e) {
		return ed(nd, void 0, void 0, function() {
			return td(this, function(e) {
				throw Error("Unsupported");
			});
		});
	},
	getItem: function(e) {
		return ed(nd, void 0, void 0, function() {
			return td(this, function(e) {
				throw Error("Unsupported");
			});
		});
	},
	clear: function() {
		return ed(nd, void 0, void 0, function() {
			return td(this, function(e) {
				return [2, window.localStorage.clear()];
			});
		});
	},
	removeItem: function(e) {
		return ed(nd, void 0, void 0, function() {
			return td(this, function(e) {
				throw Error("Unsupported");
			});
		});
	},
	setItem: function(e, t) {
		return ed(nd, void 0, void 0, function() {
			return td(this, function(e) {
				throw Error("Unsupported");
			});
		});
	},
	keySync: function(e) {
		return window.localStorage.key(e);
	},
	getItemSync: function(e) {
		return window.localStorage.getItem(e);
	},
	clearSync: function() {
		return window.localStorage.clear();
	},
	removeItemSync: function(e) {
		return window.localStorage.removeItem(e);
	},
	setItemSync: function(e, t) {
		return window.localStorage.setItem(e, t);
	}
};
function od(e) {
	return new Promise(function(t) {
		return setTimeout(t, e);
	});
}
function sd(e) {
	for (var t = "", n = 0; n < e; n++) t += "0123456789ABCDEFGHIJKLMNOPQRSTUVWXTZabcdefghiklmnopqrstuvwxyz"[Math.floor(61 * Math.random())];
	return t;
}
var cd = Zu.default = function() {
	function e(t) {
		this.acquiredIatSet = /* @__PURE__ */ new Set(), this.storageHandler = void 0, this.id = Date.now().toString() + sd(15), this.acquireLock = this.acquireLock.bind(this), this.releaseLock = this.releaseLock.bind(this), this.releaseLock__private__ = this.releaseLock__private__.bind(this), this.waitForSomethingToChange = this.waitForSomethingToChange.bind(this), this.refreshLockWhileAcquired = this.refreshLockWhileAcquired.bind(this), this.storageHandler = t, e.waiters === void 0 && (e.waiters = []);
	}
	return e.prototype.acquireLock = function(t, n) {
		return n === void 0 && (n = 5e3), ed(this, void 0, void 0, function() {
			var r, i, a, o, s, c, l;
			return td(this, function(u) {
				switch (u.label) {
					case 0: r = Date.now() + sd(4), i = Date.now() + n, a = id + "-" + t, o = this.storageHandler === void 0 ? ad : this.storageHandler, u.label = 1;
					case 1: return Date.now() < i ? [4, od(30)] : [3, 8];
					case 2: return u.sent(), o.getItemSync(a) === null ? (s = this.id + "-" + t + "-" + r, [4, od(Math.floor(25 * Math.random()))]) : [3, 5];
					case 3: return u.sent(), o.setItemSync(a, JSON.stringify({
						id: this.id,
						iat: r,
						timeoutKey: s,
						timeAcquired: Date.now(),
						timeRefreshed: Date.now()
					})), [4, od(30)];
					case 4: return u.sent(), (c = o.getItemSync(a)) !== null && (l = JSON.parse(c)).id === this.id && l.iat === r ? (this.acquiredIatSet.add(r), this.refreshLockWhileAcquired(a, r), [2, !0]) : [3, 7];
					case 5: return e.lockCorrector(this.storageHandler === void 0 ? ad : this.storageHandler), [4, this.waitForSomethingToChange(i)];
					case 6: u.sent(), u.label = 7;
					case 7: return r = Date.now() + sd(4), [3, 1];
					case 8: return [2, !1];
				}
			});
		});
	}, e.prototype.refreshLockWhileAcquired = function(e, t) {
		return ed(this, void 0, void 0, function() {
			var n = this;
			return td(this, function(r) {
				return setTimeout(function() {
					return ed(n, void 0, void 0, function() {
						var n, r, i;
						return td(this, function(a) {
							switch (a.label) {
								case 0: return [4, rd.default().lock(t)];
								case 1: return a.sent(), this.acquiredIatSet.has(t) ? (n = this.storageHandler === void 0 ? ad : this.storageHandler, (r = n.getItemSync(e)) === null ? (rd.default().unlock(t), [2]) : ((i = JSON.parse(r)).timeRefreshed = Date.now(), n.setItemSync(e, JSON.stringify(i)), rd.default().unlock(t), this.refreshLockWhileAcquired(e, t), [2])) : (rd.default().unlock(t), [2]);
							}
						});
					});
				}, 1e3), [2];
			});
		});
	}, e.prototype.waitForSomethingToChange = function(t) {
		return ed(this, void 0, void 0, function() {
			return td(this, function(n) {
				switch (n.label) {
					case 0: return [4, new Promise(function(n) {
						var r = !1, i = Date.now(), a = !1;
						function o() {
							if (a ||= (window.removeEventListener("storage", o), e.removeFromWaiting(o), clearTimeout(s), !0), !r) {
								r = !0;
								var t = 50 - (Date.now() - i);
								t > 0 ? setTimeout(n, t) : n(null);
							}
						}
						window.addEventListener("storage", o), e.addToWaiting(o);
						var s = setTimeout(o, Math.max(0, t - Date.now()));
					})];
					case 1: return n.sent(), [2];
				}
			});
		});
	}, e.addToWaiting = function(t) {
		this.removeFromWaiting(t), e.waiters !== void 0 && e.waiters.push(t);
	}, e.removeFromWaiting = function(t) {
		e.waiters !== void 0 && (e.waiters = e.waiters.filter(function(e) {
			return e !== t;
		}));
	}, e.notifyWaiters = function() {
		e.waiters !== void 0 && e.waiters.slice().forEach(function(e) {
			return e();
		});
	}, e.prototype.releaseLock = function(e) {
		return ed(this, void 0, void 0, function() {
			return td(this, function(t) {
				switch (t.label) {
					case 0: return [4, this.releaseLock__private__(e)];
					case 1: return [2, t.sent()];
				}
			});
		});
	}, e.prototype.releaseLock__private__ = function(t) {
		return ed(this, void 0, void 0, function() {
			var n, r, i, a;
			return td(this, function(o) {
				switch (o.label) {
					case 0: return n = this.storageHandler === void 0 ? ad : this.storageHandler, r = id + "-" + t, (i = n.getItemSync(r)) === null ? [2] : (a = JSON.parse(i)).id === this.id ? [4, rd.default().lock(a.iat)] : [3, 2];
					case 1: o.sent(), this.acquiredIatSet.delete(a.iat), n.removeItemSync(r), rd.default().unlock(a.iat), e.notifyWaiters(), o.label = 2;
					case 2: return [2];
				}
			});
		});
	}, e.lockCorrector = function(t) {
		for (var n = Date.now() - 5e3, r = t, i = [], a = 0;;) {
			var o = r.keySync(a);
			if (o === null) break;
			i.push(o), a++;
		}
		for (var s = !1, c = 0; c < i.length; c++) {
			var l = i[c];
			if (l.includes(id)) {
				var u = r.getItemSync(l);
				if (u !== null) {
					var d = JSON.parse(u);
					(d.timeRefreshed === void 0 && d.timeAcquired < n || d.timeRefreshed !== void 0 && d.timeRefreshed < n) && (r.removeItemSync(l), s = !0);
				}
			}
		}
		s && e.notifyWaiters();
	}, e.waiters = void 0, e;
}(), ld = class {
	async runWithLock(e, t, n) {
		let r = new AbortController(), i = setTimeout(() => r.abort(), t);
		try {
			return await navigator.locks.request(e, {
				mode: "exclusive",
				signal: r.signal
			}, async (e) => {
				if (clearTimeout(i), !e) throw Error("Lock not available");
				return await n();
			});
		} catch (e) {
			throw clearTimeout(i), e?.name === "AbortError" ? new Mu() : e;
		}
	}
}, ud = class {
	constructor() {
		this.activeLocks = /* @__PURE__ */ new Set(), this.lock = new cd(), this.pagehideHandler = () => {
			this.activeLocks.forEach((e) => this.lock.releaseLock(e)), this.activeLocks.clear();
		};
	}
	async runWithLock(e, t, n) {
		let r = !1;
		for (let n = 0; n < 10 && !r; n++) r = await this.lock.acquireLock(e, t);
		if (!r) throw new Mu();
		this.activeLocks.add(e), this.activeLocks.size === 1 && typeof window < "u" && window.addEventListener("pagehide", this.pagehideHandler);
		try {
			return await n();
		} finally {
			this.activeLocks.delete(e), await this.lock.releaseLock(e), this.activeLocks.size === 0 && typeof window < "u" && window.removeEventListener("pagehide", this.pagehideHandler);
		}
	}
}, dd = null, fd = new TextEncoder(), pd = new TextDecoder();
function md(e) {
	return typeof e == "string" ? fd.encode(e) : pd.decode(e);
}
function hd(e) {
	if (typeof e.modulusLength != "number" || e.modulusLength < 2048) throw new yd(`${e.name} modulusLength must be at least 2048 bits`);
}
var gd;
if (Uint8Array.prototype.toBase64) gd = (e) => (e instanceof ArrayBuffer && (e = new Uint8Array(e)), e.toBase64({
	alphabet: "base64url",
	omitPadding: !0
}));
else {
	let e = 32768;
	gd = (t) => {
		t instanceof ArrayBuffer && (t = new Uint8Array(t));
		let n = [];
		for (let r = 0; r < t.byteLength; r += e) n.push(String.fromCharCode.apply(null, t.subarray(r, r + e)));
		return btoa(n.join("")).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
	};
}
function _d(e) {
	return gd(e);
}
var vd = class extends Error {
	constructor(e) {
		var t;
		super(e ?? "operation not supported"), this.name = this.constructor.name, (t = Error.captureStackTrace) == null || t.call(Error, this, this.constructor);
	}
}, yd = class extends Error {
	constructor(e) {
		var t;
		super(e), this.name = this.constructor.name, (t = Error.captureStackTrace) == null || t.call(Error, this, this.constructor);
	}
};
function bd(e) {
	switch (e.algorithm.name) {
		case "RSA-PSS": return function(e) {
			if (e.algorithm.hash.name === "SHA-256") return "PS256";
			throw new vd("unsupported RsaHashedKeyAlgorithm hash name");
		}(e);
		case "RSASSA-PKCS1-v1_5": return function(e) {
			if (e.algorithm.hash.name === "SHA-256") return "RS256";
			throw new vd("unsupported RsaHashedKeyAlgorithm hash name");
		}(e);
		case "ECDSA": return function(e) {
			if (e.algorithm.namedCurve === "P-256") return "ES256";
			throw new vd("unsupported EcKeyAlgorithm namedCurve");
		}(e);
		case "Ed25519": return "Ed25519";
		default: throw new vd("unsupported CryptoKey algorithm name");
	}
}
function xd(e) {
	return e instanceof CryptoKey;
}
function Sd(e) {
	return xd(e) && e.type === "public";
}
async function Cd(e, t, n, r, i, a) {
	let o = e?.privateKey, s = e?.publicKey;
	if (!xd(c = o) || c.type !== "private") throw TypeError("\"keypair.privateKey\" must be a private CryptoKey");
	var c;
	if (!Sd(s)) throw TypeError("\"keypair.publicKey\" must be a public CryptoKey");
	if (!0 !== s.extractable) throw TypeError("\"keypair.publicKey.extractable\" must be true");
	if (typeof t != "string") throw TypeError("\"htu\" must be a string");
	if (typeof n != "string") throw TypeError("\"htm\" must be a string");
	if (r !== void 0 && typeof r != "string") throw TypeError("\"nonce\" must be a string or undefined");
	if (i !== void 0 && typeof i != "string") throw TypeError("\"accessToken\" must be a string or undefined");
	if (a !== void 0 && (typeof a != "object" || !a || Array.isArray(a))) throw TypeError("\"additional\" must be an object");
	return async function(e, t, n) {
		if (!1 === n.usages.includes("sign")) throw TypeError("private CryptoKey instances used for signing assertions must include \"sign\" in their \"usages\"");
		let r = `${_d(md(JSON.stringify(e)))}.${_d(md(JSON.stringify(t)))}`;
		return `${r}.${_d(await crypto.subtle.sign(function(e) {
			switch (e.algorithm.name) {
				case "ECDSA": return {
					name: e.algorithm.name,
					hash: "SHA-256"
				};
				case "RSA-PSS": return hd(e.algorithm), {
					name: e.algorithm.name,
					saltLength: 32
				};
				case "RSASSA-PKCS1-v1_5": return hd(e.algorithm), { name: e.algorithm.name };
				case "Ed25519": return { name: e.algorithm.name };
			}
			throw new vd();
		}(n), n, md(r)))}`;
	}({
		alg: bd(o),
		typ: "dpop+jwt",
		jwk: await wd(s)
	}, Object.assign(Object.assign({}, a), {
		iat: Math.floor(Date.now() / 1e3),
		jti: crypto.randomUUID(),
		htm: n,
		nonce: r,
		htu: t,
		ath: i ? _d(await crypto.subtle.digest("SHA-256", md(i))) : void 0
	}), o);
}
async function wd(e) {
	let { kty: t, e: n, n: r, x: i, y: a, crv: o } = await crypto.subtle.exportKey("jwk", e);
	return {
		kty: t,
		crv: o,
		e: n,
		n: r,
		x: i,
		y: a
	};
}
var Td = "dpop-nonce", Ed = [
	"authorization_code",
	"refresh_token",
	"urn:ietf:params:oauth:grant-type:token-exchange",
	"http://auth0.com/oauth/grant-type/mfa-oob",
	"http://auth0.com/oauth/grant-type/mfa-otp",
	"http://auth0.com/oauth/grant-type/mfa-recovery-code"
], Dd = (e, t) => new Promise(function(n, r) {
	let i = new MessageChannel();
	i.port1.onmessage = function(e) {
		e.data.error ? r(Error(e.data.error)) : n(e.data), i.port1.close();
	}, t.postMessage(e, [i.port2]);
}), Od = (e, t, n) => {
	let r = new AbortController(), i;
	return t.signal = r.signal, Promise.race([fetch(e, t), new Promise((e, t) => {
		i = setTimeout(() => {
			r.abort(), t(/* @__PURE__ */ Error("Timeout when executing 'fetch'"));
		}, n);
	})]).finally(() => {
		clearTimeout(i);
	});
}, kd = async function(e, t, n, r, i, a) {
	let o = arguments.length > 6 && arguments[6] !== void 0 ? arguments[6] : Tu;
	return i ? (async (e, t, n, r, i, a, o, s) => Dd({
		type: "refresh",
		auth: {
			audience: t,
			scope: n
		},
		timeout: i,
		fetchUrl: e,
		fetchOptions: r,
		useFormData: o,
		useMrrt: s
	}, a))(e, t, n, r, o, i, a, arguments.length > 7 ? arguments[7] : void 0) : (async (e, t, n) => {
		let r = await Od(e, t, n);
		return {
			ok: r.ok,
			json: await r.json(),
			headers: (i = r.headers, [...i].reduce((e, t) => {
				let [n, r] = t;
				return e[n] = r, e;
			}, {}))
		};
		var i;
	})(e, r, o);
};
async function Ad(e, t, n, r, i, a, o, s, c, l) {
	if (c) {
		let t = await c.generateProof({
			url: e,
			method: i.method || "GET",
			nonce: await c.getNonce()
		});
		i.headers = Object.assign(Object.assign({}, i.headers), { dpop: t });
	}
	let u, d = null;
	for (let c = 0; c < 3; c++) try {
		u = await kd(e, n, r, i, a, o, t, s), d = null;
		break;
	} catch (e) {
		d = e;
	}
	if (d) throw d;
	let f = u.json, { error: p, error_description: m } = f, h = Cu(f, ["error", "error_description"]), { headers: g, ok: _ } = u, v;
	if (c && (v = g[Td], v && await c.setNonce(v)), !_) {
		let u = m || `HTTP error. Unable to fetch ${e}`;
		if (p === "mfa_required") throw new Iu(p, u, h.mfa_token, h.mfa_requirements);
		if (p === "missing_refresh_token") throw new Lu(n, r);
		if (p === "use_dpop_nonce") {
			if (!c || !v || l) throw new zu(v);
			return Ad(e, t, n, r, i, a, o, s, c, !0);
		}
		throw new z(p || "request_error", u);
	}
	return h;
}
async function jd(e, t) {
	var { baseUrl: n, timeout: r, audience: i, scope: a, auth0Client: o, useFormData: s, useMrrt: c, dpop: l } = e, u = Cu(e, [
		"baseUrl",
		"timeout",
		"audience",
		"scope",
		"auth0Client",
		"useFormData",
		"useMrrt",
		"dpop"
	]);
	let d = u.grant_type === "urn:ietf:params:oauth:grant-type:token-exchange", f = u.grant_type === "refresh_token" && c, p = Object.assign(Object.assign(Object.assign(Object.assign({}, u), d && i && { audience: i }), d && a && { scope: a }), f && {
		audience: i,
		scope: a
	}), m = s ? Ku(p) : JSON.stringify(p), h = (g = u.grant_type, Ed.includes(g));
	var g;
	return await Ad(`${n}/oauth/token`, r, i || ku, a, {
		method: "POST",
		body: m,
		headers: {
			"Content-Type": s ? "application/x-www-form-urlencoded" : "application/json",
			"Auth0-Client": btoa(JSON.stringify(Gu(o || Du)))
		}
	}, t, s, c, h ? l : void 0);
}
var Md = function() {
	return (e = [...arguments].filter(Boolean).join(" ").trim().split(/\s+/), Array.from(new Set(e))).join(" ");
	var e;
}, Nd = (e, t, n) => {
	let r;
	return n && (r = e[n]), r ||= e[ku], Md(r, t);
}, Pd = "@@auth0spajs@@", Fd = "@@user@@", Id = class e {
	constructor(e) {
		let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Pd, n = arguments.length > 2 ? arguments[2] : void 0;
		this.prefix = t, this.suffix = n, this.clientId = e.clientId, this.scope = e.scope, this.audience = e.audience;
	}
	toKey() {
		return [
			this.prefix,
			this.clientId,
			this.audience,
			this.scope,
			this.suffix
		].filter(Boolean).join("::");
	}
	static fromKey(t) {
		let [n, r, i, a] = t.split("::");
		return new e({
			clientId: r,
			scope: a,
			audience: i
		}, n);
	}
	static fromCacheEntry(t) {
		let { scope: n, audience: r, client_id: i } = t;
		return new e({
			scope: n,
			audience: r,
			clientId: i
		});
	}
}, Ld = class {
	set(e, t) {
		localStorage.setItem(e, JSON.stringify(t));
	}
	get(e) {
		let t = window.localStorage.getItem(e);
		if (t) try {
			return JSON.parse(t);
		} catch {
			return;
		}
	}
	remove(e) {
		localStorage.removeItem(e);
	}
	allKeys() {
		return Object.keys(window.localStorage).filter((e) => e.startsWith(Pd));
	}
}, Rd = class {
	constructor() {
		this.enclosedCache = function() {
			let e = {};
			return {
				set(t, n) {
					e[t] = n;
				},
				get(t) {
					let n = e[t];
					if (n) return n;
				},
				remove(t) {
					delete e[t];
				},
				allKeys: () => Object.keys(e)
			};
		}();
	}
}, zd = class {
	constructor(e, t, n) {
		this.cache = e, this.keyManifest = t, this.nowProvider = n || Ou;
	}
	async setIdToken(e, t, n) {
		let r = this.getIdTokenCacheKey(e);
		await this.cache.set(r, {
			id_token: t,
			decodedToken: n
		}), await this.keyManifest?.add(r);
	}
	async getIdToken(e) {
		let t = await this.cache.get(this.getIdTokenCacheKey(e.clientId));
		if (!t && e.scope && e.audience) {
			let t = await this.get(e);
			return !t || !t.id_token || !t.decodedToken ? void 0 : {
				id_token: t.id_token,
				decodedToken: t.decodedToken
			};
		}
		if (t) return {
			id_token: t.id_token,
			decodedToken: t.decodedToken
		};
	}
	async get(e) {
		let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, n = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], r = arguments.length > 3 ? arguments[3] : void 0, i = await this.cache.get(e.toKey()), a = e;
		if (!i) {
			let t = await this.getCacheKeys();
			if (!t) return;
			let o = this.matchExistingCacheKey(e, t);
			if (o && (i = await this.cache.get(o), a = Id.fromKey(o)), !i && n && r !== "cache-only") return this.getEntryWithRefreshToken(e, t);
		}
		if (!i) return;
		let o = await this.nowProvider(), s = Math.floor(o / 1e3);
		return i.expiresAt - t < s ? i.body.refresh_token ? this.modifiedCachedEntry(i, a) : (await this.cache.remove(a.toKey()), void await this.keyManifest?.remove(a.toKey())) : i.body;
	}
	async modifiedCachedEntry(e, t) {
		let n = {
			refresh_token: e.body.refresh_token,
			audience: e.body.audience,
			scope: e.body.scope
		}, r = {
			body: n,
			expiresAt: e.expiresAt
		};
		return await this.cache.set(t.toKey(), r), {
			refresh_token: n.refresh_token,
			audience: n.audience,
			scope: n.scope
		};
	}
	async set(e) {
		let t = new Id({
			clientId: e.client_id,
			scope: e.scope,
			audience: e.audience
		}), n = await this.wrapCacheEntry(e);
		await this.cache.set(t.toKey(), n), await this.keyManifest?.add(t.toKey());
	}
	async remove(e, t, n) {
		let r = new Id({
			clientId: e,
			scope: n,
			audience: t
		});
		await this.cache.remove(r.toKey());
	}
	async stripRefreshToken(e) {
		let t = await this.getCacheKeys();
		if (t) for (let n of t) {
			let t = await this.cache.get(n);
			t?.body?.refresh_token === e && (delete t.body.refresh_token, await this.cache.set(n, t));
		}
	}
	async clear(e) {
		let t = await this.getCacheKeys();
		t && (await t.filter((t) => !e || t.includes(e)).reduce(async (e, t) => {
			await e, await this.cache.remove(t);
		}, Promise.resolve()), await this.keyManifest?.clear());
	}
	async wrapCacheEntry(e) {
		let t = await this.nowProvider();
		return {
			body: e,
			expiresAt: Math.floor(t / 1e3) + e.expires_in
		};
	}
	async getCacheKeys() {
		return this.keyManifest ? (await this.keyManifest.get())?.keys : this.cache.allKeys ? this.cache.allKeys() : void 0;
	}
	getIdTokenCacheKey(e) {
		return new Id({ clientId: e }, Pd, Fd).toKey();
	}
	matchExistingCacheKey(e, t) {
		return t.filter((t) => {
			let n = Id.fromKey(t), r = new Set(n.scope && n.scope.split(" ")), i = e.scope?.split(" ") || [], a = n.scope && i.reduce((e, t) => e && r.has(t), !0);
			return n.prefix === Pd && n.clientId === e.clientId && n.audience === e.audience && a;
		})[0];
	}
	async getEntryWithRefreshToken(e, t) {
		for (let n of t) {
			let t = Id.fromKey(n);
			if (t.prefix === Pd && t.clientId === e.clientId) {
				let e = await this.cache.get(n);
				if (e?.body?.refresh_token) return {
					refresh_token: e.body.refresh_token,
					audience: e.body.audience,
					scope: e.body.scope
				};
			}
		}
	}
	async getRefreshTokensByAudience(e, t) {
		var n;
		let r = await this.getCacheKeys();
		if (!r) return [];
		let i = /* @__PURE__ */ new Set();
		for (let a of r) {
			let r = Id.fromKey(a);
			if (r.prefix === Pd && r.clientId === t && r.audience === e) {
				let e = await this.cache.get(a);
				(n = e?.body) != null && n.refresh_token && i.add(e.body.refresh_token);
			}
		}
		return Array.from(i);
	}
	async updateEntry(e, t) {
		let n = await this.getCacheKeys();
		if (n) for (let r of n) {
			let n = await this.cache.get(r);
			n?.body?.refresh_token === e && (n.body.refresh_token = t, await this.cache.set(r, n));
		}
	}
}, Bd = class {
	constructor(e, t, n) {
		this.storage = e, this.clientId = t, this.cookieDomain = n, this.storageKey = `a0.spajs.txs.${this.clientId}`;
	}
	create(e) {
		this.storage.save(this.storageKey, e, {
			daysUntilExpire: 1,
			cookieDomain: this.cookieDomain
		});
	}
	get() {
		return this.storage.get(this.storageKey);
	}
	remove() {
		this.storage.remove(this.storageKey, { cookieDomain: this.cookieDomain });
	}
}, Vd = (e) => typeof e == "number", Hd = /* @__PURE__ */ "iss.aud.exp.nbf.iat.jti.azp.nonce.auth_time.at_hash.c_hash.acr.amr.sub_jwk.cnf.sip_from_tag.sip_date.sip_callid.sip_cseq_num.sip_via_branch.orig.dest.mky.events.toe.txn.rph.sid.vot.vtm".split("."), Ud = Xu && Xu.__assign || function() {
	return Ud = Object.assign || function(e) {
		for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
		return e;
	}, Ud.apply(this, arguments);
};
function Wd(e, t) {
	if (!t) return "";
	var n = "; " + e;
	return !0 === t ? n : n + "=" + t;
}
var Gd = function(e) {
	return function(e) {
		for (var t = {}, n = e ? e.split("; ") : [], r = /(%[\dA-F]{2})+/gi, i = 0; i < n.length; i++) {
			var a = n[i].split("="), o = a.slice(1).join("=");
			o.charAt(0) === "\"" && (o = o.slice(1, -1));
			try {
				t[a[0].replace(r, decodeURIComponent)] = o.replace(r, decodeURIComponent);
			} catch {}
		}
		return t;
	}(document.cookie)[e];
};
function Kd(e, t, n) {
	document.cookie = function(e, t, n) {
		return encodeURIComponent(e).replace(/%(23|24|26|2B|5E|60|7C)/g, decodeURIComponent).replace(/\(/g, "%28").replace(/\)/g, "%29") + "=" + encodeURIComponent(t).replace(/%(23|24|26|2B|3A|3C|3E|3D|2F|3F|40|5B|5D|5E|60|7B|7D|7C)/g, decodeURIComponent) + function(e) {
			if (typeof e.expires == "number") {
				var t = /* @__PURE__ */ new Date();
				t.setMilliseconds(t.getMilliseconds() + 864e5 * e.expires), e.expires = t;
			}
			return Wd("Expires", e.expires ? e.expires.toUTCString() : "") + Wd("Domain", e.domain) + Wd("Path", e.path) + Wd("Secure", e.secure) + Wd("SameSite", e.sameSite);
		}(n);
	}(e, t, Ud({ path: "/" }, n));
}
var qd = Kd, Jd = function(e, t) {
	Kd(e, "", Ud(Ud({}, t), { expires: -1 }));
}, Yd = {
	get(e) {
		let t = Gd(e);
		if (t !== void 0) return JSON.parse(t);
	},
	save(e, t, n) {
		let r = {};
		window.location.protocol === "https:" && (r = {
			secure: !0,
			sameSite: "none"
		}), n != null && n.daysUntilExpire && (r.expires = n.daysUntilExpire), n != null && n.cookieDomain && (r.domain = n.cookieDomain), qd(e, JSON.stringify(t), r);
	},
	remove(e, t) {
		let n = {};
		t != null && t.cookieDomain && (n.domain = t.cookieDomain), Jd(e, n);
	}
}, Xd = "_legacy_", Zd = {
	get: (e) => Yd.get(e) || Yd.get(`${Xd}${e}`),
	save(e, t, n) {
		let r = {};
		window.location.protocol === "https:" && (r = { secure: !0 }), n != null && n.daysUntilExpire && (r.expires = n.daysUntilExpire), n != null && n.cookieDomain && (r.domain = n.cookieDomain), qd(`${Xd}${e}`, JSON.stringify(t), r), Yd.save(e, t, n);
	},
	remove(e, t) {
		let n = {};
		t != null && t.cookieDomain && (n.domain = t.cookieDomain), Jd(e, n), Yd.remove(e, t), Yd.remove(`${Xd}${e}`, t);
	}
}, Qd = {
	get(e) {
		if (typeof sessionStorage > "u") return;
		let t = sessionStorage.getItem(e);
		return t == null ? void 0 : JSON.parse(t);
	},
	save(e, t) {
		sessionStorage.setItem(e, JSON.stringify(t));
	},
	remove(e) {
		sessionStorage.removeItem(e);
	}
}, $d;
(function(e) {
	e.Code = "code", e.ConnectCode = "connect_code";
})($d ||= {});
var ef, tf = function(e) {
	return ef ||= function(e, t, n) {
		var r = t === void 0 ? null : t, i = function(e, t) {
			var n = atob(e);
			if (t) {
				for (var r = new Uint8Array(n.length), i = 0, a = n.length; i < a; ++i) r[i] = n.charCodeAt(i);
				return String.fromCharCode.apply(null, new Uint16Array(r.buffer));
			}
			return n;
		}(e, n !== void 0 && n), a = i.indexOf("\n", 10) + 1, o = i.substring(a) + (r ? "//# sourceMappingURL=" + r : ""), s = new Blob([o], { type: "application/javascript" });
		return URL.createObjectURL(s);
	}("Lyogcm9sbHVwLXBsdWdpbi13ZWItd29ya2VyLWxvYWRlciAqLwohZnVuY3Rpb24oKXsidXNlIHN0cmljdCI7Y2xhc3MgZSBleHRlbmRzIEVycm9ye2NvbnN0cnVjdG9yKHQscil7c3VwZXIociksdGhpcy5lcnJvcj10LHRoaXMuZXJyb3JfZGVzY3JpcHRpb249cixPYmplY3Quc2V0UHJvdG90eXBlT2YodGhpcyxlLnByb3RvdHlwZSl9c3RhdGljIGZyb21QYXlsb2FkKHQpe2xldHtlcnJvcjpyLGVycm9yX2Rlc2NyaXB0aW9uOm99PXQ7cmV0dXJuIG5ldyBlKHIsbyl9fWNsYXNzIHQgZXh0ZW5kcyBle2NvbnN0cnVjdG9yKGUsbyl7c3VwZXIoIm1pc3NpbmdfcmVmcmVzaF90b2tlbiIsIk1pc3NpbmcgUmVmcmVzaCBUb2tlbiAoYXVkaWVuY2U6ICciLmNvbmNhdChyKGUsWyJkZWZhdWx0Il0pLCInLCBzY29wZTogJyIpLmNvbmNhdChyKG8pLCInKSIpKSx0aGlzLmF1ZGllbmNlPWUsdGhpcy5zY29wZT1vLE9iamVjdC5zZXRQcm90b3R5cGVPZih0aGlzLHQucHJvdG90eXBlKX19ZnVuY3Rpb24gcihlKXtyZXR1cm4gZSYmIShhcmd1bWVudHMubGVuZ3RoPjEmJnZvaWQgMCE9PWFyZ3VtZW50c1sxXT9hcmd1bWVudHNbMV06W10pLmluY2x1ZGVzKGUpP2U6IiJ9ImZ1bmN0aW9uIj09dHlwZW9mIFN1cHByZXNzZWRFcnJvciYmU3VwcHJlc3NlZEVycm9yO2NvbnN0IG89ZT0+e3ZhcntjbGllbnRJZDp0fT1lLHI9ZnVuY3Rpb24oZSx0KXt2YXIgcj17fTtmb3IodmFyIG8gaW4gZSlPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwoZSxvKSYmdC5pbmRleE9mKG8pPDAmJihyW29dPWVbb10pO2lmKG51bGwhPWUmJiJmdW5jdGlvbiI9PXR5cGVvZiBPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKXt2YXIgcz0wO2ZvcihvPU9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZSk7czxvLmxlbmd0aDtzKyspdC5pbmRleE9mKG9bc10pPDAmJk9iamVjdC5wcm90b3R5cGUucHJvcGVydHlJc0VudW1lcmFibGUuY2FsbChlLG9bc10pJiYocltvW3NdXT1lW29bc11dKX1yZXR1cm4gcn0oZSxbImNsaWVudElkIl0pO3JldHVybiBuZXcgVVJMU2VhcmNoUGFyYW1zKChlPT5PYmplY3Qua2V5cyhlKS5maWx0ZXIodD0+dm9pZCAwIT09ZVt0XSkucmVkdWNlKCh0LHIpPT5PYmplY3QuYXNzaWduKE9iamVjdC5hc3NpZ24oe30sdCkse1tyXTplW3JdfSkse30pKShPYmplY3QuYXNzaWduKHtjbGllbnRfaWQ6dH0scikpKS50b1N0cmluZygpfTtsZXQgcz17fSxuPW51bGw7Y29uc3QgaT0oZSx0KT0+IiIuY29uY2F0KGUsInwiKS5jb25jYXQodCksYT0oZSx0KT0+dC5zdGFydHNXaXRoKCIiLmNvbmNhdChlLCJ8IikpLGM9ZT0+e09iamVjdC5lbnRyaWVzKHMpLmZvckVhY2godD0+e2xldFtyLG9dPXQ7bz09PWUmJmRlbGV0ZSBzW3JdfSl9LGw9ZT0+e2NvbnN0IHQ9bmV3IFVSTFNlYXJjaFBhcmFtcyhlKSxyPXt9O3JldHVybiB0LmZvckVhY2goKGUsdCk9PntyW3RdPWV9KSxyfSxmPWFzeW5jIGU9PntsZXQgcixuLHtkYXRhOnt0aW1lb3V0OmMsYXV0aDpmLGZldGNoVXJsOnUsZmV0Y2hPcHRpb25zOmgsdXNlRm9ybURhdGE6ZCx1c2VNcnJ0OnB9LHBvcnRzOltnXX09ZSx5PXt9O2NvbnN0e2F1ZGllbmNlOmIsc2NvcGU6T309Znx8e307dHJ5e2NvbnN0IGU9ZD9sKGguYm9keSk6SlNPTi5wYXJzZShoLmJvZHkpO2lmKCFlLnJlZnJlc2hfdG9rZW4mJiJyZWZyZXNoX3Rva2VuIj09PWUuZ3JhbnRfdHlwZSl7aWYobj0oKGUsdCk9PnNbaShlLHQpXSkoYixPKSwhbiYmcCl7Y29uc3QgZT1zLmxhdGVzdF9yZWZyZXNoX3Rva2VuLHQ9KChlLHQpPT4hIU9iamVjdC5rZXlzKHMpLmZpbmQocj0+e2lmKCJsYXRlc3RfcmVmcmVzaF90b2tlbiIhPT1yKXtjb25zdCBvPWEodCxyKSxzPXIuc3BsaXQoInwiKVsxXS5zcGxpdCgiICIpLG49ZS5zcGxpdCgiICIpLmV2ZXJ5KGU9PnMuaW5jbHVkZXMoZSkpO3JldHVybiBvJiZufX0pKShPLGIpO2UmJiF0JiYobj1lKX1pZighbil0aHJvdyBuZXcgdChiLE8pO2guYm9keT1kP28oT2JqZWN0LmFzc2lnbihPYmplY3QuYXNzaWduKHt9LGUpLHtyZWZyZXNoX3Rva2VuOm59KSk6SlNPTi5zdHJpbmdpZnkoT2JqZWN0LmFzc2lnbihPYmplY3QuYXNzaWduKHt9LGUpLHtyZWZyZXNoX3Rva2VuOm59KSl9bGV0IGYsdzsiZnVuY3Rpb24iPT10eXBlb2YgQWJvcnRDb250cm9sbGVyJiYoZj1uZXcgQWJvcnRDb250cm9sbGVyLGguc2lnbmFsPWYuc2lnbmFsKTt0cnl7dz1hd2FpdCBQcm9taXNlLnJhY2UoWyhtPWMsbmV3IFByb21pc2UoZT0+c2V0VGltZW91dChlLG0pKSksZmV0Y2godSxPYmplY3QuYXNzaWduKHt9LGgpKV0pfWNhdGNoKGUpe3JldHVybiB2b2lkIGcucG9zdE1lc3NhZ2Uoe2Vycm9yOmUubWVzc2FnZX0pfWlmKCF3KXJldHVybiBmJiZmLmFib3J0KCksdm9pZCBnLnBvc3RNZXNzYWdlKHtlcnJvcjoiVGltZW91dCB3aGVuIGV4ZWN1dGluZyAnZmV0Y2gnIn0pO189dy5oZWFkZXJzLHk9Wy4uLl9dLnJlZHVjZSgoZSx0KT0+e2xldFtyLG9dPXQ7cmV0dXJuIGVbcl09byxlfSx7fSkscj1hd2FpdCB3Lmpzb24oKSxyLnJlZnJlc2hfdG9rZW4/KHAmJihzLmxhdGVzdF9yZWZyZXNoX3Rva2VuPXIucmVmcmVzaF90b2tlbixrPW4saj1yLnJlZnJlc2hfdG9rZW4sT2JqZWN0LmVudHJpZXMocykuZm9yRWFjaChlPT57bGV0W3Qscl09ZTtyPT09ayYmKHNbdF09ail9KSksKChlLHQscik9PntzW2kodCxyKV09ZX0pKHIucmVmcmVzaF90b2tlbixiLE8pLGRlbGV0ZSByLnJlZnJlc2hfdG9rZW4pOigoZSx0KT0+e2RlbGV0ZSBzW2koZSx0KV19KShiLE8pLGcucG9zdE1lc3NhZ2Uoe29rOncub2ssanNvbjpyLGhlYWRlcnM6eX0pfWNhdGNoKGUpe2cucG9zdE1lc3NhZ2Uoe29rOiExLGpzb246e2Vycm9yOmUuZXJyb3IsZXJyb3JfZGVzY3JpcHRpb246ZS5tZXNzYWdlfSxoZWFkZXJzOnl9KX12YXIgayxqLF8sbX0sdT1hc3luYyBlPT57bGV0e2RhdGE6e3RpbWVvdXQ6dCxhdXRoOnIsZmV0Y2hVcmw6bixmZXRjaE9wdGlvbnM6aSx1c2VGb3JtRGF0YTpmfSxwb3J0czpbdV19PWU7Y29uc3R7YXVkaWVuY2U6aH09cnx8e307dHJ5e2NvbnN0IGU9KGU9Pntjb25zdCB0PW5ldyBTZXQ7cmV0dXJuIE9iamVjdC5lbnRyaWVzKHMpLmZvckVhY2gocj0+e2xldFtvLHNdPXI7YShlLG8pJiZ0LmFkZChzKX0pLEFycmF5LmZyb20odCl9KShoKTtpZigwPT09ZS5sZW5ndGgpcmV0dXJuIHZvaWQgdS5wb3N0TWVzc2FnZSh7b2s6ITB9KTtjb25zdCByPWY/bChpLmJvZHkpOkpTT04ucGFyc2UoaS5ib2R5KTtmb3IoY29uc3QgcyBvZiBlKXtjb25zdCBlPWY/byhPYmplY3QuYXNzaWduKE9iamVjdC5hc3NpZ24oe30scikse3Rva2VuOnN9KSk6SlNPTi5zdHJpbmdpZnkoT2JqZWN0LmFzc2lnbihPYmplY3QuYXNzaWduKHt9LHIpLHt0b2tlbjpzfSkpO2xldCBhLGwsaCxkOyJmdW5jdGlvbiI9PXR5cGVvZiBBYm9ydENvbnRyb2xsZXImJihhPW5ldyBBYm9ydENvbnRyb2xsZXIsbD1hLnNpZ25hbCk7dHJ5e2Q9YXdhaXQgUHJvbWlzZS5yYWNlKFtuZXcgUHJvbWlzZShlPT57aD1zZXRUaW1lb3V0KGUsdCl9KSxmZXRjaChuLE9iamVjdC5hc3NpZ24oT2JqZWN0LmFzc2lnbih7fSxpKSx7Ym9keTplLHNpZ25hbDpsfSkpXSkuZmluYWxseSgoKT0+Y2xlYXJUaW1lb3V0KGgpKX1jYXRjaChlKXtyZXR1cm4gdm9pZCB1LnBvc3RNZXNzYWdlKHtlcnJvcjplLm1lc3NhZ2V9KX1pZighZClyZXR1cm4gYSYmYS5hYm9ydCgpLHZvaWQgdS5wb3N0TWVzc2FnZSh7ZXJyb3I6IlRpbWVvdXQgd2hlbiBleGVjdXRpbmcgJ2ZldGNoJyJ9KTtpZighZC5vayl7bGV0IGU7dHJ5e2NvbnN0e2Vycm9yX2Rlc2NyaXB0aW9uOnR9PUpTT04ucGFyc2UoYXdhaXQgZC50ZXh0KCkpO2U9dH1jYXRjaChlKXt9cmV0dXJuIHZvaWQgdS5wb3N0TWVzc2FnZSh7ZXJyb3I6ZXx8IkhUVFAgZXJyb3IgIi5jb25jYXQoZC5zdGF0dXMpfSl9YyhzKX11LnBvc3RNZXNzYWdlKHtvazohMH0pfWNhdGNoKGUpe3UucG9zdE1lc3NhZ2Uoe2Vycm9yOmUubWVzc2FnZXx8IlVua25vd24gZXJyb3IgZHVyaW5nIHRva2VuIHJldm9jYXRpb24ifSl9fSxoPShlLHQpPT57aWYoIW4pcmV0dXJuITE7dHJ5e2NvbnN0IHI9bmV3IFVSTChuKS5vcmlnaW4sbz1uZXcgVVJMKGUuZmV0Y2hVcmwpO3JldHVybiBvLm9yaWdpbj09PXImJm8ucGF0aG5hbWU9PT10fWNhdGNoKGUpe3JldHVybiExfX07YWRkRXZlbnRMaXN0ZW5lcigibWVzc2FnZSIsZT0+e2NvbnN0e2RhdGE6dCxwb3J0czpyfT1lLFtvXT1yO2lmKCEoInR5cGUiaW4gdCl8fCJpbml0IiE9PXQudHlwZSlyZXR1cm4idHlwZSJpbiB0JiYiY2xlYXIiPT09dC50eXBlPyhzPXt9LHZvaWQobnVsbD09b3x8by5wb3N0TWVzc2FnZSh7b2s6ITB9KSkpOiJ0eXBlImluIHQmJiJyZXZva2UiPT09dC50eXBlP2godCwiL29hdXRoL3Jldm9rZSIpP3ZvaWQgdShlKTp2b2lkKG51bGw9PW98fG8ucG9zdE1lc3NhZ2Uoe29rOiExLGpzb246e2Vycm9yOiJpbnZhbGlkX2ZldGNoX3VybCIsZXJyb3JfZGVzY3JpcHRpb246IlVuYXV0aG9yaXplZCBmZXRjaCBVUkwifSxoZWFkZXJzOnt9fSkpOnZvaWQoImZldGNoVXJsImluIHQmJmgodCwiL29hdXRoL3Rva2VuIik/ZihlKTpudWxsPT1vfHxvLnBvc3RNZXNzYWdlKHtvazohMSxqc29uOntlcnJvcjoiaW52YWxpZF9mZXRjaF91cmwiLGVycm9yX2Rlc2NyaXB0aW9uOiJVbmF1dGhvcml6ZWQgZmV0Y2ggVVJMIn0saGVhZGVyczp7fX0pKTtpZihudWxsPT09bil0cnl7bmV3IFVSTCh0LmFsbG93ZWRCYXNlVXJsKSxuPXQuYWxsb3dlZEJhc2VVcmx9Y2F0Y2goZSl7cmV0dXJufX0pfSgpOwoK", null, !1), new Worker(ef, e);
}, nf = {}, rf = class {
	constructor(e, t) {
		this.cache = e, this.clientId = t, this.manifestKey = this.createManifestKeyFrom(this.clientId);
	}
	async add(e) {
		let t = new Set((await this.cache.get(this.manifestKey))?.keys || []);
		t.add(e), await this.cache.set(this.manifestKey, { keys: [...t] });
	}
	async remove(e) {
		let t = await this.cache.get(this.manifestKey);
		if (t) {
			let n = new Set(t.keys);
			return n.delete(e), n.size > 0 ? await this.cache.set(this.manifestKey, { keys: [...n] }) : await this.cache.remove(this.manifestKey);
		}
	}
	get() {
		return this.cache.get(this.manifestKey);
	}
	clear() {
		return this.cache.remove(this.manifestKey);
	}
	createManifestKeyFrom(e) {
		return `${Pd}::${e}`;
	}
}, af = "auth0.is.authenticated", of = {
	memory: () => new Rd().enclosedCache,
	localstorage: () => new Ld()
}, sf = (e) => of[e], cf = (e) => {
	let { openUrl: t, onRedirect: n } = e, r = Cu(e, ["openUrl", "onRedirect"]);
	return Object.assign(Object.assign({}, r), { openUrl: !1 === t || t ? t : n });
}, lf = (e, t) => {
	let n = t?.split(" ") || [];
	return (e?.split(" ") || []).every((e) => n.includes(e));
}, uf = {
	NONCE: "nonce",
	KEYPAIR: "keypair"
}, df = class {
	constructor(e) {
		this.clientId = e;
	}
	getVersion() {
		return 1;
	}
	createDbHandle() {
		let e = window.indexedDB.open("auth0-spa-js", this.getVersion());
		return new Promise((t, n) => {
			e.onupgradeneeded = () => Object.values(uf).forEach((t) => e.result.createObjectStore(t)), e.onerror = () => n(e.error), e.onsuccess = () => t(e.result);
		});
	}
	async getDbHandle() {
		return this.dbHandle ||= await this.createDbHandle(), this.dbHandle;
	}
	async executeDbRequest(e, t, n) {
		let r = n((await this.getDbHandle()).transaction(e, t).objectStore(e));
		return new Promise((e, t) => {
			r.onsuccess = () => e(r.result), r.onerror = () => t(r.error);
		});
	}
	buildKey(e) {
		let t = e ? `_${e}` : "auth0";
		return `${this.clientId}::${t}`;
	}
	setNonce(e, t) {
		return this.save(uf.NONCE, this.buildKey(t), e);
	}
	setKeyPair(e) {
		return this.save(uf.KEYPAIR, this.buildKey(), e);
	}
	async save(e, t, n) {
		await this.executeDbRequest(e, "readwrite", (e) => e.put(n, t));
	}
	findNonce(e) {
		return this.find(uf.NONCE, this.buildKey(e));
	}
	findKeyPair() {
		return this.find(uf.KEYPAIR, this.buildKey());
	}
	find(e, t) {
		return this.executeDbRequest(e, "readonly", (e) => e.get(t));
	}
	async deleteBy(e, t) {
		(await this.executeDbRequest(e, "readonly", (e) => e.getAllKeys()))?.filter(t).map((t) => this.executeDbRequest(e, "readwrite", (e) => e.delete(t)));
	}
	deleteByClientId(e, t) {
		return this.deleteBy(e, (e) => typeof e == "string" && e.startsWith(`${t}::`));
	}
	clearNonces() {
		return this.deleteByClientId(uf.NONCE, this.clientId);
	}
	clearKeyPairs() {
		return this.deleteByClientId(uf.KEYPAIR, this.clientId);
	}
}, ff = class {
	constructor(e) {
		this.storage = new df(e);
	}
	getNonce(e) {
		return this.storage.findNonce(e);
	}
	setNonce(e, t) {
		return this.storage.setNonce(e, t);
	}
	async getOrGenerateKeyPair() {
		let e = await this.storage.findKeyPair();
		return e || (e = await async function(e, t) {
			var n;
			let r;
			return r = {
				name: "ECDSA",
				namedCurve: "P-256"
			}, crypto.subtle.generateKey(r, (n = t?.extractable) != null && n, ["sign", "verify"]);
		}(0, { extractable: !1 }), await this.storage.setKeyPair(e)), e;
	}
	async generateProof(e) {
		let t = await this.getOrGenerateKeyPair();
		return function(e) {
			let { keyPair: t, url: n, method: r, nonce: i, accessToken: a } = e;
			return Cd(t, function(e) {
				let t = new URL(e);
				return t.search = "", t.hash = "", t.href;
			}(n), r, i, a);
		}(Object.assign({ keyPair: t }, e));
	}
	async calculateThumbprint() {
		return function(e) {
			return async function(e) {
				if (!Sd(e)) throw TypeError("\"publicKey\" must be a public CryptoKey");
				if (!0 !== e.extractable) throw TypeError("\"publicKey.extractable\" must be true");
				let t = await wd(e), n;
				switch (t.kty) {
					case "EC":
						n = {
							crv: t.crv,
							kty: t.kty,
							x: t.x,
							y: t.y
						};
						break;
					case "OKP":
						n = {
							crv: t.crv,
							kty: t.kty,
							x: t.x
						};
						break;
					case "RSA":
						n = {
							e: t.e,
							kty: t.kty,
							n: t.n
						};
						break;
					default: throw new vd("unsupported JWK kty");
				}
				return _d(await crypto.subtle.digest({ name: "SHA-256" }, md(JSON.stringify(n))));
			}(e.publicKey);
		}(await this.getOrGenerateKeyPair());
	}
	async clear() {
		await Promise.all([this.storage.clearNonces(), this.storage.clearKeyPairs()]);
	}
}, pf;
(function(e) {
	e.Bearer = "Bearer", e.DPoP = "DPoP";
})(pf ||= {});
var mf = class {
	constructor(e, t) {
		this.hooks = t, this.config = Object.assign(Object.assign({}, e), { fetch: e.fetch || (typeof window > "u" ? fetch : window.fetch.bind(window)) });
	}
	isAbsoluteUrl(e) {
		return /^(https?:)?\/\//i.test(e);
	}
	buildUrl(e, t) {
		if (t) {
			if (this.isAbsoluteUrl(t)) return t;
			if (e) return `${e.replace(/\/?\/$/, "")}/${t.replace(/^\/+/, "")}`;
		}
		throw TypeError("`url` must be absolute or `baseUrl` non-empty.");
	}
	getAccessToken(e) {
		return this.config.getAccessToken ? this.config.getAccessToken(e) : this.hooks.getAccessToken(e);
	}
	extractUrl(e) {
		return typeof e == "string" ? e : e instanceof URL ? e.href : e.url;
	}
	buildBaseRequest(e, t) {
		if (!this.config.baseUrl) return new Request(e, t);
		let n = this.buildUrl(this.config.baseUrl, this.extractUrl(e)), r = e instanceof Request ? new Request(n, e) : n;
		return new Request(r, t);
	}
	setAuthorizationHeader(e, t) {
		let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : pf.Bearer;
		e.headers.set("authorization", `${n} ${t}`);
	}
	async setDpopProofHeader(e, t) {
		if (!this.config.dpopNonceId) return;
		let n = await this.hooks.getDpopNonce(), r = await this.hooks.generateDpopProof({
			accessToken: t,
			method: e.method,
			nonce: n,
			url: e.url
		});
		e.headers.set("dpop", r);
	}
	async prepareRequest(e, t) {
		let n = await this.getAccessToken(t), r, i;
		typeof n == "string" ? (r = this.config.dpopNonceId ? pf.DPoP : pf.Bearer, i = n) : (r = n.token_type, i = n.access_token), this.setAuthorizationHeader(e, i, r), r === pf.DPoP && await this.setDpopProofHeader(e, i);
	}
	getHeader(e, t) {
		return Array.isArray(e) ? new Headers(e).get(t) || "" : typeof e.get == "function" ? e.get(t) || "" : e[t] || "";
	}
	hasUseDpopNonceError(e) {
		if (e.status !== 401) return !1;
		let t = this.getHeader(e.headers, "www-authenticate");
		return t.includes("invalid_dpop_nonce") || t.includes("use_dpop_nonce");
	}
	async handleResponse(e, t) {
		let n = this.getHeader(e.headers, Td);
		if (n && await this.hooks.setDpopNonce(n), !this.hasUseDpopNonceError(e)) return e;
		if (!n || !t.onUseDpopNonceError) throw new zu(n);
		return t.onUseDpopNonceError();
	}
	async internalFetchWithAuth(e, t, n, r) {
		let i = this.buildBaseRequest(e, t);
		await this.prepareRequest(i, r);
		let a = await this.config.fetch(i);
		return this.handleResponse(a, n);
	}
	fetchWithAuth(e, t, n) {
		let r = { onUseDpopNonceError: () => this.internalFetchWithAuth(e, t, Object.assign(Object.assign({}, r), { onUseDpopNonceError: void 0 }), n) };
		return this.internalFetchWithAuth(e, t, r, n);
	}
}, hf = class {
	constructor(e, t) {
		this.myAccountFetcher = e, this.apiBase = t;
	}
	async connectAccount(e) {
		let t = await this.myAccountFetcher.fetchWithAuth(`${this.apiBase}v1/connected-accounts/connect`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(e)
		});
		return this._handleResponse(t);
	}
	async completeAccount(e) {
		let t = await this.myAccountFetcher.fetchWithAuth(`${this.apiBase}v1/connected-accounts/complete`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(e)
		});
		return this._handleResponse(t);
	}
	async _handleResponse(e) {
		let t;
		try {
			t = await e.text(), t = JSON.parse(t);
		} catch (n) {
			throw new gf({
				type: "invalid_json",
				status: e.status,
				title: "Invalid JSON response",
				detail: t || String(n)
			});
		}
		if (e.ok) return t;
		throw new gf(t);
	}
}, gf = class e extends Error {
	constructor(t) {
		let { type: n, status: r, title: i, detail: a, validation_errors: o } = t;
		super(a), this.name = "MyAccountApiError", this.type = n, this.status = r, this.title = i, this.detail = a, this.validation_errors = o, Object.setPrototypeOf(this, e.prototype);
	}
}, _f = {
	otp: { authenticatorTypes: ["otp"] },
	sms: {
		authenticatorTypes: ["oob"],
		oobChannels: ["sms"]
	},
	email: {
		authenticatorTypes: ["oob"],
		oobChannels: ["email"]
	},
	push: {
		authenticatorTypes: ["oob"],
		oobChannels: ["auth0"]
	},
	voice: {
		authenticatorTypes: ["oob"],
		oobChannels: ["voice"]
	}
};
function vf(e, t) {
	this.v = e, this.k = t;
}
function B(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
function yf(e) {
	return new vf(e, 0);
}
function bf(e, t) {
	if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
}
function V(e, t) {
	return e.get(B(e, t));
}
function H(e, t, n) {
	bf(e, t), t.set(e, n);
}
function U(e, t, n) {
	return e.set(B(e, t), n), n;
}
function W(e, t, n) {
	return (t = function(e) {
		var t = function(e) {
			if (typeof e != "object" || !e) return e;
			var t = e[Symbol.toPrimitive];
			if (t !== void 0) {
				var n = t.call(e, "string");
				if (typeof n != "object") return n;
				throw TypeError("@@toPrimitive must return a primitive value.");
			}
			return String(e);
		}(e);
		return typeof t == "symbol" ? t : t + "";
	}(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function xf(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function G(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? xf(Object(n), !0).forEach(function(t) {
			W(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : xf(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Sf(e, t) {
	if (e == null) return {};
	var n, r, i = function(e, t) {
		if (e == null) return {};
		var n = {};
		for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
			if (t.indexOf(r) !== -1) continue;
			n[r] = e[r];
		}
		return n;
	}(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Cf(e) {
	var t, n;
	function r(t, n) {
		try {
			var a = e[t](n), o = a.value, s = o instanceof vf;
			Promise.resolve(s ? o.v : o).then(function(n) {
				if (s) {
					var c = t === "return" && o.k ? t : "next";
					if (!o.k || n.done) return r(c, n);
					n = e[c](n).value;
				}
				i(!!a.done, n);
			}, function(e) {
				r("throw", e);
			});
		} catch (e) {
			i(2, e);
		}
	}
	function i(e, i) {
		e === 2 ? t.reject(i) : t.resolve({
			value: i,
			done: e
		}), (t = t.next) ? r(t.key, t.arg) : n = null;
	}
	this._invoke = function(e, i) {
		return new Promise(function(a, o) {
			var s = {
				key: e,
				arg: i,
				resolve: a,
				reject: o,
				next: null
			};
			n ? n = n.next = s : (t = n = s, r(e, i));
		});
	}, typeof e.return != "function" && (this.return = void 0);
}
var wf, Tf, Ef;
Cf.prototype[typeof Symbol == "function" && Symbol.asyncIterator || "@@asyncIterator"] = function() {
	return this;
}, Cf.prototype.next = function(e) {
	return this._invoke("next", e);
}, Cf.prototype.throw = function(e) {
	return this._invoke("throw", e);
}, Cf.prototype.return = function(e) {
	return this._invoke("return", e);
}, (typeof navigator > "u" || (wf = navigator.userAgent) == null || (Tf = wf.startsWith) == null || !Tf.call(wf, "Mozilla/5.0 ")) && (Ef = "oauth4webapi/v3.8.5");
function Df(e, t) {
	if (e == null) return !1;
	try {
		return e instanceof t || Object.getPrototypeOf(e)[Symbol.toStringTag] === t.prototype[Symbol.toStringTag];
	} catch {
		return !1;
	}
}
var Of = "ERR_INVALID_ARG_VALUE", kf = "ERR_INVALID_ARG_TYPE";
function K(e, t, n) {
	let r = TypeError(e, { cause: n });
	return Object.assign(r, { code: t }), r;
}
var Af = Symbol(), jf = Symbol(), Mf = Symbol(), Nf = Symbol(), Pf = Symbol(), Ff = Symbol(), If = new TextEncoder(), Lf = new TextDecoder();
function Rf(e) {
	return typeof e == "string" ? If.encode(e) : Lf.decode(e);
}
var zf, Bf;
if (Uint8Array.prototype.toBase64) zf = (e) => (e instanceof ArrayBuffer && (e = new Uint8Array(e)), e.toBase64({
	alphabet: "base64url",
	omitPadding: !0
}));
else {
	let e = 32768;
	zf = (t) => {
		t instanceof ArrayBuffer && (t = new Uint8Array(t));
		let n = [];
		for (let r = 0; r < t.byteLength; r += e) n.push(String.fromCharCode.apply(null, t.subarray(r, r + e)));
		return btoa(n.join("")).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
	};
}
function Vf(e) {
	return typeof e == "string" ? Bf(e) : zf(e);
}
Bf = Uint8Array.fromBase64 ? (e) => {
	try {
		return Uint8Array.fromBase64(e, { alphabet: "base64url" });
	} catch (e) {
		throw K("The input to be decoded is not correctly encoded.", Of, e);
	}
} : (e) => {
	try {
		let t = atob(e.replace(/-/g, "+").replace(/_/g, "/").replace(/\s/g, "")), n = new Uint8Array(t.length);
		for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
		return n;
	} catch (e) {
		throw K("The input to be decoded is not correctly encoded.", Of, e);
	}
};
var Hf = class extends Error {
	constructor(e, t) {
		var n;
		super(e, t), W(this, "code", void 0), this.name = this.constructor.name, this.code = Fp, (n = Error.captureStackTrace) == null || n.call(Error, this, this.constructor);
	}
}, Uf = class extends Error {
	constructor(e, t) {
		var n;
		super(e, t), W(this, "code", void 0), this.name = this.constructor.name, t != null && t.code && (this.code = t?.code), (n = Error.captureStackTrace) == null || n.call(Error, this, this.constructor);
	}
};
function q(e, t, n) {
	return new Uf(e, {
		code: t,
		cause: n
	});
}
function Wf(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Gf(e) {
	Df(e, Headers) && (e = Object.fromEntries(e.entries()));
	let t = new Headers(e ?? {});
	if (Ef && !t.has("user-agent") && t.set("user-agent", Ef), t.has("authorization")) throw K("\"options.headers\" must not include the \"authorization\" header name", Of);
	return t;
}
function Kf(e, t) {
	if (t !== void 0) {
		if (typeof t == "function" && (t = t(e.href)), !(t instanceof AbortSignal)) throw K("\"options.signal\" must return or be an instance of AbortSignal", kf);
		return t;
	}
}
function qf(e) {
	return e.includes("//") ? e.replace("//", "/") : e;
}
function Jf(e, t, n, r, i) {
	try {
		if (typeof e != "number" || !Number.isFinite(e)) throw K(`${n} must be a number`, kf, i);
		if (e > 0) return;
		if (t) {
			if (e !== 0) throw K(`${n} must be a non-negative number`, Of, i);
			return;
		}
		throw K(`${n} must be a positive number`, Of, i);
	} catch (e) {
		throw r ? q(e.message, r, i) : e;
	}
}
function J(e, t, n, r) {
	try {
		if (typeof e != "string") throw K(`${t} must be a string`, kf, r);
		if (e.length === 0) throw K(`${t} must not be empty`, Of, r);
	} catch (e) {
		throw n ? q(e.message, n, r) : e;
	}
}
function Yf(e) {
	(function(e, t) {
		if (vp(e) !== t) throw function(e) {
			let t = "\"response\" content-type must be ";
			var n = [...arguments].slice(1);
			if (n.length > 2) {
				let e = n.pop();
				t += `${n.join(", ")}, or ${e}`;
			} else n.length === 2 ? t += `${n[0]} or ${n[1]}` : t += n[0];
			return q(t, Rp, e);
		}(e, t);
	})(e, "application/json");
}
function Xf() {
	return Vf(crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(32)));
}
function Zf(e) {
	switch (e.algorithm.name) {
		case "RSA-PSS": return function(e) {
			switch (e.algorithm.hash.name) {
				case "SHA-256": return "PS256";
				case "SHA-384": return "PS384";
				case "SHA-512": return "PS512";
				default: throw new Hf("unsupported RsaHashedKeyAlgorithm hash name", { cause: e });
			}
		}(e);
		case "RSASSA-PKCS1-v1_5": return function(e) {
			switch (e.algorithm.hash.name) {
				case "SHA-256": return "RS256";
				case "SHA-384": return "RS384";
				case "SHA-512": return "RS512";
				default: throw new Hf("unsupported RsaHashedKeyAlgorithm hash name", { cause: e });
			}
		}(e);
		case "ECDSA": return function(e) {
			switch (e.algorithm.namedCurve) {
				case "P-256": return "ES256";
				case "P-384": return "ES384";
				case "P-521": return "ES512";
				default: throw new Hf("unsupported EcKeyAlgorithm namedCurve", { cause: e });
			}
		}(e);
		case "Ed25519":
		case "ML-DSA-44":
		case "ML-DSA-65":
		case "ML-DSA-87": return e.algorithm.name;
		case "EdDSA": return "Ed25519";
		default: throw new Hf("unsupported CryptoKey algorithm name", { cause: e });
	}
}
function Qf(e) {
	let t = e?.[jf];
	return typeof t == "number" && Number.isFinite(t) ? t : 0;
}
function $f(e) {
	let t = e?.[Mf];
	return typeof t == "number" && Number.isFinite(t) && Math.sign(t) !== -1 ? t : 30;
}
function ep() {
	return Math.floor(Date.now() / 1e3);
}
function tp(e) {
	if (typeof e != "object" || !e) throw K("\"as\" must be an object", kf);
	J(e.issuer, "\"as.issuer\"");
}
function np(e) {
	if (typeof e != "object" || !e) throw K("\"client\" must be an object", kf);
	J(e.client_id, "\"client.client_id\"");
}
function rp(e) {
	return J(e, "\"clientSecret\""), (t, n, r, i) => {
		r.set("client_id", n.client_id), r.set("client_secret", e);
	};
}
function ip(e, t) {
	let { key: n, kid: r } = (i = e) instanceof CryptoKey ? { key: i } : i?.key instanceof CryptoKey ? (i.kid !== void 0 && J(i.kid, "\"kid\""), {
		key: i.key,
		kid: i.kid
	}) : {};
	var i;
	return function(e, t) {
		if (function(e, t) {
			if (!(e instanceof CryptoKey)) throw K(`${t} must be a CryptoKey`, kf);
		}(e, t), e.type !== "private") throw K(`${t} must be a private CryptoKey`, Of);
	}(n, "\"clientPrivateKey.key\""), async (e, i, a, o) => {
		var s;
		let c = {
			alg: Zf(n),
			kid: r
		}, l = function(e, t) {
			let n = ep() + Qf(t);
			return {
				jti: Xf(),
				aud: e.issuer,
				exp: n + 60,
				iat: n,
				nbf: n,
				iss: t.client_id,
				sub: t.client_id
			};
		}(e, i);
		t == null || (s = t[Pf]) == null || s.call(t, c, l), a.set("client_id", i.client_id), a.set("client_assertion_type", "urn:ietf:params:oauth:client-assertion-type:jwt-bearer"), a.set("client_assertion", await async function(e, t, n) {
			if (!n.usages.includes("sign")) throw K("CryptoKey instances used for signing assertions must include \"sign\" in their \"usages\"", Of);
			let r = `${Vf(Rf(JSON.stringify(e)))}.${Vf(Rf(JSON.stringify(t)))}`;
			return `${r}.${Vf(await crypto.subtle.sign(function(e) {
				switch (e.algorithm.name) {
					case "ECDSA": return {
						name: e.algorithm.name,
						hash: Yp(e)
					};
					case "RSA-PSS": switch (Jp(e), e.algorithm.hash.name) {
						case "SHA-256":
						case "SHA-384":
						case "SHA-512": return {
							name: e.algorithm.name,
							saltLength: parseInt(e.algorithm.hash.name.slice(-3), 10) >> 3
						};
						default: throw new Hf("unsupported RSA-PSS hash name", { cause: e });
					}
					case "RSASSA-PKCS1-v1_5": return Jp(e), e.algorithm.name;
					case "ML-DSA-44":
					case "ML-DSA-65":
					case "ML-DSA-87":
					case "Ed25519": return e.algorithm.name;
				}
				throw new Hf("unsupported CryptoKey algorithm name", { cause: e });
			}(n), n, Rf(r)))}`;
		}(c, l, n));
	};
}
var ap = URL.parse ? (e, t) => URL.parse(e, t) : (e, t) => {
	try {
		return new URL(e, t);
	} catch {
		return null;
	}
};
function op(e, t) {
	if (t && e.protocol !== "https:") throw q("only requests to HTTPS are allowed", Bp, e);
	if (e.protocol !== "https:" && e.protocol !== "http:") throw q("only HTTP and HTTPS requests are allowed", Vp, e);
}
function sp(e, t, n, r) {
	let i;
	if (typeof e != "string" || !(i = ap(e))) throw q(`authorization server metadata does not contain a valid ${n ? `"as.mtls_endpoint_aliases.${t}"` : `"as.${t}"`}`, e === void 0 ? Gp : Kp, { attribute: n ? `mtls_endpoint_aliases.${t}` : t });
	return op(i, r), i;
}
function cp(e, t, n, r) {
	return n && e.mtls_endpoint_aliases && t in e.mtls_endpoint_aliases ? sp(e.mtls_endpoint_aliases[t], t, n, r) : sp(e[t], t, n, r);
}
var lp = class extends Error {
	constructor(e, t) {
		var n;
		super(e, t), W(this, "cause", void 0), W(this, "code", void 0), W(this, "error", void 0), W(this, "status", void 0), W(this, "error_description", void 0), W(this, "response", void 0), this.name = this.constructor.name, this.code = Pp, this.cause = t.cause, this.error = t.cause.error, this.status = t.response.status, this.error_description = t.cause.error_description, Object.defineProperty(this, "response", {
			enumerable: !1,
			value: t.response
		}), (n = Error.captureStackTrace) == null || n.call(Error, this, this.constructor);
	}
}, up = class extends Error {
	constructor(e, t) {
		var n;
		super(e, t), W(this, "cause", void 0), W(this, "code", void 0), W(this, "error", void 0), W(this, "error_description", void 0), this.name = this.constructor.name, this.code = Ip, this.cause = t.cause, this.error = t.cause.get("error"), this.error_description = t.cause.get("error_description") ?? void 0, (n = Error.captureStackTrace) == null || n.call(Error, this, this.constructor);
	}
}, dp = class extends Error {
	constructor(e, t) {
		var n;
		super(e, t), W(this, "cause", void 0), W(this, "code", void 0), W(this, "response", void 0), W(this, "status", void 0), this.name = this.constructor.name, this.code = Np, this.cause = t.cause, this.status = t.response.status, this.response = t.response, Object.defineProperty(this, "response", { enumerable: !1 }), (n = Error.captureStackTrace) == null || n.call(Error, this, this.constructor);
	}
}, fp = /* @__PURE__ */ RegExp("^[,\\s]*([a-zA-Z0-9!#$%&\\'\\*\\+\\-\\.\\^_`\\|~]+)"), pp = /* @__PURE__ */ RegExp("^[,\\s]*([a-zA-Z0-9!#$%&\\'\\*\\+\\-\\.\\^_`\\|~]+)\\s*=\\s*\"((?:[^\"\\\\]|\\\\[\\s\\S])*)\"[,\\s]*(.*)"), mp = /* @__PURE__ */ RegExp("^[,\\s]*([a-zA-Z0-9!#$%&\\'\\*\\+\\-\\.\\^_`\\|~]+)\\s*=\\s*([a-zA-Z0-9!#$%&\\'\\*\\+\\-\\.\\^_`\\|~]+)[,\\s]*(.*)"), hp = /* @__PURE__ */ RegExp("^([a-zA-Z0-9\\-\\._\\~\\+\\/]+={0,2})(?:$|[,\\s])(.*)");
async function gp(e, t, n) {
	if (e.status !== t) {
		let t;
		throw function(e) {
			let t;
			if (t = function(e) {
				if (!Df(e, Response)) throw K("\"response\" must be an instance of Response", kf);
				let t = e.headers.get("www-authenticate");
				if (t === null) return;
				let n = [], r = t;
				for (; r;) {
					let e = r.match(fp), t = e?.[1].toLowerCase();
					if (!t) return;
					let i = r.substring(e[0].length);
					if (i && !i.match(/^[\s,]/)) return;
					let a = i.match(/^\s+(.*)$/), o = !!a;
					r = a ? a[1] : void 0;
					let s = {}, c;
					if (o) for (; r;) {
						let t, n;
						if (e = r.match(pp)) {
							if ([, t, n, r] = e, n.includes("\\")) try {
								n = JSON.parse(`"${n}"`);
							} catch {}
							s[t.toLowerCase()] = n;
						} else {
							if (!(e = r.match(mp))) {
								if (e = r.match(hp)) {
									if (Object.keys(s).length) break;
									[, c, r] = e;
									break;
								}
								return;
							}
							[, t, n, r] = e, s[t.toLowerCase()] = n;
						}
					}
					else r = i || void 0;
					let l = {
						scheme: t,
						parameters: s
					};
					c && (l.token68 = c), n.push(l);
				}
				return n.length ? n : void 0;
			}(e)) throw new dp("server responded with a challenge in the WWW-Authenticate HTTP Header", {
				cause: t,
				response: e
			});
		}(e), (t = await async function(e) {
			if (e.status > 399 && e.status < 500) {
				qp(e), Yf(e);
				try {
					let t = await e.clone().json();
					if (Wf(t) && typeof t.error == "string" && t.error.length) return t;
				} catch {}
			}
		}(e)) ? (await e.body?.cancel(), new lp("server responded with an error in the response body", {
			cause: t,
			response: e
		})) : q(`"response" is not a conform ${n} response (unexpected HTTP status code)`, zp, e);
	}
}
function _p(e) {
	if (!Dp.has(e)) throw K("\"options.DPoP\" is not a valid DPoPHandle", Of);
}
function vp(e) {
	return e.headers.get("content-type")?.split(";")[0];
}
async function yp(e, t, n, r, i, a, o) {
	return await n(e, t, i, a), a.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"), (o?.[Nf] || fetch)(r.href, {
		body: i,
		headers: Object.fromEntries(a.entries()),
		method: "POST",
		redirect: "manual",
		signal: Kf(r, o?.signal)
	});
}
async function bp(e, t, n, r, i, a) {
	var o;
	let s = cp(e, "token_endpoint", t.use_mtls_endpoint_aliases, !0 !== a?.[Af]);
	i.set("grant_type", r);
	let c = Gf(a?.headers);
	c.set("accept", "application/json"), a?.DPoP !== void 0 && (_p(a.DPoP), await a.DPoP.addProof(s, c, "POST"));
	let l = await yp(e, t, n, s, i, c, a);
	return a == null || (o = a.DPoP) == null || o.cacheNonce(l, s), l;
}
var xp = /* @__PURE__ */ new WeakMap(), Sp = /* @__PURE__ */ new WeakMap();
function Cp(e) {
	if (!e.id_token) return;
	let t = xp.get(e);
	if (!t) throw K("\"ref\" was already garbage collected or did not resolve from the proper sources", Of);
	return t;
}
async function wp(e, t, n, r, i, a) {
	if (tp(e), np(t), !Df(n, Response)) throw K("\"response\" must be an instance of Response", kf);
	await gp(n, 200, "Token Endpoint"), qp(n);
	let o = await em(n);
	if (J(o.access_token, "\"response\" body \"access_token\" property", Y, { body: o }), J(o.token_type, "\"response\" body \"token_type\" property", Y, { body: o }), o.token_type = o.token_type.toLowerCase(), o.expires_in !== void 0) {
		let e = typeof o.expires_in == "number" ? o.expires_in : parseFloat(o.expires_in);
		Jf(e, !0, "\"response\" body \"expires_in\" property", Y, { body: o }), o.expires_in = e;
	}
	if (o.refresh_token !== void 0 && J(o.refresh_token, "\"response\" body \"refresh_token\" property", Y, { body: o }), o.scope !== void 0 && typeof o.scope != "string") throw q("\"response\" body \"scope\" property must be a string", Y, { body: o });
	if (o.id_token !== void 0) {
		J(o.id_token, "\"response\" body \"id_token\" property", Y, { body: o });
		let a = [
			"aud",
			"exp",
			"iat",
			"iss",
			"sub"
		];
		!0 === t.require_auth_time && a.push("auth_time"), t.default_max_age !== void 0 && (Jf(t.default_max_age, !0, "\"client.default_max_age\""), a.push("auth_time")), r != null && r.length && a.push(...r);
		let { claims: s, jwt: c } = await async function(e, t, n, r, i) {
			let a, o, { 0: s, 1: c, length: l } = e.split(".");
			if (l === 5) {
				if (i === void 0) throw new Hf("JWE decryption is not configured", { cause: e });
				e = await i(e), {0: s, 1: c, length: l} = e.split(".");
			}
			if (l !== 3) throw q("Invalid JWT", Y, e);
			try {
				a = JSON.parse(Rf(Vf(s)));
			} catch (e) {
				throw q("failed to parse JWT Header body as base64url encoded JSON", Lp, e);
			}
			if (!Wf(a)) throw q("JWT Header must be a top level object", Y, e);
			if (t(a), a.crit !== void 0) throw new Hf("no JWT \"crit\" header parameter extensions are supported", { cause: { header: a } });
			try {
				o = JSON.parse(Rf(Vf(c)));
			} catch (e) {
				throw q("failed to parse JWT Payload body as base64url encoded JSON", Lp, e);
			}
			if (!Wf(o)) throw q("JWT Payload must be a top level object", Y, e);
			let u = ep() + n;
			if (o.exp !== void 0) {
				if (typeof o.exp != "number") throw q("unexpected JWT \"exp\" (expiration time) claim type", Y, { claims: o });
				if (o.exp <= u - r) throw q("unexpected JWT \"exp\" (expiration time) claim value, expiration is past current timestamp", Hp, {
					claims: o,
					now: u,
					tolerance: r,
					claim: "exp"
				});
			}
			if (o.iat !== void 0 && typeof o.iat != "number") throw q("unexpected JWT \"iat\" (issued at) claim type", Y, { claims: o });
			if (o.iss !== void 0 && typeof o.iss != "string") throw q("unexpected JWT \"iss\" (issuer) claim type", Y, { claims: o });
			if (o.nbf !== void 0) {
				if (typeof o.nbf != "number") throw q("unexpected JWT \"nbf\" (not before) claim type", Y, { claims: o });
				if (o.nbf > u + r) throw q("unexpected JWT \"nbf\" (not before) claim value", Hp, {
					claims: o,
					now: u,
					tolerance: r,
					claim: "nbf"
				});
			}
			if (o.aud !== void 0 && typeof o.aud != "string" && !Array.isArray(o.aud)) throw q("unexpected JWT \"aud\" (audience) claim type", Y, { claims: o });
			return {
				header: a,
				claims: o,
				jwt: e
			};
		}(o.id_token, Xp.bind(void 0, t.id_token_signed_response_alg, e.id_token_signing_alg_values_supported, "RS256"), Qf(t), $f(t), i).then(Ap.bind(void 0, a)).then(Ep.bind(void 0, e)).then(Tp.bind(void 0, t.client_id));
		if (Array.isArray(s.aud) && s.aud.length !== 1) {
			if (s.azp === void 0) throw q("ID Token \"aud\" (audience) claim includes additional untrusted audiences", Up, {
				claims: s,
				claim: "aud"
			});
			if (s.azp !== t.client_id) throw q("unexpected ID Token \"azp\" (authorized party) claim value", Up, {
				expected: t.client_id,
				claims: s,
				claim: "azp"
			});
		}
		s.auth_time !== void 0 && Jf(s.auth_time, !0, "ID Token \"auth_time\" (authentication time)", Y, { claims: s }), Sp.set(n, c), xp.set(o, s);
	}
	if (a?.[o.token_type] !== void 0) a[o.token_type](n, o);
	else if (o.token_type !== "dpop" && o.token_type !== "bearer") throw new Hf("unsupported `token_type` value", { cause: { body: o } });
	return o;
}
function Tp(e, t) {
	if (Array.isArray(t.claims.aud)) {
		if (!t.claims.aud.includes(e)) throw q("unexpected JWT \"aud\" (audience) claim value", Up, {
			expected: e,
			claims: t.claims,
			claim: "aud"
		});
	} else if (t.claims.aud !== e) throw q("unexpected JWT \"aud\" (audience) claim value", Up, {
		expected: e,
		claims: t.claims,
		claim: "aud"
	});
	return t;
}
function Ep(e, t) {
	let n = e[nm]?.call(e, t) ?? e.issuer;
	if (t.claims.iss !== n) throw q("unexpected JWT \"iss\" (issuer) claim value", Up, {
		expected: n,
		claims: t.claims,
		claim: "iss"
	});
	return t;
}
var Dp = /* @__PURE__ */ new WeakSet(), Op = Symbol(), kp = {
	aud: "audience",
	c_hash: "code hash",
	client_id: "client id",
	exp: "expiration time",
	iat: "issued at",
	iss: "issuer",
	jti: "jwt id",
	nonce: "nonce",
	s_hash: "state hash",
	sub: "subject",
	ath: "access token hash",
	htm: "http method",
	htu: "http uri",
	cnf: "confirmation",
	auth_time: "authentication time"
};
function Ap(e, t) {
	for (let n of e) if (t.claims[n] === void 0) throw q(`JWT "${n}" (${kp[n]}) claim missing`, Y, { claims: t.claims });
	return t;
}
var jp = Symbol(), Mp = Symbol(), Np = "OAUTH_WWW_AUTHENTICATE_CHALLENGE", Pp = "OAUTH_RESPONSE_BODY_ERROR", Fp = "OAUTH_UNSUPPORTED_OPERATION", Ip = "OAUTH_AUTHORIZATION_RESPONSE_ERROR", Lp = "OAUTH_PARSE_ERROR", Y = "OAUTH_INVALID_RESPONSE", Rp = "OAUTH_RESPONSE_IS_NOT_JSON", zp = "OAUTH_RESPONSE_IS_NOT_CONFORM", Bp = "OAUTH_HTTP_REQUEST_FORBIDDEN", Vp = "OAUTH_REQUEST_PROTOCOL_FORBIDDEN", Hp = "OAUTH_JWT_TIMESTAMP_CHECK_FAILED", Up = "OAUTH_JWT_CLAIM_COMPARISON_FAILED", Wp = "OAUTH_JSON_ATTRIBUTE_COMPARISON_FAILED", Gp = "OAUTH_MISSING_SERVER_METADATA", Kp = "OAUTH_INVALID_SERVER_METADATA";
function qp(e) {
	if (e.bodyUsed) throw K("\"response\" body has been used already", Of);
}
function Jp(e) {
	let { algorithm: t } = e;
	if (typeof t.modulusLength != "number" || t.modulusLength < 2048) throw new Hf(`unsupported ${t.name} modulusLength`, { cause: e });
}
function Yp(e) {
	let { algorithm: t } = e;
	switch (t.namedCurve) {
		case "P-256": return "SHA-256";
		case "P-384": return "SHA-384";
		case "P-521": return "SHA-512";
		default: throw new Hf("unsupported ECDSA namedCurve", { cause: e });
	}
}
function Xp(e, t, n, r) {
	if (e === void 0) if (Array.isArray(t)) {
		if (!t.includes(r.alg)) throw q("unexpected JWT \"alg\" header parameter", Y, {
			header: r,
			expected: t,
			reason: "authorization server metadata"
		});
	} else {
		if (n === void 0) throw q("missing client or server configuration to verify used JWT \"alg\" header parameter", void 0, {
			client: e,
			issuer: t,
			fallback: n
		});
		if (typeof n == "string" ? r.alg !== n : typeof n == "function" ? !n(r.alg) : !n.includes(r.alg)) throw q("unexpected JWT \"alg\" header parameter", Y, {
			header: r,
			expected: n,
			reason: "default value"
		});
	}
	else if (typeof e == "string" ? r.alg !== e : !e.includes(r.alg)) throw q("unexpected JWT \"alg\" header parameter", Y, {
		header: r,
		expected: e,
		reason: "client configuration"
	});
}
function Zp(e, t) {
	let { 0: n, length: r } = e.getAll(t);
	if (r > 1) throw q(`"${t}" parameter must be provided only once`, Y);
	return n;
}
var Qp = Symbol(), $p = Symbol();
async function em(e) {
	let t, n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Yf;
	try {
		t = await e.json();
	} catch (t) {
		throw n(e), q("failed to parse \"response\" body as JSON", Lp, t);
	}
	if (!Wf(t)) throw q("\"response\" body must be a top level object", Y, { body: t });
	return t;
}
var tm = Symbol(), nm = Symbol(), rm = new TextEncoder(), im = new TextDecoder();
function am(e) {
	let t = new Uint8Array(e.length);
	for (let n = 0; n < e.length; n++) {
		let r = e.charCodeAt(n);
		if (r > 127) throw TypeError("non-ASCII string encountered in encode()");
		t[n] = r;
	}
	return t;
}
function om(e) {
	if (Uint8Array.fromBase64) return Uint8Array.fromBase64(e);
	let t = atob(e), n = new Uint8Array(t.length);
	for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
	return n;
}
function sm(e) {
	if (Uint8Array.fromBase64) return Uint8Array.fromBase64(typeof e == "string" ? e : im.decode(e), { alphabet: "base64url" });
	let t = e;
	t instanceof Uint8Array && (t = im.decode(t)), t = t.replace(/-/g, "+").replace(/_/g, "/");
	try {
		return om(t);
	} catch {
		throw TypeError("The input to be decoded is not correctly encoded.");
	}
}
var cm = function(e) {
	return /* @__PURE__ */ TypeError(`CryptoKey does not support this operation, its ${arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "algorithm.name"} must be ${e}`);
}, lm = (e, t) => e.name === t;
function um(e, t) {
	var n;
	if (n = e.hash, parseInt(n.name.slice(4), 10) !== t) throw cm(`SHA-${t}`, "algorithm.hash");
}
function dm(e, t) {
	var n = [...arguments].slice(2);
	if ((n = n.filter(Boolean)).length > 2) {
		let t = n.pop();
		e += `one of type ${n.join(", ")}, or ${t}.`;
	} else n.length === 2 ? e += `one of type ${n[0]} or ${n[1]}.` : e += `of type ${n[0]}.`;
	if (t == null) e += ` Received ${t}`;
	else if (typeof t == "function" && t.name) e += ` Received function ${t.name}`;
	else if (typeof t == "object" && t) {
		var r;
		(r = t.constructor) != null && r.name && (e += ` Received an instance of ${t.constructor.name}`);
	}
	return e;
}
var fm = function(e, t) {
	var n = [...arguments].slice(2);
	return dm(`Key for the ${e} algorithm must be `, t, ...n);
}, pm = class extends Error {
	constructor(e, t) {
		var n;
		super(e, t), W(this, "code", "ERR_JOSE_GENERIC"), this.name = this.constructor.name, (n = Error.captureStackTrace) == null || n.call(Error, this, this.constructor);
	}
};
W(pm, "code", "ERR_JOSE_GENERIC");
var mm = class extends pm {
	constructor(e, t) {
		let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "unspecified", r = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "unspecified";
		super(e, { cause: {
			claim: n,
			reason: r,
			payload: t
		} }), W(this, "code", "ERR_JWT_CLAIM_VALIDATION_FAILED"), W(this, "claim", void 0), W(this, "reason", void 0), W(this, "payload", void 0), this.claim = n, this.reason = r, this.payload = t;
	}
};
W(mm, "code", "ERR_JWT_CLAIM_VALIDATION_FAILED");
var hm = class extends pm {
	constructor(e, t) {
		let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "unspecified", r = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "unspecified";
		super(e, { cause: {
			claim: n,
			reason: r,
			payload: t
		} }), W(this, "code", "ERR_JWT_EXPIRED"), W(this, "claim", void 0), W(this, "reason", void 0), W(this, "payload", void 0), this.claim = n, this.reason = r, this.payload = t;
	}
};
W(hm, "code", "ERR_JWT_EXPIRED");
var gm = class extends pm {
	constructor() {
		super(...arguments), W(this, "code", "ERR_JOSE_ALG_NOT_ALLOWED");
	}
};
W(gm, "code", "ERR_JOSE_ALG_NOT_ALLOWED");
var _m = class extends pm {
	constructor() {
		super(...arguments), W(this, "code", "ERR_JOSE_NOT_SUPPORTED");
	}
};
W(_m, "code", "ERR_JOSE_NOT_SUPPORTED"), W(class extends pm {
	constructor() {
		super(arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "decryption operation failed", arguments.length > 1 ? arguments[1] : void 0), W(this, "code", "ERR_JWE_DECRYPTION_FAILED");
	}
}, "code", "ERR_JWE_DECRYPTION_FAILED"), W(class extends pm {
	constructor() {
		super(...arguments), W(this, "code", "ERR_JWE_INVALID");
	}
}, "code", "ERR_JWE_INVALID");
var X = class extends pm {
	constructor() {
		super(...arguments), W(this, "code", "ERR_JWS_INVALID");
	}
};
W(X, "code", "ERR_JWS_INVALID");
var vm = class extends pm {
	constructor() {
		super(...arguments), W(this, "code", "ERR_JWT_INVALID");
	}
};
W(vm, "code", "ERR_JWT_INVALID"), W(class extends pm {
	constructor() {
		super(...arguments), W(this, "code", "ERR_JWK_INVALID");
	}
}, "code", "ERR_JWK_INVALID");
var ym = class extends pm {
	constructor() {
		super(...arguments), W(this, "code", "ERR_JWKS_INVALID");
	}
};
W(ym, "code", "ERR_JWKS_INVALID");
var bm = class extends pm {
	constructor() {
		super(arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "no applicable key found in the JSON Web Key Set", arguments.length > 1 ? arguments[1] : void 0), W(this, "code", "ERR_JWKS_NO_MATCHING_KEY");
	}
};
W(bm, "code", "ERR_JWKS_NO_MATCHING_KEY");
var xm = class extends pm {
	constructor() {
		super(arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "multiple matching keys found in the JSON Web Key Set", arguments.length > 1 ? arguments[1] : void 0), W(this, Symbol.asyncIterator, void 0), W(this, "code", "ERR_JWKS_MULTIPLE_MATCHING_KEYS");
	}
};
W(xm, "code", "ERR_JWKS_MULTIPLE_MATCHING_KEYS");
var Sm = class extends pm {
	constructor() {
		super(arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "request timed out", arguments.length > 1 ? arguments[1] : void 0), W(this, "code", "ERR_JWKS_TIMEOUT");
	}
};
W(Sm, "code", "ERR_JWKS_TIMEOUT");
var Cm = class extends pm {
	constructor() {
		super(arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "signature verification failed", arguments.length > 1 ? arguments[1] : void 0), W(this, "code", "ERR_JWS_SIGNATURE_VERIFICATION_FAILED");
	}
};
W(Cm, "code", "ERR_JWS_SIGNATURE_VERIFICATION_FAILED");
var wm = (e) => {
	if (e?.[Symbol.toStringTag] === "CryptoKey") return !0;
	try {
		return e instanceof CryptoKey;
	} catch {
		return !1;
	}
}, Tm = (e) => e?.[Symbol.toStringTag] === "KeyObject", Em = (e) => wm(e) || Tm(e);
function Dm(e, t, n) {
	try {
		return sm(e);
	} catch {
		throw new n(`Failed to base64url decode the ${t}`);
	}
}
function Om(e) {
	if (typeof (t = e) != "object" || t === null || Object.prototype.toString.call(e) !== "[object Object]") return !1;
	var t;
	if (Object.getPrototypeOf(e) === null) return !0;
	let n = e;
	for (; Object.getPrototypeOf(n) !== null;) n = Object.getPrototypeOf(n);
	return Object.getPrototypeOf(e) === n;
}
var km = (e) => Om(e) && typeof e.kty == "string";
async function Am(e, t, n) {
	if (t instanceof Uint8Array) {
		if (!e.startsWith("HS")) throw TypeError(function(e) {
			return dm("Key must be ", e, ...[...arguments].slice(1));
		}(t, "CryptoKey", "KeyObject", "JSON Web Key"));
		return crypto.subtle.importKey("raw", t, {
			hash: `SHA-${e.slice(-3)}`,
			name: "HMAC"
		}, !1, [n]);
	}
	return function(e, t, n) {
		switch (t) {
			case "HS256":
			case "HS384":
			case "HS512":
				if (!lm(e.algorithm, "HMAC")) throw cm("HMAC");
				um(e.algorithm, parseInt(t.slice(2), 10));
				break;
			case "RS256":
			case "RS384":
			case "RS512":
				if (!lm(e.algorithm, "RSASSA-PKCS1-v1_5")) throw cm("RSASSA-PKCS1-v1_5");
				um(e.algorithm, parseInt(t.slice(2), 10));
				break;
			case "PS256":
			case "PS384":
			case "PS512":
				if (!lm(e.algorithm, "RSA-PSS")) throw cm("RSA-PSS");
				um(e.algorithm, parseInt(t.slice(2), 10));
				break;
			case "Ed25519":
			case "EdDSA":
				if (!lm(e.algorithm, "Ed25519")) throw cm("Ed25519");
				break;
			case "ML-DSA-44":
			case "ML-DSA-65":
			case "ML-DSA-87":
				if (!lm(e.algorithm, t)) throw cm(t);
				break;
			case "ES256":
			case "ES384":
			case "ES512": {
				if (!lm(e.algorithm, "ECDSA")) throw cm("ECDSA");
				let n = function(e) {
					switch (e) {
						case "ES256": return "P-256";
						case "ES384": return "P-384";
						case "ES512": return "P-521";
						default: throw Error("unreachable");
					}
				}(t);
				if (e.algorithm.namedCurve !== n) throw cm(n, "algorithm.namedCurve");
				break;
			}
			default: throw TypeError("CryptoKey does not support this operation");
		}
		(function(e, t) {
			if (t && !e.usages.includes(t)) throw TypeError(`CryptoKey does not support this operation, its usages must include ${t}.`);
		})(e, n);
	}(t, e, n), t;
}
var jm = "Invalid or unsupported JWK \"alg\" (Algorithm) Parameter value";
async function Mm(e) {
	if (!e.alg) throw TypeError("\"alg\" argument is required when \"jwk.alg\" is not present");
	let { algorithm: t, keyUsages: n } = function(e) {
		let t, n;
		switch (e.kty) {
			case "AKP":
				switch (e.alg) {
					case "ML-DSA-44":
					case "ML-DSA-65":
					case "ML-DSA-87":
						t = { name: e.alg }, n = e.priv ? ["sign"] : ["verify"];
						break;
					default: throw new _m(jm);
				}
				break;
			case "RSA":
				switch (e.alg) {
					case "PS256":
					case "PS384":
					case "PS512":
						t = {
							name: "RSA-PSS",
							hash: `SHA-${e.alg.slice(-3)}`
						}, n = e.d ? ["sign"] : ["verify"];
						break;
					case "RS256":
					case "RS384":
					case "RS512":
						t = {
							name: "RSASSA-PKCS1-v1_5",
							hash: `SHA-${e.alg.slice(-3)}`
						}, n = e.d ? ["sign"] : ["verify"];
						break;
					case "RSA-OAEP":
					case "RSA-OAEP-256":
					case "RSA-OAEP-384":
					case "RSA-OAEP-512":
						t = {
							name: "RSA-OAEP",
							hash: `SHA-${parseInt(e.alg.slice(-3), 10) || 1}`
						}, n = e.d ? ["decrypt", "unwrapKey"] : ["encrypt", "wrapKey"];
						break;
					default: throw new _m(jm);
				}
				break;
			case "EC":
				switch (e.alg) {
					case "ES256":
					case "ES384":
					case "ES512":
						t = {
							name: "ECDSA",
							namedCurve: {
								ES256: "P-256",
								ES384: "P-384",
								ES512: "P-521"
							}[e.alg]
						}, n = e.d ? ["sign"] : ["verify"];
						break;
					case "ECDH-ES":
					case "ECDH-ES+A128KW":
					case "ECDH-ES+A192KW":
					case "ECDH-ES+A256KW":
						t = {
							name: "ECDH",
							namedCurve: e.crv
						}, n = e.d ? ["deriveBits"] : [];
						break;
					default: throw new _m(jm);
				}
				break;
			case "OKP":
				switch (e.alg) {
					case "Ed25519":
					case "EdDSA":
						t = { name: "Ed25519" }, n = e.d ? ["sign"] : ["verify"];
						break;
					case "ECDH-ES":
					case "ECDH-ES+A128KW":
					case "ECDH-ES+A192KW":
					case "ECDH-ES+A256KW":
						t = { name: e.crv }, n = e.d ? ["deriveBits"] : [];
						break;
					default: throw new _m(jm);
				}
				break;
			default: throw new _m("Invalid or unsupported JWK \"kty\" (Key Type) Parameter value");
		}
		return {
			algorithm: t,
			keyUsages: n
		};
	}(e), r = G({}, e);
	return r.kty !== "AKP" && delete r.alg, delete r.use, crypto.subtle.importKey("jwk", r, t, e.ext ?? (!e.d && !e.priv), e.key_ops ?? n);
}
var Nm = "given KeyObject instance cannot be used for this algorithm", Pm, Fm = async function(e, t, n) {
	let r = arguments.length > 3 && arguments[3] !== void 0 && arguments[3];
	Pm ||= /* @__PURE__ */ new WeakMap();
	let i = Pm.get(e);
	if (i != null && i[n]) return i[n];
	let a = await Mm(G(G({}, t), {}, { alg: n }));
	return r && Object.freeze(e), i ? i[n] = a : Pm.set(e, { [n]: a }), a;
}, Im = (e, t) => {
	if (e.byteLength !== t.length) return !1;
	for (let n = 0; n < e.byteLength; n++) if (e[n] !== t[n]) return !1;
	return !0;
}, Lm = (e) => {
	let t = e.data[e.pos++];
	if (128 & t) {
		let n = 127 & t, r = 0;
		for (let t = 0; t < n; t++) r = r << 8 | e.data[e.pos++];
		return r;
	}
	return t;
}, Rm = (e, t, n) => {
	if (e.data[e.pos++] !== t) throw Error(n);
}, zm = (e, t) => {
	let n = e.data.subarray(e.pos, e.pos + t);
	return e.pos += t, n;
}, Bm = (e, t, n) => {
	var r;
	let i = ((e) => om(e.replace(/(?:-----(?:BEGIN|END) PRIVATE KEY-----|\s)/g, "")))(e), a = n;
	return t != null && (r = t.startsWith) != null && r.call(t, "ECDH-ES") && (a ||= {}, a.getNamedCurve = (e) => {
		let t = {
			data: e,
			pos: 0
		};
		return function(e) {
			Rm(e, 48, "Invalid PKCS#8 structure"), Lm(e), Rm(e, 2, "Expected version field");
			let t = Lm(e);
			e.pos += t, Rm(e, 48, "Expected algorithm identifier"), Lm(e), e.pos;
		}(t), ((e) => {
			let t = ((e) => (Rm(e, 6, "Expected algorithm OID"), zm(e, Lm(e))))(e);
			if (Im(t, [
				43,
				101,
				110
			])) return "X25519";
			if (!Im(t, [
				42,
				134,
				72,
				206,
				61,
				2,
				1
			])) throw Error("Unsupported key algorithm");
			Rm(e, 6, "Expected curve OID");
			let n = zm(e, Lm(e));
			for (let { name: e, oid: t } of [
				{
					name: "P-256",
					oid: [
						42,
						134,
						72,
						206,
						61,
						3,
						1,
						7
					]
				},
				{
					name: "P-384",
					oid: [
						43,
						129,
						4,
						0,
						34
					]
				},
				{
					name: "P-521",
					oid: [
						43,
						129,
						4,
						0,
						35
					]
				}
			]) if (Im(n, t)) return e;
			throw Error("Unsupported named curve");
		})(t);
	}), (async (e, t, n, r) => {
		let i, a, o = e === "spki", s = () => o ? ["verify"] : ["sign"];
		switch (n) {
			case "PS256":
			case "PS384":
			case "PS512":
				i = {
					name: "RSA-PSS",
					hash: `SHA-${n.slice(-3)}`
				}, a = s();
				break;
			case "RS256":
			case "RS384":
			case "RS512":
				i = {
					name: "RSASSA-PKCS1-v1_5",
					hash: `SHA-${n.slice(-3)}`
				}, a = s();
				break;
			case "RSA-OAEP":
			case "RSA-OAEP-256":
			case "RSA-OAEP-384":
			case "RSA-OAEP-512":
				i = {
					name: "RSA-OAEP",
					hash: `SHA-${parseInt(n.slice(-3), 10) || 1}`
				}, a = o ? ["encrypt", "wrapKey"] : ["decrypt", "unwrapKey"];
				break;
			case "ES256":
			case "ES384":
			case "ES512":
				i = {
					name: "ECDSA",
					namedCurve: {
						ES256: "P-256",
						ES384: "P-384",
						ES512: "P-521"
					}[n]
				}, a = s();
				break;
			case "ECDH-ES":
			case "ECDH-ES+A128KW":
			case "ECDH-ES+A192KW":
			case "ECDH-ES+A256KW":
				try {
					let e = r.getNamedCurve(t);
					i = e === "X25519" ? { name: "X25519" } : {
						name: "ECDH",
						namedCurve: e
					};
				} catch {
					throw new _m("Invalid or unsupported key format");
				}
				a = o ? [] : ["deriveBits"];
				break;
			case "Ed25519":
			case "EdDSA":
				i = { name: "Ed25519" }, a = s();
				break;
			case "ML-DSA-44":
			case "ML-DSA-65":
			case "ML-DSA-87":
				i = { name: n }, a = s();
				break;
			default: throw new _m("Invalid or unsupported \"alg\" (Algorithm) value");
		}
		return crypto.subtle.importKey(e, t, i, r?.extractable ?? !!o, a);
	})("pkcs8", i, t, a);
}, Vm = (e) => e?.[Symbol.toStringTag], Hm = (e, t, n) => {
	if (t.use !== void 0) {
		let e;
		switch (n) {
			case "sign":
			case "verify":
				e = "sig";
				break;
			case "encrypt":
			case "decrypt": e = "enc";
		}
		if (t.use !== e) throw TypeError(`Invalid key for this operation, its "use" must be "${e}" when present`);
	}
	if (t.alg !== void 0 && t.alg !== e) throw TypeError(`Invalid key for this operation, its "alg" must be "${e}" when present`);
	if (Array.isArray(t.key_ops)) {
		var r, i;
		let a;
		switch (!0) {
			case n === "sign" || n === "verify":
			case e === "dir":
			case e.includes("CBC-HS"):
				a = n;
				break;
			case e.startsWith("PBES2"):
				a = "deriveBits";
				break;
			case /^A\d{3}(?:GCM)?(?:KW)?$/.test(e):
				a = !e.includes("GCM") && e.endsWith("KW") ? n === "encrypt" ? "wrapKey" : "unwrapKey" : n;
				break;
			case n === "encrypt" && e.startsWith("RSA"):
				a = "wrapKey";
				break;
			case n === "decrypt": a = e.startsWith("RSA") ? "unwrapKey" : "deriveBits";
		}
		if (a && !1 === ((r = t.key_ops) == null || (i = r.includes) == null ? void 0 : i.call(r, a))) throw TypeError(`Invalid key for this operation, its "key_ops" must include "${a}" when present`);
	}
	return !0;
}, Um, Wm, Gm, Km;
(typeof navigator > "u" || (Um = navigator.userAgent) == null || (Wm = Um.startsWith) == null || !Wm.call(Um, "Mozilla/5.0 ")) && (Km = "openid-client/v6.8.3", Gm = { "user-agent": Km });
var qm = (e) => Jm.get(e), Jm, Ym;
function Xm(e) {
	return e === void 0 ? (Ym ||= /* @__PURE__ */ new WeakMap(), (e, t, n, r) => {
		let i;
		return (i = Ym.get(t)) || (function(e, t) {
			if (typeof e != "string") throw eh(`${t} must be a string`, $m);
			if (e.length === 0) throw eh(`${t} must not be empty`, Qm);
		}(t.client_secret, "\"metadata.client_secret\""), i = rp(t.client_secret), Ym.set(t, i)), i(e, t, n, r);
	}) : rp(e);
}
var Zm = Nf, Qm = "ERR_INVALID_ARG_VALUE", $m = "ERR_INVALID_ARG_TYPE";
function eh(e, t, n) {
	let r = TypeError(e, { cause: n });
	return Object.assign(r, { code: t }), r;
}
var th = class extends Error {
	constructor(e, t) {
		var n;
		super(e, t), W(this, "code", void 0), this.name = this.constructor.name, this.code = t?.code, (n = Error.captureStackTrace) == null || n.call(Error, this, this.constructor);
	}
};
function nh(e, t, n) {
	return new th(e, {
		cause: t,
		code: n
	});
}
function rh(e) {
	if (e instanceof TypeError || e instanceof th || e instanceof lp || e instanceof up || e instanceof dp) throw e;
	if (e instanceof Uf) switch (e.code) {
		case Bp: throw nh("only requests to HTTPS are allowed", e, e.code);
		case Vp: throw nh("only requests to HTTP or HTTPS are allowed", e, e.code);
		case zp: throw nh("unexpected HTTP response status code", e.cause, e.code);
		case Rp: throw nh("unexpected response content-type", e.cause, e.code);
		case Lp: throw nh("parsing error occured", e, e.code);
		case Y: throw nh("invalid response encountered", e, e.code);
		case Up: throw nh("unexpected JWT claim value encountered", e, e.code);
		case Wp: throw nh("unexpected JSON attribute value encountered", e, e.code);
		case Hp: throw nh("JWT timestamp claim value failed validation", e, e.code);
		default: throw nh(e.message, e, e.code);
	}
	if (e instanceof Hf) throw nh("unsupported operation", e, e.code);
	if (e instanceof DOMException) switch (e.name) {
		case "OperationError": throw nh("runtime operation error", e, Fp);
		case "NotSupportedError": throw nh("runtime unsupported operation", e, Fp);
		case "TimeoutError": throw nh("operation timed out", e, "OAUTH_TIMEOUT");
		case "AbortError": throw nh("operation aborted", e, "OAUTH_ABORT");
	}
	throw new th("something went wrong", { cause: e });
}
async function ih(e, t, n, r, i) {
	let a = new oh(await async function(e, t) {
		var n;
		if (!(e instanceof URL)) throw eh("\"server\" must be an instance of URL", $m);
		let r = !e.href.includes("/.well-known/"), i = t?.timeout ?? 30, a = AbortSignal.timeout(1e3 * i), o = await (r ? async function(e, t) {
			return async function(e, t, n, r) {
				if (!(e instanceof URL)) throw K("\"issuerIdentifier\" must be an instance of URL", kf);
				op(e, !0 !== r?.[Af]);
				let i = n(new URL(e.href)), a = Gf(r?.headers);
				return a.set("accept", "application/json"), (r?.[Nf] || fetch)(i.href, {
					body: void 0,
					headers: Object.fromEntries(a.entries()),
					method: "GET",
					redirect: "manual",
					signal: Kf(i, r?.signal)
				});
			}(e, 0, (e) => {
				switch (t?.algorithm) {
					case void 0:
					case "oidc":
						(function(e) {
							e.pathname = qf(`${e.pathname}/.well-known/openid-configuration`);
						})(e);
						break;
					case "oauth2":
						(function(e, t) {
							let n = arguments.length > 2 && arguments[2] !== void 0 && arguments[2];
							e.pathname === "/" ? e.pathname = t : e.pathname = qf(`${t}/${n ? e.pathname : e.pathname.replace(/(\/)$/, "")}`);
						})(e, ".well-known/oauth-authorization-server");
						break;
					default: throw K("\"options.algorithm\" must be \"oidc\" (default), or \"oauth2\"", Of);
				}
				return e;
			}, t);
		}(e, {
			algorithm: t?.algorithm,
			[Nf]: t?.[Zm],
			[Af]: t == null || (n = t.execute) == null ? void 0 : n.includes(fh),
			signal: a,
			headers: new Headers(Gm)
		}) : (t?.[Zm] || fetch)((op(e, t == null || (s = t.execute) == null || !s.includes(fh)), e.href), {
			headers: Object.fromEntries(new Headers(G({ accept: "application/json" }, Gm)).entries()),
			body: void 0,
			method: "GET",
			redirect: "manual",
			signal: a
		})).then((e) => async function(e, t) {
			let n = tm;
			if (!(n instanceof URL) && n !== tm) throw K("\"expectedIssuerIdentifier\" must be an instance of URL", kf);
			if (!Df(t, Response)) throw K("\"response\" must be an instance of Response", kf);
			if (t.status !== 200) throw q("\"response\" is not a conform Authorization Server Metadata response (unexpected HTTP status code)", zp, t);
			qp(t);
			let r = await em(t);
			if (J(r.issuer, "\"response\" body \"issuer\" property", Y, { body: r }), n !== tm && new URL(r.issuer).href !== n.href) throw q("\"response\" body \"issuer\" property does not match the expected value", Wp, {
				expected: n.href,
				body: r,
				attribute: "issuer"
			});
			return r;
		}(0, e)).catch(rh);
		var s;
		return r && new URL(o.issuer).href !== e.href && (function(e, t, n) {
			return !(e.origin !== "https://login.microsoftonline.com" || n != null && n.algorithm && n.algorithm !== "oidc" || (t[ah] = !0, 0));
		}(e, o, t) || function(e, t) {
			return !(!e.hostname.endsWith(".b2clogin.com") || t != null && t.algorithm && t.algorithm !== "oidc");
		}(e, t) || (() => {
			throw new th("discovered metadata issuer does not match the expected issuer", {
				code: Wp,
				cause: {
					expected: e.href,
					body: o,
					attribute: "issuer"
				}
			});
		})()), o;
	}(e, i), t, n, r), o = qm(a);
	if (i != null && i[Zm] && (o.fetch = i[Zm]), i != null && i.timeout && (o.timeout = i.timeout), i != null && i.execute) for (let e of i.execute) e(a);
	return a;
}
new TextDecoder();
var ah = Symbol(), oh = class {
	constructor(e, t, n, r) {
		if (typeof t != "string" || !t.length) throw eh("\"clientId\" must be a non-empty string", $m);
		if (typeof n == "string" && (n = { client_secret: n }), n?.client_id !== void 0 && t !== n.client_id) throw eh("\"clientId\" and \"metadata.client_id\" must be the same", Qm);
		let i = G(G({}, structuredClone(n)), {}, { client_id: t }), a;
		i[jf] = n?.[jf] ?? 0, i[Mf] = n?.[Mf] ?? 30, a = r || (typeof i.client_secret == "string" && i.client_secret.length ? Xm(i.client_secret) : (e, t, n, r) => {
			n.set("client_id", t.client_id);
		});
		let o = Object.freeze(i), s = structuredClone(e);
		ah in e && (s[nm] = (t) => {
			let { claims: { tid: n } } = t;
			return e.issuer.replace("{tenantid}", n);
		});
		let c = Object.freeze(s);
		Jm ||= /* @__PURE__ */ new WeakMap(), Jm.set(this, {
			__proto__: null,
			as: c,
			c: o,
			auth: a,
			tlsOnly: !0,
			jwksCache: {}
		});
	}
	serverMetadata() {
		let e = structuredClone(qm(this).as);
		return function(e) {
			Object.defineProperties(e, function(e) {
				return { supportsPKCE: {
					__proto__: null,
					value() {
						let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "S256";
						return !0 === e.code_challenge_methods_supported?.includes(t);
					}
				} };
			}(e));
		}(e), e;
	}
	clientMetadata() {
		return structuredClone(qm(this).c);
	}
	get timeout() {
		return qm(this).timeout;
	}
	set timeout(e) {
		qm(this).timeout = e;
	}
	get [Zm]() {
		return qm(this).fetch;
	}
	set [Zm](e) {
		qm(this).fetch = e;
	}
};
function sh(e) {
	Object.defineProperties(e, function(e) {
		let t;
		if (e.expires_in !== void 0) {
			let n = /* @__PURE__ */ new Date();
			n.setSeconds(n.getSeconds() + e.expires_in), t = n.getTime();
		}
		return {
			expiresIn: {
				__proto__: null,
				value() {
					if (t) {
						let e = Date.now();
						return t > e ? Math.floor((t - e) / 1e3) : 0;
					}
				}
			},
			claims: {
				__proto__: null,
				value() {
					try {
						return Cp(this);
					} catch {
						return;
					}
				}
			}
		};
	}(e));
}
async function ch(e, t, n) {
	let r = arguments.length > 3 && arguments[3] !== void 0 && arguments[3], i = e.headers.get("retry-after")?.trim();
	if (i === void 0) return;
	let a;
	if (/^\d+$/.test(i)) a = parseInt(i, 10);
	else {
		let e = new Date(i);
		if (Number.isFinite(e.getTime())) {
			let t = /* @__PURE__ */ new Date(), n = e.getTime() - t.getTime();
			n > 0 && (a = Math.ceil(n / 1e3));
		}
	}
	if (r && !Number.isFinite(a)) throw new Uf("invalid Retry-After header value", { cause: e });
	a > t && await lh(a - t, n);
}
function lh(e, t) {
	return new Promise((n, r) => {
		let i = (e) => {
			try {
				t.throwIfAborted();
			} catch (e) {
				r(e);
				return;
			}
			if (e <= 0) return void n();
			let a = Math.min(e, 5);
			setTimeout(() => i(e - a), 1e3 * a);
		};
		i(e);
	});
}
async function uh(e, t) {
	vh(e);
	let { as: n, c: r, auth: i, fetch: a, tlsOnly: o, timeout: s } = qm(e);
	return async function(e, t, n, r, i) {
		tp(e), np(t);
		let a = cp(e, "backchannel_authentication_endpoint", t.use_mtls_endpoint_aliases, !0 !== i?.[Af]), o = new URLSearchParams(r);
		o.set("client_id", t.client_id);
		let s = Gf(i?.headers);
		return s.set("accept", "application/json"), yp(e, t, n, a, o, s, i);
	}(n, r, i, t, {
		[Nf]: a,
		[Af]: !o,
		headers: new Headers(Gm),
		signal: yh(s)
	}).then((e) => async function(e, t, n) {
		if (tp(e), np(t), !Df(n, Response)) throw K("\"response\" must be an instance of Response", kf);
		await gp(n, 200, "Backchannel Authentication Endpoint"), qp(n);
		let r = await em(n);
		J(r.auth_req_id, "\"response\" body \"auth_req_id\" property", Y, { body: r });
		let i = typeof r.expires_in == "number" ? r.expires_in : parseFloat(r.expires_in);
		return Jf(i, !0, "\"response\" body \"expires_in\" property", Y, { body: r }), r.expires_in = i, r.interval !== void 0 && Jf(r.interval, !1, "\"response\" body \"interval\" property", Y, { body: r }), r;
	}(n, r, e)).catch(rh);
}
async function dh(e, t, n, r) {
	vh(e), n = new URLSearchParams(n);
	let i = t.interval ?? 5, a = r?.signal ?? AbortSignal.timeout(1e3 * t.expires_in);
	try {
		await lh(i, a);
	} catch (e) {
		rh(e);
	}
	let { as: o, c: s, auth: c, fetch: l, tlsOnly: u, nonRepudiation: d, timeout: f, decrypt: p } = qm(e), m = (i, o) => dh(e, G(G({}, t), {}, { interval: i }), n, G(G({}, r), {}, {
		signal: a,
		flag: o
	})), h = await async function(e, t, n, r, i) {
		tp(e), np(t), J(r, "\"authReqId\"");
		let a = new URLSearchParams(i?.additionalParameters);
		return a.set("auth_req_id", r), bp(e, t, n, "urn:openid:params:grant-type:ciba", a, i);
	}(o, s, c, t.auth_req_id, {
		[Nf]: l,
		[Af]: !u,
		additionalParameters: n,
		DPoP: r?.DPoP,
		headers: new Headers(Gm),
		signal: a.aborted ? a : yh(f)
	}).catch(rh);
	if (h.status === 503 && h.headers.has("retry-after")) return await ch(h, i, a, !0), await h.body?.cancel(), m(i);
	let g = async function(e, t, n, r) {
		return wp(e, t, n, void 0, r?.[Ff], r?.recognizedTokenTypes);
	}(o, s, h, { [Ff]: p }), _;
	try {
		_ = await g;
	} catch (e) {
		if (bh(e, r)) return m(i, xh);
		if (e instanceof lp) switch (e.error) {
			case "slow_down": i += 5;
			case "authorization_pending": return await ch(e.response, i, a), m(i);
		}
		rh(e);
	}
	return _.id_token && await d?.(h), sh(_), _;
}
function fh(e) {
	qm(e).tlsOnly = !1;
}
async function ph(e, t, n, r, i) {
	if (vh(e), !(i?.flag === xh || t instanceof URL || function(e) {
		try {
			return Object.getPrototypeOf(e)[Symbol.toStringTag] === "Request";
		} catch {
			return !1;
		}
	}(t))) throw eh("\"currentUrl\" must be an instance of URL, or Request", $m);
	let a, o, { as: s, c, auth: l, fetch: u, tlsOnly: d, jarm: f, hybrid: p, nonRepudiation: m, timeout: h, decrypt: g, implicit: _ } = qm(e);
	if (i?.flag === xh) a = i.authResponse, o = i.redirectUri;
	else {
		if (!(t instanceof URL)) {
			let e = t;
			switch (t = new URL(t.url), e.method) {
				case "GET": break;
				case "POST":
					let n = new URLSearchParams(await async function(e) {
						if (e.method !== "POST") throw K("form_post responses are expected to use the POST method", Of, { cause: e });
						if (vp(e) !== "application/x-www-form-urlencoded") throw K("form_post responses are expected to use the application/x-www-form-urlencoded content-type", Of, { cause: e });
						return async function(e) {
							if (e.bodyUsed) throw K("form_post Request instances must contain a readable body", Of, { cause: e });
							return e.text();
						}(e);
					}(e));
					if (p) t.hash = n.toString();
					else for (let [e, r] of n.entries()) t.searchParams.append(e, r);
					break;
				default: throw eh("unexpected Request HTTP method", Qm);
			}
		}
		switch (o = function(e) {
			return (e = new URL(e)).search = "", e.hash = "", e.href;
		}(t), !0) {
			case !!f:
				a = await f(t, n?.expectedState);
				break;
			case !!p:
				a = await p(t, n?.expectedNonce, n?.expectedState, n?.maxAge);
				break;
			case !!_: throw TypeError("authorizationCodeGrant() cannot be used by response_type=id_token clients");
			default: try {
				a = function(e, t, n, r) {
					if (tp(e), np(t), n instanceof URL && (n = n.searchParams), !(n instanceof URLSearchParams)) throw K("\"parameters\" must be an instance of URLSearchParams, or URL", kf);
					if (Zp(n, "response")) throw q("\"parameters\" contains a JARM response, use validateJwtAuthResponse() instead of validateAuthResponse()", Y, { parameters: n });
					let i = Zp(n, "iss"), a = Zp(n, "state");
					if (!i && e.authorization_response_iss_parameter_supported) throw q("response parameter \"iss\" (issuer) missing", Y, { parameters: n });
					if (i && i !== e.issuer) throw q("unexpected \"iss\" (issuer) response parameter value", Y, {
						expected: e.issuer,
						parameters: n
					});
					switch (r) {
						case void 0:
						case $p:
							if (a !== void 0) throw q("unexpected \"state\" response parameter encountered", Y, {
								expected: void 0,
								parameters: n
							});
							break;
						case Qp: break;
						default: if (J(r, "\"expectedState\" argument"), a !== r) throw q(a === void 0 ? "response parameter \"state\" missing" : "unexpected \"state\" response parameter value", Y, {
							expected: r,
							parameters: n
						});
					}
					if (Zp(n, "error")) throw new up("authorization response from the server is an error", { cause: n });
					let o = Zp(n, "id_token"), s = Zp(n, "token");
					if (o !== void 0 || s !== void 0) throw new Hf("implicit and hybrid flows are not supported");
					return c = new URLSearchParams(n), Dp.add(c), c;
					var c;
				}(s, c, t.searchParams, n?.expectedState);
			} catch (e) {
				rh(e);
			}
		}
	}
	let v = await async function(e, t, n, r, i, a, o) {
		if (tp(e), np(t), !Dp.has(r)) throw K("\"callbackParameters\" must be an instance of URLSearchParams obtained from \"validateAuthResponse()\", or \"validateJwtAuthResponse()", Of);
		J(i, "\"redirectUri\"");
		let s = Zp(r, "code");
		if (!s) throw q("no authorization code in \"callbackParameters\"", Y);
		let c = new URLSearchParams(o?.additionalParameters);
		return c.set("redirect_uri", i), c.set("code", s), a !== Op && (J(a, "\"codeVerifier\""), c.set("code_verifier", a)), bp(e, t, n, "authorization_code", c, o);
	}(s, c, l, a, o, n?.pkceCodeVerifier || Op, {
		additionalParameters: r,
		[Nf]: u,
		[Af]: !d,
		DPoP: i?.DPoP,
		headers: new Headers(Gm),
		signal: yh(h)
	}).catch(rh);
	typeof n?.expectedNonce != "string" && typeof n?.maxAge != "number" || (n.idTokenExpected = !0);
	let y = async function(e, t, n, r) {
		return typeof r?.expectedNonce == "string" || typeof r?.maxAge == "number" || r != null && r.requireIdToken ? async function(e, t, n, r, i, a, o) {
			let s = [];
			switch (r) {
				case void 0:
					r = jp;
					break;
				case jp: break;
				default: J(r, "\"expectedNonce\" argument"), s.push("nonce");
			}
			switch (i ??= t.default_max_age, i) {
				case void 0:
					i = Mp;
					break;
				case Mp: break;
				default: Jf(i, !0, "\"maxAge\" argument"), s.push("auth_time");
			}
			let c = await wp(e, t, n, s, a, o);
			J(c.id_token, "\"response\" body \"id_token\" property", Y, { body: c });
			let l = Cp(c);
			if (i !== Mp) {
				let e = ep() + Qf(t), n = $f(t);
				if (l.auth_time + i < e - n) throw q("too much time has elapsed since the last End-User authentication", Hp, {
					claims: l,
					now: e,
					tolerance: n,
					claim: "auth_time"
				});
			}
			if (r === jp) {
				if (l.nonce !== void 0) throw q("unexpected ID Token \"nonce\" claim value", Up, {
					expected: void 0,
					claims: l,
					claim: "nonce"
				});
			} else if (l.nonce !== r) throw q("unexpected ID Token \"nonce\" claim value", Up, {
				expected: r,
				claims: l,
				claim: "nonce"
			});
			return c;
		}(e, t, n, r.expectedNonce, r.maxAge, r[Ff], r.recognizedTokenTypes) : async function(e, t, n, r, i) {
			let a = await wp(e, t, n, void 0, r, i), o = Cp(a);
			if (o) {
				if (t.default_max_age !== void 0) {
					Jf(t.default_max_age, !0, "\"client.default_max_age\"");
					let e = ep() + Qf(t), n = $f(t);
					if (o.auth_time + t.default_max_age < e - n) throw q("too much time has elapsed since the last End-User authentication", Hp, {
						claims: o,
						now: e,
						tolerance: n,
						claim: "auth_time"
					});
				}
				if (o.nonce !== void 0) throw q("unexpected ID Token \"nonce\" claim value", Up, {
					expected: void 0,
					claims: o,
					claim: "nonce"
				});
			}
			return a;
		}(e, t, n, r?.[Ff], r?.recognizedTokenTypes);
	}(s, c, v, {
		expectedNonce: n?.expectedNonce,
		maxAge: n?.maxAge,
		requireIdToken: n?.idTokenExpected,
		[Ff]: g
	}), b;
	try {
		b = await y;
	} catch (t) {
		if (bh(t, i)) return ph(e, void 0, n, r, G(G({}, i), {}, {
			flag: xh,
			authResponse: a,
			redirectUri: o
		}));
		rh(t);
	}
	return b.id_token && await m?.(v), sh(b), b;
}
async function mh(e, t, n, r) {
	vh(e), n = new URLSearchParams(n);
	let { as: i, c: a, auth: o, fetch: s, tlsOnly: c, nonRepudiation: l, timeout: u, decrypt: d } = qm(e), f = await async function(e, t, n, r, i) {
		tp(e), np(t), J(r, "\"refreshToken\"");
		let a = new URLSearchParams(i?.additionalParameters);
		return a.set("refresh_token", r), bp(e, t, n, "refresh_token", a, i);
	}(i, a, o, t, {
		[Nf]: s,
		[Af]: !c,
		additionalParameters: n,
		DPoP: r?.DPoP,
		headers: new Headers(Gm),
		signal: yh(u)
	}).catch(rh), p = async function(e, t, n, r) {
		return wp(e, t, n, void 0, r?.[Ff], r?.recognizedTokenTypes);
	}(i, a, f, { [Ff]: d }), m;
	try {
		m = await p;
	} catch (i) {
		if (bh(i, r)) return mh(e, t, n, G(G({}, r), {}, { flag: xh }));
		rh(i);
	}
	return m.id_token && await l?.(f), sh(m), m;
}
async function hh(e, t, n) {
	vh(e), t = new URLSearchParams(t);
	let { as: r, c: i, auth: a, fetch: o, tlsOnly: s, timeout: c } = qm(e), l = async function(e, t, n) {
		return wp(e, t, n, void 0, void 0, void 0);
	}(r, i, await async function(e, t, n, r, i) {
		return tp(e), np(t), bp(e, t, n, "client_credentials", new URLSearchParams(r), i);
	}(r, i, a, t, {
		[Nf]: o,
		[Af]: !s,
		DPoP: n?.DPoP,
		headers: new Headers(Gm),
		signal: yh(c)
	}).catch(rh)), u;
	try {
		u = await l;
	} catch (r) {
		if (bh(r, n)) return hh(e, t, G(G({}, n), {}, { flag: xh }));
		rh(r);
	}
	return sh(u), u;
}
function gh(e, t) {
	vh(e);
	let { as: n, c: r, tlsOnly: i, hybrid: a, jarm: o, implicit: s } = qm(e), c = cp(n, "authorization_endpoint", !1, i);
	if ((t = new URLSearchParams(t)).has("client_id") || t.set("client_id", r.client_id), !t.has("request_uri") && !t.has("request")) {
		if (t.has("response_type") || t.set("response_type", a ? "code id_token" : s ? "id_token" : "code"), s && !t.has("nonce")) throw eh("response_type=id_token clients must provide a nonce parameter in their authorization request parameters", Qm);
		o && t.set("response_mode", "jwt");
	}
	for (let [e, n] of t.entries()) c.searchParams.append(e, n);
	return c;
}
async function _h(e, t, n) {
	vh(e);
	let r = gh(e, t), { as: i, c: a, auth: o, fetch: s, tlsOnly: c, timeout: l } = qm(e), u = async function(e, t, n) {
		if (tp(e), np(t), !Df(n, Response)) throw K("\"response\" must be an instance of Response", kf);
		await gp(n, 201, "Pushed Authorization Request Endpoint"), qp(n);
		let r = await em(n);
		J(r.request_uri, "\"response\" body \"request_uri\" property", Y, { body: r });
		let i = typeof r.expires_in == "number" ? r.expires_in : parseFloat(r.expires_in);
		return Jf(i, !0, "\"response\" body \"expires_in\" property", Y, { body: r }), r.expires_in = i, r;
	}(i, a, await async function(e, t, n, r, i) {
		var a;
		tp(e), np(t);
		let o = cp(e, "pushed_authorization_request_endpoint", t.use_mtls_endpoint_aliases, !0 !== i?.[Af]), s = new URLSearchParams(r);
		s.set("client_id", t.client_id);
		let c = Gf(i?.headers);
		c.set("accept", "application/json"), i?.DPoP !== void 0 && (_p(i.DPoP), await i.DPoP.addProof(o, c, "POST"));
		let l = await yp(e, t, n, o, s, c, i);
		return i == null || (a = i.DPoP) == null || a.cacheNonce(l, o), l;
	}(i, a, o, r.searchParams, {
		[Nf]: s,
		[Af]: !c,
		DPoP: n?.DPoP,
		headers: new Headers(Gm),
		signal: yh(l)
	}).catch(rh)), d;
	try {
		d = await u;
	} catch (r) {
		if (bh(r, n)) return _h(e, t, G(G({}, n), {}, { flag: xh }));
		rh(r);
	}
	return gh(e, { request_uri: d.request_uri });
}
function vh(e) {
	if (!(e instanceof oh)) throw eh("\"config\" must be an instance of Configuration", $m);
	if (Object.getPrototypeOf(e) !== oh.prototype) throw eh("subclassing Configuration is not allowed", Qm);
}
function yh(e) {
	return e ? AbortSignal.timeout(1e3 * e) : void 0;
}
function bh(e, t) {
	return !(t == null || !t.DPoP || t.flag === xh) && function(e) {
		if (e instanceof dp) {
			let { 0: t, length: n } = e.cause;
			return n === 1 && t.scheme === "dpop" && t.parameters.error === "use_dpop_nonce";
		}
		return e instanceof lp && e.error === "use_dpop_nonce";
	}(e);
}
Object.freeze(oh.prototype);
var xh = Symbol();
async function Sh(e, t, n, r) {
	vh(e);
	let { as: i, c: a, auth: o, fetch: s, tlsOnly: c, timeout: l, decrypt: u } = qm(e), d = await async function(e, t, n, r, i, a) {
		return tp(e), np(t), J(r, "\"grantType\""), bp(e, t, n, r, new URLSearchParams(i), a);
	}(i, a, o, t, new URLSearchParams(n), {
		[Nf]: s,
		[Af]: !c,
		DPoP: r?.DPoP,
		headers: new Headers(Gm),
		signal: yh(l)
	}).then((e) => {
		let n;
		return t === "urn:ietf:params:oauth:grant-type:token-exchange" && (n = { n_a: () => {} }), async function(e, t, n, r) {
			return wp(e, t, n, void 0, r?.[Ff], r?.recognizedTokenTypes);
		}(i, a, e, {
			[Ff]: u,
			recognizedTokenTypes: n
		});
	}).catch(rh);
	return sh(d), d;
}
async function Ch(e, t, n) {
	if (!Om(e)) throw new X("Flattened JWS must be an object");
	if (e.protected === void 0 && e.header === void 0) throw new X("Flattened JWS must have either of the \"protected\" or \"header\" members");
	if (e.protected !== void 0 && typeof e.protected != "string") throw new X("JWS Protected Header incorrect type");
	if (e.payload === void 0) throw new X("JWS Payload missing");
	if (typeof e.signature != "string") throw new X("JWS Signature missing or incorrect type");
	if (e.header !== void 0 && !Om(e.header)) throw new X("JWS Unprotected Header incorrect type");
	let r = {};
	if (e.protected) try {
		let t = sm(e.protected);
		r = JSON.parse(im.decode(t));
	} catch {
		throw new X("JWS Protected Header is invalid");
	}
	if (!function() {
		let e = [...arguments].filter(Boolean);
		if (e.length === 0 || e.length === 1) return !0;
		let t;
		for (let n of e) {
			let e = Object.keys(n);
			if (t && t.size !== 0) for (let n of e) {
				if (t.has(n)) return !1;
				t.add(n);
			}
			else t = new Set(e);
		}
		return !0;
	}(r, e.header)) throw new X("JWS Protected and JWS Unprotected Header Parameter names must be disjoint");
	let i = G(G({}, r), e.header), a = function(e, t, n, r, i) {
		if (i.crit !== void 0 && r?.crit === void 0) throw new e("\"crit\" (Critical) Header Parameter MUST be integrity protected");
		if (!r || r.crit === void 0) return /* @__PURE__ */ new Set();
		if (!Array.isArray(r.crit) || r.crit.length === 0 || r.crit.some((e) => typeof e != "string" || e.length === 0)) throw new e("\"crit\" (Critical) Header Parameter MUST be an array of non-empty strings when present");
		let a;
		a = n === void 0 ? t : new Map([...Object.entries(n), ...t.entries()]);
		for (let t of r.crit) {
			if (!a.has(t)) throw new _m(`Extension Header Parameter "${t}" is not recognized`);
			if (i[t] === void 0) throw new e(`Extension Header Parameter "${t}" is missing`);
			if (a.get(t) && r[t] === void 0) throw new e(`Extension Header Parameter "${t}" MUST be integrity protected`);
		}
		return new Set(r.crit);
	}(X, /* @__PURE__ */ new Map([["b64", !0]]), n?.crit, r, i), o = !0;
	if (a.has("b64") && (o = r.b64, typeof o != "boolean")) throw new X("The \"b64\" (base64url-encode payload) Header Parameter must be a boolean");
	let { alg: s } = i;
	if (typeof s != "string" || !s) throw new X("JWS \"alg\" (Algorithm) Header Parameter missing or invalid");
	let c = n && function(e, t) {
		if (t !== void 0 && (!Array.isArray(t) || t.some((e) => typeof e != "string"))) throw TypeError("\"algorithms\" option must be an array of strings");
		if (t) return new Set(t);
	}(0, n.algorithms);
	if (c && !c.has(s)) throw new gm("\"alg\" (Algorithm) Header Parameter value not allowed");
	if (o) {
		if (typeof e.payload != "string") throw new X("JWS Payload must be a string");
	} else if (typeof e.payload != "string" && !(e.payload instanceof Uint8Array)) throw new X("JWS Payload must be a string or an Uint8Array instance");
	let l = !1;
	typeof t == "function" && (t = await t(r, e), l = !0), function(e, t, n) {
		switch (e.substring(0, 2)) {
			case "A1":
			case "A2":
			case "di":
			case "HS":
			case "PB":
				((e, t, n) => {
					if (!(t instanceof Uint8Array)) {
						if (km(t)) {
							if (((e) => e.kty === "oct" && typeof e.k == "string")(t) && Hm(e, t, n)) return;
							throw TypeError("JSON Web Key for symmetric algorithms must have JWK \"kty\" (Key Type) equal to \"oct\" and the JWK \"k\" (Key Value) present");
						}
						if (!Em(t)) throw TypeError(fm(e, t, "CryptoKey", "KeyObject", "JSON Web Key", "Uint8Array"));
						if (t.type !== "secret") throw TypeError(`${Vm(t)} instances for symmetric algorithms must be of type "secret"`);
					}
				})(e, t, n);
				break;
			default: ((e, t, n) => {
				if (km(t)) switch (n) {
					case "decrypt":
					case "sign":
						if (((e) => e.kty !== "oct" && (e.kty === "AKP" && typeof e.priv == "string" || typeof e.d == "string"))(t) && Hm(e, t, n)) return;
						throw TypeError("JSON Web Key for this operation must be a private JWK");
					case "encrypt":
					case "verify":
						if (((e) => e.kty !== "oct" && e.d === void 0 && e.priv === void 0)(t) && Hm(e, t, n)) return;
						throw TypeError("JSON Web Key for this operation must be a public JWK");
				}
				if (!Em(t)) throw TypeError(fm(e, t, "CryptoKey", "KeyObject", "JSON Web Key"));
				if (t.type === "secret") throw TypeError(`${Vm(t)} instances for asymmetric algorithms must not be of type "secret"`);
				if (t.type === "public") switch (n) {
					case "sign": throw TypeError(`${Vm(t)} instances for asymmetric algorithm signing must be of type "private"`);
					case "decrypt": throw TypeError(`${Vm(t)} instances for asymmetric algorithm decryption must be of type "private"`);
				}
				if (t.type === "private") switch (n) {
					case "verify": throw TypeError(`${Vm(t)} instances for asymmetric algorithm verifying must be of type "public"`);
					case "encrypt": throw TypeError(`${Vm(t)} instances for asymmetric algorithm encryption must be of type "public"`);
				}
			})(e, t, n);
		}
	}(s, t, "verify");
	let u = function() {
		var e = [...arguments];
		let t = e.reduce((e, t) => {
			let { length: n } = t;
			return e + n;
		}, 0), n = new Uint8Array(t), r = 0;
		for (let t of e) n.set(t, r), r += t.length;
		return n;
	}(e.protected === void 0 ? /* @__PURE__ */ new Uint8Array() : am(e.protected), am("."), typeof e.payload == "string" ? o ? am(e.payload) : rm.encode(e.payload) : e.payload), d = Dm(e.signature, "signature", X), f = await async function(e, t) {
		if (e instanceof Uint8Array || wm(e)) return e;
		if (Tm(e)) {
			if (e.type === "secret") return e.export();
			if ("toCryptoKey" in e && typeof e.toCryptoKey == "function") try {
				return ((e, t) => {
					Pm ||= /* @__PURE__ */ new WeakMap();
					let n = Pm.get(e);
					if (n != null && n[t]) return n[t];
					let r = e.type === "public", i = !!r, a;
					if (e.asymmetricKeyType === "x25519") {
						switch (t) {
							case "ECDH-ES":
							case "ECDH-ES+A128KW":
							case "ECDH-ES+A192KW":
							case "ECDH-ES+A256KW": break;
							default: throw TypeError(Nm);
						}
						a = e.toCryptoKey(e.asymmetricKeyType, i, r ? [] : ["deriveBits"]);
					}
					if (e.asymmetricKeyType === "ed25519") {
						if (t !== "EdDSA" && t !== "Ed25519") throw TypeError(Nm);
						a = e.toCryptoKey(e.asymmetricKeyType, i, [r ? "verify" : "sign"]);
					}
					switch (e.asymmetricKeyType) {
						case "ml-dsa-44":
						case "ml-dsa-65":
						case "ml-dsa-87":
							if (t !== e.asymmetricKeyType.toUpperCase()) throw TypeError(Nm);
							a = e.toCryptoKey(e.asymmetricKeyType, i, [r ? "verify" : "sign"]);
					}
					if (e.asymmetricKeyType === "rsa") {
						let n;
						switch (t) {
							case "RSA-OAEP":
								n = "SHA-1";
								break;
							case "RS256":
							case "PS256":
							case "RSA-OAEP-256":
								n = "SHA-256";
								break;
							case "RS384":
							case "PS384":
							case "RSA-OAEP-384":
								n = "SHA-384";
								break;
							case "RS512":
							case "PS512":
							case "RSA-OAEP-512":
								n = "SHA-512";
								break;
							default: throw TypeError(Nm);
						}
						if (t.startsWith("RSA-OAEP")) return e.toCryptoKey({
							name: "RSA-OAEP",
							hash: n
						}, i, r ? ["encrypt"] : ["decrypt"]);
						a = e.toCryptoKey({
							name: t.startsWith("PS") ? "RSA-PSS" : "RSASSA-PKCS1-v1_5",
							hash: n
						}, i, [r ? "verify" : "sign"]);
					}
					if (e.asymmetricKeyType === "ec") {
						let n = (/* @__PURE__ */ new Map([
							["prime256v1", "P-256"],
							["secp384r1", "P-384"],
							["secp521r1", "P-521"]
						])).get(e.asymmetricKeyDetails?.namedCurve);
						if (!n) throw TypeError(Nm);
						let o = {
							ES256: "P-256",
							ES384: "P-384",
							ES512: "P-521"
						};
						o[t] && n === o[t] && (a = e.toCryptoKey({
							name: "ECDSA",
							namedCurve: n
						}, i, [r ? "verify" : "sign"])), t.startsWith("ECDH-ES") && (a = e.toCryptoKey({
							name: "ECDH",
							namedCurve: n
						}, i, r ? [] : ["deriveBits"]));
					}
					if (!a) throw TypeError(Nm);
					return n ? n[t] = a : Pm.set(e, { [t]: a }), a;
				})(e, t);
			} catch (e) {
				if (e instanceof TypeError) throw e;
			}
			return Fm(e, e.export({ format: "jwk" }), t);
		}
		if (km(e)) return e.k ? sm(e.k) : Fm(e, e, t, !0);
		throw Error("unreachable");
	}(t, s);
	if (!await async function(e, t, n, r) {
		let i = await Am(e, t, "verify");
		(function(e, t) {
			if (e.startsWith("RS") || e.startsWith("PS")) {
				let { modulusLength: n } = t.algorithm;
				if (typeof n != "number" || n < 2048) throw TypeError(`${e} requires key modulusLength to be 2048 bits or larger`);
			}
		})(e, i);
		let a = function(e, t) {
			let n = `SHA-${e.slice(-3)}`;
			switch (e) {
				case "HS256":
				case "HS384":
				case "HS512": return {
					hash: n,
					name: "HMAC"
				};
				case "PS256":
				case "PS384":
				case "PS512": return {
					hash: n,
					name: "RSA-PSS",
					saltLength: parseInt(e.slice(-3), 10) >> 3
				};
				case "RS256":
				case "RS384":
				case "RS512": return {
					hash: n,
					name: "RSASSA-PKCS1-v1_5"
				};
				case "ES256":
				case "ES384":
				case "ES512": return {
					hash: n,
					name: "ECDSA",
					namedCurve: t.namedCurve
				};
				case "Ed25519":
				case "EdDSA": return { name: "Ed25519" };
				case "ML-DSA-44":
				case "ML-DSA-65":
				case "ML-DSA-87": return { name: e };
				default: throw new _m(`alg ${e} is not supported either by JOSE or your javascript runtime`);
			}
		}(e, i.algorithm);
		try {
			return await crypto.subtle.verify(a, i, n, r);
		} catch {
			return !1;
		}
	}(s, f, d, u)) throw new Cm();
	let p;
	p = o ? Dm(e.payload, "payload", X) : typeof e.payload == "string" ? rm.encode(e.payload) : e.payload;
	let m = { payload: p };
	return e.protected !== void 0 && (m.protectedHeader = r), e.header !== void 0 && (m.unprotectedHeader = e.header), l ? G(G({}, m), {}, { key: f }) : m;
}
var wh = /^(\+|\-)? ?(\d+|\d+\.\d+) ?(seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)(?: (ago|from now))?$/i;
function Th(e) {
	let t = wh.exec(e);
	if (!t || t[4] && t[1]) throw TypeError("Invalid time period format");
	let n = parseFloat(t[2]), r;
	switch (t[3].toLowerCase()) {
		case "sec":
		case "secs":
		case "second":
		case "seconds":
		case "s":
			r = Math.round(n);
			break;
		case "minute":
		case "minutes":
		case "min":
		case "mins":
		case "m":
			r = Math.round(60 * n);
			break;
		case "hour":
		case "hours":
		case "hr":
		case "hrs":
		case "h":
			r = Math.round(3600 * n);
			break;
		case "day":
		case "days":
		case "d":
			r = Math.round(86400 * n);
			break;
		case "week":
		case "weeks":
		case "w":
			r = Math.round(604800 * n);
			break;
		default: r = Math.round(31557600 * n);
	}
	return t[1] === "-" || t[4] === "ago" ? -r : r;
}
var Eh = (e) => e.includes("/") ? e.toLowerCase() : `application/${e.toLowerCase()}`;
function Dh(e, t) {
	let n, r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
	try {
		n = JSON.parse(im.decode(t));
	} catch {}
	if (!Om(n)) throw new vm("JWT Claims Set must be a top-level JSON object");
	let { typ: i } = r;
	if (i && (typeof e.typ != "string" || Eh(e.typ) !== Eh(i))) throw new mm("unexpected \"typ\" JWT header value", n, "typ", "check_failed");
	let { requiredClaims: a = [], issuer: o, subject: s, audience: c, maxTokenAge: l } = r, u = [...a];
	l !== void 0 && u.push("iat"), c !== void 0 && u.push("aud"), s !== void 0 && u.push("sub"), o !== void 0 && u.push("iss");
	for (let e of new Set(u.reverse())) if (!(e in n)) throw new mm(`missing required "${e}" claim`, n, e, "missing");
	if (o && !(Array.isArray(o) ? o : [o]).includes(n.iss)) throw new mm("unexpected \"iss\" claim value", n, "iss", "check_failed");
	if (s && n.sub !== s) throw new mm("unexpected \"sub\" claim value", n, "sub", "check_failed");
	if (c && (f = typeof c == "string" ? [c] : c, !(typeof (d = n.aud) == "string" ? f.includes(d) : Array.isArray(d) && f.some(Set.prototype.has.bind(new Set(d)))))) throw new mm("unexpected \"aud\" claim value", n, "aud", "check_failed");
	var d, f;
	let p;
	switch (typeof r.clockTolerance) {
		case "string":
			p = Th(r.clockTolerance);
			break;
		case "number":
			p = r.clockTolerance;
			break;
		case "undefined":
			p = 0;
			break;
		default: throw TypeError("Invalid clockTolerance option type");
	}
	let { currentDate: m } = r, h = (g = m || /* @__PURE__ */ new Date(), Math.floor(g.getTime() / 1e3));
	var g;
	if ((n.iat !== void 0 || l) && typeof n.iat != "number") throw new mm("\"iat\" claim must be a number", n, "iat", "invalid");
	if (n.nbf !== void 0) {
		if (typeof n.nbf != "number") throw new mm("\"nbf\" claim must be a number", n, "nbf", "invalid");
		if (n.nbf > h + p) throw new mm("\"nbf\" claim timestamp check failed", n, "nbf", "check_failed");
	}
	if (n.exp !== void 0) {
		if (typeof n.exp != "number") throw new mm("\"exp\" claim must be a number", n, "exp", "invalid");
		if (n.exp <= h - p) throw new hm("\"exp\" claim timestamp check failed", n, "exp", "check_failed");
	}
	if (l) {
		let e = h - n.iat;
		if (e - p > (typeof l == "number" ? l : Th(l))) throw new hm("\"iat\" claim timestamp check failed (too far in the past)", n, "iat", "check_failed");
		if (e < 0 - p) throw new mm("\"iat\" claim timestamp check failed (it should be in the past)", n, "iat", "check_failed");
	}
	return n;
}
function Oh(e) {
	return Om(e);
}
var kh, Ah, jh = /* @__PURE__ */ new WeakMap(), Mh = /* @__PURE__ */ new WeakMap(), Nh = class {
	constructor(e) {
		if (H(this, jh, void 0), H(this, Mh, /* @__PURE__ */ new WeakMap()), !function(e) {
			return e && typeof e == "object" && Array.isArray(e.keys) && e.keys.every(Oh);
		}(e)) throw new ym("JSON Web Key Set malformed");
		U(jh, this, structuredClone(e));
	}
	jwks() {
		return V(jh, this);
	}
	async getKey(e, t) {
		let { alg: n, kid: r } = G(G({}, e), t?.header), i = function(e) {
			switch (typeof e == "string" && e.slice(0, 2)) {
				case "RS":
				case "PS": return "RSA";
				case "ES": return "EC";
				case "Ed": return "OKP";
				case "ML": return "AKP";
				default: throw new _m("Unsupported \"alg\" value for a JSON Web Key Set");
			}
		}(n), a = V(jh, this).keys.filter((e) => {
			let t = i === e.kty;
			if (t && typeof r == "string" && (t = r === e.kid), !t || typeof e.alg != "string" && i !== "AKP" || (t = n === e.alg), t && typeof e.use == "string" && (t = e.use === "sig"), t && Array.isArray(e.key_ops) && (t = e.key_ops.includes("verify")), t) switch (n) {
				case "ES256":
					t = e.crv === "P-256";
					break;
				case "ES384":
					t = e.crv === "P-384";
					break;
				case "ES512":
					t = e.crv === "P-521";
					break;
				case "Ed25519":
				case "EdDSA": t = e.crv === "Ed25519";
			}
			return t;
		}), { 0: o, length: s } = a;
		if (s === 0) throw new bm();
		if (s !== 1) {
			let e = new xm(), t = V(Mh, this);
			throw e[Symbol.asyncIterator] = function(e) {
				return function() {
					return new Cf(e.apply(this, arguments));
				};
			}(function* () {
				for (let e of a) try {
					yield yield yf(Ph(t, e, n));
				} catch {}
			}), e;
		}
		return Ph(V(Mh, this), o, n);
	}
};
async function Ph(e, t, n) {
	let r = e.get(t) || e.set(t, {}).get(t);
	if (r[n] === void 0) {
		let e = await async function(e, t) {
			if (!Om(e)) throw TypeError("JWK must be an object");
			let n;
			switch (t ??= e.alg, n ??= e.ext, e.kty) {
				case "oct":
					if (typeof e.k != "string" || !e.k) throw TypeError("missing \"k\" (Key Value) Parameter value");
					return sm(e.k);
				case "RSA":
					if ("oth" in e && e.oth !== void 0) throw new _m("RSA JWK \"oth\" (Other Primes Info) Parameter value is not supported");
					return Mm(G(G({}, e), {}, {
						alg: t,
						ext: n
					}));
				case "AKP":
					if (typeof e.alg != "string" || !e.alg) throw TypeError("missing \"alg\" (Algorithm) Parameter value");
					if (t !== void 0 && t !== e.alg) throw TypeError("JWK alg and alg option value mismatch");
					return Mm(G(G({}, e), {}, { ext: n }));
				case "EC":
				case "OKP": return Mm(G(G({}, e), {}, {
					alg: t,
					ext: n
				}));
				default: throw new _m("Unsupported \"kty\" (Key Type) Parameter value");
			}
		}(G(G({}, t), {}, { ext: !0 }), n);
		if (e instanceof Uint8Array || e.type !== "public") throw new ym("JSON Web Key Set members must be public keys");
		r[n] = e;
	}
	return r[n];
}
function Fh(e) {
	let t = new Nh(e), n = async (e, n) => t.getKey(e, n);
	return Object.defineProperties(n, { jwks: {
		value: () => structuredClone(t.jwks()),
		enumerable: !1,
		configurable: !1,
		writable: !1
	} }), n;
}
var Ih;
(typeof navigator > "u" || (kh = navigator.userAgent) == null || (Ah = kh.startsWith) == null || !Ah.call(kh, "Mozilla/5.0 ")) && (Ih = "jose/v6.2.2");
var Lh = Symbol(), Rh = Symbol(), zh = /* @__PURE__ */ new WeakMap(), Bh = /* @__PURE__ */ new WeakMap(), Vh = /* @__PURE__ */ new WeakMap(), Hh = /* @__PURE__ */ new WeakMap(), Uh = /* @__PURE__ */ new WeakMap(), Wh = /* @__PURE__ */ new WeakMap(), Gh = /* @__PURE__ */ new WeakMap(), Kh = /* @__PURE__ */ new WeakMap(), qh = /* @__PURE__ */ new WeakMap(), Jh = /* @__PURE__ */ new WeakMap(), Yh = class {
	constructor(e, t) {
		if (H(this, zh, void 0), H(this, Bh, void 0), H(this, Vh, void 0), H(this, Hh, void 0), H(this, Uh, void 0), H(this, Wh, void 0), H(this, Gh, void 0), H(this, Kh, void 0), H(this, qh, void 0), H(this, Jh, void 0), !(e instanceof URL)) throw TypeError("url must be an instance of URL");
		var n, r;
		U(zh, this, new URL(e.href)), U(Bh, this, typeof t?.timeoutDuration == "number" ? t?.timeoutDuration : 5e3), U(Vh, this, typeof t?.cooldownDuration == "number" ? t?.cooldownDuration : 3e4), U(Hh, this, typeof t?.cacheMaxAge == "number" ? t?.cacheMaxAge : 6e5), U(Gh, this, new Headers(t?.headers)), Ih && !V(Gh, this).has("User-Agent") && V(Gh, this).set("User-Agent", Ih), V(Gh, this).has("accept") || (V(Gh, this).set("accept", "application/json"), V(Gh, this).append("accept", "application/jwk-set+json")), U(Kh, this, t?.[Lh]), t?.[Rh] !== void 0 && (U(Jh, this, t?.[Rh]), n = t?.[Rh], r = V(Hh, this), typeof n == "object" && n && "uat" in n && typeof n.uat == "number" && !(Date.now() - n.uat >= r) && "jwks" in n && Om(n.jwks) && Array.isArray(n.jwks.keys) && Array.prototype.every.call(n.jwks.keys, Om) && (U(Uh, this, V(Jh, this).uat), U(qh, this, Fh(V(Jh, this).jwks))));
	}
	pendingFetch() {
		return !!V(Wh, this);
	}
	coolingDown() {
		return typeof V(Uh, this) == "number" && Date.now() < V(Uh, this) + V(Vh, this);
	}
	fresh() {
		return typeof V(Uh, this) == "number" && Date.now() < V(Uh, this) + V(Hh, this);
	}
	jwks() {
		return V(qh, this)?.jwks();
	}
	async getKey(e, t) {
		V(qh, this) && this.fresh() || await this.reload();
		try {
			return await V(qh, this).call(this, e, t);
		} catch (n) {
			if (n instanceof bm && !1 === this.coolingDown()) return await this.reload(), V(qh, this).call(this, e, t);
			throw n;
		}
	}
	async reload() {
		V(Wh, this) && (typeof WebSocketPair < "u" || typeof navigator < "u" && navigator.userAgent === "Cloudflare-Workers" || typeof EdgeRuntime < "u" && EdgeRuntime === "vercel") && U(Wh, this, void 0), V(Wh, this) || U(Wh, this, async function(e, t, n) {
			let r = await (arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : fetch)(e, {
				method: "GET",
				signal: n,
				redirect: "manual",
				headers: t
			}).catch((e) => {
				throw e.name === "TimeoutError" ? new Sm() : e;
			});
			if (r.status !== 200) throw new pm("Expected 200 OK from the JSON Web Key Set HTTP response");
			try {
				return await r.json();
			} catch {
				throw new pm("Failed to parse the JSON Web Key Set HTTP response as JSON");
			}
		}(V(zh, this).href, V(Gh, this), AbortSignal.timeout(V(Bh, this)), V(Kh, this)).then((e) => {
			U(qh, this, Fh(e)), V(Jh, this) && (V(Jh, this).uat = Date.now(), V(Jh, this).jwks = e), U(Uh, this, Date.now()), U(Wh, this, void 0);
		}).catch((e) => {
			throw U(Wh, this, void 0), e;
		})), await V(Wh, this);
	}
}, Xh = ["mfaToken"], Zh = ["mfaToken"], Qh, $h, eg, tg, ng, rg, ig, ag, og, Z, sg, cg, lg, ug, dg, Q, fg = class extends Error {
	constructor(e, t) {
		super(t), W(this, "code", void 0), this.name = "NotSupportedError", this.code = e;
	}
}, pg = class extends Error {
	constructor(e, t, n) {
		super(t), W(this, "cause", void 0), W(this, "code", void 0), this.code = e, this.cause = n && {
			error: n.error,
			error_description: n.error_description,
			message: n.message
		};
	}
}, mg = class extends pg {
	constructor(e, t) {
		super("token_by_code_error", e, t), this.name = "TokenByCodeError";
	}
}, hg = class extends pg {
	constructor(e, t) {
		super("token_by_client_credentials_error", e, t), this.name = "TokenByClientCredentialsError";
	}
}, gg = class extends pg {
	constructor(e, t) {
		super("token_by_refresh_token_error", e, t), this.name = "TokenByRefreshTokenError";
	}
}, _g = class extends pg {
	constructor(e, t) {
		super("token_by_password_error", e, t), this.name = "TokenByPasswordError";
	}
}, vg = class extends pg {
	constructor(e, t) {
		super("token_for_connection_error", e, t), this.name = "TokenForConnectionErrorCode";
	}
}, yg = class extends pg {
	constructor(e, t) {
		super("token_exchange_error", e, t), this.name = "TokenExchangeError";
	}
}, bg = class extends Error {
	constructor(e) {
		super(e), W(this, "code", "verify_logout_token_error"), this.name = "VerifyLogoutTokenError";
	}
}, xg = class extends pg {
	constructor(e) {
		super("backchannel_authentication_error", "There was an error when trying to use Client-Initiated Backchannel Authentication.", e), W(this, "code", "backchannel_authentication_error"), this.name = "BackchannelAuthenticationError";
	}
}, Sg = class extends pg {
	constructor(e) {
		super("build_authorization_url_error", "There was an error when trying to build the authorization URL.", e), this.name = "BuildAuthorizationUrlError";
	}
}, Cg = class extends pg {
	constructor(e) {
		super("build_link_user_url_error", "There was an error when trying to build the Link User URL.", e), this.name = "BuildLinkUserUrlError";
	}
}, wg = class extends pg {
	constructor(e) {
		super("build_unlink_user_url_error", "There was an error when trying to build the Unlink User URL.", e), this.name = "BuildUnlinkUserUrlError";
	}
}, Tg = class extends Error {
	constructor() {
		super("The client secret or client assertion signing key must be provided."), W(this, "code", "missing_client_auth_error"), this.name = "MissingClientAuthError";
	}
};
function Eg(e) {
	return Object.entries(e).filter((e) => {
		let [, t] = e;
		return t !== void 0;
	}).reduce((e, t) => G(G({}, e), {}, { [t[0]]: t[1] }), {});
}
var Dg = class extends Error {
	constructor(e, t, n) {
		super(t), W(this, "cause", void 0), W(this, "code", void 0), this.code = e, this.cause = n && {
			error: n.error,
			error_description: n.error_description,
			message: n.message
		};
	}
}, Og = class extends Dg {
	constructor(e, t) {
		super("mfa_list_authenticators_error", e, t), this.name = "MfaListAuthenticatorsError";
	}
}, kg = class extends Dg {
	constructor(e, t) {
		super("mfa_enrollment_error", e, t), this.name = "MfaEnrollmentError";
	}
}, Ag = class extends Dg {
	constructor(e, t) {
		super("mfa_delete_authenticator_error", e, t), this.name = "MfaDeleteAuthenticatorError";
	}
}, jg = class extends Dg {
	constructor(e, t) {
		super("mfa_challenge_error", e, t), this.name = "MfaChallengeError";
	}
};
function Mg(e) {
	return {
		id: e.id,
		authenticatorType: e.authenticator_type,
		active: e.active,
		name: e.name,
		oobChannels: e.oob_channels,
		type: e.type
	};
}
var Ng = (Qh = /* @__PURE__ */ new WeakMap(), $h = /* @__PURE__ */ new WeakMap(), eg = /* @__PURE__ */ new WeakMap(), class {
	constructor(e) {
		H(this, Qh, void 0), H(this, $h, void 0), H(this, eg, void 0), U(Qh, this, `https://${e.domain}`), U($h, this, e.clientId), U(eg, this, e.customFetch ?? function() {
			return fetch(...arguments);
		});
	}
	async listAuthenticators(e) {
		let t = `${V(Qh, this)}/mfa/authenticators`, { mfaToken: n } = e, r = await V(eg, this).call(this, t, {
			method: "GET",
			headers: {
				Authorization: `Bearer ${n}`,
				"Content-Type": "application/json"
			}
		});
		if (!r.ok) {
			let e = await r.json();
			throw new Og(e.error_description || "Failed to list authenticators", e);
		}
		return (await r.json()).map(Mg);
	}
	async enrollAuthenticator(e) {
		let t = `${V(Qh, this)}/mfa/associate`, { mfaToken: n } = e, r = Sf(e, Xh), i = { authenticator_types: r.authenticatorTypes };
		"oobChannels" in r && (i.oob_channels = r.oobChannels), "phoneNumber" in r && r.phoneNumber && (i.phone_number = r.phoneNumber), "email" in r && r.email && (i.email = r.email);
		let a = await V(eg, this).call(this, t, {
			method: "POST",
			headers: {
				Authorization: `Bearer ${n}`,
				"Content-Type": "application/json"
			},
			body: JSON.stringify(i)
		});
		if (!a.ok) {
			let e = await a.json();
			throw new kg(e.error_description || "Failed to enroll authenticator", e);
		}
		return function(e) {
			if (e.authenticator_type === "otp") return {
				authenticatorType: "otp",
				secret: e.secret,
				barcodeUri: e.barcode_uri,
				recoveryCodes: e.recovery_codes,
				id: e.id
			};
			if (e.authenticator_type === "oob") return {
				authenticatorType: "oob",
				oobChannel: e.oob_channel,
				oobCode: e.oob_code,
				bindingMethod: e.binding_method,
				id: e.id,
				barcodeUri: e.barcode_uri,
				recoveryCodes: e.recovery_codes
			};
			throw Error(`Unexpected authenticator type: ${e.authenticator_type}`);
		}(await a.json());
	}
	async deleteAuthenticator(e) {
		let { authenticatorId: t, mfaToken: n } = e, r = `${V(Qh, this)}/mfa/authenticators/${encodeURIComponent(t)}`, i = await V(eg, this).call(this, r, {
			method: "DELETE",
			headers: {
				Authorization: `Bearer ${n}`,
				"Content-Type": "application/json"
			}
		});
		if (!i.ok) {
			let e = await i.json();
			throw new Ag(e.error_description || "Failed to delete authenticator", e);
		}
	}
	async challengeAuthenticator(e) {
		let t = `${V(Qh, this)}/mfa/challenge`, { mfaToken: n } = e, r = Sf(e, Zh), i = {
			mfa_token: n,
			client_id: V($h, this),
			challenge_type: r.challengeType
		};
		r.authenticatorId && (i.authenticator_id = r.authenticatorId);
		let a = await V(eg, this).call(this, t, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(i)
		});
		if (!a.ok) {
			let e = await a.json();
			throw new jg(e.error_description || "Failed to challenge authenticator", e);
		}
		return function(e) {
			let t = { challengeType: e.challenge_type };
			return e.oob_code !== void 0 && (t.oobCode = e.oob_code), e.binding_method !== void 0 && (t.bindingMethod = e.binding_method), t;
		}(await a.json());
	}
}), Pg = class e {
	constructor(e, t, n, r, i, a, o) {
		W(this, "accessToken", void 0), W(this, "idToken", void 0), W(this, "refreshToken", void 0), W(this, "expiresAt", void 0), W(this, "scope", void 0), W(this, "claims", void 0), W(this, "authorizationDetails", void 0), W(this, "tokenType", void 0), W(this, "issuedTokenType", void 0), this.accessToken = e, this.idToken = n, this.refreshToken = r, this.expiresAt = t, this.scope = i, this.claims = a, this.authorizationDetails = o;
	}
	static fromTokenEndpointResponse(t) {
		let n = t.id_token ? t.claims() : void 0, r = new e(t.access_token, Math.floor(Date.now() / 1e3) + Number(t.expires_in), t.id_token, t.refresh_token, t.scope, n, t.authorization_details);
		return r.tokenType = t.token_type, r.issuedTokenType = t.issued_token_type, r;
	}
}, Fg = (tg = /* @__PURE__ */ new WeakMap(), ng = /* @__PURE__ */ new WeakMap(), rg = /* @__PURE__ */ new WeakMap(), class {
	constructor(e, t) {
		H(this, tg, /* @__PURE__ */ new Map()), H(this, ng, void 0), H(this, rg, void 0), U(rg, this, Math.max(1, Math.floor(e))), U(ng, this, Math.max(0, Math.floor(t)));
	}
	get(e) {
		let t = V(tg, this).get(e);
		if (t) {
			if (!(Date.now() >= t.expiresAt)) return V(tg, this).delete(e), V(tg, this).set(e, t), t.value;
			V(tg, this).delete(e);
		}
	}
	set(e, t) {
		for (V(tg, this).has(e) && V(tg, this).delete(e), V(tg, this).set(e, {
			value: t,
			expiresAt: Date.now() + V(ng, this)
		}); V(tg, this).size > V(rg, this);) {
			let e = V(tg, this).keys().next().value;
			if (e === void 0) break;
			V(tg, this).delete(e);
		}
	}
}), Ig = /* @__PURE__ */ new Map();
function Lg(e) {
	return {
		ttlMs: 1e3 * (typeof e?.ttl == "number" ? e.ttl : 600),
		maxEntries: typeof e?.maxEntries == "number" && e.maxEntries > 0 ? e.maxEntries : 100
	};
}
var Rg = class {
	static createDiscoveryCache(e) {
		let t = (n = e.maxEntries, r = e.ttlMs, `${n}:${r}`);
		var n, r;
		let i = (a = t, Ig.get(a));
		var a;
		return i || (i = new Fg(e.maxEntries, e.ttlMs), Ig.set(t, i)), i;
	}
	static createJwksCache() {
		return {};
	}
}, zg = "openid profile email offline_access", Bg = Object.freeze(/* @__PURE__ */ new Set([
	"grant_type",
	"client_id",
	"client_secret",
	"client_assertion",
	"client_assertion_type",
	"subject_token",
	"subject_token_type",
	"requested_token_type",
	"actor_token",
	"actor_token_type",
	"audience",
	"aud",
	"resource",
	"resources",
	"resource_indicator",
	"scope",
	"connection",
	"login_hint",
	"organization",
	"assertion"
]));
function Vg(e) {
	if (e == null) throw new yg("subject_token is required");
	if (typeof e != "string") throw new yg("subject_token must be a string");
	if (e.trim().length === 0) throw new yg("subject_token cannot be blank or whitespace");
	if (e !== e.trim()) throw new yg("subject_token must not include leading or trailing whitespace");
	if (/^bearer\s+/i.test(e)) throw new yg("subject_token must not include the 'Bearer ' prefix");
}
function Hg(e, t) {
	if (t) {
		for (let [n, r] of Object.entries(t)) if (!Bg.has(n)) if (Array.isArray(r)) {
			if (r.length > 20) throw new yg(`Parameter '${n}' exceeds maximum array size of 20`);
			r.forEach((t) => {
				e.append(n, t);
			});
		} else e.append(n, r);
	}
}
var Ug = "urn:ietf:params:oauth:token-type:access_token", Wg = (ig = /* @__PURE__ */ new WeakMap(), ag = /* @__PURE__ */ new WeakMap(), og = /* @__PURE__ */ new WeakMap(), Z = /* @__PURE__ */ new WeakMap(), sg = /* @__PURE__ */ new WeakMap(), cg = /* @__PURE__ */ new WeakMap(), lg = /* @__PURE__ */ new WeakMap(), ug = /* @__PURE__ */ new WeakMap(), dg = /* @__PURE__ */ new WeakMap(), Q = /* @__PURE__ */ new WeakSet(), class {
	constructor(e) {
		var t;
		if (function(e, t) {
			bf(e, t), t.add(e);
		}(this, Q), H(this, ig, void 0), H(this, ag, void 0), H(this, og, void 0), H(this, Z, void 0), H(this, sg, void 0), H(this, cg, void 0), H(this, lg, void 0), H(this, ug, void 0), H(this, dg, void 0), W(this, "mfa", void 0), U(Z, this, e), e.useMtls && !e.customFetch) throw new fg("mtls_without_custom_fetch_not_supported", "Using mTLS without a custom fetch implementation is not supported");
		U(sg, this, function(e, t) {
			if (!1 === t.enabled) return e;
			let n = {
				name: t.name,
				version: t.version
			}, r = btoa(JSON.stringify(n));
			return async (t, n) => {
				let i = t instanceof Request ? new Headers(t.headers) : new Headers();
				return n != null && n.headers && new Headers(n.headers).forEach((e, t) => {
					i.set(t, e);
				}), i.set("Auth0-Client", r), e(t, G(G({}, n), {}, { headers: i }));
			};
		}(e.customFetch ?? function() {
			return fetch(...arguments);
		}, !1 === (t = e.telemetry)?.enabled ? t : {
			enabled: !0,
			name: t?.name ?? "@auth0/auth0-auth-js",
			version: t?.version ?? "1.6.0"
		}));
		let n = Lg(e.discoveryCache);
		U(lg, this, Rg.createDiscoveryCache(n)), U(ug, this, /* @__PURE__ */ new Map()), U(dg, this, Rg.createJwksCache()), this.mfa = new Ng({
			domain: V(Z, this).domain,
			clientId: V(Z, this).clientId,
			customFetch: V(sg, this)
		});
	}
	async getServerMetadata() {
		let { serverMetadata: e } = await B(Q, this, qg).call(this);
		return e;
	}
	async buildAuthorizationUrl(e) {
		let { serverMetadata: t } = await B(Q, this, qg).call(this);
		if (e != null && e.pushedAuthorizationRequests && !t.pushed_authorization_request_endpoint) throw new fg("par_not_supported_error", "The Auth0 tenant does not have pushed authorization requests enabled. Learn how to enable it here: https://auth0.com/docs/get-started/applications/configure-par");
		try {
			return await B(Q, this, Zg).call(this, e);
		} catch (e) {
			throw new Sg(e);
		}
	}
	async buildLinkUserUrl(e) {
		try {
			let t = await B(Q, this, Zg).call(this, { authorizationParams: G(G({}, e.authorizationParams), {}, {
				requested_connection: e.connection,
				requested_connection_scope: e.connectionScope,
				scope: "openid link_account offline_access",
				id_token_hint: e.idToken
			}) });
			return {
				linkUserUrl: t.authorizationUrl,
				codeVerifier: t.codeVerifier
			};
		} catch (e) {
			throw new Cg(e);
		}
	}
	async buildUnlinkUserUrl(e) {
		try {
			let t = await B(Q, this, Zg).call(this, { authorizationParams: G(G({}, e.authorizationParams), {}, {
				requested_connection: e.connection,
				scope: "openid unlink_account",
				id_token_hint: e.idToken
			}) });
			return {
				unlinkUserUrl: t.authorizationUrl,
				codeVerifier: t.codeVerifier
			};
		} catch (e) {
			throw new wg(e);
		}
	}
	async backchannelAuthentication(e) {
		let { configuration: t, serverMetadata: n } = await B(Q, this, qg).call(this), r = Eg(G(G({}, V(Z, this).authorizationParams), e?.authorizationParams)), i = new URLSearchParams(G(G({ scope: zg }, r), {}, {
			client_id: V(Z, this).clientId,
			binding_message: e.bindingMessage,
			login_hint: JSON.stringify({
				format: "iss_sub",
				iss: n.issuer,
				sub: e.loginHint.sub
			})
		}));
		e.requestedExpiry && i.append("requested_expiry", e.requestedExpiry.toString()), e.authorizationDetails && i.append("authorization_details", JSON.stringify(e.authorizationDetails));
		try {
			let e = await dh(t, await uh(t, i));
			return Pg.fromTokenEndpointResponse(e);
		} catch (e) {
			throw new xg(e);
		}
	}
	async initiateBackchannelAuthentication(e) {
		let { configuration: t, serverMetadata: n } = await B(Q, this, qg).call(this), r = Eg(G(G({}, V(Z, this).authorizationParams), e?.authorizationParams)), i = new URLSearchParams(G(G({ scope: zg }, r), {}, {
			client_id: V(Z, this).clientId,
			binding_message: e.bindingMessage,
			login_hint: JSON.stringify({
				format: "iss_sub",
				iss: n.issuer,
				sub: e.loginHint.sub
			})
		}));
		e.requestedExpiry && i.append("requested_expiry", e.requestedExpiry.toString()), e.authorizationDetails && i.append("authorization_details", JSON.stringify(e.authorizationDetails));
		try {
			let e = await uh(t, i);
			return {
				authReqId: e.auth_req_id,
				expiresIn: e.expires_in,
				interval: e.interval
			};
		} catch (e) {
			throw new xg(e);
		}
	}
	async backchannelAuthenticationGrant(e) {
		let { authReqId: t } = e, { configuration: n } = await B(Q, this, qg).call(this), r = new URLSearchParams({ auth_req_id: t });
		try {
			let e = await Sh(n, "urn:openid:params:grant-type:ciba", r);
			return Pg.fromTokenEndpointResponse(e);
		} catch (e) {
			throw new xg(e);
		}
	}
	async getTokenForConnection(e) {
		if (e.refreshToken && e.accessToken) throw new vg("Either a refresh or access token should be specified, but not both.");
		let t = e.accessToken ?? e.refreshToken;
		if (!t) throw new vg("Either a refresh or access token must be specified.");
		try {
			return await this.exchangeToken({
				connection: e.connection,
				subjectToken: t,
				subjectTokenType: e.accessToken ? Ug : "urn:ietf:params:oauth:token-type:refresh_token",
				loginHint: e.loginHint
			});
		} catch (e) {
			throw e instanceof yg ? new vg(e.message, e.cause) : e;
		}
	}
	async exchangeToken(e) {
		return "connection" in e ? B(Q, this, Jg).call(this, e) : B(Q, this, Yg).call(this, e);
	}
	async getTokenByCode(e, t) {
		let { configuration: n } = await B(Q, this, qg).call(this);
		try {
			let r = await ph(n, e, { pkceCodeVerifier: t.codeVerifier });
			return Pg.fromTokenEndpointResponse(r);
		} catch (e) {
			throw new mg("There was an error while trying to request a token.", e);
		}
	}
	async getTokenByRefreshToken(e) {
		let { configuration: t } = await B(Q, this, qg).call(this), n = new URLSearchParams();
		e.audience && n.append("audience", e.audience), e.scope && n.append("scope", e.scope);
		try {
			let r = await mh(t, e.refreshToken, n);
			return Pg.fromTokenEndpointResponse(r);
		} catch (e) {
			throw new gg("The access token has expired and there was an error while trying to refresh it.", e);
		}
	}
	async getTokenByPassword(e) {
		let { configuration: t } = await B(Q, this, qg).call(this), n = new URLSearchParams({
			username: e.username,
			password: e.password
		});
		e.audience && n.append("audience", e.audience), e.scope && n.append("scope", e.scope), e.realm && n.append("realm", e.realm);
		let r = t;
		if (e.auth0ForwardedFor) {
			let n = await B(Q, this, Xg).call(this);
			r = new oh(t.serverMetadata(), V(Z, this).clientId, V(Z, this).clientSecret, n), r[Zm] = (t, n) => V(sg, this).call(this, t, G(G({}, n), {}, { headers: G(G({}, n.headers), {}, { "auth0-forwarded-for": e.auth0ForwardedFor }) }));
		}
		try {
			let e = await Sh(r, "password", n);
			return Pg.fromTokenEndpointResponse(e);
		} catch (e) {
			throw new _g("There was an error while trying to request a token.", e);
		}
	}
	async getTokenByClientCredentials(e) {
		let { configuration: t } = await B(Q, this, qg).call(this);
		try {
			let n = new URLSearchParams({ audience: e.audience });
			e.organization && n.append("organization", e.organization);
			let r = await hh(t, n);
			return Pg.fromTokenEndpointResponse(r);
		} catch (e) {
			throw new hg("There was an error while trying to request a token.", e);
		}
	}
	async buildLogoutUrl(e) {
		let { configuration: t, serverMetadata: n } = await B(Q, this, qg).call(this);
		if (!n.end_session_endpoint) {
			let t = new URL(`https://${V(Z, this).domain}/v2/logout`);
			return t.searchParams.set("returnTo", e.returnTo), t.searchParams.set("client_id", V(Z, this).clientId), t;
		}
		return function(e, t) {
			vh(e);
			let { as: n, c: r, tlsOnly: i } = qm(e), a = cp(n, "end_session_endpoint", !1, i);
			(t = new URLSearchParams(t)).has("client_id") || t.set("client_id", r.client_id);
			for (let [e, n] of t.entries()) a.searchParams.append(e, n);
			return a;
		}(t, { post_logout_redirect_uri: e.returnTo });
	}
	async verifyLogoutToken(e) {
		let { serverMetadata: t } = await B(Q, this, qg).call(this), n = Lg(V(Z, this).discoveryCache), r = t.jwks_uri;
		V(cg, this) || U(cg, this, function(e, t) {
			let n = new Yh(e, t), r = async (e, t) => n.getKey(e, t);
			return Object.defineProperties(r, {
				coolingDown: {
					get: () => n.coolingDown(),
					enumerable: !0,
					configurable: !1
				},
				fresh: {
					get: () => n.fresh(),
					enumerable: !0,
					configurable: !1
				},
				reload: {
					value: () => n.reload(),
					enumerable: !0,
					configurable: !1,
					writable: !1
				},
				reloading: {
					get: () => n.pendingFetch(),
					enumerable: !0,
					configurable: !1
				},
				jwks: {
					value: () => n.jwks(),
					enumerable: !0,
					configurable: !1,
					writable: !1
				}
			}), r;
		}(new URL(r), {
			cacheMaxAge: n.ttlMs,
			[Lh]: V(sg, this),
			[Rh]: V(dg, this)
		}));
		let { payload: i } = await async function(e, t, n) {
			var r;
			let i = await async function(e, t, n) {
				if (e instanceof Uint8Array && (e = im.decode(e)), typeof e != "string") throw new X("Compact JWS must be a string or Uint8Array");
				let { 0: r, 1: i, 2: a, length: o } = e.split(".");
				if (o !== 3) throw new X("Invalid Compact JWS");
				let s = await Ch({
					payload: i,
					protected: r,
					signature: a
				}, t, n), c = {
					payload: s.payload,
					protectedHeader: s.protectedHeader
				};
				return typeof t == "function" ? G(G({}, c), {}, { key: s.key }) : c;
			}(e, t, n);
			if ((r = i.protectedHeader.crit) != null && r.includes("b64") && !1 === i.protectedHeader.b64) throw new vm("JWTs MUST NOT use unencoded payload");
			let a = {
				payload: Dh(i.protectedHeader, i.payload, n),
				protectedHeader: i.protectedHeader
			};
			return typeof t == "function" ? G(G({}, a), {}, { key: i.key }) : a;
		}(e.logoutToken, V(cg, this), {
			issuer: t.issuer,
			audience: V(Z, this).clientId,
			algorithms: ["RS256"],
			requiredClaims: ["iat"]
		});
		if (!("sid" in i) && !("sub" in i)) throw new bg("either \"sid\" or \"sub\" (or both) claims must be present");
		if ("sid" in i && typeof i.sid != "string") throw new bg("\"sid\" claim must be a string");
		if ("sub" in i && typeof i.sub != "string") throw new bg("\"sub\" claim must be a string");
		if ("nonce" in i) throw new bg("\"nonce\" claim is prohibited");
		if (!("events" in i)) throw new bg("\"events\" claim is missing");
		if (typeof i.events != "object" || i.events === null) throw new bg("\"events\" claim must be an object");
		if (!("http://schemas.openid.net/event/backchannel-logout" in i.events)) throw new bg("\"http://schemas.openid.net/event/backchannel-logout\" member is missing in the \"events\" claim");
		if (typeof i.events["http://schemas.openid.net/event/backchannel-logout"] != "object") throw new bg("\"http://schemas.openid.net/event/backchannel-logout\" member in the \"events\" claim must be an object");
		return {
			sid: i.sid,
			sub: i.sub
		};
	}
});
function Gg() {
	return `${V(Z, this).domain.toLowerCase()}|mtls:${V(Z, this).useMtls ? "1" : "0"}`;
}
async function Kg(e) {
	let t = await B(Q, this, Xg).call(this), n = new oh(e, V(Z, this).clientId, V(Z, this).clientSecret, t);
	return n[Zm] = V(sg, this), n;
}
async function qg() {
	if (V(ig, this) && V(ag, this)) return {
		configuration: V(ig, this),
		serverMetadata: V(ag, this)
	};
	let e = B(Q, this, Gg).call(this), t = V(lg, this).get(e);
	if (t) return U(ag, this, t.serverMetadata), U(ig, this, await B(Q, this, Kg).call(this, t.serverMetadata)), {
		configuration: V(ig, this),
		serverMetadata: V(ag, this)
	};
	let n = V(ug, this).get(e);
	if (n) {
		let e = await n;
		return U(ag, this, e.serverMetadata), U(ig, this, await B(Q, this, Kg).call(this, e.serverMetadata)), {
			configuration: V(ig, this),
			serverMetadata: V(ag, this)
		};
	}
	let r = (async () => {
		let t = await B(Q, this, Xg).call(this), n = await ih(new URL(`https://${V(Z, this).domain}`), V(Z, this).clientId, { use_mtls_endpoint_aliases: V(Z, this).useMtls }, t, { [Zm]: V(sg, this) }), r = n.serverMetadata();
		return V(lg, this).set(e, { serverMetadata: r }), {
			configuration: n,
			serverMetadata: r
		};
	})(), i = r.then((e) => {
		let { serverMetadata: t } = e;
		return { serverMetadata: t };
	});
	i.catch(() => {}), V(ug, this).set(e, i);
	try {
		let { configuration: e, serverMetadata: t } = await r;
		U(ig, this, e), U(ag, this, t), V(ig, this)[Zm] = V(sg, this);
	} finally {
		V(ug, this).delete(e);
	}
	return {
		configuration: V(ig, this),
		serverMetadata: V(ag, this)
	};
}
async function Jg(e) {
	let { configuration: t } = await B(Q, this, qg).call(this);
	if ("audience" in e || "resource" in e) throw new yg("audience and resource parameters are not supported for Token Vault exchanges");
	Vg(e.subjectToken);
	let n = new URLSearchParams({
		connection: e.connection,
		subject_token: e.subjectToken,
		subject_token_type: e.subjectTokenType ?? Ug,
		requested_token_type: e.requestedTokenType ?? "http://auth0.com/oauth/token-type/federated-connection-access-token"
	});
	e.loginHint && n.append("login_hint", e.loginHint), e.scope && n.append("scope", e.scope), Hg(n, e.extra);
	try {
		let e = await Sh(t, "urn:auth0:params:oauth:grant-type:token-exchange:federated-connection-access-token", n);
		return Pg.fromTokenEndpointResponse(e);
	} catch (t) {
		throw new yg(`Failed to exchange token for connection '${e.connection}'.`, t);
	}
}
async function Yg(e) {
	let { configuration: t } = await B(Q, this, qg).call(this);
	Vg(e.subjectToken);
	let n = new URLSearchParams({
		subject_token_type: e.subjectTokenType,
		subject_token: e.subjectToken
	});
	e.audience && n.append("audience", e.audience), e.scope && n.append("scope", e.scope), e.requestedTokenType && n.append("requested_token_type", e.requestedTokenType), e.organization && n.append("organization", e.organization), Hg(n, e.extra);
	try {
		let e = await Sh(t, "urn:ietf:params:oauth:grant-type:token-exchange", n);
		return Pg.fromTokenEndpointResponse(e);
	} catch (t) {
		throw new yg(`Failed to exchange token of type '${e.subjectTokenType}'${e.audience ? ` for audience '${e.audience}'` : ""}.`, t);
	}
}
async function Xg() {
	return V(og, this) || U(og, this, (async () => {
		if (!V(Z, this).clientSecret && !V(Z, this).clientAssertionSigningKey && !V(Z, this).useMtls) throw new Tg();
		if (V(Z, this).useMtls) return (e, t, n, r) => {
			n.set("client_id", t.client_id);
		};
		let e = V(Z, this).clientAssertionSigningKey;
		return !e || e instanceof CryptoKey || (e = await async function(e, t) {
			if (typeof e != "string" || e.indexOf("-----BEGIN PRIVATE KEY-----") !== 0) throw TypeError("\"pkcs8\" must be PKCS#8 formatted string");
			return Bm(e, t, void 0);
		}(e, V(Z, this).clientAssertionSigningAlg || "RS256")), e ? function(e) {
			return ip(e, void 0);
		}(e) : Xm(V(Z, this).clientSecret);
	})().catch((e) => {
		throw U(og, this, void 0), e;
	})), V(og, this);
}
async function Zg(e) {
	let { configuration: t } = await B(Q, this, qg).call(this), n = Xf(), r = await function(e) {
		return async function(e) {
			return J(e, "codeVerifier"), Vf(await crypto.subtle.digest("SHA-256", Rf(e)));
		}(e);
	}(n), i = Eg(G(G({}, V(Z, this).authorizationParams), e?.authorizationParams)), a = new URLSearchParams(G(G({ scope: zg }, i), {}, {
		client_id: V(Z, this).clientId,
		code_challenge: r,
		code_challenge_method: "S256"
	}));
	return {
		authorizationUrl: e != null && e.pushedAuthorizationRequests ? await _h(t, a) : await gh(t, a),
		codeVerifier: n
	};
}
var Qg = class e extends z {
	constructor(t, n) {
		super(t, n), Object.setPrototypeOf(this, e.prototype);
	}
	static fromPayload(t) {
		let { error: n, error_description: r } = t;
		return new e(n, r);
	}
}, $g = class e extends Qg {
	constructor(t, n) {
		super(t, n), Object.setPrototypeOf(this, e.prototype);
	}
}, e_ = class e extends Qg {
	constructor(t, n) {
		super(t, n), Object.setPrototypeOf(this, e.prototype);
	}
}, t_ = class e extends Qg {
	constructor(t, n) {
		super(t, n), Object.setPrototypeOf(this, e.prototype);
	}
}, n_ = class e extends Qg {
	constructor(t, n) {
		super(t, n), Object.setPrototypeOf(this, e.prototype);
	}
}, r_ = class e extends Qg {
	constructor(t, n) {
		super(t, n), Object.setPrototypeOf(this, e.prototype);
	}
}, i_ = class {
	constructor() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 6e5;
		this.contexts = /* @__PURE__ */ new Map(), this.ttlMs = e;
	}
	set(e, t) {
		this.cleanup(), this.contexts.set(e, Object.assign(Object.assign({}, t), { createdAt: Date.now() }));
	}
	get(e) {
		let t = this.contexts.get(e);
		if (t) {
			if (!(Date.now() - t.createdAt > this.ttlMs)) return t;
			this.contexts.delete(e);
		}
	}
	remove(e) {
		this.contexts.delete(e);
	}
	cleanup() {
		let e = Date.now();
		for (let [t, n] of this.contexts) e - n.createdAt > this.ttlMs && this.contexts.delete(t);
	}
	get size() {
		return this.contexts.size;
	}
}, a_ = class {
	constructor(e, t) {
		this.authJsMfaClient = e, this.auth0Client = t, this.contextManager = new i_();
	}
	setMFAAuthDetails(e, t, n, r) {
		this.contextManager.set(e, {
			scope: t,
			audience: n,
			mfaRequirements: r
		});
	}
	async getAuthenticators(e) {
		let t = this.contextManager.get(e);
		if (!t?.mfaRequirements?.challenge || t.mfaRequirements.challenge.length === 0) throw new $g("invalid_request", "challengeType is required and must contain at least one challenge type, please check mfa_required error payload");
		let n = t.mfaRequirements.challenge.map((e) => e.type);
		try {
			return (await this.authJsMfaClient.listAuthenticators({ mfaToken: e })).filter((e) => !!e.type && n.includes(e.type));
		} catch (e) {
			throw e instanceof Og ? new $g(e.cause?.error, e.message) : e;
		}
	}
	async enroll(e) {
		let t = function(e) {
			let t = _f[e.factorType];
			return Object.assign(Object.assign(Object.assign({
				mfaToken: e.mfaToken,
				authenticatorTypes: t.authenticatorTypes
			}, t.oobChannels && { oobChannels: t.oobChannels }), "phoneNumber" in e && { phoneNumber: e.phoneNumber }), "email" in e && { email: e.email });
		}(e);
		try {
			return await this.authJsMfaClient.enrollAuthenticator(t);
		} catch (e) {
			throw e instanceof kg ? new e_(e.cause?.error, e.message) : e;
		}
	}
	async challenge(e) {
		try {
			let t = {
				challengeType: e.challengeType,
				mfaToken: e.mfaToken
			};
			return e.authenticatorId && (t.authenticatorId = e.authenticatorId), await this.authJsMfaClient.challengeAuthenticator(t);
		} catch (e) {
			throw e instanceof jg ? new t_(e.cause?.error, e.message) : e;
		}
	}
	async getEnrollmentFactors(e) {
		let t = this.contextManager.get(e);
		if (!t || !t.mfaRequirements) throw new r_("mfa_context_not_found", "MFA context not found for this MFA token. Please retry the original request to get a new MFA token.");
		return t.mfaRequirements.enroll && t.mfaRequirements.enroll.length !== 0 ? t.mfaRequirements.enroll : [];
	}
	async verify(e) {
		let t = this.contextManager.get(e.mfaToken);
		if (!t) throw new n_("mfa_context_not_found", "MFA context not found for this MFA token. Please retry the original request to get a new MFA token.");
		let n = function(e) {
			return "otp" in e && e.otp ? "http://auth0.com/oauth/grant-type/mfa-otp" : "oobCode" in e && e.oobCode ? "http://auth0.com/oauth/grant-type/mfa-oob" : "recoveryCode" in e && e.recoveryCode ? "http://auth0.com/oauth/grant-type/mfa-recovery-code" : void 0;
		}(e);
		if (!n) throw new n_("invalid_request", "Unable to determine grant type. Provide one of: otp, oobCode, or recoveryCode.");
		let r = t.scope, i = t.audience;
		try {
			let t = await this.auth0Client._requestTokenForMfa({
				grant_type: n,
				mfaToken: e.mfaToken,
				scope: r,
				audience: i,
				otp: e.otp,
				oob_code: e.oobCode,
				binding_code: e.bindingCode,
				recovery_code: e.recoveryCode
			});
			return this.contextManager.remove(e.mfaToken), t;
		} catch (e) {
			if (e instanceof Iu) this.setMFAAuthDetails(e.mfa_token, r, i, e.mfa_requirements);
			else if (e instanceof n_) throw new n_(e.error, e.error_description);
			throw e;
		}
	}
}, o_ = class {
	constructor(e) {
		let t, n;
		if (this.userCache = new Rd().enclosedCache, this.defaultOptions = {
			authorizationParams: { scope: "openid profile email" },
			useRefreshTokensFallback: !1,
			useFormData: !0
		}, this.options = Object.assign(Object.assign(Object.assign({}, this.defaultOptions), e), { authorizationParams: Object.assign(Object.assign({}, this.defaultOptions.authorizationParams), e.authorizationParams) }), typeof window < "u" && (() => {
			if (!Vu()) throw Error("For security reasons, `window.crypto` is required to run `auth0-spa-js`.");
			if (Vu().subtle === void 0) throw Error("\n      auth0-spa-js must run on a secure origin. See https://github.com/auth0/auth0-spa-js/blob/main/FAQ.md#why-do-i-get-auth0-spa-js-must-run-on-a-secure-origin for more information.\n    ");
		})(), this.lockManager = (dd ||= function() {
			return typeof navigator < "u" && typeof (e = navigator.locks)?.request == "function" ? new ld() : new ud();
			var e;
		}(), dd), e.cache && e.cacheLocation && console.warn("Both `cache` and `cacheLocation` options have been specified in the Auth0Client configuration; ignoring `cacheLocation` and using `cache`."), e.cache) n = e.cache;
		else {
			if (t = e.cacheLocation || Eu, !sf(t)) throw Error(`Invalid cache location "${t}"`);
			n = sf(t)();
		}
		var r;
		this.httpTimeoutMs = e.httpTimeoutInSeconds ? 1e3 * e.httpTimeoutInSeconds : Tu, this.cookieStorage = !1 === e.legacySameSiteCookie ? Yd : Zd, this.orgHintCookieName = (r = this.options.clientId, `auth0.${r}.organization_hint`), this.isAuthenticatedCookieName = ((e) => `auth0.${e}.is.authenticated`)(this.options.clientId), this.sessionCheckExpiryDays = e.sessionCheckExpiryDays || 1;
		let i = e.useCookiesForTransactions ? this.cookieStorage : Qd;
		var a;
		this.scope = function(e, t) {
			var n = [...arguments].slice(2);
			if (typeof e != "object") return { [ku]: Md(t, e, ...n) };
			let r = { [ku]: Md(t, ...n) };
			return Object.keys(e).forEach((i) => {
				let a = e[i];
				r[i] = Md(t, a, ...n);
			}), r;
		}(this.options.authorizationParams.scope, "openid", this.options.useRefreshTokens ? "offline_access" : ""), this.transactionManager = new Bd(i, this.options.clientId, this.options.cookieDomain), this.nowProvider = this.options.nowProvider || Ou, this.cacheManager = new zd(n, n.allKeys ? void 0 : new rf(n, this.options.clientId), this.nowProvider), this.dpop = this.options.useDpop ? new ff(this.options.clientId) : void 0, this.domainUrl = (a = this.options.domain, /^https?:\/\//.test(a) ? a : `https://${a}`), this.tokenIssuer = ((e, t) => e ? e.startsWith("https://") ? e : `https://${e}/` : `${t}/`)(this.options.issuer, this.domainUrl);
		let o = `${this.domainUrl}/me/`, s = this.createFetcher(Object.assign(Object.assign({}, this.options.useDpop && { dpopNonceId: "__auth0_my_account_api__" }), { getAccessToken: () => this.getTokenSilently({
			authorizationParams: {
				scope: "create:me:connected_accounts",
				audience: o
			},
			detailedResponse: !0
		}) }));
		this.myAccountApi = new hf(s, o), this.authJsClient = new Wg({
			domain: this.options.domain,
			clientId: this.options.clientId
		}), this.mfa = new a_(this.authJsClient.mfa, this), typeof window < "u" && window.Worker && this.options.useRefreshTokens && t === Eu && (this.options.workerUrl ? this.worker = new Worker(this.options.workerUrl) : this.worker = new tf(), this.worker.postMessage({
			type: "init",
			allowedBaseUrl: this.domainUrl
		}));
	}
	getConfiguration() {
		return Object.freeze({
			domain: this.options.domain,
			clientId: this.options.clientId
		});
	}
	_url(e) {
		let t = Gu(this.options.auth0Client || Du, !0), n = encodeURIComponent(btoa(JSON.stringify(t)));
		return `${this.domainUrl}${e}&auth0Client=${n}`;
	}
	_authorizeUrl(e) {
		return this._url(`/authorize?${Ku(e)}`);
	}
	async _verifyIdToken(e, t, n) {
		let r = await this.nowProvider();
		return ((e) => {
			if (!e.id_token) throw Error("ID token is required but missing");
			let t = ((e) => {
				let t = e.split("."), [n, r, i] = t;
				if (t.length !== 3 || !n || !r || !i) throw Error("ID token could not be decoded");
				let a = JSON.parse(Ju(r)), o = { __raw: e }, s = {};
				return Object.keys(a).forEach((e) => {
					o[e] = a[e], Hd.includes(e) || (s[e] = a[e]);
				}), {
					encoded: {
						header: n,
						payload: r,
						signature: i
					},
					header: JSON.parse(Ju(n)),
					claims: o,
					user: s
				};
			})(e.id_token);
			if (!t.claims.iss) throw Error("Issuer (iss) claim must be a string present in the ID token");
			if (t.claims.iss !== e.iss) throw Error(`Issuer (iss) claim mismatch in the ID token; expected "${e.iss}", found "${t.claims.iss}"`);
			if (!t.user.sub) throw Error("Subject (sub) claim must be a string present in the ID token");
			if (t.header.alg !== "RS256") throw Error(`Signature algorithm of "${t.header.alg}" is not supported. Expected the ID token to be signed with "RS256".`);
			if (!t.claims.aud || typeof t.claims.aud != "string" && !Array.isArray(t.claims.aud)) throw Error("Audience (aud) claim must be a string or array of strings present in the ID token");
			if (Array.isArray(t.claims.aud)) {
				if (!t.claims.aud.includes(e.aud)) throw Error(`Audience (aud) claim mismatch in the ID token; expected "${e.aud}" but was not one of "${t.claims.aud.join(", ")}"`);
				if (t.claims.aud.length > 1) {
					if (!t.claims.azp) throw Error("Authorized Party (azp) claim must be a string present in the ID token when Audience (aud) claim has multiple values");
					if (t.claims.azp !== e.aud) throw Error(`Authorized Party (azp) claim mismatch in the ID token; expected "${e.aud}", found "${t.claims.azp}"`);
				}
			} else if (t.claims.aud !== e.aud) throw Error(`Audience (aud) claim mismatch in the ID token; expected "${e.aud}" but found "${t.claims.aud}"`);
			if (e.nonce) {
				if (!t.claims.nonce) throw Error("Nonce (nonce) claim must be a string present in the ID token");
				if (t.claims.nonce !== e.nonce) throw Error(`Nonce (nonce) claim mismatch in the ID token; expected "${e.nonce}", found "${t.claims.nonce}"`);
			}
			if (e.max_age && !Vd(t.claims.auth_time)) throw Error("Authentication Time (auth_time) claim must be a number present in the ID token when Max Age (max_age) is specified");
			if (t.claims.exp == null || !Vd(t.claims.exp)) throw Error("Expiration Time (exp) claim must be a number present in the ID token");
			if (!Vd(t.claims.iat)) throw Error("Issued At (iat) claim must be a number present in the ID token");
			let n = e.leeway || 60, r = new Date(e.now || Date.now()), i = /* @__PURE__ */ new Date(0);
			if (i.setUTCSeconds(t.claims.exp + n), r > i) throw Error(`Expiration Time (exp) claim error in the ID token; current time (${r}) is after expiration time (${i})`);
			if (t.claims.nbf != null && Vd(t.claims.nbf)) {
				let e = /* @__PURE__ */ new Date(0);
				if (e.setUTCSeconds(t.claims.nbf - n), r < e) throw Error(`Not Before time (nbf) claim in the ID token indicates that this token can't be used just yet. Current time (${r}) is before ${e}`);
			}
			if (t.claims.auth_time != null && Vd(t.claims.auth_time)) {
				let i = /* @__PURE__ */ new Date(0);
				if (i.setUTCSeconds(parseInt(t.claims.auth_time) + e.max_age + n), r > i) throw Error(`Authentication Time (auth_time) claim in the ID token indicates that too much time has passed since the last end-user authentication. Current time (${r}) is after last auth at ${i}`);
			}
			if (e.organization) {
				let n = e.organization.trim();
				if (n.startsWith("org_")) {
					let e = n;
					if (!t.claims.org_id) throw Error("Organization ID (org_id) claim must be a string present in the ID token");
					if (e !== t.claims.org_id) throw Error(`Organization ID (org_id) claim mismatch in the ID token; expected "${e}", found "${t.claims.org_id}"`);
				} else {
					let e = n.toLowerCase();
					if (!t.claims.org_name) throw Error("Organization Name (org_name) claim must be a string present in the ID token");
					if (e !== t.claims.org_name) throw Error(`Organization Name (org_name) claim mismatch in the ID token; expected "${e}", found "${t.claims.org_name}"`);
				}
			}
			return t;
		})({
			iss: this.tokenIssuer,
			aud: this.options.clientId,
			id_token: e,
			nonce: t,
			organization: n,
			leeway: this.options.leeway,
			max_age: (i = this.options.authorizationParams.max_age, typeof i == "string" ? parseInt(i, 10) || void 0 : i),
			now: r
		});
		var i;
	}
	_processOrgHint(e) {
		e ? this.cookieStorage.save(this.orgHintCookieName, e, {
			daysUntilExpire: this.sessionCheckExpiryDays,
			cookieDomain: this.options.cookieDomain
		}) : this.cookieStorage.remove(this.orgHintCookieName, { cookieDomain: this.options.cookieDomain });
	}
	_extractSessionTransferToken(e) {
		return new URLSearchParams(window.location.search).get(e) || void 0;
	}
	_clearSessionTransferTokenFromUrl(e) {
		try {
			let t = new URL(window.location.href);
			t.searchParams.has(e) && (t.searchParams.delete(e), window.history.replaceState({}, "", t.toString()));
		} catch {}
	}
	_applySessionTransferToken(e) {
		let t = this.options.sessionTransferTokenQueryParamName;
		if (!t || e.session_transfer_token) return e;
		let n = this._extractSessionTransferToken(t);
		return n ? (this._clearSessionTransferTokenFromUrl(t), Object.assign(Object.assign({}, e), { session_transfer_token: n })) : e;
	}
	async _prepareAuthorizeUrl(e, t, n) {
		let r = Uu(Hu()), i = Uu(Hu()), a = Hu(), o = Yu(await qu(a)), s = await this.dpop?.calculateThumbprint(), c = ((e, t, n, r, i, a, o, s, c) => Object.assign(Object.assign(Object.assign({ client_id: e.clientId }, e.authorizationParams), n), {
			scope: Nd(t, n.scope, n.audience),
			response_type: "code",
			response_mode: s || "query",
			state: r,
			nonce: i,
			redirect_uri: o || e.authorizationParams.redirect_uri,
			code_challenge: a,
			code_challenge_method: "S256",
			dpop_jkt: c
		}))(this.options, this.scope, e, r, i, o, e.redirect_uri || this.options.authorizationParams.redirect_uri || n, t?.response_mode, s), l = this._authorizeUrl(c);
		return {
			nonce: i,
			code_verifier: a,
			scope: c.scope,
			audience: c.audience || ku,
			redirect_uri: c.redirect_uri,
			state: r,
			url: l
		};
	}
	async loginWithPopup(e, t) {
		if (e ||= {}, !(t ||= {}).popup && (t.popup = (() => {
			let e = window.screenX + (window.innerWidth - 400) / 2, t = window.screenY + (window.innerHeight - 600) / 2;
			return window.open("", "auth0:authorize:popup", `left=${e},top=${t},width=400,height=600,resizable,scrollbars=yes,status=1`);
		})(), !t.popup)) throw new Fu();
		let n = this._applySessionTransferToken(e.authorizationParams || {}), r = await this._prepareAuthorizeUrl(n, { response_mode: "web_message" }, window.location.origin);
		t.popup.location.href = r.url;
		let i = await ((e, t) => new Promise((n, r) => {
			let i, a = setInterval(() => {
				e.popup && e.popup.closed && (clearInterval(a), clearTimeout(o), window.removeEventListener("message", i, !1), r(new Pu(e.popup)));
			}, 1e3), o = setTimeout(() => {
				clearInterval(a), r(new Nu(e.popup)), window.removeEventListener("message", i, !1);
			}, 1e3 * (e.timeoutInSeconds || 60));
			i = function(s) {
				if (s.origin === t && s.data && s.data.type === "authorization_response") {
					if (clearTimeout(o), clearInterval(a), window.removeEventListener("message", i, !1), !1 !== e.closePopup && e.popup.close(), s.data.response.error) return r(z.fromPayload(s.data.response));
					n(s.data.response);
				}
			}, window.addEventListener("message", i);
		}))(Object.assign(Object.assign({}, t), { timeoutInSeconds: t.timeoutInSeconds || this.options.authorizeTimeoutInSeconds || 60 }), new URL(r.url).origin);
		if (r.state !== i.state) throw new z("state_mismatch", "Invalid state");
		let a = e.authorizationParams?.organization || this.options.authorizationParams.organization;
		await this._requestToken({
			audience: r.audience,
			scope: r.scope,
			code_verifier: r.code_verifier,
			grant_type: "authorization_code",
			code: i.code,
			redirect_uri: r.redirect_uri
		}, {
			nonceIn: r.nonce,
			organization: a
		});
	}
	async getUser() {
		return (await this._getIdTokenFromCache())?.decodedToken?.user;
	}
	async getIdTokenClaims() {
		return (await this._getIdTokenFromCache())?.decodedToken?.claims;
	}
	async loginWithRedirect() {
		let e = cf(arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}), { openUrl: t, fragment: n, appState: r } = e, i = Cu(e, [
			"openUrl",
			"fragment",
			"appState"
		]), a = i.authorizationParams?.organization || this.options.authorizationParams.organization, o = this._applySessionTransferToken(i.authorizationParams || {}), s = await this._prepareAuthorizeUrl(o), { url: c } = s, l = Cu(s, ["url"]);
		this.transactionManager.create(Object.assign(Object.assign(Object.assign({}, l), {
			appState: r,
			response_type: $d.Code
		}), a && { organization: a }));
		let u = n ? `${c}#${n}` : c;
		t ? await t(u) : window.location.assign(u);
	}
	async handleRedirectCallback() {
		let e = (arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : window.location.href).split("?").slice(1);
		if (e.length === 0) throw Error("There are no query params available for parsing.");
		let t = this.transactionManager.get();
		if (!t) throw new z("missing_transaction", "Invalid state");
		this.transactionManager.remove();
		let n = ((e) => {
			e.indexOf("#") > -1 && (e = e.substring(0, e.indexOf("#")));
			let t = new URLSearchParams(e);
			return {
				state: t.get("state"),
				code: t.get("code") || void 0,
				connect_code: t.get("connect_code") || void 0,
				error: t.get("error") || void 0,
				error_description: t.get("error_description") || void 0
			};
		})(e.join(""));
		return t.response_type === $d.ConnectCode ? this._handleConnectAccountRedirectCallback(n, t) : this._handleLoginRedirectCallback(n, t);
	}
	async _handleLoginRedirectCallback(e, t) {
		let { code: n, state: r, error: i, error_description: a } = e;
		if (i) throw new Au(i, a || i, r, t.appState);
		if (!t.code_verifier || t.state && t.state !== r) throw new z("state_mismatch", "Invalid state");
		let o = t.organization, s = t.nonce, c = t.redirect_uri;
		return await this._requestToken(Object.assign({
			audience: t.audience,
			scope: t.scope,
			code_verifier: t.code_verifier,
			grant_type: "authorization_code",
			code: n
		}, c ? { redirect_uri: c } : {}), {
			nonceIn: s,
			organization: o
		}), {
			appState: t.appState,
			response_type: $d.Code
		};
	}
	async _handleConnectAccountRedirectCallback(e, t) {
		let { connect_code: n, state: r, error: i, error_description: a } = e;
		if (i) throw new ju(i, a || i, t.connection, r, t.appState);
		if (!n) throw new z("missing_connect_code", "Missing connect code");
		if (!(t.code_verifier && t.state && t.auth_session && t.redirect_uri && t.state === r)) throw new z("state_mismatch", "Invalid state");
		let o = await this.myAccountApi.completeAccount({
			auth_session: t.auth_session,
			connect_code: n,
			redirect_uri: t.redirect_uri,
			code_verifier: t.code_verifier
		});
		return Object.assign(Object.assign({}, o), {
			appState: t.appState,
			response_type: $d.ConnectCode
		});
	}
	async checkSession(e) {
		if (!this.cookieStorage.get(this.isAuthenticatedCookieName)) {
			if (!this.cookieStorage.get(af)) return;
			this.cookieStorage.save(this.isAuthenticatedCookieName, !0, {
				daysUntilExpire: this.sessionCheckExpiryDays,
				cookieDomain: this.options.cookieDomain
			}), this.cookieStorage.remove(af);
		}
		try {
			await this.getTokenSilently(e);
		} catch {}
	}
	async getTokenSilently() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = Object.assign(Object.assign({ cacheMode: "on" }, e), { authorizationParams: Object.assign(Object.assign(Object.assign({}, this.options.authorizationParams), e.authorizationParams), { scope: Nd(this.scope, e.authorizationParams?.scope, e.authorizationParams?.audience || this.options.authorizationParams.audience) }) }), n = await ((e, t) => {
			let n = nf[t];
			return n || (n = e().finally(() => {
				delete nf[t], n = null;
			}), nf[t] = n), n;
		})(() => this._getTokenSilently(t), `${this.options.clientId}::${t.authorizationParams.audience}::${t.authorizationParams.scope}`);
		return e.detailedResponse ? n : n?.access_token;
	}
	async _getTokenSilently(e) {
		let { cacheMode: t } = e, n = Cu(e, ["cacheMode"]);
		if (t !== "off") {
			let e = await this._getEntryFromCache({
				scope: n.authorizationParams.scope,
				audience: n.authorizationParams.audience || ku,
				clientId: this.options.clientId,
				cacheMode: t
			});
			if (e) return e;
		}
		if (t === "cache-only") return;
		let r = (i = this.options.clientId, a = n.authorizationParams.audience || "default", `auth0.lock.getTokenSilently.${i}.${a}`);
		var i, a;
		try {
			return await this.lockManager.runWithLock(r, 5e3, async () => {
				if (t !== "off") {
					let e = await this._getEntryFromCache({
						scope: n.authorizationParams.scope,
						audience: n.authorizationParams.audience || ku,
						clientId: this.options.clientId
					});
					if (e) return e;
				}
				let { id_token: e, token_type: r, access_token: i, oauthTokenScope: a, expires_in: o } = this.options.useRefreshTokens ? await this._getTokenUsingRefreshToken(n) : await this._getTokenFromIFrame(n);
				return Object.assign(Object.assign({
					id_token: e,
					token_type: r,
					access_token: i
				}, a ? { scope: a } : null), { expires_in: o });
			});
		} catch (e) {
			if (this._isInteractiveError(e) && this.options.interactiveErrorHandler === "popup") return await this._handleInteractiveErrorWithPopup(n);
			throw e;
		}
	}
	_isInteractiveError(e) {
		return e instanceof Iu || e instanceof z && this._isIframeMfaError(e);
	}
	_isIframeMfaError(e) {
		return e.error === "login_required" && e.error_description === "Multifactor authentication required";
	}
	async _handleInteractiveErrorWithPopup(e) {
		try {
			await this.loginWithPopup({ authorizationParams: e.authorizationParams });
			let t = await this._getEntryFromCache({
				scope: e.authorizationParams.scope,
				audience: e.authorizationParams.audience || ku,
				clientId: this.options.clientId
			});
			if (!t) throw new z("interactive_handler_cache_miss", "Token not found in cache after interactive authentication");
			return t;
		} catch (e) {
			throw e;
		}
	}
	async getTokenWithPopup() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = Object.assign(Object.assign({}, e), { authorizationParams: Object.assign(Object.assign(Object.assign({}, this.options.authorizationParams), e.authorizationParams), { scope: Nd(this.scope, e.authorizationParams?.scope, e.authorizationParams?.audience || this.options.authorizationParams.audience) }) });
		return t = Object.assign(Object.assign({}, wu), t), await this.loginWithPopup(n, t), (await this.cacheManager.get(new Id({
			scope: n.authorizationParams.scope,
			audience: n.authorizationParams.audience || ku,
			clientId: this.options.clientId
		}), void 0, this.options.useMrrt)).access_token;
	}
	async isAuthenticated() {
		return !!await this.getUser();
	}
	_buildLogoutUrl(e) {
		e.clientId === null ? delete e.clientId : e.clientId = e.clientId || this.options.clientId;
		let t = e.logoutParams || {}, { federated: n } = t, r = Cu(t, ["federated"]), i = n ? "&federated" : "";
		return this._url(`/v2/logout?${Ku(Object.assign({ clientId: e.clientId }, r))}`) + i;
	}
	async revokeRefreshToken() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		if (!this.options.useRefreshTokens) return;
		let t = e.audience || this.options.authorizationParams.audience || ku, n = await this.cacheManager.getRefreshTokensByAudience(t, this.options.clientId);
		await async function(e, t) {
			let { baseUrl: n, timeout: r, auth0Client: i, useFormData: a, refreshTokens: o, audience: s, client_id: c, onRefreshTokenRevoked: l } = e, u = r || Tu, d = "refresh_token", f = `${n}/oauth/revoke`, p = {
				"Content-Type": a ? "application/x-www-form-urlencoded" : "application/json",
				"Auth0-Client": btoa(JSON.stringify(Gu(i || Du)))
			};
			if (t) {
				let e = {
					client_id: c,
					token_type_hint: d
				}, n = a ? Ku(e) : JSON.stringify(e);
				try {
					return await Dd({
						type: "revoke",
						timeout: u,
						fetchUrl: f,
						fetchOptions: {
							method: "POST",
							body: n,
							headers: p
						},
						useFormData: a,
						auth: { audience: s ?? ku }
					}, t);
				} catch (e) {
					throw new z("revoke_error", e.message);
				}
			}
			for (let e of o) {
				let t = {
					client_id: c,
					token_type_hint: d,
					token: e
				}, n = await Od(f, {
					method: "POST",
					body: a ? Ku(t) : JSON.stringify(t),
					headers: p
				}, u);
				if (!n.ok) {
					let e, t;
					try {
						({error: e, error_description: t} = JSON.parse(await n.text()));
					} catch {}
					throw new z(e || "revoke_error", t || `HTTP error ${n.status}`);
				}
				await l?.(e);
			}
		}({
			baseUrl: this.domainUrl,
			timeout: this.httpTimeoutMs,
			auth0Client: this.options.auth0Client,
			useFormData: this.options.useFormData,
			client_id: this.options.clientId,
			refreshTokens: n,
			audience: t,
			onRefreshTokenRevoked: (e) => this.cacheManager.stripRefreshToken(e)
		}, this.worker);
	}
	async logout() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = cf(e), { openUrl: n } = t, r = Cu(t, ["openUrl"]);
		if (e.clientId === null ? await this.cacheManager.clear() : await this.cacheManager.clear(e.clientId || this.options.clientId), this.cookieStorage.remove(this.orgHintCookieName, { cookieDomain: this.options.cookieDomain }), this.cookieStorage.remove(this.isAuthenticatedCookieName, { cookieDomain: this.options.cookieDomain }), this.userCache.remove(Fd), await this.dpop?.clear(), this.worker) try {
			await Dd({ type: "clear" }, this.worker);
		} catch {}
		let i = this._buildLogoutUrl(r);
		n ? await n(i) : !1 !== n && window.location.assign(i);
	}
	async _getTokenFromIFrame(e) {
		let t = (n = this.options.clientId, `auth0.lock.getTokenFromIFrame.${n}`);
		var n;
		try {
			return await this.lockManager.runWithLock(t, 5e3, async () => {
				let t = Object.assign(Object.assign({}, e.authorizationParams), { prompt: "none" }), n = this.cookieStorage.get(this.orgHintCookieName);
				n && !t.organization && (t.organization = n);
				let { url: r, state: i, nonce: a, code_verifier: o, redirect_uri: s, scope: c, audience: l } = await this._prepareAuthorizeUrl(t, { response_mode: "web_message" }, window.location.origin);
				if (window.crossOriginIsolated) throw new z("login_required", "The application is running in a Cross-Origin Isolated context, silently retrieving a token without refresh token is not possible.");
				let u = e.timeoutInSeconds || this.options.authorizeTimeoutInSeconds, d;
				try {
					d = new URL(this.domainUrl).origin;
				} catch {
					d = this.domainUrl;
				}
				let f = await function(e, t) {
					let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 60;
					return new Promise((r, i) => {
						let a = window.document.createElement("iframe");
						a.setAttribute("width", "0"), a.setAttribute("height", "0"), a.style.display = "none";
						let o = () => {
							window.document.body.contains(a) && (window.document.body.removeChild(a), window.removeEventListener("message", s, !1));
						}, s, c = setTimeout(() => {
							i(new Mu()), o();
						}, 1e3 * n);
						s = function(e) {
							if (e.origin != t || !e.data || e.data.type !== "authorization_response") return;
							let n = e.source;
							n && n.close(), e.data.response.error ? i(z.fromPayload(e.data.response)) : r(e.data.response), clearTimeout(c), window.removeEventListener("message", s, !1), setTimeout(o, 2e3);
						}, window.addEventListener("message", s, !1), window.document.body.appendChild(a), a.setAttribute("src", e);
					});
				}(r, d, u);
				if (i !== f.state) throw new z("state_mismatch", "Invalid state");
				let p = await this._requestToken(Object.assign(Object.assign({}, e.authorizationParams), {
					code_verifier: o,
					code: f.code,
					grant_type: "authorization_code",
					redirect_uri: s,
					timeout: e.authorizationParams.timeout || this.httpTimeoutMs
				}), {
					nonceIn: a,
					organization: t.organization
				});
				return Object.assign(Object.assign({}, p), {
					scope: c,
					oauthTokenScope: p.scope,
					audience: l
				});
			});
		} catch (e) {
			throw e.error === "login_required" && (e instanceof z && this._isIframeMfaError(e) && this.options.interactiveErrorHandler === "popup" || this.logout({ openUrl: !1 })), e;
		}
	}
	async _getTokenUsingRefreshToken(e) {
		let t = await this.cacheManager.get(new Id({
			scope: e.authorizationParams.scope,
			audience: e.authorizationParams.audience || ku,
			clientId: this.options.clientId
		}), void 0, this.options.useMrrt);
		if (!(t && t.refresh_token || this.worker)) {
			if (this.options.useRefreshTokensFallback) return await this._getTokenFromIFrame(e);
			throw new Lu(e.authorizationParams.audience || ku, e.authorizationParams.scope);
		}
		let n = e.authorizationParams.redirect_uri || this.options.authorizationParams.redirect_uri || window.location.origin, r = typeof e.timeoutInSeconds == "number" ? 1e3 * e.timeoutInSeconds : null, i = ((e, t, n, r) => {
			if (e && n && r) {
				if (t.audience !== n) return t.scope;
				let e = r.split(" "), i = t.scope?.split(" ") || [], a = i.every((t) => e.includes(t));
				return e.length >= i.length && a ? r : t.scope;
			}
			return t.scope;
		})(this.options.useMrrt, e.authorizationParams, t?.audience, t?.scope);
		try {
			let l = await this._requestToken(Object.assign(Object.assign(Object.assign({}, e.authorizationParams), {
				grant_type: "refresh_token",
				refresh_token: t && t.refresh_token,
				redirect_uri: n
			}), r && { timeout: r }), { scopesToRequest: i });
			if (l.refresh_token && t != null && t.refresh_token && await this.cacheManager.updateEntry(t.refresh_token, l.refresh_token), this.options.useMrrt && (a = t?.audience, o = t?.scope, s = e.authorizationParams.audience, c = e.authorizationParams.scope, !(a === s && lf(c, o) || lf(i, l.scope)))) {
				if (this.options.useRefreshTokensFallback) return await this._getTokenFromIFrame(e);
				await this.cacheManager.remove(this.options.clientId, e.authorizationParams.audience, e.authorizationParams.scope);
				let t = ((e, t) => {
					let n = e?.split(" ") || [], r = t?.split(" ") || [];
					return n.filter((e) => r.indexOf(e) == -1).join(",");
				})(i, l.scope);
				throw new Ru(e.authorizationParams.audience || "default", t);
			}
			return Object.assign(Object.assign({}, l), {
				scope: e.authorizationParams.scope,
				oauthTokenScope: l.scope,
				audience: e.authorizationParams.audience || ku
			});
		} catch (t) {
			if (t.message) {
				if (t.message.includes("user is blocked")) throw await this.logout({ openUrl: !1 }), t;
				if ((t.message.includes("Missing Refresh Token") || t.message.includes("invalid refresh token")) && this.options.useRefreshTokensFallback) return await this._getTokenFromIFrame(e);
			}
			throw t instanceof Iu && this.mfa.setMFAAuthDetails(t.mfa_token, e.authorizationParams?.scope, e.authorizationParams?.audience, t.mfa_requirements), t;
		}
		var a, o, s, c;
	}
	async _saveEntryInCache(e) {
		let { id_token: t, decodedToken: n } = e, r = Cu(e, ["id_token", "decodedToken"]);
		this.userCache.set(Fd, {
			id_token: t,
			decodedToken: n
		}), await this.cacheManager.setIdToken(this.options.clientId, e.id_token, e.decodedToken), await this.cacheManager.set(r);
	}
	async _getIdTokenFromCache() {
		let e = this.options.authorizationParams.audience || ku, t = this.scope[e], n = await this.cacheManager.getIdToken(new Id({
			clientId: this.options.clientId,
			audience: e,
			scope: t
		})), r = this.userCache.get(Fd);
		return n && n.id_token === r?.id_token ? r : (this.userCache.set(Fd, n), n);
	}
	async _getEntryFromCache(e) {
		let { scope: t, audience: n, clientId: r, cacheMode: i } = e, a = await this.cacheManager.get(new Id({
			scope: t,
			audience: n,
			clientId: r
		}), 60, this.options.useMrrt, i);
		if (a && a.access_token) {
			let { token_type: e, access_token: t, oauthTokenScope: n, expires_in: r } = a, i = await this._getIdTokenFromCache();
			return i && Object.assign(Object.assign({
				id_token: i.id_token,
				token_type: e || "Bearer",
				access_token: t
			}, n ? { scope: n } : null), { expires_in: r });
		}
	}
	async _requestToken(e, t) {
		var n;
		let { nonceIn: r, organization: i, scopesToRequest: a } = t || {}, o = await jd(Object.assign(Object.assign({
			baseUrl: this.domainUrl,
			client_id: this.options.clientId,
			auth0Client: this.options.auth0Client,
			useFormData: this.options.useFormData,
			timeout: this.httpTimeoutMs,
			useMrrt: this.options.useMrrt,
			dpop: this.dpop
		}, e), { scope: a || e.scope }), this.worker), s = await this._verifyIdToken(o.id_token, r, i);
		if (e.grant_type === "authorization_code") {
			let e = await this._getIdTokenFromCache();
			(n = e?.decodedToken?.claims) != null && n.sub && e.decodedToken.claims.sub !== s.claims.sub && (await this.cacheManager.clear(this.options.clientId), this.userCache.remove(Fd));
		}
		return await this._saveEntryInCache(Object.assign(Object.assign(Object.assign(Object.assign({}, o), {
			decodedToken: s,
			scope: e.scope,
			audience: e.audience || ku
		}), o.scope ? { oauthTokenScope: o.scope } : null), { client_id: this.options.clientId })), this.cookieStorage.save(this.isAuthenticatedCookieName, !0, {
			daysUntilExpire: this.sessionCheckExpiryDays,
			cookieDomain: this.options.cookieDomain
		}), this._processOrgHint(i || s.claims.org_id), Object.assign(Object.assign({}, o), { decodedToken: s });
	}
	async loginWithCustomTokenExchange(e) {
		return this._requestToken(Object.assign(Object.assign({}, e), {
			grant_type: "urn:ietf:params:oauth:grant-type:token-exchange",
			subject_token: e.subject_token,
			subject_token_type: e.subject_token_type,
			scope: Nd(this.scope, e.scope, e.audience || this.options.authorizationParams.audience),
			audience: e.audience || this.options.authorizationParams.audience,
			organization: e.organization || this.options.authorizationParams.organization
		}));
	}
	async exchangeToken(e) {
		return this.loginWithCustomTokenExchange(e);
	}
	_assertDpop(e) {
		if (!e) throw Error("`useDpop` option must be enabled before using DPoP.");
	}
	getDpopNonce(e) {
		return this._assertDpop(this.dpop), this.dpop.getNonce(e);
	}
	setDpopNonce(e, t) {
		return this._assertDpop(this.dpop), this.dpop.setNonce(e, t);
	}
	generateDpopProof(e) {
		return this._assertDpop(this.dpop), this.dpop.generateProof(e);
	}
	createFetcher() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		return new mf(e, {
			isDpopEnabled: () => !!this.options.useDpop,
			getAccessToken: (e) => this.getTokenSilently({
				authorizationParams: {
					scope: (e?.scope)?.join(" "),
					audience: e?.audience
				},
				detailedResponse: !0
			}),
			getDpopNonce: () => this.getDpopNonce(e.dpopNonceId),
			setDpopNonce: (t) => this.setDpopNonce(t, e.dpopNonceId),
			generateDpopProof: (e) => this.generateDpopProof(e)
		});
	}
	async connectAccountWithRedirect(e) {
		let { openUrl: t, appState: n, connection: r, scopes: i, authorization_params: a, redirectUri: o = this.options.authorizationParams.redirect_uri || window.location.origin } = e;
		if (!r) throw Error("connection is required");
		let s = Uu(Hu()), c = Hu(), l = Yu(await qu(c)), { connect_uri: u, connect_params: d, auth_session: f } = await this.myAccountApi.connectAccount({
			connection: r,
			scopes: i,
			redirect_uri: o,
			state: s,
			code_challenge: l,
			code_challenge_method: "S256",
			authorization_params: a
		});
		this.transactionManager.create({
			state: s,
			code_verifier: c,
			auth_session: f,
			redirect_uri: o,
			appState: n,
			connection: r,
			response_type: $d.ConnectCode
		});
		let p = new URL(u);
		p.searchParams.set("ticket", d.ticket), t ? await t(p.toString()) : window.location.assign(p);
	}
	async _requestTokenForMfa(e, t) {
		let { mfaToken: n } = e, r = Cu(e, ["mfaToken"]);
		return this._requestToken(Object.assign(Object.assign({}, r), { mfa_token: n }), t);
	}
};
function s_(e) {
	e != null && e.redirect_uri && (console.warn("Using `redirect_uri` has been deprecated, please use `authorizationParams.redirect_uri` instead as `redirectUri` will be no longer supported in a future version"), e.authorizationParams = e.authorizationParams || {}, e.authorizationParams.redirect_uri = e.redirect_uri, delete e.redirect_uri);
}
var $ = () => {
	console.error("Please ensure Auth0's Vue plugin is correctly installed.");
}, c_ = {
	isLoading: /* @__PURE__ */ N(!1),
	isAuthenticated: /* @__PURE__ */ N(!1),
	user: /* @__PURE__ */ N(void 0),
	idTokenClaims: /* @__PURE__ */ N(void 0),
	error: /* @__PURE__ */ N(null),
	loginWithPopup: $,
	loginWithRedirect: $,
	loginWithCustomTokenExchange: $,
	getAccessTokenSilently: $,
	getAccessTokenWithPopup: $,
	logout: $,
	checkSession: $,
	handleRedirectCallback: $,
	getDpopNonce: $,
	setDpopNonce: $,
	generateDpopProof: $,
	createFetcher: $,
	mfa: {
		setMFAAuthDetails: $,
		getAuthenticators: $,
		enroll: $,
		challenge: $,
		verify: $,
		getEnrollmentFactors: $
	}
}, l_ = /* @__PURE__ */ N(c_), u_ = class {
	constructor(e, t) {
		var n, r;
		this.clientOptions = e, this.pluginOptions = t, this.isLoading = /* @__PURE__ */ N(!0), this.isAuthenticated = /* @__PURE__ */ N(!1), this.user = /* @__PURE__ */ N({}), this.idTokenClaims = /* @__PURE__ */ N(), this.error = /* @__PURE__ */ N(null), this.mfa = c_.mfa, n = this, r = ["constructor"], Object.getOwnPropertyNames(Object.getPrototypeOf(n)).filter((e) => !r.includes(e)).forEach((e) => n[e] = n[e].bind(n));
	}
	install(e) {
		this._client = new o_(Object.assign(Object.assign({}, this.clientOptions), { auth0Client: {
			name: "auth0-vue",
			version: "2.3.1"
		} })), this.mfa = this._client.mfa, this.__checkSession(e.config.globalProperties.$router), e.config.globalProperties[xu] = this, e.provide(Su, this), l_.value = this;
	}
	async loginWithRedirect(e) {
		return s_(e), this._client.loginWithRedirect(e);
	}
	async loginWithPopup(e, t) {
		return s_(e), this.__proxy(() => this._client.loginWithPopup(e, t));
	}
	async logout(e) {
		return e?.openUrl || !1 === e?.openUrl ? this.__proxy(() => this._client.logout(e)) : this._client.logout(e);
	}
	async getAccessTokenSilently(e = {}) {
		return s_(e), this.__proxy(() => this._client.getTokenSilently(e));
	}
	async getAccessTokenWithPopup(e, t) {
		return s_(e), this.__proxy(() => this._client.getTokenWithPopup(e, t));
	}
	async loginWithCustomTokenExchange(e) {
		return this.__proxy(() => this._client.loginWithCustomTokenExchange(e));
	}
	async checkSession(e) {
		return this.__proxy(() => this._client.checkSession(e));
	}
	async handleRedirectCallback(e) {
		return this.__proxy(() => this._client.handleRedirectCallback(e));
	}
	async getDpopNonce(e) {
		return this.__proxy(() => this._client.getDpopNonce(e));
	}
	async setDpopNonce(e, t) {
		return this.__proxy(() => this._client.setDpopNonce(e, t));
	}
	async generateDpopProof(e) {
		return this.__proxy(() => this._client.generateDpopProof(e));
	}
	createFetcher(e) {
		return this._client.createFetcher(e);
	}
	async __checkSession(e) {
		let t = window.location.search;
		try {
			if ((t.includes("code=") || t.includes("error=")) && t.includes("state=") && !this.pluginOptions?.skipRedirectCallback) {
				let t = await this.handleRedirectCallback(), n = t?.appState?.target, r = n ?? "/";
				return e ? (window.history.replaceState({}, "", window.location.pathname), e.push(r)) : window.history.replaceState({}, "", n ?? window.location.pathname), t;
			}
			await this.checkSession();
		} catch {
			window.history.replaceState({}, "", "/"), e && e.push(this.pluginOptions?.errorPath || "/");
		}
	}
	async __refreshState() {
		this.isAuthenticated.value = await this._client.isAuthenticated(), this.user.value = await this._client.getUser(), this.idTokenClaims.value = await this._client.getIdTokenClaims(), this.isLoading.value = !1;
	}
	async __proxy(e, t = !0) {
		let n;
		try {
			n = await e(), this.error.value = null;
		} catch (e) {
			throw this.error.value = e, e;
		} finally {
			t && await this.__refreshState();
		}
		return n;
	}
};
function d_(e, t) {
	return s_(e), new u_(e, t);
}
function f_() {
	return yr(Su);
}
//#endregion
export { gr as A, j as B, Yi as C, la as D, os as E, on as F, ke as G, pn as H, Ie as I, Xt as L, Fe as M, tn as N, ra as O, M as P, N as R, Qn as S, Xi as T, be as U, yn as V, he as W, ai as _, Ul as a, br as b, I as c, vs as d, fs as f, R as g, Ss as h, pu as i, Pe as j, Er as k, ns as l, ds as m, d_ as n, au as o, ws as p, yu as r, ru as s, f_ as t, ec as u, Ps as v, Ki as w, yr as x, tc as y, ln as z };
