"use strict";
(function(__c0, __c1) {
	"use strict";
	(function() {
		function ta(e, t, r, n, a, u, c) {
			try {
				var d = e[u](c),
					f = d.value
			} catch (s) {
				r(s);
				return
			}
			d.done ? t(f) : Promise.resolve(f).then(n, a)
		}

		function ra(e) {
			return function() {
				var t = this,
					r = arguments;
				return new Promise(function(n, a) {
					var u = e.apply(t, r);

					function c(f) {
						ta(u, n, a, c, d, "next", f)
					}

					function d(f) {
						ta(u, n, a, c, d, "throw", f)
					}
					c(void 0)
				})
			}
		}

		function ae(e, t, r) {
			return t in e ? Object.defineProperty(e, t, {
				value: r,
				enumerable: !0,
				configurable: !0,
				writable: !0
			}) : e[t] = r, e
		}

		function I(e, t) {
			"@swc/helpers - instanceof";
			return t != null && typeof Symbol != "undefined" && t[Symbol.hasInstance] ? !!t[Symbol.hasInstance](e) : e instanceof t
		}

		function ge(e) {
			for (var t = 1; t < arguments.length; t++) {
				var r = arguments[t] != null ? arguments[t] : {},
					n = Object.keys(r);
				typeof Object.getOwnPropertySymbols == "function" && (n = n.concat(Object.getOwnPropertySymbols(r).filter(function(a) {
					return Object.getOwnPropertyDescriptor(r, a).enumerable
				}))), n.forEach(function(a) {
					ae(e, a, r[a])
				})
			}
			return e
		}

		function oo(e, t) {
			var r = Object.keys(e);
			if (Object.getOwnPropertySymbols) {
				var n = Object.getOwnPropertySymbols(e);
				t && (n = n.filter(function(a) {
					return Object.getOwnPropertyDescriptor(e, a).enumerable
				})), r.push.apply(r, n)
			}
			return r
		}

		function Xe(e, t) {
			return t = t != null ? t : {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : oo(Object(t)).forEach(function(r) {
				Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
			}), e
		}

		function na(e) {
			if (Array.isArray(e)) return e
		}

		function aa(e, t) {
			var r = e == null ? null : typeof Symbol != "undefined" && e[Symbol.iterator] || e["@@iterator"];
			if (r != null) {
				var n = [],
					a = !0,
					u = !1,
					c, d;
				try {
					for (r = r.call(e); !(a = (c = r.next()).done) && (n.push(c.value), !(t && n.length === t)); a = !0);
				} catch (f) {
					u = !0, d = f
				} finally {
					try {
						!a && r.return != null && r.return()
					} finally {
						if (u) throw d
					}
				}
				return n
			}
		}

		function ia() {
			throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
		}

		function Pt(e, t) {
			(t == null || t > e.length) && (t = e.length);
			for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
			return n
		}

		function dr(e, t) {
			if (e) {
				if (typeof e == "string") return Pt(e, t);
				var r = Object.prototype.toString.call(e).slice(8, -1);
				if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(r);
				if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return Pt(e, t)
			}
		}

		function st(e, t) {
			return na(e) || aa(e, t) || dr(e, t) || ia()
		}

		function oa(e) {
			if (Array.isArray(e)) return Pt(e)
		}

		function ua(e) {
			if (typeof Symbol != "undefined" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e)
		}

		function la() {
			throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
		}

		function X(e) {
			return oa(e) || ua(e) || dr(e) || la()
		}

		function ca(e, t) {
			var r, n, a, u = {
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
				return function(E) {
					return s([m, E])
				}
			}

			function s(m) {
				if (r) throw new TypeError("Generator is already executing.");
				for (; c && (c = 0, m[0] && (u = 0)), u;) try {
					if (r = 1, n && (a = m[0] & 2 ? n.return : m[0] ? n.throw || ((a = n.return) && a.call(n), 0) : n.next) && !(a = a.call(n, m[1])).done) return a;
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
					m = t.call(e, u)
				} catch (E) {
					m = [6, E], n = 0
				} finally {
					r = a = 0
				}
				if (m[0] & 5) throw m[1];
				return {
					value: m[0] ? m[1] : void 0,
					done: !0
				}
			}
		}

		function H(e) {
			"@swc/helpers - typeof";
			return e && typeof Symbol != "undefined" && e.constructor === Symbol ? "symbol" : typeof e
		}
		var sr = "cf-chl-widget-",
			Q = "cloudflare-challenge",
			da = ".cf-turnstile",
			sa = ".cf-challenge",
			fa = ".g-recaptcha",
			pa = "cf-turnstile-response",
			va = "g-recaptcha-response",
			ft = 3e4,
			Dt = 180 * 1e3,
			ma = 1e4,
			ga = 8e3,
			ha = 3600 * 1e3,
			Xr = "private-token",
			ya = 300,
			ba = 10,
			_a = 200100,
			Ea = 200500,
			Ta = 300020,
			fr = 300030,
			pr = 300031,
			xa = 3,
			Sa = 500,
			Ia = 500,
			Me = "",
			Yr = "_cftscs_",
			Ra = 512;
		var fe = (function(e) {
				return e.Managed = "managed", e.NonInteractive = "non-interactive", e.Invisible = "invisible", e
			})({}),
			ie = (function(e) {
				return e.Normal = "normal", e.Compact = "compact", e.Invisible = "invisible", e.Flexible = "flexible", e
			})({}),
			vr = (function(e) {
				return e.Auto = "auto", e.Light = "light", e.Dark = "dark", e
			})({}),
			mr = (function(e) {
				return e.Verifying = "verifying", e.VerifyingHavingTroubles = "verifying-having-troubles", e.VerifyingOverrun = "verifying-overrun", e.FailureWoHavingTroubles = "failure-wo-having-troubles", e.FailureHavingTroubles = "failure-having-troubles", e.FailureFeedback = "failure-feedback", e.FailureFeedbackCode = "failure-feedback-code", e.ExpiredNeverRefresh = "expired-never-refresh", e.ExpiredManualRefresh = "expired-manual-refresh", e.TimeoutNeverRefresh = "timeout-never-refresh", e.TimeoutManualRefresh = "timeout-manual-refresh", e.InteractivityRequired = "interactivity-required", e.UnsupportedBrowser = "unsupported-browser", e.TimeCheckCachedWarning = "time-check-cached-warning", e.InvalidDomain = "invalid-domain", e
			})({}),
			gr = (function(e) {
				return e.Never = "never", e.Auto = "auto", e
			})({}),
			pt = (function(e) {
				return e.Never = "never", e.Manual = "manual", e.Auto = "auto", e
			})({}),
			Ft = (function(e) {
				return e.Never = "never", e.Manual = "manual", e.Auto = "auto", e
			})({}),
			le = (function(e) {
				return e.Always = "always", e.Execute = "execute", e.InteractionOnly = "interaction-only", e
			})({}),
			Wt = (function(e) {
				return e.Render = "render", e.Execute = "execute", e
			})({}),
			Ht = (function(e) {
				return e.Execute = "execute", e
			})({}),
			oe = (function(e) {
				return e.New = "new", e.CrashedRetry = "crashed_retry", e.FailureRetry = "failure_retry", e.StaleExecute = "stale_execute", e.AutoExpire = "auto_expire", e.AutoTimeout = "auto_timeout", e.ManualRefresh = "manual_refresh", e.Api = "api", e.CheckDelays = "check_delays", e.UpgradeReload = "upgrade_reload", e.TimeCheckCachedWarningAux = "time_check_cached_warning_aux", e.JsCookiesMissingAux = "js_cookies_missing_aux", e.RedirectingTextOverrun = "redirecting_text_overrun", e
			})({});
		var Zr = function(t) {
			var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 3;
			return t.length > r ? t.slice(0, r) : t
		};

		function Oa(e) {
			if (!e) return "-";
			var t = function(n, a) {
				if (!n || n.tagName === "BODY") return a;
				for (var u = 1, c = n.previousElementSibling; c;) c.tagName === n.tagName && u++, c = c.previousElementSibling;
				var d = Zr(n.tagName.toLowerCase()),
					f = "".concat(d, "[").concat(u, "]");
				return t(n.parentElement, "/".concat(f).concat(a))
			};
			return t(e, "")
		}

		function ka(e) {
			if (!e) return "";
			var t = e.getBoundingClientRect();
			return "".concat(t.top, "|").concat(t.right)
		}
		var uo = {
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

		function lo(e) {
			return I(e, HTMLInputElement) || I(e, HTMLSelectElement) || I(e, HTMLTextAreaElement) || I(e, HTMLButtonElement)
		}

		function en(e) {
			return X(e.querySelectorAll("input, select, textarea, button")).filter(lo)
		}

		function Aa(e) {
			return X(e.querySelectorAll("a")).filter(function(t) {
				return I(t, HTMLAnchorElement)
			})
		}

		function La(e) {
			var t;
			if (!e) return "";
			var r = e.closest("form");
			if (!r) return "nf";
			var n = en(r),
				a = n.slice(0, 20).map(function(c) {
					var d;
					return (d = uo[c.type]) !== null && d !== void 0 ? d : "-"
				}).join(""),
				u = ["m:".concat((t = r.getAttribute("method")) !== null && t !== void 0 ? t : ""), "f:".concat(n.length), a].join("|");
			return u
		}
		var tn = "c",
			rn = "cp",
			nn = "ct",
			an = "l",
			on = "nl",
			Qr = "n",
			un = "r",
			ln = "s",
			co = "u",
			cn = "up",
			so = "c",
			fo = "f",
			$r = "n",
			po = "d",
			vo = "g",
			yr = "n",
			mo = "x",
			go = "p",
			ho = "b",
			yo = "c",
			bo = "e",
			br = "n",
			_o = "s",
			vt = 20,
			Eo = 512,
			wa = 99,
			xe, To = (xe = {}, ae(xe, tn, [2071475277, 2531075807, 2087764529, 2650702126, 897792407, 1900861264, 193440998, 181887339]), ae(xe, rn, [3710748438, 194507255, 2123698751, 2088097853]), ae(xe, nn, [3716925445, 1236122734, 1917612522]), ae(xe, an, [173246534, 1422232710, 2984385681, 2172846769]), ae(xe, on, [517084052, 3937470477]), ae(xe, un, [194507792, 1354128738, 1385023551]), ae(xe, ln, [2172845875, 2984384787, 2901189036, 3027005952, 2088000679]), ae(xe, cn, [1759493702, 1322218894]), xe);

		function Ve(e) {
			var t;
			return (t = To[e]) !== null && t !== void 0 ? t : []
		}

		function ce(e) {
			return (e != null ? e : "").slice(0, Eo).toLowerCase()
		}

		function qe(e) {
			return dn(e)
		}

		function xo(e) {
			for (var t = [], r = "", n = 0; n < e.length; n++) {
				var a = e.charCodeAt(n),
					u = a >= 97 && a <= 122 || a >= 48 && a <= 57;
				if (u) {
					r += e.charAt(n);
					continue
				}
				r.length > 0 && (t.push(r), r = "")
			}
			r.length > 0 && t.push(r);
			for (var c = new Set, d = 0; d < t.length; d++) c.add(qe(t[d])), d + 1 < t.length && c.add(qe("".concat(t[d], " ").concat(t[d + 1])));
			return c
		}

		function Be(e, t) {
			return t.some(function(r) {
				return e.has(r)
			})
		}

		function hr(e) {
			return e > wa ? "".concat(wa, "+") : String(e)
		}

		function _r(e) {
			if (I(e, HTMLSelectElement)) return "sl";
			if (I(e, HTMLTextAreaElement)) return "ta";
			if (I(e, HTMLButtonElement)) {
				var t = qe(e.type);
				return t === 2139762449 ? "s" : t === 194507792 ? "rs" : "b"
			}
			switch (qe(e.type)) {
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

		function So(e) {
			var t = e.getAttribute("action");
			if (t === null || t === "") return bo;
			try {
				return new URL(t, window.location.href).origin === window.location.origin ? _o : yo
			} catch (r) {
				return ho
			}
		}

		function Io(e) {
			var t = e.getAttribute("method"),
				r = ce(t === null || t === "" ? "get" : t),
				n = qe(r);
			return n === 193411891 ? vo : n === 2088097853 ? go : n === 1125889741 ? po : mo
		}

		function Ma(e) {
			if (e === null || e === "") return "";
			try {
				return new URL(e, window.location.href).pathname
			} catch (t) {
				return ""
			}
		}

		function Na(e) {
			var t = [],
				r = !0,
				n = !1,
				a = void 0;
			try {
				for (var u = e.attributes[Symbol.iterator](), c; !(r = (c = u.next()).done); r = !0) {
					var d = c.value;
					[2203664931, 2087944093, 2087876002, 5861160, 247325877, 3566271494].indexOf(qe(d.name)) !== -1 && t.push(ce(d.value))
				}
			} catch (f) {
				n = !0, a = f
			} finally {
				try {
					!r && u.return != null && u.return()
				} finally {
					if (n) throw a
				}
			}
			return I(e, HTMLButtonElement) ? t.push(ce(e.value), ce(e.textContent)) : I(e, HTMLInputElement) && [1516724467, 2139762449].indexOf(qe(e.type)) !== -1 && t.push(ce(e.value)), t
		}

		function Ro(e, t) {
			var r = [],
				n = Ma(e.getAttribute("action"));
			r.push(ce(e.getAttribute("id")), ce(e.getAttribute("class")), ce(e.getAttribute("name")), ce(n));
			var a = !0,
				u = !1,
				c = void 0;
			try {
				for (var d = t.slice(0, vt)[Symbol.iterator](), f; !(a = (f = d.next()).done); a = !0) {
					var s = f.value,
						m;
					(m = r).push.apply(m, X(Na(s)))
				}
			} catch (R) {
				u = !0, c = R
			} finally {
				try {
					!a && d.return != null && d.return()
				} finally {
					if (u) throw c
				}
			}
			var E = !0,
				S = !1,
				w = void 0;
			try {
				for (var b = X(e.querySelectorAll("label")).slice(0, vt)[Symbol.iterator](), C; !(E = (C = b.next()).done); E = !0) {
					var L = C.value;
					r.push(ce(L.textContent))
				}
			} catch (R) {
				S = !0, w = R
			} finally {
				try {
					!E && b.return != null && b.return()
				} finally {
					if (S) throw w
				}
			}
			return r.join(" ")
		}

		function Ao(e, t, r) {
			var n = [];
			n.push(ce(e.getAttribute("id")), ce(e.getAttribute("class")));
			var a = !0,
				u = !1,
				c = void 0;
			try {
				for (var d = t.slice(0, vt)[Symbol.iterator](), f; !(a = (f = d.next()).done); a = !0) {
					var s = f.value,
						m;
					(m = n).push.apply(m, X(Na(s)))
				}
			} catch (P) {
				u = !0, c = P
			} finally {
				try {
					!a && d.return != null && d.return()
				} finally {
					if (u) throw c
				}
			}
			var E = !0,
				S = !1,
				w = void 0;
			try {
				for (var b = r.slice(0, vt)[Symbol.iterator](), C; !(E = (C = b.next()).done); E = !0) {
					var L = C.value,
						R = Ma(L.getAttribute("href"));
					n.push(ce(L.textContent), ce(R))
				}
			} catch (P) {
				S = !0, w = P
			} finally {
				try {
					!E && b.return != null && b.return()
				} finally {
					if (S) throw w
				}
			}
			return n.join(" ")
		}

		function Pa(e, t) {
			var r = !1,
				n = !1,
				a = !1,
				u = 0,
				c = !0,
				d = !1,
				f = void 0;
			try {
				for (var s = e[Symbol.iterator](), m; !(c = (m = s.next()).done); c = !0) {
					var E = m.value;
					if (I(E, HTMLTextAreaElement)) {
						a = !0;
						continue
					}
					if (I(E, HTMLInputElement)) {
						var S = qe(E.type);
						S === 165454089 ? r = !0 : S === 2087597251 ? n = !0 : S === 1569157018 && u++
					}
				}
			} catch (R) {
				d = !0, f = R
			} finally {
				try {
					!c && s.return != null && s.return()
				} finally {
					if (d) throw f
				}
			}
			var w = u > 0,
				b = xo(t),
				C = Be(b, Ve(an)),
				L = Be(b, Ve(un));
			return L && !C && (r || w) ? un : w && u <= 1 && C ? an : w && (u > 1 || Be(b, Ve(ln))) ? ln : Be(b, Ve(tn)) ? tn : n || Be(b, Ve(cn)) ? cn : a && Be(b, Ve(rn)) ? rn : Be(b, Ve(nn)) ? nn : r && Be(b, Ve(on)) ? on : co
		}

		function Ut(e, t, r, n, a, u, c, d) {
			return [e, t, r, hr(n), hr(a), hr(u), hr(c), d].join("|")
		}

		function Ca(e, t) {
			return t.filter(function(r) {
				return e.contains(r)
			})
		}

		function wo(e, t, r) {
			var n = t.filter(function(c) {
					return I(c, HTMLInputElement) && c.type === "hidden"
				}).length,
				a = t.filter(function(c) {
					return I(c, HTMLButtonElement) || _r(c) === "s"
				}).length,
				u = t.slice(0, vt).map(_r).join(",");
			return {
				pac: Pa(t, Ao(e, t, r)),
				pad: Ut(so, yr, br, t.length, n, a, r.length, u)
			}
		}

		function Da(e) {
			if (!e) return {
				pac: Qr,
				pad: Ut($r, yr, br, 0, 0, 0, 0, "")
			};
			var t = e.closest("form");
			if (!t) {
				for (var r = [], n = e.parentElement, a = 0; n && n !== document.body && a < 5; n = n.parentElement, a++) r.push(n);
				if (r.length === 0) return {
					pac: Qr,
					pad: Ut($r, yr, br, 0, 0, 0, 0, "")
				};
				var u = r[r.length - 1],
					c = en(u).filter(function(k) {
						return !e.contains(k)
					}),
					d = Aa(u).filter(function(k) {
						return !e.contains(k)
					}),
					f = null,
					s = !0,
					m = !1,
					E = void 0;
				try {
					for (var S = r[Symbol.iterator](), w; !(s = (w = S.next()).done); s = !0) {
						var b = w.value,
							C = Ca(b, c),
							L = Ca(b, d);
						if (C.length > 0 || L.length > 0) {
							f = wo(b, C, L);
							break
						}
					}
				} catch (k) {
					m = !0, E = k
				} finally {
					try {
						!s && S.return != null && S.return()
					} finally {
						if (m) throw E
					}
				}
				return f !== null ? f : {
					pac: Qr,
					pad: Ut($r, yr, br, 0, 0, 0, 0, "")
				}
			}
			var R = en(t),
				P = R.filter(function(k) {
					return I(k, HTMLInputElement) && k.type === "hidden"
				}).length,
				M = R.filter(function(k) {
					return I(k, HTMLButtonElement) || _r(k) === "s"
				}).length,
				U = Aa(t).length,
				F = R.slice(0, vt).map(_r).join(",");
			return {
				pac: Pa(R, Ro(t, R)),
				pad: Ut(fo, Io(t), So(t), R.length, P, M, U, F)
			}
		}

		function Co(e) {
			return I(e, Element) ? e : e.parentElement
		}

		function Oo(e) {
			return "querySelectorAll" in e
		}

		function Fa(e, t) {
			var r, n = t == null ? void 0 : t.shouldIgnoreElement;
			if (n !== void 0) {
				var a = I(e, Element) ? [e] : [];
				(r = a).push.apply(r, X(e.querySelectorAll("*")));
				var u = new Set,
					c, d = !0,
					f = !1,
					s = void 0;
				try {
					for (var m = a[Symbol.iterator](), E; !(d = (E = m.next()).done); d = !0) {
						var S = E.value;
						if (c !== void 0) {
							if (c.contains(S)) {
								u.add(S);
								continue
							}
							c = void 0
						}
						n(S) && (u.add(S), c = S)
					}
				} catch (w) {
					f = !0, s = w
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

		function Wa(e, t) {
			var r = Co(e);
			return r === null || t === void 0 ? !1 : t.has(r)
		}

		function Ha(e, t) {
			var r = Fa(e, t);
			return X(e.querySelectorAll("*")).filter(function(n) {
				return !Wa(n, r)
			}).length
		}

		function Ua(e, t, r, n) {
			for (var a = "", u = Oo(e) ? Fa(e, n) : void 0, c = document.createNodeIterator(e, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT), d = c.nextNode(); d !== null && a.length < r;) {
				if (!Wa(d, u)) {
					for (var f = 0, s = d; s !== null && s !== e;) f++, s = s.parentNode;
					if (f <= t)
						if (I(d, Element)) {
							var m = d;
							a += Zr(m.tagName.toLowerCase());
							var E = !0,
								S = !1,
								w = void 0;
							try {
								for (var b = m.attributes[Symbol.iterator](), C; !(E = (C = b.next()).done); E = !0) {
									var L = C.value,
										R;
									(n == null || (R = n.shouldIgnoreAttribute) === null || R === void 0 ? void 0 : R.call(n, m, L)) !== !0 && (a += "_".concat(Zr(L.name, 2)))
								}
							} catch (P) {
								S = !0, w = P
							} finally {
								try {
									!E && b.return != null && b.return()
								} finally {
									if (S) throw w
								}
							}
							a += ">"
						} else d.nodeType === Node.TEXT_NODE && (a += "-t")
				}
				d = c.nextNode()
			}
			return a.slice(0, r)
		}

		function dn(e) {
			if (typeof e != "string") throw new TypeError("djb2: expected string, got ".concat(typeof e == "undefined" ? "undefined" : H(e)));
			for (var t = 5381, r = 0; r < e.length; r++) {
				var n = e.charCodeAt(r);
				t = t * 33 ^ n
			}
			return t >>> 0
		}

		function Ye(e) {
			return Ye = Object.setPrototypeOf ? Object.getPrototypeOf : function(r) {
				return r.__proto__ || Object.getPrototypeOf(r)
			}, Ye(e)
		}

		function Vt() {
			try {
				var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
			} catch (t) {}
			return (Vt = function() {
				return !!e
			})()
		}

		function Va(e) {
			if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
			return e
		}

		function Ba(e, t) {
			return t && (H(t) === "object" || typeof t == "function") ? t : Va(e)
		}

		function qa(e, t, r) {
			return t = Ye(t), Ba(e, Vt() ? Reflect.construct(t, r || [], Ye(e).constructor) : t.apply(e, r))
		}

		function Ja(e, t) {
			if (!I(e, t)) throw new TypeError("Cannot call a class as a function")
		}

		function Je(e, t) {
			return Je = Object.setPrototypeOf || function(n, a) {
				return n.__proto__ = a, n
			}, Je(e, t)
		}

		function Ka(e, t) {
			if (typeof t != "function" && t !== null) throw new TypeError("Super expression must either be null or a function");
			e.prototype = Object.create(t && t.prototype, {
				constructor: {
					value: e,
					writable: !0,
					configurable: !0
				}
			}), t && Je(e, t)
		}

		function Bt(e, t, r) {
			return Vt() ? Bt = Reflect.construct : Bt = function(a, u, c) {
				var d = [null];
				d.push.apply(d, u);
				var f = Function.bind.apply(a, d),
					s = new f;
				return c && Je(s, c.prototype), s
			}, Bt.apply(null, arguments)
		}

		function ja(e) {
			return Function.toString.call(e).indexOf("[native code]") !== -1
		}

		function Er(e) {
			var t = typeof Map == "function" ? new Map : void 0;
			return Er = function(n) {
				if (n === null || !ja(n)) return n;
				if (typeof n != "function") throw new TypeError("Super expression must either be null or a function");
				if (typeof t != "undefined") {
					if (t.has(n)) return t.get(n);
					t.set(n, a)
				}

				function a() {
					return Bt(n, arguments, Ye(this).constructor)
				}
				return a.prototype = Object.create(n.prototype, {
					constructor: {
						value: a,
						enumerable: !1,
						writable: !0,
						configurable: !0
					}
				}), Je(a, n)
			}, Er(e)
		}
		var za = (function(e) {
			"use strict";
			Ka(t, e);

			function t(r, n) {
				Ja(this, t);
				var a;
				return a = qa(this, t, [r]), ae(a, "code", void 0), a.name = "TurnstileError", a.code = n, a
			}
			return t
		})(Er(Error));
		var ko = RegExp("^https:\\/\\/(?:challenges(?:\\.fed)?\\.cloudflare\\.com|challenges\\.cloudflare-cn\\.com)\\/turnstile\\/v0(?:\\/.*)?\\/api\\.js", "u"),
			ac = RegExp("\\/turnstile\\/v0(?:\\/.*)?\\/api\\.js", "u");

		function x(e, t) {
			var r = "[Cloudflare Turnstile] ".concat(e, ".");
			throw new za(r, t)
		}

		function A(e) {
			console.warn("[Cloudflare Turnstile] ".concat(e))
		}

		function Ga(e, t) {
			try {
				return t()
			} catch (r) {
				try {
					A("Uncaught error in ".concat(e, ": ").concat(String(r)))
				} catch (n) {}
				return
			}
		}

		function Ne(e, t) {
			if (t !== void 0) return function() {
				for (var r = arguments.length, n = new Array(r), a = 0; a < r; a++) n[a] = arguments[a];
				Ga(e, function() {
					t.apply(void 0, X(n))
				})
			}
		}

		function sn(e) {
			if (e !== void 0) return function(t) {
				return Ga("error-callback", function() {
					return e(t)
				}) === !0
			}
		}

		function qt(e) {
			return e.startsWith(sr) ? e.slice(sr.length) : null
		}

		function te(e) {
			return "".concat(sr).concat(e)
		}

		function mt(e, t) {
			var r = !0,
				n = !1,
				a = void 0;
			try {
				for (var u = Object.getOwnPropertySymbols(e)[Symbol.iterator](), c; !(r = (c = u.next()).done); r = !0) {
					var d = c.value,
						f = Object.getOwnPropertyDescriptor(e, d),
						s = f === void 0 ? void 0 : Reflect.get(f, "value");
					if (t(s)) return s
				}
			} catch (m) {
				n = !0, a = m
			} finally {
				try {
					!r && u.return != null && u.return()
				} finally {
					if (n) throw a
				}
			}
		}

		function Jt() {
			var e = ko,
				t = document.currentScript;
			if (I(t, HTMLScriptElement) && e.test(t.src)) return t;
			var r = document.querySelectorAll("script"),
				n = !0,
				a = !1,
				u = void 0;
			try {
				for (var c = r[Symbol.iterator](), d; !(n = (d = c.next()).done); n = !0) {
					var f = d.value;
					if (I(f, HTMLScriptElement) && e.test(f.src)) return f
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

		function Xa() {
			var e = Jt();
			e === void 0 && x("Could not find Turnstile valid script tag, some features may not be available", 43777);
			var t = e.src,
				r;
			try {
				r = new URL(t)
			} catch (u) {
				x("Could not parse Turnstile script tag URL", 43777)
			}
			var n = {
				loadedAsync: !1,
				params: new URLSearchParams,
				src: t,
				url: r
			};
			(e.async || e.defer) && (n.loadedAsync = !0);
			var a = t.split("?");
			return a.length > 1 && (n.params = new URLSearchParams(a[1])), n
		}

		function re() {
			return Date.now()
		}

		function Tr(e) {
			e != null && e.iframeHost && e.iframeHost.remove()
		}

		function xr(e, t) {
			if (e.widgetMap.delete(t), e.widgetMap.size === 0) {
				var r;
				(r = e.webMcpObserver) === null || r === void 0 || r.stop(), delete e.webMcpObserver
			}
		}
		var Kt = 1,
			jt = 2,
			Pe = 0,
			Qe = 1,
			gt = 2,
			Ke = 0,
			ht = 1,
			je = 2,
			Ya = Symbol();

		function Sr(e, t) {
			Object.defineProperty(e, Ya, {
				configurable: !0,
				enumerable: !1,
				value: t
			})
		}

		function Qa(e, t) {
			var r = Object.getOwnPropertyDescriptor(e, Ya),
				n = r === void 0 ? void 0 : Reflect.get(r, "value");
			return t(n) ? n : mt(e, t)
		}

		function Lo(e) {
			return Array.isArray(e) && e.length === 3 && (typeof e[0] == "string" || e[0] === void 0) && (typeof e[1] == "boolean" || e[1] === void 0) && typeof e[2] == "boolean"
		}

		function Mo(e) {
			return Array.isArray(e) && e.length === 3 && (typeof e[0] == "string" || e[0] === void 0) && (e[1] === Kt || e[1] === jt || e[1] === void 0) && typeof e[2] == "boolean"
		}

		function yt(e) {
			var t = Qa(e, Lo);
			if (t !== void 0) return Sr(e, t), t;
			var r = [void 0, void 0, !1];
			return Sr(e, r), r
		}

		function bt(e) {
			var t = Qa(e, Mo);
			if (t !== void 0) return Sr(e, t), t;
			var r = [void 0, void 0, !1];
			return Sr(e, r), r
		}

		function zt(e, t) {
			var r = bt(e),
				n = r[Ke];
			return r[je] && n !== void 0 && n !== "" ? n : t
		}
		var $a = (function(e) {
			return e.Failure = "failure", e.Verifying = "verifying", e.Overrunning = "overrunning", e.TimeCheckCachedWarning = "timecheckcachedwarning", e.UnsupportedBrowser = "unsupportedbrowser", e.InvalidDomain = "invaliddomain", e.InvalidSitekey = "invalidsitekey", e.Custom = "custom", e
		})({});
		var Ir = ".";

		function pe(e, t) {
			return t.kills === void 0 ? !1 : "".concat(Ir).concat(t.kills).concat(Ir).includes("".concat(Ir).concat(e).concat(Ir))
		}

		function _t(e) {
			try {
				return new URL(e, window.location.href).origin
			} catch (t) {
				return
			}
		}

		function fn(e, t, r) {
			if (r === void 0 || r === "") {
				if (0) var n;
				return
			}
			e == null || e.postMessage(t, r)
		}

		function ve(e, t, r) {
			fn(e.contentWindow, t, r)
		}
		var Za = 16,
			No = 1,
			ei = 0,
			ti = 1,
			ri = 2,
			ni = 3,
			ai = 4,
			ii = 5,
			oi = 6,
			ui = 7;

		function Po(e, t) {
			try {
				var r = new Error().stack;
				return typeof r != "string" ? void 0 : [e, Math.max(0, Math.floor(re() - t)), r, No]
			} catch (n) {
				return
			}
		}

		function De(e, t) {
			return Po(e, t.turnstileLoadInitTimeTsMs)
		}

		function li(e) {
			return e[3] === void 0 ? [e[0], e[1], e[2]] : [e[0], e[1], e[2], e[3]]
		}

		function Et(e) {
			var t;
			return (t = e == null ? void 0 : e.slice(-Za).map(li)) !== null && t !== void 0 ? t : []
		}

		function Gt(e, t) {
			if (!t) return !1;
			if (e.length > 0) {
				var r = e[e.length - 1];
				if (r[0] === t[0] && r[2] === t[2]) {
					var n, a, u = ((n = r[3]) !== null && n !== void 0 ? n : 1) + ((a = t[3]) !== null && a !== void 0 ? a : 1);
					return u === r[3] ? !1 : (r[3] = u, !0)
				}
			}
			for (e.push(li(t)); e.length > Za;) e.shift();
			return !0
		}

		function Rr(e) {
			return pe("gcs", e)
		}

		function Xt(e, t) {
			return Rr(e) ? !1 : Gt(e.gcs, t)
		}

		function Do(e) {
			var t = Et(e.gcs);
			return t.length > 0 ? t : void 0
		}

		function Yt(e) {
			if (!Rr(e)) return Do(e)
		}

		function Ar(e, t) {
			if (t.isInitialized) {
				var r = Yt(t);
				if (r) {
					var n = t.shadow.querySelector("#".concat(te(e)));
					n && ve(n, {
						cs: r,
						event: "gcs",
						source: Q,
						widgetId: e
					}, t.iframeOrigin)
				}
			}
		}

		function ze(e, t, r) {
			var n = Xt(t, r);
			return n && Ar(e, t), n
		}
		var si = 12,
			Fo = "fivs",
			Wo = "tf",
			ci = "...";

		function kr(e) {
			return e.iframeHost ? e.iframeHost : e.shadow.host === e.wrapper ? e.wrapper : x("Turnstile Initialization Error", 3606)
		}

		function Ho(e) {
			return I(e.iframeHost, HTMLDivElement) && e.iframeHost !== e.wrapper
		}

		function mn(e) {
			return pe(Fo, e)
		}

		function Cr(e) {
			if (Ho(e)) {
				var t = e.iframeHost,
					r = e.mode === fe.Invisible && !mn(e) ? document.body : e.wrapper;
				t.parentNode !== r && r.appendChild(t)
			}
		}

		function fi(e) {
			var t = e.getBoundingClientRect();
			return {
				h: Math.round(t.height),
				w: Math.round(t.width),
				x: Math.round(t.left),
				y: Math.round(t.top)
			}
		}

		function gn(e) {
			return e.w > 0 && e.h > 0 && e.x + e.w > 0 && e.y + e.h > 0 && e.x < window.innerWidth && e.y < window.innerHeight
		}

		function Uo(e) {
			return e.isConnected ? gn(fi(e)) : !1
		}

		function pi(e) {
			var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 80;
			return e.length <= t ? e : "".concat(e.slice(0, t - ci.length)).concat(ci)
		}

		function hn(e, t) {
			return e ? e === t.wrapper ? "wrapper" : e === t.iframeHost ? "iframe-host" : e === t.iframe ? "iframe" : e === document.body ? "body" : e === document.documentElement ? "document-element" : e === t.wrapper.parentElement ? "wrapper-parent" : e.contains(t.wrapper) || e.contains(t.iframeHost) ? "ancestor" : "other" : null
		}

		function di(e) {
			var t = [];
			e.style.display === "none" && t.push("dn"), (e.style.visibility === "hidden" || e.style.visibility === "collapse") && t.push(e.style.visibility === "hidden" ? "vh" : "vc");
			var r = Number(e.style.opacity);
			return Number.isFinite(r) && r <= .01 && t.push("op"), e.style.contentVisibility === "hidden" && t.push("cv"), t
		}

		function Vo(e) {
			var t = [];
			return e.connected || t.push("dt"), (e.rect.w === 0 || e.rect.h === 0) && t.push("zs"), t
		}

		function Bo(e) {
			if (e === "" || e === "none") return null;
			var t;
			try {
				t = new DOMMatrixReadOnly(e)
			} catch (r) {
				return null
			}
			return t.a === 1 && t.b === 0 && t.c === 0 && t.d === 1 ? [t.e, t.f] : null
		}

		function qo(e, t, r) {
			for (var n = e, a = 0; n && a < si;) {
				var u = wr(n, t, r),
					c = Bo(u.style.transform);
				if (c && u.rect.w > 0 && u.rect.h > 0 && !u.inViewport && gn(Xe(ge({}, u.rect), {
						x: u.rect.x - c[0],
						y: u.rect.y - c[1]
					}))) return Or(u, [Wo]);
				n = n.parentElement, a += 1
			}
			return null
		}

		function vi(e, t) {
			var r, n = fi(e),
				a = window.getComputedStyle(e);
			return {
				connected: e.isConnected,
				element: (r = hn(e, t)) !== null && r !== void 0 ? r : "unknown",
				inViewport: e.isConnected && gn(n),
				rect: n,
				style: {
					contentVisibility: a.contentVisibility,
					display: a.display,
					opacity: a.opacity,
					position: a.position,
					transform: pi(a.transform),
					visibility: a.visibility
				}
			}
		}

		function mi(e, t) {
			var r, n = window.getComputedStyle(e);
			return {
				connected: e.isConnected,
				element: (r = hn(e, t)) !== null && r !== void 0 ? r : "unknown",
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
					transform: pi(n.transform),
					visibility: n.visibility
				}
			}
		}

		function wr(e, t, r) {
			var n = r.get(e);
			if (n) return n;
			var a = vi(e, t);
			return r.set(e, a), a
		}

		function Or(e, t) {
			return t.length === 0 ? null : {
				element: hi(e.element),
				reasons: t
			}
		}

		function gi(e, t, r, n) {
			var a = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : !1,
				u = di(t);
			if (t.connected || u.push("dt"), u.length > 0) return Or(t, u);
			for (var c = e.parentElement, d = 0; c && d < si;) {
				var f = n == null ? void 0 : n.get(c);
				f || (f = a ? mi(c, r) : vi(c, r), n == null || n.set(c, f));
				var s = di(f);
				if (s.length > 0) return Or(f, s);
				c = c.parentElement, d += 1
			}
			return null
		}

		function pn(e, t, r, n) {
			var a = gi(e, t, r, n);
			if (a) return a;
			if (!t.inViewport) {
				var u = qo(e, r, n);
				if (u) return u
			}
			return Or(t, Vo(t))
		}

		function Jo(e) {
			return e.mode === fe.Invisible ? {
				expectedHidden: !0,
				reason: "mi"
			} : e.params.appearance === le.InteractionOnly ? {
				expectedHidden: !0,
				reason: "ai"
			} : e.params.appearance === le.Execute && !e.isExecuting ? {
				expectedHidden: !0,
				reason: "ae"
			} : {
				expectedHidden: !1,
				reason: null
			}
		}

		function Ko(e, t) {
			return t === e.wrapper ? "wrapper" : t.isConnected ? t.parentElement === e.wrapper ? "wrapper" : t.parentElement === document.body ? "body" : "other" : "detached"
		}

		function hi(e) {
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

		function jo(e) {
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

		function vn(e, t) {
			if (!t) return null;
			var r;
			switch (e) {
				case "iframe":
					r = "i";
					break;
				case "iframeHost":
					r = "h";
					break;
				case "wrapper":
					r = "w";
					break;
				default:
					r = "u";
					break
			}
			return "".concat(r, ":").concat(t.element, ":").concat(t.reasons.join("."))
		}

		function yi(e, t) {
			var r, n, a = kr(e),
				u = {
					iframe: t,
					iframeHost: a,
					wrapper: e.wrapper
				},
				c = Jo(e),
				d = Ko(e, a),
				f = hn(a.parentElement, u),
				s = {
					height: window.innerHeight,
					visibilityState: document.visibilityState,
					width: window.innerWidth
				};
			if (c.expectedHidden) {
				var m, E;
				return {
					appearance: (m = e.params.appearance) !== null && m !== void 0 ? m : le.Always,
					expectedHidden: !0,
					expectedHiddenReason: c.reason,
					hostParent: f,
					isExecuting: e.isExecuting,
					mode: (E = e.mode) !== null && E !== void 0 ? E : null,
					mount: d,
					reasons: [],
					unexpectedHidden: !1,
					viewport: s
				}
			}
			var S = new Map,
				w = wr(e.wrapper, u, S),
				b = wr(a, u, S),
				C = wr(t, u, S),
				L = pn(e.wrapper, w, u, S),
				R = pn(a, b, u, S),
				P = pn(t, C, u, S),
				M = [d === "wrapper" ? null : "m:".concat(jo(d), ":").concat(hi(f)), vn("wrapper", L), vn("iframeHost", R), vn("iframe", P)].filter(function(U) {
					return U !== null
				});
			return {
				appearance: (r = e.params.appearance) !== null && r !== void 0 ? r : le.Always,
				expectedHidden: !1,
				expectedHiddenReason: null,
				hostParent: f,
				isExecuting: e.isExecuting,
				mode: (n = e.mode) !== null && n !== void 0 ? n : null,
				mount: d,
				reasons: X(new Set(M)),
				unexpectedHidden: M.length > 0,
				viewport: s
			}
		}

		function zo(e, t) {
			var r = kr(e);
			if (r.parentElement === document.body) return !1;
			if (!Uo(t)) return !0;
			var n = {
					iframe: t,
					iframeHost: r,
					wrapper: e.wrapper
				},
				a = new Map,
				u = mi(r, n);
			return a.set(r, u), gi(r, u, n, a, !0) !== null
		}

		function bi(e, t) {
			if (e.mode !== fe.Invisible || mn(e)) {
				Cr(e);
				return
			}
			zo(e, t) && Cr(e)
		}

		function Go(e) {
			e.style.width = "1px", e.style.height = "1px", e.style.opacity = "0.01", e.style.position = "fixed", e.style.left = "0", e.style.top = "0", e.style.visibility = "visible", e.style.pointerEvents = "none", e.style.zIndex = "-1", e.setAttribute("tabindex", "-1"), e.setAttribute("aria-hidden", "true")
		}

		function Xo(e) {
			e.style.width = "0", e.style.height = "0", e.style.opacity = "", e.style.position = "absolute", e.style.left = "", e.style.top = "", e.style.visibility = "hidden", e.style.pointerEvents = "", e.style.zIndex = "", e.setAttribute("tabindex", "-1"), e.setAttribute("aria-hidden", "true")
		}

		function yn(e, t) {
			if (t.mode === void 0 || mn(t)) {
				Xo(e);
				return
			}
			Go(e)
		}

		function $(e, t) {
			return e.indexOf(t) !== -1
		}
		var Yo = ["bg-bg", "da-dk", "de-de", "el-gr", "ja-jp", "ms-my", "ru-ru", "sk-sk", "sl-si", "sr-ba", "sw-ke", "tl-ph", "uk-ua"],
			Qo = ["ar-eg", "es-es", "cs-cz", "fa-ir", "fr-fr", "hr-hr", "hu-hu", "id-id", "it-it", "lv-lv", "nb-no", "nl-nl", "pl-pl", "pt-br", "th-th", "tr-tr", "ro-ro"],
			_i = "https://challenges.cloudflare.com",
			Ei = [_i, "https://challenges.fed.cloudflare.com", "https://challenges.cloudflare-cn.com", "https://challenges-staging.cloudflare.com"];

		function Lr(e, t, r) {
			var n, a = _i,
				u = (n = r == null ? void 0 : r.origin) !== null && n !== void 0 ? n : a;
			if (t) {
				var c;
				return (c = e["base-url"]) !== null && c !== void 0 ? c : u
			}
			return u
		}

		function bn(e, t, r, n, a, u, c, d, f, s) {
			var m = Lr(r, a, d),
				E = s !== void 0 && s !== "" ? s : u,
				S = E !== void 0 && E !== "" ? "h/".concat(encodeURIComponent(E), "/") : "",
				w = f !== void 0 && f !== "" ? "&".concat(f) : "",
				b = r["feedback-enabled"] === !1 ? "fbD" : "fbE",
				C = r.chlPageOfflabel === !0 ? "&offlabel=true" : "",
				L = typeof r._cpFb == "string" && r._cpFb !== "" ? "&cpfb=".concat(encodeURIComponent(r._cpFb)) : "";
			return "".concat(m, "/cdn-cgi/challenge-platform/").concat(S, "turnstile/f/av0/rch").concat(n, "/").concat(e, "/").concat(t, "/").concat(r.theme, "/").concat(b, "/").concat(c, "/").concat(r.size, "?lang=").concat(r.language).concat(C).concat(L).concat(w)
		}
		var _n = function(t) {
				var r, n, a, u, c = window.innerWidth < 400,
					d = t.state !== mr.FailureFeedbackCode && (t.state === mr.FailureFeedback || t.state === mr.FailureHavingTroubles || t.errorCode === void 0 || t.errorCode === 0),
					f = $(Yo, (r = (a = t.displayLanguage) === null || a === void 0 ? void 0 : a.toLowerCase()) !== null && r !== void 0 ? r : "nonexistent"),
					s = $(Qo, (n = (u = t.displayLanguage) === null || u === void 0 ? void 0 : u.toLowerCase()) !== null && n !== void 0 ? n : "nonexistent");
				return c ? $o({
					isModeratelyVerbose: s,
					isSmallerFeedback: d,
					isVerboseLanguage: f
				}) : d && f ? "680px" : d && s ? "670px" : d ? "650px" : f ? "690px" : "680px"
			},
			$o = function(t) {
				var r = t.isVerboseLanguage,
					n = t.isSmallerFeedback,
					a = t.isModeratelyVerbose;
				return n && r ? "660px" : n && a ? "620px" : n ? "600px" : r ? "770px" : a ? "740px" : "730px"
			};
		var Zo = 5e3,
			eu = "auto-troubleshoot-click";

		function tu(e, t) {
			var r = Lr(e.params, !1, t),
				n = zt(e, "g"),
				a = n === void 0 ? "" : "h/".concat(encodeURIComponent(n), "/");
			return "".concat(r, "/cdn-cgi/challenge-platform/").concat(a, "fr")
		}
		var Si = function(t, r, n, a, u) {
			var c, d, f, s, m, E, S;
			if (a === void 0 || a === "" || n === void 0 || n === "") return !1;
			var w = tu(t, u),
				b = new FormData;
			b.append("consent", "on"), b.append("origin", r), b.append("issue", eu), b.append("description", ""), b.append("rayId", n), b.append("sitekey", (c = t.params.sitekey) !== null && c !== void 0 ? c : ""), b.append("rcV", (d = t.rcV) !== null && d !== void 0 ? d : ""), t.chlPageData !== void 0 && t.chlPageData !== "" && b.append("chlPageData", t.chlPageData), b.append("cfChlOut", (f = t.cfChlOut) !== null && f !== void 0 ? f : ""), b.append("cfChlOutS", (s = t.cfChlOutS) !== null && s !== void 0 ? s : ""), t.xhrError !== void 0 && b.append("xhrError", t.xhrError), b.append("mode", (m = t.mode) !== null && m !== void 0 ? m : ""), b.append("errorCode", String((E = t.errorCode) !== null && E !== void 0 ? E : 0)), b.append("frMd", a), b.append("displayLanguage", (S = t.displayLanguage) !== null && S !== void 0 ? S : "");
			try {
				if (typeof navigator != "undefined" && typeof navigator.sendBeacon == "function" && navigator.sendBeacon(w, b)) return !0
			} catch (C) {
				A("auto feedback report: sendBeacon threw synchronously, falling through to fetch (".concat(En(C), ")"))
			}
			try {
				return fetch(w, ge({
					body: b,
					keepalive: !0,
					method: "POST",
					mode: "no-cors"
				}, Ti())), !0
			} catch (C) {
				A("auto feedback report: keepalive fetch threw synchronously, falling through to plain fetch (".concat(En(C), ")"))
			}
			try {
				fetch(w, ge({
					body: b,
					method: "POST",
					mode: "no-cors"
				}, Ti()))
			} catch (C) {
				A("auto feedback report: all transports failed (".concat(En(C), ")"))
			}
			return !1
		};

		function Ti() {
			return typeof AbortSignal == "undefined" || typeof AbortSignal.timeout != "function" ? {} : {
				signal: AbortSignal.timeout(Zo)
			}
		}

		function En(e) {
			return I(e, Error) ? e.message : "unknown error"
		}
		var Mr = null,
			Qt = 0,
			Ii = function(t) {
				if (Qt++, Qt === 1) {
					var r = t ? X(document.head.children).find(function(n) {
						return I(n, HTMLMetaElement) && n.httpEquiv.toLowerCase() === "refresh"
					}) : document.querySelector('meta[http-equiv="refresh"]');
					r && (Mr = r.getAttribute("content"), r.remove())
				}
			},
			Ri = function() {
				if (Qt > 0 && Qt--, Qt === 0 && Mr !== null) {
					var t = document.createElement("meta");
					t.httpEquiv = "refresh", t.content = Mr, Mr = null, document.head.appendChild(t)
				}
			},
			Tn = Symbol(),
			ru = "host-origin",
			xn = function(t) {
				t.feedbackPopup && !t.feedbackPopup.closed && t.feedbackPopup.close(), t.feedbackPopup = void 0, t.feedbackPopupOrigin = void 0
			};

		function Ai(e) {
			return e.endsWith("-fr") ? e : "".concat(e, "-fr")
		}

		function wi(e) {
			var t, r, n, a = (n = document.querySelector("#".concat(e))) === null || n === void 0 || (r = n.parentElement) === null || r === void 0 || (t = r.parentElement) === null || t === void 0 ? void 0 : t.parentElement;
			return I(a, HTMLDivElement) ? a : null
		}

		function xi(e) {
			if (!((typeof e == "undefined" ? "undefined" : H(e)) !== "object" || e === null)) {
				var t = Object.getOwnPropertyDescriptor(e, "cleanup"),
					r = t === void 0 ? void 0 : Reflect.get(t, "value");
				if (typeof r == "function") return function() {
					Reflect.apply(r, void 0, [])
				}
			}
		}

		function Ci(e) {
			var t, r = xi((t = Object.getOwnPropertyDescriptor(e, Tn)) === null || t === void 0 ? void 0 : t.value);
			if (r) return r;
			var n = !0,
				a = !1,
				u = void 0;
			try {
				for (var c = Object.getOwnPropertySymbols(e)[Symbol.iterator](), d; !(n = (d = c.next()).done); n = !0) {
					var f = d.value,
						s, m = xi((s = Object.getOwnPropertyDescriptor(e, f)) === null || s === void 0 ? void 0 : s.value);
					if (m) return m
				}
			} catch (E) {
				a = !0, u = E
			} finally {
				try {
					!n && c.return != null && c.return()
				} finally {
					if (a) throw u
				}
			}
		}

		function nu(e, t) {
			Object.defineProperty(e, Tn, {
				configurable: !0,
				enumerable: !1,
				value: {
					cleanup: t
				}
			})
		}

		function au(e) {
			Reflect.deleteProperty(e, Tn)
		}

		function iu(e) {
			var t = new URL(e, window.location.href),
				r = new URLSearchParams(t.hash.startsWith("#") ? t.hash.slice(1) : t.hash);
			return r.set(ru, window.location.origin), t.hash = r.toString(), t.toString()
		}
		var Sn = function(t, r, n, a, u) {
				var c, d, f = Ai(t),
					s = Lr(r.params, !1, a),
					m = zt(r, "g"),
					E = m === void 0 ? "" : "h/".concat(encodeURIComponent(m), "/"),
					S = iu("".concat(s, "/cdn-cgi/challenge-platform/").concat(E, "fr/").concat(qt(t), "/").concat(r.displayLanguage, "/").concat((d = r.params.theme) !== null && d !== void 0 ? d : r.theme, "/").concat(n));
				if (xn(r), window.top !== window.self) {
					var w = window.open(S, "_blank");
					if (w) {
						r.feedbackPopupOrigin = _t(S), r.feedbackPopup = w;
						var b = window.setInterval(function() {
							w.closed && (window.clearInterval(b), r.feedbackPopupCloseCheck = void 0, u == null || u())
						}, 500);
						r.feedbackPopupCloseCheck = b;
						return
					}
					A("Unable to open feedback report popup, falling back to the embedded feedback overlay.")
				}
				r.wrapper.parentNode || x("Cannot initialize Widget, Element not found (#".concat(t, ")."), 3074);
				var C = wi(f);
				if (C) {
					var L;
					(L = Ci(C)) === null || L === void 0 || L()
				}
				var R = document.createElement("div");
				R.style.position = "fixed", R.style.zIndex = "2147483646", R.style.width = "100vw", R.style.height = "100vh", R.style.top = "0", R.style.left = "0", R.style.transformOrigin = "center center", R.style.overflowX = "hidden", R.style.overflowY = "auto", R.style.background = "rgba(0,0,0,0.4)";
				var P = document.createElement("div");
				P.className = "cf-wrapper-turnstile-feedback", P.style.display = "table-cell", P.style.verticalAlign = "middle", P.style.width = "100vw", P.style.height = "100vh";
				var M = document.createElement("div");
				M.className = "cf-turnstile-feedback", M.id = "cf-fr-id", M.style.width = "100vw", M.style.maxWidth = "500px", M.style.height = _n(r), M.style.position = "relative", M.style.zIndex = "2147483647", M.style.backgroundColor = "#ffffff", M.style.borderRadius = "5px", M.style.left = "0px", M.style.top = "0px", M.style.overflow = "hidden", M.style.margin = "0px auto";
				var U = function() {
						M.style.height = _n(r)
					},
					F = function() {
						var q;
						au(R), r.feedbackIframeOrigin = void 0, window.removeEventListener("resize", U), (q = R.parentNode) === null || q === void 0 || q.removeChild(R), u == null || u()
					},
					k = document.createElement("iframe");
				k.id = f, k.setAttribute("src", S), k.setAttribute("title", "Turnstile feedback report"), k.setAttribute("allow", "cross-origin-isolated; fullscreen"), k.setAttribute("sandbox", "allow-same-origin allow-scripts allow-popups allow-forms"), k.setAttribute("scrolling", "yes"), k.style.borderWidth = "0px", k.style.width = "100%", k.style.height = "100%", k.style.overflow = "auto", r.feedbackIframeOrigin = _t(S);
				var O = document.createElementNS("http://www.w3.org/2000/svg", "svg");
				O.setAttribute("tabindex", "0"), O.setAttribute("role", "button"), O.setAttribute("aria-label", "Close feedback report"), O.style.position = "absolute", O.style.width = "26px", O.style.height = "26px", O.style.zIndex = "2147483647", O.style.cursor = "pointer", r.displayRtl === !0 ? O.style.left = "24px" : O.style.right = "24px", O.style.top = "24px", O.setAttribute("width", "20"), O.setAttribute("height", "20"), O.addEventListener("click", function(B) {
					B.stopPropagation(), F()
				}), O.addEventListener("keydown", function(B) {
					(B.key === "Enter" || B.key === " ") && (B.preventDefault(), B.stopPropagation(), F())
				});
				var J = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
				J.setAttribute("ry", "12"), J.setAttribute("rx", "12"), J.setAttribute("cy", "12"), J.setAttribute("cx", "12"), J.setAttribute("fill", "none"), J.setAttribute("stroke-width", "0"), O.appendChild(J);
				var j = document.createElementNS("http://www.w3.org/2000/svg", "line");
				j.setAttribute("stroke-width", "1"), j.setAttribute("fill", "none"), j.setAttribute("x1", "6"), j.setAttribute("x2", "18"), j.setAttribute("y1", "18"), j.setAttribute("y2", "5");
				var Y = document.createElementNS("http://www.w3.org/2000/svg", "line");
				Y.setAttribute("stroke-width", "1"), Y.setAttribute("fill", "none"), Y.setAttribute("x1", "6"), Y.setAttribute("x2", "18"), Y.setAttribute("y1", "5"), Y.setAttribute("y2", "18"), r.theme === vr.Light ? (j.setAttribute("stroke", "#0A0A0A"), Y.setAttribute("stroke", "#0A0A0A")) : (j.setAttribute("stroke", "#F2F2F2"), Y.setAttribute("stroke", "#F2F2F2")), O.appendChild(j), O.appendChild(Y), M.appendChild(k), M.appendChild(O), P.appendChild(M), R.appendChild(P), R.addEventListener("click", function(B) {
					I(B.target, Node) && !M.contains(B.target) && F()
				}), r.wrapper.parentNode.appendChild(R), window.addEventListener("resize", U), nu(R, F)
			},
			Oi = function(t) {
				var r, n = Ai(t),
					a = wi(n);
				if (a) {
					var u = Ci(a);
					if (u) {
						u();
						return
					}
					A("Unable to find feedback overlay cleanup handler. Removing overlay without cleanup."), (r = a.parentNode) === null || r === void 0 || r.removeChild(a)
				}
			};
		var ou = 900,
			uu = 45,
			lu = 50;

		function cu(e) {
			return I(e, ShadowRoot)
		}

		function du(e, t, r) {
			var n = e.widgetMap.get(t);
			(n == null ? void 0 : n.retryTimeout) !== void 0 && (window.clearTimeout(n.retryTimeout), n.retryTimeout = void 0), Tr(n), A("Cannot find Widget ".concat(r, ", consider using turnstile.remove() to clean up a widget.")), xr(e, t)
		}

		function su(e) {
			e.watchCatSeq++;
			var t = [],
				r = !0,
				n = !1,
				a = void 0;
			try {
				for (var u = e.widgetMap[Symbol.iterator](), c; !(r = (c = u.next()).done); r = !0) {
					var d = st(c.value, 2),
						f = d[0],
						s = d[1],
						m = te(f),
						E = s.shadow;
					if (!cu(E) || !s.wrapper.isConnected) {
						s.watchcat.missingWidgetWarning || (s.watchcat.missingWidgetWarning = !0, t.push({
							widgetElId: m,
							widgetId: f
						}));
						continue
					}
					var S = E.querySelector("#".concat(m));
					if (S === null) {
						s.watchcat.missingWidgetWarning || (s.watchcat.missingWidgetWarning = !0, t.push({
							widgetElId: m,
							widgetId: f
						}));
						continue
					}
					if (s.watchcat.seq = e.watchCatSeq, s.watchcat.lastAckedSeq === 0 && (s.watchcat.lastAckedSeq = e.watchCatSeq), !(s.isComplete || s.isFailed || s.feedbackOpen)) {
						var w = s.watchcat.seq - 1 - uu,
							b = s.watchcat.lastAckedSeq < w,
							C = s.watchcat.seq - 1 - lu,
							L = s.isOverrunning && s.watchcat.overrunBeginSeq !== 0 && s.watchcat.overrunBeginSeq < C;
						if ((s.isExecuting || !s.isInitialized || !s.isStale && !s.isExecuted) && s.watchcat.lastAckedSeq !== 0 && b || L) {
							var R, P;
							s.watchcat.lastAckedSeq = 0, s.watchcat.seq = 0, s.isExecuting = !1;
							var M = function(Ze, et) {
								console.log("Turnstile Widget seem to have ".concat(Ze, ": "), et)
							};
							M(b ? "hung" : "crashed", f);
							var U = b ? fr : pr;
							if ((P = e.internalMsgHandler) === null || P === void 0 || P.call(e, {
									code: U,
									event: "fail",
									rcV: (R = s.nextRcV) !== null && R !== void 0 ? R : Me,
									source: Q,
									widgetId: f
								}), 0) var F;
							continue
						}
						ve(S, {
							event: "meow",
							seq: e.watchCatSeq,
							source: Q,
							widgetId: f
						}, s.iframeOrigin)
					}
				}
			} catch (ye) {
				n = !0, a = ye
			} finally {
				try {
					!r && u.return != null && u.return()
				} finally {
					if (n) throw a
				}
			}
			var k = !0,
				O = !1,
				J = void 0;
			try {
				for (var j = t[Symbol.iterator](), Y; !(k = (Y = j.next()).done); k = !0) {
					var B = Y.value,
						q = B.widgetElId,
						ue = B.widgetId;
					du(e, ue, q)
				}
			} catch (ye) {
				O = !0, J = ye
			} finally {
				try {
					!k && j.return != null && j.return()
				} finally {
					if (O) throw J
				}
			}
			t.length > 0 && e.widgetMap.size === 0 && $t(e)
		}

		function In(e) {
			var t, r;
			(r = (t = e).watchCatInterval) !== null && r !== void 0 || (t.watchCatInterval = setInterval(function() {
				su(e)
			}, ou))
		}

		function $t(e) {
			var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
			e.watchCatInterval !== null && (e.widgetMap.size === 0 || t) && (clearInterval(e.watchCatInterval), e.watchCatInterval = null)
		}
		var An = Symbol();

		function Li(e) {
			return (typeof e == "undefined" ? "undefined" : H(e)) === "object" && e !== null ? e : void 0
		}

		function Rn(e) {
			return (typeof e == "undefined" ? "undefined" : H(e)) === "object" && e !== null && "widgetMap" in e && I(e.widgetMap, Map) && "upgradeAttempts" in e && typeof e.upgradeAttempts == "number" && "upgradeCompletedCount" in e && typeof e.upgradeCompletedCount == "number"
		}

		function fu(e, t) {
			Object.defineProperty(e, An, {
				configurable: !0,
				enumerable: !1,
				value: t
			})
		}

		function pu(e) {
			var t = Object.getOwnPropertyDescriptor(e, An),
				r = t === void 0 ? void 0 : Reflect.get(t, "value");
			if (Rn(r)) return r;
			var n = mt(e, Rn);
			if (n) return n
		}

		function Mi(e) {
			Reflect.deleteProperty(e, An);
			var t = !0,
				r = !1,
				n = void 0;
			try {
				for (var a = Object.getOwnPropertySymbols(e)[Symbol.iterator](), u; !(t = (u = a.next()).done); t = !0) {
					var c = u.value,
						d = Object.getOwnPropertyDescriptor(e, c),
						f = d === void 0 ? void 0 : Reflect.get(d, "value");
					Rn(f) && Reflect.deleteProperty(e, c)
				}
			} catch (s) {
				r = !0, n = s
			} finally {
				try {
					!t && a.return != null && a.return()
				} finally {
					if (r) throw n
				}
			}
		}

		function vu(e) {
			return !Number.isFinite(e.apiJsReloadBackoffMs) || e.apiJsReloadBackoffMs <= 0 ? ft : Math.min(e.apiJsReloadBackoffMs, Dt)
		}

		function mu(e) {
			return !Number.isFinite(e.apiJsReloadNextAllowedTsMs) || e.apiJsReloadNextAllowedTsMs <= 0 ? 0 : e.apiJsReloadNextAllowedTsMs
		}

		function ki(e, t) {
			var r = Reflect.get(e, t);
			return typeof r == "number" ? r : 0
		}

		function Ni(e, t) {
			var r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Jt;
			t.upgradeAttempts++;
			var n = r();
			if (!(n != null && n.parentNode)) return !1;
			var a = Li(e);
			if (!a) return !1;
			var u = n.nonce;
			fu(a, t);
			var c = new URL(n.src),
				d = document.createElement("script");
			c.searchParams.set("_upgrade", "true"), c.searchParams.set("_cb", String(Date.now())), d.async = !0, u && (d.nonce = u), d.setAttribute("crossorigin", "anonymous"), d.src = c.toString();
			try {
				return n.parentNode.replaceChild(d, n), !0
			} catch (f) {
				if (!I(f, DOMException)) throw f;
				return Mi(a), !1
			}
		}

		function Pi(e, t, r) {
			var n = Li(e);
			if (!n) return !1;
			var a = pu(n);
			if (!a) return !1;
			var u = a.apiJsMismatchReloadPending;
			t.isReady = a.isReady, t.isRecaptchaCompatibilityMode = a.isRecaptchaCompatibilityMode, t.gcs = Et(a.gcs), t.lastWidgetIdx = a.lastWidgetIdx, t.scriptWasLoadedAsync = a.scriptWasLoadedAsync, t.apiJsReloadBackoffMs = u ? ft : vu(a), t.apiJsReloadNextAllowedTsMs = mu(a), t.apiJsMismatchReloadAttempts = ki(a, "apiJsMismatchReloadAttempts"), t.apiJsMismatchReloadCompletedCount = ki(a, "apiJsMismatchReloadCompletedCount") + (u ? 1 : 0), t.apiJsMismatchReloadPending = !1, t.upgradeAttempts = a.upgradeAttempts, t.upgradeCompletedCount = a.upgradeCompletedCount + 1, t.turnstileLoadInitTimeTsMs = re();
			var c = yt(t),
				d = yt(a),
				f = c[gt];
			if (!f) {
				var s, m, E, S, w, b;
				c[gt] = d[gt], (E = (s = c)[m = Pe]) !== null && E !== void 0 || (s[m] = d[Pe]), (b = (S = c)[w = Qe]) !== null && b !== void 0 || (S[w] = d[Qe])
			}
			t.watchCatInterval = null, t.watchCatSeq = a.watchCatSeq, t.widgetMap = a.widgetMap, a.webMcpObserver !== void 0 && (t.webMcpObserver = a.webMcpObserver);
			var C = !0,
				L = !1,
				R = void 0;
			try {
				for (var P = t.widgetMap.values()[Symbol.iterator](), M; !(C = (M = P.next()).done); C = !0) {
					var U = M.value;
					U.gcs = Et(U.gcs);
					var F = bt(U);
					!f || F[ht] === jt || (c[Qe] === !0 && typeof c[Pe] == "string" ? (F[Ke] = c[Pe], F[ht] = Kt, F[je] = !0) : (F[Ke] = void 0, F[ht] = void 0, F[je] = !1))
				}
			} catch (k) {
				L = !0, R = k
			} finally {
				try {
					!C && P.return != null && P.return()
				} finally {
					if (L) throw R
				}
			}
			return $t(a, !0), a.msgHandler && window.removeEventListener("message", a.msgHandler), Mi(n), r(), !0
		}

		function wn(e) {
			return $(["auto", "dark", "light"], e)
		}

		function Cn(e) {
			return $(["auto", "never"], e)
		}

		function On(e) {
			return e > 0 && e < 9e5
		}

		function kn(e) {
			return e > 0 && e < 36e4
		}
		var gu = RegExp("^[0-9A-Za-z_-]{3,100}$", "u");

		function Di(e) {
			return gu.test(e)
		}
		var hu = RegExp("^[a-z0-9_-]{0,32}$", "iu");

		function Ln(e) {
			return e === void 0 ? !0 : typeof e == "string" && hu.test(e)
		}
		var yu = RegExp("^[a-z0-9_\\-=]{0,255}$", "iu");

		function Mn(e) {
			return e === void 0 ? !0 : typeof e == "string" && yu.test(e)
		}

		function Nn(e) {
			return $([ie.Normal, ie.Compact, ie.Invisible, ie.Flexible], e)
		}

		function Pn(e) {
			return $(["auto", "manual", "never"], e)
		}

		function Dn(e) {
			return $(["auto", "manual", "never"], e)
		}
		var bu = RegExp("^[a-z]{2,3}(?:[-_][a-z]{2})?$", "iu");

		function Fn(e) {
			return e === "auto" || bu.test(e)
		}

		function Wn(e) {
			return $(["always", "execute", "interaction-only"], e)
		}

		function Fi(e) {
			return $(["true", "false"], e)
		}

		function Hn(e) {
			return $(["render", "execute"], e)
		}
		var rd = RegExp("^[0-9a-z_\\-.]{5,2000}$", "iu");

		function Un(e) {
			var t = new URLSearchParams;
			if (0) {
				var r;
				if (r != null && r !== "") var n
			}
			if (e.params["offlabel-show-privacy"] !== void 0 && t.set("offlabel_show_privacy", String(e.params["offlabel-show-privacy"])), e.params["offlabel-show-help"] !== void 0 && t.set("offlabel_show_help", String(e.params["offlabel-show-help"])), !(t.size === 0 || t.toString() === "")) return t.toString()
		}

		function Wi(e, t) {
			if (e.isResetting = !1, t) {
				t(String(Ea));
				return
			}
			x("Could not load challenge from challenges.cloudflare.com.", 161)
		}

		function Hi(e, t) {
			return e ? t ? !0 : $(Ei, e) : !1
		}

		function Vn() {
			var e = !1,
				t = !1,
				r = !1,
				n, a = function() {
					e = !0
				},
				u = function() {
					t = !0
				},
				c = function(m) {
					typeof SubmitEvent != "undefined" && I(m, SubmitEvent) && "agentInvoked" in m && m.agentInvoked === !0 && (r = !0)
				};
			window.addEventListener("toolactivated", a), window.addEventListener("toolcancel", u), document.addEventListener("submit", c, !0);
			try {
				var d = Reflect.get(document, "modelContext");
				I(d, EventTarget) && (n = d, d.addEventListener("toolactivated", a), d.addEventListener("toolcancel", u))
			} catch (s) {}

			function f() {
				for (var s = typeof SubmitEvent == "undefined" ? void 0 : SubmitEvent.prototype, m = s !== void 0 && ("agentInvoked" in s) || ("ModelContext" in window) && typeof window.ModelContext == "function" || ("ModelContextTesting" in window) && typeof window.ModelContextTesting == "function" || ("modelContext" in document) || ("modelContextTesting" in document) || ("modelContext" in navigator) || ("modelContextTesting" in navigator), E = s !== void 0 && ("respondWith" in s) && typeof s.respondWith == "function", S = !1, w = !1, b = !1, C = !1, L = !1, R = typeof CSS != "undefined" && CSS.supports("selector(:tool-form-active)"), P = typeof CSS != "undefined" && CSS.supports("selector(:tool-submit-active)"), M = document.forms, U = 0; U < Math.min(M.length, 32); U++) {
					var F = M.item(U);
					if (!(F === null || !F.hasAttribute("toolname") || !F.hasAttribute("tooldescription"))) {
						S = !0, w || (w = F.hasAttribute("toolautosubmit")), C || (C = R && F.matches(":tool-form-active"));
						for (var k = F.elements, O = 0; O < Math.min(k.length, 128); O++) {
							var J = k.item(O);
							J !== null && (b || (b = J.hasAttribute("toolparamdescription")), L || (L = P && J.matches(":tool-submit-active")))
						}
					}
				}
				return [m, S, w, b, C, L, e, t, r, E]
			}
			return {
				snapshot: function() {
					try {
						return f()
					} catch (m) {
						return
					}
				},
				stop: function() {
					window.removeEventListener("toolactivated", a), window.removeEventListener("toolcancel", u), document.removeEventListener("submit", c, !0), n == null || n.removeEventListener("toolactivated", a), n == null || n.removeEventListener("toolcancel", u)
				}
			}
		}

		function Ui() {
			for (var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : window, t = e; t && t.top !== t && !t.location.href.startsWith("http");) t = t.top;
			return t == null ? void 0 : t.location.href
		}
		var Gi = Symbol(),
			_u = "Turnstile has already been rendered in this container. The render attempt was rejected.",
			Eu = "Turnstile skipped implicit render because a widget already exists in this container.",
			Bn = void 0,
			Tu = function(e) {
				return e.styleSheets.length
			};

		function zn(e) {
			return Reflect.get(window, e)
		}

		function Gn(e) {
			var t = zn(e);
			return typeof t == "function" ? function() {
				for (var r = arguments.length, n = new Array(r), a = 0; a < r; a++) n[a] = arguments[a];
				return Reflect.apply(t, window, n)
			} : void 0
		}

		function Vi(e, t) {
			return e == null ? t : Number(e)
		}

		function xu(e) {
			return e === "new" || e === "crashed_retry" || e === "failure_retry" || e === "stale_execute" || e === "auto_expire" || e === "auto_timeout" || e === "manual_refresh" || e === "api" || e === "check_delays" || e === "upgrade_reload" || e === "time_check_cached_warning_aux" || e === "js_cookies_missing_aux" || e === "redirecting_text_overrun"
		}

		function Su(e) {
			var t = JSON.stringify(e);
			return JSON.parse(t)
		}

		function Bi(e) {
			return (typeof e == "undefined" ? "undefined" : H(e)) === "object" && e !== null && "clearPendingApiJsReloadRequest" in e && typeof e.clearPendingApiJsReloadRequest == "function" && "rejectPendingApiJsReloadRequest" in e && typeof e.rejectPendingApiJsReloadRequest == "function" && "rearmTimedUpgrade" in e && typeof e.rearmTimedUpgrade == "function" && "reloadAfterUpgrade" in e && typeof e.reloadAfterUpgrade == "function"
		}

		function qi(e) {
			if (!((typeof e == "undefined" ? "undefined" : H(e)) !== "object" || e === null)) {
				var t = Object.getOwnPropertyDescriptor(e, Gi),
					r = t === void 0 ? void 0 : Reflect.get(t, "value");
				if (Bi(r)) return r;
				var n = mt(e, Bi);
				if (n) return n
			}
		}

		function Iu(e) {
			for (var t = window.length, r = 0; r < t; r++)
				if (e === window[r]) return !0;
			return !1
		}
		var y = {
			apiJsMismatchReloadAttempts: 0,
			apiJsMismatchReloadCompletedCount: 0,
			apiJsMismatchReloadPending: !1,
			apiJsReloadBackoffMs: ft,
			apiJsReloadNextAllowedTsMs: 0,
			apiVersion: 1,
			gcs: [],
			isReady: !1,
			isRecaptchaCompatibilityMode: !1,
			lastWidgetIdx: 0,
			scriptUrl: "undefined",
			scriptUrlParsed: void 0,
			scriptWasLoadedAsync: !1,
			turnstileLoadInitTimeTsMs: re(),
			upgradeAttempts: 0,
			upgradeCompletedCount: 0,
			watchCatInterval: null,
			watchCatSeq: 0,
			widgetMap: new Map
		};

		function Ru() {
			if (!(__c0 === void 0 || __c0.length === 0)) {
				var e = yt(y);
				e[gt] = !0, e[Pe] = __c0, e[Qe] = __c1 === !0
			}
		}
		var rr, Br, Jr;

		function Au(e) {
			var t = !0,
				r = !1,
				n = void 0;
			try {
				for (var a = y.widgetMap[Symbol.iterator](), u; !(t = (u = a.next()).done); t = !0) {
					var c = st(u.value, 2),
						d = c[0],
						f = c[1];
					if (f.wrapper.parentElement === e || f.wrapper !== e && f.wrapper.contains(e) || f.shadow.contains(e)) return d
				}
			} catch (s) {
				r = !0, n = s
			} finally {
				try {
					!t && a.return != null && a.return()
				} finally {
					if (r) throw n
				}
			}
			return null
		}

		function Nr(e) {
			if (typeof e == "string") {
				var t = qt(e);
				return t !== null && y.widgetMap.has(t) ? t : y.widgetMap.has(e) ? e : null
			}
			return Au(e)
		}

		function wu(e) {
			return e === "implicit" ? Eu : _u
		}

		function Ji(e, t) {
			return e === "explicit" && (t == null ? void 0 : t.renderSource) === "implicit"
		}

		function Xn() {
			rr !== void 0 && (window.clearTimeout(rr), rr = void 0)
		}

		function Xi() {
			var e = !0,
				t = !1,
				r = void 0;
			try {
				for (var n = y.widgetMap.values()[Symbol.iterator](), a; !(e = (a = n.next()).done); e = !0) {
					var u = a.value;
					if (u.chlPageData !== void 0 && u.chlPageData !== "") return !0
				}
			} catch (c) {
				t = !0, r = c
			} finally {
				try {
					!e && n.return != null && n.return()
				} finally {
					if (t) throw r
				}
			}
			return !1
		}

		function er(e) {
			var t = y.widgetMap.get(e),
				r = te(e);
			if (t !== void 0) {
				var n = he(t, r);
				n !== null && ve(n, {
					apiJsMismatchReloadAttempts: y.apiJsMismatchReloadAttempts,
					apiJsMismatchReloadCompletedCount: y.apiJsMismatchReloadCompletedCount,
					event: "reloadApiJsRejected",
					source: Q,
					widgetId: e
				}, t.iframeOrigin)
			}
		}

		function Yn() {
			var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
				t = e.preserveMismatchReloadPending,
				r = t === void 0 ? !1 : t;
			Jr = void 0, r || (y.apiJsMismatchReloadPending = !1), Br !== void 0 && (window.clearTimeout(Br), Br = void 0)
		}

		function Yi() {
			var e = Jr;
			Yn(), e !== void 0 && er(e)
		}

		function Cu() {
			return re() < y.apiJsReloadNextAllowedTsMs
		}

		function Ou() {
			var e = y.apiJsReloadBackoffMs,
				t = Number.isFinite(e) && e > 0 ? Math.min(e, Dt) : ft,
				r = Math.round(t * (.8 + Math.random() * .4));
			y.apiJsReloadNextAllowedTsMs = re() + r, y.apiJsReloadBackoffMs = Math.min(t * 2, Dt)
		}

		function ku(e) {
			Yn({
				preserveMismatchReloadPending: !0
			}), y.apiJsMismatchReloadPending = !0, Jr = e, Br = window.setTimeout(function() {
				Yi()
			}, ma)
		}

		function Qn() {
			Xn(), !Xi() && (rr = window.setTimeout(function() {
				rr = void 0, eo()
			}, ha))
		}

		function qn(e, t) {
			$i(e, t, "")
		}
		var $n = [];

		function Ki() {
			y.isReady = !0;
			var e = !0,
				t = !1,
				r = void 0;
			try {
				for (var n = $n[Symbol.iterator](), a; !(e = (a = n.next()).done); e = !0) {
					var u = a.value;
					u()
				}
			} catch (c) {
				t = !0, r = c
			} finally {
				try {
					!e && n.return != null && n.return()
				} finally {
					if (t) throw r
				}
			}
		}

		function ji(e, t) {
			e.onerror = function() {
				Wi(t, t.cbError)
			}
		}

		function Qi(e, t) {
			var r, n = (r = e.params["response-field"]) !== null && r !== void 0 ? r : !0,
				a = y.isRecaptchaCompatibilityMode,
				u = "".concat(t, "_response"),
				c = "".concat(t, "_g_response"),
				d = (!n || I(document.querySelector("#".concat(u)), HTMLInputElement)) && (!a || I(document.querySelector("#".concat(c)), HTMLInputElement));
			if (!(e.responseElementsBuilt && d)) {
				if (n && !I(document.querySelector("#".concat(u)), HTMLInputElement)) {
					var f, s = document.createElement("input");
					s.type = "hidden", s.name = (f = e.params["response-field-name"]) !== null && f !== void 0 ? f : pa, s.id = u, e.wrapper.appendChild(s)
				}
				if (a && !I(document.querySelector("#".concat(c)), HTMLInputElement)) {
					var m = document.createElement("input");
					m.type = "hidden", m.name = va, m.id = c, e.wrapper.appendChild(m)
				}
				e.responseElementsBuilt = !0
			}
		}

		function $i(e, t, r) {
			Qi(e, t);
			var n = document.querySelector("#".concat(t, "_response"));
			if (n !== null && I(n, HTMLInputElement) && (n.value = r), y.isRecaptchaCompatibilityMode) {
				var a = document.querySelector("#".concat(t, "_g_response"));
				a !== null && I(a, HTMLInputElement) && (a.value = r)
			}
		}

		function tr(e) {
			return e.chlPageData !== void 0 && e.chlPageData !== ""
		}

		function Lu(e) {
			return !tr(e) && !pe("pac", e)
		}

		function Pr(e, t) {
			var r, n = (r = t.params.size) !== null && r !== void 0 ? r : ie.Normal,
				a = t.mode;
			switch (a) {
				case fe.NonInteractive:
				case fe.Managed:
					var u;
					switch (e.style.display = "", e.style.opacity = "", e.style.position = "", e.style.left = "", e.style.top = "", e.style.visibility = "", e.style.pointerEvents = "", e.style.zIndex = "", e.setAttribute("tabindex", String((u = t.params.tabindex) !== null && u !== void 0 ? u : 0)), e.removeAttribute("aria-hidden"), n) {
						case ie.Compact:
							e.style.width = "150px", e.style.height = "140px";
							break;
						case ie.Invisible:
							x('Invalid value for parameter "size", expected "'.concat(ie.Compact, '", "').concat(ie.Flexible, '", or "').concat(ie.Normal, '", got "').concat(n, '"'), 2817);
						case ie.Normal:
							e.style.width = "300px", e.style.maxWidth = "100%", e.style.height = "65px";
							break;
						case ie.Flexible:
							e.style.width = "100%", e.style.maxWidth = "100vw", e.style.minWidth = "300px", e.style.height = "65px";
							break;
						default:
							break
					}
					break;
				case fe.Invisible:
					yn(e, t);
					break;
				default:
					x('Invalid value for parameter "mode", expected "'.concat(fe.NonInteractive, '", "').concat(fe.Managed, '" or "').concat(fe.Invisible, '", got "').concat(String(a), '"'), 2818)
			}
		}

		function Jn(e, t) {
			yn(e, t)
		}

		function Mu(e, t) {
			var r = t.get("turnstile_iframe_alt");
			r !== void 0 && r !== "" && (e.title = r)
		}

		function he(e, t) {
			return e.shadow.querySelector("#".concat(t))
		}

		function zi(e, t, r) {
			ve(t, {
				event: "requestTurnstileResults",
				source: Q,
				widgetId: r
			}, e.iframeOrigin)
		}

		function Nu(e, t) {
			var r, n;
			return (r = (n = e.wrapper.parentNode) === null || n === void 0 ? void 0 : n.querySelector("#".concat(t, "-fr"))) !== null && r !== void 0 ? r : null
		}

		function Pu(e) {
			var t, r;
			return ((r = e.feedbackPopup) === null || r === void 0 ? void 0 : r.closed) === !0 ? (e.feedbackPopup = void 0, e.feedbackPopupOrigin = void 0, null) : (t = e.feedbackPopup) !== null && t !== void 0 ? t : null
		}

		function qr(e, t) {
			var r, n, a = (r = (n = Nu(e, t)) === null || n === void 0 ? void 0 : n.contentWindow) !== null && r !== void 0 ? r : null;
			if (a !== null) return {
				targetOrigin: e.feedbackIframeOrigin,
				targetWindow: a
			};
			var u = Pu(e);
			return {
				targetOrigin: u === null ? void 0 : e.feedbackPopupOrigin,
				targetWindow: u
			}
		}

		function Kn(e) {
			return typeof e == "string" ? e.slice(0, 8192) : void 0
		}

		function Du(e) {
			if ((typeof e == "undefined" ? "undefined" : H(e)) !== "object" || e === null) return !1;
			var t = e;
			return t.source === Q && typeof t.event == "string" && typeof t.widgetId == "string"
		}

		function Fu(e) {
			return e.isTrusted && Du(e.data)
		}

		function Wu(e) {
			return Hi(e.origin, !1)
		}

		function Hu(e, t, r) {
			var n, a, u = (n = (a = he(t, r)) === null || a === void 0 ? void 0 : a.contentWindow) !== null && n !== void 0 ? n : null,
				c = qr(t, r).targetWindow,
				d = function(E) {
					return E !== null && e.source === E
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

		function jn() {
			return Ui(window)
		}

		function Dr(e, t, r) {
			return e === null ? t : Fi(e) ? e === "true" : (A(r(e)), t)
		}

		function Uu() {
			try {
				var e = Jt();
				if (!e) return;
				var t = e.src,
					r = !0,
					n = !1,
					a = void 0;
				try {
					for (var u = performance.getEntriesByType("resource")[Symbol.iterator](), c; !(r = (c = u.next()).done); r = !0) {
						var d = c.value;
						if (I(d, PerformanceResourceTiming) && d.name.includes(t)) return d
					}
				} catch (f) {
					n = !0, a = f
				} finally {
					try {
						!r && u.return != null && u.return()
					} finally {
						if (n) throw a
					}
				}
			} catch (f) {
				return
			}
		}
		var Zi = (function() {
				var e = Uu(),
					t = new WeakMap,
					r = new WeakMap,
					n = new WeakMap,
					a = new WeakSet,
					u = new WeakSet;

				function c(l) {
					var i;
					(i = n.get(l)) === null || i === void 0 || i(), n.delete(l)
				}

				function d(l) {
					var i = t.get(l);
					if (!(!a.has(l) || !u.has(l) || i === void 0 || l.autoFeedbackSent === !0 || pe("feedback-report-auto-submit", l))) {
						var p = Si(l, i.feedbackOrigin, i.rayId, l.frMd, y.scriptUrlParsed);
						p && (l.autoFeedbackSent = !0, c(l), a.delete(l), t.delete(l), u.delete(l))
					}
				}

				function f(l) {
					if (c(l), !(t.get(l) === void 0 || l.autoFeedbackSent === !0)) {
						var i = function(h) {
							h.isTrusted && (a.add(l), d(l))
						};
						window.addEventListener("keydown", i, !0), window.addEventListener("mousemove", i, !0), window.addEventListener("touchstart", i, !0), n.set(l, function() {
							window.removeEventListener("keydown", i, !0), window.removeEventListener("mousemove", i, !0), window.removeEventListener("touchstart", i, !0)
						})
					}
				}

				function s(l, i, p, h, v, o) {
					return ra(function() {
						var g, N, _, D, W, Z, K, be, _e, Ie, He, de;
						return ca(this, function(ne) {
							switch (ne.label) {
								case 0:
									if (N = function(Ae, Ee) {
											var z = y.widgetMap.get(i);
											z !== l || z.isComplete || z.isResetting || z.response !== h || (!Ae && Ee !== void 0 && Ee !== "" && A(Ee), L(z, p, Ae))
										}, _ = l.params.sitekey, D = jn(), D === void 0 || D === "") return A("Cannot determine Turnstile's embedded location, aborting clearance redemption."), L(l, p, !1), [2];
									W = zt(l, "g"), Z = W === void 0 ? "" : "h/".concat(encodeURIComponent(W), "/"), K = new URL(D), be = "https", _e = "", Ie = "".concat(be, "://").concat(K.host, "/cdn-cgi/challenge-platform/").concat(Z, "c/").concat(o).concat(_e), ne.label = 1;
								case 1:
									return ne.trys.push([1, 3, , 4]), [4, fetch(Ie, {
										body: JSON.stringify({
											secondaryToken: v,
											sitekey: _
										}),
										headers: {
											"Content-Type": "application/json"
										},
										method: "POST",
										redirect: "manual"
									})];
								case 2:
									return He = ne.sent(), He.status === 200 ? N(!0) : N(!1, "Cannot determine Turnstile's embedded location, aborting clearance redemption, are you running Turnstile on a Cloudflare Zone?"), [3, 4];
								case 3:
									return de = ne.sent(), N(!1, "Error contacting Turnstile, aborting clearance redemption."), [3, 4];
								case 4:
									return [2]
							}
						})
					})()
				}

				function m(l, i, p) {
					if (l.params.retry === gr.Auto || p) {
						var h;
						if (l.feedbackOpen) {
							l.pendingRetry = {
								crashed: p
							};
							return
						}
						var v = p ? 0 : 1e3 * 2 + ((h = l.params["retry-interval"]) !== null && h !== void 0 ? h : 0);
						l.retryTimeout = window.setTimeout(function() {
							var o = p ? oe.CrashedRetry : oe.FailureRetry;
							ue(o, i)
						}, v)
					}
				}

				function E(l, i, p) {
					return l.params.execution === Wt.Render ? !0 : (i === oe.CrashedRetry || i === oe.FailureRetry || i === oe.CheckDelays || i === oe.UpgradeReload) && l.params.execution === Wt.Execute && p
				}

				function S(l, i) {
					var p = l.params._fbCb;
					typeof p == "function" ? p(l.feedbackOpen) : window.postMessage({
						event: l.feedbackOpen ? "feedbackOpen" : "feedbackClose",
						source: Q,
						widgetId: i
					}, "*")
				}

				function w(l, i, p) {
					if (l.feedbackOpen) {
						if (l.feedbackOpen = !1, c(l), a.delete(l), t.delete(l), u.delete(l), l.feedbackPopupCloseCheck !== void 0 && (window.clearInterval(l.feedbackPopupCloseCheck), l.feedbackPopupCloseCheck = void 0), Ri(), l.pendingRetry) {
							var h = l.pendingRetry.crashed;
							l.pendingRetry = void 0, m(l, i, h)
						}
						S(l, p)
					}
				}

				function b(l, i, p) {
					Oi(i), xn(l), w(l, i, p)
				}

				function C(l, i, p, h, v) {
					if (qr(l, i).targetWindow) {
						A("A feedback report form is already opened for this widget.");
						return
					}
					if (l.feedbackOpen && b(l, i, p), Sn(i, l, h, y.scriptUrlParsed, function() {
							w(l, i, p)
						}), v !== void 0 && l.autoFeedbackSent !== !0 && !pe("feedback-report-auto-submit", l) ? t.set(l, {
							feedbackOrigin: h,
							rayId: v
						}) : t.delete(l), l.feedbackOpen = !0, l.retryTimeout !== void 0) {
						var o, g;
						clearTimeout(l.retryTimeout), l.retryTimeout = void 0, (g = (o = l).pendingRetry) !== null && g !== void 0 || (o.pendingRetry = {
							crashed: !1
						})
					}
					Ii(tr(l)), S(l, p)
				}

				function L(l, i, p) {
					var h = l.response;
					h === void 0 && x("[Internal Error] Widget was completed but no response was given", 1362), l.isExecuting = !1, l.isComplete = !0;
					var v = function() {
							var N;
							$i(l, i, h), (N = l.cbSuccess) === null || N === void 0 || N.call(l, h, p)
						},
						o = l.params._cpcCb;
					tr(l) && typeof o == "function" ? o(v) : v()
				}

				function R(l) {
					if (!l) return [];
					for (var i = l.attributes, p = i.length, h = new Array(p), v = 0; v < p; v++) h[v] = i[v].name;
					return h
				}

				function P() {
					for (var l = {}, i = [], p = document.querySelectorAll("*"), h = 0; h < p.length && i.length < 50; h++) {
						var v = p[h].tagName.toLowerCase();
						v.includes("-") && !l[v] && (l[v] = !0, i.push(v))
					}
					return i
				}

				function M(l, i, p) {
					if (l.rcV = i, 0) var h
				}
				var U = function(i) {
						var p = Reflect.get(i, "source");
						if (p === Q) {
							var h = Reflect.get(i, "widgetId");
							if (!(typeof h != "string" || h === "" || !y.widgetMap.has(h))) {
								var v = te(h),
									o = y.widgetMap.get(h);
								if (o !== void 0) switch (i.event) {
									case "init": {
										o.widgetInitStartTimeTsMs = re(), o.kills = i.kills, Rr(o) && (o.gcs.length = 0);
										var g = he(o, v);
										g || x("Cannot initialize Widget, Element not found (#".concat(v, ")."), 3074), o.mode = i.mode, o.nextRcV = i.nextRcV, o.mode === fe.Invisible && o.params["refresh-expired"] === pt.Manual && A("refresh-expired=manual is impossible in invisible mode, consider using '".concat(pt.Auto, "' or '").concat(pt.Never, ".'")), o.mode !== fe.Managed && o.params["refresh-timeout"] !== Ft.Auto && A("setting refresh-timeout has no effect on an invisible/non-interactive widget and will be ignored."), o.params.appearance === le.Always || o.isExecuting && o.params.appearance === le.Execute ? Pr(g, o) : Jn(g, o), bi(o, g);
										var N = he(o, v);
										N || x("Received state for an unknown widget: ".concat(i.widgetId), 3078), ve(N, {
											event: "init",
											source: Q,
											widgetId: i.widgetId
										}, o.iframeOrigin);
										break
									}
									case "translationInit": {
										var _ = o.shadow.querySelector("#".concat(v));
										I(_, HTMLElement) || x("Cannot initialize Widget, Element not found (#".concat(v, ")."), 3074);
										var D = new Map;
										o.displayLanguage = i.displayLanguage, o.displayRtl = i.displayRtl, Object.keys(i.translationData).forEach(function(dt) {
											D.set(dt, i.translationData[dt])
										}), Mu(_, D);
										break
									}
									case "languageUnsupported": {
										A("Language ".concat(o.params.language, " is not supported, falling back to: ").concat(i.fallback, ".")), o.displayLanguage = i.fallback;
										break
									}
									case "reject": {
										var W = o.shadow.querySelector("#".concat(v));
										o.isExecuting = !1, I(W, HTMLElement) || x("Cannot initialize Widget, Element not found (#".concat(v, ")."), 3075);
										var Z = Reflect.get(i, "reason");
										if (Z === "unsupported_browser") {
											var K;
											(K = o.cbUnsupported) === null || K === void 0 || K.call(o)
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
										if (M(o, Me, i.widgetId), o.response = i.token, i.aC !== void 0 && i.aC !== "") {
											var be;
											(be = o.assetCtxCallback) === null || be === void 0 || be.call(o, i.aC)
										}
										if (i.scs !== void 0 && i.scs !== "" && !pe("scs", o) && (o.scs = i.scs, o.params["session-continuity-persist"] === !0 && !pe("scs_persist", o))) {
											var _e = o.params.sitekey;
											if (_e !== null && _e !== "") {
												var Ie = "".concat(Yr).concat(_e);
												try {
													localStorage.setItem(Ie, i.scs)
												} catch (dt) {}
											}
										}
										i.sToken !== void 0 && i.sToken !== "" ? s(o, i.widgetId, v, i.token, i.sToken, i.chlId) : L(o, v, !1);
										break
									}
									case "fail": {
										var He = Reflect.get(i, "rcV");
										if (typeof He == "string" && He !== "" && M(o, He, h), i.cfChlOut !== void 0 && i.cfChlOut !== "" && (o.cfChlOut = i.cfChlOut), i.cfChlOutS !== void 0 && i.cfChlOutS !== "" && (o.cfChlOutS = i.cfChlOutS), o.xhrError = Kn(i.xhrError), i.code !== void 0 && i.code !== 0 && (o.errorCode = i.code), i.aC !== void 0 && i.aC !== "") {
											var de;
											(de = o.assetCtxCallback) === null || de === void 0 || de.call(o, i.aC)
										}
										o.isExecuting = !1, o.isFailed = !0, o.isInitialized = !0, i.frMd !== void 0 && i.frMd !== "" && (o.frMd = i.frMd);
										var ne = o.params.sitekey,
											Re = o.chlPageData,
											Ae = o.frMd,
											Ee = i.rayId;
										if (Re !== void 0 && Ee !== void 0 && ne !== null && Ae !== void 0) {
											var z, tt, we, me, St;
											(me = (St = o.params)._cplCb) === null || me === void 0 || me.call(St, {
												cfChlOut: (z = o.cfChlOut) !== null && z !== void 0 ? z : "",
												cfChlOutS: (tt = o.cfChlOutS) !== null && tt !== void 0 ? tt : "",
												chlPageData: Re,
												errorCode: o.errorCode,
												frMd: Ae,
												rayId: Ee,
												rcV: (we = o.rcV) !== null && we !== void 0 ? we : "",
												sitekey: ne,
												xhrError: o.xhrError
											})
										}
										qn(o, v);
										var It = o.cbError,
											T = i.code === fr || i.code === pr,
											rt = i.code !== _a;
										if (T) {
											var nt = he(o, v);
											nt && ve(nt, {
												event: "forceFail",
												source: Q,
												widgetId: i.widgetId
											}, o.iframeOrigin)
										}
										if (It !== void 0) {
											var Rt, Ce = he(o, v),
												nr = It(String((Rt = i.code) !== null && Rt !== void 0 ? Rt : Ta)) === !0;
											!nr && i.code !== void 0 && i.code !== 0 && A("Error: ".concat(i.code, ".")), rt && (!nr || o.params.retry === gr.Auto && !o.isResetting) && Ce !== null && y.widgetMap.get(h) === o && he(o, v) === Ce && m(o, v, T)
										} else i.code !== void 0 && i.code !== 0 ? (rt && m(o, v, T), x("Error: ".concat(i.code), 3076)) : m(o, v, !1);
										break
									}
									case "feedbackInit": {
										i.cfChlOut !== void 0 && i.cfChlOut !== "" && (o.cfChlOut = i.cfChlOut, o.xhrError = void 0), i.cfChlOutS !== void 0 && i.cfChlOutS !== "" && (o.cfChlOutS = i.cfChlOutS);
										var ar = Kn(i.xhrError);
										ar !== void 0 && (o.xhrError = ar), C(o, v, h, i.feedbackOrigin, i.rayId);
										break
									}
									case "feedbackActivity": {
										a.add(o), d(o);
										break
									}
									case "requestFeedbackData": {
										u.add(o), f(o);
										var ir = he(o, v);
										I(ir, HTMLElement) || x("Received state for an unknown widget: #".concat(v, " / ").concat(i.widgetId), 3078), zi(o, ir, i.widgetId), d(o);
										break
									}
									case "turnstileResults": {
										var At, wt, Ct, Ot, Te = {
												cfChlOut: (At = o.cfChlOut) !== null && At !== void 0 ? At : i.cfChlOut,
												cfChlOutS: (wt = o.cfChlOutS) !== null && wt !== void 0 ? wt : i.cfChlOutS,
												errorCode: o.errorCode,
												frMd: (Ct = o.frMd) !== null && Ct !== void 0 ? Ct : i.frMd,
												rayId: i.rayId,
												rcV: i.rcV,
												sitekey: i.sitekey,
												xhrError: o.cfChlOut === void 0 ? Kn(i.xhrError) : o.xhrError
											},
											Ue = r.get(o);
										r.delete(o);
										var se = (Ot = i.pageFrMd) !== null && Ot !== void 0 ? Ot : Te.frMd;
										Ue && se && Te.rayId && o.chlPageData !== void 0 && o.chlPageData !== "" && Ue(Xe(ge({}, Te), {
											chlPageData: o.chlPageData,
											frMd: se
										}));
										var kt = qr(o, v),
											or = kt.targetOrigin,
											Lt = kt.targetWindow;
										if (!Lt) break;
										fn(Lt, Xe(ge({}, Te), {
											chlPageData: o.chlPageData,
											event: "feedbackData",
											mode: i.mode,
											source: Q,
											widgetId: i.widgetId
										}), or);
										break
									}
									case "closeFeedbackReportIframe": {
										var at = qr(o, v).targetWindow;
										at || x("Received state for an unknown widget: ".concat(i.widgetId), 3078), b(o, v, i.widgetId);
										break
									}
									case "tokenExpired": {
										var Ge, ur = i.token;
										o.isExpired = !0, (Ge = o.cbExpired) === null || Ge === void 0 || Ge.call(o, ur), o.params["refresh-expired"] === pt.Auto && !o.isResetting && ue(oe.AutoExpire, v);
										break
									}
									case "interactiveTimeout": {
										M(o, Me, i.widgetId), qn(o, v);
										var it = o.cbTimeout;
										if (it ? it() : o.params["refresh-timeout"] === Ft.Never && !o.isResetting && A("The widget encountered an interactive timeout and is set to never refresh. Consider defining a timeout handler and resetting the widget upon timeout as solving a widget in a timed-out state is going to fail."), o.params["refresh-timeout"] === Ft.Auto && !o.isResetting) {
											var ot = o.cbAfterInteractive;
											ot == null || ot(), ue(oe.AutoTimeout, v)
										}
										break
									}
									case "refreshRequest": {
										M(o, Me, i.widgetId), b(o, v, i.widgetId), ue(oe.ManualRefresh, v);
										break
									}
									case "reloadRequest": {
										M(o, i.nextRcV, i.widgetId), ue(xu(i.trigger) ? i.trigger : oe.Api, v);
										break
									}
									case "reloadApiJsRequest": {
										if (pe("reload", o)) {
											er(i.widgetId);
											break
										}
										if (Jr !== void 0) {
											er(i.widgetId);
											break
										}
										if (Cu()) {
											er(i.widgetId);
											break
										}
										eo() ? (y.apiJsMismatchReloadAttempts++, Ou(), ku(i.widgetId)) : er(i.widgetId);
										break
									}
									case "interactiveBegin": {
										var Mt, ut = o.shadow.querySelector("#".concat(v));
										I(ut, HTMLElement) || x("Cannot layout widget, Element not found (#".concat(v, ")."), 3076), (Mt = o.cbBeforeInteractive) === null || Mt === void 0 || Mt.call(o), o.params.appearance === le.InteractionOnly && Pr(ut, o);
										break
									}
									case "interactiveEnd": {
										var Oe;
										(Oe = o.cbAfterInteractive) === null || Oe === void 0 || Oe.call(o);
										break
									}
									case "widgetStale": {
										o.isStale = !0;
										break
									}
									case "requestExtraParams": {
										var lt, ct;
										o.widgetParamsStartTimeTsMs = re();
										var ke = he(o, v);
										ke || x("Received state for an unknown widget: ".concat(i.widgetId), 3078), o.isResetting = !1;
										var jr = {},
											lr = re(),
											G = yi(o, ke),
											ee = Lu(o) ? Da(o.wrapper) : void 0,
											Nt = ((ct = (lt = y).webMcpObserver) !== null && ct !== void 0 ? ct : lt.webMcpObserver = Vn()).snapshot(),
											cr = [P(), R(document.body.parentElement), document.referrer, La(o.wrapper), window.self !== window.top, window.location.href, document.querySelectorAll("meta").length, ee == null ? void 0 : ee.pac, ee == null ? void 0 : ee.pad, Ua(document, xa, Sa, Bn), document.scripts.length, kr(o).shadowRoot === null, Tu(document, Bn), "".concat(document.title.length, "|").concat(dn(document.title)), Ha(document, Bn), G.appearance, G.expectedHidden, G.hostParent, G.expectedHiddenReason, G.isExecuting, G.mode, G.mount, G.reasons, G.unexpectedHidden, G.viewport.height, G.viewport.visibilityState, G.viewport.width, ka(o.wrapper), Oa(o.wrapper).slice(0, Ia), window.innerWidth].concat(X(Nt === void 0 ? [] : [Nt])),
											Le = o.scs;
										if ((Le === void 0 || Le === "") && o.params["session-continuity-persist"] === !0 && !pe("scs_persist", o)) {
											var zr = o.params.sitekey;
											if (zr !== null && zr !== "") {
												var io = "".concat(Yr).concat(zr);
												try {
													var Gr;
													Le = (Gr = localStorage.getItem(io)) !== null && Gr !== void 0 ? Gr : void 0
												} catch (dt) {}
											}
										}
										Le !== void 0 && Le !== "" && Le.length > Ra && (Le = void 0), ve(ke, ge({
											action: o.action,
											apiJsMismatchReloadAttempts: y.apiJsMismatchReloadAttempts,
											apiJsMismatchReloadCompletedCount: y.apiJsMismatchReloadCompletedCount,
											apiJsResourceTiming: e === void 0 ? void 0 : Su(e),
											appearance: o.params.appearance,
											au: y.scriptUrl,
											cData: o.cData,
											ch: "17ee31ac63b7",
											chlPageData: o.chlPageData,
											cs: Yt(o),
											event: "extraParams",
											execution: o.params.execution,
											"expiry-interval": o.params["expiry-interval"],
											language: o.params.language,
											rcV: o.rcV,
											"refresh-expired": o.params["refresh-expired"],
											"refresh-timeout": o.params["refresh-timeout"],
											retry: o.params.retry,
											"retry-interval": o.params["retry-interval"],
											scs: Le,
											source: Q,
											timeExtraParamsMs: re() - o.widgetRenderStartTimeTsMs,
											timeInitMs: o.widgetInitStartTimeTsMs - o.widgetRenderEndTimeTsMs,
											timeLoadInitMs: re() - y.turnstileLoadInitTimeTsMs,
											timeParamsMs: o.widgetParamsStartTimeTsMs - o.widgetInitStartTimeTsMs,
											timeRenderMs: o.widgetRenderEndTimeTsMs - o.widgetRenderStartTimeTsMs,
											timeTiefMs: re() - lr,
											upgradeAttempts: y.upgradeAttempts,
											upgradeCompletedCount: y.upgradeCompletedCount,
											url: jn(),
											wPr: cr,
											widgetId: i.widgetId
										}, jr), o.iframeOrigin), J(o, i.widgetId, ke), o.isInitialized = !0;
										var ea = o.params._cpoCb;
										tr(o) && typeof ea == "function" && ea(function(dt) {
											o.isInitialized && !o.isComplete && !o.isFailed && o.wrapper.isConnected && (r.set(o, dt), zi(o, ke, h))
										});
										break
									}
									default:
										break
								}
							}
						}
					},
					F = function(i) {
						if (Fu(i)) {
							var p = i.data;
							if (!Wu(i)) {
								A("Ignored message from wrong origin: ".concat(i.origin, "."));
								return
							}
							if (!(p.widgetId === "" || !y.widgetMap.has(p.widgetId))) {
								var h = te(p.widgetId),
									v = y.widgetMap.get(p.widgetId);
								if (v !== void 0) {
									if (!Hu(i, v, h)) {
										A("Ignored message from unexpected source for event: ".concat(p.event, "."));
										return
									}
									U(p)
								}
							}
						}
					};
				y.msgHandler = F, y.internalMsgHandler = U, window.addEventListener("message", F);

				function k() {
					var l = "abcdefghijklmnopqrstuvwxyz0123456789",
						i = l.length,
						p;
					do {
						p = "";
						for (var h = 0; h < 5; h++) p += l.charAt(Math.floor(Math.random() * i))
					} while (y.widgetMap.has(p));
					return p
				}

				function O(l) {
					var i;
					if (typeof l == "string") {
						var p = Nr(l);
						if (p !== null) return p;
						try {
							var h = document.querySelector(l);
							return h === null ? null : O(h)
						} catch (o) {
							return null
						}
					}
					if (I(l, Element)) return Nr(l);
					var v = !!l;
					return v || y.widgetMap.size === 0 ? null : (i = Kr()) !== null && i !== void 0 ? i : null
				}

				function J(l, i, p) {
					for (; l.msgQueue.length > 0;) {
						var h = l.msgQueue.pop();
						ve(p, {
							cs: h === Ht.Execute ? Yt(l) : void 0,
							event: h,
							source: Q,
							widgetId: i
						}, l.iframeOrigin)
					}
				}

				function j(l) {
					return l.isExecuting
				}

				function Y(l, i) {
					if (i) {
						var p = ["retry-interval", "retry", "size", "theme", "tabindex", "execution", "refresh-expired", "refresh-timeout", "response-field-name", "response-field", "language", "base-url", "appearance", "sitekey", "feedback-enabled", "_tcsrp"],
							h = [],
							v = !0,
							o = !1,
							g = void 0;
						try {
							for (var N = p[Symbol.iterator](), _; !(v = (_ = N.next()).done); v = !0) {
								var D = _.value;
								Object.getOwnPropertyDescriptor(i, D) !== void 0 && i[D] !== void 0 && i[D] !== l.params[D] && h.push(D)
							}
						} catch (W) {
							o = !0, g = W
						} finally {
							try {
								!v && N.return != null && N.return()
							} finally {
								if (o) throw g
							}
						}
						h.length > 0 && x("The parameters ".concat(p.join(","), " is/are not allowed be changed between the calls of render() and execute() of a widget.\n    Consider rendering a new widget if you want to change the following parameters ").concat(h.join(",")), 3618), i.action !== void 0 && i.action !== "" && (Ln(i.action) || x('Invalid input for optional parameter "action", got "'.concat(i.action, '"'), 3604), l.action = i.action), i.cData !== void 0 && i.cData !== "" && (Mn(i.cData) || x('Invalid input for optional parameter "cData", got "'.concat(i.cData, '"'), 3605), l.cData = i.cData), i["after-interactive-callback"] !== void 0 && (l.cbAfterInteractive = Ne("after-interactive-callback", i["after-interactive-callback"])), i["before-interactive-callback"] !== void 0 && (l.cbBeforeInteractive = Ne("before-interactive-callback", i["before-interactive-callback"])), i.callback !== void 0 && (l.cbSuccess = i.callback), i["expired-callback"] !== void 0 && (l.cbExpired = Ne("expired-callback", i["expired-callback"])), i["timeout-callback"] !== void 0 && (l.cbTimeout = Ne("timeout-callback", i["timeout-callback"])), i["error-callback"] !== void 0 && (l.cbError = sn(i["error-callback"])), i["unsupported-callback"] !== void 0 && (l.cbUnsupported = i["unsupported-callback"]), i.chlPageData !== void 0 && i.chlPageData !== "" && (l.chlPageData = i.chlPageData)
					}
				}

				function B(l, i, p) {
					l === "explicit" && i !== void 0 && Y(i, p), A(wu(l))
				}

				function q(l) {
					ue(oe.Api, l, De(ri, y))
				}

				function ue(l, i, p) {
					var h, v, o = O(i);
					o === null && x("Nothing to reset found for provided container", 3329);
					var g = y.widgetMap.get(o);
					g === void 0 && x("Widget ".concat(o, " to reset was not found."), 3331), Xt(g, p), g.retryTimeout !== void 0 && (window.clearTimeout(g.retryTimeout), g.retryTimeout = void 0), g.pendingRetry = void 0;
					var N = g.isExecuted;
					g.isResetting = !0, g.response = void 0, g.mode = void 0, g.msgQueue = [], g.isComplete = !1, g.isExecuted = !1, g.isExecuting = !1, g.isExpired = !1, g.isFailed = !1, g.isInitialized = !1, g.isStale = !1, g.isOverrunning = !1, r.delete(g), g.cfChlOut = void 0, g.cfChlOutS = void 0, g.xhrError = void 0, g.errorCode = void 0, g.frMd = void 0, g.autoFeedbackSent = !1, c(g), a.delete(g), t.delete(g), u.delete(g), g.watchcat.overrunBeginSeq = 0, g.watchcat.lastAckedSeq = 0, g.watchcat.seq = 0, E(g, l, N) && (g.msgQueue.push(Ht.Execute), g.isExecuted = !0, g.isExecuting = !0);
					var _ = te(o),
						D = he(g, _);
					D === null && x("Widget ".concat(o, " to reset was not found."), 3330), (g.params.appearance === le.InteractionOnly || g.params.appearance === le.Execute) && Jn(D, g), g.params.sitekey === null && x("Unexpected Error: Sitekey is null", 3347);
					var W = D.cloneNode();
					I(W, HTMLIFrameElement) || x("Unexpected Error: Cloned widget is not an iframe", 3348);
					var Z = bt(g),
						K = bn(o, g.params.sitekey, g.params, (h = g.rcV) !== null && h !== void 0 ? h : Me, !1, "g", l, y.scriptUrlParsed, Un(g), Z[je] ? Z[Ke] : void 0);
					W.src = K, ji(W, g), g.iframeOrigin = _t(K), (v = D.parentNode) === null || v === void 0 || v.replaceChild(W, D), qn(g, _)
				}

				function ye(l, i) {
					var p = te(l),
						h = ["input#".concat(p, "_response"), "input#".concat(p, "_g_response")];
					document.querySelectorAll(h.join(", ")).forEach(function(v) {
						v.remove()
					}), i.shadow.querySelectorAll(h.join(", ")).forEach(function(v) {
						v.remove()
					}), b(i, p, l), i.wrapper.remove(), Tr(i), i.retryTimeout !== void 0 && window.clearTimeout(i.retryTimeout), xr(y, l), $t(y)
				}

				function Ze(l) {
					var i = De(ni, y),
						p = O(l),
						h = p === null ? void 0 : y.widgetMap.get(p);
					if (p === null || h === void 0) {
						A("Nothing to remove found for the provided container.");
						return
					}
					Gt(y.gcs, i), Xt(h, i), ye(p, h)
				}

				function et() {
					var l = X(y.widgetMap.keys()),
						i = !0,
						p = !1,
						h = void 0;
					try {
						for (var v = l[Symbol.iterator](), o; !(i = (o = v.next()).done); i = !0) {
							var g = o.value,
								N = y.widgetMap.get(g),
								_ = te(g);
							N !== void 0 && (b(N, _, g), ue(oe.UpgradeReload, _))
						}
					} catch (D) {
						p = !0, h = D
					} finally {
						try {
							!i && v.return != null && v.return()
						} finally {
							if (p) throw h
						}
					}
				}

				function We(l, i, p, h) {
					var v, o, g, N, _, D, W, Z, K, be, _e, Ie, He = re(),
						de, ne;
					if (typeof l == "string") {
						var Re = Nr(l);
						if (Re === null) {
							var Ae;
							try {
								Ae = document.querySelector(l)
							} catch (Le) {
								x('Invalid type for "container", expected "selector" or an implementation of "HTMLElement", got "'.concat(l, '"'), 3586)
							}
							Ae === null && x('Unable to find a container for "'.concat(l, '"'), 3585), de = Ae
						} else {
							var Ee, z = y.widgetMap.get(Re),
								tt = (Ee = z == null ? void 0 : z.wrapper.parentElement) !== null && Ee !== void 0 ? Ee : null;
							if (tt !== null && Ji(p, z)) de = tt, ne = {
								widget: z,
								widgetId: Re
							};
							else return z !== void 0 && ze(Re, z, h), B(p, z, i), te(Re)
						}
					} else I(l, HTMLElement) ? de = l : x('Invalid type for parameter "container", expected "string" or an implementation of "HTMLElement"', 3587);
					if (ne === void 0) {
						var we = Nr(de);
						if (we !== null) {
							var me = y.widgetMap.get(we);
							if (me !== void 0 && Ji(p, me) && me.wrapper.parentElement === de) ne = {
								widget: me,
								widgetId: we
							};
							else return me && ze(we, me, h), B(p, me, i), te(we)
						}
					}
					var St = jn();
					if (St === void 0 || St === "") return x("Turnstile cannot determine its page location", 3607);
					var It = Bu(de);
					if (It !== void 0) {
						var T = Object.assign(It, i),
							rt = T.action,
							nt = T.cData,
							Rt = T.chlPageData,
							Ce = T.sitekey;
						T.theme = (v = T.theme) !== null && v !== void 0 ? v : vr.Auto, T.retry = (o = T.retry) !== null && o !== void 0 ? o : gr.Auto, T.execution = (g = T.execution) !== null && g !== void 0 ? g : Wt.Render, T.appearance = (N = T.appearance) !== null && N !== void 0 ? N : le.Always, T["retry-interval"] = Vi(T["retry-interval"], ga), T["expiry-interval"] = Vi(T["expiry-interval"], (ya - ba) * 1e3), T.size = (_ = T.size) !== null && _ !== void 0 ? _ : ie.Normal;
						var nr = T.callback,
							ar = Ne("expired-callback", T["expired-callback"]),
							ir = Ne("timeout-callback", T["timeout-callback"]),
							At = Ne("after-interactive-callback", T["after-interactive-callback"]),
							wt = Ne("before-interactive-callback", T["before-interactive-callback"]),
							Ct = sn(T["error-callback"]),
							Ot = T["unsupported-callback"];
						typeof Ce != "string" && x('Invalid or missing type for parameter "sitekey", expected "string", got "'.concat(typeof Ce == "undefined" ? "undefined" : H(Ce), '"'), 3588), Di(Ce) || x('Invalid input for parameter "sitekey", got "'.concat(Ce, '"'), 3589), Nn(T.size) || x('Invalid type for parameter "size", expected normal|compact, got "'.concat(String(T.size), '" ').concat(H(T.size)), 3590), wn(T.theme) || x('Invalid type for parameter "theme", expected dark|light|auto, got "'.concat(String(T.theme), '" ').concat(H(T.theme)), 3591), Cn(T.retry) || x('Invalid type for parameter "retry", expected never|auto, got "'.concat(String(T.retry), '" ').concat(H(T.retry)), 3592), (T.language === void 0 || T.language === "") && (T.language = "auto"), Fn(T.language) || (A('Invalid language value: "'.concat(T.language, ", expected either: auto, or an ISO 639-1 two-letter language code (e.g. en) or language and country code (e.g. en-US).")), T.language = "auto"), Wn(T.appearance) || x('Unknown appearance value: "'.concat(String(T.appearance), ", expected either: 'always', 'execute', or 'interaction-only'."), 3600), Hn(T.execution) || x('Unknown execution value: "'.concat(String(T.execution), ", expected either: 'render' or 'execute'."), 3601), On(T["retry-interval"]) || x('Invalid retry-interval value: "'.concat(T["retry-interval"], ', expected an integer value > 0 and < 900000"'), 3602), kn(T["expiry-interval"]) || x('Invalid expiry-interval value: "'.concat(T["expiry-interval"], ', expected an integer value > 0 and < 360000"'), 3602);
						var Te = (D = T["refresh-expired"]) !== null && D !== void 0 ? D : pt.Auto;
						Pn(Te) ? T["refresh-expired"] = Te : x('Invalid type for parameter "refresh-expired", expected never|manual|auto, got "'.concat(String(Te), '" ').concat(typeof Te == "undefined" ? "undefined" : H(Te)), 3603);
						var Ue = (W = T["refresh-timeout"]) !== null && W !== void 0 ? W : Ft.Auto;
						Dn(Ue) ? T["refresh-timeout"] = Ue : x('Invalid type for parameter "refresh-timeout", expected never|manual|auto, got "'.concat(String(Ue), '" ').concat(typeof Ue == "undefined" ? "undefined" : H(Ue)), 3603), Ln(rt) || x('Invalid input for optional parameter "action", got "'.concat(rt, '"'), 3604), Mn(nt) || x('Invalid input for optional parameter "cData", got "'.concat(nt, '"'), 3605);
						var se = document.createElement("iframe"),
							kt = document.createElement("div"),
							or = document.createElement("div"),
							Lt = or.attachShadow({
								mode: "closed"
							}),
							at = k(),
							Ge = te(at),
							ur = [],
							it = T.execution === Wt.Render;
						it && ur.push(Ht.Execute);
						var ot = Et(y.gcs);
						Gt(ot, h), y.lastWidgetIdx++;
						var Mt = {},
							ut = T._tcsrp,
							Oe = typeof ut == "string" && ut.length > 0 ? ut : void 0,
							lt = yt(y),
							ct = Oe != null ? Oe : lt[Pe],
							ke;
						Oe !== void 0 ? ke = jt : lt[Pe] !== void 0 && (ke = Kt);
						var jr = Oe === void 0 ? ct !== void 0 && lt[Qe] === !0 : !0,
							lr = Xe(ge({
								action: rt,
								assetCtxCallback: T._acCb,
								autoFeedbackSent: !1,
								cData: nt,
								cbAfterInteractive: At,
								cbBeforeInteractive: wt,
								cbError: Ct,
								cbExpired: ar,
								cbSuccess: nr,
								cbTimeout: ir,
								cbUnsupported: Ot,
								chlPageData: Rt,
								feedbackOpen: !1,
								gcs: ot,
								idx: y.lastWidgetIdx,
								isComplete: !1,
								isExecuted: it,
								isExecuting: it,
								isExpired: !1,
								isFailed: !1,
								isInitialized: !1,
								isOverrunning: !1,
								isResetting: !1,
								isStale: !1,
								msgQueue: ur,
								params: T,
								rcV: Me,
								renderSource: p,
								responseElementsBuilt: !1,
								shadow: Lt,
								watchcat: {
									lastAckedSeq: 0,
									missingWidgetWarning: !1,
									overrunBeginSeq: 0,
									seq: 0
								}
							}, Mt), {
								iframeHost: or,
								widgetInitStartTimeTsMs: 0,
								widgetParamsStartTimeTsMs: 0,
								widgetRenderEndTimeTsMs: 0,
								widgetRenderStartTimeTsMs: He,
								wrapper: kt
							}),
							G = bt(lr);
						G[Ke] = ct, G[ht] = ke, G[je] = jr, y.widgetMap.set(at, lr), In(y);
						var ee = y.widgetMap.get(at);
						ee === void 0 && x("Turnstile Initialization Error", 3606), tr(ee) && Xn(), (K = (Z = y).webMcpObserver) !== null && K !== void 0 || (Z.webMcpObserver = Vn()), se.style.border = "none", se.style.overflow = "hidden";
						var Nt = bn(at, Ce, T, Me, !1, "g", oe.New, y.scriptUrlParsed, Un(ee), G[je] ? G[Ke] : void 0);
						ee.iframeOrigin = _t(Nt), se.setAttribute("src", Nt), ji(se, ee);
						var cr = ["cross-origin-isolated", "fullscreen", "autoplay", "keyboard-map", "gamepad", "xr-spatial-tracking"];
						return $((be = (Ie = document.featurePolicy) === null || Ie === void 0 || (_e = Ie.features) === null || _e === void 0 ? void 0 : _e.call(Ie)) !== null && be !== void 0 ? be : [], Xr) && cr.push(Xr), se.setAttribute("allow", cr.join("; ")), se.setAttribute("sandbox", "allow-same-origin allow-scripts allow-popups"), se.id = Ge, se.title = "Widget containing a Cloudflare security challenge", Lt.appendChild(se), Jn(se, ee), Cr(ee), Qi(ee, Ge), ne && ye(ne.widgetId, ne.widget), de.appendChild(kt), ee.widgetRenderEndTimeTsMs = re(), Ge
					}
				}

				function to(l, i) {
					return We(l, i, "explicit", De(ei, y))
				}

				function ro() {
					var l = [da, sa];
					y.isRecaptchaCompatibilityMode && l.push(fa);
					var i = De(ui, y);
					document.querySelectorAll(l.join(", ")).forEach(function(p) {
						We(p, void 0, "implicit", i)
					})
				}

				function Kr() {
					var l, i = -1,
						p = !0,
						h = !1,
						v = void 0;
					try {
						for (var o = y.widgetMap[Symbol.iterator](), g; !(p = (g = o.next()).done); p = !0) {
							var N = st(g.value, 2),
								_ = N[0],
								D = N[1];
							i < D.idx && (l = _, i = D.idx)
						}
					} catch (W) {
						h = !0, v = W
					} finally {
						try {
							!p && o.return != null && o.return()
						} finally {
							if (h) throw v
						}
					}
					return i === -1 && x("Could not find widget", 43778), l
				}
				var no = {},
					ao = {
						showFeedback: function(i) {
							var p = O(i);
							if (p !== null) {
								var h = te(p),
									v = y.widgetMap.get(p);
								v !== void 0 && Sn(h, v, $a.Custom, y.scriptUrlParsed)
							}
						}
					},
					Zn = Xe(ge({}, no), {
						_private: ao,
						execute: function(i, p) {
							var h = De(ti, y),
								v = !1,
								o = O(i);
							if (o === null) {
								var g;
								p === void 0 && x("Please provide 2 parameters to execute: container and parameters", 43521);
								var N = We(i, p, "explicit", h);
								v = !0, N == null && x("Failed to render widget", 43522), o = (g = qt(N)) !== null && g !== void 0 ? g : O(i), o === null && x("Failed to render widget", 43522)
							}
							var _ = y.widgetMap.get(o);
							if (_ !== void 0) {
								var D = v ? !1 : Xt(_, h);
								Y(_, p);
								var W = te(o);
								if (_.isExecuting) {
									A("Call to execute() on a widget that is already executing (".concat(W, "), consider using reset() before execute().")), D && Ar(o, _);
									return
								}
								if (_.isExecuting = !0, _.response !== void 0 && _.response !== "") {
									var Z;
									_.isExecuting = !1, A("Call to execute() on a widget that was already executed (".concat(W, "), execute() will return the previous token obtained. Consider using reset() before execute() to obtain a fresh token.")), D && Ar(o, _), (Z = _.cbSuccess) === null || Z === void 0 || Z.call(_, _.response, !1);
									return
								}
								_.isExpired && A("Call to execute on a expired-widget (".concat(W, "), consider using reset() before.")), _.isStale && (ue(oe.StaleExecute, W), _.isExecuting = !0), (_.isResetting || !_.isInitialized) && _.msgQueue.push(Ht.Execute), _.isExecuted = !0;
								var K = he(_, W);
								if (K || (_.isExecuting = !1, x("Widget ".concat(W, " to execute was not found"), 43522)), _.isResetting || !_.isInitialized) return;
								if (_.msgQueue.length > 0) {
									J(_, o, K), _.params.appearance === le.Execute && Pr(K, _);
									return
								}
								_.params.appearance === le.Execute && Pr(K, _), j(_) && ve(K, {
									cs: Yt(_),
									event: "execute",
									source: Q,
									widgetId: o
								}, _.iframeOrigin)
							}
						},
						getResponse: function(i) {
							var p = De(ai, y);
							if (typeof i == "undefined") {
								var h = Kr();
								if (h !== void 0) {
									var v = y.widgetMap.get(h);
									return v !== void 0 && ze(h, v, p), (v == null ? void 0 : v.isExpired) === !0 && A("Call to getResponse on a widget that expired, consider refreshing the widget."), v == null ? void 0 : v.response
								}
								x("Could not find a widget", 43794)
							}
							var o = O(i);
							o === null && x("Could not find widget for provided container", 43778);
							var g = y.widgetMap.get(o);
							return g && ze(o, g, p), g == null ? void 0 : g.response
						},
						isExpired: function(i) {
							var p, h = De(ii, y);
							if (typeof i == "undefined") {
								var v = Kr();
								if (v !== void 0) {
									var o, g = y.widgetMap.get(v);
									return g !== void 0 && ze(v, g, h), (o = g == null ? void 0 : g.isExpired) !== null && o !== void 0 ? o : !1
								}
								x("Could not find a widget", 43794)
							}
							var N = O(i);
							N === null && x("Could not find widget for provided container", 43778);
							var _ = y.widgetMap.get(N);
							return _ && ze(N, _, h), (p = _ == null ? void 0 : _.isExpired) !== null && p !== void 0 ? p : !1
						},
						ready: function(i) {
							y.scriptWasLoadedAsync && (A("turnstile.ready() would break if called *before* the Turnstile api.js script is loaded by visitors."), x("Remove async/defer from the Turnstile api.js script tag before using turnstile.ready().", 3857)), typeof i != "function" && x('turnstile.ready() expected a "function" argument, got "'.concat(typeof i == "undefined" ? "undefined" : H(i), '"'), 3841);
							var p = De(oi, y);
							Gt(y.gcs, p);
							var h = !0,
								v = !1,
								o = void 0;
							try {
								for (var g = y.widgetMap[Symbol.iterator](), N; !(h = (N = g.next()).done); h = !0) {
									var _ = st(N.value, 2),
										D = _[0],
										W = _[1];
									ze(D, W, p)
								}
							} catch (Z) {
								v = !0, o = Z
							} finally {
								try {
									!h && g.return != null && g.return()
								} finally {
									if (v) throw o
								}
							}
							if (y.isReady) {
								i();
								return
							}
							$n.push(i)
						},
						remove: Ze,
						render: to,
						reset: q
					});
				return Object.defineProperty(Zn, Gi, {
					configurable: !0,
					enumerable: !1,
					value: {
						clearPendingApiJsReloadRequest: function() {
							Yn()
						},
						rearmTimedUpgrade: function() {
							Qn()
						},
						rejectPendingApiJsReloadRequest: function() {
							Yi()
						},
						reloadAfterUpgrade: function() {
							et()
						}
					}
				}), {
					runImplicitRender: ro,
					turnstile: Zn
				}
			})(),
			Vu = function() {
				Zi.runImplicitRender()
			},
			Fr = Zi.turnstile;

		function Bu(e) {
			var t, r, n = e.getAttribute("data-sitekey"),
				a = {
					sitekey: n
				},
				u = e.getAttribute("data-tabindex");
			u !== null && u !== "" && (a.tabindex = Math.trunc(Number(u)));
			var c = e.getAttribute("data-theme");
			c !== null && c !== "" && (wn(c) ? a.theme = c : A('Unknown data-theme value: "'.concat(c, '".')));
			var d = e.getAttribute("data-size");
			if (d !== null && d !== "" && (Nn(d) ? a.size = d : A('Unknown data-size value: "'.concat(d, '".'))), 0) var f;
			var s = e.getAttribute("data-action");
			typeof s == "string" && (a.action = s);
			var m = e.getAttribute("data-cdata");
			typeof m == "string" && (a.cData = m);
			var E = e.getAttribute("data-retry");
			E !== null && E !== "" && (Cn(E) ? a.retry = E : A('Invalid data-retry value: "'.concat(E, ", expected either 'never' or 'auto'\".")));
			var S = e.getAttribute("data-retry-interval");
			if (S !== null && S !== "") {
				var w = Math.trunc(Number(S));
				On(w) ? a["retry-interval"] = w : A('Invalid data-retry-interval value: "'.concat(S, ', expected an integer value > 0 and < 900000".'))
			}
			var b = e.getAttribute("data-expiry-interval");
			if (b !== null && b !== "") {
				var C = Math.trunc(Number(b));
				kn(C) ? a["expiry-interval"] = C : A('Invalid data-expiry-interval value: "'.concat(C, ', expected an integer value > 0 and < 360000".'))
			}
			var L = e.getAttribute("data-refresh-expired");
			L !== null && L !== "" && (Pn(L) ? a["refresh-expired"] = L : A('Unknown data-refresh-expired value: "'.concat(L, ", expected either: 'never', 'auto' or 'manual'.")));
			var R = e.getAttribute("data-refresh-timeout");
			R !== null && R !== "" && (Dn(R) ? a["refresh-timeout"] = R : A('Unknown data-refresh-timeout value: "'.concat(R, ", expected either: 'never', 'auto' or 'manual'.")));
			var P = e.getAttribute("data-language");
			P !== null && P !== "" && (Fn(P) ? a.language = P : A('Invalid data-language value: "'.concat(P, ", expected either: auto, or an ISO 639-1 two-letter language code (e.g. en) or language and country code (e.g. en-US).")));

			function M(q) {
				var ue = e.getAttribute(q);
				if (!(ue === null || ue === "")) {
					var ye = Gn(ue);
					return ye === void 0 ? void 0 : function() {
						for (var Ze = arguments.length, et = new Array(Ze), We = 0; We < Ze; We++) et[We] = arguments[We];
						return ye.apply(void 0, X(et))
					}
				}
			}
			var U = ["error-callback", "unsupported-callback", "callback", "expired-callback", "timeout-callback", "after-interactive-callback", "before-interactive-callback"];
			U.forEach(function(q) {
				Object.assign(a, ae({}, q, M("data-".concat(q))))
			}), a["feedback-enabled"] = (t = Dr(e.getAttribute("data-feedback-enabled"), !0, function(q) {
				return 'Invalid data-feedback-enabled value: "'.concat(q, "\", expected either: 'true' or 'false'. Value is ignored.")
			})) !== null && t !== void 0 ? t : !0, a["response-field"] = (r = Dr(e.getAttribute("data-response-field"), !0, function(q) {
				return 'Invalid data-response-field value: "'.concat(q, "\", expected either: 'true' or 'false'. Value is ignored.")
			})) !== null && r !== void 0 ? r : !0;
			var F = e.getAttribute("data-response-field-name");
			F !== null && F !== "" && (a["response-field-name"] = F);
			var k = e.getAttribute("data-execution");
			k !== null && k !== "" && (Hn(k) ? a.execution = k : A('Unknown data-execution value: "'.concat(k, ", expected either: 'render' or 'execute'.")));
			var O = e.getAttribute("data-appearance");
			O !== null && O !== "" && (Wn(O) ? a.appearance = O : A('Unknown data-appearance value: "'.concat(O, ", expected either: 'always', 'execute', or 'interaction-only'.")));
			var J = e.getAttribute("data-offlabel-show-privacy"),
				j = Dr(J, void 0, function(q) {
					return 'Invalid data-offlabel-show-privacy value: "'.concat(q, '", expected "true" or "false".')
				});
			typeof j == "boolean" && (a["offlabel-show-privacy"] = j);
			var Y = e.getAttribute("data-offlabel-show-help"),
				B = Dr(Y, void 0, function(q) {
					return 'Invalid data-offlabel-show-help value: "'.concat(q, '", expected "true" or "false".')
				});
			return typeof B == "boolean" && (a["offlabel-show-help"] = B), a
		}

		function eo() {
			if (Xn(), Xi()) return !1;
			var e = Ni(window.turnstile, y);
			return e ? !0 : (Qn(), !1)
		}
		$e = !1, V = Xa(), y.scriptWasLoadedAsync = (Wr = V == null ? void 0 : V.loadedAsync) !== null && Wr !== void 0 ? Wr : !1, y.scriptUrl = (Hr = V == null ? void 0 : V.src) !== null && Hr !== void 0 ? Hr : "undefined", y.scriptUrlParsed = V == null ? void 0 : V.url, Ru(), (V == null ? void 0 : V.params) !== void 0 && V.params !== null && (Tt = V.params.get("compat"), (Tt == null ? void 0 : Tt.toLowerCase()) === "recaptcha" ? typeof window.grecaptcha == "undefined" ? (A("Compatibility layer enabled."), y.isRecaptchaCompatibilityMode = !0, window.grecaptcha = Fr) : A("grecaptcha is already defined. The compatibility layer will not be enabled.") : Tt !== null && A('Unknown value for api.js?compat: "'.concat(Tt, '", ignoring.')), V.params.forEach(function(e, t) {
			$(["onload", "compat", "_cb", "_upgrade", "_reload", "render"], t) || A('Unknown parameter passed to api.js: "?'.concat(t, '=...", ignoring.'))
		}), $e = V.params.get("_upgrade") === "true", Fe = V.params.get("onload"), Fe !== null && Fe !== "" && !$e && setTimeout(function() {
			var e = Gn(Fe);
			e === void 0 ? (A("Unable to find onload callback '".concat(Fe, "' immediately after loading, expected 'function', got '").concat(H(zn(Fe)), "'.")), setTimeout(function() {
				var t = Gn(Fe);
				t === void 0 ? A("Unable to find onload callback '".concat(Fe, "' after 1 second, expected 'function', got '").concat(H(zn(Fe)), "'.")) : t()
			}, 1e3)) : e()
		}, 0)), xt = window.turnstile, Zt = "turnstile" in window && !Iu(xt) && !I(xt, Element) && !I(xt, HTMLCollection), Se = Zt ? qi(xt) : void 0, Ur = Zt && $e ? Pi(xt, y, function() {
			var e;
			window.turnstile = Fr, (e = qi(Fr)) === null || e === void 0 || e.reloadAfterUpgrade(), In(y)
		}) : !1, Ur && (Se == null || Se.clearPendingApiJsReloadRequest()), Zt && $e && !Ur ? (A("Turnstile upgrade state was missing. Keeping the existing Turnstile instance."), Se == null || Se.rejectPendingApiJsReloadRequest(), Se == null || Se.rearmTimedUpgrade()) : Zt && !$e ? A("Turnstile already has been loaded. Was Turnstile imported multiple times?") : (Ur || (window.turnstile = Fr), $e || ((V == null || (Vr = V.params) === null || Vr === void 0 ? void 0 : Vr.get("render")) !== "explicit" && $n.push(Vu), document.readyState === "complete" || document.readyState === "interactive" ? setTimeout(Ki, 0) : window.addEventListener("DOMContentLoaded", Ki)), Qn());
		var Wr, Hr, $e, V, Tt, Fe, xt, Zt, Se, Ur, Vr;
	})();
})(void 0, void 0);