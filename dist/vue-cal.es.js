import { computed as z, reactive as ke, watch as De, toRefs as Ct, ref as de, onBeforeUnmount as We, nextTick as qe, inject as Le, openBlock as R, createElementBlock as G, renderSlot as N, unref as _, Fragment as fe, renderList as we, normalizeClass as ye, createCommentVNode as se, createElementVNode as he, createVNode as Pe, Transition as Ue, withCtx as Q, createBlock as He, resolveDynamicComponent as at, mergeProps as ce, toHandlers as Je, normalizeProps as oe, guardReactiveProps as ie, onMounted as tt, toDisplayString as ve, createTextVNode as Ze, withModifiers as lt, normalizeStyle as pe, TransitionGroup as rt, createSlots as Ae, useTemplateRef as Ot, useId as Ht, useAttrs as Vt, provide as ot } from "vue";
/**
  * vue-cal v5.0.1-rc.46
  * (c) 2024-2026 Antoni Andre <antoniandre.web@gmail.com>
  * @license MIT
  */
const ge = {
  texts: {
    weekDays: Array(7).fill(""),
    weekDaysShort: [],
    months: Array(12).fill(""),
    years: "",
    year: "",
    month: "",
    week: "",
    day: "",
    today: "",
    noEvent: "",
    allDay: "",
    deleteEvent: "",
    createEvent: "",
    dateFormat: "dddd MMMM D, YYYY",
    am: "am",
    pm: "pm",
    truncations: !0
  },
  availableViews: {
    day: { cols: 1, rows: 1 },
    days: { cols: 10, rows: 1 },
    week: { cols: 7, rows: 1 },
    month: { cols: 7, rows: 6 },
    year: { cols: 4, rows: 3 },
    years: { cols: 5, rows: 5 }
    // Arbitrary range of quarters of century (25y).
  }
}, At = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"], Ne = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"], ct = (r) => !r || typeof r != "object" || Array.isArray(r) ? !1 : ("from" in r || "to" in r) && ("class" in r || "label" in r || "allowEvents" in r), Ke = (r) => {
  if (!r) return [];
  const e = Array.isArray(r) ? r : [r], o = [];
  for (let n = 0; n < e.length; n++) {
    const c = e[n];
    ct(c) && o.push({ ...c });
  }
  return o;
}, jt = (r) => {
  if (!r) return null;
  if (Array.isArray(r) || ct(r))
    return {
      default: Ke(r),
      schedules: {}
    };
  if (typeof r != "object") return null;
  const e = {
    default: Ke(r.default),
    schedules: {}
  };
  let o = 0;
  const n = r.schedules;
  if (n && typeof n == "object") {
    const c = Object.keys(n);
    o = c.length;
    for (let k = 0; k < c.length; k++) {
      const S = c[k];
      e.schedules[S] = Ke(n[S]);
    }
  }
  return !e.default.length && !o ? null : e;
}, Pt = (r) => {
  const e = {};
  let o = !1;
  for (const n in r) {
    if (!Object.prototype.hasOwnProperty.call(r, n)) continue;
    const c = r[n];
    if (!c) continue;
    let k = null, S = null;
    const v = c.default;
    if (v && v.length)
      for (let F = 0; F < v.length; F++) {
        const j = v[F];
        j && j.allowEvents === !1 && typeof j.from == "number" && typeof j.to == "number" && (k || (k = []), k.push({ from: j.from, to: j.to }), o = !0);
      }
    const w = c.schedules;
    if (w && typeof w == "object")
      for (const F in w) {
        if (!Object.prototype.hasOwnProperty.call(w, F)) continue;
        const j = w[F];
        if (!j || !j.length) continue;
        const f = [];
        for (let b = 0; b < j.length; b++) {
          const C = j[b];
          C && C.allowEvents === !1 && typeof C.from == "number" && typeof C.to == "number" && (f.push({ from: C.from, to: C.to }), o = !0);
        }
        f.length && (S || (S = {}), S[F] = f);
      }
    if (k || S) {
      const F = {};
      k && (F.default = k), S && (F.schedules = S), e[n] = F;
    }
  }
  return { hasAny: o, byWeekday: e };
}, Lt = Ne.reduce((r, e, o) => (r[e] = o || 7, r), {}), Ft = (r, e, o) => {
  const { dateUtils: n } = r, c = !1, k = z(() => {
    if (e.view && b.value[e.view]) return e.view;
    if (e.view && !b.value[e.view])
      return console.warn(
        `Vue Cal: the provided view \`${e.view}\` is not in the list of available views. The first available view will be chosen: \`${Object.keys(b.value)[0]}\`.`
      ), Object.keys(b.value)[0];
    const s = e.datePicker ? "month" : "week";
    return b.value[s] ? s : Object.keys(b.value)[0];
  }), S = z(() => e.sm && !e.xs), v = z(() => e.xs || e.datePicker), w = z(() => e.clickToNavigate || e.datePicker && e.clickToNavigate !== !1), F = z(() => {
    const s = {
      cell: {},
      // All possible event listeners to attach to cells.
      event: {}
      // All possible event listeners to attach to calendar events.
    }, p = (V) => V.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
    for (const [V, u] of Object.entries(o)) {
      const [J, K, te] = V.match(/^on(Cell|Event)(.+)$/) || [];
      J && (s[K.toLowerCase()][p(te).replace(/^-+|-+$/g, "")] = u);
    }
    return s;
  }), j = z(() => {
    var p;
    const s = {};
    return e.hideWeekends && (s[6] = !0) && (s[7] = !0), (p = e.hideWeekdays) != null && p.length && e.hideWeekdays.forEach((V) => s[Lt[V]] = !0), s;
  }), f = z(() => e.hideWeekends || j.value[6] && j.value[7]), b = z(() => {
    const s = e.datePicker;
    let p = 0, V = {};
    const u = e.views;
    if (s && !u) return {
      month: { ...ge.availableViews.month },
      year: { ...ge.availableViews.year },
      years: { ...ge.availableViews.years }
    };
    if (u)
      Array.isArray(u) ? V = u.reduce((J, K) => (typeof K == "string" && ge.availableViews[K] ? J[K] = ge.availableViews[K] : p++, J), {}) : typeof u == "object" && (V = Object.entries(u).reduce((J, [K, te]) => {
        const { cols: X, rows: le } = ge.availableViews[K];
        return J[K] = { cols: te.cols || X, rows: te.rows || le }, J;
      }, {})), p && console.warn("Vue Cal: the provided `views` prop contains invalid views that will be ignored."), Object.keys(V).length || (console.warn("Vue Cal: No valid view in the provided `views` prop. Falling back to default views."), V = { ...ge.availableViews });
    else if (V = { ...ge.availableViews }, e.horizontal) {
      const { days: J, week: K } = ge.availableViews;
      V.days = { cols: J.rows, rows: J.cols }, V.week = { cols: K.rows, rows: K.cols };
    }
    return V;
  }), C = z(() => e.datePicker ? "month" : b.value.week ? "week" : Object.keys(b.value)[0]), l = z(() => {
    if (typeof e.selectedDate == "string") return n.stringToDate(e.selectedDate);
    if (e.selectedDate instanceof Date) return e.selectedDate;
    e.selectedDate ? console.warn("Vue Cal: The provided selected date is invalid:", e.selectedDate) : console.log("Vue Cal: Info - The provided selected date is undefined.");
  }), D = z(() => {
    if (!e.disableDays) return [];
    const s = [];
    if (Array.isArray(e.disableDays))
      for (let p of e.disableDays) {
        let V = p;
        typeof p == "string" ? V = n.stringToDate(p) : p instanceof Date && (p = n.formatDate(p, "YYYY-MM-DD")), V instanceof Date && !isNaN(V.getTime()) ? s.push(p) : console.warn("Vue Cal: The provided `disableDays` prop contains an invalid date:", p);
      }
    else console.warn("Vue Cal: The provided `disableDays` prop is invalid:", e.disableDays);
    return s;
  }), g = z(() => {
    let s = null;
    return e.minDate && typeof e.minDate == "string" ? s = n.stringToDate(e.minDate) : e.minDate && e.minDate instanceof Date && (s = e.minDate), (s == null ? void 0 : s.getTime()) || null;
  }), a = z(() => {
    let s = null;
    return e.maxDate && typeof e.maxDate == "string" ? s = n.stringToDate(e.maxDate) : e.maxDate && e.maxDate instanceof Date && (s = e.maxDate), (s == null ? void 0 : s.getTime()) || null;
  }), U = z(() => {
    const { view: s } = r, p = e.schedules;
    if (!(p != null && p.length) || !(s.isDay || s.isDays || s.isWeek)) return;
    const V = [];
    for (let u = 0; u < p.length; u++) {
      const J = p[u];
      J.hide || V.push({ ...J, id: J.id ?? u + 1 });
    }
    return V.length ? V : void 0;
  }), y = z(() => {
    const s = e.specialHours, p = e.businessHours;
    return s && typeof s == "object" && !Array.isArray(s) && Object.keys(s).length ? s : p && typeof p == "object" && !Array.isArray(p) ? p : {};
  }), I = z(() => {
    const s = y.value;
    return !s || typeof s != "object" ? {} : Object.entries(s).reduce((p, [V, u]) => {
      if (!Ne.includes(V)) return p;
      const J = jt(u);
      return J && (p[V] = J), p;
    }, {});
  }), ae = z(() => Pt(I.value)), t = z(() => {
    const s = {
      drag: !0,
      resize: !0,
      delete: !0,
      create: !0
    };
    return e.editableEvents === !0 ? s : e.editableEvents === !1 ? Object.keys(s).map((p) => s[p] = !1) : { ...s, ...e.editableEvents };
  }), O = z(() => {
    const { view: s } = r, { eventCount: p } = e;
    return (Array.isArray(p) ? p.includes(s.id) : p) && (s.isMonth && !e.eventsOnMonthView || s.isYear);
  }), E = z(() => {
    const { view: s } = r;
    return e.allDayEvents && e.time && (s.isDay || s.isDays || s.isWeek);
  }), W = z(() => {
    const { view: s } = r;
    return e.horizontal && (s.isDay || s.isDays || s.isWeek);
  }), $ = z(() => e.timeAtCursor && e.time), h = async (s) => {
    var V;
    let p = /* @__PURE__ */ Object.assign({ "../i18n/ar.json": () => import("./i18n/ar.js").then((u) => u.default), "../i18n/bg.json": () => import("./i18n/bg.js").then((u) => u.default), "../i18n/bn.json": () => import("./i18n/bn.js").then((u) => u.default), "../i18n/bs.json": () => import("./i18n/bs.js").then((u) => u.default), "../i18n/ca.json": () => import("./i18n/ca.js").then((u) => u.default), "../i18n/cs.json": () => import("./i18n/cs.js").then((u) => u.default), "../i18n/da.json": () => import("./i18n/da.js").then((u) => u.default), "../i18n/de.json": () => import("./i18n/de.js").then((u) => u.default), "../i18n/el.json": () => import("./i18n/el.js").then((u) => u.default), "../i18n/en-gb.json": () => import("./i18n/en-gb.js").then((u) => u.default), "../i18n/en-us.json": () => Promise.resolve().then(() => It).then((u) => u.default), "../i18n/es.json": () => import("./i18n/es.js").then((u) => u.default), "../i18n/et.json": () => import("./i18n/et.js").then((u) => u.default), "../i18n/fa.json": () => import("./i18n/fa.js").then((u) => u.default), "../i18n/fi.json": () => import("./i18n/fi.js").then((u) => u.default), "../i18n/fr.json": () => import("./i18n/fr.js").then((u) => u.default), "../i18n/he.json": () => import("./i18n/he.js").then((u) => u.default), "../i18n/hr.json": () => import("./i18n/hr.js").then((u) => u.default), "../i18n/hu.json": () => import("./i18n/hu.js").then((u) => u.default), "../i18n/id.json": () => import("./i18n/id.js").then((u) => u.default), "../i18n/is.json": () => import("./i18n/is.js").then((u) => u.default), "../i18n/it.json": () => import("./i18n/it.js").then((u) => u.default), "../i18n/ja.json": () => import("./i18n/ja.js").then((u) => u.default), "../i18n/ka.json": () => import("./i18n/ka.js").then((u) => u.default), "../i18n/kaa.json": () => import("./i18n/kaa.js").then((u) => u.default), "../i18n/kk.json": () => import("./i18n/kk.js").then((u) => u.default), "../i18n/ko.json": () => import("./i18n/ko.js").then((u) => u.default), "../i18n/ky.json": () => import("./i18n/ky.js").then((u) => u.default), "../i18n/lt.json": () => import("./i18n/lt.js").then((u) => u.default), "../i18n/mn.json": () => import("./i18n/mn.js").then((u) => u.default), "../i18n/nl.json": () => import("./i18n/nl.js").then((u) => u.default), "../i18n/no.json": () => import("./i18n/no.js").then((u) => u.default), "../i18n/pl.json": () => import("./i18n/pl.js").then((u) => u.default), "../i18n/pt-br.json": () => import("./i18n/pt-br.js").then((u) => u.default), "../i18n/pt-pt.json": () => import("./i18n/pt-pt.js").then((u) => u.default), "../i18n/ro.json": () => import("./i18n/ro.js").then((u) => u.default), "../i18n/ru.json": () => import("./i18n/ru.js").then((u) => u.default), "../i18n/sk.json": () => import("./i18n/sk.js").then((u) => u.default), "../i18n/sl.json": () => import("./i18n/sl.js").then((u) => u.default), "../i18n/sq.json": () => import("./i18n/sq.js").then((u) => u.default), "../i18n/sr.json": () => import("./i18n/sr.js").then((u) => u.default), "../i18n/sv.json": () => import("./i18n/sv.js").then((u) => u.default), "../i18n/tr.json": () => import("./i18n/tr.js").then((u) => u.default), "../i18n/uk.json": () => import("./i18n/uk.js").then((u) => u.default), "../i18n/uz-cryl.json": () => import("./i18n/uz-cryl.js").then((u) => u.default), "../i18n/uz.json": () => import("./i18n/uz.js").then((u) => u.default), "../i18n/vi.json": () => import("./i18n/vi.js").then((u) => u.default), "../i18n/zh-cn.json": () => import("./i18n/zh-cn.js").then((u) => u.default), "../i18n/zh-hk.json": () => import("./i18n/zh-hk.js").then((u) => u.default) });
    {
      if (!p[`../i18n/${s}.json`]) {
        console.warn(`Vue Cal: the locale \`${s}\` does not exist. Falling back to \`en-us\`.`), s = "en-us";
        return;
      }
      p = await ((V = p[`../i18n/${s}.json`]) == null ? void 0 : V.call(p));
    }
    r.texts = Object.assign(r.texts, Object.assign({ ...ge.texts }, p)), n.updateTexts(r.texts);
  }, H = ke(e.events || []);
  return De(
    [() => e.events, () => {
      var s;
      return (s = e.events) == null ? void 0 : s.length;
    }],
    ([s]) => H.splice(0, H.length, ...s || [])
  ), De(() => e.locale, (s) => h(s || "en-us")), (e.locale || !r.texts.today) && h(e.locale || "en-us"), {
    ...Ct(e),
    events: H,
    // All the events listeners for cells and events that the end user may have attached to vue-cal.
    eventListeners: F,
    defaultView: C,
    availableViews: b,
    disableDays: D,
    ready: c,
    sm: S,
    xs: v,
    clickToNavigate: w,
    hideWeekdays: j,
    hideWeekends: f,
    minTimestamp: g,
    maxTimestamp: a,
    schedules: U,
    specialHours: I,
    specialHoursDisallowed: ae,
    selectedDate: l,
    editableEvents: t,
    showCellEventCount: O,
    allDayEvents: E,
    horizontal: W,
    timeAtCursor: $,
    view: k,
    // Getters.
    get hasHiddenDays() {
      return Object.keys(j.value).length;
    },
    get size() {
      return v.value ? "xs" : S.value ? "sm" : "lg";
    },
    loadTexts: h
  };
}, Oe = (r, e) => {
  const o = e.timeTo - e.timeFrom;
  return (r - e.timeFrom) * 100 / o;
}, Se = (r, e) => {
  const o = e.timeTo - e.timeFrom;
  return ~~(r * o / 100 + e.timeFrom);
}, nt = (r, e) => {
  const o = e.clientHeight;
  return r * 100 / o;
}, Ye = ({ start: r, end: e, schedule: o, disallowed: n, hasSchedules: c }) => {
  if (!(n != null && n.hasAny) || !r || !e) return !1;
  const k = n.byWeekday, S = r.getTime(), v = e.getTime();
  if (v <= S) return !1;
  const w = new Date(r);
  w.setHours(0, 0, 0, 0);
  const F = new Date(e);
  for (F.setHours(0, 0, 0, 0); w.getTime() <= F.getTime(); ) {
    const j = Ne[w.getDay()], f = k[j];
    if (f) {
      let b = f.default;
      if (c && o !== void 0 && o !== null && f.schedules) {
        const l = String(o);
        Object.prototype.hasOwnProperty.call(f.schedules, l) && (b = f.schedules[l]);
      }
      if (!b || !b.length) {
        w.setDate(w.getDate() + 1);
        continue;
      }
      const C = w.getTime();
      for (let l = 0; l < b.length; l++) {
        const { from: D, to: g } = b[l], a = C + D * 6e4, U = C + g * 6e4;
        if (S < U && v > a) return !0;
      }
    }
    w.setDate(w.getDate() + 1);
  }
  return !1;
}, dt = 6e4, xe = (r, e, o, n, c) => {
  if (!(n != null && n.hasAny)) return e;
  const k = r.getTime(), S = e.getTime();
  if (S <= k || !Ye({ start: r, end: e, schedule: o, disallowed: n, hasSchedules: c }))
    return e;
  let v = k + dt, w = S, F = k;
  for (; v <= w; ) {
    const j = Math.floor((v + w + 1) / 2);
    Ye({ start: r, end: new Date(j), schedule: o, disallowed: n, hasSchedules: c }) ? w = j - 1 : (F = j, v = j + 1);
  }
  return new Date(F);
}, et = (r, e, o, n, c) => {
  if (!(n != null && n.hasAny)) return e;
  const k = r.getTime(), S = e.getTime();
  if (k <= S || !Ye({ start: e, end: r, schedule: o, disallowed: n, hasSchedules: c }))
    return e;
  let v = S, w = k - dt, F = S;
  for (; v <= w; ) {
    const j = Math.floor((v + w) / 2);
    Ye({ start: new Date(j), end: r, schedule: o, disallowed: n, hasSchedules: c }) ? v = j + 1 : (F = j, w = j - 1);
  }
  return new Date(F);
}, Rt = ({
  anchorDayMinutes: r,
  cursorDayMinutes: e,
  snappedLow: o,
  snappedHigh: n,
  cellDate: c,
  schedule: k,
  disallowed: S,
  hasSchedules: v
}) => {
  let w = o, F = n;
  if (!(S != null && S.hasAny) || F <= w) return { low: w, high: F };
  const j = new Date(c);
  j.setHours(0, 0, 0, 0);
  const f = (g) => {
    const a = new Date(j);
    return a.setMinutes(g), a;
  }, b = f(w), C = f(F);
  if (!Ye({ start: b, end: C, schedule: k, disallowed: S, hasSchedules: v })) return { low: w, high: F };
  const l = j.getTime(), D = (g) => Math.round((g.getTime() - l) / 6e4);
  if (r <= e) {
    const g = xe(b, C, k, S, v);
    F = D(g);
  } else {
    const g = et(C, b, k, S, v);
    w = D(g);
  }
  return { low: w, high: F };
}, Xt = ({
  proposedStart: r,
  proposedEnd: e,
  prevStart: o,
  prevEnd: n,
  schedule: c,
  disallowed: k,
  hasSchedules: S
}) => {
  if (!(k != null && k.hasAny)) return { start: r, end: e };
  let v = r, w = e;
  if (w.getTime() <= v.getTime()) return { start: v, end: w };
  if (!Ye({ start: v, end: w, schedule: c, disallowed: k, hasSchedules: S })) return { start: v, end: w };
  const F = o.getTime(), j = n.getTime(), f = v.getTime(), C = w.getTime() !== j, l = f !== F;
  if (C && !l)
    return w = xe(v, w, c, k, S), { start: v, end: w };
  if (l && !C)
    return v = et(w, v, c, k, S), { start: v, end: w };
  const D = xe(v, w, c, k, S);
  return Ye({ start: v, end: D, schedule: c, disallowed: k, hasSchedules: S }) ? (v = et(w, v, c, k, S), { start: v, end: w }) : { start: v, end: D };
}, Ge = ke({ id: null, date: null });
let it = !1, Qe = !0;
const Te = ke({ el: null, cell: null, timeout: null }), _e = ke({
  eventId: null,
  fromVueCal: null,
  toVueCal: null
});
function Bt(r) {
  const { config: e, view: o, eventsManager: n, emit: c, uid: k, dateUtils: S } = r, v = (g) => {
    var O;
    const a = e.horizontal, { clientX: U, clientY: y } = ((O = g.touches) == null ? void 0 : O[0]) || g, { top: I, left: ae } = g.currentTarget.getBoundingClientRect(), t = ~~g.dataTransfer.getData("cursor-grab-at");
    if (a) {
      const E = U - ae - t;
      return Se(E * 100 / g.currentTarget.clientWidth, e);
    } else {
      const E = y - I - t;
      return Se(nt(E, g.currentTarget), e);
    }
  }, w = (g, a, U) => {
    const y = a.duration || F(a.start, a.end) || e.timeStep;
    let I = Math.max(v(g), 0);
    if (e.snapToInterval) {
      const E = I + e.snapToInterval / 2;
      I = E - E % e.snapToInterval;
    }
    const ae = new Date(new Date(U).setMinutes(I)), t = Math.min(I + y, 1440), O = new Date(new Date(U).setMinutes(t));
    return { start: ae, end: O };
  }, F = (g, a) => Math.round((a - g) / 6e4);
  return {
    eventDragStart: (g, a) => {
      if (g.target.nodeType === 3 || r.touch.isResizingEvent) return g.preventDefault();
      g.dataTransfer.effectAllowed = "move", g.dataTransfer.dropEffect = "move";
      const U = { ...a, _: { id: a._.id, duration: F(a.start, a.end) } };
      try {
        g.dataTransfer.setData("text/plain", ""), g.dataTransfer.setData("event", JSON.stringify(U)), g.dataTransfer.setData("cursor-grab-at", e.horizontal ? g.offsetX : g.offsetY);
      } catch (I) {
        return console.warn("Vue Cal: Failed to set drag data:", I), g.preventDefault();
      }
      _e.eventId = a._.id, _e.fromVueCal = k, c("event-drag-start", {
        e: g,
        event: a
      });
      const y = g.target.closest(".vuecal__event");
      y.classList.add("vuecal__event--dragging-ghost"), setTimeout(() => {
        y.classList.add("vuecal__event--dragging-original"), y.classList.remove("vuecal__event--dragging-ghost");
      }, 0), it = !1, Object.assign(Ge, { id: o.id, date: o.firstCellDate }), Qe = !0, r.touch.isDraggingEvent = !0;
    },
    eventDragEnd: (g, a) => {
      _e.eventId = null, g.target.closest(".vuecal__event").classList.remove("vuecal__event--dragging-original");
      const { fromVueCal: U, toVueCal: y } = _e;
      y && U !== y && n.deleteEvent(a._.id, 3), it && Qe && Ge.id && o.switchView(Ge.id, Ge.date, !0), c("event-drag-end", {
        e: g,
        event: a,
        external: _e.fromVueCal !== k
      }), _e.fromVueCal = null, _e.toVueCal = null, r.touch.isDraggingEvent = !1;
    },
    cellDragEnter: (g, a) => {
      const { start: U } = a, y = g.currentTarget;
      if (!g.currentTarget.contains(g.relatedTarget)) {
        if (y === Te.el || !y.className.includes("vuecal__cell-content")) return !1;
        Te.el && (Te.cell.highlighted = !1), Object.assign(Te, { el: y, cell: a, timeout: clearTimeout(Te.timeout) }), a.highlighted = !0, ["years", "year", "month"].includes(o.id) && (Te.timeout = setTimeout(() => r.switchToNarrowerView(U), 2e3));
      }
    },
    cellDragOver: (g, a) => {
      const { start: U, schedule: y } = a;
      g.preventDefault(), a.highlighted = !0, (y || y === 0) && (a.highlightedSchedule = y);
    },
    cellDragLeave: (g, a) => {
      g.preventDefault(), !g.currentTarget.contains(g.relatedTarget) && (a.highlightedSchedule = !1, Te.cell === a && (clearTimeout(Te.timeout), Object.assign(Te, { el: null, cell: null, timeout: null }), a.highlighted = !1));
    },
    cellDragDrop: async (g, a, U = !1) => {
      var p, V, u, J, K, te;
      g.preventDefault(), clearTimeout(Te.timeout), Object.assign(Te, { el: null, cell: null, timeout: null });
      const y = JSON.parse(g.dataTransfer.getData("event") || "{}");
      y.start && (y.start = new Date(y.start)), y.end && (y.end = new Date(y.end));
      let I, ae, t;
      U ? (ae = new Date(a.start), t = new Date(a.end)) : { start: ae, end: t } = w(g, y, a.start);
      let { schedule: O } = ((p = g.target.closest("[data-schedule]")) == null ? void 0 : p.dataset) || {}, E;
      O !== void 0 && String(O).length && (E = ((u = (V = e.schedules) == null ? void 0 : V.find((X) => String(X.id) === String(O))) == null ? void 0 : u.id) ?? O);
      let W = () => {
      };
      _e.fromVueCal === k ? (I = n.getEvent(y._.id), I && (I._.dragging = !1, W = (X) => {
        if (I.start = ae, I.end = t, I.allDay = U, E !== void 0 && (I.schedule = E), X && typeof X == "object") {
          const { _: le, ...i } = X;
          Object.assign(I, i);
        }
      })) : (I = {
        ...y,
        start: ae,
        end: t,
        ...E !== void 0 && { schedule: E },
        _: { id: ((J = y._) == null ? void 0 : J.id) || y.id, duration: F(ae, t) },
        getOverlappingEvents: () => n.getEventsInRange(ae, t, { schedule: E, exactTime: !0 })
      }, W = (X) => {
        if (I = n.createEvent(I), X && typeof X == "object") {
          const { _: le, ...i } = X;
          Object.assign(I, i);
        }
      });
      const $ = E !== void 0 ? E : (I == null ? void 0 : I.schedule) !== void 0 ? I.schedule : y == null ? void 0 : y.schedule, h = !!(e.schedules && e.schedules.length);
      let H = !0;
      const { drop: s } = (K = e.eventListeners) == null ? void 0 : K.event;
      !U && e.time && ((te = e.specialHoursDisallowed) != null && te.hasAny) && Ye({
        start: ae,
        end: t,
        schedule: $,
        disallowed: e.specialHoursDisallowed,
        hasSchedules: h
      }) ? H = !1 : s && (H = await s({
        e: g,
        event: { ...I, start: ae, end: t, schedule: E },
        overlaps: I.getOverlappingEvents({ start: ae, end: t, schedule: E }),
        cell: a,
        external: _e.fromVueCal !== k
      })), H !== !1 && W(H), a.highlighted = !1, a.highlightedSchedule = null, Qe = !1, _e.toVueCal = k, c("event-dropped", {
        e: g,
        cell: a,
        event: I,
        originalEvent: y,
        external: _e.fromVueCal !== k
      });
    }
  };
}
const vt = (r, e) => {
  let o, n, c, k = {}, S = {};
  const v = de(r), w = () => {
    v.value.today || (v.value = e), Date.prototype.addDays = function(i) {
      return b(this, i || 0);
    }, Date.prototype.subtractDays = function(i) {
      return C(this, i || 0);
    }, Date.prototype.addHours = function(i) {
      return l(this, i || 0);
    }, Date.prototype.subtractHours = function(i) {
      return D(this, i || 0);
    }, Date.prototype.addMinutes = function(i) {
      return g(this, i || 0);
    }, Date.prototype.subtractMinutes = function(i) {
      return a(this, i || 0);
    }, Date.prototype.getWeek = function() {
      return y(this);
    }, Date.prototype.isToday = function() {
      return I(this);
    }, Date.prototype.isLeapYear = function() {
      return O(this);
    }, Date.prototype.format = function(i = "YYYY-MM-DD") {
      return p(this, i);
    }, Date.prototype.formatTime = function(i = "HH:mm") {
      return u(this, i);
    };
  }, F = () => {
    delete Date.prototype.addDays, delete Date.prototype.subtractDays, delete Date.prototype.addHours, delete Date.prototype.subtractHours, delete Date.prototype.addMinutes, delete Date.prototype.subtractMinutes, delete Date.prototype.getWeek, delete Date.prototype.isToday, delete Date.prototype.isLeapYear, delete Date.prototype.format, delete Date.prototype.formatTime;
  }, j = (i) => {
    v.value = i, Date.prototype.subtractDays && w();
  }, f = () => (n !== (/* @__PURE__ */ new Date()).getDate() && (o = /* @__PURE__ */ new Date(), n = o.getDate(), c = `${o.getFullYear()}-${o.getMonth()}-${o.getDate()}`), c), b = (i, Y) => {
    const T = new Date(i.valueOf());
    return T.setDate(T.getDate() + Y), T;
  }, C = (i, Y) => {
    const T = new Date(i.valueOf());
    return T.setDate(T.getDate() - Y), T;
  }, l = (i, Y) => {
    const T = new Date(i.valueOf());
    return T.setHours(T.getHours() + Y), T;
  }, D = (i, Y) => {
    const T = new Date(i.valueOf());
    return T.setHours(T.getHours() - Y), T;
  }, g = (i, Y) => {
    const T = new Date(i.valueOf());
    return T.setMinutes(T.getMinutes() + Y), T;
  }, a = (i, Y) => {
    const T = new Date(i.valueOf());
    return T.setMinutes(T.getMinutes() - Y), T;
  }, U = (i, Y) => {
    const T = (ne) => {
      const x = ne % Y;
      return x !== 0 && (ne += x >= Y / 2 ? Y - x : -x), ne;
    };
    if (typeof i == "number") return T(i);
    if (i instanceof Date) {
      let ne = T(i.getMinutes());
      ne >= 60 && (i.setHours(i.getHours() + 1), ne = 0), i.setMinutes(ne, 0, 0);
    }
  }, y = (i, Y = !1) => {
    const T = new Date(Date.UTC(i.getFullYear(), i.getMonth(), i.getDate())), ne = T.getUTCDay() || 7;
    T.setUTCDate(T.getUTCDate() + 4 - ne);
    const x = new Date(Date.UTC(T.getUTCFullYear(), 0, 1));
    return Math.ceil(((T - x) / 864e5 + 1) / 7) + (Y ? 1 : 0);
  }, I = (i) => `${i.getFullYear()}-${i.getMonth()}-${i.getDate()}` === f(), ae = (i, Y) => {
    if (!i || !Y) return console.warn(`Vue Cal: missing date${i ? "2" : "1"} parameter for comparison with \`isSameDate(date1, date2)\`.`);
    if (s(i)) {
      if (!s(Y)) return console.warn(`Vue Cal: invalid date2 provided for comparison with \`isSameDate(date1, date2)\`: \`${Y}\`.`);
    } else return console.warn(`Vue Cal: invalid date1 provided for comparison with \`isSameDate(date1, date2)\`: \`${i}\`.`);
    return i.getFullYear() === Y.getFullYear() && i.getMonth() === Y.getMonth() && i.getDate() === Y.getDate();
  }, t = (i, Y, T) => s(i) ? i.getTime() >= Y && i.getTime() <= T : console.warn(`Vue Cal: invalid date provided to \`isInRange(date, rangeStart, rangeEnd)\`: \`${i}\`.`), O = (i) => {
    const Y = i.getFullYear();
    return !(Y % 400) || Y % 100 && !(Y % 4);
  }, E = (i = null, Y) => {
    const T = i && new Date(i.valueOf()) || /* @__PURE__ */ new Date(), ne = Y ? 7 : 6;
    return T.setDate(T.getDate() - (T.getDay() + ne) % 7), T;
  }, W = (i) => i instanceof Date ? i : (i.length === 10 && (i += " 00:00"), new Date(i.replace(/-/g, "/"))), $ = (i) => i.getHours() * 60 + i.getMinutes(), h = (i, Y) => {
    typeof i == "string" && (i = i.replace(/-/g, "/")), typeof Y == "string" && (Y = Y.replace(/-/g, "/")), i = new Date(i).setHours(0, 0, 0, 0), Y = new Date(Y).setHours(0, 0, 1, 0);
    const T = (new Date(Y).getTimezoneOffset() - new Date(i).getTimezoneOffset()) * 60 * 1e3;
    return Math.ceil((Y - i - T) / (24 * 3600 * 1e3));
  }, H = (i, Y, T) => Math.abs(i.getTime() - Y.getTime()) <= T * 60 * 1e3, s = (i) => i && i instanceof Date && !isNaN(i), p = (i, Y = "YYYY-MM-DD", T = null) => {
    if (T || (T = v.value), Y || (Y = "YYYY-MM-DD"), Y === "YYYY-MM-DD") return V(i);
    k = {}, S = {};
    const ne = {
      YYYY: () => X(i, T).YYYY,
      YY: () => X(i, T).YY(),
      M: () => X(i, T).M,
      MM: () => X(i, T).MM(),
      MMM: () => X(i, T).MMM(),
      MMMM: () => X(i, T).MMMM(),
      MMMMG: () => X(i, T).MMMMG(),
      D: () => X(i, T).D,
      DD: () => X(i, T).DD(),
      S: () => X(i, T).S(),
      d: () => X(i, T).d,
      dd: () => X(i, T).dd(),
      ddd: () => X(i, T).ddd(),
      dddd: () => X(i, T).dddd(),
      HH: () => le(i, T).HH,
      H: () => le(i, T).H,
      hh: () => le(i, T).hh,
      h: () => le(i, T).h,
      am: () => le(i, T).am,
      AM: () => le(i, T).AM,
      mm: () => le(i, T).mm,
      m: () => le(i, T).m,
      s: () => le(i, T).s
    };
    return Y.replace(/(\{[a-zA-Z]+\}|[a-zA-Z]+)/g, (x, me) => {
      const ue = ne[me.replace(/\{|\}/g, "")];
      return ue !== void 0 ? ue() : me;
    });
  }, V = (i) => {
    const Y = i.getMonth() + 1, T = i.getDate();
    return `${i.getFullYear()}-${Y < 10 ? "0" : ""}${Y}-${T < 10 ? "0" : ""}${T}`;
  }, u = (i, Y = "HH:mm", T = null, ne = !1) => {
    let x = !1;
    if (ne) {
      const [Ve, $e, m] = [i.getHours(), i.getMinutes(), i.getSeconds()];
      Ve + $e + m === 141 && (x = !0);
    }
    if (i instanceof Date && Y === "HH:mm") return x ? "24:00" : J(i);
    S = {}, T || (T = v.value);
    const me = le(i, T), ue = Y.replace(/(\{[a-zA-Z]+\}|[a-zA-Z]+)/g, (Ve, $e) => {
      const m = me[$e.replace(/\{|\}/g, "")];
      return m !== void 0 ? m : $e;
    });
    return x ? ue.replace("23:59", "24:00") : ue;
  }, J = (i) => {
    const Y = i.getHours(), T = i.getMinutes();
    return `${(Y < 10 ? "0" : "") + Y}:${(T < 10 ? "0" : "") + T}`;
  }, K = (i) => {
    const Y = Math.floor(i / 60).toString().padStart(2, 0), T = (i % 60).toString().padStart(2, 0);
    return `${Y}:${T}`;
  }, te = (i) => {
    if (i > 3 && i < 21) return "th";
    switch (i % 10) {
      case 1:
        return "st";
      case 2:
        return "nd";
      case 3:
        return "rd";
      default:
        return "th";
    }
  }, X = (i, Y) => {
    if (k.D) return k;
    const T = i.getFullYear(), ne = i.getMonth() + 1, x = i.getDate(), ue = (i.getDay() - 1 + 7) % 7;
    return k = {
      // Year.
      YYYY: T,
      // 2024.
      YY: () => T.toString().substring(2),
      // 24.
      // Month.
      M: ne,
      // 1 to 12.
      MM: () => ne.toString().padStart(2, 0),
      // 01 to 12.
      MMM: () => Y.months[ne - 1].substring(0, 3),
      // Jan to Dec.
      MMMM: () => Y.months[ne - 1],
      // January to December.
      MMMMG: () => (Y.monthsGenitive || Y.months)[ne - 1],
      // January to December in genitive form (Greek...)
      // Day.
      D: x,
      // 1 to 31.
      DD: () => x.toString().padStart(2, 0),
      // 01 to 31.
      S: () => te(x),
      // st, nd, rd, th.
      // Day of the week.
      d: ue + 1,
      // 1 to 7 with 7 = Sunday.
      // Some locales have same start for all the days, so they have specific abbrev in weekDaysShort.
      dd: () => Y.weekDaysShort.length ? Y.weekDaysShort[ue] : Y.weekDays[ue][0],
      // M to S.
      ddd: () => Y.weekDaysShort.length ? Y.weekDaysShort[ue] : Y.weekDays[ue].substr(0, 3),
      // Mon to Sun.
      dddd: () => Y.weekDays[ue]
      // Monday to Sunday.
    }, k;
  }, le = (i, Y) => {
    if (S.am) return S;
    let T, ne, x;
    i instanceof Date ? (T = i.getHours(), ne = i.getMinutes(), x = i.getSeconds()) : (T = Math.floor(i / 60), ne = Math.floor(i % 60));
    const me = T % 12 ? T % 12 : 12, ue = (Y || { am: "am", pm: "pm" })[T === 24 || T < 12 ? "am" : "pm"];
    return S = {
      H: T,
      h: me,
      HH: T.toString().padStart(2, 0),
      hh: me.toString().padStart(2, 0),
      am: ue,
      AM: ue.toUpperCase(),
      m: ne,
      mm: ne.toString().padStart(2, 0),
      s: x
    }, S;
  };
  return {
    addDatePrototypes: w,
    removeDatePrototypes: F,
    updateTexts: j,
    addDays: b,
    subtractDays: C,
    addHours: l,
    subtractHours: D,
    addMinutes: g,
    subtractMinutes: a,
    snapToInterval: U,
    getWeek: y,
    isToday: I,
    isSameDate: ae,
    isInRange: t,
    isLeapYear: O,
    getPreviousFirstDayOfWeek: E,
    stringToDate: W,
    dateToMinutes: $,
    countDays: h,
    datesInSameTimeStep: H,
    isValid: s,
    formatDate: p,
    formatDateLite: V,
    formatTime: u,
    formatTimeLite: J,
    formatMinutes: K
  };
}, Nt = (r) => {
  const { dateUtils: e, config: o } = r;
  let n = 0;
  const c = z(() => {
    var E, W, $, h, H;
    const t = {
      // A map of events indexed by { YYYY: { MM: { DD: [] } } }.
      // Each year contains a map of 12 months starting from 1, each containing a map of days starting from 1, each containing an array of event IDs.
      byYear: {},
      byDate: {},
      // A map of single-day events indexed by date.
      recurring: [],
      // An array of events IDs that are recurring.
      multiday: [],
      // An array of events IDs that are multiday.
      byId: {}
      // A map of all the events indexed by ID for fast lookup. Each event is the original full event object.
    }, O = o.events.slice().sort((s, p) => s.start - p.start < 0 ? -1 : 1);
    for (let s of O) {
      const p = typeof s.start == "string" || typeof s.end == "string", V = !((E = s._) != null && E.register) || !s.isOverlapping || !s.delete;
      let u = !1;
      if (!p && ((W = s._) != null && W.cachedStart) && (($ = s._) != null && $.cachedEnd) && (u = s.start.getTime() !== ((h = s._) == null ? void 0 : h.cachedStart) || s.end.getTime() !== ((H = s._) == null ? void 0 : H.cachedEnd)), p || V || u) {
        if (!k(s)) continue;
        S(s), s._.cachedStart = s.start.getTime(), s._.cachedEnd = s.end.getTime();
      }
      if (t.byId[s._.id] = s, s.recurring)
        t.recurring.push(s._.id);
      else if (!e.isSameDate(s.start, new Date(s.end.getTime() - 1)))
        s._.multiday = o.multidayEvents, o.multidayEvents ? t.multiday.push(s._.id) : (console.info("Vue Cal: Multi-day events provided without being enabled. Truncating event end to next midnight."), s.end = new Date(new Date(s.start).setHours(23, 59, 59, 999)), S(s)), t.byDate[s._.startFormatted] || (t.byDate[s._.startFormatted] = []), t.byDate[s._.startFormatted].push(s._.id);
      else {
        t.byDate[s._.startFormatted] || (t.byDate[s._.startFormatted] = []), t.byDate[s._.startFormatted].push(s._.id);
        const J = s._.startFormatted.substring(0, 4), K = s._.startFormatted.substring(5, 7), te = s._.startFormatted.substring(8, 10);
        t.byYear[J] || (t.byYear[J] = {}), t.byYear[J][K] || (t.byYear[J][K] = {}), t.byYear[J][K][te] || (t.byYear[J][K][te] = []), t.byYear[J][K][te].push(s._.id);
      }
    }
    return t;
  }), k = (t) => !t.start || !t.end ? (console.error("Vue Cal: Event is missing start or end date", t), !1) : (typeof t.start == "string" && (t.start = e.stringToDate(t.start)), typeof t.end == "string" && (t.end = e.stringToDate(t.end)), t.start.setSeconds(0, 0), t.end.getSeconds() === 59 ? t.end.setMinutes(t.end.getMinutes() + 1, 0, 0) : t.end.setSeconds(0, 0), isNaN(t.start) || isNaN(t.end) || t.end.getTime() < t.start.getTime() ? (isNaN(t.start) ? console.error(`Vue Cal: invalid start date for event "${t.title}".`, t.start) : isNaN(t.end) ? console.error(`Vue Cal: invalid end date for event "${t.title}".`, t.end) : console.error(`Vue Cal: invalid event dates for event "${t.title}". The event ends before it starts.`, t.start, t.end), !1) : !0), S = (t) => {
    t._ || (t._ = {}), t._.id = t._.id || ++n, t._.multiday = !e.isSameDate(t.start, new Date(t.end.getTime() - 1)), t._.startFormatted = e.formatDate(t.start), t._.endFormatted = e.formatDate(t.end), t._.startMinutes = ~~e.dateToMinutes(t.start), t._.endMinutes = ~~e.dateToMinutes(t.end);
    const O = t.start.getHours(), E = t.start.getMinutes().toString().padStart(2, 0), W = t.end.getHours(), $ = t.end.getMinutes().toString().padStart(2, 0);
    t._.startTimeFormatted24 = `${O.toString().padStart(2, 0)}:${E}`, t._.startTimeFormatted12 = `${O % 12 || 12}${E ? `:${E}` : ""} ${O < 12 ? "AM" : "PM"}`, t._.endTimeFormatted24 = `${W.toString().padStart(2, 0)}:${$}`, t._.endTimeFormatted12 = `${W % 12 || 12}${$ ? `:${$}` : ""} ${W < 12 ? "AM" : "PM"}`, t._.duration = Math.abs(~~((t.end - t.start) / 6e4)), t.delete || (t.delete = function(h) {
      return j(this._.id, h);
    }), t._.deleting === void 0 && (t._.deleting = !1), t._.deleted === void 0 && (t._.deleted = !1), t.isOverlapping || (t.isOverlapping = function(h = null) {
      return this.getOverlappingEvents(h).length;
    }), t.getOverlappingEvents || (t.getOverlappingEvents = function(h = null) {
      var u;
      const H = (h == null ? void 0 : h.start) || this.start, s = (h == null ? void 0 : h.end) || this.end, p = (h == null ? void 0 : h.schedule) !== void 0 && (h == null ? void 0 : h.schedule) !== null ? h.schedule : this.schedule, V = (u = o.schedules) != null && u.length ? p : null;
      return b(H, s, { excludeIds: [this._.id], schedule: V, exactTime: !0 });
    }), t._.register || (t._.register = (h) => {
      t._.$el = h, t._.fireCreated && (r.emit("event-created", t), delete t._.fireCreated);
    }), t._.unregister || (t._.unregister = () => {
      t._.$el = null, t._.register = null, t.isOverlapping = null, t.getOverlappingEvents = null, t.delete = null;
    });
  }, v = (t) => c.value.byId[t], w = (t) => {
    const O = [];
    for (const { start: E, end: W } of t) {
      const $ = b(E, W);
      $.length && O.push(...$);
    }
    return O;
  }, F = (t) => {
    var W;
    if (!t.start || !t.end) {
      console.error("Vue Cal: Cannot create an event without valid start and end dates.");
      return;
    }
    o.snapToInterval && (e.snapToInterval(t.start, o.snapToInterval), e.snapToInterval(t.end, o.snapToInterval)), t = { ...t };
    const O = typeof t.start == "string" ? e.stringToDate(t.start) : new Date(t.start), E = typeof t.end == "string" ? e.stringToDate(t.end) : new Date(t.end);
    if (!t.allDay && o.time && ((W = o.specialHoursDisallowed) != null && W.hasAny) && Ye({
      start: O,
      end: E,
      schedule: t.schedule,
      disallowed: o.specialHoursDisallowed,
      hasSchedules: !!(o.schedules && o.schedules.length)
    })) {
      console.warn("Vue Cal: Cannot create an event overlapping a time range where allowEvents is false.");
      return;
    }
    return t.start = O, t.end = E, t._ || (t._ = {}), t._.id = ++n, t._.fireCreated = !0, o.events.push(t), t;
  }, j = async (t, O = 0) => {
    var H, s;
    if (!t) return console.warn("Vue Cal: Cannot delete event without its ID or criteria.");
    let E = typeof t == "string" || !isNaN(t) ? t : null;
    const W = typeof t == "object" ? Object.entries(t) : null;
    if (W) {
      const [p, V] = W[0];
      E = (H = o.events.find((u) => u[p] === V)) == null ? void 0 : H._.id;
    }
    if (!o.editableEvents.delete)
      return console.info("Vue Cal: Event deletion is disabled. Enable it with the `editable-events` props.");
    if (!E) return console.warn("Vue Cal: Cannot delete event without its ID.");
    const $ = o.events.findIndex((p) => p._.id === E);
    if ($ === -1) return console.warn(`Vue Cal: Cannot delete unknown event \`${E}\`.`);
    const h = o.events[$];
    if (h.deletable === !1) return console.warn(`Vue Cal: Can't delete event \`${E}\` since it was explicitely set to \`delete: false\`.`);
    switch (O) {
      case 0:
        h._.deleting ? o.events.splice($, 1) : h._.deleting = !0;
        break;
      // Display the delete button.
      case 1:
        h._.deleting = !0;
        break;
      // Visual deletion + external DOM event firing.
      // When explicitly using this stage, the event will be visually deleted but still present in the
      // source of truth until the cell is unmounted (by navigating away).
      case 2:
        h._.deleted = !0, o.events[$]._.deleted = !0, (s = h._.$el) == null || s.dispatchEvent(new CustomEvent("event-deleted", { detail: h._.id }));
        break;
      // Effective deletion from the source of truth (by default, when unmounting the cell).
      case 3:
        o.events.splice($, 1), r.emit("update:events", o.events), r.emit("event-delete", h);
        break;
    }
    return !0;
  }, f = (t, O, E) => {
    const W = o.allDayEvents ? { allDay: E } : {}, $ = b(t, O, { background: !1, ...W });
    if (!$.length) return { cellOverlaps: {}, longestStreak: 0 };
    const h = {};
    let H = [], s = 0;
    $.sort((p, V) => p.start - V.start || p.end - p.start - (V.end - V.start));
    for (const p of $) {
      const V = p._.id;
      h[V] || (h[V] = { overlaps: /* @__PURE__ */ new Set(), maxConcurrent: 1, position: 0 }), H = H.filter((X) => X.end > p.start);
      const u = H.filter((X) => {
        var i;
        return (!((i = o.schedules) != null && i.length) || p.schedule === X.schedule) && X.start < p.end;
      }), J = new Set(u.map((X) => {
        var le;
        return ((le = h[X._.id]) == null ? void 0 : le.position) ?? 0;
      }));
      let K = 0;
      for (; J.has(K); ) K++;
      h[V].position = K, H.push(p);
      const te = Math.max(1, ...u.map((X) => {
        var le;
        return ((le = h[X._.id]) == null ? void 0 : le.maxConcurrent) ?? 1;
      }));
      h[V].maxConcurrent = Math.max(u.length + 1, te);
      for (const X of u)
        h[X._.id].overlaps.add(V), h[V].overlaps.add(X._.id), h[X._.id].maxConcurrent = h[V].maxConcurrent;
      s = Math.max(s, h[V].maxConcurrent);
    }
    for (const p in h) h[p].overlaps = [...h[p].overlaps];
    return { cellOverlaps: h, longestStreak: s };
  }, b = (t, O, { excludeIds: E = [], schedule: W = null, background: $ = !0, allDay: h = !1, exactTime: H = !1 } = {}) => {
    const { byId: s, byYear: p } = c.value, V = Object.keys(s).length;
    if (!V) return [];
    const u = t.getFullYear(), J = O.getFullYear(), K = t.getMonth() + 1, te = O.getMonth() + 1, X = t.getDate(), le = O.getDate(), i = H ? t.getTime() : new Date(t).setHours(0, 0, 0, 0), Y = H ? O.getTime() : new Date(O).setHours(23, 59, 59, 999), T = new Set(E), ne = [];
    if (V <= 100) {
      for (const x of Object.values(s))
        !x || T.has(x._.id) || W !== null && W !== x.schedule || $ === !1 && x.background || o.allDayEvents && (h && !x.allDay || !h && x.allDay) || x.start.getTime() < Y && x.end.getTime() > i && ne.push(x);
      return ne;
    }
    for (let x = u; x <= J; x++) {
      const me = `${x}`, ue = p[me];
      if (!ue) continue;
      const Ve = x === u ? K : 1, $e = x === J ? te : 12;
      for (let m = Ve; m <= $e; m++) {
        const P = String(m).padStart(2, "0"), A = ue[P];
        if (A)
          for (const q in A) {
            const ee = +q;
            if (x === u && m === K && ee < X || x === J && m === te && ee > le) continue;
            const L = A[q];
            if (L != null && L.length)
              for (let d = 0; d < L.length; d++) {
                const M = s[L[d]];
                !M || T.has(M._.id) || W !== null && W !== M.schedule || $ === !1 && M.background || o.allDayEvents && (h && !M.allDay || !h && M.allDay) || M.start.getTime() < Y && M.end.getTime() > i && ne.push(M);
              }
          }
      }
    }
    return ne;
  }, C = (t, O, E) => {
    const W = t.allDay || !o.time, $ = W ? new Date(t.start).setHours(0, 0, 0, 0) : t.start.getTime(), h = W ? new Date(t.end).setHours(23, 59, 59, 999) : t.end.getTime(), H = W ? new Date(O).setHours(0, 0, 0, 0) : O.getTime(), s = W ? new Date(E).setHours(23, 59, 59, 999) : E.getTime();
    return h > H && $ < s;
  }, l = ke({
    isResizing: !1,
    fromResizer: !1,
    resizingEvent: null,
    resizingOriginalEvent: null,
    resizingLastAcceptedEvent: null,
    startX: 0,
    startY: 0,
    startPercentageX: 0,
    startPercentageY: 0,
    moveX: 0,
    moveY: 0,
    movePercentageX: 0,
    movePercentageY: 0,
    documentMouseX: 0,
    documentMouseY: 0,
    resizeStartDate: null,
    resizeBaselineEndMs: null,
    cellEl: null,
    schedule: null,
    resizeAnchorClientX: 0,
    resizeAnchorClientY: 0,
    resizeSlopExceeded: !1
  }), D = (t, O) => {
    var H;
    const E = l[o.horizontal ? "movePercentageX" : "movePercentageY"];
    let W = Se(E, o);
    if (W = Math.max(0, Math.min(W, 1440)), o.snapToInterval) {
      const s = W + o.snapToInterval / 2;
      W = s - s % o.snapToInterval;
    }
    let $ = t.start, h = new Date(O.getTime() + W * 6e4);
    return l.moveX && ((H = r.touch) != null && H.currentHoveredCell) && l.cellEl && new Date(parseInt(r.touch.currentHoveredCell.dataset.start)), h < l.resizeStartDate && ($ = h, h = l.resizeStartDate), { newStart: $, newEnd: h };
  }, g = 4, a = (t, O) => {
    if (!l.cellEl) return;
    const { top: E, left: W, width: $, height: h } = l.cellEl.getBoundingClientRect();
    l.moveX = t - W, l.moveY = O - E, l.movePercentageX = l.moveX * 100 / $, l.movePercentageY = l.moveY * 100 / h, l.documentMouseX = t, l.documentMouseY = O;
  }, U = (t, O) => {
    var s, p;
    const E = new Date(t.start), W = new Date(t.end);
    let { newStart: $, newEnd: h } = D(t, O);
    if (o.time && !t.allDay && ((s = o.specialHoursDisallowed) != null && s.hasAny)) {
      const V = Xt({
        proposedStart: $,
        proposedEnd: h,
        prevStart: E,
        prevEnd: W,
        schedule: t.schedule,
        disallowed: o.specialHoursDisallowed,
        hasSchedules: !!(o.schedules && o.schedules.length)
      });
      $ = V.start, h = V.end;
    }
    const H = !o.time || t.allDay || !((p = o.specialHoursDisallowed) != null && p.hasAny) || !Ye({
      start: $,
      end: h,
      schedule: t.schedule,
      disallowed: o.specialHoursDisallowed,
      hasSchedules: !!(o.schedules && o.schedules.length)
    });
    return { newStart: $, newEnd: h, internalOk: H };
  }, y = async (t) => {
    var h, H, s, p;
    const { clientX: O, clientY: E } = ((h = t.touches) == null ? void 0 : h[0]) || t, W = O - l.resizeAnchorClientX, $ = E - l.resizeAnchorClientY;
    if (!l.resizeSlopExceeded) {
      if (W * W + $ * $ <= g) return;
      l.resizeSlopExceeded = !0;
    }
    if (a(O, E), l.fromResizer && !l.resizingOriginalEvent) {
      l.resizingOriginalEvent = { ...l.resizingEvent, _: { ...l.resizingEvent._ } };
      const V = ((H = o.eventListeners) == null ? void 0 : H.event) || {};
      (s = V["resize-start"]) == null || s.call(V, { e: t, event: l.resizingEvent });
    }
    if (l.fromResizer && l.resizingEvent) {
      const V = new Date(parseInt(l.cellEl.dataset.start)), { newStart: u, newEnd: J, internalOk: K } = U(l.resizingEvent, V);
      let te = K;
      const { resize: X } = ((p = o.eventListeners) == null ? void 0 : p.event) || {};
      K && X && (te = await X({
        e: t,
        event: { ...l.resizingEvent, start: u, end: J },
        overlaps: l.resizingEvent.getOverlappingEvents({ start: u, end: J })
      })), te !== !1 ? (l.resizingEvent.start = u, l.resizingEvent.end = J, l.resizingLastAcceptedEvent && (l.resizingLastAcceptedEvent = null), t.preventDefault()) : X && (l.resizingLastAcceptedEvent = { ...l.resizingEvent, _: { ...l.resizingEvent._ } });
    }
  }, I = async (t) => {
    var O, E, W, $, h;
    if ((O = r.touch) != null && O.isResizingEvent && l.resizingEvent) {
      const { clientX: H, clientY: s } = ((E = t.changedTouches) == null ? void 0 : E[0]) || t;
      if (!l.resizeSlopExceeded)
        l.resizingEvent.start = new Date(l.resizeStartDate), l.resizingEvent.end = new Date(l.resizeBaselineEndMs);
      else {
        a(H, s);
        const p = new Date(parseInt(l.cellEl.dataset.start)), { newStart: V, newEnd: u, internalOk: J } = U(l.resizingEvent, p);
        let K = J;
        const X = (((W = o.eventListeners) == null ? void 0 : W.event) || {})["resize-end"];
        J && X && (K = await X({
          e: t,
          event: l.resizingEvent,
          original: l.resizingOriginalEvent,
          // Original event details before resizing.
          overlaps: l.resizingEvent.getOverlappingEvents({ start: V, end: u })
        })), l.resizingEvent.start = K === !1 ? (l.resizingLastAcceptedEvent || l.resizingOriginalEvent).start : (($ = l.resizingLastAcceptedEvent) == null ? void 0 : $.start) || V, l.resizingEvent.end = K === !1 ? (l.resizingLastAcceptedEvent || l.resizingOriginalEvent).end : ((h = l.resizingLastAcceptedEvent) == null ? void 0 : h.end) || u, l.resizingEvent._.duration < 1 && l.resizingOriginalEvent && (l.resizingEvent.start = l.resizingOriginalEvent.start, l.resizingEvent.end = l.resizingOriginalEvent.end);
      }
      r.touch.isResizingEvent = !1, r.touch.currentHoveredCell = null;
    }
    document.removeEventListener(t.type === "touchend" ? "touchmove" : "mousemove", y, { passive: !l.fromResizer }), r.touch.isResizingEvent = !1, l.fromResizer = !1, l.resizingEvent = null, l.resizingOriginalEvent = null, l.resizingLastAcceptedEvent = null, l.startX = 0, l.startY = 0, l.moveX = 0, l.moveY = 0, l.startPercentageX = 0, l.startPercentageY = 0, l.movePercentageX = 0, l.movePercentageY = 0, l.documentMouseX = 0, l.documentMouseY = 0, l.cellEl = null, l.resizeStartDate = null, l.resizeBaselineEndMs = null, l.schedule = null, l.resizeAnchorClientX = 0, l.resizeAnchorClientY = 0, l.resizeSlopExceeded = !1;
  };
  return {
    events: c,
    resizeState: l,
    getEvent: v,
    getViewEvents: w,
    getCellOverlappingEvents: f,
    getEventsInRange: b,
    createEvent: F,
    deleteEvent: j,
    isEventInRange: C,
    handleEventResize: (t, O, E) => {
      var $;
      const W = (($ = t.touches) == null ? void 0 : $[0]) || t;
      if (l.fromResizer = !!W.target.closest(".vuecal__event-resizer"), l.fromResizer) {
        r.touch.isResizingEvent = !0;
        const h = E.getBoundingClientRect();
        l.startX = W.clientX - h.left, l.startY = W.clientY - h.top, l.startPercentageX = l.startX * 100 / h.width, l.startPercentageY = l.startY * 100 / h.height, l.cellEl = E.closest(".vuecal__cell"), l.resizeStartDate = new Date(O.start.getTime()), l.resizeBaselineEndMs = O.end.getTime(), l.resizingEvent = O, l.resizeAnchorClientX = W.clientX, l.resizeAnchorClientY = W.clientY, l.resizeSlopExceeded = !1, document.addEventListener(t.type === "touchstart" ? "touchmove" : "mousemove", y, { passive: !l.fromResizer }), document.addEventListener(t.type === "touchstart" ? "touchend" : "mouseup", I, { once: !0 });
      }
    }
  };
}, Wt = ({ config: r, dateUtils: e, emit: o, texts: n, eventsManager: c }, k) => {
  const { availableViews: S } = r, v = de(r.view && S[r.view] ? r.view : r.defaultView), w = de(r.selectedDate || null), F = de(/* @__PURE__ */ new Date()), j = de(new Date(r.viewDate || F.value));
  j.value.setHours(0, 0, 0, 0);
  const f = de(new Date(j));
  let b = null;
  const C = z(() => v.value === "month" ? f.value : E.value), l = z(() => v.value === "month" ? new Date(f.value.getFullYear(), f.value.getMonth() + 1, 0, 23, 59, 59, 999) : $.value), D = z(() => v.value === "week" ? e.getPreviousFirstDayOfWeek(E.value, r.startWeekOnSunday) : v.value === "month" ? E.value : C.value), g = z(() => {
    if (v.value === "week") {
      const d = e.addDays(D.value, 7);
      return d.setMilliseconds(-1), d;
    }
    return v.value === "month" ? $.value : l.value;
  }), a = z(() => {
    const d = F.value.getTime();
    if (v.value === "week")
      return D.value.getTime() <= d && d <= g.value.getTime();
    const M = E.value.getTime(), B = $.value.getTime();
    return M <= d && d <= B;
  }), U = ke({
    show: z(() => {
      if (["day", "days", "week"].includes(v.value) && !(!a.value || !r.time || r.allDay) && !(r.timeFrom > e.dateToMinutes(F.value)) && !(e.dateToMinutes(F.value) > r.timeTo))
        return !0;
    }),
    nowInMinutes: z(() => e.dateToMinutes(F.value)),
    todaysTimePosition: z(() => Oe(U.nowInMinutes, r)),
    style: z(() => `${r.horizontal ? "left" : "top"}: ${U.todaysTimePosition}%`),
    currentTime: z(() => e.formatTime(F.value, r.twelveHour ? "h:mm {am}" : "HH:mm"))
  });
  function y() {
    F.value = /* @__PURE__ */ new Date(), b = setTimeout(y, 60 * 1e3);
  }
  function I() {
    b = setTimeout(y, (60 - (/* @__PURE__ */ new Date()).getSeconds()) * 1e3), y();
  }
  const ae = z(() => {
    if (!r.availableViews[v.value]) return 1;
    let d = r.availableViews[v.value].cols;
    return r.hasHiddenDays && ["week", "month"].includes(v.value) && (d -= r.hasHiddenDays), d;
  }), t = z(() => {
    var d;
    return ((d = r.availableViews[v.value]) == null ? void 0 : d.rows) || 1;
  }), O = z(() => ae.value * t.value), E = z(() => {
    if (v.value === "month") {
      let d = f.value.getDay() || 7;
      return r.startWeekOnSunday && !r.hideWeekdays[7] && (d += 1), r.viewDayOffset && (d -= r.viewDayOffset), e.subtractDays(f.value, d - 1);
    }
    if (v.value === "week") {
      const d = "1234567".split("").filter((B) => !Object.keys(r.hideWeekdays).includes(B));
      let M = Math.min(...d);
      return r.startWeekOnSunday && !r.hideWeekdays[7] && (M = 1), r.viewDayOffset && (M += r.viewDayOffset), e.addDays(f.value, M - 1);
    }
    return f.value;
  }), W = z(() => {
    const d = [], M = ["days", "week", "month"].includes(v.value);
    let B = 0;
    for (let Z = 0; Z < O.value + B; Z++)
      switch (v.value) {
        case "day":
        case "days":
        case "week":
        case "month": {
          const re = e.addDays(E.value, Z), je = re.getDay() || 7;
          if (M && r.hasHiddenDays && r.hideWeekdays[je]) {
            B++;
            continue;
          }
          const Me = new Date(re);
          Me.setHours(23, 59, 59, 999), d.push({ start: re, startFormatted: e.formatDate(re), end: Me });
          break;
        }
        case "year":
          d.push({
            start: new Date(E.value.getFullYear(), Z, 1, 0, 0, 0, 0),
            end: new Date(E.value.getFullYear(), Z + 1, 0, 23, 59, 59, 999)
          });
          break;
        case "years":
          d.push({
            start: new Date(E.value.getFullYear() + Z, 0, 1, 0, 0, 0, 0),
            end: new Date(E.value.getFullYear() + Z + 1, 0, 0, 23, 59, 59, 999)
          });
          break;
      }
    return d;
  }), $ = z(() => W.value[W.value.length - 1].end), h = de("right"), H = z(() => {
    const d = Object.keys(r.availableViews);
    return d[d.indexOf(v.value) + 1];
  }), s = z(() => {
    const d = Object.keys(r.availableViews);
    return d[d.indexOf(v.value) - 1];
  });
  function p(d, M, B = !1) {
    if (!M || !M[d]) return d + 1;
    const Z = M[d];
    return B && typeof Z == "string" ? Z.substring(0, 3) : Z;
  }
  function V(d, M, B) {
    const { monthsArray: Z, monthBeforeDay: re, canTruncate: je, xs: Me } = B, be = d.getMonth(), ze = d.getFullYear(), Ce = M.getMonth(), Fe = M.getFullYear(), Ie = be !== Ce, zt = ze !== Fe, Ee = je && (Me || Ie), Re = d.getDate(), Xe = M.getDate();
    return zt ? re ? `${p(be, Z, Ee)} ${Re}, ${ze} - ${p(Ce, Z, Ee)} ${Xe}, ${Fe}` : `${Re} ${p(be, Z, Ee)} ${ze} - ${Xe} ${p(Ce, Z, Ee)} ${Fe}` : Ie ? re ? `${p(be, Z, Ee)} ${Re} - ${p(Ce, Z, Ee)} ${Xe}, ${ze}` : `${Re} ${p(be, Z, Ee)} - ${Xe} ${p(Ce, Z, Ee)} ${ze}` : re ? `${p(be, Z, Ee)} ${Re}-${Xe}, ${ze}` : `${Re}-${Xe} ${p(be, Z, Ee)} ${ze}`;
  }
  const u = z(() => {
    const { dateFormat: d, months: M, monthsGenitive: B, week: Z, truncations: re } = n, je = r.locale, Me = re !== !1, be = d.indexOf("M") < d.indexOf("D"), ze = B && je === "el" ? B : M;
    switch (v.value) {
      case "day":
        return e.formatDate(E.value, d);
      case "days":
      case "week": {
        const Ce = {
          monthsArray: ze,
          monthBeforeDay: be,
          canTruncate: Me,
          xs: r.xs
        };
        let Fe = V(E.value, $.value, Ce);
        if (v.value === "week") {
          const Ie = e.getWeek(
            E.value,
            r.startWeekOnSunday && !r.hideWeekdays[7]
          );
          Fe += ` <small>${Z} ${Ie}</small>`;
        }
        return Fe;
      }
      case "month": {
        const Ce = `${r.xs && Me ? "MMM" : "MMMM"} YYYY`;
        return e.formatDate(C.value, Ce);
      }
      case "year":
        return E.value.getFullYear();
      case "years":
        return `${E.value.getFullYear()} - ${l.value.getFullYear()}`;
    }
  });
  async function J() {
    switch (f.value = new Date(j.value || F.value), f.value.setHours(0, 0, 0, 0), v.value) {
      case "day":
        break;
      case "days":
        break;
      case "week":
        f.value = e.getPreviousFirstDayOfWeek(f.value, r.startWeekOnSunday && !r.hideWeekdays[7]);
        break;
      case "month":
        f.value = new Date(f.value.getFullYear(), f.value.getMonth(), 1, 0, 0, 0, 0);
        break;
      case "year":
        f.value = new Date(f.value.getFullYear(), 0, 1, 0, 0, 0, 0);
        break;
      case "years":
        f.value = new Date(f.value.getFullYear() - f.value.getFullYear() % O.value, 0, 1, 0, 0, 0, 0);
        break;
    }
    F.value = /* @__PURE__ */ new Date(), r.ready && (await qe(), o("view-change", {
      id: v.value,
      title: u.value,
      start: C.value,
      end: l.value,
      extendedStart: D.value,
      extendedEnd: g.value,
      cellDates: W.value,
      containsToday: a.value,
      events: q.value
    }));
  }
  function K(d) {
    const M = v.value, B = r.availableViews[M];
    d[M] && JSON.stringify(d[M]) === JSON.stringify(B) || J();
  }
  function te(d, M = !0, B = null) {
    const Z = Object.keys(r.availableViews);
    v.value === d && !B || (Z.includes(d) ? (h.value = Z.indexOf(d) < Z.indexOf(v.value) ? "left" : "right", M && v.value !== d && o("update:view", d), v.value = d, B ? x(B) : J()) : console.warn(`Vue Cal: the \`${d}\` view is not available.`));
  }
  function X() {
    H.value ? te(H.value) : console.warn("Vue Cal: no broader view is available.");
  }
  function le() {
    s.value ? te(s.value) : console.warn("Vue Cal: no narrower view is available.");
  }
  function i() {
    T(!1);
  }
  function Y() {
    T(!0);
  }
  function T(d = !0) {
    let M = new Date(j.value);
    switch (v.value) {
      case "day":
      case "days":
        d ? M = e.addDays($.value, 1) : M = e.subtractDays(E.value, O.value);
        break;
      case "week": {
        d ? (M = e.addDays(E.value, 7), M.setHours(0, 0, 0, 0)) : M = e.subtractDays(D.value, O.value);
        break;
      }
      case "month": {
        const B = d ? 1 : -1;
        M = new Date(M.getFullYear(), M.getMonth() + B, 1, 0, 0, 0, 0);
        break;
      }
      case "year": {
        const B = d ? 1 : -1;
        M = new Date(M.getFullYear() + B, 1, 1, 0, 0, 0, 0);
        break;
      }
      case "years": {
        const B = d ? O.value : -O.value;
        M = new Date(M.getFullYear() + B, 1, 1, 0, 0, 0, 0);
        break;
      }
    }
    x(M);
  }
  function ne() {
    const d = /* @__PURE__ */ new Date();
    d.setHours(0, 0, 0, 0), x(d);
  }
  function x(d, M = !0, B = !1) {
    if (!e.isValid(d)) return console.warn("Vue Cal: can't navigate to the given date: invalid date provided to `updateViewDate(date)`.");
    let [Z, re] = [E.value, $.value];
    v.value === "month" && ([Z, re] = [C.value, l.value]), d.setHours(0, 0, 0, 0), j.value = d, M && o("update:viewDate", d), (!e.isInRange(d, Z, re) || B) && (h.value = d.getTime() < Z.getTime() ? "left" : "right", J());
  }
  function me(d, M = !0) {
    if (!e.isValid(d)) return console.warn("Vue Cal: can't update the selected date: invalid date provided to `updateSelectedDate(date)`.");
    const { isValid: B, isSameDate: Z } = e;
    (!w.value || !B(w.value) || !Z(d, w.value)) && (d.setHours(0, 0, 0, 0), w.value = d, M && o("update:selectedDate", d));
  }
  function ue(d) {
    !d && !f.value.getDay() ? x(e.addDays(f.value, 1), !0, !0) : (h.value = "left", J());
  }
  function Ve(d) {
    d && r.startWeekOnSunday && !f.value.getDay() ? x(e.addDays(f.value, 1), !0, !0) : !d && r.startWeekOnSunday && f.value.getDay() === 1 && x(e.subtractDays(f.value, 1), !0, !0);
  }
  function $e() {
    J();
  }
  function m(d) {
    var re;
    const M = (re = k.value) == null ? void 0 : re.querySelector(".vuecal__scrollable"), B = d - r.timeFrom, Z = B > 0 ? B * r.timeCellHeight / r.timeStep : 0;
    M == null || M.scrollTo({ top: Z, behavior: "smooth" });
  }
  function P() {
    const d = /* @__PURE__ */ new Date();
    m(d.getHours() * 60 + d.getMinutes());
  }
  function A() {
    m(0);
  }
  const q = z(() => c.getViewEvents(W.value)), ee = c.createEvent, L = c.deleteEvent;
  return De(() => r.view, (d) => te(d, !1)), De(() => r.availableViews, K), De(() => r.datePicker, () => te("month")), De(() => r.viewDate, (d) => x(d, !1)), De(() => r.selectedDate, (d) => me(d, !1)), De(() => r.startWeekOnSunday, (d) => ue(d)), De(() => r.hideWeekends, (d) => Ve(d)), De(() => r.hideWeekdays, $e), De(() => O.value, () => {
    O.value > 90 && console.warn("Vue Cal: high cell count detected. Performance may degrade when interactions are enabled.");
  }), De(() => r.watchRealTime, (d) => {
    d && r.time ? I() : b = clearTimeout(b);
  }), J(), r.time && r.watchRealTime && I(), We(() => b = clearTimeout(b)), {
    now: F,
    id: v,
    broaderView: H,
    narrowerView: s,
    title: u,
    viewDate: j,
    start: C,
    end: l,
    extendedStart: D,
    // Full range, including out of scope month days, and hidden leading/trailing days.
    extendedEnd: g,
    // Full range, including out of scope month days, and hidden leading/trailing days.
    firstCellDate: E,
    lastCellDate: $,
    containsToday: a,
    nowLine: U,
    selectedDate: w,
    cellDates: W,
    cols: ae,
    rows: t,
    // All the events are stored and indexed in the events object of the eventsManager.
    // The following events array is only a subset of visible ones, plus any potential recurring
    // and multi-day events.
    events: q,
    transitionDirection: h,
    switch: (d, M) => te(d, !0, M),
    broader: X,
    narrower: le,
    previous: i,
    next: Y,
    navigate: T,
    goToToday: ne,
    updateViewDate: x,
    updateSelectedDate: me,
    scrollToCurrentTime: P,
    scrollToTime: m,
    scrollTop: A,
    createEvent: ee,
    deleteEvent: L,
    // Getters.
    get isDay() {
      return v.value === "day";
    },
    get isDays() {
      return v.value === "days";
    },
    get isWeek() {
      return v.value === "week";
    },
    get isMonth() {
      return v.value === "month";
    },
    get isYear() {
      return v.value === "year";
    },
    get isYears() {
      return v.value === "years";
    }
  };
}, ft = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], mt = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], ht = "Years", gt = "Year", yt = "Month", Dt = "Week", pt = "Days", wt = "Day", bt = "Today", Tt = "No Event", _t = "All-day", kt = "Delete", $t = "Create an event", Mt = "dddd, MMMM D, YYYY", Et = "am", St = "pm", st = {
  weekDays: ft,
  months: mt,
  years: ht,
  year: gt,
  month: yt,
  week: Dt,
  days: pt,
  day: wt,
  today: bt,
  noEvent: Tt,
  allDay: _t,
  deleteEvent: kt,
  createEvent: $t,
  dateFormat: Mt,
  am: Et,
  pm: St
}, It = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  allDay: _t,
  am: Et,
  createEvent: $t,
  dateFormat: Mt,
  day: wt,
  days: pt,
  default: st,
  deleteEvent: kt,
  month: yt,
  months: mt,
  noEvent: Tt,
  pm: St,
  today: bt,
  week: Dt,
  weekDays: ft,
  year: gt,
  years: ht
}, Symbol.toStringTag, { value: "Module" })), Be = ke({
  texts: { ...ge.texts },
  // Make texts reactive before a locale is loaded.
  dateUtils: vt(ge.texts, st)
  // Some Date utils functions need localized texts.
}), Gt = ({ props: r, emit: e, attrs: o, vuecalEl: n, uid: c }) => {
  const k = ke({
    uid: c,
    // The Vuecal instance unique ID, used for dnd source-target identification.
    emit: e,
    texts: { ...Be.texts },
    // Make texts reactive before a locale is loaded.
    // The date utils composable.
    // A class/composable is needed in order to access the user locale in all the methods, and
    // independently of other potential Vue Cal instances on the same page.
    dateUtils: { ...Be.dateUtils },
    now: /* @__PURE__ */ new Date(),
    config: {},
    eventsManager: {},
    view: {},
    // At any time this object will be filled with current view details and visible events.
    dnd: {},
    // Drag and drop module.
    // stores the gesture related states. E.g. dragging event, resizing event, etc.
    touch: {
      isDraggingCell: !1,
      isDraggingEvent: !1,
      isResizingEvent: !1,
      currentHoveredCell: null
      // Track the cell currently being hovered during event resizing.
    }
  });
  return k.dateUtils = vt(Object.assign(ge.texts, k.texts), st), k.config = Ft(k, r, o), k.eventsManager = Nt(k), k.view = Wt(k, n), k.dnd = Bt(k), k;
}, qt = 1440, Jt = {
  allDayEvents: { type: Boolean, default: !1 },
  // Display all-day events in a fixed top bar on the day, days & week views.
  stackEvents: { type: Boolean, default: !1 },
  // Alias for specialHours when specialHours is empty; same shape. Kept as separate prop for clearer naming (e.g. business hours).
  businessHours: { type: Object, default: () => ({}) },
  clickToNavigate: { type: Boolean, default: void 0 },
  // Setting to false will force it off on date-picker.
  currentTimeLabel: { type: Boolean, default: !1 },
  // Show or hide the current time label in the time column.
  dark: { type: Boolean, default: !1 },
  // Dark theme.
  datePicker: { type: Boolean, default: !1 },
  // Shorthand for xs: true, views: [month, year, years], clickToNavigate: true.
  disableDays: { type: Array, default: () => [] },
  // Array of specific dates to disable.
  // Can be true false or a finer grain permissions object like:
  // { drag: bool, resize: bool, resizeX: bool, create: bool, delete: bool }
  editableEvents: { type: [Boolean, Object], default: !1 },
  // Minimum drag distance in pixels to create an event (prevents accidental event creation when trying to navigate).
  eventCreateMinDrag: { type: Number, default: 15 },
  // The minimum drag distance in pixels to create an event.
  // The array of events to display in Vue Cal.
  // Can hold just the view events and be updated or the full array of all events available.
  events: { type: Array, default: () => [] },
  // Displays an events counter in each cell on month view or year view.
  // Can be a boolean or an array of views to display the event count on.
  eventCount: { type: [Boolean, Array], default: !1 },
  eventsOnMonthView: { type: Boolean, default: !1 },
  // Displays events in full on month view.
  hideWeekdays: { type: Array, default: () => [] },
  // An array of strings. Possible values: 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'.
  hideWeekends: { type: Boolean, default: !1 },
  // Show or hide both Saturday and Sunday in days, week and month views.
  horizontal: { type: Boolean, default: !1 },
  // Show the calendar timeline horizontally.
  // en-us is the default and fallback if locale is not supported.
  // The locale can also be provided externally to avoid using Promises.
  locale: { type: String, default: "" },
  // A language to use for all the texts.
  maxDate: { type: [String, Date], default: "" },
  // Mostly for date pickers, sets a maximum date for cell interactions.
  minDate: { type: [String, Date], default: "" },
  // Mostly for date pickers, sets a minimum date for cell interactions.
  multidayEvents: { type: Boolean, default: !0 },
  // Allow events to span multiple days.
  // A 2-way binding that highlights the selected date in the calendar but does not navigate to it.
  selectedDate: { type: [String, Date], default: "" },
  // The selected date in the calendar !== viewDate.
  sm: { type: Boolean, default: !1 },
  // Small size (truncates texts + specific styles).
  specialHours: { type: Object, default: () => ({}) },
  // Highlight special time ranges per weekday, with optional schedule-specific overrides.
  schedules: { type: Array, default: () => [] },
  // Split a day in different persons/rooms/locations schedules.
  snapToInterval: { type: Number, default: 0 },
  // Snap the event start and end to a specific interval in minutes.
  startWeekOnSunday: { type: Boolean, default: !1 },
  // Shows Sunday before Monday in days, week and month views.
  theme: { type: [String, Boolean], default: "default" },
  // Only adds a CSS class when set to default.
  time: { type: Boolean, default: !0 },
  // Show or hide the time column.
  timeAtCursor: { type: Boolean, default: !1 },
  // Show or hide the "time at cursor" line.
  timeCellHeight: { type: Number, default: 40 },
  // In pixels.
  timeFormat: { type: String, default: "" },
  // Overrides the default time format.
  timeFrom: { type: Number, default: 0 },
  // Start time of the time column, in minutes.
  timeStep: { type: Number, default: 60 },
  // Step amount for the time in the time column, in minutes.
  timeTo: { type: Number, default: qt },
  // End time of the time column, in minutes.
  titleBar: { type: Boolean, default: !0 },
  // Show or hide the header title bar.
  todayButton: { type: Boolean, default: !0 },
  // Show or hide the header today button.
  twelveHour: { type: Boolean, default: !1 },
  // 12 or 24 hour format are respectively written like 1pm and 13:00.
  // Sets the calendar view to one of: 'day', 'days', 'week', 'month', 'year', 'years'. Default 'week' or 'month' if datePicker.
  // Gets updated on view navigation.
  view: { type: String, default: "" },
  viewDate: { type: [String, Date], default: "" },
  // The view will automatically set its start and end to present this date.
  // Only available for month and day views, this will shift the start of the view (left or right) by x days (signed integer).
  viewDayOffset: { type: Number, default: 0 },
  // The list of all the view that will be available in this calendar.
  // Default for normal layout: ['day', 'days', 'week', 'month', 'year', 'years'] }.
  // Default for date picker layout: ['month', 'year', 'years'].
  views: { type: [Array, Object] },
  viewsBar: { type: Boolean, default: !0 },
  // Show or hide the headers view selection bar.
  watchRealTime: { type: Boolean, default: !1 },
  // More expensive, so only trigger on demand.
  weekNumbers: { type: Boolean, default: !1 },
  // Show the weeks numbers in a column on month view.
  xs: { type: Boolean, default: !1 }
  // Extra small size for date pickers (truncates texts + specific styles).
  // TODO:
  // minEventWidth: { type: Number, default: 0 },
  // minScheduleWidth: { type: Number, default: 0 },
  // overlapsPerTimeStep: { type: Boolean, default: false },
}, Zt = { class: "vuecal__header" }, Ut = {
  key: 0,
  class: "vuecal__views-bar"
}, Kt = ["onClick", "innerHTML"], Qt = {
  key: 1,
  class: "vuecal__title-bar"
}, xt = { class: "vuecal__transition-wrap" }, en = ["disabled", "innerHTML"], tn = {
  __name: "header",
  setup(r) {
    const e = Le("vuecal"), { view: o, config: n } = e, c = () => {
      n.clickToNavigate && o.broader();
    }, k = z(() => n.clickToNavigate ? { click: c } : {});
    return (S, v) => (R(), G("div", Zt, [
      N(S.$slots, "header", {
        view: _(o),
        availableViews: _(n).availableViews,
        vuecal: _(e)
      }),
      S.$slots.header ? se("", !0) : (R(), G(fe, { key: 0 }, [
        _(n).viewsBar ? (R(), G("div", Ut, [
          (R(!0), G(fe, null, we(_(n).availableViews, (w, F) => (R(), G("button", {
            class: ye(["vuecal__view-button", { "vuecal__view-button--active": _(o).id === F }]),
            onClick: (j) => _(o).switch(F),
            innerHTML: _(e).texts[F],
            type: "button"
          }, null, 10, Kt))), 256))
        ])) : se("", !0),
        _(n).titleBar ? (R(), G("nav", Qt, [
          he("button", {
            class: ye(["vuecal__nav vuecal__nav--prev", { "vuecal__nav--default": !S.$slots["previous-button"] }]),
            onClick: v[0] || (v[0] = (...w) => _(o).previous && _(o).previous(...w)),
            type: "button"
          }, [
            N(S.$slots, "previous-button")
          ], 2),
          he("div", xt, [
            Pe(Ue, {
              name: `vuecal-slide-fade--${_(o).transitionDirection}`
            }, {
              default: Q(() => [
                (R(), G("div", {
                  key: _(o).id + _(o).start.getTime()
                }, [
                  S.$slots.title || S.$slots[`title.${_(o).id}`] ? (R(), He(at(_(n).clickToNavigate && _(o).broaderView ? "button" : "div"), ce({
                    key: 0,
                    class: "vuecal__title"
                  }, Je(k.value)), {
                    default: Q(() => [
                      S.$slots[`title.${_(o).id}`] ? N(S.$slots, `title.${_(o).id}`, oe(ie(_(o))), void 0, void 0, 0) : N(S.$slots, "title", oe(ie(_(o))), void 0, void 0, 1)
                    ]),
                    _: 3
                  }, 16)) : (R(), He(at(_(n).clickToNavigate && _(o).broaderView ? "button" : "div"), ce({
                    key: 1,
                    class: "vuecal__title"
                  }, Je(k.value), {
                    innerHTML: _(o).title
                  }), null, 16, ["innerHTML"]))
                ]))
              ]),
              _: 3
            }, 8, ["name"])
          ]),
          _(n).todayButton ? (R(), G(fe, { key: 0 }, [
            S.$slots["today-button"] ? N(S.$slots, "today-button", {
              navigate: () => !_(o).containsToday && _(o).goToToday(),
              active: _(o).containsToday
            }, void 0, void 0, 0) : (R(), G("button", {
              key: 1,
              class: ye(["vuecal__nav vuecal__nav--today vuecal__nav--default", { "vuecal__nav--active": _(o).containsToday }]),
              onClick: v[1] || (v[1] = (w) => !_(o).containsToday && _(o).goToToday()),
              disabled: !!_(o).containsToday,
              type: "button",
              innerHTML: _(e).texts.today
            }, null, 10, en))
          ], 64)) : se("", !0),
          he("button", {
            class: ye(["vuecal__nav vuecal__nav--next", { "vuecal__nav--default": !S.$slots["next-button"] }]),
            onClick: v[2] || (v[2] = (...w) => _(o).next && _(o).next(...w)),
            type: "button"
          }, [
            N(S.$slots, "next-button")
          ], 2)
        ])) : se("", !0)
      ], 64))
    ]));
  }
}, nn = ["draggable"], sn = { class: "vuecal__event-details" }, an = { class: "vuecal__event-title" }, ln = {
  key: 0,
  class: "vuecal__event-time"
}, rn = {
  key: 0,
  class: "vuecal__event-comma"
}, on = { class: "vuecal__event-start" }, un = {
  key: 1,
  class: "vuecal__event-end"
}, cn = { key: 0 }, dn = ["innerHTML"], vn = 16, ut = {
  __name: "event",
  props: {
    event: { type: Object, required: !0 },
    inAllDayBar: { type: Boolean, default: !1 },
    cellStart: { type: Date, required: !0 },
    cellEnd: { type: Date, required: !0 }
  },
  emits: ["event-drag-start", "event-drag-end", "event-resize-start", "event-resize-end"],
  setup(r, { emit: e }) {
    const o = r, { config: n, view: c, dnd: k, touch: S, dateUtils: v, eventsManager: w } = Le("vuecal"), { handleEventResize: F } = w, j = de(null), f = ke(o.event);
    let b = null;
    const C = ke({
      dragging: !1,
      fromResizer: !1,
      // If the drag originates from the resizer element.
      holding: !1,
      // When the event is clicked and hold for a certain amount of time.
      holdTimer: null,
      // event click and hold detection.
      canTouchAndDrag: null,
      // Wait for 500ms before allowing an event to be dragged after touchstart.
      touchAndDragTimer: null,
      // Timer for canTouchAndDrag.
      startX: 0,
      // The X coords at the start of the drag.
      startY: 0,
      // The Y coords at the start of the drag.
      startPercentageX: 0,
      // The X coords in percentage at the start of the drag.
      startPercentageY: 0,
      // The Y coords in percentage at the start of the drag.
      moveX: 0,
      // The X coords while dragging.
      moveY: 0,
      // The Y coords while dragging.
      movePercentageX: 0,
      // The X coords in percentage while dragging.
      movePercentageY: 0,
      // The Y coords in percentage while dragging.
      documentMouseX: 0,
      // Document mouse X position for horizontal resizing
      documentMouseY: 0,
      // Document mouse Y position for horizontal resizing
      resizeStartDate: null,
      // When resizing and going above the start date (end before start) update the start instead of the end.
      resizingOriginalEvent: null,
      // Store the original event details while resizing.
      resizingLastAcceptedEvent: null,
      // Store the last accepted event details while resizing.
      cellEl: null,
      // Store the cell DOM node for a more efficient resizing calc in mousemove/touchmove.
      schedule: null
    }), l = z(() => n.editableEvents.drag && f.draggable !== !1 && !f.background && C.canTouchAndDrag !== !1), D = z(() => c.isMonth || c.isYear || c.isYears || o.inAllDayBar || f._.multiday && !U.value ? !1 : n.time && n.editableEvents.resize && f.resizable !== !1 && !f.background);
    z(() => n.editableEvents.delete && f.deletable !== !1 && !f.background);
    const g = z(() => {
      var p, V, u, J, K;
      const $ = !!((p = f._) != null && p.multiday), h = n.horizontal, H = !o.inAllDayBar && (((V = f._) == null ? void 0 : V.startMinutes) < n.timeFrom || $ && !a.value), s = !o.inAllDayBar && (((u = f._) == null ? void 0 : u.endMinutes) > n.timeTo || $ && !U.value);
      return {
        [`vuecal__event--${f._.id}`]: !0,
        [f.class]: !!f.class,
        "vuecal__event--recurring": !!f.recurring,
        "vuecal__event--background": !!f.background,
        "vuecal__event--all-day": f.allDay || ((J = f._) == null ? void 0 : J.startMinutes) === 0 && ((K = f._) == null ? void 0 : K.duration) === 1440,
        "vuecal__event--multiday": $,
        // In horizontal mode, cut-top becomes cut-left and cut-bottom becomes cut-right.
        "vuecal__event--cut-top": !h && H,
        "vuecal__event--cut-bottom": !h && s,
        "vuecal__event--cut-left": h && H,
        "vuecal__event--cut-right": h && s,
        // Only apply the dragging class on the event copy that is being dragged.
        "vuecal__event--dragging": !f._.draggingGhost && f._.dragging,
        // Only apply the dragging-ghost class on the event original that remains fixed while a copy is being
        // dragged. Sometimes when dragging fast the dragging-ghost class would get stuck and events stays
        // invisible, so if dragging is false, disable the dragging-ghost class as well.
        // On event drop, if the new position of the event is approved, only remove the dragging-ghost class
        // after event deletion (event._.dragging is already false) so the event ghost does not flash in before
        // deletion.
        "vuecal__event--dragging-ghost": f._.draggingGhost,
        "vuecal__event--resizing": S.isResizingEvent
      };
    }), a = z(() => f._.multiday ? new Date(f.start).setHours(0, 0, 0, 0) === o.cellStart.getTime() : !0), U = z(() => f._.multiday ? v.isSameDate(new Date(new Date(f.end).setMilliseconds(-1)), o.cellEnd) : !0), y = z(() => {
      const $ = new Date(f.start).setHours(0, 0, 0, 0), h = new Date(f.end).setHours(0, 0, 0, 0);
      return Math.ceil((h - $) / (1e3 * 60 * 60 * 24));
    }), I = z(() => {
      const $ = (c.isDay || c.isDays || c.isWeek) && n.time && !o.inAllDayBar, h = n.horizontal;
      if (!$ && !f.backgroundColor && !f.color) return !1;
      const H = {
        backgroundColor: f.backgroundColor || null,
        color: f.color || null
      };
      if ($) {
        let s = f._.startMinutes, p = f._.endMinutes;
        f._.multiday && (a.value || (s = 0), U.value || (p = 1440));
        const V = Math.max(n.timeFrom, s), u = Math.min(n.timeTo, p) + (f._.duration && !p ? 1440 : 0), J = Oe(V, n), K = Oe(u, n) - J;
        H[h ? "left" : "top"] = `${J}%`, H[h ? "width" : "height"] = `${K}%`;
      }
      return H;
    }), ae = z(() => {
      const $ = { ...n.eventListeners.event };
      for (const [H, s] of Object.entries($))
        ["resize-end"].includes(H) || ($[H] = (p) => {
          p.type !== "drop" && s(p.type ? { e: p, event: f } : p);
        });
      const h = { ...$ };
      return $.touchstart = (H) => {
        var s;
        H.stopPropagation(), C.touchAndDragTimer = setTimeout(() => {
          C.canTouchAndDrag = !0;
        }, 500), E(H), (s = h.touchstart) == null || s.call(h, { e: H, event: f });
      }, $.touchend = (H) => {
        var s;
        H.stopPropagation(), W(), (s = h.touchend) == null || s.call(h, { e: H, event: f });
      }, $.mousedown = (H) => {
        var s;
        H.stopPropagation(), E(H), (s = h.mousedown) == null || s.call(h, { e: H, event: f });
      }, $.mouseup = (H) => {
        var s;
        H.stopPropagation(), W(), (s = h.mouseup) == null || s.call(h, { e: H, event: f });
      }, $.click = (H) => {
        var s;
        (s = h.click) == null || s.call(h, { e: H, event: f }), b ? b = clearTimeout(b) : b = setTimeout(() => {
          var p;
          b = null, (p = h["delayed-click"]) == null || p.call(h, { e: H, event: f });
        }, 400);
      }, $.dblclick = (H) => {
        h.dblclick ? h.dblclick({ e: H, event: f }) : f.delete(1);
      }, $;
    });
    let t = null, O = 0;
    const E = ($) => {
      var p, V, u, J;
      const h = ((p = $.touches) == null ? void 0 : p[0]) || $;
      C.fromResizer = (V = h.target) == null ? void 0 : V.closest(".vuecal__event-resizer");
      const H = Date.now();
      (!t || H - O > vn) && (t = j.value.getBoundingClientRect(), O = H);
      const s = t;
      C.startX = (((u = $.touches) == null ? void 0 : u[0]) || $).clientX - s.left, C.startY = (((J = $.touches) == null ? void 0 : J[0]) || $).clientY - s.top, C.startPercentageX = C.startX * 100 / s.width, C.startPercentageY = C.startY * 100 / s.height, C.cellEl = j.value.closest(".vuecal__cell"), C.resizeStartDate = f.start, C.fromResizer && F($, f, j.value), C.holdTimer = setTimeout(() => {
        var K, te;
        C.holding = !0, (te = (K = ae.value).hold) == null || te.call(K, { e: $, event: f });
      }, 1e3);
    }, W = ($) => {
      C.holdTimer && (C.holdTimer = clearTimeout(C.holdTimer));
    };
    return tt(() => f._.register(j.value)), We(() => {
      C.holdTimer && (C.holdTimer = clearTimeout(C.holdTimer)), C.touchAndDragTimer && (C.touchAndDragTimer = clearTimeout(C.touchAndDragTimer)), b && (b = clearTimeout(b)), f._.unregister();
    }), ($, h) => (R(), G("div", ce({ class: "vuecal__event" }, Je(ae.value, !0), {
      ref_key: "eventEl",
      ref: j,
      class: g.value,
      style: I.value,
      draggable: l.value ? "true" : void 0,
      onDragstart: h[2] || (h[2] = (H) => l.value && _(k).eventDragStart(H, f)),
      onDragend: h[3] || (h[3] = (H) => l.value && _(k).eventDragEnd(H, f))
    }), [
      he("div", sn, [
        $.$slots["event.all-day"] ? N($.$slots, "event.all-day", { event: f }, void 0, void 0, 0) : $.$slots[`event.${_(c).id}`] ? N($.$slots, `event.${_(c).id}`, { event: f }, void 0, void 0, 1) : N($.$slots, "event", { event: f }, () => [
          he("div", an, ve(f.title), 1),
          _(n).time && !r.inAllDayBar && !(f._.multiday && !a.value) ? (R(), G("div", ln, [
            _(c).isMonth ? (R(), G("span", rn, ",")) : se("", !0),
            he("span", on, ve(f._[`startTimeFormatted${_(n).twelveHour ? 12 : 24}`]), 1),
            _(c).isMonth ? se("", !0) : (R(), G("span", un, [
              Ze(" - " + ve(f._[`endTimeFormatted${_(n).twelveHour ? 12 : 24}`]), 1),
              f._.multiday && a.value ? (R(), G("span", cn, "+" + ve(y.value) + "d", 1)) : se("", !0)
            ]))
          ])) : se("", !0),
          r.inAllDayBar ? se("", !0) : (R(), G("div", {
            key: 1,
            class: "vuecal__event-content",
            innerHTML: f.content
          }, null, 8, dn))
        ], void 0, 2)
      ]),
      D.value ? (R(), G("div", {
        key: 0,
        class: "vuecal__event-resizer",
        onDragstart: h[0] || (h[0] = lt(() => {
        }, ["prevent", "stop"]))
      }, null, 32)) : se("", !0),
      Pe(Ue, { name: "vuecal-delete-btn" }, {
        default: Q(() => [
          f._.deleting ? (R(), G("div", {
            key: 0,
            class: "vuecal__event-delete",
            onClick: h[1] || (h[1] = lt((H) => f.delete(3), ["stop"]))
          }, "Delete")) : se("", !0)
        ]),
        _: 1
      })
    ], 16, nn));
  }
}, fn = ["data-start"], mn = ["innerHTML"], hn = ["data-schedule"], gn = ["innerHTML"], yn = {
  key: 1,
  class: "vuecal__cell-date"
}, Dn = {
  key: 2,
  class: "vuecal__cell-content"
}, pn = {
  key: 3,
  class: "vuecal__cell-events"
}, wn = {
  key: 0,
  class: "vuecal__cell-date"
}, bn = {
  key: 1,
  class: "vuecal__cell-content"
}, Tn = {
  key: 2,
  class: "vuecal__cell-events"
}, _n = {
  key: 5,
  class: "vuecal__cell-events-count"
}, kn = ["title"], Yt = {
  __name: "cell",
  props: {
    // Even with time=false, the date of the cell will still be provided in order to attach
    // events to a specific date.
    start: { type: Date, required: !0 },
    end: { type: Date, required: !0 },
    index: { type: Number, required: !0 },
    allDay: { type: Boolean, default: !1 }
    // True when the cell is an all-day cell.
  },
  setup(r) {
    const e = r, o = Le("vuecal"), { view: n, config: c, dateUtils: k, eventsManager: S, dnd: v, touch: w } = o, F = z(() => k.isToday(e.start)), j = de(null), f = de([]), b = de(!1), C = (m) => {
      f.value.push(m.detail), b.value = !0;
    }, l = () => setTimeout(() => b.value = !1, 300), D = ke({
      dragging: !1,
      holding: !1,
      // When the cell is clicked and hold for a certain amount of time.
      holdTimer: null,
      // Cell click and hold detection.
      thresholdPassed: !1,
      // If the drag threshold has been passed.
      canTouchAndDrag: null,
      // Wait for 500ms before allowing an event to be dragged after touchstart.
      touchAndDragTimer: null,
      // Timer for canTouchAndDrag.
      startX: 0,
      // The x position at the start of the drag (mousedown or touchstart).
      startY: 0,
      // The y position at the start of the drag (mousedown or touchstart).
      moveX: 0,
      moveY: 0,
      startPercentageX: 0,
      // The x position in percentage at the start of the drag (mousedown or touchstart).
      startPercentageY: 0,
      // The y position in percentage at the start of the drag (mousedown or touchstart).
      movePercentageX: 0,
      movePercentageY: 0,
      schedule: null
    }), g = de(!1);
    let a = null;
    const U = de({ cellOverlaps: {}, longestStreak: 0 }), y = z(() => {
      var Z;
      const m = c.horizontal, P = m ? D.startPercentageX : D.startPercentageY, A = m ? D.movePercentageX : D.movePercentageY, q = Se(P, c), ee = Se(A, c);
      let L = Math.min(P, A), d = Math.max(P, A), M = Se(L, c), B = Se(d, c);
      if (c.snapToInterval && (M = k.snapToInterval(M, c.snapToInterval), B = k.snapToInterval(B, c.snapToInterval), L = Oe(M, c), d = Oe(B, c)), c.time && ((Z = c.specialHoursDisallowed) != null && Z.hasAny) && !e.allDay) {
        const re = Rt({
          anchorDayMinutes: q,
          cursorDayMinutes: ee,
          snappedLow: M,
          snappedHigh: B,
          cellDate: e.start,
          schedule: D.schedule,
          disallowed: c.specialHoursDisallowed,
          hasSchedules: !!(c.schedules && c.schedules.length)
        });
        M = re.low, B = re.high, L = Oe(M, c), d = Oe(B, c);
      }
      return {
        style: {
          [m ? "left" : "top"]: `${L}%`,
          [m ? "width" : "height"]: `${Math.abs(d - L)}%`
        },
        startMinutes: M,
        endMinutes: B,
        start: k.formatMinutes(M),
        end: k.formatMinutes(B),
        ...D.schedule != null ? { schedule: D.schedule } : {}
      };
    }), I = z(() => {
      const m = c.editableEvents.create && (D.dragging || g.value), P = c.eventCreateMinDrag && D.thresholdPassed || !c.eventCreateMinDrag, A = D.canTouchAndDrag !== !1;
      return m && P && A;
    }), ae = z(() => {
      var d;
      const m = /* @__PURE__ */ new Date(), P = n.start.getFullYear(), A = n.start.getMonth(), q = e.start.getFullYear(), ee = e.start.getMonth();
      return {
        [`vuecal__cell--${Ne[e.start.getDay()]}`]: n.isDay || n.isDays || n.isWeek || n.isMonth,
        [`vuecal__cell--${At[ee]}`]: n.isYear,
        [`vuecal__cell--${q}`]: n.isYears,
        "vuecal__cell--today": F.value,
        "vuecal__cell--current-month": n.isYear && q === m.getFullYear() && ee === m.getMonth(),
        "vuecal__cell--current-year": n.isYears && q === m.getFullYear(),
        "vuecal__cell--out-of-range": n.isMonth && (q !== P || ee !== A),
        "vuecal__cell--before-min": K.value && u.value,
        "vuecal__cell--after-max": K.value && J.value,
        "vuecal__cell--disabled": K.value,
        "vuecal__cell--selected": n.selectedDate && n.selectedDate.getTime() >= e.start.getTime() && n.selectedDate.getTime() <= e.end.getTime(),
        "vuecal__cell--has-schedules": (d = c.schedules) == null ? void 0 : d.length,
        "vuecal__cell--dragging": D.dragging,
        "vuecal__cell--has-events": O.value.length
      };
    });
    z(() => k.formatDate(e.start));
    const t = z(() => {
      switch (n.id) {
        case "day":
          return "";
        case "days":
          return c.availableViews.days.rows > 1 && k.formatDate(e.start, "D"), "";
        case "week":
          return "";
        case "month":
          return k.formatDate(e.start, "D");
        case "year":
          return k.formatDate(e.start, c.xs ? "MMM" : "MMMM");
        case "years":
          return k.formatDate(e.start, "YYYY");
      }
    }), O = z(() => c.datePicker ? [] : S.getEventsInRange(
      e.start,
      e.end,
      { excludeIds: f.value, ...c.allDayEvents ? { allDay: e.allDay } : {} }
    )), E = z(() => O.value.filter((m) => !m.background)), W = z(() => {
      var m;
      return (m = c.schedules) == null ? void 0 : m.reduce((P, A) => (P[A.id] = O.value.filter((q) => q.schedule === A.id), P), {});
    }), $ = z(() => {
      if (n.isMonth || n.isYear || n.isYears || e.allDay || !c.time) return {};
      const m = typeof document < "u" && document.documentElement.getAttribute("dir") === "rtl", P = c.horizontal, A = {};
      for (const q of O.value) {
        const ee = q._.id, { maxConcurrent: L = 1, position: d = 0 } = U.value.cellOverlaps[ee] || {}, M = m ? "right" : "left", B = P ? "height" : "width";
        A[ee] = { [P ? "top" : M]: `${100 / L * d}%` }, c.stackEvents ? A[ee][B] = `${100 / L + (d === L - 1 ? 0 : 15)}%` : A[ee][B] = `${100 / L}%`;
      }
      return A;
    }), h = z(() => {
      const m = {};
      for (const P of O.value) {
        const A = P._.id, { maxConcurrent: q = 1, position: ee = 0 } = U.value.cellOverlaps[A] || {};
        m[A] = `vuecal__event--stack-${ee + 1}-${q}`;
      }
      return m;
    }), H = z(() => c.showCellEventCount && E.value.length), s = (m) => {
      const P = m || [], A = c.horizontal, { timeFrom: q, timeTo: ee } = c, L = [];
      for (let d = 0; d < P.length; d++) {
        const M = P[d];
        let { from: B, to: Z, class: re, label: je } = M;
        if (isNaN(B) || isNaN(Z) || q >= Z || ee <= B) continue;
        B = Math.max(q, B), Z = Math.min(ee, Z);
        const Me = Oe(B, c), be = Oe(Z, c) - Me;
        L.push({
          style: {
            [A ? "left" : "top"]: `${Me}%`,
            [A ? "width" : "height"]: `${be}%`
          },
          label: je,
          class: re
        });
      }
      return L;
    }, p = z(() => {
      var A;
      if (!c.specialHours || n.isMonth || n.isYear || n.isYears || e.allDay) return;
      const m = Ne[e.start.getDay()];
      let P = (A = c.specialHours) == null ? void 0 : A[m];
      if (P)
        return {
          default: s(P.default),
          schedules: Object.entries(P.schedules || {}).reduce((q, [ee, L]) => (q[ee] = s(L), q), {})
        };
    }), V = z(() => {
      const m = c.schedules;
      if (!(m != null && m.length)) return [];
      const P = p.value;
      if (!P) return m.map((ee) => ({ schedule: ee, ranges: [] }));
      const { default: A, schedules: q } = P;
      return m.map((ee) => {
        const L = String(ee.id), d = Object.prototype.hasOwnProperty.call(q, L) ? q[L] : A;
        return { schedule: ee, ranges: d };
      });
    }), u = z(() => c.minTimestamp !== null && c.minTimestamp > e.end.getTime()), J = z(() => c.maxTimestamp && c.maxTimestamp < e.start.getTime()), K = z(() => {
      const { disableDays: m } = c, P = n.isYear || n.isYears;
      return m.length && m.includes(k.formatDate(e.start)) && !P ? !0 : u.value || J.value;
    }), te = z(() => {
      if (K.value) return {};
      const m = { ...c.eventListeners.cell };
      for (const [A, q] of Object.entries(m))
        m[A] = (ee) => {
          var L, d, M;
          (M = (d = ee.target || ((L = ee.e) == null ? void 0 : L.target)).closest) != null && M.call(d, ".vuecal__event") || q(ee.type ? { e: ee, cell: X.value, cursor: Y.value, view: n } : ee);
        };
      const P = { ...m };
      return m.click = (A) => {
        var ee;
        T();
        const q = i(A);
        (ee = P.click) == null || ee.call(P, { e: A, cell: X.value, cursor: q, view: n }), a ? a = clearTimeout(a) : a = setTimeout(() => {
          var L;
          a = null, (L = P["delayed-click"]) == null || L.call(P, { e: A, cell: X.value, cursor: q, view: n });
        }, 400);
      }, (c.time && n.isDay || n.isDays || n.isWeek || n.isMonth) && (m.touchstart = (A) => {
        var q;
        ne(A.e || A), (q = P.touchstart) == null || q.call(P, { e: A, cell: X.value, cursor: Y.value, view: n });
      }, m.mousedown = (A) => {
        var q;
        ne(A.e || A), (q = P.mousedown) == null || q.call(P, { e: A, cell: X.value, cursor: Y.value, view: n });
      }), P.dblclick && (m.dblclick = (A) => {
        var q;
        (q = P.dblclick) == null || q.call(P, { e: A, cell: X.value, cursor: i(A), view: n });
      }), c.editableEvents.drag && (m.dragenter = (A) => v.cellDragEnter(A, X.value), m.dragover = (A) => {
        A.preventDefault(), v.cellDragOver(A, X.value);
      }, m.dragleave = (A) => v.cellDragLeave(A, X.value), m.drop = (A) => v.cellDragDrop(A, X.value, e.allDay)), m;
    }), X = z(() => ({
      start: e.start,
      end: e.end,
      events: O,
      ...D.schedule !== null ? { schedule: D.schedule } : {},
      goNarrower: () => n.narrower(),
      goBroader: () => n.broader(),
      broader: n.broaderView,
      narrower: n.narrowerView
    })), le = (m) => W.value[m.id] || [], i = (m) => {
      var B;
      const P = c.horizontal, { clientX: A, clientY: q } = ((B = m.touches) == null ? void 0 : B[0]) || m, { top: ee, left: L } = j.value.getBoundingClientRect(), d = P ? (A - L) * 100 / j.value.clientWidth : nt(q - ee, j.value), M = new Date(e.start);
      return M.setMinutes(Se(d, c)), { [P ? "x" : "y"]: d, date: M };
    }, Y = z(() => {
      const P = c.horizontal ? D.movePercentageX || D.startPercentageX : D.movePercentageY || D.startPercentageY, A = Se(P, c), q = new Date(e.start);
      return q.setMinutes(A), {
        x: D.movePercentageX || D.startPercentageX,
        y: D.movePercentageY || D.startPercentageY,
        date: q
      };
    }), T = () => {
      n.updateSelectedDate(e.start), c.clickToNavigate && ((n.isMonth || n.isDays || n.isWeek) && c.availableViews.day ? n.switch("day") : n.isYear && c.availableViews.month ? n.switch("month") : n.isYears && c.availableViews.year && n.switch("year")), n.updateViewDate(e.start);
    }, ne = (m) => {
      var ee, L, d, M, B;
      const P = m.type === "touchstart";
      P ? (D.canTouchAndDrag = !1, D.touchAndDragTimer = setTimeout(() => {
        D.canTouchAndDrag = !0, (D.holding || D.dragging) && m.preventDefault();
      }, 500)) : D.canTouchAndDrag = !0;
      const A = (L = (ee = m.target.closest("[data-schedule]")) == null ? void 0 : ee.dataset) == null ? void 0 : L.schedule;
      if (A !== void 0 && ((d = c.schedules) != null && d.length)) {
        const Z = c.schedules.find((re) => String(re.id) === String(A));
        D.schedule = Z ? Z.id : A;
      } else D.schedule = null;
      const q = j.value.getBoundingClientRect();
      D.startX = (((M = m.touches) == null ? void 0 : M[0]) || m).clientX - q.left, D.startY = (((B = m.touches) == null ? void 0 : B[0]) || m).clientY - q.top, D.startPercentageX = D.startX * 100 / q.width, D.startPercentageY = D.startY * 100 / q.height, D.thresholdPassed = !1, document.addEventListener(P ? "touchmove" : "mousemove", x, { passive: !P }), document.addEventListener(P ? "touchend" : "mouseup", me, { once: !0 }), D.holdTimer = setTimeout(() => {
        var Z, re;
        D.holding = !0, (re = (Z = te.value).hold) == null || re.call(Z, { e: m, cell: X.value, cursor: Y.value, view: n });
      }, 1e3);
    }, x = (m) => {
      var L, d, M, B, Z, re;
      const P = m.type === "touchmove", A = c.horizontal;
      if (P && !D.canTouchAndDrag) {
        D.touchAndDragTimer && (clearTimeout(D.touchAndDragTimer), D.touchAndDragTimer = null), me(m);
        return;
      }
      P && m.preventDefault(), D.dragging || (w.isDraggingCell = !0, (d = (L = te.value)["drag-start"]) == null || d.call(L, { e: m, cell: X.value, cursor: Y.value, view: n })), D.dragging = !0, D.holdTimer = clearTimeout(D.holdTimer), D.holding = !1;
      const q = j.value.getBoundingClientRect();
      D.moveX = (((M = m.touches) == null ? void 0 : M[0]) || m).clientX - q.left, D.moveY = (((B = m.touches) == null ? void 0 : B[0]) || m).clientY - q.top, D.movePercentageX = D.moveX * 100 / q.width, D.movePercentageY = D.moveY * 100 / q.height;
      const ee = Math.abs(A ? D.startX - D.moveX : D.startY - D.moveY);
      c.eventCreateMinDrag && ee > c.eventCreateMinDrag && (D.thresholdPassed = !0), (re = (Z = te.value).drag) == null || re.call(Z, { e: m, cell: X.value, cursor: Y.value, view: n });
    }, me = async (m) => {
      var A, q;
      const P = m.type === "touchend";
      document.removeEventListener(P ? "touchmove" : "mousemove", x, { passive: !1 }), D.touchAndDragTimer && (clearTimeout(D.touchAndDragTimer), D.touchAndDragTimer = null), D.dragging && ((q = (A = te.value)["drag-end"]) == null || q.call(A, { e: m, cell: X.value, cursor: Y.value, view: n }), w.isDraggingCell = !1, c.editableEvents.create && D.canTouchAndDrag && (g.value = !0, await ue(m), g.value = !1)), D.holdTimer = clearTimeout(D.holdTimer), D.holding = !1, D.dragging = !1, D.startX = 0, D.startY = 0, D.moveX = 0, D.moveY = 0, D.startPercentageX = 0, D.startPercentageY = 0, D.movePercentageX = 0, D.movePercentageY = 0, D.thresholdPassed = !1, D.schedule = null, D.canTouchAndDrag = null;
    }, ue = async (m) => {
      var M;
      if (!I.value) return;
      let { start: P, end: A, startMinutes: q, endMinutes: ee } = y.value;
      P = new Date(e.start), P.setMinutes(q), A = new Date(e.start), A.setMinutes(ee);
      let L = { ...y.value, start: P, end: A };
      const { create: d } = c.eventListeners.event;
      if (typeof d == "function") {
        const B = L;
        L = await new Promise((Z) => d({ e: m, event: L, cell: X.value, resolve: Z, cursor: Y.value, view: n })), L && typeof L == "object" && n.createEvent(L), L && typeof L == "boolean" && n.createEvent(B);
      } else n.createEvent(L);
      (M = navigator.vibrate) == null || M.call(navigator, 200);
    }, Ve = () => {
      var m;
      for (const P of Object.keys(te.value))
        (m = j.value) == null || m.removeEventListener(P, te.value[P]);
    }, $e = () => {
      U.value = S.getCellOverlappingEvents(e.start, e.end, e.allDay);
    };
    return De(
      // Watch event IDs and start/end dates (only) to detect event resizing/dnd.
      () => !n.isYears && !n.isYear && E.value.map((m) => `${m._.id}${m.start.getTime()}${m.end.getTime()}`).join(),
      async () => {
        await qe(), $e();
      },
      { immediate: !0, flush: "post" }
      // Use flush: 'post' to prevent infinite updates.
    ), We(async () => {
      for (const m of f.value) S.deleteEvent(m, 3);
      Ve(), a && (a = clearTimeout(a)), await qe();
    }), (m, P) => {
      var A, q, ee;
      return R(), G("div", ce({
        class: "vuecal__cell",
        ref_key: "cellEl",
        ref: j
      }, Je(te.value, !0), {
        "data-start": e.start.getTime(),
        class: ae.value
      }), [
        m.$slots.cell ? N(m.$slots, "cell", { cell: X.value }, void 0, void 0, 0) : se("", !0),
        (q = (A = p.value) == null ? void 0 : A.default) != null && q.length && !((ee = _(c).schedules) != null && ee.length) ? (R(!0), G(fe, { key: 1 }, we(p.value.default, (L, d) => (R(), G("div", {
          class: ye(["vuecal__special-hours", L.class]),
          style: pe(L.style),
          innerHTML: L.label || ""
        }, null, 14, mn))), 256)) : se("", !0),
        !m.$slots.cell && _(c).schedules ? (R(!0), G(fe, { key: 2 }, we(V.value, ({ schedule: L, ranges: d }) => (R(), G("div", {
          class: ye(["vuecal__schedule vuecal__schedule--cell", L.class]),
          key: L.id,
          style: pe(L.style || null),
          "data-schedule": L.id
        }, [
          d.length ? (R(!0), G(fe, { key: 0 }, we(d, (M, B) => (R(), G("div", {
            class: ye(["vuecal__special-hours", M.class]),
            key: `${L.id}-${B}`,
            style: pe(M.style),
            innerHTML: M.label || ""
          }, null, 14, gn))), 128)) : se("", !0),
          t.value || m.$slots["cell-date"] ? (R(), G("div", yn, [
            N(m.$slots, "cell-date", {
              cell: X.value,
              view: _(n),
              schedule: L,
              events: le(L)
            }, () => [
              Ze(ve(t.value), 1)
            ])
          ])) : se("", !0),
          m.$slots["cell-content"] ? (R(), G("div", Dn, [
            N(m.$slots, "cell-content", {
              cell: X.value,
              view: _(n),
              schedule: L,
              events: le(L)
            })
          ])) : se("", !0),
          m.$slots["cell-events"] ? (R(), G("div", pn, [
            N(m.$slots, "cell-events", {
              cell: X.value,
              view: _(n),
              schedule: L,
              events: le(L)
            })
          ])) : O.value.length || b.value ? (R(), He(rt, {
            key: 4,
            class: "vuecal__cell-events",
            name: "vuecal-event-delete",
            onBeforeLeave: P[0] || (P[0] = (M) => b.value = !0),
            onAfterLeave: l,
            tag: "div"
          }, {
            default: Q(() => [
              (R(!0), G(fe, null, we(W.value[L.id], (M) => (R(), He(ut, {
                key: M._.id,
                event: M,
                onEventDeleted: C,
                "in-all-day-bar": e.allDay,
                "cell-start": e.start,
                "cell-end": e.end,
                style: pe($.value[M._.id])
              }, Ae({ _: 2 }, [
                m.$slots["event.all-day"] && e.allDay ? {
                  name: "event.all-day",
                  fn: Q((B) => [
                    N(m.$slots, "event.all-day", ce({ ref_for: !0 }, B))
                  ]),
                  key: "0"
                } : void 0,
                m.$slots[`event.${_(n).id}`] ? {
                  name: `event.${_(n).id}`,
                  fn: Q((B) => [
                    N(m.$slots, `event.${_(n).id}`, ce({ ref_for: !0 }, B))
                  ]),
                  key: "1"
                } : void 0,
                m.$slots.event ? {
                  name: "event",
                  fn: Q((B) => [
                    N(m.$slots, "event", ce({ ref_for: !0 }, B))
                  ]),
                  key: "2"
                } : void 0
              ]), 1032, ["event", "in-all-day-bar", "cell-start", "cell-end", "style"]))), 128))
            ]),
            _: 2
          }, 1024)) : se("", !0),
          I.value && D.schedule === L.id && !e.allDay ? (R(), G("div", {
            key: 5,
            class: "vuecal__event-placeholder",
            style: pe(y.value.style)
          }, ve(y.value.start) + " - " + ve(y.value.end), 5)) : se("", !0)
        ], 14, hn))), 128)) : se("", !0),
        !m.$slots.cell && !_(c).schedules ? (R(), G(fe, { key: 3 }, [
          t.value || m.$slots["cell-date"] ? (R(), G("div", wn, [
            N(m.$slots, "cell-date", {
              cell: X.value,
              view: _(n)
            }, () => [
              Ze(ve(t.value), 1)
            ])
          ])) : se("", !0),
          m.$slots["cell-content"] ? (R(), G("div", bn, [
            N(m.$slots, "cell-content", {
              cell: X.value,
              view: _(n)
            })
          ])) : se("", !0),
          m.$slots["cell-events"] && O.value.length ? (R(), G("div", Tn, [
            N(m.$slots, "cell-events", {
              cell: X.value,
              view: _(n)
            })
          ])) : !(_(n).isMonth && !_(c).eventsOnMonthView) && !_(n).isYear && !_(n).isYears && (O.value.length || b.value) ? (R(), He(rt, {
            key: 3,
            class: "vuecal__cell-events",
            name: "vuecal-event-delete",
            onBeforeLeave: P[1] || (P[1] = (L) => b.value = !0),
            onAfterLeave: l,
            tag: "div"
          }, {
            default: Q(() => [
              (R(!0), G(fe, null, we(O.value, (L) => (R(), He(ut, {
                key: L._.id,
                event: L,
                onEventDeleted: C,
                "in-all-day-bar": e.allDay,
                "cell-start": e.start,
                "cell-end": e.end,
                class: ye(h.value[L._.id]),
                style: pe($.value[L._.id])
              }, Ae({ _: 2 }, [
                m.$slots["event.all-day"] && e.allDay ? {
                  name: "event.all-day",
                  fn: Q((d) => [
                    N(m.$slots, "event.all-day", ce({ ref_for: !0 }, d))
                  ]),
                  key: "0"
                } : void 0,
                m.$slots[`event.${_(n).id}`] ? {
                  name: `event.${_(n).id}`,
                  fn: Q((d) => [
                    N(m.$slots, `event.${_(n).id}`, ce({ ref_for: !0 }, d))
                  ]),
                  key: "1"
                } : void 0,
                m.$slots.event ? {
                  name: "event",
                  fn: Q((d) => [
                    N(m.$slots, "event", ce({ ref_for: !0 }, d))
                  ]),
                  key: "2"
                } : void 0
              ]), 1032, ["event", "in-all-day-bar", "cell-start", "cell-end", "class", "style"]))), 128))
            ]),
            _: 3
          })) : se("", !0),
          I.value ? (R(), G("div", {
            key: 4,
            class: "vuecal__event-placeholder",
            style: pe(y.value.style)
          }, ve(y.value.start) + " - " + ve(y.value.end), 5)) : se("", !0)
        ], 64)) : se("", !0),
        m.$slots["event-count"] ? N(m.$slots, "event-count", { events: E.value }, void 0, void 0, 4) : H.value ? (R(), G("div", _n, ve(E.value.length), 1)) : se("", !0),
        _(n).nowLine.show && F.value && !r.allDay ? (R(), G("div", {
          key: 6,
          class: "vuecal__now-line",
          style: pe(_(n).nowLine.style),
          title: _(n).nowLine.currentTime
        }, [
          N(m.$slots, "now-line", {
            now: _(n).now,
            timeFormatted: _(n).nowLine.currentTime
          }, () => [
            he("span", null, ve(_(n).nowLine.currentTime), 1)
          ])
        ], 12, kn)) : se("", !0)
      ], 16, fn);
    };
  }
}, $n = {
  key: 0,
  class: "vuecal__headings"
}, Mn = {
  key: 0,
  class: "vuecal__weekdays-headings"
}, En = ["onClick"], Sn = { class: "vuecal__weekday-day" }, Yn = {
  key: 0,
  class: "vuecal__weekday-date"
}, zn = {
  key: 1,
  class: "vuecal__schedules-headings"
}, Cn = ["innerHTML"], On = {
  key: 2,
  class: "vuecal__all-day"
}, Hn = {
  __name: "headings-bar",
  setup(r) {
    const e = Le("vuecal"), o = Le("$vuecalEl"), { view: n, config: c, dateUtils: k } = e, S = z(() => c.xs ? "day-xs" : c.sm || n.isDays || n.isMonth ? "day-sm" : "day"), v = z(() => (n.isDay || n.isDays || n.isWeek || n.isMonth) && !(n.isDay && !c.schedules && !c.allDayEvents)), w = z(() => n.cellDates.slice(0, c.horizontal ? n.rows : n.cols).map(({ start: b }) => ({
      id: Ne[b.getDay()],
      date: b,
      dateNumber: b.getDate(),
      day: k.formatDate(b, "dddd"),
      "day-sm": k.formatDate(b, "ddd"),
      "day-xs": k.formatDate(b, "dd"),
      isToday: k.isToday(b)
    }))), F = (b) => ({
      start: b.date,
      end: new Date(b.date.getTime() + 1440 * 60 * 1e3 - 1),
      isToday: b.isToday,
      goNarrower: () => n.narrower(),
      goBroader: () => n.broader(),
      broader: n.broaderView,
      narrower: n.narrowerView
    }), j = {
      click: (b) => {
        (n.isDays || n.isWeek) && n.updateSelectedDate(b);
      }
    }, f = {
      isResizing: de(!1),
      startY: de(0),
      initialHeight: de(0),
      defaultHeight: 25,
      // Default height in pixels.
      // Or in the case of horizontal layout.
      startX: de(0),
      initialWidth: de(0),
      defaultWidth: 25,
      // Default width in pixels.
      // Cleanup event listeners.
      cleanup() {
        typeof document < "u" && (document.removeEventListener("mousemove", f.handleMouseMove), document.removeEventListener("mouseup", f.cleanup), document.removeEventListener("touchmove", f.handleTouchMove, { passive: !1 }), document.removeEventListener("touchend", f.cleanup)), f.isResizing.value = !1;
      },
      startResize(b, C) {
        this.isResizing.value = !0;
        const l = c.horizontal;
        this[l ? "startX" : "startY"].value = l ? b : C;
        const D = getComputedStyle(o.value).getPropertyValue("--vuecal-all-day-bar-size"), g = document.createElement("div");
        g.style.position = "absolute", g.style.visibility = "hidden", g.style[l ? "width" : "height"] = D, document.body.appendChild(g);
        const a = g[l ? "offsetWidth" : "offsetHeight"];
        g.remove(), a > 0 && (this[l ? "initialWidth" : "initialHeight"].value = a), document.addEventListener("mousemove", f.handleMouseMove), document.addEventListener("mouseup", f.cleanup), document.addEventListener("touchmove", f.handleTouchMove, { passive: !1 }), document.addEventListener("touchend", f.cleanup);
      },
      // Update height/width based on mouse/touch movement.
      updateSize(b, C) {
        var a;
        if (!this.isResizing.value) return;
        const l = c.horizontal, D = l ? b - this.startX.value : C - this.startY.value, g = Math.max(20, this[l ? "initialWidth" : "initialHeight"].value + D);
        (a = o.value) == null || a.style.setProperty("--vuecal-all-day-bar-size", `${g}px`);
      },
      // Mouse event handlers.
      handleMouseDown(b) {
        this.startResize(b.clientX, b.clientY);
      },
      handleMouseMove(b) {
        f.updateSize(b.clientX, b.clientY);
      },
      // Touch event handlers.
      handleTouchStart(b) {
        var C;
        (C = b.touches) != null && C[0] && this.startResize(b.touches[0].clientX, b.touches[0].clientY);
      },
      handleTouchMove(b) {
        var C;
        (C = b.touches) != null && C[0] && (f.updateSize(b.touches[0].clientX, b.touches[0].clientY), b.preventDefault());
      }
    };
    return We(() => {
      f.cleanup();
    }), (b, C) => v.value ? (R(), G("div", $n, [
      _(n).isDay ? se("", !0) : (R(), G("div", Mn, [
        (R(!0), G(fe, null, we(w.value, (l, D) => (R(), G("div", {
          class: ye(["vuecal__weekday", { "vuecal__weekday--today": l.isToday }]),
          key: D,
          onClick: (g) => j.click(l.date)
        }, [
          N(b.$slots, "weekday-heading", {
            label: l[S.value],
            id: l.id,
            date: l.date,
            view: _(n)
          }, () => [
            he("span", Sn, ve(l[S.value]), 1),
            _(n).isMonth ? se("", !0) : (R(), G("strong", Yn, ve(l.dateNumber), 1))
          ])
        ], 10, En))), 128))
      ])),
      _(c).schedules ? (R(), G("div", zn, [
        (R(!0), G(fe, null, we(w.value, (l, D) => (R(), G(fe, { key: D }, [
          (R(!0), G(fe, null, we(_(c).schedules, (g, a) => (R(), G(fe, { key: a }, [
            b.$slots["schedule-heading"] ? (R(), G("div", {
              key: 0,
              class: ye(["vuecal__schedule vuecal__schedule--heading", g.class])
            }, [
              N(b.$slots, "schedule-heading", {
                schedule: g,
                view: _(n),
                cell: F(l)
              })
            ], 2)) : (R(), G("div", {
              key: 1,
              class: ye(["vuecal__schedule vuecal__schedule--heading", g.class]),
              innerHTML: g.label
            }, null, 10, Cn))
          ], 64))), 128))
        ], 64))), 128))
      ])) : se("", !0),
      _(c).allDayEvents ? (R(), G("div", On, [
        (R(!0), G(fe, null, we(w.value, (l, D) => (R(), He(Yt, {
          class: ye(["vuecal__all-day-cell", { "vuecal__weekday--today": l.isToday }]),
          key: D,
          start: l.date,
          end: new Date(l.date.getTime() + 1440 * 60 * 1e3 - 1),
          index: D,
          "all-day": ""
        }, Ae({ _: 2 }, [
          b.$slots["event.all-day"] ? {
            name: "event.all-day",
            fn: Q((g) => [
              N(b.$slots, "event.all-day", ce({ ref_for: !0 }, g))
            ]),
            key: "0"
          } : {
            name: "event",
            fn: Q((g) => [
              N(b.$slots, "event", ce({ ref_for: !0 }, g))
            ]),
            key: "1"
          }
        ]), 1032, ["class", "start", "end", "index"]))), 128)),
        he("div", {
          class: "vuecal__all-day-resizer",
          onMousedown: C[0] || (C[0] = (...l) => f.handleMouseDown && f.handleMouseDown(...l)),
          onTouchstart: C[1] || (C[1] = (...l) => f.handleTouchStart && f.handleTouchStart(...l))
        }, null, 32)
      ])) : se("", !0)
    ])) : se("", !0);
  }
}, Vn = { class: "vuecal__time-column" }, An = { class: "vuecal__time-column-inner" }, jn = {
  key: 0,
  class: "vuecal__all-day-label"
}, Pn = ["title"], Ln = {
  __name: "time-column",
  setup(r) {
    const e = Le("vuecal"), { config: o, texts: n, view: c } = e, k = z(() => {
      const S = [];
      for (let w = o.timeFrom; w < o.timeTo; w += o.timeStep) {
        const F = w + o.timeStep > o.timeTo, j = ~~(w / 60), f = w % 60, b = n[w < 720 ? "am" : "pm"];
        let C = null;
        F && (C = `calc(var(--vuecal-time-cell-size) * ${(o.timeTo - w) / o.timeStep})`), S.push({
          minutesSum: w,
          // The sum of hours + minutes in minutes.
          hours: j,
          minutes: f,
          formatted12: `${j % 12 ? j % 12 : 12}${f ? `:${f.toString().padStart(2, 0)}` : ""}${b}`,
          formatted24: `${j.toString().padStart(2, 0)}:${f.toString().padStart(2, 0)}`,
          height: C
        });
      }
      return S;
    });
    return (S, v) => (R(), G("div", Vn, [
      he("div", An, [
        _(o).allDayEvents ? (R(), G("div", jn, [
          N(S.$slots, "all-day-label", {}, () => [
            Ze(ve(_(e).texts.allDay), 1)
          ])
        ])) : se("", !0),
        (R(!0), G(fe, null, we(k.value, (w, F) => (R(), G("div", {
          class: "vuecal__time-cell",
          key: F,
          style: pe({ height: w.height || null })
        }, [
          N(S.$slots, "time-cell", {
            index: F,
            minutes: w.minutes,
            hours: w.hours,
            minutesSum: w.minutesSum,
            format12: w.formatted12,
            format24: w.formatted24
          }, () => [
            he("label", null, ve(_(o).twelveHour ? w.formatted12 : w.formatted24), 1)
          ])
        ], 4))), 128)),
        _(o).currentTimeLabel ? (R(), G("div", {
          key: 1,
          class: "vuecal__current-time",
          style: pe(_(c).nowLine.style),
          title: _(c).nowLine.currentTime
        }, [
          N(S.$slots, "current-time-label", {
            now: _(c).now,
            timeFormatted: _(c).nowLine.currentTime
          }, () => [
            he("span", null, ve(_(c).nowLine.currentTime), 1)
          ])
        ], 12, Pn)) : se("", !0)
      ])
    ]));
  }
}, Fn = {
  __name: "body",
  setup(r) {
    const e = Le("vuecal"), { view: o, config: n, dateUtils: c, touch: k, eventsManager: S } = e, v = de(null), w = de(null), F = de(null), { resizeState: j } = S, f = z(() => ({
      "--vuecal-grid-columns": o.cols,
      "--vuecal-grid-rows": o.rows,
      "--vuecal-body-max-height": n.time ? `${n.timeCellHeight * (n.timeTo - n.timeFrom) / n.timeStep}px` : null
    })), b = z(() => {
      const g = n.horizontal, a = g ? w.value : F.value, U = c.formatTime(Se(a, n), n.twelveHour ? "h:mm{am}" : "HH:mm");
      return {
        style: { [g ? "left" : "top"]: `${a}%` },
        time: U
      };
    }), C = (g) => {
      var ae;
      if (o.isMonth || o.isYear || o.isYears) return;
      const a = k.isResizingEvent && n.editableEvents.resizeX;
      if (!n.timeAtCursor && !a) return;
      const U = ((ae = g.touches) == null ? void 0 : ae[0]) || g, { clientX: y, clientY: I } = U;
      if (a && (j.cellEl = D(y, I)), n.timeAtCursor) {
        const { top: t, left: O } = v.value.getBoundingClientRect();
        n.horizontal ? w.value = (y - O) * 100 / v.value.clientWidth : F.value = nt(I - t, v.value);
      }
    }, l = () => {
      w.value = null, F.value = null;
    }, D = (g, a) => {
      const U = document.elementFromPoint(g, a);
      return (U == null ? void 0 : U.closest(".vuecal__cell")) || null;
    };
    return tt(() => {
      v.value.addEventListener("mousemove", C), v.value.addEventListener("touchmove", C), v.value.addEventListener("mouseleave", l), v.value.addEventListener("touchend", l);
    }), We(() => {
      v.value && (v.value.removeEventListener("mousemove", C), v.value.removeEventListener("touchmove", C), v.value.removeEventListener("mouseleave", l), v.value.removeEventListener("touchend", l));
    }), (g, a) => (R(), G("div", {
      class: "vuecal__body",
      ref_key: "bodyEl",
      ref: v,
      style: pe(f.value)
    }, [
      Pe(Ue, { name: "vuecal-shrink" }, {
        default: Q(() => [
          _(n).timeAtCursor && (w.value !== null || F.value !== null) ? (R(), G("div", {
            key: 0,
            class: "vuecal__time-at-cursor",
            style: pe(b.value.style)
          }, [
            he("label", null, ve(b.value.time), 1)
          ], 4)) : se("", !0)
        ]),
        _: 1
      }),
      (R(!0), G(fe, null, we(_(o).cellDates, (U, y) => (R(), He(Yt, {
        key: y,
        start: U.start,
        end: U.end,
        index: y
      }, Ae({ _: 2 }, [
        g.$slots.cell ? {
          name: "cell",
          fn: Q((I) => [
            N(g.$slots, "cell", ce({ ref_for: !0 }, I))
          ]),
          key: "0"
        } : void 0,
        g.$slots["cell-date"] ? {
          name: "cell-date",
          fn: Q((I) => [
            N(g.$slots, "cell-date", ce({ ref_for: !0 }, I))
          ]),
          key: "1"
        } : void 0,
        g.$slots["cell-content"] ? {
          name: "cell-content",
          fn: Q((I) => [
            N(g.$slots, "cell-content", ce({ ref_for: !0 }, I))
          ]),
          key: "2"
        } : void 0,
        g.$slots["cell-events"] ? {
          name: "cell-events",
          fn: Q((I) => [
            N(g.$slots, "cell-events", ce({ ref_for: !0 }, I))
          ]),
          key: "3"
        } : void 0,
        g.$slots[`event.${_(o).id}`] ? {
          name: `event.${_(o).id}`,
          fn: Q((I) => [
            N(g.$slots, `event.${_(o).id}`, ce({ ref_for: !0 }, I))
          ]),
          key: "4"
        } : void 0,
        g.$slots["event.all-day"] ? {
          name: "event.all-day",
          fn: Q((I) => [
            N(g.$slots, "event.all-day", ce({ ref_for: !0 }, I))
          ]),
          key: "5"
        } : void 0,
        g.$slots.event ? {
          name: "event",
          fn: Q((I) => [
            N(g.$slots, "event", ce({ ref_for: !0 }, I))
          ]),
          key: "6"
        } : void 0,
        g.$slots["event-count"] ? {
          name: "event-count",
          fn: Q((I) => [
            N(g.$slots, "event-count", ce({ ref_for: !0 }, I))
          ]),
          key: "7"
        } : void 0,
        g.$slots["now-line"] ? {
          name: "now-line",
          fn: Q((I) => [
            N(g.$slots, "now-line", ce({ ref_for: !0 }, I))
          ]),
          key: "8"
        } : void 0
      ]), 1032, ["start", "end", "index"]))), 128))
    ], 4));
  }
}, Rn = ["data-locale"], Xn = { class: "vuecal__scrollable-wrap" }, Bn = {
  key: 1,
  class: "vuecal__week-numbers"
}, Nn = { class: "vuecal__week-number" }, Wn = { class: "vuecal__body-wrap" }, Gn = {
  __name: "index",
  props: Jt,
  emits: [
    "ready",
    "view-change",
    "update:view",
    "update:selectedDate",
    "update:viewDate",
    "update:events",
    "event-delete",
    "event-created",
    "event-dropped",
    "event-drag-start",
    "event-drag-end"
  ],
  setup(r, { expose: e, emit: o }) {
    const n = r, c = o, k = Ot("vuecal-el"), S = Gt({ props: n, emit: c, attrs: Vt(), vuecalEl: k, uid: Ht() }), { config: v, view: w, dateUtils: F, touch: j } = S, f = z(() => v.time && (w.isDay || w.isDays || w.isWeek)), b = z(() => Array(w.rows).fill().map((a, U) => F.getWeek(F.addDays(w.firstCellDate, 7 * U)))), C = z(() => {
      var a;
      return {
        "vuecal--ready": v.ready,
        [`vuecal--${v.theme}-theme`]: v.theme,
        [`vuecal--${v.size}`]: !0,
        "vuecal--date-picker": v.datePicker,
        "vuecal--dark": v.dark,
        "vuecal--light": !v.dark,
        [`vuecal--${w.id}-view`]: !0,
        "vuecal--view-has-time": f.value,
        "vuecal--timeless": !v.time,
        "vuecal--dragging-cell": j.isDraggingCell,
        "vuecal--dragging-event": j.isDraggingEvent,
        "vuecal--resizing-event": j.isResizingEvent,
        "vuecal--has-schedules": (a = v.schedules) == null ? void 0 : a.length,
        "vuecal--horizontal": v.horizontal
      };
    }), l = z(() => {
      var a;
      return {
        "--vuecal-time-cell-size": v.timeCellHeight && `${v.timeCellHeight}px`,
        "--vuecal-schedules-count": ((a = v.schedules) == null ? void 0 : a.length) ?? 0
      };
    }), D = z(() => {
      var a, U;
      return {
        "vuecal__scrollable--row": f.value || v.weekNumbers && w.isMonth,
        // Keep the states inside the Vue transition wrapper for smooth CSS transitions.
        [`vuecal__scrollable--${w.id}-view`]: !0,
        "vuecal__scrollable--has-schedules": (a = v.schedules) == null ? void 0 : a.length,
        "vuecal__scrollable--no-schedules": !((U = v.schedules) != null && U.length),
        "vuecal__scrollable--horizontal": v.horizontal,
        "vuecal__scrollable--no-all-day-bar": !v.allDayEvents,
        "vuecal__scrollable--has-all-day-bar": v.allDayEvents
      };
    }), g = (a) => {
      a.target.closest(".vuecal__cell") && a.preventDefault();
    };
    return tt(async () => {
      typeof window < "u" && window.hasOwnProperty("ontouchstart") && k.value.addEventListener("contextmenu", g), await qe(), v.ready = !0, c("ready", { config: v, view: w });
    }), We(() => {
      var a;
      (a = k == null ? void 0 : k.value) == null || a.removeEventListener("contextmenu", g);
    }), ot("vuecal", S), ot("$vuecalEl", k), e({ view: S.view }), (a, U) => (R(), G("div", {
      class: ye(["vuecal", C.value]),
      ref: "vuecal-el",
      "data-locale": a.locale,
      style: pe(l.value)
    }, [
      a.$slots.diy ? N(a.$slots, "diy", { vuecal: _(S) }, void 0, void 0, 0) : (R(), G(fe, { key: 1 }, [
        Pe(tn, null, Ae({ _: 2 }, [
          a.$slots.header ? {
            name: "header",
            fn: Q((y) => [
              N(a.$slots, "header", oe(ie(y)))
            ]),
            key: "0"
          } : void 0,
          !a.$slots.header && a.$slots["previous-button"] ? {
            name: "previous-button",
            fn: Q((y) => [
              N(a.$slots, "previous-button", oe(ie(y)))
            ]),
            key: "1"
          } : void 0,
          !a.$slots.header && a.$slots["next-button"] ? {
            name: "next-button",
            fn: Q((y) => [
              N(a.$slots, "next-button", oe(ie(y)))
            ]),
            key: "2"
          } : void 0,
          !a.$slots.header && a.$slots["today-button"] ? {
            name: "today-button",
            fn: Q((y) => [
              N(a.$slots, "today-button", oe(ie(y)))
            ]),
            key: "3"
          } : void 0,
          !a.$slots.header && a.$slots.title ? {
            name: "title",
            fn: Q((y) => [
              N(a.$slots, "title", oe(ie(y)))
            ]),
            key: "4"
          } : void 0,
          !a.$slots.header && a.$slots["title.day"] ? {
            name: "title.day",
            fn: Q((y) => [
              N(a.$slots, "title.day", oe(ie(y)))
            ]),
            key: "5"
          } : void 0,
          !a.$slots.header && a.$slots["title.days"] ? {
            name: "title.days",
            fn: Q((y) => [
              N(a.$slots, "title.days", oe(ie(y)))
            ]),
            key: "6"
          } : void 0,
          !a.$slots.header && a.$slots["title.week"] ? {
            name: "title.week",
            fn: Q((y) => [
              N(a.$slots, "title.week", oe(ie(y)))
            ]),
            key: "7"
          } : void 0,
          !a.$slots.header && a.$slots["title.month"] ? {
            name: "title.month",
            fn: Q((y) => [
              N(a.$slots, "title.month", oe(ie(y)))
            ]),
            key: "8"
          } : void 0,
          !a.$slots.header && a.$slots["title.year"] ? {
            name: "title.year",
            fn: Q((y) => [
              N(a.$slots, "title.year", oe(ie(y)))
            ]),
            key: "9"
          } : void 0,
          !a.$slots.header && a.$slots["title.years"] ? {
            name: "title.years",
            fn: Q((y) => [
              N(a.$slots, "title.years", oe(ie(y)))
            ]),
            key: "10"
          } : void 0,
          !a.$slots.header && a.$slots["schedule-heading"] ? {
            name: "schedule-heading",
            fn: Q((y) => [
              N(a.$slots, "schedule-heading", oe(ie(y)))
            ]),
            key: "11"
          } : void 0
        ]), 1024),
        he("div", Xn, [
          Pe(Ue, {
            name: `vuecal-slide-fade--${_(w).transitionDirection}`
          }, {
            default: Q(() => [
              (R(), G("div", {
                class: ye(["vuecal__scrollable", D.value]),
                key: _(w).id + _(w).start.getTime()
              }, [
                f.value ? (R(), He(Ln, { key: 0 }, Ae({ _: 2 }, [
                  a.$slots["time-cell"] ? {
                    name: "time-cell",
                    fn: Q((y) => [
                      N(a.$slots, "time-cell", oe(ie(y)))
                    ]),
                    key: "0"
                  } : void 0,
                  a.$slots["current-time-label"] ? {
                    name: "current-time-label",
                    fn: Q((y) => [
                      N(a.$slots, "current-time-label", oe(ie(y)))
                    ]),
                    key: "1"
                  } : void 0
                ]), 1024)) : se("", !0),
                _(v).weekNumbers && _(w).isMonth ? (R(), G("div", Bn, [
                  (R(!0), G(fe, null, we(b.value, (y) => (R(), G("div", Nn, [
                    N(a.$slots, "week-number", {}, () => [
                      he("small", null, ve(y), 1)
                    ])
                  ]))), 256))
                ])) : se("", !0),
                he("div", Wn, [
                  Pe(Hn, null, Ae({ _: 2 }, [
                    a.$slots["weekday-heading"] ? {
                      name: "weekday-heading",
                      fn: Q((y) => [
                        N(a.$slots, "weekday-heading", oe(ie(y)))
                      ]),
                      key: "0"
                    } : void 0,
                    a.$slots["schedule-heading"] ? {
                      name: "schedule-heading",
                      fn: Q((y) => [
                        N(a.$slots, "schedule-heading", oe(ie(y)))
                      ]),
                      key: "1"
                    } : void 0,
                    a.$slots["event.all-day"] ? {
                      name: "event.all-day",
                      fn: Q((y) => [
                        N(a.$slots, "event.all-day", oe(ie(y)))
                      ]),
                      key: "2"
                    } : void 0,
                    a.$slots.event ? {
                      name: "event",
                      fn: Q((y) => [
                        N(a.$slots, "event", oe(ie(y)))
                      ]),
                      key: "3"
                    } : void 0
                  ]), 1024),
                  Pe(Fn, null, Ae({ _: 2 }, [
                    a.$slots.cell ? {
                      name: "cell",
                      fn: Q((y) => [
                        N(a.$slots, "cell", oe(ie(y)))
                      ]),
                      key: "0"
                    } : void 0,
                    !a.$slots.cell && a.$slots["cell-date"] ? {
                      name: "cell-date",
                      fn: Q((y) => [
                        N(a.$slots, "cell-date", oe(ie(y)))
                      ]),
                      key: "1"
                    } : void 0,
                    !a.$slots.cell && a.$slots["cell-content"] ? {
                      name: "cell-content",
                      fn: Q((y) => [
                        N(a.$slots, "cell-content", oe(ie(y)))
                      ]),
                      key: "2"
                    } : void 0,
                    !a.$slots.cell && a.$slots["cell-events"] ? {
                      name: "cell-events",
                      fn: Q((y) => [
                        N(a.$slots, "cell-events", oe(ie(y)))
                      ]),
                      key: "3"
                    } : void 0,
                    !a.$slots.cell && !a.$slots["cell-events"] && a.$slots["event.all-day"] ? {
                      name: "event.all-day",
                      fn: Q((y) => [
                        N(a.$slots, "event.all-day", oe(ie(y)))
                      ]),
                      key: "4"
                    } : void 0,
                    !a.$slots.cell && !a.$slots["cell-events"] && a.$slots[`event.${_(w).id}`] ? {
                      name: `event.${_(w).id}`,
                      fn: Q((y) => [
                        N(a.$slots, `event.${_(w).id}`, oe(ie(y)))
                      ]),
                      key: "5"
                    } : void 0,
                    !a.$slots.cell && !a.$slots["cell-events"] && a.$slots.event ? {
                      name: "event",
                      fn: Q((y) => [
                        N(a.$slots, "event", oe(ie(y)))
                      ]),
                      key: "6"
                    } : void 0,
                    !a.$slots.cell && a.$slots["event-count"] ? {
                      name: "event-count",
                      fn: Q((y) => [
                        N(a.$slots, "event-count", oe(ie(y)))
                      ]),
                      key: "7"
                    } : void 0,
                    a.$slots["now-line"] ? {
                      name: "now-line",
                      fn: Q((y) => [
                        N(a.$slots, "now-line", oe(ie(y)))
                      ]),
                      key: "8"
                    } : void 0
                  ]), 1024)
                ])
              ], 2))
            ]),
            _: 3
          }, 8, ["name"])
        ])
      ], 64))
    ], 14, Rn));
  }
}, qn = (r) => {
  Be.texts = { ...ge.texts, ...r }, Be.dateUtils.updateTexts(Be.texts);
}, {
  addDatePrototypes: Jn,
  removeDatePrototypes: Zn,
  updateTexts: Un,
  addDays: Kn,
  subtractDays: Qn,
  addHours: xn,
  subtractHours: es,
  addMinutes: ts,
  subtractMinutes: ns,
  getWeek: ss,
  isToday: as,
  isSameDate: ls,
  isInRange: rs,
  isLeapYear: os,
  getPreviousFirstDayOfWeek: is,
  stringToDate: us,
  dateToMinutes: cs,
  countDays: ds,
  datesInSameTimeStep: vs,
  isValid: fs,
  formatDate: ms,
  formatDateLite: hs,
  formatTime: gs,
  formatTimeLite: ys,
  formatMinutes: Ds
} = Be.dateUtils;
export {
  Gn as VueCal,
  Jn as addDatePrototypes,
  Kn as addDays,
  xn as addHours,
  ts as addMinutes,
  ds as countDays,
  cs as dateToMinutes,
  vs as datesInSameTimeStep,
  ms as formatDate,
  hs as formatDateLite,
  Ds as formatMinutes,
  gs as formatTime,
  ys as formatTimeLite,
  is as getPreviousFirstDayOfWeek,
  ss as getWeek,
  rs as isInRange,
  os as isLeapYear,
  ls as isSameDate,
  as as isToday,
  fs as isValidDate,
  Zn as removeDatePrototypes,
  us as stringToDate,
  Qn as subtractDays,
  es as subtractHours,
  ns as subtractMinutes,
  Un as updateTexts,
  qn as useLocale
};
