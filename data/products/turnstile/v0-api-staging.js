"use strict";
(function(__c0, __c1) {
	"use strict";
	(function() {
		function Jn(e, r, t, n, a, u, c) {
			try {
				var d = e[u](c),
					f = d.value
			} catch (s) {
				t(s);
				return
			}
			d.done ? r(f) : Promise.resolve(f).then(n, a)
		}

		function jn(e) {
			return function() {
				var r = this,
					t = arguments;
				return new Promise(function(n, a) {
					var u = e.apply(r, t);

					function c(f) {
						Jn(u, n, a, c, d, "next", f)
					}

					function d(f) {
						Jn(u, n, a, c, d, "throw", f)
					}
					c(void 0)
				})
			}
		}

		function te(e, r, t) {
			return r in e ? Object.defineProperty(e, r, {
				value: t,
				enumerable: !0,
				configurable: !0,
				writable: !0
			}) : e[r] = t, e
		}

		function R(e, r) {
			"@swc/helpers - instanceof";
			return r != null && typeof Symbol != "undefined" && r[Symbol.hasInstance] ? !!r[Symbol.hasInstance](e) : e instanceof r
		}

		function Ce(e) {
			for (var r = 1; r < arguments.length; r++) {
				var t = arguments[r] != null ? arguments[r] : {},
					n = Object.keys(t);
				typeof Object.getOwnPropertySymbols == "function" && (n = n.concat(Object.getOwnPropertySymbols(t).filter(function(a) {
					return Object.getOwnPropertyDescriptor(t, a).enumerable
				}))), n.forEach(function(a) {
					te(e, a, t[a])
				})
			}
			return e
		}

		function Ki(e, r) {
			var t = Object.keys(e);
			if (Object.getOwnPropertySymbols) {
				var n = Object.getOwnPropertySymbols(e);
				r && (n = n.filter(function(a) {
					return Object.getOwnPropertyDescriptor(e, a).enumerable
				})), t.push.apply(t, n)
			}
			return t
		}

		function Sr(e, r) {
			return r = r != null ? r : {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Ki(Object(r)).forEach(function(t) {
				Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
			}), e
		}

		function Kn(e) {
			if (Array.isArray(e)) return e
		}

		function zn(e, r) {
			var t = e == null ? null : typeof Symbol != "undefined" && e[Symbol.iterator] || e["@@iterator"];
			if (t != null) {
				var n = [],
					a = !0,
					u = !1,
					c, d;
				try {
					for (t = t.call(e); !(a = (c = t.next()).done) && (n.push(c.value), !(r && n.length === r)); a = !0);
				} catch (f) {
					u = !0, d = f
				} finally {
					try {
						!a && t.return != null && t.return()
					} finally {
						if (u) throw d
					}
				}
				return n
			}
		}

		function Gn() {
			throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
		}

		function Ir(e, r) {
			(r == null || r > e.length) && (r = e.length);
			for (var t = 0, n = new Array(r); t < r; t++) n[t] = e[t];
			return n
		}

		function Qr(e, r) {
			if (e) {
				if (typeof e == "string") return Ir(e, r);
				var t = Object.prototype.toString.call(e).slice(8, -1);
				if (t === "Object" && e.constructor && (t = e.constructor.name), t === "Map" || t === "Set") return Array.from(t);
				if (t === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)) return Ir(e, r)
			}
		}

		function ar(e, r) {
			return Kn(e) || zn(e, r) || Qr(e, r) || Gn()
		}

		function Xn(e) {
			if (Array.isArray(e)) return Ir(e)
		}

		function Yn(e) {
			if (typeof Symbol != "undefined" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e)
		}

		function Qn() {
			throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
		}

		function ne(e) {
			return Xn(e) || Yn(e) || Qr(e) || Qn()
		}

		function $n(e, r) {
			var t, n, a, u = {
					label: 0,
					sent: function() {
						if (a[0] & 1) throw a[1];
						return a[1]
					},
					trys: [],
					ops: []
				},
				c = Object.create((typeof Iterator == "function" ? Iterator : Object).prototype),
				d = Object.defineProperty;
			return d(c, "next", {
				value: f(0)
			}), d(c, "throw", {
				value: f(1)
			}), d(c, "return", {
				value: f(2)
			}), typeof Symbol == "function" && d(c, Symbol.iterator, {
				value: function() {
					return this
				}
			}), c;

			function f(m) {
				return function(T) {
					return s([m, T])
				}
			}

			function s(m) {
				if (t) throw new TypeError("Generator is already executing.");
				for (; c && (c = 0, m[0] && (u = 0)), u;) try {
					if (t = 1, n && (a = m[0] & 2 ? n.return : m[0] ? n.throw || ((a = n.return) && a.call(n), 0) : n.next) && !(a = a.call(n, m[1])).done) return a;
					switch (n = 0, a && (m = [m[0] & 2, a.value]), m[0]) {
						case 0:
						case 1:
							a = m;
							break;
						case 4:
							return u.label++, {
								value: m[1],
								done: !1
							};
						case 5:
							u.label++, n = m[1], m = [0];
							continue;
						case 7:
							m = u.ops.pop(), u.trys.pop();
							continue;
						default:
							if (a = u.trys, !(a = a.length > 0 && a[a.length - 1]) && (m[0] === 6 || m[0] === 2)) {
								u = 0;
								continue
							}
							if (m[0] === 3 && (!a || m[1] > a[0] && m[1] < a[3])) {
								u.label = m[1];
								break
							}
							if (m[0] === 6 && u.label < a[1]) {
								u.label = a[1], a = m;
								break
							}
							if (a && u.label < a[2]) {
								u.label = a[2], u.ops.push(m);
								break
							}
							a[2] && u.ops.pop(), u.trys.pop();
							continue
					}
					m = r.call(e, u)
				} catch (T) {
					m = [6, T], n = 0
				} finally {
					t = a = 0
				}
				if (m[0] & 5) throw m[1];
				return {
					value: m[0] ? m[1] : void 0,
					done: !0
				}
			}
		}

		function U(e) {
			"@swc/helpers - typeof";
			return e && typeof Symbol != "undefined" && e.constructor === Symbol ? "symbol" : typeof e
		}
		var $r = "cf-chl-widget-",
			K = "cloudflare-challenge",
			Zn = ".cf-turnstile",
			ea = ".cf-challenge",
			ra = ".g-recaptcha",
			ta = "cf-turnstile-response",
			na = "g-recaptcha-response",
			ir = 3e4,
			Rr = 180 * 1e3,
			aa = 1e4,
			ia = 8e3,
			oa = 3600 * 1e3,
			Dt = "private-token",
			ua = 300,
			la = 10,
			ca = 200100,
			da = 200500,
			sa = 300020,
			Zr = 300030,
			et = 300031,
			fa = 3,
			pa = 500,
			va = 500,
			ke = "",
			Ft = "_cftscs_",
			ma = 512;
		var de = (function(e) {
				return e.Managed = "managed", e.NonInteractive = "non-interactive", e.Invisible = "invisible", e
			})({}),
			ae = (function(e) {
				return e.Normal = "normal", e.Compact = "compact", e.Invisible = "invisible", e.Flexible = "flexible", e
			})({}),
			rt = (function(e) {
				return e.Auto = "auto", e.Light = "light", e.Dark = "dark", e
			})({}),
			tt = (function(e) {
				return e.Verifying = "verifying", e.VerifyingHavingTroubles = "verifying-having-troubles", e.VerifyingOverrun = "verifying-overrun", e.FailureWoHavingTroubles = "failure-wo-having-troubles", e.FailureHavingTroubles = "failure-having-troubles", e.FailureFeedback = "failure-feedback", e.FailureFeedbackCode = "failure-feedback-code", e.ExpiredNeverRefresh = "expired-never-refresh", e.ExpiredManualRefresh = "expired-manual-refresh", e.TimeoutNeverRefresh = "timeout-never-refresh", e.TimeoutManualRefresh = "timeout-manual-refresh", e.InteractivityRequired = "interactivity-required", e.UnsupportedBrowser = "unsupported-browser", e.TimeCheckCachedWarning = "time-check-cached-warning", e.InvalidDomain = "invalid-domain", e
			})({}),
			nt = (function(e) {
				return e.Never = "never", e.Auto = "auto", e
			})({}),
			or = (function(e) {
				return e.Never = "never", e.Manual = "manual", e.Auto = "auto", e
			})({}),
			wr = (function(e) {
				return e.Never = "never", e.Manual = "manual", e.Auto = "auto", e
			})({}),
			oe = (function(e) {
				return e.Always = "always", e.Execute = "execute", e.InteractionOnly = "interaction-only", e
			})({}),
			Ar = (function(e) {
				return e.Render = "render", e.Execute = "execute", e
			})({}),
			Or = (function(e) {
				return e.Execute = "execute", e
			})({}),
			ie = (function(e) {
				return e.New = "new", e.CrashedRetry = "crashed_retry", e.FailureRetry = "failure_retry", e.StaleExecute = "stale_execute", e.AutoExpire = "auto_expire", e.AutoTimeout = "auto_timeout", e.ManualRefresh = "manual_refresh", e.Api = "api", e.CheckDelays = "check_delays", e.UpgradeReload = "upgrade_reload", e.TimeCheckCachedWarningAux = "time_check_cached_warning_aux", e.JsCookiesMissingAux = "js_cookies_missing_aux", e.RedirectingTextOverrun = "redirecting_text_overrun", e
			})({});
		var Ut = function(r) {
			var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 3;
			return r.length > t ? r.slice(0, t) : r
		};

		function _a(e) {
			if (!e) return "-";
			var r = function(n, a) {
				if (!n || n.tagName === "BODY") return a;
				for (var u = 1, c = n.previousElementSibling; c;) c.tagName === n.tagName && u++, c = c.previousElementSibling;
				var d = Ut(n.tagName.toLowerCase()),
					f = "".concat(d, "[").concat(u, "]");
				return r(n.parentElement, "/".concat(f).concat(a))
			};
			return r(e, "")
		}

		function ba(e) {
			if (!e) return "";
			var r = e.getBoundingClientRect();
			return "".concat(r.top, "|").concat(r.right)
		}
		var zi = {
			button: "b",
			checkbox: "c",
			email: "e",
			hidden: "h",
			number: "n",
			password: "p",
			radio: "r",
			select: "sl",
			submit: "s",
			text: "t",
			textarea: "ta"
		};

		function Gi(e) {
			return R(e, HTMLInputElement) || R(e, HTMLSelectElement) || R(e, HTMLTextAreaElement) || R(e, HTMLButtonElement)
		}

		function Vt(e) {
			return ne(e.querySelectorAll("input, select, textarea, button")).filter(Gi)
		}

		function ga(e) {
			return ne(e.querySelectorAll("a")).filter(function(r) {
				return R(r, HTMLAnchorElement)
			})
		}

		function Ea(e) {
			var r;
			if (!e) return "";
			var t = e.closest("form");
			if (!t) return "nf";
			var n = Vt(t),
				a = n.slice(0, 20).map(function(c) {
					var d;
					return (d = zi[c.type]) !== null && d !== void 0 ? d : "-"
				}).join(""),
				u = ["m:".concat((r = t.getAttribute("method")) !== null && r !== void 0 ? r : ""), "f:".concat(n.length), a].join("|");
			return u
		}
		var Bt = "c",
			qt = "cp",
			Jt = "ct",
			jt = "l",
			Kt = "nl",
			Ht = "n",
			zt = "r",
			Gt = "s",
			Xi = "u",
			Xt = "up",
			Yi = "c",
			Qi = "f",
			Wt = "n",
			$i = "d",
			Zi = "g",
			it = "n",
			eo = "x",
			ro = "p",
			to = "b",
			no = "c",
			ao = "e",
			ot = "n",
			io = "s",
			ur = 20,
			oo = 512,
			ha = 99,
			Ee, uo = (Ee = {}, te(Ee, Bt, [2071475277, 2531075807, 2087764529, 2650702126, 897792407, 1900861264, 193440998, 181887339]), te(Ee, qt, [3710748438, 194507255, 2123698751, 2088097853]), te(Ee, Jt, [3716925445, 1236122734, 1917612522]), te(Ee, jt, [173246534, 1422232710, 2984385681, 2172846769]), te(Ee, Kt, [517084052, 3937470477]), te(Ee, zt, [194507792, 1354128738, 1385023551]), te(Ee, Gt, [2172845875, 2984384787, 2901189036, 3027005952, 2088000679]), te(Ee, Xt, [1759493702, 1322218894]), Ee);

		function Ue(e) {
			var r;
			return (r = uo[e]) !== null && r !== void 0 ? r : []
		}

		function ue(e) {
			return (e != null ? e : "").slice(0, oo).toLowerCase()
		}

		function Be(e) {
			return Yt(e)
		}

		function lo(e) {
			for (var r = [], t = "", n = 0; n < e.length; n++) {
				var a = e.charCodeAt(n),
					u = a >= 97 && a <= 122 || a >= 48 && a <= 57;
				if (u) {
					t += e.charAt(n);
					continue
				}
				t.length > 0 && (r.push(t), t = "")
			}
			t.length > 0 && r.push(t);
			for (var c = new Set, d = 0; d < r.length; d++) c.add(Be(r[d])), d + 1 < r.length && c.add(Be("".concat(r[d], " ").concat(r[d + 1])));
			return c
		}

		function Ve(e, r) {
			return r.some(function(t) {
				return e.has(t)
			})
		}

		function at(e) {
			return e > ha ? "".concat(ha, "+") : String(e)
		}

		function ut(e) {
			if (R(e, HTMLSelectElement)) return "sl";
			if (R(e, HTMLTextAreaElement)) return "ta";
			if (R(e, HTMLButtonElement)) {
				var r = Be(e.type);
				return r === 2139762449 ? "s" : r === 194507792 ? "rs" : "b"
			}
			switch (Be(e.type)) {
				case 1516724467:
					return "b";
				case 2071469654:
					return "c";
				case 165454089:
					return "e";
				case 2087597251:
					return "f";
				case 1576159471:
					return "h";
				case 1682699846:
					return "n";
				case 1569157018:
					return "p";
				case 194663892:
					return "r";
				case 2158674347:
					return "se";
				case 2139762449:
					return "s";
				case 193421944:
					return "tel";
				case 193422222:
					return "u";
				default:
					return "t"
			}
		}

		function co(e) {
			var r = e.getAttribute("action");
			if (r === null || r === "") return ao;
			try {
				return new URL(r, window.location.href).origin === window.location.origin ? io : no
			} catch (t) {
				return to
			}
		}

		function so(e) {
			var r = e.getAttribute("method"),
				t = ue(r === null || r === "" ? "get" : r),
				n = Be(t);
			return n === 193411891 ? Zi : n === 2088097853 ? ro : n === 1125889741 ? $i : eo
		}

		function Ta(e) {
			if (e === null || e === "") return "";
			try {
				return new URL(e, window.location.href).pathname
			} catch (r) {
				return ""
			}
		}

		function xa(e) {
			var r = [],
				t = !0,
				n = !1,
				a = void 0;
			try {
				for (var u = e.attributes[Symbol.iterator](), c; !(t = (c = u.next()).done); t = !0) {
					var d = c.value;
					[2203664931, 2087944093, 2087876002, 5861160, 247325877, 3566271494].indexOf(Be(d.name)) !== -1 && r.push(ue(d.value))
				}
			} catch (f) {
				n = !0, a = f
			} finally {
				try {
					!t && u.return != null && u.return()
				} finally {
					if (n) throw a
				}
			}
			return R(e, HTMLButtonElement) ? r.push(ue(e.value), ue(e.textContent)) : R(e, HTMLInputElement) && [1516724467, 2139762449].indexOf(Be(e.type)) !== -1 && r.push(ue(e.value)), r
		}

		function fo(e, r) {
			var t = [],
				n = Ta(e.getAttribute("action"));
			t.push(ue(e.getAttribute("id")), ue(e.getAttribute("class")), ue(e.getAttribute("name")), ue(n));
			var a = !0,
				u = !1,
				c = void 0;
			try {
				for (var d = r.slice(0, ur)[Symbol.iterator](), f; !(a = (f = d.next()).done); a = !0) {
					var s = f.value,
						m;
					(m = t).push.apply(m, ne(xa(s)))
				}
			} catch (S) {
				u = !0, c = S
			} finally {
				try {
					!a && d.return != null && d.return()
				} finally {
					if (u) throw c
				}
			}
			var T = !0,
				I = !1,
				A = void 0;
			try {
				for (var _ = ne(e.querySelectorAll("label")).slice(0, ur)[Symbol.iterator](), O; !(T = (O = _.next()).done); T = !0) {
					var P = O.value;
					t.push(ue(P.textContent))
				}
			} catch (S) {
				I = !0, A = S
			} finally {
				try {
					!T && _.return != null && _.return()
				} finally {
					if (I) throw A
				}
			}
			return t.join(" ")
		}

		function po(e, r, t) {
			var n = [];
			n.push(ue(e.getAttribute("id")), ue(e.getAttribute("class")));
			var a = !0,
				u = !1,
				c = void 0;
			try {
				for (var d = r.slice(0, ur)[Symbol.iterator](), f; !(a = (f = d.next()).done); a = !0) {
					var s = f.value,
						m;
					(m = n).push.apply(m, ne(xa(s)))
				}
			} catch (k) {
				u = !0, c = k
			} finally {
				try {
					!a && d.return != null && d.return()
				} finally {
					if (u) throw c
				}
			}
			var T = !0,
				I = !1,
				A = void 0;
			try {
				for (var _ = t.slice(0, ur)[Symbol.iterator](), O; !(T = (O = _.next()).done); T = !0) {
					var P = O.value,
						S = Ta(P.getAttribute("href"));
					n.push(ue(P.textContent), ue(S))
				}
			} catch (k) {
				I = !0, A = k
			} finally {
				try {
					!T && _.return != null && _.return()
				} finally {
					if (I) throw A
				}
			}
			return n.join(" ")
		}

		function Sa(e, r) {
			var t = !1,
				n = !1,
				a = !1,
				u = 0,
				c = !0,
				d = !1,
				f = void 0;
			try {
				for (var s = e[Symbol.iterator](), m; !(c = (m = s.next()).done); c = !0) {
					var T = m.value;
					if (R(T, HTMLTextAreaElement)) {
						a = !0;
						continue
					}
					if (R(T, HTMLInputElement)) {
						var I = Be(T.type);
						I === 165454089 ? t = !0 : I === 2087597251 ? n = !0 : I === 1569157018 && u++
					}
				}
			} catch (S) {
				d = !0, f = S
			} finally {
				try {
					!c && s.return != null && s.return()
				} finally {
					if (d) throw f
				}
			}
			var A = u > 0,
				_ = lo(r),
				O = Ve(_, Ue(jt)),
				P = Ve(_, Ue(zt));
			return P && !O && (t || A) ? zt : A && u <= 1 && O ? jt : A && (u > 1 || Ve(_, Ue(Gt))) ? Gt : Ve(_, Ue(Bt)) ? Bt : n || Ve(_, Ue(Xt)) ? Xt : a && Ve(_, Ue(qt)) ? qt : Ve(_, Ue(Jt)) ? Jt : t && Ve(_, Ue(Kt)) ? Kt : Xi
		}

		function Cr(e, r, t, n, a, u, c, d) {
			return [e, r, t, at(n), at(a), at(u), at(c), d].join("|")
		}

		function ya(e, r) {
			return r.filter(function(t) {
				return e.contains(t)
			})
		}

		function vo(e, r, t) {
			var n = r.filter(function(c) {
					return R(c, HTMLInputElement) && c.type === "hidden"
				}).length,
				a = r.filter(function(c) {
					return R(c, HTMLButtonElement) || ut(c) === "s"
				}).length,
				u = r.slice(0, ur).map(ut).join(",");
			return {
				pac: Sa(r, po(e, r, t)),
				pad: Cr(Yi, it, ot, r.length, n, a, t.length, u)
			}
		}

		function Ia(e) {
			if (!e) return {
				pac: Ht,
				pad: Cr(Wt, it, ot, 0, 0, 0, 0, "")
			};
			var r = e.closest("form");
			if (!r) {
				for (var t = [], n = e.parentElement, a = 0; n && n !== document.body && a < 5; n = n.parentElement, a++) t.push(n);
				if (t.length === 0) return {
					pac: Ht,
					pad: Cr(Wt, it, ot, 0, 0, 0, 0, "")
				};
				var u = t[t.length - 1],
					c = Vt(u).filter(function(C) {
						return !e.contains(C)
					}),
					d = ga(u).filter(function(C) {
						return !e.contains(C)
					}),
					f = null,
					s = !0,
					m = !1,
					T = void 0;
				try {
					for (var I = t[Symbol.iterator](), A; !(s = (A = I.next()).done); s = !0) {
						var _ = A.value,
							O = ya(_, c),
							P = ya(_, d);
						if (O.length > 0 || P.length > 0) {
							f = vo(_, O, P);
							break
						}
					}
				} catch (C) {
					m = !0, T = C
				} finally {
					try {
						!s && I.return != null && I.return()
					} finally {
						if (m) throw T
					}
				}
				return f !== null ? f : {
					pac: Ht,
					pad: Cr(Wt, it, ot, 0, 0, 0, 0, "")
				}
			}
			var S = Vt(r),
				k = S.filter(function(C) {
					return R(C, HTMLInputElement) && C.type === "hidden"
				}).length,
				N = S.filter(function(C) {
					return R(C, HTMLButtonElement) || ut(C) === "s"
				}).length,
				G = ga(r).length,
				F = S.slice(0, ur).map(ut).join(",");
			return {
				pac: Sa(S, fo(r, S)),
				pad: Cr(Qi, so(r), co(r), S.length, k, N, G, F)
			}
		}

		function mo(e) {
			return R(e, Element) ? e : e.parentElement
		}

		function go(e) {
			return "querySelectorAll" in e
		}

		function Ra(e, r) {
			var t, n = r == null ? void 0 : r.shouldIgnoreElement;
			if (n !== void 0) {
				var a = R(e, Element) ? [e] : [];
				(t = a).push.apply(t, ne(e.querySelectorAll("*")));
				var u = new Set,
					c, d = !0,
					f = !1,
					s = void 0;
				try {
					for (var m = a[Symbol.iterator](), T; !(d = (T = m.next()).done); d = !0) {
						var I = T.value;
						if (c !== void 0) {
							if (c.contains(I)) {
								u.add(I);
								continue
							}
							c = void 0
						}
						n(I) && (u.add(I), c = I)
					}
				} catch (A) {
					f = !0, s = A
				} finally {
					try {
						!d && m.return != null && m.return()
					} finally {
						if (f) throw s
					}
				}
				return u
			}
		}

		function wa(e, r) {
			var t = mo(e);
			return t === null || r === void 0 ? !1 : r.has(t)
		}

		function Aa(e, r) {
			var t = Ra(e, r);
			return ne(e.querySelectorAll("*")).filter(function(n) {
				return !wa(n, t)
			}).length
		}

		function Oa(e, r, t, n) {
			for (var a = "", u = go(e) ? Ra(e, n) : void 0, c = document.createNodeIterator(e, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT), d = c.nextNode(); d !== null && a.length < t;) {
				if (!wa(d, u)) {
					for (var f = 0, s = d; s !== null && s !== e;) f++, s = s.parentNode;
					if (f <= r)
						if (R(d, Element)) {
							var m = d;
							a += Ut(m.tagName.toLowerCase());
							var T = !0,
								I = !1,
								A = void 0;
							try {
								for (var _ = m.attributes[Symbol.iterator](), O; !(T = (O = _.next()).done); T = !0) {
									var P = O.value,
										S;
									(n == null || (S = n.shouldIgnoreAttribute) === null || S === void 0 ? void 0 : S.call(n, m, P)) !== !0 && (a += "_".concat(Ut(P.name, 2)))
								}
							} catch (k) {
								I = !0, A = k
							} finally {
								try {
									!T && _.return != null && _.return()
								} finally {
									if (I) throw A
								}
							}
							a += ">"
						} else d.nodeType === Node.TEXT_NODE && (a += "-t")
				}
				d = c.nextNode()
			}
			return a.slice(0, t)
		}

		function Yt(e) {
			if (typeof e != "string") throw new TypeError("djb2: expected string, got ".concat(typeof e == "undefined" ? "undefined" : U(e)));
			for (var r = 5381, t = 0; t < e.length; t++) {
				var n = e.charCodeAt(t);
				r = r * 33 ^ n
			}
			return r >>> 0
		}

		function Ye(e) {
			return Ye = Object.setPrototypeOf ? Object.getPrototypeOf : function(t) {
				return t.__proto__ || Object.getPrototypeOf(t)
			}, Ye(e)
		}

		function kr() {
			try {
				var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
			} catch (r) {}
			return (kr = function() {
				return !!e
			})()
		}

		function Ca(e) {
			if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
			return e
		}

		function ka(e, r) {
			return r && (U(r) === "object" || typeof r == "function") ? r : Ca(e)
		}

		function La(e, r, t) {
			return r = Ye(r), ka(e, kr() ? Reflect.construct(r, t || [], Ye(e).constructor) : r.apply(e, t))
		}

		function Ma(e, r) {
			if (!R(e, r)) throw new TypeError("Cannot call a class as a function")
		}

		function qe(e, r) {
			return qe = Object.setPrototypeOf || function(n, a) {
				return n.__proto__ = a, n
			}, qe(e, r)
		}

		function Na(e, r) {
			if (typeof r != "function" && r !== null) throw new TypeError("Super expression must either be null or a function");
			e.prototype = Object.create(r && r.prototype, {
				constructor: {
					value: e,
					writable: !0,
					configurable: !0
				}
			}), r && qe(e, r)
		}

		function Lr(e, r, t) {
			return kr() ? Lr = Reflect.construct : Lr = function(a, u, c) {
				var d = [null];
				d.push.apply(d, u);
				var f = Function.bind.apply(a, d),
					s = new f;
				return c && qe(s, c.prototype), s
			}, Lr.apply(null, arguments)
		}

		function Pa(e) {
			return Function.toString.call(e).indexOf("[native code]") !== -1
		}

		function lt(e) {
			var r = typeof Map == "function" ? new Map : void 0;
			return lt = function(n) {
				if (n === null || !Pa(n)) return n;
				if (typeof n != "function") throw new TypeError("Super expression must either be null or a function");
				if (typeof r != "undefined") {
					if (r.has(n)) return r.get(n);
					r.set(n, a)
				}

				function a() {
					return Lr(n, arguments, Ye(this).constructor)
				}
				return a.prototype = Object.create(n.prototype, {
					constructor: {
						value: a,
						enumerable: !1,
						writable: !0,
						configurable: !0
					}
				}), qe(a, n)
			}, lt(e)
		}
		var Da = (function(e) {
			"use strict";
			Na(r, e);

			function r(t, n) {
				Ma(this, r);
				var a;
				return a = La(this, r, [t]), te(a, "code", void 0), a.name = "TurnstileError", a.code = n, a
			}
			return r
		})(lt(Error));
		var ho = RegExp("^https:\\/\\/(?:challenges(?:\\.fed)?\\.cloudflare\\.com|challenges\\.cloudflare-cn\\.com)\\/turnstile\\/v0(?:\\/.*)?\\/api\\.js", "u"),
			Kl = RegExp("\\/turnstile\\/v0(?:\\/.*)?\\/api\\.js", "u");

		function x(e, r) {
			var t = "[Cloudflare Turnstile] ".concat(e, ".");
			throw new Da(t, r)
		}

		function w(e) {
			console.warn("[Cloudflare Turnstile] ".concat(e))
		}

		function Fa(e, r) {
			try {
				return r()
			} catch (t) {
				try {
					w("Uncaught error in ".concat(e, ": ").concat(String(t)))
				} catch (n) {}
				return
			}
		}

		function Le(e, r) {
			if (r !== void 0) return function() {
				for (var t = arguments.length, n = new Array(t), a = 0; a < t; a++) n[a] = arguments[a];
				Fa(e, function() {
					r.apply(void 0, ne(n))
				})
			}
		}

		function Qt(e) {
			if (e !== void 0) return function(r) {
				return Fa("error-callback", function() {
					return e(r)
				}) === !0
			}
		}

		function Mr(e) {
			return e.startsWith($r) ? e.slice($r.length) : null
		}

		function Q(e) {
			return "".concat($r).concat(e)
		}

		function lr(e, r) {
			var t = !0,
				n = !1,
				a = void 0;
			try {
				for (var u = Object.getOwnPropertySymbols(e)[Symbol.iterator](), c; !(t = (c = u.next()).done); t = !0) {
					var d = c.value,
						f = Object.getOwnPropertyDescriptor(e, d),
						s = f === void 0 ? void 0 : Reflect.get(f, "value");
					if (r(s)) return s
				}
			} catch (m) {
				n = !0, a = m
			} finally {
				try {
					!t && u.return != null && u.return()
				} finally {
					if (n) throw a
				}
			}
		}

		function Nr() {
			var e = ho,
				r = document.currentScript;
			if (R(r, HTMLScriptElement) && e.test(r.src)) return r;
			var t = document.querySelectorAll("script"),
				n = !0,
				a = !1,
				u = void 0;
			try {
				for (var c = t[Symbol.iterator](), d; !(n = (d = c.next()).done); n = !0) {
					var f = d.value;
					if (R(f, HTMLScriptElement) && e.test(f.src)) return f
				}
			} catch (s) {
				a = !0, u = s
			} finally {
				try {
					!n && c.return != null && c.return()
				} finally {
					if (a) throw u
				}
			}
		}

		function Ha() {
			var e = Nr();
			e === void 0 && x("Could not find Turnstile valid script tag, some features may not be available", 43777);
			var r = e.src,
				t;
			try {
				t = new URL(r)
			} catch (u) {
				x("Could not parse Turnstile script tag URL", 43777)
			}
			var n = {
				loadedAsync: !1,
				params: new URLSearchParams,
				src: r,
				url: t
			};
			(e.async || e.defer) && (n.loadedAsync = !0);
			var a = r.split("?");
			return a.length > 1 && (n.params = new URLSearchParams(a[1])), n
		}

		function $() {
			return Date.now()
		}

		function ct(e) {
			e != null && e.iframeHost && e.iframeHost.remove()
		}
		var Pr = 1,
			Dr = 2,
			Me = 0,
			Qe = 1,
			cr = 2,
			Je = 0,
			dr = 1,
			je = 2,
			Wa = Symbol();

		function dt(e, r) {
			Object.defineProperty(e, Wa, {
				configurable: !0,
				enumerable: !1,
				value: r
			})
		}

		function Ua(e, r) {
			var t = Object.getOwnPropertyDescriptor(e, Wa),
				n = t === void 0 ? void 0 : Reflect.get(t, "value");
			return r(n) ? n : lr(e, r)
		}

		function yo(e) {
			return Array.isArray(e) && e.length === 3 && (typeof e[0] == "string" || e[0] === void 0) && (typeof e[1] == "boolean" || e[1] === void 0) && typeof e[2] == "boolean"
		}

		function _o(e) {
			return Array.isArray(e) && e.length === 3 && (typeof e[0] == "string" || e[0] === void 0) && (e[1] === Pr || e[1] === Dr || e[1] === void 0) && typeof e[2] == "boolean"
		}

		function sr(e) {
			var r = Ua(e, yo);
			if (r !== void 0) return dt(e, r), r;
			var t = [void 0, void 0, !1];
			return dt(e, t), t
		}

		function fr(e) {
			var r = Ua(e, _o);
			if (r !== void 0) return dt(e, r), r;
			var t = [void 0, void 0, !1];
			return dt(e, t), t
		}

		function Fr(e, r) {
			var t = fr(e),
				n = t[Je];
			return t[je] && n !== void 0 && n !== "" ? n : r
		}
		var Va = (function(e) {
			return e.Failure = "failure", e.Verifying = "verifying", e.Overrunning = "overrunning", e.TimeCheckCachedWarning = "timecheckcachedwarning", e.UnsupportedBrowser = "unsupportedbrowser", e.InvalidDomain = "invaliddomain", e.InvalidSitekey = "invalidsitekey", e.Custom = "custom", e
		})({});
		var st = ".";

		function pe(e, r) {
			return r.kills === void 0 ? !1 : "".concat(st).concat(r.kills).concat(st).includes("".concat(st).concat(e).concat(st))
		}

		function pr(e) {
			try {
				return new URL(e, window.location.href).origin
			} catch (r) {
				return
			}
		}

		function $t(e, r, t) {
			if (t === void 0 || t === "") {
				if (0) var n;
				return
			}
			e == null || e.postMessage(r, t)
		}

		function ve(e, r, t) {
			$t(e.contentWindow, r, t)
		}
		var Ba = 16,
			bo = 1,
			qa = 0,
			Ja = 1,
			ja = 2,
			Ka = 3,
			za = 4,
			Ga = 5,
			Xa = 6,
			Ya = 7;

		function Eo(e, r) {
			try {
				var t = new Error().stack;
				return typeof t != "string" ? void 0 : [e, Math.max(0, Math.floor($() - r)), t, bo]
			} catch (n) {
				return
			}
		}

		function Ne(e, r) {
			return Eo(e, r.turnstileLoadInitTimeTsMs)
		}

		function Qa(e) {
			return e[3] === void 0 ? [e[0], e[1], e[2]] : [e[0], e[1], e[2], e[3]]
		}

		function vr(e) {
			var r;
			return (r = e == null ? void 0 : e.slice(-Ba).map(Qa)) !== null && r !== void 0 ? r : []
		}

		function Hr(e, r) {
			if (!r) return !1;
			if (e.length > 0) {
				var t = e[e.length - 1];
				if (t[0] === r[0] && t[2] === r[2]) {
					var n, a, u = ((n = t[3]) !== null && n !== void 0 ? n : 1) + ((a = r[3]) !== null && a !== void 0 ? a : 1);
					return u === t[3] ? !1 : (t[3] = u, !0)
				}
			}
			for (e.push(Qa(r)); e.length > Ba;) e.shift();
			return !0
		}

		function ft(e) {
			return pe("gcs", e)
		}

		function Wr(e, r) {
			return ft(e) ? !1 : Hr(e.gcs, r)
		}

		function To(e) {
			var r = vr(e.gcs);
			return r.length > 0 ? r : void 0
		}

		function Ur(e) {
			if (!ft(e)) return To(e)
		}

		function pt(e, r) {
			if (r.isInitialized) {
				var t = Ur(r);
				if (t) {
					var n = r.shadow.querySelector("#".concat(Q(e)));
					n && ve(n, {
						cs: t,
						event: "gcs",
						source: K,
						widgetId: e
					}, r.iframeOrigin)
				}
			}
		}

		function Ke(e, r, t) {
			var n = Wr(r, t);
			return n && pt(e, r), n
		}
		var ei = 12,
			xo = "fivs",
			So = "tf",
			$a = "...";

		function ht(e) {
			return e.iframeHost ? e.iframeHost : e.shadow.host === e.wrapper ? e.wrapper : x("Turnstile Initialization Error", 3606)
		}

		function Io(e) {
			return R(e.iframeHost, HTMLDivElement) && e.iframeHost !== e.wrapper
		}

		function rn(e) {
			return pe(xo, e)
		}

		function mt(e) {
			if (Io(e)) {
				var r = e.iframeHost,
					t = e.mode === de.Invisible && !rn(e) ? document.body : e.wrapper;
				r.parentNode !== t && t.appendChild(r)
			}
		}

		function ri(e) {
			var r = e.getBoundingClientRect();
			return {
				h: Math.round(r.height),
				w: Math.round(r.width),
				x: Math.round(r.left),
				y: Math.round(r.top)
			}
		}

		function tn(e) {
			return e.w > 0 && e.h > 0 && e.x + e.w > 0 && e.y + e.h > 0 && e.x < window.innerWidth && e.y < window.innerHeight
		}

		function Ro(e) {
			return e.isConnected ? tn(ri(e)) : !1
		}

		function ti(e) {
			var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 80;
			return e.length <= r ? e : "".concat(e.slice(0, r - $a.length)).concat($a)
		}

		function nn(e, r) {
			return e ? e === r.wrapper ? "wrapper" : e === r.iframeHost ? "iframe-host" : e === r.iframe ? "iframe" : e === document.body ? "body" : e === document.documentElement ? "document-element" : e === r.wrapper.parentElement ? "wrapper-parent" : e.contains(r.wrapper) || e.contains(r.iframeHost) ? "ancestor" : "other" : null
		}

		function Za(e) {
			var r = [];
			e.style.display === "none" && r.push("dn"), (e.style.visibility === "hidden" || e.style.visibility === "collapse") && r.push(e.style.visibility === "hidden" ? "vh" : "vc");
			var t = Number(e.style.opacity);
			return Number.isFinite(t) && t <= .01 && r.push("op"), e.style.contentVisibility === "hidden" && r.push("cv"), r
		}

		function wo(e) {
			var r = [];
			return e.connected || r.push("dt"), (e.rect.w === 0 || e.rect.h === 0) && r.push("zs"), r
		}

		function Ao(e) {
			if (e === "" || e === "none") return null;
			var r;
			try {
				r = new DOMMatrixReadOnly(e)
			} catch (t) {
				return null
			}
			return r.a === 1 && r.b === 0 && r.c === 0 && r.d === 1 ? [r.e, r.f] : null
		}

		function Oo(e, r, t) {
			for (var n = e, a = 0; n && a < ei;) {
				var u = vt(n, r, t),
					c = Ao(u.style.transform);
				if (c && u.rect.w > 0 && u.rect.h > 0 && !u.inViewport && tn(Sr(Ce({}, u.rect), {
						x: u.rect.x - c[0],
						y: u.rect.y - c[1]
					}))) return gt(u, [So]);
				n = n.parentElement, a += 1
			}
			return null
		}

		function ni(e, r) {
			var t, n = ri(e),
				a = window.getComputedStyle(e);
			return {
				connected: e.isConnected,
				element: (t = nn(e, r)) !== null && t !== void 0 ? t : "unknown",
				inViewport: e.isConnected && tn(n),
				rect: n,
				style: {
					contentVisibility: a.contentVisibility,
					display: a.display,
					opacity: a.opacity,
					position: a.position,
					transform: ti(a.transform),
					visibility: a.visibility
				}
			}
		}

		function ai(e, r) {
			var t, n = window.getComputedStyle(e);
			return {
				connected: e.isConnected,
				element: (t = nn(e, r)) !== null && t !== void 0 ? t : "unknown",
				inViewport: !1,
				rect: {
					h: 0,
					w: 0,
					x: 0,
					y: 0
				},
				style: {
					contentVisibility: n.contentVisibility,
					display: n.display,
					opacity: n.opacity,
					position: n.position,
					transform: ti(n.transform),
					visibility: n.visibility
				}
			}
		}

		function vt(e, r, t) {
			var n = t.get(e);
			if (n) return n;
			var a = ni(e, r);
			return t.set(e, a), a
		}

		function gt(e, r) {
			return r.length === 0 ? null : {
				element: oi(e.element),
				reasons: r
			}
		}

		function ii(e, r, t, n) {
			var a = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : !1,
				u = Za(r);
			if (r.connected || u.push("dt"), u.length > 0) return gt(r, u);
			for (var c = e.parentElement, d = 0; c && d < ei;) {
				var f = n == null ? void 0 : n.get(c);
				f || (f = a ? ai(c, t) : ni(c, t), n == null || n.set(c, f));
				var s = Za(f);
				if (s.length > 0) return gt(f, s);
				c = c.parentElement, d += 1
			}
			return null
		}

		function Zt(e, r, t, n) {
			var a = ii(e, r, t, n);
			if (a) return a;
			if (!r.inViewport) {
				var u = Oo(e, t, n);
				if (u) return u
			}
			return gt(r, wo(r))
		}

		function Co(e) {
			return e.mode === de.Invisible ? {
				expectedHidden: !0,
				reason: "mi"
			} : e.params.appearance === oe.InteractionOnly ? {
				expectedHidden: !0,
				reason: "ai"
			} : e.params.appearance === oe.Execute && !e.isExecuting ? {
				expectedHidden: !0,
				reason: "ae"
			} : {
				expectedHidden: !1,
				reason: null
			}
		}

		function ko(e, r) {
			return r === e.wrapper ? "wrapper" : r.isConnected ? r.parentElement === e.wrapper ? "wrapper" : r.parentElement === document.body ? "body" : "other" : "detached"
		}

		function oi(e) {
			switch (e) {
				case null:
					return "u";
				case "ancestor":
					return "a";
				case "body":
					return "b";
				case "detached":
					return "d";
				case "document-element":
					return "r";
				case "iframe":
					return "i";
				case "iframe-host":
					return "h";
				case "other":
					return "o";
				case "wrapper":
					return "w";
				case "wrapper-parent":
					return "p";
				default:
					return "u"
			}
		}

		function Lo(e) {
			switch (e) {
				case "body":
					return "b";
				case "detached":
					return "d";
				case "other":
					return "o";
				case "wrapper":
					return "w";
				default:
					return "u"
			}
		}

		function en(e, r) {
			if (!r) return null;
			var t;
			switch (e) {
				case "iframe":
					t = "i";
					break;
				case "iframeHost":
					t = "h";
					break;
				case "wrapper":
					t = "w";
					break;
				default:
					t = "u";
					break
			}
			return "".concat(t, ":").concat(r.element, ":").concat(r.reasons.join("."))
		}

		function ui(e, r) {
			var t, n, a = ht(e),
				u = {
					iframe: r,
					iframeHost: a,
					wrapper: e.wrapper
				},
				c = Co(e),
				d = ko(e, a),
				f = nn(a.parentElement, u),
				s = {
					height: window.innerHeight,
					visibilityState: document.visibilityState,
					width: window.innerWidth
				};
			if (c.expectedHidden) {
				var m, T;
				return {
					appearance: (m = e.params.appearance) !== null && m !== void 0 ? m : oe.Always,
					expectedHidden: !0,
					expectedHiddenReason: c.reason,
					hostParent: f,
					isExecuting: e.isExecuting,
					mode: (T = e.mode) !== null && T !== void 0 ? T : null,
					mount: d,
					reasons: [],
					unexpectedHidden: !1,
					viewport: s
				}
			}
			var I = new Map,
				A = vt(e.wrapper, u, I),
				_ = vt(a, u, I),
				O = vt(r, u, I),
				P = Zt(e.wrapper, A, u, I),
				S = Zt(a, _, u, I),
				k = Zt(r, O, u, I),
				N = [d === "wrapper" ? null : "m:".concat(Lo(d), ":").concat(oi(f)), en("wrapper", P), en("iframeHost", S), en("iframe", k)].filter(function(G) {
					return G !== null
				});
			return {
				appearance: (t = e.params.appearance) !== null && t !== void 0 ? t : oe.Always,
				expectedHidden: !1,
				expectedHiddenReason: null,
				hostParent: f,
				isExecuting: e.isExecuting,
				mode: (n = e.mode) !== null && n !== void 0 ? n : null,
				mount: d,
				reasons: ne(new Set(N)),
				unexpectedHidden: N.length > 0,
				viewport: s
			}
		}

		function Mo(e, r) {
			var t = ht(e);
			if (t.parentElement === document.body) return !1;
			if (!Ro(r)) return !0;
			var n = {
					iframe: r,
					iframeHost: t,
					wrapper: e.wrapper
				},
				a = new Map,
				u = ai(t, n);
			return a.set(t, u), ii(t, u, n, a, !0) !== null
		}

		function li(e, r) {
			if (e.mode !== de.Invisible || rn(e)) {
				mt(e);
				return
			}
			Mo(e, r) && mt(e)
		}

		function No(e) {
			e.style.width = "1px", e.style.height = "1px", e.style.opacity = "0.01", e.style.position = "fixed", e.style.left = "0", e.style.top = "0", e.style.visibility = "visible", e.style.pointerEvents = "none", e.style.zIndex = "-1", e.setAttribute("tabindex", "-1"), e.setAttribute("aria-hidden", "true")
		}

		function Po(e) {
			e.style.width = "0", e.style.height = "0", e.style.opacity = "", e.style.position = "absolute", e.style.left = "", e.style.top = "", e.style.visibility = "hidden", e.style.pointerEvents = "", e.style.zIndex = "", e.setAttribute("tabindex", "-1"), e.setAttribute("aria-hidden", "true")
		}

		function an(e, r) {
			if (r.mode === void 0 || rn(r)) {
				Po(e);
				return
			}
			No(e)
		}

		function z(e, r) {
			return e.indexOf(r) !== -1
		}
		var Do = ["bg-bg", "da-dk", "de-de", "el-gr", "ja-jp", "ms-my", "ru-ru", "sk-sk", "sl-si", "sr-ba", "sw-ke", "tl-ph", "uk-ua"],
			Fo = ["ar-eg", "es-es", "cs-cz", "fa-ir", "fr-fr", "hr-hr", "hu-hu", "id-id", "it-it", "lv-lv", "nb-no", "nl-nl", "pl-pl", "pt-br", "th-th", "tr-tr", "ro-ro"],
			ci = "https://challenges.cloudflare.com",
			di = [ci, "https://challenges.fed.cloudflare.com", "https://challenges.cloudflare-cn.com", "https://challenges-staging.cloudflare.com"];

		function yt(e, r, t) {
			var n, a = ci,
				u = (n = t == null ? void 0 : t.origin) !== null && n !== void 0 ? n : a;
			if (r) {
				var c;
				return (c = e["base-url"]) !== null && c !== void 0 ? c : u
			}
			return u
		}

		function on(e, r, t, n, a, u, c, d, f, s) {
			var m = yt(t, a, d),
				T = s !== void 0 && s !== "" ? s : u,
				I = T !== void 0 && T !== "" ? "h/".concat(encodeURIComponent(T), "/") : "",
				A = f !== void 0 && f !== "" ? "&".concat(f) : "",
				_ = t["feedback-enabled"] === !1 ? "fbD" : "fbE",
				O = t.chlPageOfflabel === !0 ? "&offlabel=true" : "";
			return "".concat(m, "/cdn-cgi/challenge-platform/").concat(I, "turnstile/f/av0/rch").concat(n, "/").concat(e, "/").concat(r, "/").concat(t.theme, "/").concat(_, "/").concat(c, "/").concat(t.size, "?lang=").concat(t.language).concat(O).concat(A)
		}
		var un = function(r) {
				var t, n, a, u, c = window.innerWidth < 400,
					d = r.state !== tt.FailureFeedbackCode && (r.state === tt.FailureFeedback || r.state === tt.FailureHavingTroubles || r.errorCode === void 0 || r.errorCode === 0),
					f = z(Do, (t = (a = r.displayLanguage) === null || a === void 0 ? void 0 : a.toLowerCase()) !== null && t !== void 0 ? t : "nonexistent"),
					s = z(Fo, (n = (u = r.displayLanguage) === null || u === void 0 ? void 0 : u.toLowerCase()) !== null && n !== void 0 ? n : "nonexistent");
				return c ? Ho({
					isModeratelyVerbose: s,
					isSmallerFeedback: d,
					isVerboseLanguage: f
				}) : d && f ? "680px" : d && s ? "670px" : d ? "650px" : f ? "690px" : "680px"
			},
			Ho = function(r) {
				var t = r.isVerboseLanguage,
					n = r.isSmallerFeedback,
					a = r.isModeratelyVerbose;
				return n && t ? "660px" : n && a ? "620px" : n ? "600px" : t ? "770px" : a ? "740px" : "730px"
			};
		var Wo = 5e3,
			Uo = "auto-troubleshoot-click";

		function Vo(e, r) {
			var t = yt(e.params, !1, r),
				n = Fr(e, "b"),
				a = n === void 0 ? "" : "h/".concat(encodeURIComponent(n), "/");
			return "".concat(t, "/cdn-cgi/challenge-platform/").concat(a, "fr")
		}
		var pi = function(r, t, n, a, u) {
			var c, d, f, s, m, T, I;
			if (a === void 0 || a === "" || n === void 0 || n === "") return !1;
			var A = Vo(r, u),
				_ = new FormData;
			_.append("consent", "on"), _.append("origin", t), _.append("issue", Uo), _.append("description", ""), _.append("rayId", n), _.append("sitekey", (c = r.params.sitekey) !== null && c !== void 0 ? c : ""), _.append("rcV", (d = r.rcV) !== null && d !== void 0 ? d : ""), _.append("cfChlOut", (f = r.cfChlOut) !== null && f !== void 0 ? f : ""), _.append("cfChlOutS", (s = r.cfChlOutS) !== null && s !== void 0 ? s : ""), r.xhrError !== void 0 && _.append("xhrError", r.xhrError), _.append("mode", (m = r.mode) !== null && m !== void 0 ? m : ""), _.append("errorCode", String((T = r.errorCode) !== null && T !== void 0 ? T : 0)), _.append("frMd", a), _.append("displayLanguage", (I = r.displayLanguage) !== null && I !== void 0 ? I : "");
			try {
				if (typeof navigator != "undefined" && typeof navigator.sendBeacon == "function" && navigator.sendBeacon(A, _)) return !0
			} catch (O) {
				w("auto feedback report: sendBeacon threw synchronously, falling through to fetch (".concat(ln(O), ")"))
			}
			try {
				return fetch(A, Ce({
					body: _,
					keepalive: !0,
					method: "POST",
					mode: "no-cors"
				}, si())), !0
			} catch (O) {
				w("auto feedback report: keepalive fetch threw synchronously, falling through to plain fetch (".concat(ln(O), ")"))
			}
			try {
				fetch(A, Ce({
					body: _,
					method: "POST",
					mode: "no-cors"
				}, si()))
			} catch (O) {
				w("auto feedback report: all transports failed (".concat(ln(O), ")"))
			}
			return !1
		};

		function si() {
			return typeof AbortSignal == "undefined" || typeof AbortSignal.timeout != "function" ? {} : {
				signal: AbortSignal.timeout(Wo)
			}
		}

		function ln(e) {
			return R(e, Error) ? e.message : "unknown error"
		}
		var _t = null,
			Vr = 0,
			vi = function() {
				if (Vr++, Vr === 1) {
					var r = document.querySelector('meta[http-equiv="refresh"]');
					r && (_t = r.getAttribute("content"), r.remove())
				}
			},
			mi = function() {
				if (Vr > 0 && Vr--, Vr === 0 && _t !== null) {
					var r = document.createElement("meta");
					r.httpEquiv = "refresh", r.content = _t, _t = null, document.head.appendChild(r)
				}
			},
			cn = Symbol(),
			Bo = "host-origin",
			dn = function(r) {
				r.feedbackPopup && !r.feedbackPopup.closed && r.feedbackPopup.close(), r.feedbackPopup = void 0, r.feedbackPopupOrigin = void 0
			};

		function gi(e) {
			return e.endsWith("-fr") ? e : "".concat(e, "-fr")
		}

		function hi(e) {
			var r, t, n, a = (n = document.querySelector("#".concat(e))) === null || n === void 0 || (t = n.parentElement) === null || t === void 0 || (r = t.parentElement) === null || r === void 0 ? void 0 : r.parentElement;
			return R(a, HTMLDivElement) ? a : null
		}

		function fi(e) {
			if (!((typeof e == "undefined" ? "undefined" : U(e)) !== "object" || e === null)) {
				var r = Object.getOwnPropertyDescriptor(e, "cleanup"),
					t = r === void 0 ? void 0 : Reflect.get(r, "value");
				if (typeof t == "function") return function() {
					Reflect.apply(t, void 0, [])
				}
			}
		}

		function yi(e) {
			var r, t = fi((r = Object.getOwnPropertyDescriptor(e, cn)) === null || r === void 0 ? void 0 : r.value);
			if (t) return t;
			var n = !0,
				a = !1,
				u = void 0;
			try {
				for (var c = Object.getOwnPropertySymbols(e)[Symbol.iterator](), d; !(n = (d = c.next()).done); n = !0) {
					var f = d.value,
						s, m = fi((s = Object.getOwnPropertyDescriptor(e, f)) === null || s === void 0 ? void 0 : s.value);
					if (m) return m
				}
			} catch (T) {
				a = !0, u = T
			} finally {
				try {
					!n && c.return != null && c.return()
				} finally {
					if (a) throw u
				}
			}
		}

		function qo(e, r) {
			Object.defineProperty(e, cn, {
				configurable: !0,
				enumerable: !1,
				value: {
					cleanup: r
				}
			})
		}

		function Jo(e) {
			Reflect.deleteProperty(e, cn)
		}

		function jo(e) {
			var r = new URL(e, window.location.href),
				t = new URLSearchParams(r.hash.startsWith("#") ? r.hash.slice(1) : r.hash);
			return t.set(Bo, window.location.origin), r.hash = t.toString(), r.toString()
		}
		var sn = function(r, t, n, a, u) {
				var c, d, f = gi(r),
					s = yt(t.params, !1, a),
					m = Fr(t, "b"),
					T = m === void 0 ? "" : "h/".concat(encodeURIComponent(m), "/"),
					I = jo("".concat(s, "/cdn-cgi/challenge-platform/").concat(T, "fr/").concat(Mr(r), "/").concat(t.displayLanguage, "/").concat((d = t.params.theme) !== null && d !== void 0 ? d : t.theme, "/").concat(n));
				if (dn(t), window.top !== window.self) {
					var A = window.open(I, "_blank");
					if (A) {
						t.feedbackPopupOrigin = pr(I), t.feedbackPopup = A;
						var _ = window.setInterval(function() {
							A.closed && (window.clearInterval(_), t.feedbackPopupCloseCheck = void 0, u == null || u())
						}, 500);
						t.feedbackPopupCloseCheck = _;
						return
					}
					w("Unable to open feedback report popup, falling back to the embedded feedback overlay.")
				}
				t.wrapper.parentNode || x("Cannot initialize Widget, Element not found (#".concat(r, ")."), 3074);
				var O = hi(f);
				if (O) {
					var P;
					(P = yi(O)) === null || P === void 0 || P()
				}
				var S = document.createElement("div");
				S.style.position = "fixed", S.style.zIndex = "2147483646", S.style.width = "100vw", S.style.height = "100vh", S.style.top = "0", S.style.left = "0", S.style.transformOrigin = "center center", S.style.overflowX = "hidden", S.style.overflowY = "auto", S.style.background = "rgba(0,0,0,0.4)";
				var k = document.createElement("div");
				k.className = "cf-wrapper-turnstile-feedback", k.style.display = "table-cell", k.style.verticalAlign = "middle", k.style.width = "100vw", k.style.height = "100vh";
				var N = document.createElement("div");
				N.className = "cf-turnstile-feedback", N.id = "cf-fr-id", N.style.width = "100vw", N.style.maxWidth = "500px", N.style.height = un(t), N.style.position = "relative", N.style.zIndex = "2147483647", N.style.backgroundColor = "#ffffff", N.style.borderRadius = "5px", N.style.left = "0px", N.style.top = "0px", N.style.overflow = "hidden", N.style.margin = "0px auto";
				var G = function() {
						N.style.height = un(t)
					},
					F = function() {
						var V;
						Jo(S), t.feedbackIframeOrigin = void 0, window.removeEventListener("resize", G), (V = S.parentNode) === null || V === void 0 || V.removeChild(S), u == null || u()
					},
					C = document.createElement("iframe");
				C.id = f, C.setAttribute("src", I), C.setAttribute("title", "Turnstile feedback report"), C.setAttribute("allow", "cross-origin-isolated; fullscreen"), C.setAttribute("sandbox", "allow-same-origin allow-scripts allow-popups allow-forms"), C.setAttribute("scrolling", "yes"), C.style.borderWidth = "0px", C.style.width = "100%", C.style.height = "100%", C.style.overflow = "auto", t.feedbackIframeOrigin = pr(I);
				var D = document.createElementNS("http://www.w3.org/2000/svg", "svg");
				D.setAttribute("tabindex", "0"), D.setAttribute("role", "button"), D.setAttribute("aria-label", "Close feedback report"), D.style.position = "absolute", D.style.width = "26px", D.style.height = "26px", D.style.zIndex = "2147483647", D.style.cursor = "pointer", t.displayRtl === !0 ? D.style.left = "24px" : D.style.right = "24px", D.style.top = "24px", D.setAttribute("width", "20"), D.setAttribute("height", "20"), D.addEventListener("click", function(W) {
					W.stopPropagation(), F()
				}), D.addEventListener("keydown", function(W) {
					(W.key === "Enter" || W.key === " ") && (W.preventDefault(), W.stopPropagation(), F())
				});
				var Z = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
				Z.setAttribute("ry", "12"), Z.setAttribute("rx", "12"), Z.setAttribute("cy", "12"), Z.setAttribute("cx", "12"), Z.setAttribute("fill", "none"), Z.setAttribute("stroke-width", "0"), D.appendChild(Z);
				var q = document.createElementNS("http://www.w3.org/2000/svg", "line");
				q.setAttribute("stroke-width", "1"), q.setAttribute("fill", "none"), q.setAttribute("x1", "6"), q.setAttribute("x2", "18"), q.setAttribute("y1", "18"), q.setAttribute("y2", "5");
				var X = document.createElementNS("http://www.w3.org/2000/svg", "line");
				X.setAttribute("stroke-width", "1"), X.setAttribute("fill", "none"), X.setAttribute("x1", "6"), X.setAttribute("x2", "18"), X.setAttribute("y1", "5"), X.setAttribute("y2", "18"), t.theme === rt.Light ? (q.setAttribute("stroke", "#0A0A0A"), X.setAttribute("stroke", "#0A0A0A")) : (q.setAttribute("stroke", "#F2F2F2"), X.setAttribute("stroke", "#F2F2F2")), D.appendChild(q), D.appendChild(X), N.appendChild(C), N.appendChild(D), k.appendChild(N), S.appendChild(k), S.addEventListener("click", F), t.wrapper.parentNode.appendChild(S), window.addEventListener("resize", G), qo(S, F)
			},
			_i = function(r) {
				var t, n = gi(r),
					a = hi(n);
				if (a) {
					var u = yi(a);
					if (u) {
						u();
						return
					}
					w("Unable to find feedback overlay cleanup handler. Removing overlay without cleanup."), (t = a.parentNode) === null || t === void 0 || t.removeChild(a)
				}
			};
		var Ko = 900,
			zo = 45,
			Go = 50;

		function Xo(e) {
			return R(e, ShadowRoot)
		}

		function Yo(e, r, t) {
			var n = e.widgetMap.get(r);
			(n == null ? void 0 : n.retryTimeout) !== void 0 && (window.clearTimeout(n.retryTimeout), n.retryTimeout = void 0), ct(n), w("Cannot find Widget ".concat(t, ", consider using turnstile.remove() to clean up a widget.")), e.widgetMap.delete(r)
		}

		function Qo(e) {
			e.watchCatSeq++;
			var r = [],
				t = !0,
				n = !1,
				a = void 0;
			try {
				for (var u = e.widgetMap[Symbol.iterator](), c; !(t = (c = u.next()).done); t = !0) {
					var d = ar(c.value, 2),
						f = d[0],
						s = d[1],
						m = Q(f),
						T = s.shadow;
					if (!Xo(T) || !s.wrapper.isConnected) {
						s.watchcat.missingWidgetWarning || (s.watchcat.missingWidgetWarning = !0, r.push({
							widgetElId: m,
							widgetId: f
						}));
						continue
					}
					var I = T.querySelector("#".concat(m));
					if (I === null) {
						s.watchcat.missingWidgetWarning || (s.watchcat.missingWidgetWarning = !0, r.push({
							widgetElId: m,
							widgetId: f
						}));
						continue
					}
					if (s.watchcat.seq = e.watchCatSeq, s.watchcat.lastAckedSeq === 0 && (s.watchcat.lastAckedSeq = e.watchCatSeq), !(s.isComplete || s.isFailed || s.feedbackOpen)) {
						var A = s.watchcat.seq - 1 - zo,
							_ = s.watchcat.lastAckedSeq < A,
							O = s.watchcat.seq - 1 - Go,
							P = s.isOverrunning && s.watchcat.overrunBeginSeq !== 0 && s.watchcat.overrunBeginSeq < O;
						if ((s.isExecuting || !s.isInitialized || !s.isStale && !s.isExecuted) && s.watchcat.lastAckedSeq !== 0 && _ || P) {
							var S, k;
							s.watchcat.lastAckedSeq = 0, s.watchcat.seq = 0, s.isExecuting = !1;
							var N = function(Fe, Ze) {
								console.log("Turnstile Widget seem to have ".concat(Fe, ": "), Ze)
							};
							N(_ ? "hung" : "crashed", f);
							var G = _ ? Zr : et;
							if ((k = e.internalMsgHandler) === null || k === void 0 || k.call(e, {
									code: G,
									event: "fail",
									rcV: (S = s.nextRcV) !== null && S !== void 0 ? S : ke,
									source: K,
									widgetId: f
								}), 0) var F;
							continue
						}
						ve(I, {
							event: "meow",
							seq: e.watchCatSeq,
							source: K,
							widgetId: f
						}, s.iframeOrigin)
					}
				}
			} catch (xe) {
				n = !0, a = xe
			} finally {
				try {
					!t && u.return != null && u.return()
				} finally {
					if (n) throw a
				}
			}
			var C = !0,
				D = !1,
				Z = void 0;
			try {
				for (var q = r[Symbol.iterator](), X; !(C = (X = q.next()).done); C = !0) {
					var W = X.value,
						V = W.widgetElId,
						ze = W.widgetId;
					Yo(e, ze, V)
				}
			} catch (xe) {
				D = !0, Z = xe
			} finally {
				try {
					!C && q.return != null && q.return()
				} finally {
					if (D) throw Z
				}
			}
			r.length > 0 && e.widgetMap.size === 0 && Br(e)
		}

		function fn(e) {
			var r, t;
			(t = (r = e).watchCatInterval) !== null && t !== void 0 || (r.watchCatInterval = setInterval(function() {
				Qo(e)
			}, Ko))
		}

		function Br(e) {
			var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
			e.watchCatInterval !== null && (e.widgetMap.size === 0 || r) && (clearInterval(e.watchCatInterval), e.watchCatInterval = null)
		}
		var vn = Symbol();

		function Ei(e) {
			return (typeof e == "undefined" ? "undefined" : U(e)) === "object" && e !== null ? e : void 0
		}

		function pn(e) {
			return (typeof e == "undefined" ? "undefined" : U(e)) === "object" && e !== null && "widgetMap" in e && R(e.widgetMap, Map) && "upgradeAttempts" in e && typeof e.upgradeAttempts == "number" && "upgradeCompletedCount" in e && typeof e.upgradeCompletedCount == "number"
		}

		function $o(e, r) {
			Object.defineProperty(e, vn, {
				configurable: !0,
				enumerable: !1,
				value: r
			})
		}

		function Zo(e) {
			var r = Object.getOwnPropertyDescriptor(e, vn),
				t = r === void 0 ? void 0 : Reflect.get(r, "value");
			if (pn(t)) return t;
			var n = lr(e, pn);
			if (n) return n
		}

		function Ti(e) {
			Reflect.deleteProperty(e, vn);
			var r = !0,
				t = !1,
				n = void 0;
			try {
				for (var a = Object.getOwnPropertySymbols(e)[Symbol.iterator](), u; !(r = (u = a.next()).done); r = !0) {
					var c = u.value,
						d = Object.getOwnPropertyDescriptor(e, c),
						f = d === void 0 ? void 0 : Reflect.get(d, "value");
					pn(f) && Reflect.deleteProperty(e, c)
				}
			} catch (s) {
				t = !0, n = s
			} finally {
				try {
					!r && a.return != null && a.return()
				} finally {
					if (t) throw n
				}
			}
		}

		function eu(e) {
			return !Number.isFinite(e.apiJsReloadBackoffMs) || e.apiJsReloadBackoffMs <= 0 ? ir : Math.min(e.apiJsReloadBackoffMs, Rr)
		}

		function ru(e) {
			return !Number.isFinite(e.apiJsReloadNextAllowedTsMs) || e.apiJsReloadNextAllowedTsMs <= 0 ? 0 : e.apiJsReloadNextAllowedTsMs
		}

		function bi(e, r) {
			var t = Reflect.get(e, r);
			return typeof t == "number" ? t : 0
		}

		function xi(e, r) {
			var t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Nr;
			r.upgradeAttempts++;
			var n = t();
			if (!(n != null && n.parentNode)) return !1;
			var a = Ei(e);
			if (!a) return !1;
			var u = n.nonce;
			$o(a, r);
			var c = new URL(n.src),
				d = document.createElement("script");
			c.searchParams.set("_upgrade", "true"), c.searchParams.set("_cb", String(Date.now())), d.async = !0, u && (d.nonce = u), d.setAttribute("crossorigin", "anonymous"), d.src = c.toString();
			try {
				return n.parentNode.replaceChild(d, n), !0
			} catch (f) {
				if (!R(f, DOMException)) throw f;
				return Ti(a), !1
			}
		}

		function Si(e, r, t) {
			var n = Ei(e);
			if (!n) return !1;
			var a = Zo(n);
			if (!a) return !1;
			var u = a.apiJsMismatchReloadPending;
			r.isReady = a.isReady, r.isRecaptchaCompatibilityMode = a.isRecaptchaCompatibilityMode, r.gcs = vr(a.gcs), r.lastWidgetIdx = a.lastWidgetIdx, r.scriptWasLoadedAsync = a.scriptWasLoadedAsync, r.apiJsReloadBackoffMs = u ? ir : eu(a), r.apiJsReloadNextAllowedTsMs = ru(a), r.apiJsMismatchReloadAttempts = bi(a, "apiJsMismatchReloadAttempts"), r.apiJsMismatchReloadCompletedCount = bi(a, "apiJsMismatchReloadCompletedCount") + (u ? 1 : 0), r.apiJsMismatchReloadPending = !1, r.upgradeAttempts = a.upgradeAttempts, r.upgradeCompletedCount = a.upgradeCompletedCount + 1, r.turnstileLoadInitTimeTsMs = $();
			var c = sr(r),
				d = sr(a),
				f = c[cr];
			if (!f) {
				var s, m, T, I, A, _;
				c[cr] = d[cr], (T = (s = c)[m = Me]) !== null && T !== void 0 || (s[m] = d[Me]), (_ = (I = c)[A = Qe]) !== null && _ !== void 0 || (I[A] = d[Qe])
			}
			r.watchCatInterval = null, r.watchCatSeq = a.watchCatSeq, r.widgetMap = a.widgetMap;
			var O = !0,
				P = !1,
				S = void 0;
			try {
				for (var k = r.widgetMap.values()[Symbol.iterator](), N; !(O = (N = k.next()).done); O = !0) {
					var G = N.value;
					G.gcs = vr(G.gcs);
					var F = fr(G);
					!f || F[dr] === Dr || (c[Qe] === !0 && typeof c[Me] == "string" ? (F[Je] = c[Me], F[dr] = Pr, F[je] = !0) : (F[Je] = void 0, F[dr] = void 0, F[je] = !1))
				}
			} catch (C) {
				P = !0, S = C
			} finally {
				try {
					!O && k.return != null && k.return()
				} finally {
					if (P) throw S
				}
			}
			return Br(a, !0), a.msgHandler && window.removeEventListener("message", a.msgHandler), Ti(n), t(), !0
		}

		function mn(e) {
			return z(["auto", "dark", "light"], e)
		}

		function gn(e) {
			return z(["auto", "never"], e)
		}

		function hn(e) {
			return e > 0 && e < 9e5
		}

		function yn(e) {
			return e > 0 && e < 36e4
		}
		var tu = RegExp("^[0-9A-Za-z_-]{3,100}$", "u");

		function Ii(e) {
			return tu.test(e)
		}
		var nu = RegExp("^[a-z0-9_-]{0,32}$", "iu");

		function _n(e) {
			return e === void 0 ? !0 : typeof e == "string" && nu.test(e)
		}
		var au = RegExp("^[a-z0-9_\\-=]{0,255}$", "iu");

		function bn(e) {
			return e === void 0 ? !0 : typeof e == "string" && au.test(e)
		}

		function En(e) {
			return z([ae.Normal, ae.Compact, ae.Invisible, ae.Flexible], e)
		}

		function Tn(e) {
			return z(["auto", "manual", "never"], e)
		}

		function xn(e) {
			return z(["auto", "manual", "never"], e)
		}
		var iu = RegExp("^[a-z]{2,3}(?:[-_][a-z]{2})?$", "iu");

		function Sn(e) {
			return e === "auto" || iu.test(e)
		}

		function In(e) {
			return z(["always", "execute", "interaction-only"], e)
		}

		function Ri(e) {
			return z(["true", "false"], e)
		}

		function Rn(e) {
			return z(["render", "execute"], e)
		}
		var qc = RegExp("^[0-9a-z_\\-.]{5,2000}$", "iu");

		function wn(e) {
			var r = new URLSearchParams;
			if (0) {
				var t;
				if (t != null && t !== "") var n
			}
			if (e.params["offlabel-show-privacy"] !== void 0 && r.set("offlabel_show_privacy", String(e.params["offlabel-show-privacy"])), e.params["offlabel-show-help"] !== void 0 && r.set("offlabel_show_help", String(e.params["offlabel-show-help"])), !(r.size === 0 || r.toString() === "")) return r.toString()
		}

		function wi(e, r) {
			if (e.isResetting = !1, r) {
				r(String(da));
				return
			}
			x("Could not load challenge from challenges.cloudflare.com.", 161)
		}

		function Ai(e, r) {
			return e ? r ? !0 : z(di, e) : !1
		}

		function Oi() {
			for (var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : window, r = e; r && r.top !== r && !r.location.href.startsWith("http");) r = r.top;
			return r == null ? void 0 : r.location.href
		}
		var Di = Symbol(),
			ou = "Turnstile has already been rendered in this container. The render attempt was rejected.",
			uu = "Turnstile skipped implicit render because a widget already exists in this container.",
			An = void 0,
			lu = function(e) {
				return e.styleSheets.length
			};

		function Mn(e) {
			return Reflect.get(window, e)
		}

		function Nn(e) {
			var r = Mn(e);
			return typeof r == "function" ? function() {
				for (var t = arguments.length, n = new Array(t), a = 0; a < t; a++) n[a] = arguments[a];
				return Reflect.apply(r, window, n)
			} : void 0
		}

		function Ci(e, r) {
			return e == null ? r : Number(e)
		}

		function cu(e) {
			return e === "new" || e === "crashed_retry" || e === "failure_retry" || e === "stale_execute" || e === "auto_expire" || e === "auto_timeout" || e === "manual_refresh" || e === "api" || e === "check_delays" || e === "upgrade_reload" || e === "time_check_cached_warning_aux" || e === "js_cookies_missing_aux" || e === "redirecting_text_overrun"
		}

		function du(e) {
			var r = JSON.stringify(e);
			return JSON.parse(r)
		}

		function ki(e) {
			return (typeof e == "undefined" ? "undefined" : U(e)) === "object" && e !== null && "clearPendingApiJsReloadRequest" in e && typeof e.clearPendingApiJsReloadRequest == "function" && "rejectPendingApiJsReloadRequest" in e && typeof e.rejectPendingApiJsReloadRequest == "function" && "rearmTimedUpgrade" in e && typeof e.rearmTimedUpgrade == "function" && "reloadAfterUpgrade" in e && typeof e.reloadAfterUpgrade == "function"
		}

		function Li(e) {
			if (!((typeof e == "undefined" ? "undefined" : U(e)) !== "object" || e === null)) {
				var r = Object.getOwnPropertyDescriptor(e, Di),
					t = r === void 0 ? void 0 : Reflect.get(r, "value");
				if (ki(t)) return t;
				var n = lr(e, ki);
				if (n) return n
			}
		}

		function su(e) {
			for (var r = window.length, t = 0; t < r; t++)
				if (e === window[t]) return !0;
			return !1
		}
		var h = {
			apiJsMismatchReloadAttempts: 0,
			apiJsMismatchReloadCompletedCount: 0,
			apiJsMismatchReloadPending: !1,
			apiJsReloadBackoffMs: ir,
			apiJsReloadNextAllowedTsMs: 0,
			apiVersion: 1,
			gcs: [],
			isReady: !1,
			isRecaptchaCompatibilityMode: !1,
			lastWidgetIdx: 0,
			scriptUrl: "undefined",
			scriptUrlParsed: void 0,
			scriptWasLoadedAsync: !1,
			turnstileLoadInitTimeTsMs: $(),
			upgradeAttempts: 0,
			upgradeCompletedCount: 0,
			watchCatInterval: null,
			watchCatSeq: 0,
			widgetMap: new Map
		};

		function fu() {
			if (!(__c0 === void 0 || __c0.length === 0)) {
				var e = sr(h);
				e[cr] = !0, e[Me] = __c0, e[Qe] = __c1 === !0
			}
		}
		var jr, At, Ct;

		function pu(e) {
			var r = !0,
				t = !1,
				n = void 0;
			try {
				for (var a = h.widgetMap[Symbol.iterator](), u; !(r = (u = a.next()).done); r = !0) {
					var c = ar(u.value, 2),
						d = c[0],
						f = c[1];
					if (f.wrapper.parentElement === e || f.wrapper !== e && f.wrapper.contains(e) || f.shadow.contains(e)) return d
				}
			} catch (s) {
				t = !0, n = s
			} finally {
				try {
					!r && a.return != null && a.return()
				} finally {
					if (t) throw n
				}
			}
			return null
		}

		function bt(e) {
			if (typeof e == "string") {
				var r = Mr(e);
				return r !== null && h.widgetMap.has(r) ? r : h.widgetMap.has(e) ? e : null
			}
			return pu(e)
		}

		function vu(e) {
			return e === "implicit" ? uu : ou
		}

		function Mi(e, r) {
			return e === "explicit" && (r == null ? void 0 : r.renderSource) === "implicit"
		}

		function Pn() {
			jr !== void 0 && (window.clearTimeout(jr), jr = void 0)
		}

		function Fi() {
			var e = !0,
				r = !1,
				t = void 0;
			try {
				for (var n = h.widgetMap.values()[Symbol.iterator](), a; !(e = (a = n.next()).done); e = !0) {
					var u = a.value;
					if (u.chlPageData !== void 0 && u.chlPageData !== "") return !0
				}
			} catch (c) {
				r = !0, t = c
			} finally {
				try {
					!e && n.return != null && n.return()
				} finally {
					if (r) throw t
				}
			}
			return !1
		}

		function Jr(e) {
			var r = h.widgetMap.get(e),
				t = Q(e);
			if (r !== void 0) {
				var n = De(r, t);
				n !== null && ve(n, {
					apiJsMismatchReloadAttempts: h.apiJsMismatchReloadAttempts,
					apiJsMismatchReloadCompletedCount: h.apiJsMismatchReloadCompletedCount,
					event: "reloadApiJsRejected",
					source: K,
					widgetId: e
				}, r.iframeOrigin)
			}
		}

		function Dn() {
			var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
				r = e.preserveMismatchReloadPending,
				t = r === void 0 ? !1 : r;
			Ct = void 0, t || (h.apiJsMismatchReloadPending = !1), At !== void 0 && (window.clearTimeout(At), At = void 0)
		}

		function Hi() {
			var e = Ct;
			Dn(), e !== void 0 && Jr(e)
		}

		function mu() {
			return $() < h.apiJsReloadNextAllowedTsMs
		}

		function gu() {
			var e = h.apiJsReloadBackoffMs,
				r = Number.isFinite(e) && e > 0 ? Math.min(e, Rr) : ir,
				t = Math.round(r * (.8 + Math.random() * .4));
			h.apiJsReloadNextAllowedTsMs = $() + t, h.apiJsReloadBackoffMs = Math.min(r * 2, Rr)
		}

		function hu(e) {
			Dn({
				preserveMismatchReloadPending: !0
			}), h.apiJsMismatchReloadPending = !0, Ct = e, At = window.setTimeout(function() {
				Hi()
			}, aa)
		}

		function Fn() {
			Pn(), !Fi() && (jr = window.setTimeout(function() {
				jr = void 0, Bi()
			}, oa))
		}

		function On(e, r) {
			Ui(e, r, "")
		}
		var Hn = [];

		function Ni() {
			h.isReady = !0;
			var e = !0,
				r = !1,
				t = void 0;
			try {
				for (var n = Hn[Symbol.iterator](), a; !(e = (a = n.next()).done); e = !0) {
					var u = a.value;
					u()
				}
			} catch (c) {
				r = !0, t = c
			} finally {
				try {
					!e && n.return != null && n.return()
				} finally {
					if (r) throw t
				}
			}
		}

		function Pi(e, r) {
			e.onerror = function() {
				wi(r, r.cbError)
			}
		}

		function Wi(e, r) {
			var t, n = (t = e.params["response-field"]) !== null && t !== void 0 ? t : !0,
				a = h.isRecaptchaCompatibilityMode,
				u = "".concat(r, "_response"),
				c = "".concat(r, "_g_response"),
				d = (!n || R(document.querySelector("#".concat(u)), HTMLInputElement)) && (!a || R(document.querySelector("#".concat(c)), HTMLInputElement));
			if (!(e.responseElementsBuilt && d)) {
				if (n && !R(document.querySelector("#".concat(u)), HTMLInputElement)) {
					var f, s = document.createElement("input");
					s.type = "hidden", s.name = (f = e.params["response-field-name"]) !== null && f !== void 0 ? f : ta, s.id = u, e.wrapper.appendChild(s)
				}
				if (a && !R(document.querySelector("#".concat(c)), HTMLInputElement)) {
					var m = document.createElement("input");
					m.type = "hidden", m.name = na, m.id = c, e.wrapper.appendChild(m)
				}
				e.responseElementsBuilt = !0
			}
		}

		function Ui(e, r, t) {
			Wi(e, r);
			var n = document.querySelector("#".concat(r, "_response"));
			if (n !== null && R(n, HTMLInputElement) && (n.value = t), h.isRecaptchaCompatibilityMode) {
				var a = document.querySelector("#".concat(r, "_g_response"));
				a !== null && R(a, HTMLInputElement) && (a.value = t)
			}
		}

		function yu(e) {
			return e.chlPageData !== void 0 && e.chlPageData !== ""
		}

		function _u(e) {
			return !yu(e) && !pe("pac", e)
		}

		function Et(e, r) {
			var t, n = (t = r.params.size) !== null && t !== void 0 ? t : ae.Normal,
				a = r.mode;
			switch (a) {
				case de.NonInteractive:
				case de.Managed:
					var u;
					switch (e.style.display = "", e.style.opacity = "", e.style.position = "", e.style.left = "", e.style.top = "", e.style.visibility = "", e.style.pointerEvents = "", e.style.zIndex = "", e.setAttribute("tabindex", String((u = r.params.tabindex) !== null && u !== void 0 ? u : 0)), e.removeAttribute("aria-hidden"), n) {
						case ae.Compact:
							e.style.width = "150px", e.style.height = "140px";
							break;
						case ae.Invisible:
							x('Invalid value for parameter "size", expected "'.concat(ae.Compact, '", "').concat(ae.Flexible, '", or "').concat(ae.Normal, '", got "').concat(n, '"'), 2817);
						case ae.Normal:
							e.style.width = "300px", e.style.maxWidth = "100%", e.style.height = "65px";
							break;
						case ae.Flexible:
							e.style.width = "100%", e.style.maxWidth = "100vw", e.style.minWidth = "300px", e.style.height = "65px";
							break;
						default:
							break
					}
					break;
				case de.Invisible:
					an(e, r);
					break;
				default:
					x('Invalid value for parameter "mode", expected "'.concat(de.NonInteractive, '", "').concat(de.Managed, '" or "').concat(de.Invisible, '", got "').concat(String(a), '"'), 2818)
			}
		}

		function Cn(e, r) {
			an(e, r)
		}

		function bu(e, r) {
			var t = r.get("turnstile_iframe_alt");
			t !== void 0 && t !== "" && (e.title = t)
		}

		function De(e, r) {
			return e.shadow.querySelector("#".concat(r))
		}

		function Eu(e, r) {
			var t, n;
			return (t = (n = e.wrapper.parentNode) === null || n === void 0 ? void 0 : n.querySelector("#".concat(r, "-fr"))) !== null && t !== void 0 ? t : null
		}

		function Tu(e) {
			var r, t;
			return ((t = e.feedbackPopup) === null || t === void 0 ? void 0 : t.closed) === !0 ? (e.feedbackPopup = void 0, e.feedbackPopupOrigin = void 0, null) : (r = e.feedbackPopup) !== null && r !== void 0 ? r : null
		}

		function Ot(e, r) {
			var t, n, a = (t = (n = Eu(e, r)) === null || n === void 0 ? void 0 : n.contentWindow) !== null && t !== void 0 ? t : null;
			if (a !== null) return {
				targetOrigin: e.feedbackIframeOrigin,
				targetWindow: a
			};
			var u = Tu(e);
			return {
				targetOrigin: u === null ? void 0 : e.feedbackPopupOrigin,
				targetWindow: u
			}
		}

		function kn(e) {
			return typeof e == "string" ? e.slice(0, 8192) : void 0
		}

		function xu(e) {
			if ((typeof e == "undefined" ? "undefined" : U(e)) !== "object" || e === null) return !1;
			var r = e;
			return r.source === K && typeof r.event == "string" && typeof r.widgetId == "string"
		}

		function Su(e) {
			return e.isTrusted && xu(e.data)
		}

		function Iu(e) {
			return Ai(e.origin, !1)
		}

		function Ru(e, r, t) {
			var n, a, u = (n = (a = De(r, t)) === null || a === void 0 ? void 0 : a.contentWindow) !== null && n !== void 0 ? n : null,
				c = Ot(r, t).targetWindow,
				d = function(T) {
					return T !== null && e.source === T
				},
				f = e.data.event;
			switch (f) {
				case "feedbackActivity":
				case "requestFeedbackData":
				case "closeFeedbackReportIframe":
					return d(c);
				case "refreshRequest":
					return d(u) || e.data.reason === "feedback_refresh" && d(c);
				case "complete":
				case "fail":
				case "feedbackInit":
				case "food":
				case "init":
				case "interactiveBegin":
				case "interactiveEnd":
				case "interactiveTimeout":
				case "languageUnsupported":
				case "overrunBegin":
				case "overrunEnd":
				case "reject":
				case "reloadApiJsRequest":
				case "reloadRequest":
				case "requestExtraParams":
				case "tokenExpired":
				case "translationInit":
				case "turnstileResults":
				case "widgetStale":
					return d(u);
				default: {
					var s = f;
					return !1
				}
			}
		}

		function Ln() {
			return Oi(window)
		}

		function Tt(e, r, t) {
			return e === null ? r : Ri(e) ? e === "true" : (w(t(e)), r)
		}

		function wu() {
			try {
				var e = Nr();
				if (!e) return;
				var r = e.src,
					t = !0,
					n = !1,
					a = void 0;
				try {
					for (var u = performance.getEntriesByType("resource")[Symbol.iterator](), c; !(t = (c = u.next()).done); t = !0) {
						var d = c.value;
						if (R(d, PerformanceResourceTiming) && d.name.includes(r)) return d
					}
				} catch (f) {
					n = !0, a = f
				} finally {
					try {
						!t && u.return != null && u.return()
					} finally {
						if (n) throw a
					}
				}
			} catch (f) {
				return
			}
		}
		var Vi = (function() {
				var e = wu(),
					r = new WeakMap,
					t = new WeakMap,
					n = new WeakSet,
					a = new WeakSet;

				function u(l) {
					var i;
					(i = t.get(l)) === null || i === void 0 || i(), t.delete(l)
				}

				function c(l) {
					var i = r.get(l);
					if (!(!n.has(l) || !a.has(l) || i === void 0 || l.autoFeedbackSent === !0 || pe("feedback-report-auto-submit", l))) {
						var p = pi(l, i.feedbackOrigin, i.rayId, l.frMd, h.scriptUrlParsed);
						p && (l.autoFeedbackSent = !0, u(l), n.delete(l), r.delete(l), a.delete(l))
					}
				}

				function d(l) {
					if (u(l), !(r.get(l) === void 0 || l.autoFeedbackSent === !0)) {
						var i = function(y) {
							y.isTrusted && (n.add(l), c(l))
						};
						window.addEventListener("keydown", i, !0), window.addEventListener("mousemove", i, !0), window.addEventListener("touchstart", i, !0), t.set(l, function() {
							window.removeEventListener("keydown", i, !0), window.removeEventListener("mousemove", i, !0), window.removeEventListener("touchstart", i, !0)
						})
					}
				}

				function f(l, i, p, y, v, o) {
					return jn(function() {
						var g, L, b, M, H, j, J, me, He, se, le, ge;
						return $n(this, function(fe) {
							switch (fe.label) {
								case 0:
									if (L = function(ee, Ie) {
											var re = h.widgetMap.get(i);
											re !== l || re.isComplete || re.isResetting || re.response !== y || (!ee && Ie !== void 0 && Ie !== "" && w(Ie), _(re, p, ee))
										}, b = l.params.sitekey, M = Ln(), M === void 0 || M === "") return w("Cannot determine Turnstile's embedded location, aborting clearance redemption."), _(l, p, !1), [2];
									H = Fr(l, "b"), j = H === void 0 ? "" : "h/".concat(encodeURIComponent(H), "/"), J = new URL(M), me = "https", He = "", se = "".concat(me, "://").concat(J.host, "/cdn-cgi/challenge-platform/").concat(j, "c/").concat(o).concat(He), fe.label = 1;
								case 1:
									return fe.trys.push([1, 3, , 4]), [4, fetch(se, {
										body: JSON.stringify({
											secondaryToken: v,
											sitekey: b
										}),
										headers: {
											"Content-Type": "application/json"
										},
										method: "POST",
										redirect: "manual"
									})];
								case 2:
									return le = fe.sent(), le.status === 200 ? L(!0) : L(!1, "Cannot determine Turnstile's embedded location, aborting clearance redemption, are you running Turnstile on a Cloudflare Zone?"), [3, 4];
								case 3:
									return ge = fe.sent(), L(!1, "Error contacting Turnstile, aborting clearance redemption."), [3, 4];
								case 4:
									return [2]
							}
						})
					})()
				}

				function s(l, i, p) {
					if (l.params.retry === nt.Auto || p) {
						var y;
						if (l.feedbackOpen) {
							l.pendingRetry = {
								crashed: p
							};
							return
						}
						var v = p ? 0 : 1e3 * 2 + ((y = l.params["retry-interval"]) !== null && y !== void 0 ? y : 0);
						l.retryTimeout = window.setTimeout(function() {
							var o = p ? ie.CrashedRetry : ie.FailureRetry;
							W(o, i)
						}, v)
					}
				}

				function m(l, i, p) {
					return l.params.execution === Ar.Render ? !0 : (i === ie.CrashedRetry || i === ie.FailureRetry || i === ie.CheckDelays || i === ie.UpgradeReload) && l.params.execution === Ar.Execute && p
				}

				function T(l, i) {
					var p = l.params._fbCb;
					typeof p == "function" ? p(l.feedbackOpen) : window.postMessage({
						event: l.feedbackOpen ? "feedbackOpen" : "feedbackClose",
						source: K,
						widgetId: i
					}, "*")
				}

				function I(l, i, p) {
					if (l.feedbackOpen) {
						if (l.feedbackOpen = !1, u(l), n.delete(l), r.delete(l), a.delete(l), l.feedbackPopupCloseCheck !== void 0 && (window.clearInterval(l.feedbackPopupCloseCheck), l.feedbackPopupCloseCheck = void 0), mi(), l.pendingRetry) {
							var y = l.pendingRetry.crashed;
							l.pendingRetry = void 0, s(l, i, y)
						}
						T(l, p)
					}
				}

				function A(l, i, p) {
					_i(i), dn(l), I(l, i, p)
				}

				function _(l, i, p) {
					var y;
					l.response === void 0 && x("[Internal Error] Widget was completed but no response was given", 1362), l.isExecuting = !1, l.isComplete = !0, Ui(l, i, l.response), (y = l.cbSuccess) === null || y === void 0 || y.call(l, l.response, p)
				}

				function O(l) {
					if (!l) return [];
					for (var i = l.attributes, p = i.length, y = new Array(p), v = 0; v < p; v++) y[v] = i[v].name;
					return y
				}

				function P() {
					for (var l = {}, i = [], p = document.querySelectorAll("*"), y = 0; y < p.length && i.length < 50; y++) {
						var v = p[y].tagName.toLowerCase();
						v.includes("-") && !l[v] && (l[v] = !0, i.push(v))
					}
					return i
				}

				function S(l, i, p) {
					if (l.rcV = i, 0) var y
				}
				var k = function(i) {
						var p = Reflect.get(i, "source");
						if (p === K) {
							var y = Reflect.get(i, "widgetId");
							if (!(typeof y != "string" || y === "" || !h.widgetMap.has(y))) {
								var v = Q(y),
									o = h.widgetMap.get(y);
								if (o !== void 0) switch (i.event) {
									case "init": {
										o.widgetInitStartTimeTsMs = $(), o.kills = i.kills, ft(o) && (o.gcs.length = 0);
										var g = De(o, v);
										g || x("Cannot initialize Widget, Element not found (#".concat(v, ")."), 3074), o.mode = i.mode, o.nextRcV = i.nextRcV, o.mode === de.Invisible && o.params["refresh-expired"] === or.Manual && w("refresh-expired=manual is impossible in invisible mode, consider using '".concat(or.Auto, "' or '").concat(or.Never, ".'")), o.mode !== de.Managed && o.params["refresh-timeout"] !== wr.Auto && w("setting refresh-timeout has no effect on an invisible/non-interactive widget and will be ignored."), o.params.appearance === oe.Always || o.isExecuting && o.params.appearance === oe.Execute ? Et(g, o) : Cn(g, o), li(o, g);
										var L = De(o, v);
										L || x("Received state for an unknown widget: ".concat(i.widgetId), 3078), ve(L, {
											event: "init",
											source: K,
											widgetId: i.widgetId
										}, o.iframeOrigin);
										break
									}
									case "translationInit": {
										var b = o.shadow.querySelector("#".concat(v));
										R(b, HTMLElement) || x("Cannot initialize Widget, Element not found (#".concat(v, ")."), 3074);
										var M = new Map;
										o.displayLanguage = i.displayLanguage, o.displayRtl = i.displayRtl, Object.keys(i.translationData).forEach(function(We) {
											M.set(We, i.translationData[We])
										}), bu(b, M);
										break
									}
									case "languageUnsupported": {
										w("Language ".concat(o.params.language, " is not supported, falling back to: ").concat(i.fallback, ".")), o.displayLanguage = i.fallback;
										break
									}
									case "reject": {
										var H = o.shadow.querySelector("#".concat(v));
										o.isExecuting = !1, R(H, HTMLElement) || x("Cannot initialize Widget, Element not found (#".concat(v, ")."), 3075);
										var j = Reflect.get(i, "reason");
										if (j === "unsupported_browser") {
											var J;
											(J = o.cbUnsupported) === null || J === void 0 || J.call(o)
										}
										break
									}
									case "food": {
										i.seq > o.watchcat.lastAckedSeq && (o.watchcat.lastAckedSeq = i.seq);
										break
									}
									case "overrunBegin": {
										o.isOverrunning = !0, o.watchcat.overrunBeginSeq = o.watchcat.lastAckedSeq;
										break
									}
									case "overrunEnd": {
										o.isOverrunning = !1;
										break
									}
									case "complete": {
										if (S(o, ke, i.widgetId), o.response = i.token, i.aC !== void 0 && i.aC !== "") {
											var me;
											(me = o.assetCtxCallback) === null || me === void 0 || me.call(o, i.aC)
										}
										if (i.scs !== void 0 && i.scs !== "" && !pe("scs", o) && (o.scs = i.scs, o.params["session-continuity-persist"] === !0 && !pe("scs_persist", o))) {
											var He = o.params.sitekey;
											if (He !== null && He !== "") {
												var se = "".concat(Ft).concat(He);
												try {
													localStorage.setItem(se, i.scs)
												} catch (We) {}
											}
										}
										i.sToken !== void 0 && i.sToken !== "" ? f(o, i.widgetId, v, i.token, i.sToken, i.chlId) : _(o, v, !1);
										break
									}
									case "fail": {
										var le = Reflect.get(i, "rcV");
										if (typeof le == "string" && le !== "" && S(o, le, y), i.cfChlOut !== void 0 && i.cfChlOut !== "" && (o.cfChlOut = i.cfChlOut), i.cfChlOutS !== void 0 && i.cfChlOutS !== "" && (o.cfChlOutS = i.cfChlOutS), o.xhrError = kn(i.xhrError), i.code !== void 0 && i.code !== 0 && (o.errorCode = i.code), i.aC !== void 0 && i.aC !== "") {
											var ge;
											(ge = o.assetCtxCallback) === null || ge === void 0 || ge.call(o, i.aC)
										}
										o.isExecuting = !1, o.isFailed = !0, o.isInitialized = !0, i.frMd !== void 0 && i.frMd !== "" && (o.frMd = i.frMd), On(o, v);
										var fe = o.cbError,
											Se = i.code === Zr || i.code === et,
											ee = i.code !== ca;
										if (Se) {
											var Ie = De(o, v);
											Ie && ve(Ie, {
												event: "forceFail",
												source: K,
												widgetId: i.widgetId
											}, o.iframeOrigin)
										}
										if (fe !== void 0) {
											var re;
											fe(String((re = i.code) !== null && re !== void 0 ? re : sa)) === !0 ? ee && o.params.retry === nt.Auto && !o.isResetting && s(o, v, Se) : (i.code !== void 0 && i.code !== 0 && w("Error: ".concat(i.code, ".")), ee && s(o, v, Se))
										} else i.code !== void 0 && i.code !== 0 ? (ee && s(o, v, Se), x("Error: ".concat(i.code), 3076)) : s(o, v, !1);
										break
									}
									case "feedbackInit": {
										i.cfChlOut !== void 0 && i.cfChlOut !== "" && (o.cfChlOut = i.cfChlOut, o.xhrError = void 0), i.cfChlOutS !== void 0 && i.cfChlOutS !== "" && (o.cfChlOutS = i.cfChlOutS);
										var ye = kn(i.xhrError);
										ye !== void 0 && (o.xhrError = ye);
										var Kr = Ot(o, v).targetWindow;
										if (Kr) {
											w("A feedback report form is already opened for this widget.");
											return
										}
										if (o.feedbackOpen && A(o, v, i.widgetId), sn(v, o, i.feedbackOrigin, h.scriptUrlParsed, function() {
												I(o, v, i.widgetId)
											}), o.autoFeedbackSent !== !0 && !pe("feedback-report-auto-submit", o) ? r.set(o, {
												feedbackOrigin: i.feedbackOrigin,
												rayId: i.rayId
											}) : r.delete(o), o.feedbackOpen = !0, o.retryTimeout !== void 0) {
											var hr, E;
											clearTimeout(o.retryTimeout), o.retryTimeout = void 0, (E = (hr = o).pendingRetry) !== null && E !== void 0 || (hr.pendingRetry = {
												crashed: !1
											})
										}
										vi(), T(o, i.widgetId);
										break
									}
									case "feedbackActivity": {
										n.add(o), c(o);
										break
									}
									case "requestFeedbackData": {
										a.add(o), d(o);
										var rr = De(o, v);
										R(rr, HTMLElement) || x("Received state for an unknown widget: #".concat(v, " / ").concat(i.widgetId), 3078), ve(rr, {
											event: "requestTurnstileResults",
											source: K,
											widgetId: i.widgetId
										}, o.iframeOrigin), c(o);
										break
									}
									case "turnstileResults": {
										var Ge, yr, _e, zr = Ot(o, v),
											Lt = zr.targetOrigin,
											Gr = zr.targetWindow;
										if (!Gr) break;
										$t(Gr, {
											cfChlOut: (Ge = o.cfChlOut) !== null && Ge !== void 0 ? Ge : i.cfChlOut,
											cfChlOutS: (yr = o.cfChlOutS) !== null && yr !== void 0 ? yr : i.cfChlOutS,
											errorCode: o.errorCode,
											event: "feedbackData",
											frMd: (_e = o.frMd) !== null && _e !== void 0 ? _e : i.frMd,
											mode: i.mode,
											rayId: i.rayId,
											rcV: i.rcV,
											sitekey: i.sitekey,
											source: K,
											widgetId: i.widgetId,
											xhrError: o.cfChlOut === void 0 ? kn(i.xhrError) : o.xhrError
										}, Lt);
										break
									}
									case "closeFeedbackReportIframe": {
										var Mt = Ot(o, v).targetWindow;
										Mt || x("Received state for an unknown widget: ".concat(i.widgetId), 3078), A(o, v, i.widgetId);
										break
									}
									case "tokenExpired": {
										var _r, Nt = i.token;
										o.isExpired = !0, (_r = o.cbExpired) === null || _r === void 0 || _r.call(o, Nt), o.params["refresh-expired"] === or.Auto && !o.isResetting && W(ie.AutoExpire, v);
										break
									}
									case "interactiveTimeout": {
										S(o, ke, i.widgetId), On(o, v);
										var Xr = o.cbTimeout;
										if (Xr ? Xr() : o.params["refresh-timeout"] === wr.Never && !o.isResetting && w("The widget encountered an interactive timeout and is set to never refresh. Consider defining a timeout handler and resetting the widget upon timeout as solving a widget in a timed-out state is going to fail."), o.params["refresh-timeout"] === wr.Auto && !o.isResetting) {
											var Re = o.cbAfterInteractive;
											Re == null || Re(), W(ie.AutoTimeout, v)
										}
										break
									}
									case "refreshRequest": {
										S(o, ke, i.widgetId), A(o, v, i.widgetId), W(ie.ManualRefresh, v);
										break
									}
									case "reloadRequest": {
										S(o, i.nextRcV, i.widgetId), W(cu(i.trigger) ? i.trigger : ie.Api, v);
										break
									}
									case "reloadApiJsRequest": {
										if (pe("reload", o)) {
											Jr(i.widgetId);
											break
										}
										if (Ct !== void 0) {
											Jr(i.widgetId);
											break
										}
										if (mu()) {
											Jr(i.widgetId);
											break
										}
										Bi() ? (h.apiJsMismatchReloadAttempts++, gu(), hu(i.widgetId)) : Jr(i.widgetId);
										break
									}
									case "interactiveBegin": {
										var we, ce = o.shadow.querySelector("#".concat(v));
										R(ce, HTMLElement) || x("Cannot layout widget, Element not found (#".concat(v, ")."), 3076), (we = o.cbBeforeInteractive) === null || we === void 0 || we.call(o), o.params.appearance === oe.InteractionOnly && Et(ce, o);
										break
									}
									case "interactiveEnd": {
										var tr;
										(tr = o.cbAfterInteractive) === null || tr === void 0 || tr.call(o);
										break
									}
									case "widgetStale": {
										o.isStale = !0;
										break
									}
									case "requestExtraParams": {
										o.widgetParamsStartTimeTsMs = $();
										var Xe = De(o, v);
										Xe || x("Received state for an unknown widget: ".concat(i.widgetId), 3078), o.isResetting = !1;
										var Yr = {},
											nr = $(),
											Y = ui(o, Xe),
											Ae = _u(o) ? Ia(o.wrapper) : void 0,
											br = [P(), O(document.body.parentElement), document.referrer, Ea(o.wrapper), window.self !== window.top, window.location.href, document.querySelectorAll("meta").length, Ae == null ? void 0 : Ae.pac, Ae == null ? void 0 : Ae.pad, Oa(document, fa, pa, An), document.scripts.length, ht(o).shadowRoot === null, lu(document, An), "".concat(document.title.length, "|").concat(Yt(document.title)), Aa(document, An), Y.appearance, Y.expectedHidden, Y.hostParent, Y.expectedHiddenReason, Y.isExecuting, Y.mode, Y.mount, Y.reasons, Y.unexpectedHidden, Y.viewport.height, Y.viewport.visibilityState, Y.viewport.width, ba(o.wrapper), _a(o.wrapper).slice(0, va), window.innerWidth],
											he = o.scs;
										if ((he === void 0 || he === "") && o.params["session-continuity-persist"] === !0 && !pe("scs_persist", o)) {
											var Er = o.params.sitekey;
											if (Er !== null && Er !== "") {
												var Tr = "".concat(Ft).concat(Er);
												try {
													var Oe;
													he = (Oe = localStorage.getItem(Tr)) !== null && Oe !== void 0 ? Oe : void 0
												} catch (We) {}
											}
										}
										he !== void 0 && he !== "" && he.length > ma && (he = void 0), ve(Xe, Ce({
											action: o.action,
											apiJsMismatchReloadAttempts: h.apiJsMismatchReloadAttempts,
											apiJsMismatchReloadCompletedCount: h.apiJsMismatchReloadCompletedCount,
											apiJsResourceTiming: e === void 0 ? void 0 : du(e),
											appearance: o.params.appearance,
											au: h.scriptUrl,
											cData: o.cData,
											ch: "9bc446e81c12",
											chlPageData: o.chlPageData,
											cs: Ur(o),
											event: "extraParams",
											execution: o.params.execution,
											"expiry-interval": o.params["expiry-interval"],
											language: o.params.language,
											rcV: o.rcV,
											"refresh-expired": o.params["refresh-expired"],
											"refresh-timeout": o.params["refresh-timeout"],
											retry: o.params.retry,
											"retry-interval": o.params["retry-interval"],
											scs: he,
											source: K,
											timeExtraParamsMs: $() - o.widgetRenderStartTimeTsMs,
											timeInitMs: o.widgetInitStartTimeTsMs - o.widgetRenderEndTimeTsMs,
											timeLoadInitMs: $() - h.turnstileLoadInitTimeTsMs,
											timeParamsMs: o.widgetParamsStartTimeTsMs - o.widgetInitStartTimeTsMs,
											timeRenderMs: o.widgetRenderEndTimeTsMs - o.widgetRenderStartTimeTsMs,
											timeTiefMs: $() - nr,
											upgradeAttempts: h.upgradeAttempts,
											upgradeCompletedCount: h.upgradeCompletedCount,
											url: Ln(),
											wPr: br,
											widgetId: i.widgetId
										}, Yr), o.iframeOrigin), C(o, i.widgetId, Xe), o.isInitialized = !0;
										break
									}
									default:
										break
								}
							}
						}
					},
					N = function(i) {
						if (Su(i)) {
							var p = i.data;
							if (!Iu(i)) {
								w("Ignored message from wrong origin: ".concat(i.origin, "."));
								return
							}
							if (!(p.widgetId === "" || !h.widgetMap.has(p.widgetId))) {
								var y = Q(p.widgetId),
									v = h.widgetMap.get(p.widgetId);
								if (v !== void 0) {
									if (!Ru(i, v, y)) {
										w("Ignored message from unexpected source for event: ".concat(p.event, "."));
										return
									}
									k(p)
								}
							}
						}
					};
				h.msgHandler = N, h.internalMsgHandler = k, window.addEventListener("message", N);

				function G() {
					var l = "abcdefghijklmnopqrstuvwxyz0123456789",
						i = l.length,
						p;
					do {
						p = "";
						for (var y = 0; y < 5; y++) p += l.charAt(Math.floor(Math.random() * i))
					} while (h.widgetMap.has(p));
					return p
				}

				function F(l) {
					var i;
					if (typeof l == "string") {
						var p = bt(l);
						if (p !== null) return p;
						try {
							var y = document.querySelector(l);
							return y === null ? null : F(y)
						} catch (o) {
							return null
						}
					}
					if (R(l, Element)) return bt(l);
					var v = !!l;
					return v || h.widgetMap.size === 0 ? null : (i = kt()) !== null && i !== void 0 ? i : null
				}

				function C(l, i, p) {
					for (; l.msgQueue.length > 0;) {
						var y = l.msgQueue.pop();
						ve(p, {
							cs: y === Or.Execute ? Ur(l) : void 0,
							event: y,
							source: K,
							widgetId: i
						}, l.iframeOrigin)
					}
				}

				function D(l) {
					return l.isExecuting
				}

				function Z(l, i) {
					if (i) {
						var p = ["retry-interval", "retry", "size", "theme", "tabindex", "execution", "refresh-expired", "refresh-timeout", "response-field-name", "response-field", "language", "base-url", "appearance", "sitekey", "feedback-enabled", "_tcsrp"],
							y = [],
							v = !0,
							o = !1,
							g = void 0;
						try {
							for (var L = p[Symbol.iterator](), b; !(v = (b = L.next()).done); v = !0) {
								var M = b.value;
								Object.getOwnPropertyDescriptor(i, M) !== void 0 && i[M] !== void 0 && i[M] !== l.params[M] && y.push(M)
							}
						} catch (H) {
							o = !0, g = H
						} finally {
							try {
								!v && L.return != null && L.return()
							} finally {
								if (o) throw g
							}
						}
						y.length > 0 && x("The parameters ".concat(p.join(","), " is/are not allowed be changed between the calls of render() and execute() of a widget.\n    Consider rendering a new widget if you want to change the following parameters ").concat(y.join(",")), 3618), i.action !== void 0 && i.action !== "" && (_n(i.action) || x('Invalid input for optional parameter "action", got "'.concat(i.action, '"'), 3604), l.action = i.action), i.cData !== void 0 && i.cData !== "" && (bn(i.cData) || x('Invalid input for optional parameter "cData", got "'.concat(i.cData, '"'), 3605), l.cData = i.cData), i["after-interactive-callback"] !== void 0 && (l.cbAfterInteractive = Le("after-interactive-callback", i["after-interactive-callback"])), i["before-interactive-callback"] !== void 0 && (l.cbBeforeInteractive = Le("before-interactive-callback", i["before-interactive-callback"])), i.callback !== void 0 && (l.cbSuccess = i.callback), i["expired-callback"] !== void 0 && (l.cbExpired = Le("expired-callback", i["expired-callback"])), i["timeout-callback"] !== void 0 && (l.cbTimeout = Le("timeout-callback", i["timeout-callback"])), i["error-callback"] !== void 0 && (l.cbError = Qt(i["error-callback"])), i["unsupported-callback"] !== void 0 && (l.cbUnsupported = i["unsupported-callback"]), i.chlPageData !== void 0 && i.chlPageData !== "" && (l.chlPageData = i.chlPageData)
					}
				}

				function q(l, i, p) {
					l === "explicit" && i !== void 0 && Z(i, p), w(vu(l))
				}

				function X(l) {
					W(ie.Api, l, Ne(ja, h))
				}

				function W(l, i, p) {
					var y, v, o = F(i);
					o === null && x("Nothing to reset found for provided container", 3329);
					var g = h.widgetMap.get(o);
					g === void 0 && x("Widget ".concat(o, " to reset was not found."), 3331), Wr(g, p);
					var L = g.isExecuted;
					g.isResetting = !0, g.response = void 0, g.mode = void 0, g.msgQueue = [], g.isComplete = !1, g.isExecuted = !1, g.isExecuting = !1, g.isExpired = !1, g.isFailed = !1, g.isInitialized = !1, g.isStale = !1, g.isOverrunning = !1, g.cfChlOut = void 0, g.cfChlOutS = void 0, g.xhrError = void 0, g.errorCode = void 0, g.frMd = void 0, g.autoFeedbackSent = !1, u(g), n.delete(g), r.delete(g), a.delete(g), g.watchcat.overrunBeginSeq = 0, g.watchcat.lastAckedSeq = 0, g.watchcat.seq = 0, m(g, l, L) && (g.msgQueue.push(Or.Execute), g.isExecuted = !0, g.isExecuting = !0);
					var b = Q(o),
						M = De(g, b);
					M === null && x("Widget ".concat(o, " to reset was not found."), 3330), (g.params.appearance === oe.InteractionOnly || g.params.appearance === oe.Execute) && Cn(M, g), g.params.sitekey === null && x("Unexpected Error: Sitekey is null", 3347);
					var H = M.cloneNode();
					R(H, HTMLIFrameElement) || x("Unexpected Error: Cloned widget is not an iframe", 3348);
					var j = fr(g),
						J = on(o, g.params.sitekey, g.params, (y = g.rcV) !== null && y !== void 0 ? y : ke, !1, "b", l, h.scriptUrlParsed, wn(g), j[je] ? j[Je] : void 0);
					H.src = J, Pi(H, g), g.iframeOrigin = pr(J), (v = M.parentNode) === null || v === void 0 || v.replaceChild(H, M), On(g, b), g.retryTimeout !== void 0 && window.clearTimeout(g.retryTimeout)
				}

				function V(l, i) {
					var p = Q(l),
						y = ["input#".concat(p, "_response"), "input#".concat(p, "_g_response")];
					document.querySelectorAll(y.join(", ")).forEach(function(v) {
						v.remove()
					}), i.shadow.querySelectorAll(y.join(", ")).forEach(function(v) {
						v.remove()
					}), A(i, p, l), i.wrapper.remove(), ct(i), i.retryTimeout !== void 0 && window.clearTimeout(i.retryTimeout), h.widgetMap.delete(l), Br(h)
				}

				function ze(l) {
					var i = Ne(Ka, h),
						p = F(l),
						y = p === null ? void 0 : h.widgetMap.get(p);
					if (p === null || y === void 0) {
						w("Nothing to remove found for the provided container.");
						return
					}
					Hr(h.gcs, i), Wr(y, i), V(p, y)
				}

				function xe() {
					var l = ne(h.widgetMap.keys()),
						i = !0,
						p = !1,
						y = void 0;
					try {
						for (var v = l[Symbol.iterator](), o; !(i = (o = v.next()).done); i = !0) {
							var g = o.value,
								L = h.widgetMap.get(g),
								b = Q(g);
							L !== void 0 && (A(L, b, g), W(ie.UpgradeReload, b))
						}
					} catch (M) {
						p = !0, y = M
					} finally {
						try {
							!i && v.return != null && v.return()
						} finally {
							if (p) throw y
						}
					}
				}

				function Fe(l, i, p, y) {
					var v, o, g, L, b, M, H, j, J, me, He = $(),
						se, le;
					if (typeof l == "string") {
						var ge = bt(l);
						if (ge === null) {
							var fe;
							try {
								fe = document.querySelector(l)
							} catch (Cu) {
								x('Invalid type for "container", expected "selector" or an implementation of "HTMLElement", got "'.concat(l, '"'), 3586)
							}
							fe === null && x('Unable to find a container for "'.concat(l, '"'), 3585), se = fe
						} else {
							var Se, ee = h.widgetMap.get(ge),
								Ie = (Se = ee == null ? void 0 : ee.wrapper.parentElement) !== null && Se !== void 0 ? Se : null;
							if (Ie !== null && Mi(p, ee)) se = Ie, le = {
								widget: ee,
								widgetId: ge
							};
							else return ee !== void 0 && Ke(ge, ee, y), q(p, ee, i), Q(ge)
						}
					} else R(l, HTMLElement) ? se = l : x('Invalid type for parameter "container", expected "string" or an implementation of "HTMLElement"', 3587);
					if (le === void 0) {
						var re = bt(se);
						if (re !== null) {
							var ye = h.widgetMap.get(re);
							if (ye !== void 0 && Mi(p, ye) && ye.wrapper.parentElement === se) le = {
								widget: ye,
								widgetId: re
							};
							else return ye && Ke(re, ye, y), q(p, ye, i), Q(re)
						}
					}
					var Kr = Ln();
					if (Kr === void 0 || Kr === "") return x("Turnstile cannot determine its page location", 3607);
					var hr = Ou(se);
					if (hr !== void 0) {
						var E = Object.assign(hr, i),
							rr = E.action,
							Ge = E.cData,
							yr = E.chlPageData,
							_e = E.sitekey;
						E.theme = (v = E.theme) !== null && v !== void 0 ? v : rt.Auto, E.retry = (o = E.retry) !== null && o !== void 0 ? o : nt.Auto, E.execution = (g = E.execution) !== null && g !== void 0 ? g : Ar.Render, E.appearance = (L = E.appearance) !== null && L !== void 0 ? L : oe.Always, E["retry-interval"] = Ci(E["retry-interval"], ia), E["expiry-interval"] = Ci(E["expiry-interval"], (ua - la) * 1e3), E.size = (b = E.size) !== null && b !== void 0 ? b : ae.Normal;
						var zr = E.callback,
							Lt = Le("expired-callback", E["expired-callback"]),
							Gr = Le("timeout-callback", E["timeout-callback"]),
							Mt = Le("after-interactive-callback", E["after-interactive-callback"]),
							_r = Le("before-interactive-callback", E["before-interactive-callback"]),
							Nt = Qt(E["error-callback"]),
							Xr = E["unsupported-callback"];
						typeof _e != "string" && x('Invalid or missing type for parameter "sitekey", expected "string", got "'.concat(typeof _e == "undefined" ? "undefined" : U(_e), '"'), 3588), Ii(_e) || x('Invalid input for parameter "sitekey", got "'.concat(_e, '"'), 3589), En(E.size) || x('Invalid type for parameter "size", expected normal|compact, got "'.concat(String(E.size), '" ').concat(U(E.size)), 3590), mn(E.theme) || x('Invalid type for parameter "theme", expected dark|light|auto, got "'.concat(String(E.theme), '" ').concat(U(E.theme)), 3591), gn(E.retry) || x('Invalid type for parameter "retry", expected never|auto, got "'.concat(String(E.retry), '" ').concat(U(E.retry)), 3592), (E.language === void 0 || E.language === "") && (E.language = "auto"), Sn(E.language) || (w('Invalid language value: "'.concat(E.language, ", expected either: auto, or an ISO 639-1 two-letter language code (e.g. en) or language and country code (e.g. en-US).")), E.language = "auto"), In(E.appearance) || x('Unknown appearance value: "'.concat(String(E.appearance), ", expected either: 'always', 'execute', or 'interaction-only'."), 3600), Rn(E.execution) || x('Unknown execution value: "'.concat(String(E.execution), ", expected either: 'render' or 'execute'."), 3601), hn(E["retry-interval"]) || x('Invalid retry-interval value: "'.concat(E["retry-interval"], ', expected an integer value > 0 and < 900000"'), 3602), yn(E["expiry-interval"]) || x('Invalid expiry-interval value: "'.concat(E["expiry-interval"], ', expected an integer value > 0 and < 360000"'), 3602);
						var Re = (M = E["refresh-expired"]) !== null && M !== void 0 ? M : or.Auto;
						Tn(Re) ? E["refresh-expired"] = Re : x('Invalid type for parameter "refresh-expired", expected never|manual|auto, got "'.concat(String(Re), '" ').concat(typeof Re == "undefined" ? "undefined" : U(Re)), 3603);
						var we = (H = E["refresh-timeout"]) !== null && H !== void 0 ? H : wr.Auto;
						xn(we) ? E["refresh-timeout"] = we : x('Invalid type for parameter "refresh-timeout", expected never|manual|auto, got "'.concat(String(we), '" ').concat(typeof we == "undefined" ? "undefined" : U(we)), 3603), _n(rr) || x('Invalid input for optional parameter "action", got "'.concat(rr, '"'), 3604), bn(Ge) || x('Invalid input for optional parameter "cData", got "'.concat(Ge, '"'), 3605);
						var ce = document.createElement("iframe"),
							tr = document.createElement("div"),
							Xe = document.createElement("div"),
							Yr = Xe.attachShadow({
								mode: "closed"
							}),
							nr = G(),
							Y = Q(nr),
							Ae = [],
							br = E.execution === Ar.Render;
						br && Ae.push(Or.Execute);
						var he = vr(h.gcs);
						Hr(he, y), h.lastWidgetIdx++;
						var Er = {},
							Tr = E._tcsrp,
							Oe = typeof Tr == "string" && Tr.length > 0 ? Tr : void 0,
							We = sr(h),
							Un = Oe != null ? Oe : We[Me],
							Pt;
						Oe !== void 0 ? Pt = Dr : We[Me] !== void 0 && (Pt = Pr);
						var ji = Oe === void 0 ? Un !== void 0 && We[Qe] === !0 : !0,
							Vn = Sr(Ce({
								action: rr,
								assetCtxCallback: E._acCb,
								autoFeedbackSent: !1,
								cData: Ge,
								cbAfterInteractive: Mt,
								cbBeforeInteractive: _r,
								cbError: Nt,
								cbExpired: Lt,
								cbSuccess: zr,
								cbTimeout: Gr,
								cbUnsupported: Xr,
								chlPageData: yr,
								feedbackOpen: !1,
								gcs: he,
								idx: h.lastWidgetIdx,
								isComplete: !1,
								isExecuted: br,
								isExecuting: br,
								isExpired: !1,
								isFailed: !1,
								isInitialized: !1,
								isOverrunning: !1,
								isResetting: !1,
								isStale: !1,
								msgQueue: Ae,
								params: E,
								rcV: ke,
								renderSource: p,
								responseElementsBuilt: !1,
								shadow: Yr,
								watchcat: {
									lastAckedSeq: 0,
									missingWidgetWarning: !1,
									overrunBeginSeq: 0,
									seq: 0
								}
							}, Er), {
								iframeHost: Xe,
								widgetInitStartTimeTsMs: 0,
								widgetParamsStartTimeTsMs: 0,
								widgetRenderEndTimeTsMs: 0,
								widgetRenderStartTimeTsMs: He,
								wrapper: tr
							}),
							xr = fr(Vn);
						xr[Je] = Un, xr[dr] = Pt, xr[je] = ji, h.widgetMap.set(nr, Vn), fn(h);
						var be = h.widgetMap.get(nr);
						be === void 0 && x("Turnstile Initialization Error", 3606), be.chlPageData !== void 0 && be.chlPageData !== "" && Pn(), ce.style.border = "none", ce.style.overflow = "hidden";
						var Bn = on(nr, _e, E, ke, !1, "b", ie.New, h.scriptUrlParsed, wn(be), xr[je] ? xr[Je] : void 0);
						be.iframeOrigin = pr(Bn), ce.setAttribute("src", Bn), Pi(ce, be);
						var qn = ["cross-origin-isolated", "fullscreen", "autoplay", "keyboard-map", "gamepad", "xr-spatial-tracking"];
						return z((j = (me = document.featurePolicy) === null || me === void 0 || (J = me.features) === null || J === void 0 ? void 0 : J.call(me)) !== null && j !== void 0 ? j : [], Dt) && qn.push(Dt), ce.setAttribute("allow", qn.join("; ")), ce.setAttribute("sandbox", "allow-same-origin allow-scripts allow-popups"), ce.id = Y, ce.title = "Widget containing a Cloudflare security challenge", Yr.appendChild(ce), Cn(ce, be), mt(be), Wi(be, Y), le && V(le.widgetId, le.widget), se.appendChild(tr), be.widgetRenderEndTimeTsMs = $(), Y
					}
				}

				function Ze(l, i) {
					return Fe(l, i, "explicit", Ne(qa, h))
				}

				function er() {
					var l = [Zn, ea];
					h.isRecaptchaCompatibilityMode && l.push(ra);
					var i = Ne(Ya, h);
					document.querySelectorAll(l.join(", ")).forEach(function(p) {
						Fe(p, void 0, "implicit", i)
					})
				}

				function kt() {
					var l, i = -1,
						p = !0,
						y = !1,
						v = void 0;
					try {
						for (var o = h.widgetMap[Symbol.iterator](), g; !(p = (g = o.next()).done); p = !0) {
							var L = ar(g.value, 2),
								b = L[0],
								M = L[1];
							i < M.idx && (l = b, i = M.idx)
						}
					} catch (H) {
						y = !0, v = H
					} finally {
						try {
							!p && o.return != null && o.return()
						} finally {
							if (y) throw v
						}
					}
					return i === -1 && x("Could not find widget", 43778), l
				}
				var qi = {},
					Ji = {
						showFeedback: function(i) {
							var p = F(i);
							if (p !== null) {
								var y = Q(p),
									v = h.widgetMap.get(p);
								v !== void 0 && sn(y, v, Va.Custom, h.scriptUrlParsed)
							}
						}
					},
					Wn = Sr(Ce({}, qi), {
						_private: Ji,
						execute: function(i, p) {
							var y = Ne(Ja, h),
								v = !1,
								o = F(i);
							if (o === null) {
								var g;
								p === void 0 && x("Please provide 2 parameters to execute: container and parameters", 43521);
								var L = Fe(i, p, "explicit", y);
								v = !0, L == null && x("Failed to render widget", 43522), o = (g = Mr(L)) !== null && g !== void 0 ? g : F(i), o === null && x("Failed to render widget", 43522)
							}
							var b = h.widgetMap.get(o);
							if (b !== void 0) {
								var M = v ? !1 : Wr(b, y);
								Z(b, p);
								var H = Q(o);
								if (b.isExecuting) {
									w("Call to execute() on a widget that is already executing (".concat(H, "), consider using reset() before execute().")), M && pt(o, b);
									return
								}
								if (b.isExecuting = !0, b.response !== void 0 && b.response !== "") {
									var j;
									b.isExecuting = !1, w("Call to execute() on a widget that was already executed (".concat(H, "), execute() will return the previous token obtained. Consider using reset() before execute() to obtain a fresh token.")), M && pt(o, b), (j = b.cbSuccess) === null || j === void 0 || j.call(b, b.response, !1);
									return
								}
								b.isExpired && w("Call to execute on a expired-widget (".concat(H, "), consider using reset() before.")), b.isStale && (W(ie.StaleExecute, H), b.isExecuting = !0), (b.isResetting || !b.isInitialized) && b.msgQueue.push(Or.Execute), b.isExecuted = !0;
								var J = De(b, H);
								if (J || (b.isExecuting = !1, x("Widget ".concat(H, " to execute was not found"), 43522)), b.isResetting || !b.isInitialized) return;
								if (b.msgQueue.length > 0) {
									C(b, o, J), b.params.appearance === oe.Execute && Et(J, b);
									return
								}
								b.params.appearance === oe.Execute && Et(J, b), D(b) && ve(J, {
									cs: Ur(b),
									event: "execute",
									source: K,
									widgetId: o
								}, b.iframeOrigin)
							}
						},
						getResponse: function(i) {
							var p = Ne(za, h);
							if (typeof i == "undefined") {
								var y = kt();
								if (y !== void 0) {
									var v = h.widgetMap.get(y);
									return v !== void 0 && Ke(y, v, p), (v == null ? void 0 : v.isExpired) === !0 && w("Call to getResponse on a widget that expired, consider refreshing the widget."), v == null ? void 0 : v.response
								}
								x("Could not find a widget", 43794)
							}
							var o = F(i);
							o === null && x("Could not find widget for provided container", 43778);
							var g = h.widgetMap.get(o);
							return g && Ke(o, g, p), g == null ? void 0 : g.response
						},
						isExpired: function(i) {
							var p, y = Ne(Ga, h);
							if (typeof i == "undefined") {
								var v = kt();
								if (v !== void 0) {
									var o, g = h.widgetMap.get(v);
									return g !== void 0 && Ke(v, g, y), (o = g == null ? void 0 : g.isExpired) !== null && o !== void 0 ? o : !1
								}
								x("Could not find a widget", 43794)
							}
							var L = F(i);
							L === null && x("Could not find widget for provided container", 43778);
							var b = h.widgetMap.get(L);
							return b && Ke(L, b, y), (p = b == null ? void 0 : b.isExpired) !== null && p !== void 0 ? p : !1
						},
						ready: function(i) {
							h.scriptWasLoadedAsync && (w("turnstile.ready() would break if called *before* the Turnstile api.js script is loaded by visitors."), x("Remove async/defer from the Turnstile api.js script tag before using turnstile.ready().", 3857)), typeof i != "function" && x('turnstile.ready() expected a "function" argument, got "'.concat(typeof i == "undefined" ? "undefined" : U(i), '"'), 3841);
							var p = Ne(Xa, h);
							Hr(h.gcs, p);
							var y = !0,
								v = !1,
								o = void 0;
							try {
								for (var g = h.widgetMap[Symbol.iterator](), L; !(y = (L = g.next()).done); y = !0) {
									var b = ar(L.value, 2),
										M = b[0],
										H = b[1];
									Ke(M, H, p)
								}
							} catch (j) {
								v = !0, o = j
							} finally {
								try {
									!y && g.return != null && g.return()
								} finally {
									if (v) throw o
								}
							}
							if (h.isReady) {
								i();
								return
							}
							Hn.push(i)
						},
						remove: ze,
						render: Ze,
						reset: X
					});
				return Object.defineProperty(Wn, Di, {
					configurable: !0,
					enumerable: !1,
					value: {
						clearPendingApiJsReloadRequest: function() {
							Dn()
						},
						rearmTimedUpgrade: function() {
							Fn()
						},
						rejectPendingApiJsReloadRequest: function() {
							Hi()
						},
						reloadAfterUpgrade: function() {
							xe()
						}
					}
				}), {
					runImplicitRender: er,
					turnstile: Wn
				}
			})(),
			Au = function() {
				Vi.runImplicitRender()
			},
			xt = Vi.turnstile;

		function Ou(e) {
			var r, t, n = e.getAttribute("data-sitekey"),
				a = {
					sitekey: n
				},
				u = e.getAttribute("data-tabindex");
			u !== null && u !== "" && (a.tabindex = Math.trunc(Number(u)));
			var c = e.getAttribute("data-theme");
			c !== null && c !== "" && (mn(c) ? a.theme = c : w('Unknown data-theme value: "'.concat(c, '".')));
			var d = e.getAttribute("data-size");
			if (d !== null && d !== "" && (En(d) ? a.size = d : w('Unknown data-size value: "'.concat(d, '".'))), 0) var f;
			var s = e.getAttribute("data-action");
			typeof s == "string" && (a.action = s);
			var m = e.getAttribute("data-cdata");
			typeof m == "string" && (a.cData = m);
			var T = e.getAttribute("data-retry");
			T !== null && T !== "" && (gn(T) ? a.retry = T : w('Invalid data-retry value: "'.concat(T, ", expected either 'never' or 'auto'\".")));
			var I = e.getAttribute("data-retry-interval");
			if (I !== null && I !== "") {
				var A = Math.trunc(Number(I));
				hn(A) ? a["retry-interval"] = A : w('Invalid data-retry-interval value: "'.concat(I, ', expected an integer value > 0 and < 900000".'))
			}
			var _ = e.getAttribute("data-expiry-interval");
			if (_ !== null && _ !== "") {
				var O = Math.trunc(Number(_));
				yn(O) ? a["expiry-interval"] = O : w('Invalid data-expiry-interval value: "'.concat(O, ', expected an integer value > 0 and < 360000".'))
			}
			var P = e.getAttribute("data-refresh-expired");
			P !== null && P !== "" && (Tn(P) ? a["refresh-expired"] = P : w('Unknown data-refresh-expired value: "'.concat(P, ", expected either: 'never', 'auto' or 'manual'.")));
			var S = e.getAttribute("data-refresh-timeout");
			S !== null && S !== "" && (xn(S) ? a["refresh-timeout"] = S : w('Unknown data-refresh-timeout value: "'.concat(S, ", expected either: 'never', 'auto' or 'manual'.")));
			var k = e.getAttribute("data-language");
			k !== null && k !== "" && (Sn(k) ? a.language = k : w('Invalid data-language value: "'.concat(k, ", expected either: auto, or an ISO 639-1 two-letter language code (e.g. en) or language and country code (e.g. en-US).")));

			function N(V) {
				var ze = e.getAttribute(V);
				if (!(ze === null || ze === "")) {
					var xe = Nn(ze);
					return xe === void 0 ? void 0 : function() {
						for (var Fe = arguments.length, Ze = new Array(Fe), er = 0; er < Fe; er++) Ze[er] = arguments[er];
						return xe.apply(void 0, ne(Ze))
					}
				}
			}
			var G = ["error-callback", "unsupported-callback", "callback", "expired-callback", "timeout-callback", "after-interactive-callback", "before-interactive-callback"];
			G.forEach(function(V) {
				Object.assign(a, te({}, V, N("data-".concat(V))))
			}), a["feedback-enabled"] = (r = Tt(e.getAttribute("data-feedback-enabled"), !0, function(V) {
				return 'Invalid data-feedback-enabled value: "'.concat(V, "\", expected either: 'true' or 'false'. Value is ignored.")
			})) !== null && r !== void 0 ? r : !0, a["response-field"] = (t = Tt(e.getAttribute("data-response-field"), !0, function(V) {
				return 'Invalid data-response-field value: "'.concat(V, "\", expected either: 'true' or 'false'. Value is ignored.")
			})) !== null && t !== void 0 ? t : !0;
			var F = e.getAttribute("data-response-field-name");
			F !== null && F !== "" && (a["response-field-name"] = F);
			var C = e.getAttribute("data-execution");
			C !== null && C !== "" && (Rn(C) ? a.execution = C : w('Unknown data-execution value: "'.concat(C, ", expected either: 'render' or 'execute'.")));
			var D = e.getAttribute("data-appearance");
			D !== null && D !== "" && (In(D) ? a.appearance = D : w('Unknown data-appearance value: "'.concat(D, ", expected either: 'always', 'execute', or 'interaction-only'.")));
			var Z = e.getAttribute("data-offlabel-show-privacy"),
				q = Tt(Z, void 0, function(V) {
					return 'Invalid data-offlabel-show-privacy value: "'.concat(V, '", expected "true" or "false".')
				});
			typeof q == "boolean" && (a["offlabel-show-privacy"] = q);
			var X = e.getAttribute("data-offlabel-show-help"),
				W = Tt(X, void 0, function(V) {
					return 'Invalid data-offlabel-show-help value: "'.concat(V, '", expected "true" or "false".')
				});
			return typeof W == "boolean" && (a["offlabel-show-help"] = W), a
		}

		function Bi() {
			if (Pn(), Fi()) return !1;
			var e = xi(window.turnstile, h);
			return e ? !0 : (Fn(), !1)
		}
		$e = !1, B = Ha(), h.scriptWasLoadedAsync = (St = B == null ? void 0 : B.loadedAsync) !== null && St !== void 0 ? St : !1, h.scriptUrl = (It = B == null ? void 0 : B.src) !== null && It !== void 0 ? It : "undefined", h.scriptUrlParsed = B == null ? void 0 : B.url, fu(), (B == null ? void 0 : B.params) !== void 0 && B.params !== null && (mr = B.params.get("compat"), (mr == null ? void 0 : mr.toLowerCase()) === "recaptcha" ? typeof window.grecaptcha == "undefined" ? (w("Compatibility layer enabled."), h.isRecaptchaCompatibilityMode = !0, window.grecaptcha = xt) : w("grecaptcha is already defined. The compatibility layer will not be enabled.") : mr !== null && w('Unknown value for api.js?compat: "'.concat(mr, '", ignoring.')), B.params.forEach(function(e, r) {
			z(["onload", "compat", "_cb", "_upgrade", "_reload", "render"], r) || w('Unknown parameter passed to api.js: "?'.concat(r, '=...", ignoring.'))
		}), $e = B.params.get("_upgrade") === "true", Pe = B.params.get("onload"), Pe !== null && Pe !== "" && !$e && setTimeout(function() {
			var e = Nn(Pe);
			e === void 0 ? (w("Unable to find onload callback '".concat(Pe, "' immediately after loading, expected 'function', got '").concat(U(Mn(Pe)), "'.")), setTimeout(function() {
				var r = Nn(Pe);
				r === void 0 ? w("Unable to find onload callback '".concat(Pe, "' after 1 second, expected 'function', got '").concat(U(Mn(Pe)), "'.")) : r()
			}, 1e3)) : e()
		}, 0)), gr = window.turnstile, qr = "turnstile" in window && !su(gr) && !R(gr, Element) && !R(gr, HTMLCollection), Te = qr ? Li(gr) : void 0, Rt = qr && $e ? Si(gr, h, function() {
			var e;
			window.turnstile = xt, (e = Li(xt)) === null || e === void 0 || e.reloadAfterUpgrade(), fn(h)
		}) : !1, Rt && (Te == null || Te.clearPendingApiJsReloadRequest()), qr && $e && !Rt ? (w("Turnstile upgrade state was missing. Keeping the existing Turnstile instance."), Te == null || Te.rejectPendingApiJsReloadRequest(), Te == null || Te.rearmTimedUpgrade()) : qr && !$e ? w("Turnstile already has been loaded. Was Turnstile imported multiple times?") : (Rt || (window.turnstile = xt), $e || ((B == null || (wt = B.params) === null || wt === void 0 ? void 0 : wt.get("render")) !== "explicit" && Hn.push(Au), document.readyState === "complete" || document.readyState === "interactive" ? setTimeout(Ni, 0) : window.addEventListener("DOMContentLoaded", Ni)), Fn());
		var St, It, $e, B, mr, Pe, gr, qr, Te, Rt, wt;
	})();
})(void 0, void 0);