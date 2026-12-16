// @AwesomeComment v0.12.1
// https://github.com/awesome-comment/awesome-comment
import { A as e, C as t, D as n, E as r, G as i, H as a, O as o, R as s, S as c, U as l, W as u, _ as d, a as f, c as p, d as m, f as h, g, h as _, i as v, k as y, m as b, n as x, o as S, p as C, s as w, t as ee, u as T, w as E, x as D } from "./vendor-auth0-DsBQZ4_0.js";
import { t as O } from "./vendor-lodash-CM7RFyeV.js";
import { n as k, t as te } from "./vendor-pinia-Bpa0YBHI.js";
import { n as A, t as ne } from "./vendor-i18n-C2yYQM4A.js";
import { i as re, n as ie, r as j, t as ae } from "./vendor-lucide-BQuNhvPa.js";
import { t as M } from "./vendor-marked-QJasm_dn.js";
var N = {
	de: {
		admin: "Admin",
		anonymous: "Anonym",
		approve_hint: "Wir werden Ihren Kommentar innerhalb von 24 Stunden beantworten, ohne Ihre E-Mail zu spammen. Schauen Sie bitte bald wieder vorbei. :)",
		discussion: "Diskussion",
		edit: "Bearbeiten",
		load_more: "Mehr laden",
		login: "Anmelden",
		logout: "Abmelden",
		placeholder: "Schreiben Sie ein Kommentar...",
		post_comment: "Kommentar absenden",
		post_reply: "Antwort absenden",
		reply: "Antwort",
		reply_to: "Antwort auf",
		save_editing: "Speichern",
		ui_texts: [
			"Seien Sie der Erste, der die Diskussion beginnt!",
			"Beteiligen Sie sich an der Konversation (#)",
			"Laden...",
			"Kommentare laden"
		],
		your_comment: "Dein Kommentar"
	},
	en: {
		admin: "Admin",
		anonymous: "Anonymous",
		approve_hint: "We’ll reply to your comment within 24 hours without spamming your email, so please check back soon :)",
		discussion: "Discussion",
		edit: "Edit",
		load_more: "Load More",
		login: "LOGIN",
		login_or_verify: "Please log in or complete the verification to post.",
		logout: "Logout",
		placeholder: "Write a comment...",
		post_comment: "POST COMMENT",
		post_reply: "POST REPLY",
		reply: "Reply",
		reply_to: "reply to",
		save_editing: "Save",
		ui_texts: [
			"Be the first to start the discussion!",
			"Join the Conversation (#)",
			"Loading...",
			"Load Comments"
		],
		your_comment: "Your comment"
	},
	es: {
		admin: "Administrador",
		anonymous: "Anónimo",
		approve_hint: "los comentarios son normalmente aprobados dentro de 24 horas",
		discussion: "Discusión",
		edit: "Editar",
		load_more: "Cargar Más",
		login: "INICIAR SESIÓN",
		logout: "Cerrar Sesión",
		placeholder: "Escribe un comentario...",
		post_comment: "PUBLICAR COMENTARIO",
		post_reply: "PUBLICAR RESPUESTA",
		reply: "Responder",
		reply_to: "Responder a",
		save_editing: "Guardar",
		ui_texts: [
			"¡Sé el primero en iniciar la discusión!",
			"Únete a la Conversación (#)",
			"Cargando...",
			"Cargar Comentarios"
		],
		your_comment: "Tu comentario"
	},
	fr: {
		admin: "Admin",
		anonymous: "Anonyme",
		approve_hint: "Nous répondrons à votre commentaire dans les 24 heures sans vous spammer par e-mail, alors revenez bientôt :)",
		discussion: "Discussion",
		edit: "Modifier",
		load_more: "Charger plus",
		login: "CONNEXION",
		logout: "Déconnexion",
		placeholder: "Écrivez un commentaire...",
		post_comment: "POSTER UN COMMENTAIRE",
		post_reply: "POSTER UNE RÉPONSE",
		reply: "Répondre",
		reply_to: "répondre à",
		save_editing: "Enregistrer",
		ui_texts: [
			"Soyez le premier à lancer la discussion !",
			"Rejoignez la conversation (#)",
			"Chargement...",
			"Charger les commentaires"
		],
		your_comment: "Votre commentaire"
	},
	id: {
		admin: "Admin",
		anonymous: "Anonim",
		approve_hint: "komentar biasanya disetujui dalam waktu 24 jam",
		discussion: "Diskusi",
		edit: "Edit",
		load_more: "Muat Lebih Banyak",
		login: "MASUK",
		logout: "Keluar",
		placeholder: "Tulis komentar...",
		post_comment: "KIRIM KOMENTAR",
		post_reply: "KIRIM BALASAN",
		reply: "Balas",
		reply_to: "balas ke",
		save_editing: "Simpan",
		your_comment: "Komentar Anda"
	},
	it: {
		admin: "Amministratore",
		anonymous: "Anonimo",
		approve_hint: "i commenti vengono normalmente approvati entro 24 ore",
		discussion: "Discussione",
		edit: "Modifica",
		load_more: "Carica Altri",
		login: "ACCEDI",
		logout: "Esci",
		placeholder: "Scrivi un commento...",
		post_comment: "INVIA COMMENTO",
		post_reply: "INVIA RISPOSTA",
		reply: "Risposta",
		reply_to: "rispondi a",
		save_editing: "Salva",
		your_comment: "Il tuo commento"
	},
	ja: {
		admin: "管理者",
		anonymous: "匿名",
		approve_hint: "コメントは通常24時間以内に承認されます",
		discussion: "ディスカッション",
		edit: "編集",
		load_more: "もっと読み込む",
		login: "ログイン",
		logout: "ログアウト",
		placeholder: "コメントを書く...",
		post_comment: "コメントを投稿",
		post_reply: "返信を投稿",
		reply: "返信",
		reply_to: "返信先",
		save_editing: "保存",
		your_comment: "あなたのコメント"
	},
	ko: {
		admin: "관리자",
		anonymous: "익명",
		approve_hint: "댓글은 보통 24시간 내에 승인됩니다",
		discussion: "토론",
		edit: "편집",
		load_more: "더 보기",
		login: "로그인",
		logout: "로그아웃",
		placeholder: "댓글을 입력하세요...",
		post_comment: "댓글 게시",
		post_reply: "답글 게시",
		reply: "답장",
		reply_to: "답장 대상",
		save_editing: "저장",
		your_comment: "당신의 댓글"
	},
	pt: {
		admin: "Administrador",
		anonymous: "Anônimo",
		approve_hint: "os comentários são normalmente aprovados dentro de 24 horas",
		discussion: "Discussão",
		edit: "Editar",
		load_more: "Carregar Mais",
		login: "ENTRAR",
		logout: "Sair",
		placeholder: "Escreva um comentário...",
		post_comment: "PUBLICAR COMENTÁRIO",
		post_reply: "PUBLICAR RESPOSTA",
		reply: "Responder",
		reply_to: "responder a",
		save_editing: "Salvar",
		your_comment: "Seu comentário"
	},
	th: {
		admin: "แอดมิน",
		anonymous: "นิรนาม",
		approve_hint: "โดยปกติความคิดเห็นจะได้รับการอนุมัติภายใน 24 ชั่วโมง",
		discussion: "การอภิปราย",
		edit: "แก้ไข",
		load_more: "โหลดเพิ่ม",
		login: "ลงชื่อเข้าใช้",
		logout: "ลงชื่อออก",
		placeholder: "เขียนความคิดเห็น...",
		post_comment: "โพสต์ความคิดเห็น",
		post_reply: "โพสต์การตอบกลับ",
		reply: "ตอบกลับ",
		reply_to: "ตอบกลับถึง",
		save_editing: "บันทึก",
		ui_texts: [
			"เป็นคนแรกที่เริ่มการอภิปราย",
			"เข้าร่วมการสนทนา (#)",
			"กำลังโหลด...",
			"โหลดความคิดเห็น"
		],
		your_comment: "ความคิดเห็นของคุณ"
	},
	zh: {
		admin: "管理員",
		anonymous: "匿名",
		approve_hint: "評論通常在24小時內獲得批準，並且每壹條評論都會獲得回復",
		discussion: "討論",
		edit: "修改",
		load_more: "加載更多",
		login: "登錄",
		login_or_verify: "請登錄或完成驗證碼後再發表評論。",
		logout: "登出",
		placeholder: "寫評論...",
		post_comment: "發表評論",
		post_reply: "發表回複",
		reply: "回複",
		reply_to: "回複給",
		save_editing: "保存",
		your_comment: "您的評論"
	},
	cn: {
		admin: "管理员",
		anonymous: "匿名",
		approve_hint: "评论通常在24小时内公开（我们也会回复您）",
		discussion: "讨论",
		edit: "编辑",
		load_more: "加载更多",
		login: "登录",
		login_or_verify: "请登录或完成验证码后再发表评论。",
		logout: "登出",
		placeholder: "写评论...",
		post_comment: "发表评论",
		post_reply: "发表回复",
		reply: "回复",
		reply_to: "回复给",
		save_editing: "保存",
		your_comment: "您的评论"
	}
};
//#endregion
//#region ../core/utils/index.ts
function P() {
	return !!navigator.userAgent.match(/Macintosh/);
}
function oe(e, t) {
	return (P() ? e.metaKey : e.ctrlKey) && e.key === t;
}
//#endregion
//#region ../core/utils/validation.ts
var F = {
	maxConsecutivePunctuation: 5,
	maxConsecutiveSpaces: 3,
	maxConsecutiveNewlines: 3,
	minLength: 5,
	maxLength: 5e3,
	minWords: 1,
	allowedPunctuation: [],
	blockPatterns: []
};
function se(e, t = {}) {
	let n = {
		...F,
		...t
	}, r = [];
	if (!e || typeof e != "string") return {
		valid: !1,
		errors: ["Content is required"]
	};
	let i = e.trim();
	i.length < n.minLength && r.push(`Content must be at least ${n.minLength} characters`), i.length > n.maxLength && r.push(`Content must not exceed ${n.maxLength} characters`);
	let a = I(i, n.maxConsecutivePunctuation);
	a.valid || r.push(...a.errors), /^\w{35,}$/.test(i) && r.push("Content contains too many consecutive letters");
	let o = L(i, n.maxConsecutiveSpaces);
	o.valid || r.push(...o.errors);
	let s = R(i, n.maxConsecutiveNewlines);
	s.valid || r.push(...s.errors);
	let c = z(i, n.minWords);
	if (c.valid || r.push(...c.errors), n.blockPatterns.length > 0) {
		let e = B(i, n.blockPatterns);
		e.valid || r.push(...e.errors);
	}
	return {
		valid: r.length === 0,
		errors: r
	};
}
function I(e, t) {
	let n = [], r = [
		"!",
		"?",
		".",
		",",
		";",
		":",
		"！",
		"？",
		"。",
		"，",
		"；",
		"：",
		"…",
		"~",
		"～"
	];
	for (let i of r) {
		let r = RegExp(`\\${i}{${t + 1},}`, "g"), a = e.match(r);
		a && n.push(`Too many consecutive "${i}" (max ${t}). Found: ${a[0]}`);
	}
	let i = RegExp(`[${r.join("")}]{${t + 1},}`, "g"), a = e.match(i);
	return a && n.push(`Too many consecutive punctuation marks (max ${t}). Found: ${a[0]}`), {
		valid: n.length === 0,
		errors: n
	};
}
function L(e, t) {
	let n = RegExp(` {${t + 1},}`, "g");
	return e.match(n) ? {
		valid: !1,
		errors: [`Too many consecutive spaces (max ${t})`]
	} : {
		valid: !0,
		errors: []
	};
}
function R(e, t) {
	let n = RegExp(`\n{${t + 1},}`, "g");
	return e.match(n) ? {
		valid: !1,
		errors: [`Too many consecutive line breaks (max ${t})`]
	} : {
		valid: !0,
		errors: []
	};
}
function z(e, t) {
	let n = e.replace(/[^\p{L}\p{N}\s]/gu, " ").trim(), r = n.match(/[\u4e00-\u9fa5]/g);
	if (r && r.length > n.length * .3) {
		if (n.replace(/\s+/g, "").length < t) return {
			valid: !1,
			errors: [`Content must contain at least ${t} characters`]
		};
	} else if (n.split(/\s+/).filter((e) => e.length > 0).length < t) return {
		valid: !1,
		errors: [`Content must contain at least ${t} words`]
	};
	return {
		valid: !0,
		errors: []
	};
}
function B(e, t) {
	let n = [];
	for (let r of t) r.test(e) && n.push(`Content contains blocked pattern: ${r.source}`);
	return {
		valid: n.length === 0,
		errors: n
	};
}
//#endregion
//#region ../core/data/index.ts
var V = /* @__PURE__ */ function(e) {
	return e[e.Pending = 0] = "Pending", e[e.Approved = 1] = "Approved", e[e.Rejected = 2] = "Rejected", e[e.UnReplied = 255] = "UnReplied", e[e["Replied to Admin"] = 256] = "Replied to Admin", e;
}({}), H = /@([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;
Object.keys(N);
//#endregion
//#region ../auth/dist/awesome-auth.js
var U = Object.create, W = Object.defineProperty, G = Object.getOwnPropertyDescriptor, K = Object.getOwnPropertyNames, ce = Object.getPrototypeOf, le = Object.prototype.hasOwnProperty, ue = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), de = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = K(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !le.call(e, s) && s !== n && W(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = G(t, s)) || r.enumerable
	});
	return e;
};
(/* @__PURE__ */ ((e, t, n) => (n = e == null ? {} : U(ce(e)), de(t || !e || !e.__esModule ? W(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)))((/* @__PURE__ */ ue(((e, t) => {
	var n = Object.prototype.hasOwnProperty, r = "~";
	function i() {}
	Object.create && (i.prototype = Object.create(null), new i().__proto__ || (r = !1));
	function a(e, t, n) {
		this.fn = e, this.context = t, this.once = n || !1;
	}
	function o(e, t, n, i, o) {
		if (typeof n != "function") throw TypeError("The listener must be a function");
		var s = new a(n, i || e, o), c = r ? r + t : t;
		return e._events[c] ? e._events[c].fn ? e._events[c] = [e._events[c], s] : e._events[c].push(s) : (e._events[c] = s, e._eventsCount++), e;
	}
	function s(e, t) {
		--e._eventsCount === 0 ? e._events = new i() : delete e._events[t];
	}
	function c() {
		this._events = new i(), this._eventsCount = 0;
	}
	c.prototype.eventNames = function() {
		var e = [], t, i;
		if (this._eventsCount === 0) return e;
		for (i in t = this._events) n.call(t, i) && e.push(r ? i.slice(1) : i);
		return Object.getOwnPropertySymbols ? e.concat(Object.getOwnPropertySymbols(t)) : e;
	}, c.prototype.listeners = function(e) {
		var t = r ? r + e : e, n = this._events[t];
		if (!n) return [];
		if (n.fn) return [n.fn];
		for (var i = 0, a = n.length, o = Array(a); i < a; i++) o[i] = n[i].fn;
		return o;
	}, c.prototype.listenerCount = function(e) {
		var t = r ? r + e : e, n = this._events[t];
		return n ? n.fn ? 1 : n.length : 0;
	}, c.prototype.emit = function(e, t, n, i, a, o) {
		var s = r ? r + e : e;
		if (!this._events[s]) return !1;
		var c = this._events[s], l = arguments.length, u, d;
		if (c.fn) {
			switch (c.once && this.removeListener(e, c.fn, void 0, !0), l) {
				case 1: return c.fn.call(c.context), !0;
				case 2: return c.fn.call(c.context, t), !0;
				case 3: return c.fn.call(c.context, t, n), !0;
				case 4: return c.fn.call(c.context, t, n, i), !0;
				case 5: return c.fn.call(c.context, t, n, i, a), !0;
				case 6: return c.fn.call(c.context, t, n, i, a, o), !0;
			}
			for (d = 1, u = Array(l - 1); d < l; d++) u[d - 1] = arguments[d];
			c.fn.apply(c.context, u);
		} else {
			var f = c.length, p;
			for (d = 0; d < f; d++) switch (c[d].once && this.removeListener(e, c[d].fn, void 0, !0), l) {
				case 1:
					c[d].fn.call(c[d].context);
					break;
				case 2:
					c[d].fn.call(c[d].context, t);
					break;
				case 3:
					c[d].fn.call(c[d].context, t, n);
					break;
				case 4:
					c[d].fn.call(c[d].context, t, n, i);
					break;
				default:
					if (!u) for (p = 1, u = Array(l - 1); p < l; p++) u[p - 1] = arguments[p];
					c[d].fn.apply(c[d].context, u);
			}
		}
		return !0;
	}, c.prototype.on = function(e, t, n) {
		return o(this, e, t, n, !1);
	}, c.prototype.once = function(e, t, n) {
		return o(this, e, t, n, !0);
	}, c.prototype.removeListener = function(e, t, n, i) {
		var a = r ? r + e : e;
		if (!this._events[a]) return this;
		if (!t) return s(this, a), this;
		var o = this._events[a];
		if (o.fn) o.fn === t && (!i || o.once) && (!n || o.context === n) && s(this, a);
		else {
			for (var c = 0, l = [], u = o.length; c < u; c++) (o[c].fn !== t || i && !o[c].once || n && o[c].context !== n) && l.push(o[c]);
			l.length ? this._events[a] = l.length === 1 ? l[0] : l : s(this, a);
		}
		return this;
	}, c.prototype.removeAllListeners = function(e) {
		var t;
		return e ? (t = r ? r + e : e, this._events[t] && s(this, t)) : (this._events = new i(), this._eventsCount = 0), this;
	}, c.prototype.off = c.prototype.removeListener, c.prototype.addListener = c.prototype.on, c.prefixed = r, c.EventEmitter = c, t !== void 0 && (t.exports = c);
})))(), 1)).default;
var fe = class extends Error {};
fe.prototype.name = "InvalidTokenError";
var pe = typeof global == "object" && global && global.Object === Object && global, me = typeof self == "object" && self && self.Object === Object && self, q = (pe || me || Function("return this")()).Symbol, he = Object.prototype;
he.hasOwnProperty, he.toString, q && q.toStringTag, q && q.toStringTag, Array.isArray;
var J = /* @__PURE__ */ function(e) {
	return e.INIT = "init", e.VERIFYING = "verifying", e.VERIFIED = "verified", e.REFRESH = "refresh", e.ERROR = "error", e;
}({}), Y = k("auth", () => {
	let e = D("awesomeAuth"), t = !e && ee(), n = s(!1), r = s(!1), i = s(), a = !!e, o = T(() => e ? e.root : "");
	async function c() {
		return e ? e.accessToken : t ? await t.getAccessTokenSilently() : "";
	}
	function l() {
		e ? e.doSignIn() : t && t.loginWithPopup();
	}
	function u(n) {
		e ? e.doSignOut() : t && t.logout(n);
	}
	async function d(t, n) {
		e && await e.renderButton(t, n);
	}
	return e ? (e.on(J.INIT, (e) => {
		r.value = e, e && (n.value = !1);
	}), e.on(J.VERIFYING, (e) => {
		r.value = e;
	}), e.on(J.VERIFIED, (t) => {
		n.value = t, i.value = t ? e.user : void 0;
	}), r.value = e.isVerifying, n.value = e.isVerified, i.value = e.user) : t && (y(t.isLoading, (e) => {
		r.value = e;
	}, { immediate: !0 }), y(t.isAuthenticated, (e) => {
		n.value = e;
	}, { immediate: !0 }), y(t.user, (e) => {
		i.value = e;
	}, { immediate: !0 })), {
		isAuthenticated: n,
		isAwesomeAuth: a,
		isLoading: r,
		authEndpoint: o,
		user: i,
		getAccessToken: c,
		renderGoogleButton: d,
		login: l,
		logout: u
	};
});
//#endregion
//#region src/utils/time.ts
function X(e) {
	return e < 10 ? `0${e}` : `${e}`;
}
function ge(e) {
	return e = `${e.substring(0, 10)}T${e.substring(11, 19)}Z`, new Date(e);
}
function _e(e) {
	let t = e.getFullYear(), n = e.getMonth() + 1, r = e.getDate();
	return `${t}-${X(n)}-${X(r)}`;
}
function ve(e) {
	e instanceof Date || (e = ge(e));
	let t = /* @__PURE__ */ new Date(), n = _e(e);
	if (_e(t) === n) {
		let t = e.getHours(), n = e.getMinutes();
		return `${X(t)}:${X(n)}`;
	}
	return n;
}
//#endregion
//#region src/utils/api-url.ts
function ye(e = "") {
	return e.trim().replace(/\/+$/, "").replace(/\/api$/i, "");
}
function be(e, t) {
	return `${ye(e)}${t.startsWith("/") ? t : `/${t}`}`;
}
//#endregion
//#region src/store/index.ts
function xe(e) {
	let { id: t, created_at: n, parent_id: r, ancestor_id: i, post_id: a, user_id: o, is_shadow_banned: s, ...c } = e, l = n || c.createdAt || "", u = r ?? e.parentId, d = i ?? e.ancestorId, f = s ?? e.isShadowBanned, p = a || e.postId || "";
	return {
		...c,
		id: Number(t),
		user_id: o,
		userId: o,
		parentId: Number(u),
		post_id: p,
		postId: p,
		ancestorId: Number(d),
		status: Number(e.status),
		createdAt: ge(l),
		isShadowBanned: f
	};
}
var Se = "awesome-comment-comments", Ce = localStorage.getItem(Se), Z = Ce ? JSON.parse(Ce) : {};
function we(e, t, n) {
	let r = {}, i = [];
	e.forEach((e) => {
		Te(Number(e.id), n);
		let a = xe(e);
		if (a.isShadowBanned && a.userId !== t) return;
		let o = e.ancestor_id ?? e.ancestorId;
		!o || Number(o) === 0 ? r[e.id] = a : i.push(a);
	});
	let a = Z[n];
	a && (a.createdAt = new Date(a.createdAt), !a.ancestorId || Number(a.ancestorId) === 0 ? r[a.id] = a : i.push(a)), i.forEach((e) => {
		if (e.ancestorId in r) {
			let t = r[e.ancestorId];
			t.children = [e, ...t.children || []];
		}
	});
	for (let e in r) {
		let t = r[e];
		t.children &&= t.children.sort((e, t) => e.id - t.id);
	}
	return r;
}
function Te(e, t) {
	Z[t]?.id === e && (delete Z[t], localStorage.setItem(Se, JSON.stringify(Z)));
}
var Q = k("store", () => {
	let e = D("postId"), t = D("siteId"), n = D("comments"), r = D("total"), i = s(!!n?.length), a = s(0), o = s(""), c = s([]), l = s(r || 0), u = D("ApiBaseUrl", ""), d = s(!1), f = s(!1), p = Y();
	async function m(r = !1) {
		if (d.value) return;
		o.value = "", d.value = !0;
		let s;
		if (r && n?.length) s = we(n, p.user?.sub, e);
		else {
			let n = new URLSearchParams();
			n.append("postId", e), t && n.append("siteId", t), n.append("start", a.value.toString());
			let r = await fetch(be(u, `/api/comments?${n}`));
			if (!r.ok) {
				o.value = "Load comments failed. " + r.statusText, i.value = !0, d.value = !1;
				return;
			}
			let c = await r.json();
			if (c.code !== 0) {
				o.value = "Load comments failed. " + c.message, i.value = !0, d.value = !1;
				return;
			}
			s = we(c.data || [], p.user?.sub, e), l.value = c.meta?.total || c.data?.length || 0;
		}
		f.value = Object.keys(s).length > 20, f.value && delete s[Object.keys(s)[0]], Object.assign(c.value, s), i.value = !0, d.value = !1;
	}
	function h(t, n, r, i = V.Pending, a, o) {
		let { sub: s = "", name: u = "", picture: d = "", email: f = "", nickname: p = "" } = r, m = {
			id: t,
			post_id: e,
			postId: e,
			content: n,
			createdAt: /* @__PURE__ */ new Date(),
			user: {
				avatar: d,
				email: f,
				name: p || u
			},
			user_id: s,
			userId: s,
			status: i,
			isNew: !0
		};
		if (a || o) {
			m.ancestorId = a, m.parentId = o;
			let e = c.value[a];
			if (e.children ||= [], a === o) e.children.unshift(m);
			else {
				let t = e.children.findIndex((e) => Number(e.id) === o);
				e.children.splice(t + 1, 0, m);
			}
		} else m.ancestorId = 0, m.parentId = 0, c.value = {
			[t]: m,
			...c.value
		};
		l.value++, i !== V.Approved && (Z[e] = m, localStorage.setItem(Se, JSON.stringify(Z)));
	}
	function g(e, t) {
		let n = c.value[e];
		if (!n) {
			for (let t of Object.values(c.value)) if (t.children && (n = t.children.find((t) => Number(t.id) === e), n)) break;
		}
		n && Object.assign(n, t);
	}
	return {
		isLoaded: i,
		message: o,
		postId: e,
		comments: c,
		total: l,
		start: a,
		hasMore: f,
		loadingMore: d,
		loadComments: m,
		addComment: h,
		updateComment: g
	};
}), Ee = { class: "ac-form-control bg-base-200 rounded-lg" }, De = {
	class: "sr-only",
	for: "ac-comment"
}, Oe = ["placeholder"], ke = { class: "p-2 rounded-b-lg bg-base-300 flex items-center relative" }, Ae = {
	key: 0,
	href: "https://awesomecomment.org",
	target: "_blank",
	rel: "noopener noreferrer",
	class: "hover:underline text-inherit"
}, je = { key: 1 }, Me = {
	key: 1,
	class: "ac-alert ac-alert-error ms-4 me-auto py-1"
}, Ne = ["disabled"], Pe = {
	key: 0,
	class: "ac-loading ac-loading-spinner"
}, $ = /* @__PURE__ */ d({
	name: "CommentForm",
	props: {
		showBrand: {
			type: Boolean,
			default: !0
		},
		showVersion: {
			type: Boolean,
			default: !0
		},
		currentId: {},
		parentId: {},
		ancestorId: {},
		content: { default: "" },
		status: {}
	},
	emits: ["close", "update"],
	setup(t, { emit: n }) {
		let o = t, u = n, d = Y(), h = Q(), { t: g } = A(), v = D("ApiBaseUrl", ""), x = D("Auth0Domain", ""), ee = D("siteId", ""), O = D("TurnstileSiteKey", void 0), k = D("AutoFocus", !1), te = D("ShowBrand", void 0), ne = D("ShowVersion", void 0), re = "0.12.1", ie = s(), j = s(), ae = T(() => !(o.showBrand === !1 || te === !1)), M = T(() => !(o.showVersion === !1 || ne === !1)), N = s(!1), P = s(o.content || ""), F = s(""), I = s(!1), L = s(""), R = s(""), z = T(() => !d.isAuthenticated), B = null;
		function V() {
			if (typeof window > "u") return Promise.reject(/* @__PURE__ */ Error("Turnstile 仅支持浏览器环境"));
			if (window.turnstile) return Promise.resolve();
			if (B) return B;
			let e = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
			return B = new Promise((t, n) => {
				let r = document.querySelector(`script[src="${e}"]`), i = r || document.createElement("script");
				function a() {
					t();
				}
				function o() {
					n(/* @__PURE__ */ Error("Failed to load Turnstile script"));
				}
				i.addEventListener("load", a, { once: !0 }), i.addEventListener("error", o, { once: !0 }), r || (i.src = e, i.async = !0, i.defer = !0, document.head.appendChild(i));
			}), B.catch(() => {
				B = null;
			}), B;
		}
		async function H() {
			if (!(!O || !j.value)) {
				if (await V(), !window.turnstile) {
					F.value = "Turnstile initialization failed";
					return;
				}
				if (R.value) {
					window.turnstile.reset(R.value);
					return;
				}
				R.value = window.turnstile.render(j.value, {
					sitekey: O,
					size: "compact",
					callback: (e) => {
						L.value = e, F.value = "";
					},
					"expired-callback": () => {
						L.value = "";
					},
					"error-callback": () => {
						L.value = "", F.value = "Turnstile validation failed, please try again.";
					}
				});
			}
		}
		function U() {
			if (!R.value || !window.turnstile) {
				L.value = "";
				return;
			}
			try {
				window.turnstile.remove(R.value);
			} catch {
				window.turnstile.reset(R.value);
			}
			R.value = "", L.value = "";
		}
		function W() {
			return d.user ? d.user : {
				sub: "anonymous",
				name: "anonymous",
				nickname: "anonymous",
				picture: "",
				email: ""
			};
		}
		async function G(e) {
			if (!d.isAuthenticated) {
				if (!O) return K();
				if (I.value = !0, !L.value) {
					await c(), await H();
					return;
				}
			}
			if (e.target.matches(":invalid")) return;
			let t = P.value.trim();
			if (!t) return;
			if (!se(t).valid) {
				F.value = "We encourage meaningful contributions to foster a positive community. Thank you for your understanding!";
				return;
			}
			N.value = !0, F.value = "";
			let n = v + "/api/comment", r = "POST";
			o.currentId && (n += "/" + o.currentId, r = "PATCH");
			try {
				let e = d.isAuthenticated ? await d.getAccessToken() : "", i = {
					"Content-Type": "application/json",
					"Auth-Endpoint": d.authEndpoint
				};
				e && (i.Authorization = `Bearer ${e}`);
				let a = z.value ? {
					referrer: document.referrer || "",
					language: navigator.language || "",
					languages: navigator.languages || [],
					timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
					platform: navigator.platform || ""
				} : null, s = z.value ? {
					custom: window.custom_comment_data ?? null,
					anonymous: a
				} : window.custom_comment_data, c = await fetch(n, {
					method: r,
					headers: i,
					body: JSON.stringify({
						comment: t,
						postId: h.postId,
						siteId: ee,
						domain: x,
						ancestorId: o.ancestorId ? Number(o.ancestorId) : void 0,
						parentId: o.parentId ? Number(o.parentId) : void 0,
						status: o.status,
						window: `${window.innerWidth}x${window.innerHeight} / ${screen.width, screen.height}`,
						customData: s,
						extraData: `${window.BM_LEVEL}:${window.BM_VALUE}`,
						turnstileToken: z.value ? L.value : void 0
					})
				}), l = await c.json();
				if (!c.ok || l.message) {
					F.value = "Failed to post comment: " + (l.message || "Unknown"), N.value = !1;
					return;
				}
				let { id: f, status: p } = l.data, m = W();
				o.ancestorId || o.parentId ? h.addComment(f, t, m, p, o.ancestorId, o.parentId) : o.currentId ? u("update", t) : h.addComment(f, t, m, p), P.value = "", u("close"), z.value && (U(), I.value = !1);
			} catch (e) {
				F.value = e.message || String(e);
			}
			N.value = !1;
		}
		function K() {
			d.login();
		}
		function ce(e) {
			oe(e, "Enter") && G(e);
		}
		function le() {
			u("close");
		}
		return E(() => {
			(k || o.currentId) && ie.value?.focus();
		}), y(() => I.value, async (e) => {
			!e || d.isAuthenticated || (await c(), await H());
		}), y(() => d.isAuthenticated, (e) => {
			e && (I.value = !1, U());
		}), (n, o) => (r(), b("form", {
			class: "mb-6",
			onSubmit: w(G, ["prevent"])
		}, [m("div", Ee, [
			m("label", De, i(a(g)("your_comment")), 1),
			e(m("textarea", {
				id: "ac-comment",
				ref_key: "textarea",
				ref: ie,
				"onUpdate:modelValue": o[0] ||= (e) => P.value = e,
				placeholder: a(g)("placeholder"),
				class: "ac-textarea ac-textarea-bordered bg-base-200 rounded-b-none focus:outline-none",
				required: "",
				rows: "3",
				onKeydown: [
					o[1] ||= w(() => {}, ["stop"]),
					S(ce, ["enter"]),
					S(le, ["esc"])
				],
				onKeyup: o[2] ||= w(() => {}, ["stop"])
			}, null, 40, Oe), [[f, P.value]]),
			m("div", ke, [
				ae.value || M.value ? (r(), b("div", {
					key: 0,
					class: l(["text-xs text-neutral-400/40", { "me-auto": !F.value }])
				}, [ae.value ? (r(), b("a", Ae, [o[3] ||= _("Awesome Comment", -1), M.value ? (r(), b(p, { key: 0 }, [_(" v" + i(a(re)), 1)], 64)) : C("", !0)])) : M.value ? (r(), b("span", je, "v" + i(a(re)), 1)) : C("", !0)], 2)) : C("", !0),
				F.value ? (r(), b("div", Me, i(F.value), 1)) : C("", !0),
				I.value && !a(d).isAuthenticated ? (r(), b(p, { key: 2 }, [a(d).isAwesomeAuth ? C("", !0) : (r(), b("button", {
					key: 0,
					class: "ac-btn ac-btn-secondary ac-btn-xs mx-4",
					type: "button",
					onClick: K
				}, i(a(g)("login")), 1)), a(O) ? (r(), b("div", {
					key: 1,
					ref_key: "turnstileContainer",
					ref: j,
					class: "absolute right-2 top-10"
				}, null, 512)) : C("", !0)], 64)) : C("", !0),
				m("button", {
					disabled: N.value || I.value && !a(d).isAuthenticated && !L.value,
					class: "ac-btn ac-btn-primary ac-btn-sm"
				}, [N.value ? (r(), b("span", Pe)) : C("", !0), t.currentId ? (r(), b(p, { key: 1 }, [_(i(a(g)("save_editing")), 1)], 64)) : t.parentId ? (r(), b(p, { key: 2 }, [_(i(a(g)("post_reply")), 1)], 64)) : (r(), b(p, { key: 3 }, [_(i(a(g)("post_comment")), 1)], 64))], 8, Ne)
			])
		])], 32));
	}
}), Fe = { class: "flex items-center gap-2" }, Ie = [
	"aria-label",
	"title",
	"disabled"
], Le = {
	key: 0,
	class: "ac-loading ac-loading-spinner"
}, Re = { class: "text-sm text-gray-500 dark:text-gray-400" }, ze = [
	"aria-label",
	"title",
	"disabled"
], Be = {
	key: 0,
	class: "ac-loading ac-loading-spinner"
}, Ve = ["aria-label", "title"], He = "awesome-comment-likes", Ue = /* @__PURE__ */ d({
	__name: "comment-actions",
	props: { comment: {} },
	emits: ["reply"],
	setup(e, { emit: t }) {
		let n = e, o = t, c = Q(), { t: l } = A(), u = D("ApiBaseUrl"), d = D("siteId"), f = s(0);
		async function p(e = !0) {
			if (f.value) return;
			let t = localStorage.getItem(He);
			if (t) {
				let r = JSON.parse(t), i = Date.now(), a = r[n.comment.id];
				if (r[n.comment.id] = i, localStorage.setItem(He, JSON.stringify(r)), a && i - a < 6e4) {
					c.updateComment(n.comment.id, { like: Math.max((n.comment.like || 0) + (e ? 1 : -1), 0) });
					return;
				}
			} else localStorage.setItem(He, JSON.stringify({ [n.comment.id]: Date.now() }));
			f.value = e ? 1 : -1;
			let r = await (await fetch(`${u}/api/like/${n.comment.id}`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					like: e,
					postId: n.comment.postId || c.postId,
					siteId: d
				})
			})).json();
			c.updateComment(n.comment.id, { like: r.data?.like || 0 }), f.value = 0;
		}
		return (t, n) => (r(), b("div", Fe, [
			m("button", {
				"aria-label": a(l)("like"),
				title: a(l)("like"),
				class: "ac-btn ac-btn-sm ac-btn-circle border-0 shadow-none",
				disabled: f.value !== 0,
				type: "button",
				onClick: n[0] ||= (e) => p()
			}, [f.value > 0 ? (r(), b("span", Le)) : (r(), h(a(ae), {
				key: 1,
				size: 16
			}))], 8, Ie),
			m("span", Re, i(e.comment.like || 0), 1),
			m("button", {
				"aria-label": a(l)("dislike"),
				title: a(l)("dislike"),
				class: "ac-btn ac-btn-sm ac-btn-circle border-0 shadow-none",
				disabled: f.value !== 0,
				type: "button",
				onClick: n[1] ||= (e) => p(!1)
			}, [f.value < 0 ? (r(), b("span", Be)) : (r(), h(a(ie), {
				key: 1,
				size: 16
			}))], 8, ze),
			m("button", {
				"aria-label": a(l)("reply"),
				title: a(l)("reply"),
				class: "ac-btn ac-btn-sm ac-btn-circle border-0 shadow-none -me-1.5",
				type: "button",
				onClick: n[2] ||= (e) => o("reply")
			}, [g(a(j), { size: 16 })], 8, Ve)
		]));
	}
}), We = /^(https?:|mailto:|tel:)/i, Ge = /^(https?:)/i;
function Ke() {
	let e = new M({
		gfm: !0,
		breaks: !0,
		async: !1,
		renderer: {
			html() {
				return "";
			},
			link({ href: e, title: t, text: n }) {
				return !e || !We.test(e) ? n : `<a href="${e}"${t ? ` title="${t}"` : ""} target="_blank" rel="noopener">${n}</a>`;
			},
			image({ href: e, title: t, text: n }) {
				if (!e || !Ge.test(e)) return n;
				let r = t ? ` title="${t}"` : "";
				return `<img src="${e}" alt="${n || ""}"${r} loading="lazy" />`;
			}
		}
	});
	return function(t) {
		return t ? e.parse(t) : "";
	};
}
var qe = Ke(), Je = ["href"], Ye = ["innerHTML"], Xe = {
	key: 1,
	class: "text-gray-500 break-words overflow-x-auto whitespace-pre-line pb-3 mb-0 dark:text-gray-400"
}, Ze = ["href"], Qe = /* @__PURE__ */ d({
	__name: "comment-content",
	props: {
		ancestorId: {},
		comment: {}
	},
	setup(e) {
		let t = e, { t: n } = A(), o = Q();
		function s(e) {
			if (t.ancestorId) {
				let r = o.comments[t.ancestorId]?.children?.find((t) => Number(t.id) === Number(e));
				return r?.isAdmin ? n("admin") : r?.user?.name || r?.user?.email || "";
			}
			return "";
		}
		return (t, n) => e.comment.isAdmin ? (r(), b(p, { key: 0 }, [e.comment.parentId && e.comment.parentId !== e.comment.ancestorId ? (r(), b("a", {
			key: 0,
			href: `#awcm-${e.comment.parentId}`,
			class: "inline-block px-2 py-1 rounded-lg mt-2 bg-base-300 text-gray-500 dark:bg-neutral-400/20 dark:text-gray-400",
			target: "_self"
		}, "@" + i(s(e.comment.parentId)), 9, Je)) : C("", !0), m("article", {
			class: "text-gray-500 break-words overflow-x-auto dark:text-gray-400",
			innerHTML: a(qe)(e.comment.content)
		}, null, 8, Ye)], 64)) : (r(), b("p", Xe, [e.comment.parentId && e.comment.parentId !== e.comment.ancestorId ? (r(), b("a", {
			key: 0,
			href: `#awcm-${e.comment.parentId}`,
			class: "inline-block px-2 py-1 rounded-lg me-1 bg-base-300 text-gray-500 dark:bg-neutral-400/20 dark:text-gray-400",
			target: "_self"
		}, "@" + i(s(e.comment.parentId)), 9, Ze)) : C("", !0), _(i(e.comment.content), 1)]));
	}
});
//#endregion
//#region src/utils/index.ts
function $e(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) t = e.charCodeAt(n) + ((t << 5) - t);
	let n = "#";
	for (let e = 0; e < 3; e++) {
		let r = t >> e * 8 & 255;
		n += ("00" + r.toString(16)).slice(-2);
	}
	return n;
}
//#endregion
//#region src/components/comment-header.vue?vue&type=script&setup=true&lang.ts
var et = { class: "flex items-center gap-2 text-sm text-base-content dark:text-white" }, tt = { class: "ac-avatar" }, nt = {
	key: 0,
	class: "w-6 h-6"
}, rt = ["alt", "src"], it = { class: "text-neutral-content mix-blend-color-dodge uppercase font-bold leading-6" }, at = ["data-tip"], ot = ["href"], st = ["datetime", "title"], ct = /* @__PURE__ */ d({
	__name: "comment-header",
	props: {
		comment: {},
		isEditing: { type: Boolean },
		isEditable: { type: Boolean }
	},
	emits: ["edit"],
	setup(e, { emit: t }) {
		let n = e, o = t, { t: s } = A(), c = T(() => {
			if (n.comment.isAdmin) return s("admin");
			let e = n.comment.user?.name || s("anonymous");
			return e = e.replace(H, ""), e;
		});
		function l(e) {
			return `${location.origin}${location.pathname}#awcm-${e}`;
		}
		return (t, n) => (r(), b("div", et, [
			m("div", tt, [e.comment.user?.avatar ? (r(), b("div", nt, [m("img", {
				alt: c.value,
				src: e.comment.user?.avatar,
				class: "rounded-full max-w-full max-h-full"
			}, null, 8, rt)])) : (r(), b("div", {
				key: 1,
				style: u({ "background-color": a($e)(c.value) }),
				class: "avatar-char rounded-full w-6 h-6 text-center"
			}, [m("span", it, i(c.value.substring(0, 1)), 1)], 4))]),
			_(" " + i(c.value) + " ", 1),
			e.comment.isAdmin ? (r(), b("div", {
				key: 0,
				"data-tip": a(s)("admin"),
				class: "ac-tooltip text-success"
			}, [g(a(re), {
				class: "block",
				size: 18
			})], 8, at)) : C("", !0),
			m("a", {
				href: l(e.comment.id),
				class: "no-underline hover:underline hover:decoration-green-middle"
			}, [m("time", {
				datetime: e.comment.createdAt.toISOString(),
				title: a(ve)(e.comment.createdAt),
				class: "text-xs text-gray-600 dark:text-gray-400"
			}, i(a(ve)(e.comment.createdAt)), 9, st)], 8, ot),
			e.isEditable ? (r(), b("button", {
				key: 1,
				class: "ac-btn ac-btn-link ac-btn-xs hover:no-underline",
				type: "button",
				onClick: n[0] ||= (e) => o("edit")
			}, i(a(s)("edit")), 1)) : C("", !0)
		]));
	}
}), lt = ["id"], ut = { class: "flex justify-between items-center font-sans" }, dt = {
	key: 0,
	class: "italic mt-4 text-emerald-600 mb-0 text-sm dark:text-emerald-300"
}, ft = /* @__PURE__ */ d({
	name: "CommentItem",
	props: {
		comment: {},
		isFirst: { type: Boolean },
		isFirstLevel: { type: Boolean },
		isLast: { type: Boolean },
		ancestorId: {}
	},
	setup(e) {
		let c = e, { t: u } = A(), d = Q(), f = Y(), _, v = s(Date.now()), y = s(!1), x = s(!1), S = T(() => c.comment.userId === f.user?.sub && v.value - c.comment.createdAt.getTime() < 36e5);
		return E(() => {
			S.value && (_ = setInterval(() => {
				v.value = Date.now(), S.value || clearInterval(_);
			}, 1e3));
		}), t(() => {
			clearInterval(_);
		}), (t, s) => {
			let c = o("comment-item", !0);
			return r(), b("div", {
				id: "awcm-" + e.comment.id,
				class: l([[{ "animated flash": e.comment.isNew }, e.isFirstLevel ? "mb-4" : e.isFirst ? "-mt-4" : "mt-1"], "comment-item target:outline target:outline-green-500 target:outline-2 dark:target:outline-1"]),
				onAnimationend: s[6] ||= (t) => a(d).updateComment(e.comment.id, { isNew: !1 })
			}, [
				m("div", { class: l(["pt-2 px-4 text-base bg-base-200 dark:bg-gray-900", [{
					"rounded-lg": e.isFirstLevel,
					"rounded-b-lg": e.isLast,
					"rounded-t-lg shadow-outline-md": e.isFirst
				}, e.comment.children?.length ? "pb-6" : "pb-3"]]) }, [
					m("header", ut, [g(ct, {
						comment: e.comment,
						"is-editable": S.value,
						"is-editing": y.value,
						onEdit: s[0] ||= (e) => y.value = !y.value
					}, null, 8, [
						"comment",
						"is-editable",
						"is-editing"
					]), g(Ue, {
						comment: e.comment,
						onReply: s[1] ||= (e) => x.value = !x.value
					}, null, 8, ["comment"])]),
					g(Qe, {
						"ancestor-id": e.ancestorId,
						comment: e.comment
					}, null, 8, ["ancestor-id", "comment"]),
					e.comment.status === a(V).Pending ? (r(), b("p", dt, i(a(u)("approve_hint")), 1)) : C("", !0)
				], 2),
				y.value ? (r(), h($, {
					key: 0,
					content: e.comment.content,
					"current-id": e.comment.id,
					status: e.comment.status,
					class: "mt-3",
					"no-version": "",
					onClose: s[2] ||= (e) => y.value = !1,
					onUpdate: s[3] ||= (t) => a(d).updateComment(e.comment.id, { content: t })
				}, null, 8, [
					"content",
					"current-id",
					"status"
				])) : C("", !0),
				x.value && e.isFirstLevel ? (r(), h($, {
					key: 1,
					"ancestor-id": e.ancestorId,
					"parent-id": Number(e.comment.id),
					class: "mt-2 ms-7",
					"no-version": "",
					onClose: s[4] ||= (e) => x.value = !1
				}, null, 8, ["ancestor-id", "parent-id"])) : C("", !0),
				e.comment.children?.length ? (r(!0), b(p, { key: 2 }, n(e.comment.children, (t, n) => (r(), h(c, {
					key: t.id,
					"ancestor-id": e.ancestorId,
					comment: t,
					"is-first": n === 0,
					"is-first-level": !1,
					"is-last": n === e.comment.children.length - 1,
					class: "ms-7"
				}, null, 8, [
					"ancestor-id",
					"comment",
					"is-first",
					"is-last"
				]))), 128)) : C("", !0),
				x.value && !e.isFirstLevel ? (r(), h($, {
					key: 3,
					"ancestor-id": e.ancestorId,
					"parent-id": e.comment.id,
					class: "mt-2 ms-7",
					"no-version": "",
					onClose: s[5] ||= (e) => x.value = !1
				}, null, 8, ["ancestor-id", "parent-id"])) : C("", !0)
			], 42, lt);
		};
	}
}), pt = ["disabled"], mt = {
	key: 0,
	class: "ac-loading ac-loading-xs ac-loading-spinner"
}, ht = {
	key: 1,
	class: "py-8 text-center"
}, gt = /* @__PURE__ */ d({
	name: "CommentSections",
	props: { maxHeight: {} },
	setup(e) {
		let t = e, { t: o } = A(), s = Q(), c = D("MaxHeight", void 0), l = T(() => {
			let e = t.maxHeight ?? c;
			if (e) return {
				maxHeight: typeof e == "number" ? `${e}px` : e,
				overflowY: "auto"
			};
		});
		function d() {
			s.start += 20, s.loadComments();
		}
		return E(() => {
			s.isLoaded || s.loadComments();
		}), (e, t) => a(s).isLoaded ? (r(), b("div", {
			key: 0,
			class: "comments-wrapper",
			style: u(l.value)
		}, [(r(!0), b(p, null, n(Object.values(a(s).comments).reverse(), (e) => (r(), h(ft, {
			key: e.id,
			"ancestor-id": e.id,
			comment: e,
			"parent-id": e.parentId,
			"is-first-level": ""
		}, null, 8, [
			"ancestor-id",
			"comment",
			"parent-id"
		]))), 128)), a(s).hasMore ? (r(), b("button", {
			key: 0,
			disabled: a(s).loadingMore,
			class: "ac-btn h-11 min-h-fit ac-btn-block text-white border-0 bg-green-middle hover:bg-green-middle/75 hover:text-white",
			type: "button",
			onClick: d
		}, [a(s).loadingMore ? (r(), b("span", mt)) : C("", !0), _(" " + i(a(o)("load_more")), 1)], 8, pt)) : C("", !0)], 4)) : (r(), b("div", ht, [...t[0] ||= [m("span", { class: "ac-loading ac-loading-spinner text-base-content" }, null, -1)]]));
	}
}), _t = { class: "awesome-comment" }, vt = {
	key: 0,
	class: "ac-alert ac-alert-error mb-4"
}, yt = { class: "flex justify-between items-center py-2" }, bt = { class: "text-lg font-bold text-base-content my-0" }, xt = {
	key: 0,
	class: "ac-loading ac-loading-spinner"
}, St = {
	key: 1,
	class: "ac-dropdown ac-dropdown-end"
}, Ct = {
	key: 0,
	class: "ac-avatar flex",
	tabindex: "0"
}, wt = { class: "block w-6 h-6 rounded-full" }, Tt = ["alt", "src"], Et = {
	key: 1,
	class: "ac-btn ac-btn-ghost",
	tabindex: "0"
}, Dt = {
	class: "ac-dropdown-content z-10 ac-menu p-2 shadow bg-base-100 rounded-box w-52",
	tabindex: "0"
}, Ot = {
	key: 0,
	class: "border-b border-neutral pb-2 mb-2 pointer-events-none"
}, kt = { class: "text-base-content" }, At = ["disabled"], jt = ["disabled"], Mt = /* @__PURE__ */ d({
	__name: "App",
	setup(e) {
		let t = Q(), { t: n } = A(), o = Y(), l = s(), u = T(() => {
			let e = t.hasMore ? t.total + "+" : t.total;
			if (t.total === 0) return "0";
			let n = new CustomEvent("AwesomeComment:total", {
				bubbles: !0,
				cancelable: !0,
				detail: t.total
			});
			return document.body.dispatchEvent(n), e;
		});
		function d() {
			o.login();
		}
		function f() {
			o.logout({ openUrl: !1 });
		}
		async function h() {
			if (!o.isAwesomeAuth || o.isAuthenticated) return;
			await c();
			let e = l.value;
			if (!e) return;
			e.innerHTML = "";
			let t = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
			await o.renderGoogleButton(e, {
				theme: t ? "filled_black" : "outline",
				size: "medium",
				text: "signin_with",
				shape: "pill"
			});
		}
		return E(() => {
			h();
		}), y(() => o.isAuthenticated, (e) => {
			e || h();
		}), (e, s) => (r(), b("div", _t, [
			a(t).message ? (r(), b("div", vt, [m("p", null, i(a(t).message), 1)])) : C("", !0),
			m("header", yt, [m("h2", bt, i(a(n)("discussion")) + " (" + i(u.value) + ") ", 1), a(o).isLoading ? (r(), b("span", xt)) : a(o).isAuthenticated && a(o).user ? (r(), b("div", St, [a(o).user.picture ? (r(), b("label", Ct, [m("span", wt, [m("img", {
				alt: a(o).user.name || a(o).user.email,
				src: a(o).user.picture,
				class: "w-full h-full block"
			}, null, 8, Tt)])])) : (r(), b("label", Et, i(a(o).user.email), 1)), m("ul", Dt, [a(o).user.picture ? (r(), b("li", Ot, [m("span", kt, i(a(o).user.email), 1)])) : C("", !0), m("li", null, [m("button", {
				disabled: a(o).isLoading,
				class: "border-0 bg-base-100",
				type: "button",
				onClick: f
			}, i(a(n)("logout")), 9, At)])])])) : (r(), b(p, { key: 2 }, [a(o).isAwesomeAuth ? (r(), b("div", {
				key: 0,
				ref_key: "googleButton",
				ref: l,
				class: "g-id-signin"
			}, null, 512)) : (r(), b("button", {
				key: 1,
				disabled: a(o).isLoading,
				class: "ac-btn ac-btn-secondary ac-btn-xs",
				type: "button",
				onClick: d
			}, i(a(n)("login")), 9, jt))], 64))]),
			g($),
			g(gt)
		]));
	}
}), Nt = [], Pt = 0, Ft = null;
function It({ domain: e, clientId: t, locale: n = navigator.language }) {
	let r = v(Mt), i = te(), a = Ft || e && t && x({
		domain: e,
		clientId: t,
		authorizationParams: { redirect_uri: location.origin }
	}), o = ne({
		legacy: !1,
		locale: n,
		fallbackLocale: "en",
		messages: {
			...O(N, "cn"),
			"zh-CN": N.cn
		}
	});
	return a && r.use(a), r.use(i), r.use(o), r;
}
var Lt = {
	postId: "",
	apiUrl: "",
	domain: "",
	clientId: "",
	locale: "",
	awesomeAuth: void 0,
	turnstileSiteKey: "",
	maxHeight: void 0,
	showBrand: void 0,
	showVersion: void 0,
	init(e, { postId: t, apiUrl: n, domain: r, clientId: i, awesomeAuth: a, turnstileSiteKey: o, locale: s = navigator.language, siteId: c, autoFocus: l, maxHeight: u, showBrand: d, showVersion: f } = {}) {
		t ??= this.postId, n ??= this.apiUrl, r ??= this.domain || "", i ??= this.clientId, a ??= this.awesomeAuth, o ??= this.turnstileSiteKey, c ??= this.siteId, u ??= this.maxHeight, d ??= this.showBrand, f ??= this.showVersion, n = ye(n);
		let p = It({
			domain: r,
			clientId: i,
			locale: s
		});
		p.provide("ApiBaseUrl", n), p.provide("postId", t), p.provide("Auth0Domain", r), p.provide("comments", Nt), p.provide("total", Pt), p.provide("awesomeAuth", a), p.provide("TurnstileSiteKey", o), p.provide("siteId", c), p.provide("AutoFocus", l || !1), p.provide("MaxHeight", u), p.provide("ShowBrand", d), p.provide("ShowVersion", f), p.mount(e);
	},
	async preload({ postId: e, apiUrl: t, domain: n, clientId: r, awesomeAuth: i, turnstileSiteKey: a, siteId: o }) {
		if (this.postId = e || "", this.apiUrl = ye(t), this.domain = n || "", this.clientId = r || "", this.turnstileSiteKey = a || "", this.siteId = o || "", n && r && (Ft = x({
			domain: n,
			clientId: r,
			authorizationParams: { redirect_uri: window.location.origin }
		})), !Ft && !i) throw Error("You need at least 1 Auth provider.");
		this.awesomeAuth = i;
		let s = new URLSearchParams();
		s.set("postId", e), o && s.set("siteId", o);
		let c = await fetch(be(this.apiUrl, `/api/comments?${s.toString()}`));
		c.ok || console.log("[Awesome comment] Failed to preload comments.");
		let l = await c.json();
		if (l.data) {
			Nt.push(...l.data), Pt = l.meta?.total || l.data.length;
			let e = new CustomEvent("AwesomeComment:total", {
				bubbles: !0,
				cancelable: !0,
				detail: Pt
			});
			document.body.dispatchEvent(e);
		}
	}
};
//#endregion
export { Lt as default };
