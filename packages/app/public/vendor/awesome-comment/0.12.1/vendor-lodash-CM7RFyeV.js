// @AwesomeComment v0.12.1
// https://github.com/awesome-comment/awesome-comment
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayMap.js
function e(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
	return i;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheClear.js
function t() {
	this.__data__ = [], this.size = 0;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/eq.js
function n(e, t) {
	return e === t || e !== e && t !== t;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_assocIndexOf.js
function r(e, t) {
	for (var r = e.length; r--;) if (n(e[r][0], t)) return r;
	return -1;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheDelete.js
var i = Array.prototype.splice;
function a(e) {
	var t = this.__data__, n = r(t, e);
	return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : i.call(t, n, 1), --this.size, !0);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheGet.js
function o(e) {
	var t = this.__data__, n = r(t, e);
	return n < 0 ? void 0 : t[n][1];
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheHas.js
function s(e) {
	return r(this.__data__, e) > -1;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheSet.js
function c(e, t) {
	var n = this.__data__, i = r(n, e);
	return i < 0 ? (++this.size, n.push([e, t])) : n[i][1] = t, this;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_ListCache.js
function l(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
l.prototype.clear = t, l.prototype.delete = a, l.prototype.get = o, l.prototype.has = s, l.prototype.set = c;
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackClear.js
function u() {
	this.__data__ = new l(), this.size = 0;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackDelete.js
function d(e) {
	var t = this.__data__, n = t.delete(e);
	return this.size = t.size, n;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackGet.js
function f(e) {
	return this.__data__.get(e);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackHas.js
function p(e) {
	return this.__data__.has(e);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_freeGlobal.js
var m = typeof global == "object" && global && global.Object === Object && global, ee = typeof self == "object" && self && self.Object === Object && self, h = m || ee || Function("return this")(), g = h.Symbol, te = Object.prototype, ne = te.hasOwnProperty, re = te.toString, _ = g ? g.toStringTag : void 0;
function ie(e) {
	var t = ne.call(e, _), n = e[_];
	try {
		e[_] = void 0;
		var r = !0;
	} catch {}
	var i = re.call(e);
	return r && (t ? e[_] = n : delete e[_]), i;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_objectToString.js
var ae = Object.prototype.toString;
function oe(e) {
	return ae.call(e);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGetTag.js
var se = "[object Null]", ce = "[object Undefined]", le = g ? g.toStringTag : void 0;
function v(e) {
	return e == null ? e === void 0 ? ce : se : le && le in Object(e) ? ie(e) : oe(e);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isObject.js
function y(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isFunction.js
var ue = "[object AsyncFunction]", de = "[object Function]", fe = "[object GeneratorFunction]", pe = "[object Proxy]";
function me(e) {
	if (!y(e)) return !1;
	var t = v(e);
	return t == de || t == fe || t == ue || t == pe;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_coreJsData.js
var he = h["__core-js_shared__"], ge = function() {
	var e = /[^.]+$/.exec(he && he.keys && he.keys.IE_PROTO || "");
	return e ? "Symbol(src)_1." + e : "";
}();
function _e(e) {
	return !!ge && ge in e;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_toSource.js
var ve = Function.prototype.toString;
function b(e) {
	if (e != null) {
		try {
			return ve.call(e);
		} catch {}
		try {
			return e + "";
		} catch {}
	}
	return "";
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsNative.js
var ye = /[\\^$.*+?()[\]{}|]/g, be = /^\[object .+?Constructor\]$/, xe = Function.prototype, Se = Object.prototype, Ce = xe.toString, we = Se.hasOwnProperty, Te = RegExp("^" + Ce.call(we).replace(ye, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function Ee(e) {
	return !y(e) || _e(e) ? !1 : (me(e) ? Te : be).test(b(e));
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getValue.js
function De(e, t) {
	return e?.[t];
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getNative.js
function x(e, t) {
	var n = De(e, t);
	return Ee(n) ? n : void 0;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Map.js
var S = x(h, "Map"), C = x(Object, "create");
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashClear.js
function Oe() {
	this.__data__ = C ? C(null) : {}, this.size = 0;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashDelete.js
function ke(e) {
	var t = this.has(e) && delete this.__data__[e];
	return this.size -= +!!t, t;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashGet.js
var Ae = "__lodash_hash_undefined__", je = Object.prototype.hasOwnProperty;
function Me(e) {
	var t = this.__data__;
	if (C) {
		var n = t[e];
		return n === Ae ? void 0 : n;
	}
	return je.call(t, e) ? t[e] : void 0;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashHas.js
var Ne = Object.prototype.hasOwnProperty;
function Pe(e) {
	var t = this.__data__;
	return C ? t[e] !== void 0 : Ne.call(t, e);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashSet.js
var Fe = "__lodash_hash_undefined__";
function Ie(e, t) {
	var n = this.__data__;
	return this.size += +!this.has(e), n[e] = C && t === void 0 ? Fe : t, this;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Hash.js
function w(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
w.prototype.clear = Oe, w.prototype.delete = ke, w.prototype.get = Me, w.prototype.has = Pe, w.prototype.set = Ie;
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheClear.js
function Le() {
	this.size = 0, this.__data__ = {
		hash: new w(),
		map: new (S || l)(),
		string: new w()
	};
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isKeyable.js
function Re(e) {
	var t = typeof e;
	return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getMapData.js
function T(e, t) {
	var n = e.__data__;
	return Re(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheDelete.js
function ze(e) {
	var t = T(this, e).delete(e);
	return this.size -= +!!t, t;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheGet.js
function Be(e) {
	return T(this, e).get(e);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheHas.js
function Ve(e) {
	return T(this, e).has(e);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheSet.js
function He(e, t) {
	var n = T(this, e), r = n.size;
	return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_MapCache.js
function E(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
E.prototype.clear = Le, E.prototype.delete = ze, E.prototype.get = Be, E.prototype.has = Ve, E.prototype.set = He;
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackSet.js
var Ue = 200;
function We(e, t) {
	var n = this.__data__;
	if (n instanceof l) {
		var r = n.__data__;
		if (!S || r.length < Ue - 1) return r.push([e, t]), this.size = ++n.size, this;
		n = this.__data__ = new E(r);
	}
	return n.set(e, t), this.size = n.size, this;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Stack.js
function D(e) {
	var t = this.__data__ = new l(e);
	this.size = t.size;
}
D.prototype.clear = u, D.prototype.delete = d, D.prototype.get = f, D.prototype.has = p, D.prototype.set = We;
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayEach.js
function Ge(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r && t(e[n], n, e) !== !1;);
	return e;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_defineProperty.js
var O = function() {
	try {
		var e = x(Object, "defineProperty");
		return e({}, "", {}), e;
	} catch {}
}();
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseAssignValue.js
function Ke(e, t, n) {
	t == "__proto__" && O ? O(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}) : e[t] = n;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_assignValue.js
var qe = Object.prototype.hasOwnProperty;
function Je(e, t, r) {
	var i = e[t];
	(!(qe.call(e, t) && n(i, r)) || r === void 0 && !(t in e)) && Ke(e, t, r);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copyObject.js
function k(e, t, n, r) {
	var i = !n;
	n ||= {};
	for (var a = -1, o = t.length; ++a < o;) {
		var s = t[a], c = r ? r(n[s], e[s], s, n, e) : void 0;
		c === void 0 && (c = e[s]), i ? Ke(n, s, c) : Je(n, s, c);
	}
	return n;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseTimes.js
function Ye(e, t) {
	for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
	return r;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isObjectLike.js
function A(e) {
	return typeof e == "object" && !!e;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsArguments.js
var Xe = "[object Arguments]";
function Ze(e) {
	return A(e) && v(e) == Xe;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArguments.js
var Qe = Object.prototype, $e = Qe.hasOwnProperty, et = Qe.propertyIsEnumerable, tt = Ze(function() {
	return arguments;
}()) ? Ze : function(e) {
	return A(e) && $e.call(e, "callee") && !et.call(e, "callee");
}, j = Array.isArray;
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/stubFalse.js
function nt() {
	return !1;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isBuffer.js
var rt = typeof exports == "object" && exports && !exports.nodeType && exports, it = rt && typeof module == "object" && module && !module.nodeType && module, at = it && it.exports === rt ? h.Buffer : void 0, ot = (at ? at.isBuffer : void 0) || nt, st = 9007199254740991, ct = /^(?:0|[1-9]\d*)$/;
function lt(e, t) {
	var n = typeof e;
	return t ??= st, !!t && (n == "number" || n != "symbol" && ct.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isLength.js
var ut = 9007199254740991;
function dt(e) {
	return typeof e == "number" && e > -1 && e % 1 == 0 && e <= ut;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsTypedArray.js
var ft = "[object Arguments]", pt = "[object Array]", mt = "[object Boolean]", ht = "[object Date]", gt = "[object Error]", _t = "[object Function]", vt = "[object Map]", yt = "[object Number]", bt = "[object Object]", xt = "[object RegExp]", St = "[object Set]", Ct = "[object String]", wt = "[object WeakMap]", Tt = "[object ArrayBuffer]", Et = "[object DataView]", Dt = "[object Float32Array]", Ot = "[object Float64Array]", kt = "[object Int8Array]", At = "[object Int16Array]", jt = "[object Int32Array]", Mt = "[object Uint8Array]", Nt = "[object Uint8ClampedArray]", Pt = "[object Uint16Array]", Ft = "[object Uint32Array]", M = {};
M[Dt] = M[Ot] = M[kt] = M[At] = M[jt] = M[Mt] = M[Nt] = M[Pt] = M[Ft] = !0, M[ft] = M[pt] = M[Tt] = M[mt] = M[Et] = M[ht] = M[gt] = M[_t] = M[vt] = M[yt] = M[bt] = M[xt] = M[St] = M[Ct] = M[wt] = !1;
function It(e) {
	return A(e) && dt(e.length) && !!M[v(e)];
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseUnary.js
function N(e) {
	return function(t) {
		return e(t);
	};
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nodeUtil.js
var Lt = typeof exports == "object" && exports && !exports.nodeType && exports, P = Lt && typeof module == "object" && module && !module.nodeType && module, F = P && P.exports === Lt && m.process, I = function() {
	try {
		return P && P.require && P.require("util").types || F && F.binding && F.binding("util");
	} catch {}
}(), Rt = I && I.isTypedArray, zt = Rt ? N(Rt) : It, Bt = Object.prototype.hasOwnProperty;
function Vt(e, t) {
	var n = j(e), r = !n && tt(e), i = !n && !r && ot(e), a = !n && !r && !i && zt(e), o = n || r || i || a, s = o ? Ye(e.length, String) : [], c = s.length;
	for (var l in e) (t || Bt.call(e, l)) && !(o && (l == "length" || i && (l == "offset" || l == "parent") || a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || lt(l, c))) && s.push(l);
	return s;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isPrototype.js
var Ht = Object.prototype;
function L(e) {
	var t = e && e.constructor;
	return e === (typeof t == "function" && t.prototype || Ht);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_overArg.js
function Ut(e, t) {
	return function(n) {
		return e(t(n));
	};
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nativeKeys.js
var Wt = Ut(Object.keys, Object), Gt = Object.prototype.hasOwnProperty;
function Kt(e) {
	if (!L(e)) return Wt(e);
	var t = [];
	for (var n in Object(e)) Gt.call(e, n) && n != "constructor" && t.push(n);
	return t;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArrayLike.js
function qt(e) {
	return e != null && dt(e.length) && !me(e);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/keys.js
function R(e) {
	return qt(e) ? Vt(e) : Kt(e);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseAssign.js
function Jt(e, t) {
	return e && k(t, R(t), e);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nativeKeysIn.js
function Yt(e) {
	var t = [];
	if (e != null) for (var n in Object(e)) t.push(n);
	return t;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseKeysIn.js
var Xt = Object.prototype.hasOwnProperty;
function Zt(e) {
	if (!y(e)) return Yt(e);
	var t = L(e), n = [];
	for (var r in e) r == "constructor" && (t || !Xt.call(e, r)) || n.push(r);
	return n;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/keysIn.js
function z(e) {
	return qt(e) ? Vt(e, !0) : Zt(e);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseAssignIn.js
function Qt(e, t) {
	return e && k(t, z(t), e);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneBuffer.js
var $t = typeof exports == "object" && exports && !exports.nodeType && exports, en = $t && typeof module == "object" && module && !module.nodeType && module, tn = en && en.exports === $t ? h.Buffer : void 0, nn = tn ? tn.allocUnsafe : void 0;
function rn(e, t) {
	if (t) return e.slice();
	var n = e.length, r = nn ? nn(n) : new e.constructor(n);
	return e.copy(r), r;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copyArray.js
function an(e, t) {
	var n = -1, r = e.length;
	for (t ||= Array(r); ++n < r;) t[n] = e[n];
	return t;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayFilter.js
function on(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = 0, a = []; ++n < r;) {
		var o = e[n];
		t(o, n, e) && (a[i++] = o);
	}
	return a;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/stubArray.js
function sn() {
	return [];
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getSymbols.js
var cn = Object.prototype.propertyIsEnumerable, ln = Object.getOwnPropertySymbols, B = ln ? function(e) {
	return e == null ? [] : (e = Object(e), on(ln(e), function(t) {
		return cn.call(e, t);
	}));
} : sn;
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copySymbols.js
function un(e, t) {
	return k(e, B(e), t);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayPush.js
function V(e, t) {
	for (var n = -1, r = t.length, i = e.length; ++n < r;) e[i + n] = t[n];
	return e;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getPrototype.js
var H = Ut(Object.getPrototypeOf, Object), dn = Object.getOwnPropertySymbols ? function(e) {
	for (var t = []; e;) V(t, B(e)), e = H(e);
	return t;
} : sn;
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copySymbolsIn.js
function fn(e, t) {
	return k(e, dn(e), t);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGetAllKeys.js
function pn(e, t, n) {
	var r = t(e);
	return j(e) ? r : V(r, n(e));
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getAllKeys.js
function mn(e) {
	return pn(e, R, B);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getAllKeysIn.js
function hn(e) {
	return pn(e, z, dn);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_DataView.js
var U = x(h, "DataView"), W = x(h, "Promise"), G = x(h, "Set"), K = x(h, "WeakMap"), gn = "[object Map]", _n = "[object Object]", vn = "[object Promise]", yn = "[object Set]", bn = "[object WeakMap]", xn = "[object DataView]", Sn = b(U), Cn = b(S), wn = b(W), Tn = b(G), En = b(K), q = v;
(U && q(new U(/* @__PURE__ */ new ArrayBuffer(1))) != xn || S && q(new S()) != gn || W && q(W.resolve()) != vn || G && q(new G()) != yn || K && q(new K()) != bn) && (q = function(e) {
	var t = v(e), n = t == _n ? e.constructor : void 0, r = n ? b(n) : "";
	if (r) switch (r) {
		case Sn: return xn;
		case Cn: return gn;
		case wn: return vn;
		case Tn: return yn;
		case En: return bn;
	}
	return t;
});
var J = q, Dn = Object.prototype.hasOwnProperty;
function On(e) {
	var t = e.length, n = new e.constructor(t);
	return t && typeof e[0] == "string" && Dn.call(e, "index") && (n.index = e.index, n.input = e.input), n;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Uint8Array.js
var kn = h.Uint8Array;
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneArrayBuffer.js
function Y(e) {
	var t = new e.constructor(e.byteLength);
	return new kn(t).set(new kn(e)), t;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneDataView.js
function An(e, t) {
	var n = t ? Y(e.buffer) : e.buffer;
	return new e.constructor(n, e.byteOffset, e.byteLength);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneRegExp.js
var jn = /\w*$/;
function Mn(e) {
	var t = new e.constructor(e.source, jn.exec(e));
	return t.lastIndex = e.lastIndex, t;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneSymbol.js
var Nn = g ? g.prototype : void 0, Pn = Nn ? Nn.valueOf : void 0;
function Fn(e) {
	return Pn ? Object(Pn.call(e)) : {};
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneTypedArray.js
function In(e, t) {
	var n = t ? Y(e.buffer) : e.buffer;
	return new e.constructor(n, e.byteOffset, e.length);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_initCloneByTag.js
var Ln = "[object Boolean]", Rn = "[object Date]", zn = "[object Map]", Bn = "[object Number]", Vn = "[object RegExp]", Hn = "[object Set]", Un = "[object String]", Wn = "[object Symbol]", Gn = "[object ArrayBuffer]", Kn = "[object DataView]", qn = "[object Float32Array]", Jn = "[object Float64Array]", Yn = "[object Int8Array]", Xn = "[object Int16Array]", Zn = "[object Int32Array]", Qn = "[object Uint8Array]", $n = "[object Uint8ClampedArray]", er = "[object Uint16Array]", tr = "[object Uint32Array]";
function nr(e, t, n) {
	var r = e.constructor;
	switch (t) {
		case Gn: return Y(e);
		case Ln:
		case Rn: return new r(+e);
		case Kn: return An(e, n);
		case qn:
		case Jn:
		case Yn:
		case Xn:
		case Zn:
		case Qn:
		case $n:
		case er:
		case tr: return In(e, n);
		case zn: return new r();
		case Bn:
		case Un: return new r(e);
		case Vn: return Mn(e);
		case Hn: return new r();
		case Wn: return Fn(e);
	}
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseCreate.js
var rr = Object.create, ir = function() {
	function e() {}
	return function(t) {
		if (!y(t)) return {};
		if (rr) return rr(t);
		e.prototype = t;
		var n = new e();
		return e.prototype = void 0, n;
	};
}();
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_initCloneObject.js
function ar(e) {
	return typeof e.constructor == "function" && !L(e) ? ir(H(e)) : {};
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsMap.js
var or = "[object Map]";
function sr(e) {
	return A(e) && J(e) == or;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isMap.js
var cr = I && I.isMap, lr = cr ? N(cr) : sr, ur = "[object Set]";
function dr(e) {
	return A(e) && J(e) == ur;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isSet.js
var fr = I && I.isSet, pr = fr ? N(fr) : dr, mr = 1, hr = 2, gr = 4, _r = "[object Arguments]", vr = "[object Array]", yr = "[object Boolean]", br = "[object Date]", xr = "[object Error]", Sr = "[object Function]", Cr = "[object GeneratorFunction]", wr = "[object Map]", Tr = "[object Number]", Er = "[object Object]", Dr = "[object RegExp]", Or = "[object Set]", kr = "[object String]", Ar = "[object Symbol]", jr = "[object WeakMap]", Mr = "[object ArrayBuffer]", Nr = "[object DataView]", Pr = "[object Float32Array]", Fr = "[object Float64Array]", Ir = "[object Int8Array]", Lr = "[object Int16Array]", Rr = "[object Int32Array]", zr = "[object Uint8Array]", Br = "[object Uint8ClampedArray]", Vr = "[object Uint16Array]", Hr = "[object Uint32Array]", X = {};
X[_r] = X[vr] = X[Mr] = X[Nr] = X[yr] = X[br] = X[Pr] = X[Fr] = X[Ir] = X[Lr] = X[Rr] = X[wr] = X[Tr] = X[Er] = X[Dr] = X[Or] = X[kr] = X[Ar] = X[zr] = X[Br] = X[Vr] = X[Hr] = !0, X[xr] = X[Sr] = X[jr] = !1;
function Z(e, t, n, r, i, a) {
	var o, s = t & mr, c = t & hr, l = t & gr;
	if (n && (o = i ? n(e, r, i, a) : n(e)), o !== void 0) return o;
	if (!y(e)) return e;
	var u = j(e);
	if (u) {
		if (o = On(e), !s) return an(e, o);
	} else {
		var d = J(e), f = d == Sr || d == Cr;
		if (ot(e)) return rn(e, s);
		if (d == Er || d == _r || f && !i) {
			if (o = c || f ? {} : ar(e), !s) return c ? fn(e, Qt(o, e)) : un(e, Jt(o, e));
		} else {
			if (!X[d]) return i ? e : {};
			o = nr(e, d, s);
		}
	}
	a ||= new D();
	var p = a.get(e);
	if (p) return p;
	a.set(e, o), pr(e) ? e.forEach(function(r) {
		o.add(Z(r, t, n, r, e, a));
	}) : lr(e) && e.forEach(function(r, i) {
		o.set(i, Z(r, t, n, i, e, a));
	});
	var m = u ? void 0 : (l ? c ? hn : mn : c ? z : R)(e);
	return Ge(m || e, function(r, i) {
		m && (i = r, r = e[i]), Je(o, i, Z(r, t, n, i, e, a));
	}), o;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isSymbol.js
var Ur = "[object Symbol]";
function Q(e) {
	return typeof e == "symbol" || A(e) && v(e) == Ur;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isKey.js
var Wr = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, Gr = /^\w*$/;
function Kr(e, t) {
	if (j(e)) return !1;
	var n = typeof e;
	return n == "number" || n == "symbol" || n == "boolean" || e == null || Q(e) ? !0 : Gr.test(e) || !Wr.test(e) || t != null && e in Object(t);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/memoize.js
var qr = "Expected a function";
function $(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError(qr);
	var n = function() {
		var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		var o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new ($.Cache || E)(), n;
}
$.Cache = E;
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_memoizeCapped.js
var Jr = 500;
function Yr(e) {
	var t = $(e, function(e) {
		return n.size === Jr && n.clear(), e;
	}), n = t.cache;
	return t;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stringToPath.js
var Xr = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, Zr = /\\(\\)?/g, Qr = Yr(function(e) {
	var t = [];
	return e.charCodeAt(0) === 46 && t.push(""), e.replace(Xr, function(e, n, r, i) {
		t.push(r ? i.replace(Zr, "$1") : n || e);
	}), t;
}), $r = Infinity, ei = g ? g.prototype : void 0, ti = ei ? ei.toString : void 0;
function ni(t) {
	if (typeof t == "string") return t;
	if (j(t)) return e(t, ni) + "";
	if (Q(t)) return ti ? ti.call(t) : "";
	var n = t + "";
	return n == "0" && 1 / t == -$r ? "-0" : n;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/toString.js
function ri(e) {
	return e == null ? "" : ni(e);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_castPath.js
function ii(e, t) {
	return j(e) ? e : Kr(e, t) ? [e] : Qr(ri(e));
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/last.js
function ai(e) {
	var t = e == null ? 0 : e.length;
	return t ? e[t - 1] : void 0;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_toKey.js
var oi = Infinity;
function si(e) {
	if (typeof e == "string" || Q(e)) return e;
	var t = e + "";
	return t == "0" && 1 / e == -oi ? "-0" : t;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGet.js
function ci(e, t) {
	t = ii(t, e);
	for (var n = 0, r = t.length; e != null && n < r;) e = e[si(t[n++])];
	return n && n == r ? e : void 0;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseSlice.js
function li(e, t, n) {
	var r = -1, i = e.length;
	t < 0 && (t = -t > i ? 0 : i + t), n = n > i ? i : n, n < 0 && (n += i), i = t > n ? 0 : n - t >>> 0, t >>>= 0;
	for (var a = Array(i); ++r < i;) a[r] = e[r + t];
	return a;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_parent.js
function ui(e, t) {
	return t.length < 2 ? e : ci(e, li(t, 0, -1));
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseUnset.js
var di = Object.prototype.hasOwnProperty;
function fi(e, t) {
	t = ii(t, e);
	var n = -1, r = t.length;
	if (!r) return !0;
	for (; ++n < r;) {
		var i = si(t[n]);
		if (i === "__proto__" && !di.call(e, "__proto__") || (i === "constructor" || i === "prototype") && n < r - 1) return !1;
	}
	var a = ui(e, t);
	return a == null || delete a[si(ai(t))];
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isPlainObject.js
var pi = "[object Object]", mi = Function.prototype, hi = Object.prototype, gi = mi.toString, _i = hi.hasOwnProperty, vi = gi.call(Object);
function yi(e) {
	if (!A(e) || v(e) != pi) return !1;
	var t = H(e);
	if (t === null) return !0;
	var n = _i.call(t, "constructor") && t.constructor;
	return typeof n == "function" && n instanceof n && gi.call(n) == vi;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_customOmitClone.js
function bi(e) {
	return yi(e) ? void 0 : e;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isFlattenable.js
var xi = g ? g.isConcatSpreadable : void 0;
function Si(e) {
	return j(e) || tt(e) || !!(xi && e && e[xi]);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseFlatten.js
function Ci(e, t, n, r, i) {
	var a = -1, o = e.length;
	for (n ||= Si, i ||= []; ++a < o;) {
		var s = e[a];
		t > 0 && n(s) ? t > 1 ? Ci(s, t - 1, n, r, i) : V(i, s) : r || (i[i.length] = s);
	}
	return i;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/flatten.js
function wi(e) {
	return e != null && e.length ? Ci(e, 1) : [];
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_apply.js
function Ti(e, t, n) {
	switch (n.length) {
		case 0: return e.call(t);
		case 1: return e.call(t, n[0]);
		case 2: return e.call(t, n[0], n[1]);
		case 3: return e.call(t, n[0], n[1], n[2]);
	}
	return e.apply(t, n);
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_overRest.js
var Ei = Math.max;
function Di(e, t, n) {
	return t = Ei(t === void 0 ? e.length - 1 : t, 0), function() {
		for (var r = arguments, i = -1, a = Ei(r.length - t, 0), o = Array(a); ++i < a;) o[i] = r[t + i];
		i = -1;
		for (var s = Array(t + 1); ++i < t;) s[i] = r[i];
		return s[t] = n(o), Ti(e, this, s);
	};
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/constant.js
function Oi(e) {
	return function() {
		return e;
	};
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/identity.js
function ki(e) {
	return e;
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseSetToString.js
var Ai = O ? function(e, t) {
	return O(e, "toString", {
		configurable: !0,
		enumerable: !1,
		value: Oi(t),
		writable: !0
	});
} : ki, ji = 800, Mi = 16, Ni = Date.now;
function Pi(e) {
	var t = 0, n = 0;
	return function() {
		var r = Ni(), i = Mi - (r - n);
		if (n = r, i > 0) {
			if (++t >= ji) return arguments[0];
		} else t = 0;
		return e.apply(void 0, arguments);
	};
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_setToString.js
var Fi = Pi(Ai);
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_flatRest.js
function Ii(e) {
	return Fi(Di(e, void 0, wi), e + "");
}
//#endregion
//#region ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/omit.js
var Li = 1, Ri = 2, zi = 4, Bi = Ii(function(t, n) {
	var r = {};
	if (t == null) return r;
	var i = !1;
	n = e(n, function(e) {
		return e = ii(e, t), i ||= e.length > 1, e;
	}), k(t, hn(t), r), i && (r = Z(r, Li | Ri | zi, bi));
	for (var a = n.length; a--;) fi(r, n[a]);
	return r;
});
//#endregion
export { Bi as t };
