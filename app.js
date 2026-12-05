"use strict";

let uidN = 0;
const uid = () => Date.now().toString(36) + (uidN++).toString(36) + Math.random().toString(36).slice(2, 5);
const it = (start, end, title, msg = '') => ({ id: uid(), start, end, title, msg, notify: !!msg });
function defaultRoutines() {
    const morning = () => [
        it('05:00', '', 'Wake up', 'GOOD MORNING, CRACKI! Time to start your day.'),
        it('05:15', '', 'MMM', 'MMM TIME.'),
        it('05:15', '05:45', 'Running'),
        it('05:45', '06:00', 'Medifest', 'Running completed? Time for Medifest.'),
        it('06:00', '06:30', 'Healthmax'),
        it('06:30', '06:45', 'Iron school uniform'),
        it('06:45', '07:00', 'Prepare breakfast'),
        it('07:00', '07:15', 'Bath'),
        it('07:15', '07:30', 'Skincare'),
        it('07:30', '07:45', 'Breakfast + study'),
        it('07:45', '08:30', 'Get ready'),
        it('08:30', '', 'Leave for school'),
    ];
    const bed = 'Time to disconnect and recover.';
    const yt = 'Time to build Cracki Playz.';
    return {
        weekday: [...morning(),
            it('16:30', '17:00', 'Oats + Chill + YouTube comments/replies'),
            it('17:00', '19:00', 'Study', 'Study time. Focus mode activated.'),
            it('19:00', '20:00', 'Pre-workout meal + Workout', 'Workout time.'),
            it('20:00', '20:30', 'Dinner'),
            it('20:30', '22:30', 'YouTube', yt),
            it('22:30', '', 'Sleep', bed)],
        saturday: [...morning(),
            it('15:00', '', 'Come home'),
            it('15:00', '16:30', 'Chill + Sleep'),
            it('16:30', '18:30', 'Study', 'Study time. Focus mode activated.'),
            it('18:30', '19:00', 'Friend time / Chill'),
            it('19:00', '20:00', 'Study'),
            it('20:00', '20:30', 'Study'),
            it('20:30', '22:30', 'YouTube', yt),
            it('22:30', '', 'Sleep', bed)],
        sunday: [
            it('05:00', '', 'Wake up', 'GOOD MORNING, CRACKI! Time to start your day.'),
            it('05:15', '', 'MMM', 'MMM TIME.'),
            it('05:15', '05:45', 'Running'),
            it('05:45', '06:00', 'Medifest', 'Running completed? Time for Medifest.'),
            it('06:00', '06:30', 'Yoga'),
            it('06:30', '07:00', 'Healthmax'),
            it('07:00', '07:30', 'Light meal'),
            it('07:30', '09:00', 'Study', 'Study time. Focus mode activated.'),
            it('09:00', '10:00', 'Bath + Skincare + Breakfast'),
            it('10:00', '12:00', 'YouTube'),
            it('12:00', '13:00', 'Chill + Lunch'),
            it('13:00', '14:00', 'Study'),
            it('14:00', '15:00', 'Chill + Sleep'),
            it('15:00', '16:30', 'Study'),
            it('16:30', '17:30', 'YouTube'),
            it('17:30', '19:00', 'Friend time + Chill'),
            it('19:00', '20:00', 'Optional light workout', 'Optional light movement, only if you feel like it.'),
            it('20:00', '20:30', 'Dinner'),
            it('20:30', '22:00', 'YouTube / Personal time', yt),
            it('22:00', '', 'Sleep', bed)
        ],
    };
}
const CATS = ['Morning', 'Health', 'Productivity', 'Discipline'];
function defaultHabits(today) {
    const h = (id, name, cat) => ({ id, name, cat, core: true, created: today });
    return [
        h('wake', 'Wake up on time', 'Morning'), h('mmm', 'MMM', 'Morning'), h('run', 'Running / planned movement', 'Morning'),
        h('medifest', 'Medifest', 'Morning'), h('healthmax', 'Healthmax', 'Morning'), h('amskin', 'Morning skincare', 'Morning'), h('breakfast', 'Proper breakfast', 'Morning'),
        h('nojunk', 'No junk food', 'Health'), h('meals', 'Balanced meals', 'Health'), h('water', 'Proper hydration', 'Health'),
        h('workout', 'Planned workout / recovery', 'Health'), h('nosnack', 'No unnecessary snacking', 'Health'),
        h('study', 'Complete study target', 'Productivity'), h('homework', 'Complete homework', 'Productivity'),
        h('youtube', 'YouTube work', 'Productivity'), h('comments', 'Check and reply to comments', 'Productivity'),
        h('nop', 'NO', 'Discipline'), h('noscroll', 'No unnecessary scrolling', 'Discipline'),
        h('nomobile', 'No mobile before sleep', 'Discipline'), h('pmskin', 'Night skincare', 'Discipline'), h('sleep', 'Sleep on time', 'Discipline'),
    ];
}
// What a slip is called on the red graph.
const SLIP_NAMES = { nojunk: 'Junk food', noscroll: 'Unnecessary scrolling', workout: 'Missed planned workout', study: 'Missed study session', sleep: 'Late sleeping', nop: 'NO slip' };
const ex = (name, sets, reps, rest, desc, alt = '', group = '') => ({ id: uid(), name, sets, reps, rest, desc, alt, group });
const SPLIT = ['Yoga / Optional light activity', 'Arms / Push', 'Legs', 'Neck + Chest', 'Shoulders', 'Overall Back', 'Rest Day'];
function defaultPlans() {
    return {
        1: [
            ex('Push-ups', 3, '8–12', 60, 'Hands under shoulders, body in one line, lower with control.', 'Incline push-ups on a table or wall'),
            ex('Decline push-ups', 3, '6–10', 75, 'Feet on a low stable step, brace your core.', 'Regular push-ups'),
            ex('Diamond push-ups', 2, '6–10', 75, 'Hands close under chest, elbows tracking back.', 'Close-grip incline push-ups'),
            ex('Hammer curls', 3, '10–12', 60, 'Palms face each other, elbows stay by your sides.', 'Backpack curls'),
            ex('Overhead triceps extensions', 3, '10–12', 60, 'Light dumbbell, elbows pointing forward, no back arching.', 'Bench dips with bent knees'),
            ex('Long dumbbell curls', 3, '10–12', 60, 'Full, slow range with no swinging.', 'Resistance band curls'),
            ex('Pull-ups', 3, '3–8', 90, 'Start from a controlled hang, drive elbows down.', 'Band-assisted pull-ups or inverted rows'),
            ex('Barbell skull crushers', 2, '8–12', 75, 'Very light bar, use a spotter, lower toward the forehead slowly.', 'Close-grip push-ups'),
            ex('Plank', 3, '30–45 sec', 45, 'Elbows under shoulders, squeeze glutes, keep breathing.', 'Knee plank'),
        ],
        2: [
            ex('Squats', 3, '12–15', 60, 'Feet shoulder width, knees follow toes, chest up.', 'Box squats'),
            ex('Weighted barbell squats', 3, '8–10', 120, 'Learn with an empty bar and supervision. Brace before each rep.', 'Goblet squats'),
            ex('Bulgarian split squats', 3, '8 each leg', 90, 'Rear foot on a bench, drop straight down.', 'Static split squats'),
            ex('Romanian deadlifts', 3, '8–10', 90, 'Hinge at hips, soft knees, flat back.', 'Hip bridges'),
            ex('Walking lunges', 2, '10 each leg', 75, 'Long step, front foot flat.', 'Reverse lunges'),
            ex('Calf raises', 3, '15–20', 45, 'Pause at the top, lower slowly.', 'Seated calf raises'),
            ex('Single-leg squats', 2, '5 each leg', 90, 'Hold a support and sit to a high box.', 'Step-ups'),
            ex('Leg raises', 3, '8–12', 45, 'Lower back stays on the floor.', 'Bent-knee raises'),
        ],
        3: [
            ex('Gentle neck mobility', 1, '5 slow each way', 30, 'Look left, right, up and down within a comfortable range. No forcing, no weights.', 'Skip if anything hurts', 'Neck'),
            ex('Front neck exercises', 2, '6 gentle', 45, 'Lying or sitting, small chin tucks with no added resistance.', 'Seated chin tucks', 'Neck'),
            ex('Lateral neck mobility', 1, '5 each side', 30, 'Ear toward shoulder slowly. Do not pull with your hand.', 'Shoulder rolls', 'Neck'),
            ex('Neck shrugs', 2, '10–12', 45, 'Lift shoulders straight up and relax down. Keep the head still.', 'Shoulder blade squeezes', 'Neck'),
            ex('Wide push-ups', 3, '8–12', 60, 'Hands a little wider than shoulders.', 'Incline push-ups', 'Chest'),
            ex('Chest press', 3, '8–12', 90, 'Dumbbells on floor or bench, shoulder blades back.', 'Floor press', 'Chest'),
            ex('Flat chest press', 3, '8–10', 90, 'Barbell with a spotter. Feet planted.', 'Dumbbell floor press', 'Chest'),
            ex('Incline press', 3, '8–12', 90, 'Bench at about 30 degrees.', 'Feet-up push-ups', 'Chest'),
            ex('Decline press', 2, '8–12', 90, 'Light load, spotter recommended.', 'Incline push-ups', 'Chest'),
            ex('Dumbbell flyes', 2, '10–12', 60, 'Slight elbow bend, stop at chest level.', 'Floor flyes', 'Chest'),
            ex('Close-grip push-ups', 2, '8–12', 60, 'Hands just inside shoulder width.', 'Knee push-ups', 'Chest'),
            ex('Dumbbell pullover', 2, '10–12', 60, 'Light weight, move only as far as shoulders allow.', 'Band pulldown', 'Chest'),
        ],
        4: [
            ex('Pike push-ups', 3, '6–10', 90, 'Hips high, head moves forward of hands.', 'Incline pike push-ups'),
            ex('Dumbbell front raises', 2, '10–12', 60, 'Raise to shoulder height only.', 'Band front raises'),
            ex('Lateral raises', 3, '12–15', 60, 'Light weight, lead with elbows.', 'Water bottle raises'),
            ex('Barbell shoulder press', 3, '8–10', 90, 'Brace core, do not lean back.', 'Seated dumbbell press'),
            ex('Rear delt fly', 3, '12–15', 60, 'Hinge forward, open arms wide.', 'Band pull-aparts'),
            ex('Barbell upright row', 2, '10', 75, 'Wide grip, stop below chest. Skip if shoulders pinch.', 'Lateral raises'),
            ex('Arnold press', 2, '8–10', 75, 'Rotate palms as you press.', 'Neutral-grip press'),
        ],
        5: [
            ex('Bent-over rows', 3, '8–10', 90, 'Hinge with a flat back, row to ribs.', 'Backpack rows', 'Upper & middle back'),
            ex('Single-arm dumbbell rows', 3, '10 each', 60, 'Support one hand, pull elbow to hip.', 'Band rows', 'Upper & middle back'),
            ex('Inverted rows', 2, '8–12', 75, 'Under a sturdy bar, body straight.', 'Bent-knee rows', 'Upper & middle back'),
            ex('Reverse fly', 2, '12–15', 60, 'Light weights, squeeze shoulder blades.', 'Band pull-aparts', 'Upper & middle back'),
            ex('Face pulls', 2, '12–15', 60, 'Band to face height, elbows high.', 'Prone Y raises', 'Upper & middle back'),
            ex('Pull-ups', 3, '3–8', 90, 'Full control, no kipping.', 'Band-assisted pull-ups', 'Lats'),
            ex('Lat pulldown / dumbbell pullover', 3, '10–12', 75, 'Drive with the elbows, ribs down.', 'Band pulldown', 'Lats'),
            ex('Superman pose', 2, '8, hold 2 sec', 45, 'Lift gently, look at the floor.', 'Bird dog', 'Lower back & posterior chain'),
            ex('Back extensions', 2, '10', 60, 'Stop at a neutral spine.', 'Bird dog', 'Lower back & posterior chain'),
            ex('Romanian deadlift', 3, '8–10', 90, 'Bar close to legs, hinge at hips.', 'Hip bridges', 'Lower back & posterior chain'),
            ex('Deadlift', 3, '5–8', 150, 'Learn form with a coach first. Never round your back.', 'Kettlebell or dumbbell deadlift', 'Compound'),
            ex('Renegade rows', 2, '6 each', 75, 'Feet wide, hips level.', 'Plank plus single-arm rows', 'Compound'),
        ],
        6: [],
        0: [
            ex('Sun salutations', 2, '3 rounds', 30, 'Move with your breath at an easy pace.', 'Cat-cow'),
            ex('Hip and hamstring stretch', 1, '45 sec each', 15, 'Mild tension only.', 'Seated forward fold'),
            ex('Child’s pose and breathing', 1, '2 min', 0, 'Slow breathing, relaxed shoulders.', 'Lie on your back'),
            ex('Easy walk or light play (optional)', 1, '15–20 min', 0, 'Keep it relaxed.', 'Rest'),
        ],
    };
}
const HM = [
    { id: 'dance', name: 'Dance', note: 'Move to a few songs you like.' },
    { id: 'flow', name: 'Flow', note: 'Your flow practice.' },
    { id: 'thumb', name: 'Thumb pulling', note: 'Check with a dentist first. It is not proven to change face shape and pressure can shift teeth or hurt gums and jaw.' },
    { id: 'neck', name: 'Neck', note: 'Gentle only. No forcing, no weights. Stop on pain or dizziness.' },
];
const CARE = {
    am: [['am_wash', 'Wash face'], ['am_moist', 'Moisturize'], ['am_sun', 'Sunscreen']],
    pm: [['pm_wash', 'Wash face'], ['pm_moist', 'Moisturize'], ['pm_skin', 'Skincare'], ['pm_relax', 'Relax and sleep']],
};
const QUOTES = ['Small wins, repeated, become who you are.', 'Show up today. Perfect can wait.', 'Discipline is remembering what you want.', 'One focused hour beats a distracted day.', 'Rest is part of the plan, so take it seriously.', 'You do not need motivation to start the first five minutes.', 'A missed day is data. Begin again.'];


const pad = (n) => String(n).padStart(2, '0');
const dkey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseKey = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const addDays = (k, n) => { const d = parseKey(k); d.setDate(d.getDate() + n); return dkey(d); };
const dow = (k) => parseKey(k).getDay();
const calType = (k) => dow(k) === 0 ? 'sunday' : dow(k) === 6 ? 'saturday' : 'weekday';
// A date marked as a holiday follows the Sunday routine and Sunday workout.
const dayType = (k) => S.override[k] || calType(k);
const workoutDay = (k) => S.override[k] === 'sunday' ? 0 : dow(k);
const weekStart = (k) => addDays(k, -((dow(k) + 6) % 7));
const range = (from, to) => { const out = []; for (let k = from; k <= to; k = addDays(k, 1))
    out.push(k); return out; };
const fmtDate = (k, o = { day: 'numeric', month: 'short' }) => parseKey(k).toLocaleDateString('en-IN', o);
const fmtTime = (hm) => { if (!hm)
    return ''; const [h, m] = hm.split(':').map(Number); return `${h % 12 || 12}:${pad(m)} ${h < 12 ? 'AM' : 'PM'}`; };
const mins = (hm) => { const [h, m] = hm.split(':').map(Number); return h * 60 + m; };
function freshState() {
    return { v: 1, name: 'CRACKI', theme: 'sky', streakGoal: 80, streakFrom: '', routines: defaultRoutines(), routineDone: {}, habits: defaultHabits(dkey()), log: {}, plans: defaultPlans(), sessions: {}, hm: {}, care: {}, focus: [], timer: { type: 'Study', mins: 25, left: 1500, spent: 0 }, playlists: [], favs: [], recent: [], volume: 0.9, shuffle: false, repeat: 'off', quotes: [], override: {}, notify: false, sent: {}, runs: [], run: null };
}
let S;
let dbp;
function openDB() {
    return dbp ||= new Promise((res, rej) => {
        const r = indexedDB.open('lifeos', 1);
        r.onupgradeneeded = () => { r.result.createObjectStore('kv'); r.result.createObjectStore('tracks', { keyPath: 'id' }); };
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
    });
}
async function idb(store, mode, fn) {
    const db = await openDB();
    return new Promise((res, rej) => {
        const tx = db.transaction(store, mode);
        const req = fn(tx.objectStore(store));
        tx.oncomplete = () => res(req.result);
        tx.onerror = tx.onabort = () => rej(tx.error);
    });
}
let storageOK = true;
async function loadState() {
    let saved;
    try {
        saved = await idb('kv', 'readonly', s => s.get('state'));
    }
    catch {
        storageOK = false;
    }
    // localStorage mirror covers a write that was cut off by closing the app.
    try {
        const m = JSON.parse(localStorage.getItem('lifeos') || 'null');
        if (m && (!saved || m.savedAt > saved.savedAt))
            saved = m;
    }
    catch { }
    S = migrate(Object.assign(freshState(), saved || {}));
}
/** Updates names saved by earlier versions. */
function migrate(s) {
    s.habits.forEach(h => { if (h.id === 'nop' && h.name.startsWith('No P ('))
        h.name = 'NO'; });
    return s;
}
function save() {
    S.savedAt = Date.now();
    try {
        localStorage.setItem('lifeos', JSON.stringify(S));
    }
    catch { }
    idb('kv', 'readwrite', s => s.put(S, 'state')).catch(() => { storageOK = false; });
}
// ---- habits ----
const applicable = (h, k) => (!h.deletedOn || k < h.deletedOn) && (h.core || k >= h.created);
const habitsOn = (k) => S.habits.filter(h => applicable(h, k));
const markOf = (k, id) => S.log[k]?.[id];
function setMark(k, id, m) {
    const day = (S.log[k] ||= {});
    if (m)
        day[id] = m;
    else
        delete day[id];
    if (!Object.keys(day).length)
        delete S.log[k];
}
function dayStats(k) {
    const hs = habitsOn(k).filter(h => markOf(k, h.id) !== 'na');
    const done = hs.filter(h => markOf(k, h.id) === 'done').length;
    return { done, total: hs.length, pct: hs.length ? Math.round(done / hs.length * 100) : 0 };
}
const trackStart = () => Object.keys(S.log).sort()[0] || '';
const plannedWorkout = (k) => workoutDay(k) >= 1 && workoutDay(k) <= 5;
/** Unwanted occurrences for one day: slips you marked, plus workout/study left undone on a past tracked day.
 *  Rest and optional days never count as a missed workout. */
function slips(k) {
    const out = [];
    const tracked = !!S.log[k];
    for (const h of habitsOn(k)) {
        const m = markOf(k, h.id);
        if (m === 'na' || m === 'done')
            continue;
        if (h.id === 'workout' && !plannedWorkout(k))
            continue;
        const auto = tracked && k < dkey() && (h.id === 'workout' || h.id === 'study');
        if (m === 'miss' || auto)
            out.push(h.id);
    }
    return out;
}
function streaks() {
    const start = trackStart();
    const today = dkey();
    let cur = 0, best = 0, run = 0;
    if (start)
        for (const k of range(start, today)) {
            const ok = dayStats(k).done > 0 && dayStats(k).pct >= S.streakGoal;
            if (ok) {
                run++;
                best = Math.max(best, run);
            }
            else if (k !== today)
                run = 0;
            if (k < S.streakFrom && k !== today) {
                cur = 0;
                continue;
            }
            cur = ok ? cur + 1 : k === today ? cur : 0;
        }
    return { cur, best };
}
/** Average completion over the tracked days among the given keys; null when there is nothing recorded yet. */
function consistency(keys, valueFn = k => dayStats(k).pct) {
    const start = trackStart();
    const ks = keys.filter(k => start && k >= start && k <= dkey());
    return ks.length ? Math.round(ks.reduce((a, k) => a + valueFn(k), 0) / ks.length) : null;
}
const lastN = (n) => range(addDays(dkey(), -(n - 1)), dkey());
// ---- series for graphs ----
function series(view, valueFn) {
    const today = dkey();
    const start = trackStart();
    const bucket = (label, full, keys) => {
        const vals = keys.filter(k => start && k >= start && k <= today).map(valueFn).filter(v => v !== null);
        return { label, full, value: vals.length ? vals.reduce((a, b) => a + b, 0) : null };
    };
    if (view === 'daily')
        return lastN(14).map(k => bucket(fmtDate(k), fmtDate(k, { weekday: 'short', day: 'numeric', month: 'short' }), [k]));
    if (view === 'weekly')
        return Array.from({ length: 8 }, (_, i) => { const a = addDays(weekStart(today), -7 * (7 - i)); return bucket(fmtDate(a), 'Week of ' + fmtDate(a), range(a, addDays(a, 6))); });
    return Array.from({ length: 6 }, (_, i) => {
        const n = new Date();
        const a = new Date(n.getFullYear(), n.getMonth() - (5 - i), 1, 12);
        const b = new Date(a.getFullYear(), a.getMonth() + 1, 0, 12);
        const label = a.toLocaleDateString('en-IN', { month: 'short' });
        return bucket(label, label + ' ' + a.getFullYear(), range(dkey(a), dkey(b)));
    });
}
const growthSeries = (v) => series(v, k => S.log[k] ? dayStats(k).done : 0);
const badSeries = (v) => series(v, k => S.log[k] ? slips(k).length : null);
// ---- other trackers ----
function hmStats(k) {
    const d = S.hm[k] || {};
    const items = HM.filter(a => d[a.id] !== 'na');
    const done = items.filter(a => d[a.id] === true).length;
    return { done, total: items.length, pct: items.length ? Math.round(done / items.length * 100) : 0 };
}
function hmStreak() {
    let k = dkey(), n = 0;
    const full = (x) => hmStats(x).total > 0 && hmStats(x).done === hmStats(x).total;
    if (!full(k))
        k = addDays(k, -1);
    while (full(k)) {
        n++;
        k = addDays(k, -1);
    }
    return n;
}
const focusSecs = (k, type) => S.focus.filter(f => f.date === k && (!type || f.type === type)).reduce((a, f) => a + f.secs, 0);
const dur = (s) => s >= 3600 ? `${Math.floor(s / 3600)}h ${Math.round(s % 3600 / 60)}m` : `${Math.round(s / 60)}m`;


// Shared UI helpers.
const $ = (q, el = document) => el.querySelector(q);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const IC = {
    chat: 'M4 5h16v11H9l-5 4z',
    home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10', habits: 'M4 12l3 3 5-6M13 17h7M14 8h6', workout: 'M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12',
    healthmax: 'M12 20s-8-4.6-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 9c0 6.400-8 11-8 11z', music: 'M9 18V5l11-2v13M9 18a3 3 0 11-3-3 3 3 0 013 3zM20 16a3 3 0 11-3-3 3 3 0 013 3z',
    check: 'M5 12.500l4.500 4.500L19 7', x: 'M6 6l12 12M18 6L6 18', na: 'M5 12h14', plus: 'M12 5v14M5 12h14', edit: 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4', trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',
    gear: 'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M16 4v4M10 10v4M18 16v4', timer: 'M12 8v5l3 2M9 2h6M12 21a8 8 0 100-16 8 8 0 000 16z', report: 'M5 20V10M12 20V4M19 20v-7',
    play: 'M7 4l13 8-13 8z', pause: 'M8 5v14M16 5v14', next: 'M5 5l10 7-10 7zM19 5v14', prev: 'M19 5L9 12l10 7zM5 5v14', shuffle: 'M16 4h4v4M4 20L20 4M20 16v4h-4M15 15l5 5M4 4l5 5',
    repeat: 'M17 2l4 4-4 4M3 11v-1a4 4 0 014-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 01-4 4H3', heart: 'M12 20s-8-4.600-8-11a4.500 4.500 0 018-2.800A4.500 4.500 0 0120 9c0 6.400-8 11-8 11z', vol: 'M4 9v6h4l5 4V5L8 9zM17 8a6 6 0 010 8', left: 'M15 5l-7 7 7 7', right: 'M9 5l7 7-7 7',
};
const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
const btn = (act, label, cls = '', arg = '', aria = '') => `<button type="button" class="${cls}" data-act="${act}" data-arg="${esc(arg)}"${aria ? ` aria-label="${esc(aria)}"` : ''}>${label}</button>`;
function ring(pct, size = 132, label = 'done') {
    const r = 52, c = 2 * Math.PI * r;
    return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 120 120" role="img" aria-label="${pct}% ${label}"><circle class="ring-bg" cx="60" cy="60" r="${r}"/><circle class="ring-fg" cx="60" cy="60" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct / 100)}" transform="rotate(-90 60 60)"/><text x="60" y="64" class="ring-n">${pct}%</text><text x="60" y="82" class="ring-l">${esc(label)}</text></svg>`;
}
const stat = (value, label) => `<div class="stat"><b>${value ?? '–'}</b><span>${esc(label)}</span></div>`;
const chips = (act, opts, cur) => `<div class="chips">${opts.map(([v, l]) => btn(act, esc(l), 'chip' + (v === cur ? ' on' : ''), v)).join('')}</div>`;
let toastT;
function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('show'), 3200);
}
let modalSubmit;
function modal(title, body, onSave, saveLabel = 'Save') {
    modalSubmit = onSave;
    $('#modal').innerHTML = `<form class="sheet" novalidate><header><h2>${esc(title)}</h2>${btn('closeModal', icon('x'), 'iconbtn', '', 'Close')}</header>${body}${onSave ? `<button class="primary" type="submit">${esc(saveLabel)}</button>` : ''}</form>`;
    $('#modal').hidden = false;
}
function closeModal() { $('#modal').hidden = true; $('#modal').innerHTML = ''; }
function confirmBox(title, text, label, yes) { modal(title, `<p class="muted">${esc(text)}</p>`, () => { closeModal(); yes(); }, label); }
const field = (name, label, value = '', type = 'text', extra = '') => `<label class="field"><span>${esc(label)}</span><input id="f_${name}" name="${name}" type="${type}" value="${esc(value)}" ${extra}></label>`;
// Line chart. Gaps mean no data was recorded for that period.
const charts = {};
function lineChart(id, data, color, unit) {
    charts[id] = data;
    if (data.every(d => d.value === null))
        return `<div class="empty">No records yet. Mark a habit and this graph starts drawing.</div>`;
    const W = 340, H = 180, L = 30, R = 10, T = 12, B = 26;
    const max = Math.max(4, ...data.map(d => d.value || 0));
    const top = Math.ceil(max / 4) * 4;
    const x = (i) => L + i * (W - L - R) / (data.length - 1);
    const y = (v) => T + (H - T - B) * (1 - v / top);
    let path = '', pen = false;
    data.forEach((d, i) => { if (d.value === null) {
        pen = false;
        return;
    } path += `${pen ? 'L' : 'M'}${x(i).toFixed(1)} ${y(d.value).toFixed(1)}`; pen = true; });
    const step = Math.ceil(data.length / 5);
    return `<div class="chart" data-chart="${id}" data-unit="${esc(unit)}"><svg viewBox="0 0 ${W} ${H}">
  ${[0, 1, 2, 3, 4].map(i => `<line class="grid" x1="${L}" x2="${W - R}" y1="${y(top * i / 4)}" y2="${y(top * i / 4)}"/><text class="axis" x="${L - 6}" y="${y(top * i / 4) + 3}" text-anchor="end">${top * i / 4}</text>`).join('')}
  ${data.map((d, i) => (data.length - 1 - i) % step === 0 ? `<text class="axis" x="${x(i)}" y="${H - 8}" text-anchor="${i === data.length - 1 ? 'end' : 'middle'}">${esc(d.label)}</text>` : '').join('')}
  <path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  ${data.map((d, i) => d.value === null ? '' : `<circle class="pt" data-i="${i}" cx="${x(i)}" cy="${y(d.value)}" r="3.5" fill="${color}"/>`).join('')}
  </svg><div class="tip" hidden></div></div>`;
}
function chartPointer(e) {
    const box = e.target.closest?.('.chart');
    if (!box)
        return;
    const data = charts[box.dataset.chart];
    const rect = box.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width * 340;
    const i = Math.max(0, Math.min(data.length - 1, Math.round((px - 30) / (300 / (data.length - 1)))));
    const tip = $('.tip', box);
    const d = data[i];
    tip.textContent = `${d.full}: ${d.value === null ? 'no record' : d.value + ' ' + box.dataset.unit}`;
    tip.hidden = false;
    box.querySelectorAll('.pt').forEach(p => p.classList.toggle('hot', +p.dataset.i === i));
}
function bars(items) {
    return `<div class="bars">${items.map(i => `<div class="bar"><div class="track"><i style="height:${i.value ? Math.max(6, i.value / (i.max || 1) * 100) : 0}%"></i></div><b>${esc(i.text ?? i.value ?? '–')}</b><span>${esc(i.label)}</span></div>`).join('')}</div>`;
}


const ui = { dayView: '', habitDate: '', graph: 'daily', month: '', manage: false, wday: -1, musicTab: 'all', search: '', playlist: '', report: '' };
function greeting(h = new Date().getHours()) {
    if (h >= 4 && h < 12)
        return `GOOD MORNING, ${S.name}! 🌅`;
    if (h >= 12 && h < 17)
        return `KEEP GOING, YOU'RE MAKING PROGRESS.`;
    if (h >= 17 && h < 21)
        return `TIME TO FINISH STRONG.`;
    return `YOU EARNED YOUR REST. GOOD NIGHT.`;
}
const sorted = (t) => [...S.routines[t]].sort((a, b) => mins(a.start) - mins(b.start));
function nextActivity(now = new Date()) {
    const k = dkey(now);
    const m = now.getHours() * 60 + now.getMinutes();
    let item = sorted(dayType(k)).find(i => mins(i.start) > m);
    let day = k;
    if (!item) {
        day = addDays(k, 1);
        item = sorted(dayType(day))[0];
    }
    if (!item)
        return null;
    const at = parseKey(day);
    at.setHours(0, mins(item.start), 0, 0);
    return { item, at, tomorrow: day !== k };
}
const quoteOfDay = (k = dkey()) => { const q = S.quotes.length ? S.quotes : QUOTES; return q[Math.floor(parseKey(k).getTime() / 864e5) % q.length]; };
function summaryCard(k) {
    const d = dayStats(k);
    const sess = S.sessions[k];
    const workout = workoutDay(k) === 6 ? 'Rest day' : sess?.completedAt ? 'Completed' : workoutDay(k) === 0 ? 'Optional' : 'Not yet';
    const yt = ['youtube', 'comments'].filter(i => markOf(k, i) === 'done').length;
    const hm = hmStats(k);
    const msg = d.pct === 100 ? 'PERFECT DAY! Enjoy your rest.' : d.pct >= 70 ? 'Strong day. Carry it into tomorrow.' : d.done ? 'Progress counts. Pick one thing to improve tomorrow.' : 'Nothing logged yet. One small tick is a good start.';
    return `<section class="card"><h2>Daily summary</h2><div class="stats">${stat(`${d.done}/${d.total}`, 'Habits')}${stat(dur(focusSecs(k, 'Study')), 'Study (focus timer)')}${stat(workout, 'Workout')}${stat(`${hm.done}/${hm.total}`, 'Healthmax')}${stat(`${yt}/2`, 'YouTube habits')}${stat(d.pct + '%', 'Overall habits')}</div><p class="muted">${msg}</p></section>`;
}
function pageHome() {
    const k = dkey();
    const view = (ui.dayView || dayType(k));
    const isToday = view === dayType(k);
    const items = sorted(view);
    const done = isToday ? (S.routineDone[k] || {}) : {};
    const todays = sorted(dayType(k));
    const n = todays.filter(i => S.routineDone[k]?.[i.id]).length;
    const pct = todays.length ? Math.round(n / todays.length * 100) : 0;
    const nx = nextActivity();
    const hour = new Date().getHours();
    return `
  <section class="hero"><p class="muted" id="clock"></p><h1 id="greet">${esc(greeting())}</h1><p class="quote">${esc(quoteOfDay())}</p></section>
  <section class="card split">${ring(pct, 128, 'of today')}<div class="stats col">${stat(n, 'Completed')}${stat(todays.length - n, 'Remaining')}${stat(dayStats(k).pct + '%', 'Habits')}</div></section>
  <section class="card next"><p class="muted">Next up${nx?.tomorrow ? ' tomorrow' : ''}</p>${nx ? `<h2>${esc(nx.item.title)}</h2><p>${fmtTime(nx.item.start)}</p><div class="count" id="countdown" data-at="${nx.at.getTime()}">--:--:--</div>` : '<p>No activities. Add some with Edit routine.</p>'}</section>
  <div class="actions">${btn('openChat', icon('chat') + 'Day chat', 'tile')}${btn('openFocus', icon('timer') + 'Focus', 'tile')}${btn('openReport', icon('report') + 'Weekly report', 'tile')}${btn('openSettings', icon('gear') + 'Settings', 'tile')}</div>
  ${dow(k) === 0 ? `<section class="card glow"><h2>Your Sunday report is ready</h2>${btn('openReport', 'Open weekly report', 'primary')}</section>` : ''}
  ${hour >= 20 || hour < 4 ? summaryCard(k) : ''}
  <section class="card"><header class="row"><h2>${view === 'saturday' ? 'Saturday · Rest day' : view === 'sunday' ? (S.override[k] && isToday ? 'Holiday today · Sunday routine' : 'Sunday · Holiday') : 'School day'}</h2>${btn('editRoutine', icon('edit') + 'Edit routine', 'ghost', view)}</header>
  ${chips('dayView', [['weekday', 'Mon–Fri'], ['saturday', 'Saturday'], ['sunday', 'Sunday']], view)}
  ${isToday ? '' : '<p class="muted">Preview only. You can tick items on their own day.</p>'}
  ${view === 'saturday' ? '<p class="badge">REST DAY. No workout scheduled.</p>' : ''}
  <ul class="timeline">${items.map(i => `<li class="${done[i.id] ? 'done' : ''}">${isToday ? btn('toggleItem', icon('check'), 'check', i.id, 'Mark ' + i.title) : '<span class="dot"></span>'}<div><b>${esc(i.title)}</b><span>${fmtTime(i.start)}${i.end ? ' – ' + fmtTime(i.end) : ''}</span></div></li>`).join('')}</ul></section>
  ${hour >= 20 || hour < 4 ? '' : summaryCard(k)}`;
}
function toggleItem(id) {
    const k = dkey();
    const d = (S.routineDone[k] ||= {});
    const items = sorted(dayType(k));
    const item = items.find(i => i.id === id);
    if (d[id])
        delete d[id];
    else {
        d[id] = true;
        const morning = items.filter(i => mins(i.start) <= 510);
        if (morning.some(i => i.id === id) && morning.every(i => d[i.id]))
            toast("Morning routine completed! You're off to a great start.");
        else if (/study/i.test(item.title))
            toast('Study session completed. Keep building your future.');
        else if (/workout/i.test(item.title))
            toast('Workout completed. Discipline wins.');
    }
}
function editRoutine(type) {
    modal(`Edit ${type === 'weekday' ? 'Mon–Fri' : type} routine`, `<ul class="list">${sorted(type).map(i => `<li><div><b>${esc(i.title)}</b><span>${fmtTime(i.start)}${i.notify ? ' · reminder on' : ''}</span></div>${btn('editItem', icon('edit'), 'iconbtn', type + '|' + i.id, 'Edit ' + i.title)}${btn('delItem', icon('trash'), 'iconbtn', type + '|' + i.id, 'Delete ' + i.title)}</li>`).join('')}</ul>${btn('editItem', icon('plus') + 'Add activity', 'ghost', type + '|')}`);
}
function editItem(arg) {
    const [type, id] = arg.split('|');
    const i = S.routines[type].find(x => x.id === id);
    modal(i ? 'Edit activity' : 'Add activity', field('title', 'Activity', i?.title) + field('start', 'Starts', i?.start || '17:00', 'time') + field('end', 'Ends (optional)', i?.end, 'time') + field('msg', 'Reminder message (blank = no reminder)', i?.msg), d => {
        if (!d.title.trim() || !d.start)
            return toast('Add a name and a start time.');
        const next = { id: i?.id || uid(), title: d.title.trim(), start: d.start, end: d.end, msg: d.msg.trim(), notify: !!d.msg.trim() };
        if (i)
            Object.assign(i, next);
        else
            S.routines[type].push(next);
        save();
        render();
        editRoutine(type);
    });
}


function setHabit(id, m) {
    const k = ui.habitDate || dkey();
    const was = markOf(k, id);
    setMark(k, id, was === m ? undefined : m);
    const d = dayStats(k);
    if (m === 'done' && was !== 'done' && d.total && d.done === d.total)
        toast('All daily habits completed. PERFECT DAY!');
}
function pageHabits() {
    const k = ui.habitDate || dkey();
    const today = dkey();
    const d = dayStats(k);
    const st = streaks();
    const wk = consistency(lastN(7));
    const month = ui.month || today.slice(0, 7);
    const [y, m] = month.split('-').map(Number);
    const first = `${month}-01`;
    const days = new Date(y, m, 0).getDate();
    const lead = (dow(first) + 6) % 7;
    const week = range(weekStart(k), addDays(weekStart(k), 6));
    const slipCount = {};
    lastN(30).forEach(x => { if (S.log[x])
        slips(x).forEach(i => slipCount[i] = (slipCount[i] || 0) + 1); });
    const name = (id) => SLIP_NAMES[id] || 'Missed: ' + (S.habits.find(h => h.id === id)?.name || id);
    return `
  <header class="title"><h1>Habits</h1>${btn('manage', ui.manage ? 'Done editing' : icon('edit') + 'Manage', 'ghost')}</header>
  <section class="card split">${ring(d.pct, 120, k === today ? 'today' : fmtDate(k))}<div class="stats col">${stat(wk === null ? '–' : wk + '%', '7-day consistency')}${stat(st.cur, 'Current streak')}${stat(st.best, 'Longest streak')}</div></section>
  <p class="muted small">A streak day needs ${S.streakGoal}% of applicable habits.</p>
  <section class="card"><header class="row">${btn('hdate', icon('left'), 'iconbtn', addDays(k, -1), 'Previous day')}<h2>${k === today ? 'Today' : fmtDate(k, { weekday: 'short', day: 'numeric', month: 'short' })}</h2>${k < today ? btn('hdate', icon('right'), 'iconbtn', addDays(k, 1), 'Next day') : '<span class="iconbtn"></span>'}</header>
    <div class="week">${week.map(x => btn('hdate', `<span>${fmtDate(x, { weekday: 'narrow' })}</span><b>${parseKey(x).getDate()}</b><i style="--p:${S.log[x] ? dayStats(x).pct : 0}%"></i>`, 'wday' + (x === k ? ' on' : ''), x > today ? '' : x, fmtDate(x))).join('')}</div>
    <p class="muted small">${icon('check')} done or avoided &nbsp; ${icon('x')} missed or slipped &nbsp; ${icon('na')} not applicable</p></section>
  ${[...new Set([...CATS, ...habitsOn(k).map(h => h.cat)])].map(cat => { const hs = habitsOn(k).filter(h => h.cat === cat); return hs.length ? `<section class="card"><h2>${esc(cat)}</h2><ul class="habits">${hs.map(h => { const v = markOf(k, h.id); return `<li class="${v || ''}" data-habit="${h.id}"><b>${esc(h.name)}${h.id === 'workout' && !plannedWorkout(k) ? `<em>${workoutDay(k) === 6 ? 'rest day' : 'optional'}</em>` : ''}</b><div class="marks">${ui.manage ? btn('editHabit', icon('edit'), 'iconbtn', h.id, 'Edit ' + h.name) + btn('delHabit', icon('trash'), 'iconbtn', h.id, 'Delete ' + h.name) : ['done', 'miss', 'na'].map(mk => btn('mark', icon(mk === 'done' ? 'check' : mk === 'miss' ? 'x' : 'na'), `mk ${mk}${v === mk ? ' on' : ''}`, `${h.id}|${mk}`, `${h.name}: ${mk === 'done' ? 'done' : mk === 'miss' ? 'missed' : 'not applicable'}`)).join('')}</div></li>`; }).join('')}</ul></section>` : ''; }).join('')}
  ${btn('editHabit', icon('plus') + 'Add custom habit', 'primary', '')}
  ${chips('graph', [['daily', 'Daily'], ['weekly', 'Weekly'], ['monthly', 'Monthly']], ui.graph)}
  <section class="card"><h2 class="good">Growth</h2><p class="muted small">Habits completed. Higher is better.</p>${lineChart('growth', growthSeries(ui.graph), 'var(--good)', 'completed')}</section>
  <section class="card"><h2 class="bad">Bad habits</h2><p class="muted small">Unwanted occurrences. Lower is better. Rest days never count as a missed workout. A past day you tracked also counts undone study or planned workout.</p>${lineChart('bad', badSeries(ui.graph), 'var(--bad)', 'occurrences')}
    ${Object.keys(slipCount).length ? `<ul class="list compact">${Object.entries(slipCount).sort((a, b) => b[1] - a[1]).map(([i, n]) => `<li><div><b>${esc(name(i))}</b></div><span>${n}× in 30 days</span></li>`).join('')}</ul>` : ''}</section>
  <section class="card"><header class="row">${btn('month', icon('left'), 'iconbtn', dkey(new Date(y, m - 2, 1)).slice(0, 7), 'Previous month')}<h2>${new Date(y, m - 1, 1).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</h2>${btn('month', icon('right'), 'iconbtn', dkey(new Date(y, m, 1)).slice(0, 7), 'Next month')}</header>
    <div class="heat">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(x => `<span>${x}</span>`).join('')}${'<span></span>'.repeat(lead)}${Array.from({ length: days }, (_, i) => { const x = `${month}-${pad(i + 1)}`; const p = S.log[x] ? dayStats(x).pct : null; const level = p === null ? '' : p >= 80 ? 'l4' : p >= 55 ? 'l3' : p >= 30 ? 'l2' : 'l1'; return btn('hdate', String(i + 1), `cell ${level}${x === k ? ' on' : ''}`, x > today ? '' : x, `${fmtDate(x)}: ${p === null ? 'no record' : p + '%'}`); }).join('')}</div>
    <p class="muted small">Brighter means more completed. Tap a day to view or correct its history.</p></section>
  ${btn('resetToday', 'Reset today’s habit marks', 'ghost', 'habits')}${btn('resetStreak', 'Restart current streak (history stays)', 'ghost')}`;
}
function editHabit(id) {
    const h = S.habits.find(x => x.id === id);
    modal(h ? 'Edit habit' : 'Add habit', field('name', 'Habit', h?.name) + `<label class="field"><span>Category</span><select name="cat" id="f_cat">${CATS.map(c => `<option ${h?.cat === c ? 'selected' : ''}>${c}</option>`).join('')}</select></label>`, d => {
        if (!d.name.trim())
            return toast('Give the habit a name.');
        if (h) {
            h.name = d.name.trim();
            h.cat = d.cat;
        }
        else
            S.habits.push({ id: uid(), name: d.name.trim(), cat: d.cat, created: dkey() });
        save();
        closeModal();
        render();
    });
}


const session = (k = dkey()) => (S.sessions[k] ||= { checked: {}, elapsed: 0 });
const sessionSecs = (s) => !s ? 0 : Math.floor((s.elapsed + (s.startedAt ? Date.now() - s.startedAt : 0)) / 1000);
const clockStr = (s) => `${s >= 3600 ? Math.floor(s / 3600) + ':' : ''}${pad(Math.floor(s / 60) % 60)}:${pad(Math.floor(s) % 60)}`;
let restEnds = 0;
function beep() {
    try {
        const a = new AudioContext();
        const o = a.createOscillator();
        const g = a.createGain();
        g.gain.value = .15;
        o.frequency.value = 880;
        o.connect(g).connect(a.destination);
        o.start();
        o.stop(a.currentTime + .35);
        o.onended = () => a.close();
    }
    catch { }
    navigator.vibrate?.(300);
}
function pageWorkout() {
    const k = dkey();
    const today = workoutDay(k);
    const day = ui.wday < 0 ? today : ui.wday;
    const isToday = day === today;
    const plan = S.plans[day] || [];
    const s = isToday ? S.sessions[k] : undefined;
    const count = plan.filter(e => s?.checked[e.id]).length;
    const wk = range(weekStart(k), addDays(weekStart(k), 6));
    const history = Object.entries(S.sessions).filter(([, v]) => v.completedAt).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 12);
    const weeks = Array.from({ length: 6 }, (_, i) => { const a = addDays(weekStart(k), -7 * (5 - i)); const n = range(a, addDays(a, 4)).filter(x => plannedWorkout(x) && S.sessions[x]?.completedAt).length; const of = range(a, addDays(a, 4)).filter(plannedWorkout).length; return { label: fmtDate(a), value: n, max: of || 1, text: `${n}/${of}` }; });
    let group = '';
    return `
  <header class="title"><h1>Workout</h1></header>
  ${runCard()}
  <div class="chips split7">${[1, 2, 3, 4, 5, 6, 0].map(d => btn('wsel', `<span>${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d]}</span>`, 'chip' + (d === day ? ' on' : '') + (d === today ? ' now' : ''), String(d))).join('')}</div>
  <section class="card glow"><p class="muted">${isToday ? "Today's workout" : 'Preview'}</p><h2 class="big">${SPLIT[day]}</h2>
    ${day === 6 ? `<p>Recovery builds strength. Sleep well, drink water and enjoy the day off. Nothing to tick, nothing to miss.</p>` : `<p class="muted">${day === 0 ? 'Optional. Do what feels good, or rest.' : `${plan.length} exercises. Warm up for 5 minutes first.`}</p>`}</section>
  ${day === 6 ? '' : `
  <p class="notice">Stop if you feel sharp pain, dizziness or numbness. Swap to the easier option, use light weights, and have an adult or coach check form for barbell lifts.</p>
  ${isToday ? `<section class="card timers"><div><p class="muted">Workout duration</p><div class="count" id="wtime">${clockStr(sessionSecs(s))}</div>${btn('wtimer', s?.startedAt ? 'Pause' : s?.elapsed ? 'Resume' : 'Start', 'ghost')}</div><div><p class="muted">Rest timer</p><div class="count" id="rtime">${clockStr(Math.max(0, Math.ceil((restEnds - Date.now()) / 1000)))}</div><div class="row">${[30, 60, 90].map(n => btn('rest', n + 's', 'chip', String(n))).join('')}${btn('rest', 'Stop', 'chip', '0')}</div></div></section>` : ''}
  <section class="card"><header class="row"><h2>Checklist</h2>${isToday ? `<span class="muted">${count}/${plan.length}</span>` : ''}</header>
  <ul class="exercises">${plan.map(e => { const head = e.group && e.group !== group ? `<li class="group">${esc(group = e.group)}</li>` : ''; return `${head}<li class="${s?.checked[e.id] ? 'done' : ''}">${isToday ? btn('exCheck', icon('check'), 'check', e.id, 'Mark ' + e.name) : '<span class="dot"></span>'}<details data-keep="${e.id}"><summary><b>${esc(e.name)}</b><span>${e.sets} × ${esc(e.reps)}</span></summary><p>${esc(e.desc)}</p>${e.alt ? `<p class="muted">Easier or safer: ${esc(e.alt)}</p>` : ''}<div class="row">${isToday && e.rest ? btn('rest', `Rest ${e.rest}s`, 'chip', String(e.rest)) : ''}${btn('editEx', 'Edit', 'chip', `${day}|${e.id}`)}${btn('delEx', 'Remove', 'chip', `${day}|${e.id}`)}</div></details></li>`; }).join('')}</ul>
  ${btn('editEx', icon('plus') + 'Add exercise', 'ghost', `${day}|`)}
  ${isToday ? (s?.completedAt ? `<p class="badge good">Workout recorded · ${s.done}/${s.total} exercises · ${clockStr(sessionSecs(s))}</p>${btn('resetToday', 'Undo and reset today’s workout', 'ghost', 'workout')}` : btn('finish', 'Mark workout completed', 'primary')) : ''}</section>`}
  <section class="card"><h2>This week</h2><div class="week">${wk.map(x => `<div class="wday static ${S.sessions[x]?.completedAt ? 'hit' : ''}"><span>${fmtDate(x, { weekday: 'narrow' })}</span><b>${S.sessions[x]?.completedAt ? '✓' : workoutDay(x) === 6 ? 'R' : '·'}</b></div>`).join('')}</div></section>
  <section class="card"><h2>Consistency</h2><p class="muted small">Planned weekday workouts completed per week.</p>${bars(weeks)}</section>
  <section class="card"><h2>History</h2>${history.length ? `<ul class="list">${history.map(([d, v]) => `<li><div><b>${esc(v.title)}</b><span>${fmtDate(d, { weekday: 'short', day: 'numeric', month: 'short' })}</span></div><span>${v.done}/${v.total} · ${clockStr(sessionSecs(v))}</span></li>`).join('')}</ul>` : '<div class="empty">Finished workouts appear here.</div>'}</section>`;
}
function finishWorkout() {
    const k = dkey();
    const s = session(k);
    const plan = S.plans[workoutDay(k)];
    const done = plan.filter(e => s.checked[e.id]).length;
    if (!done)
        return toast('Tick at least one exercise first.');
    if (s.startedAt) {
        s.elapsed += Date.now() - s.startedAt;
        delete s.startedAt;
    }
    Object.assign(s, { completedAt: Date.now(), title: SPLIT[workoutDay(k)], done, total: plan.length });
    setMark(k, 'workout', 'done');
    toast('Workout completed. Discipline wins.');
}
function editExercise(arg) {
    const [d, id] = arg.split('|');
    const plan = S.plans[+d];
    const e = plan.find(x => x.id === id);
    modal(e ? 'Edit exercise' : 'Add exercise', field('name', 'Exercise', e?.name) + field('sets', 'Sets', e?.sets ?? 3, 'number', 'min="1" max="10"') + field('reps', 'Reps or time', e?.reps ?? '10') + field('rest', 'Rest seconds', e?.rest ?? 60, 'number', 'min="0" max="600"') + field('desc', 'Description', e?.desc) + field('alt', 'Safer alternative', e?.alt), f => {
        if (!f.name.trim())
            return toast('Give the exercise a name.');
        const v = { name: f.name.trim(), sets: Math.max(1, +f.sets || 1), reps: f.reps, rest: Math.max(0, +f.rest || 0), desc: f.desc, alt: f.alt };
        if (e)
            Object.assign(e, v);
        else
            plan.push({ id: uid(), group: plan.at(-1)?.group || '', ...v });
        save();
        closeModal();
        render();
    });
}


function syncHabit(k, id, complete) {
    if (complete)
        setMark(k, id, 'done');
    else if (markOf(k, id) === 'done')
        setMark(k, id);
}
function toggleHm(id) {
    const k = dkey();
    const d = (S.hm[k] ||= {});
    const was = d[id] === true;
    if (was)
        delete d[id];
    else
        d[id] = true;
    const s = hmStats(k);
    const full = s.total > 0 && s.done === s.total;
    syncHabit(k, 'healthmax', full);
    if (full && !was)
        toast('Healthmax complete for today.');
}
function skipHm(id) { const k = dkey(); const d = (S.hm[k] ||= {}); if (d[id] === 'na')
    delete d[id];
else
    d[id] = 'na'; const s = hmStats(k); syncHabit(k, 'healthmax', s.total > 0 && s.done === s.total); }
function toggleCare(id) {
    const k = dkey();
    const d = (S.care[k] ||= {});
    if (d[id])
        delete d[id];
    else
        d[id] = true;
    const part = id.startsWith('am') ? 'am' : 'pm';
    syncHabit(k, part + 'skin', CARE[part].every(([i]) => d[i]));
}
function pageHealthmax() {
    const k = dkey();
    const s = hmStats(k);
    const d = S.hm[k] || {};
    const care = S.care[k] || {};
    const first = Object.keys(S.hm).sort()[0];
    const wk = lastN(7);
    const tracked = wk.filter(x => first && x >= first);
    const avg = tracked.length ? Math.round(tracked.reduce((a, x) => a + hmStats(x).pct, 0) / tracked.length) : null;
    const careList = (part, title) => `<section class="card"><header class="row"><h2>${title}</h2><span class="muted">${CARE[part].filter(([i]) => care[i]).length}/${CARE[part].length}</span></header><ul class="timeline">${CARE[part].map(([i, label]) => `<li class="${care[i] ? 'done' : ''}">${btn('care', icon('check'), 'check', i, part + ' ' + label)}<div><b>${label}</b></div></li>`).join('')}</ul></section>`;
    return `
  <header class="title"><h1>Healthmax</h1></header>
  <section class="card split">${ring(s.pct, 132, 'today')}<div class="stats col">${stat(avg === null ? '–' : avg + '%', '7-day consistency')}${stat(hmStreak(), 'Day streak')}${stat(`${s.done}/${s.total}`, 'Done today')}</div></section>
  <div class="grid2">${HM.map(a => `<article class="card hm ${d[a.id] === true ? 'done' : ''} ${d[a.id] === 'na' ? 'na' : ''}"><h2>${a.name}</h2><p class="muted small">${a.note}</p>${btn('hm', icon('check'), 'check big', a.id, 'Mark ' + a.name)}${btn('hmSkip', d[a.id] === 'na' ? 'Skipped · undo' : 'Not today', 'chip', a.id)}</article>`).join('')}</div>
  <section class="card"><h2>Last 7 days</h2>${bars(wk.map(x => ({ label: fmtDate(x, { weekday: 'short' }), value: S.hm[x] ? hmStats(x).done : 0, max: 4 })))}</section>
  <section class="card"><h2>History</h2><div class="scroll"><table><thead><tr><th>Activity</th>${lastN(14).map(x => `<th>${parseKey(x).getDate()}</th>`).join('')}</tr></thead><tbody>${HM.map(a => `<tr><th>${a.name}</th>${lastN(14).map(x => { const v = S.hm[x]?.[a.id]; return `<td class="${v === true ? 'yes' : ''}">${v === true ? '●' : v === 'na' ? '–' : '○'}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div></section>
  <h2 class="section">Personal care</h2>${careList('am', 'Morning skincare')}${careList('pm', 'Night routine')}
  ${btn('resetToday', 'Reset today’s Healthmax', 'ghost', 'healthmax')}${btn('resetToday', 'Reset today’s personal care', 'ghost', 'care')}`;
}


// Local music: files are copied into this browser's IndexedDB and never uploaded.
let tracks = [];
const audio = new Audio();
audio.preload = 'metadata';
let current = null, queue = [], audioURL = '';
const artURLs = {};
const artOf = (t) => t?.art ? (artURLs[t.id] ||= URL.createObjectURL(t.art)) : '';
const artBox = (t, cls) => `<div class="art ${cls}">${artOf(t) ? `<img src="${artOf(t)}" alt="">` : icon('music')}</div>`;
async function loadTracks() { try {
    tracks = (await idb('tracks', 'readonly', s => s.getAll())).sort((a, b) => a.added - b.added);
}
catch {
    tracks = [];
} }
const syncsafe = (b, o) => (b[o] << 21) | (b[o + 1] << 14) | (b[o + 2] << 7) | b[o + 3];
const be32 = (b, o) => ((b[o] << 24) >>> 0) + (b[o + 1] << 16) + (b[o + 2] << 8) + b[o + 3];
const str = (b, a, z) => String.fromCharCode(...b.subarray(a, z));
function decodeText(b) {
    const enc = ['latin1', 'utf-16', 'utf-16be', 'utf-8'][b[0]] || 'utf-8';
    return new TextDecoder(enc).decode(b.subarray(1)).replace(/\0+$/g, '').trim();
}
/** Reads title/artist/album/art from ID3v2.3/2.4 (MP3) or MP4 (M4A) tags. Other formats use the file name. */
async function readTags(file) {
    const out = {};
    try {
        const head = new Uint8Array(await file.slice(0, 12).arrayBuffer());
        if (str(head, 0, 3) === 'ID3' && head[3] >= 3) {
            const size = syncsafe(head, 6) + 10;
            const b = new Uint8Array(await file.slice(0, size).arrayBuffer());
            for (let o = 10; o + 10 < b.length;) {
                const id = str(b, o, o + 4);
                const len = head[3] === 4 ? syncsafe(b, o + 4) : be32(b, o + 4);
                if (!len || !/^[A-Z0-9]{4}$/.test(id))
                    break;
                const body = b.subarray(o + 10, o + 10 + len);
                if (id === 'TIT2')
                    out.title = decodeText(body);
                if (id === 'TPE1')
                    out.artist = decodeText(body);
                if (id === 'TALB')
                    out.album = decodeText(body);
                if (id === 'APIC') {
                    let p = 1;
                    while (body[p])
                        p++;
                    const mime = str(body, 1, p) || 'image/jpeg';
                    p += 2;
                    if (body[0] === 1 || body[0] === 2) {
                        while (p + 1 < body.length && (body[p] || body[p + 1]))
                            p += 2;
                        p += 2;
                    }
                    else {
                        while (body[p])
                            p++;
                        p++;
                    }
                    out.art = new Blob([body.slice(p)], { type: mime });
                }
                o += 10 + len;
            }
        }
        else if (str(head, 4, 8) === 'ftyp' && file.size < 60e6) {
            const b = new Uint8Array(await file.arrayBuffer());
            const walk = (a, z) => {
                for (let o = a; o + 8 <= z;) {
                    const len = be32(b, o);
                    const id = str(b, o + 4, o + 8);
                    if (len < 8 || o + len > z)
                        break;
                    if (id === 'moov' || id === 'udta' || id === 'ilst')
                        walk(o + 8, o + len);
                    else if (id === 'meta')
                        walk(o + 12, o + len);
                    else if (['\xa9nam', '\xa9ART', '\xa9alb', 'covr'].includes(id)) {
                        const data = b.slice(o + 24, o + len);
                        if (id === 'covr')
                            out.art = new Blob([data], { type: data[0] === 0x89 ? 'image/png' : 'image/jpeg' });
                        else
                            out[id === '\xa9nam' ? 'title' : id === '\xa9ART' ? 'artist' : 'album'] = new TextDecoder().decode(data);
                    }
                    o += len;
                }
            };
            walk(0, b.length);
        }
    }
    catch { }
    return out;
}
const probe = (blob) => new Promise(res => {
    const a = new Audio();
    const u = URL.createObjectURL(blob);
    const end = (d) => { URL.revokeObjectURL(u); res(d); };
    a.onloadedmetadata = () => end(isFinite(a.duration) ? a.duration : 0);
    a.onerror = () => end(-1);
    setTimeout(() => end(0), 5000);
    a.preload = 'metadata';
    a.src = u;
});
async function importFiles(files) {
    let ok = 0;
    const bad = [];
    for (const f of Array.from(files)) {
        const duration = await probe(f);
        if (duration < 0) {
            bad.push(f.name);
            continue;
        }
        const tags = await readTags(f);
        const base = f.name.replace(/\.[^.]+$/, '');
        const parts = base.split(' - ');
        const t = { id: uid(), title: tags.title || (parts[1] ? parts.slice(1).join(' - ') : base), artist: tags.artist || (parts[1] ? parts[0] : 'Unknown artist'), album: tags.album || '', duration, added: Date.now(), blob: f.slice(0, f.size, f.type), art: tags.art };
        try {
            await idb('tracks', 'readwrite', s => s.put(t));
        }
        catch {
            toast('Could not save. Storage may be full.');
            tracks.push(t);
            continue;
        }
        tracks.push(t);
        ok++;
    }
    navigator.storage?.persist?.();
    toast(bad.length ? `Added ${ok}. This browser can't play: ${bad.join(', ')}` : `Added ${ok} song${ok === 1 ? '' : 's'}.`);
    render();
}
function visible() {
    const by = (ids) => ids.map(i => tracks.find(t => t.id === i)).filter(Boolean);
    let list = ui.musicTab === 'fav' ? by(S.favs) : ui.musicTab === 'recent' ? by(S.recent) : ui.musicTab === 'lists' ? by(S.playlists.find(p => p.id === ui.playlist)?.songs || []) : tracks;
    const q = ui.search.trim().toLowerCase();
    return q ? list.filter(t => `${t.title} ${t.artist} ${t.album}`.toLowerCase().includes(q)) : list;
}
async function playTrack(id, newQueue) {
    const t = tracks.find(x => x.id === id);
    if (!t)
        return;
    if (newQueue)
        queue = newQueue;
    if (audioURL)
        URL.revokeObjectURL(audioURL);
    current = t;
    audioURL = URL.createObjectURL(t.blob);
    audio.src = audioURL;
    audio.volume = S.volume;
    S.recent = [id, ...S.recent.filter(x => x !== id)].slice(0, 30);
    save();
    try {
        await audio.play();
    }
    catch {
        toast('Tap play to start this song.');
    }
    if ('mediaSession' in navigator)
        navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist, album: t.album, artwork: artOf(t) ? [{ src: artOf(t) }] : [] });
    render();
}
function togglePlay() {
    if (!current) {
        const l = visible();
        if (l.length)
            playTrack(l[0].id, l.map(t => t.id));
        else
            toast('Add a song first.');
        return;
    }
    if (audio.paused)
        audio.play();
    else
        audio.pause();
}
function step(dir, auto = false) {
    if (!current)
        return;
    if (dir < 0 && audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }
    const q = queue.filter(id => tracks.some(t => t.id === id));
    if (!q.length)
        return;
    if (S.shuffle && q.length > 1) {
        const others = q.filter(i => i !== current.id);
        return void playTrack(others[Math.floor(Math.random() * others.length)]);
    }
    let i = q.indexOf(current.id) + dir;
    if (auto && i >= q.length && S.repeat !== 'all')
        return;
    playTrack(q[(i + q.length) % q.length]);
}
audio.onended = () => { if (S.repeat === 'one') {
    audio.currentTime = 0;
    audio.play();
}
else
    step(1, true); };
audio.onplay = audio.onpause = () => syncPlayer();
audio.ontimeupdate = () => syncProgress();
audio.onloadedmetadata = () => syncProgress();
if ('mediaSession' in navigator) {
    const ms = navigator.mediaSession;
    ms.setActionHandler('play', () => audio.play());
    ms.setActionHandler('pause', () => audio.pause());
    ms.setActionHandler('previoustrack', () => step(-1));
    ms.setActionHandler('nexttrack', () => step(1));
    ms.setActionHandler('seekto', e => { audio.currentTime = e.seekTime; });
}
function syncPlayer() {
    const playing = current && !audio.paused;
    document.querySelectorAll('[data-act="toggle"]').forEach(b => { b.innerHTML = icon(playing ? 'pause' : 'play'); b.setAttribute('aria-label', playing ? 'Pause' : 'Play'); });
    document.body.classList.toggle('playing', !!playing);
    const mini = $('#mini');
    mini.hidden = !current || route() === 'music';
    document.body.classList.toggle('has-mini', !mini.hidden);
    if (current)
        mini.innerHTML = `<a href="#music">${artBox(current, 'sm')}<div><b>${esc(current.title)}</b><span>${esc(current.artist)}</span></div></a>${btn('toggle', icon(playing ? 'pause' : 'play'), 'iconbtn', '', playing ? 'Pause' : 'Play')}${btn('next', icon('next'), 'iconbtn', '', 'Next song')}`;
    if (playing)
        visualize();
}
function syncProgress() {
    const seek = $('#seek');
    if (!seek)
        return;
    const d = isFinite(audio.duration) && audio.duration ? audio.duration : current?.duration || 0;
    if (document.activeElement !== seek) {
        seek.max = String(d || 1);
        seek.value = String(audio.currentTime);
        seek.style.setProperty('--p', (d ? audio.currentTime / d * 100 : 0) + '%');
    }
    $('#tcur').textContent = clockStr(audio.currentTime);
    $('#tdur').textContent = clockStr(d);
}
// Visualizer taps a copy of the stream, so playback never depends on it (important for background audio).
let actx, analyser, srcNode, srcFor = '', raf = 0;
function visualize() {
    try {
        const cap = audio.captureStream;
        if (!cap)
            return;
        actx ||= new AudioContext();
        actx.resume();
        if (srcFor !== audioURL) {
            const stream = cap.call(audio);
            if (!stream.getAudioTracks().length) {
                setTimeout(() => { if (!audio.paused)
                    visualize(); }, 250);
                return;
            }
            srcNode?.disconnect();
            analyser = actx.createAnalyser();
            analyser.fftSize = 128;
            srcNode = actx.createMediaStreamSource(stream);
            srcNode.connect(analyser);
            srcFor = audioURL;
        }
        cancelAnimationFrame(raf);
        draw();
    }
    catch { }
}
function draw() {
    const c = $('#viz');
    if (!c || !analyser || audio.paused)
        return;
    const g = c.getContext('2d');
    const data = new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteFrequencyData(data);
    g.clearRect(0, 0, c.width, c.height);
    g.fillStyle = getComputedStyle(document.body).getPropertyValue('--accent');
    const n = 40, w = c.width / n;
    for (let i = 0; i < n; i++) {
        const h = Math.max(3, data[i] / 255 * c.height);
        g.fillRect(i * w + 2, c.height - h, w - 4, h);
    }
    raf = requestAnimationFrame(draw);
}
function pageMusic() {
    const list = visible();
    const pl = S.playlists.find(p => p.id === ui.playlist);
    return `
  <header class="title"><h1>Music</h1><label class="ghost filebtn">${icon('plus')}Add songs<input id="files" type="file" accept="audio/*,.mp3,.wav,.m4a,.aac,.ogg,.flac,.opus" multiple></label></header>
  <section class="card player">${artBox(current, 'lg')}
    <h2>${esc(current?.title || 'Nothing playing')}</h2><p class="muted">${esc(current?.artist || 'Add songs from your device')}</p>
    <canvas id="viz" width="640" height="90" aria-hidden="true"></canvas>
    <input id="seek" type="range" min="0" max="1" step="0.1" value="0" aria-label="Seek"><div class="row times"><span id="tcur">00:00</span><span id="tdur">00:00</span></div>
    <div class="controls">${btn('shuffle', icon('shuffle'), 'iconbtn' + (S.shuffle ? ' on' : ''), '', 'Shuffle ' + (S.shuffle ? 'on' : 'off'))}${btn('prev', icon('prev'), 'iconbtn', '', 'Previous song')}${btn('toggle', icon('play'), 'playbtn', '', 'Play')}${btn('next', icon('next'), 'iconbtn', '', 'Next song')}${btn('repeat', icon('repeat') + (S.repeat === 'one' ? '<small>1</small>' : ''), 'iconbtn' + (S.repeat !== 'off' ? ' on' : ''), '', 'Repeat ' + S.repeat)}</div>
    <label class="row vol">${icon('vol')}<input id="volume" type="range" min="0" max="1" step="0.05" value="${S.volume}" aria-label="Volume" style="--p:${S.volume * 100}%"></label></section>
  ${chips('mtab', [['all', 'All songs'], ['fav', 'Favorites'], ['recent', 'Recent'], ['lists', 'Playlists']], ui.musicTab)}
  ${ui.musicTab === 'lists' ? `<div class="chips">${S.playlists.map(p => btn('plsel', `${esc(p.name)} (${p.songs.length})`, 'chip' + (p.id === ui.playlist ? ' on' : ''), p.id)).join('')}${btn('plnew', icon('plus') + 'New playlist', 'chip')}</div>${pl ? btn('pldel', 'Delete this playlist', 'ghost', pl.id) : ''}` : ''}
  <input id="search" type="search" placeholder="Search songs" value="${esc(ui.search)}" aria-label="Search songs">
  <div id="songs">${songList(list)}</div>
  <p class="muted small">Songs are copied into this app on this device and are never uploaded. Clearing site data removes them.</p>`;
}
function songList(list) {
    if (!list.length)
        return `<div class="empty">${!tracks.length ? 'No songs yet. Tap “Add songs” to pick audio files.' : ui.musicTab === 'lists' && !ui.playlist ? 'Create or choose a playlist.' : 'Nothing here yet.'}</div>`;
    return `<ul class="songs">${list.map(t => `<li class="${current?.id === t.id ? 'on' : ''}">${btn('song', `${artBox(t, 'sm')}<div><b>${esc(t.title)}</b><span>${esc(t.artist)} · ${t.duration ? clockStr(t.duration) : ''}</span></div>`, 'songbtn', t.id)}${btn('fav', icon('heart'), 'iconbtn' + (S.favs.includes(t.id) ? ' on' : ''), t.id, 'Favorite ' + t.title)}${btn('songMenu', '⋯', 'iconbtn', t.id, 'Options for ' + t.title)}</li>`).join('')}</ul>`;
}
function songMenu(id) {
    const t = tracks.find(x => x.id === id);
    const inList = ui.musicTab === 'lists' && ui.playlist;
    modal(t.title, `<p class="muted">Add to playlist</p><div class="chips">${S.playlists.map(p => btn('pladd', esc(p.name), 'chip' + (p.songs.includes(id) ? ' on' : ''), `${p.id}|${id}`)).join('') || '<span class="muted">No playlists yet.</span>'}</div>${btn('plnew', icon('plus') + 'New playlist', 'ghost', id)}${inList ? btn('plremove', 'Remove from this playlist', 'ghost', id) : ''}${btn('songDel', icon('trash') + 'Delete song from app', 'ghost danger', id)}`);
}
async function deleteSong(id) {
    await idb('tracks', 'readwrite', s => s.delete(id)).catch(() => { });
    tracks = tracks.filter(t => t.id !== id);
    S.favs = S.favs.filter(x => x !== id);
    S.recent = S.recent.filter(x => x !== id);
    S.playlists.forEach(p => p.songs = p.songs.filter(x => x !== id));
    if (current?.id === id) {
        audio.pause();
        audio.removeAttribute('src');
        current = null;
    }
    save();
    closeModal();
    render();
}


// Focus mode, weekly report, settings, reminders, backup.
const PREVIEW = !!window.LIFEOS_PREVIEW;
function timerLeft() { const t = S.timer; return t.endsAt ? Math.max(0, Math.ceil((t.endsAt - Date.now()) / 1000)) : t.left; }
function openFocus() {
    const t = S.timer;
    const k = dkey();
    modal('Focus mode', `${chips('ftype', ['Study', 'YouTube editing', 'Workout', 'Personal'].map(x => [x, x]), t.type)}
  <div class="count huge" id="ftime">${clockStr(timerLeft())}</div>
  ${chips('fmins', [['15', '15m'], ['25', '25m'], ['45', '45m'], ['60', '60m'], ['90', '90m']], String(t.mins))}
  <div class="row">${btn('fstart', t.endsAt ? 'Pause' : t.left < t.mins * 60 ? 'Resume' : 'Start', 'primary')}${btn('fstop', 'Finish and save', 'ghost')}</div>
  <p class="muted">Today: ${['Study', 'YouTube editing', 'Workout', 'Personal'].map(x => `${x} ${dur(focusSecs(k, x))}`).join(' · ')}</p>
  <p class="muted small">Sessions of at least one minute are saved. Keep the app open to hear the finish sound.</p>`);
}
function focusToggle() {
    const t = S.timer;
    if (t.endsAt) {
        t.left = timerLeft();
        delete t.endsAt;
    }
    else {
        if (t.left <= 0)
            t.left = t.mins * 60;
        t.endsAt = Date.now() + t.left * 1000;
    }
}
function focusFinish(auto = false) {
    const t = S.timer;
    const spent = t.mins * 60 - timerLeft();
    if (spent >= 60) {
        S.focus.push({ date: dkey(), type: t.type, secs: spent });
        toast(t.type === 'Study' ? 'Study session completed. Keep building your future.' : `${t.type} focus saved: ${dur(spent)}.`);
    }
    else if (!auto)
        toast('Under a minute, so nothing was saved.');
    delete t.endsAt;
    t.left = t.mins * 60;
}
function weekData(start) {
    const days = range(start, addDays(start, 6));
    const seen = days.filter(k => trackStart() && k >= trackStart() && k <= dkey());
    const count = (id) => ({ n: seen.filter(k => markOf(k, id) === 'done').length, of: seen.filter(k => markOf(k, id) !== 'na').length });
    const habits = consistency(days);
    const weak = S.habits.filter(h => !h.deletedOn).map(h => {
        const ks = seen.filter(k => applicable(h, k) && markOf(k, h.id) !== 'na' && (h.id !== 'workout' || plannedWorkout(k)) && (k < dkey() || markOf(k, h.id)));
        return { name: h.name, n: ks.filter(k => markOf(k, h.id) === 'done').length, of: ks.length };
    }).filter(x => x.of && x.n / x.of < .7).sort((a, b) => a.n / a.of - b.n / b.of).slice(0, 4);
    return { days, seen, habits, weak, study: count('study'), yt: count('youtube'), comments: count('comments'), workouts: days.filter(k => plannedWorkout(k) && S.sessions[k]?.completedAt).length, studySecs: days.reduce((a, k) => a + focusSecs(k, 'Study'), 0), ytSecs: days.reduce((a, k) => a + focusSecs(k, 'YouTube editing'), 0) };
}
function openReport() {
    const start = ui.report || weekStart(dkey());
    const w = weekData(start);
    const pts = (fn) => w.days.map(k => ({ label: fmtDate(k, { weekday: 'short' }), full: fmtDate(k), value: w.seen.includes(k) ? fn(k) : null }));
    modal('Weekly report', `<div class="row">${btn('rweek', icon('left'), 'iconbtn', addDays(start, -7), 'Previous week')}<b>${fmtDate(start)} – ${fmtDate(addDays(start, 6))}</b>${start < weekStart(dkey()) ? btn('rweek', icon('right'), 'iconbtn', addDays(start, 7), 'Next week') : '<span class="iconbtn"></span>'}</div>
  ${!w.seen.length ? '<div class="empty">No records for this week.</div>' : `
  <div class="stats">${stat(w.habits + '%', 'Habit completion')}${stat(`${w.workouts}/${w.days.filter(plannedWorkout).length}`, 'Planned workouts')}${stat(`${w.study.n}/${w.study.of}`, 'Study target days')}${stat(dur(w.studySecs), 'Study focus time')}${stat(`${w.yt.n}/${w.yt.of}`, 'YouTube work days')}${stat(`${w.comments.n}/${w.comments.of}`, 'Comment replies')}</div>
  <h3 class="good">Growth</h3>${lineChart('rg', pts(k => S.log[k] ? dayStats(k).done : 0), 'var(--good)', 'completed')}
  <h3 class="bad">Bad habits</h3>${lineChart('rb', pts(k => S.log[k] ? slips(k).length : null), 'var(--bad)', 'occurrences')}
  <h3>Improve next week</h3>${w.weak.length ? `<ul class="list">${w.weak.map(x => `<li><div><b>${esc(x.name)}</b></div><span>${x.n}/${x.of} days</span></li>`).join('')}</ul>` : '<p class="muted">Every habit is at 70% or better. Keep the same plan.</p>'}`}`);
}
function openSettings() {
    const perm = 'Notification' in window ? Notification.permission : 'unsupported';
    modal('Settings', `${field('name', 'Your name in greetings', S.name)}
  <label class="field"><span>Theme</span><select name="theme" id="f_theme">${[['sky', 'Sky blue + black'], ['oled', 'Pure black'], ['aqua', 'Aqua'], ['indigo', 'Indigo']].map(([v, l]) => `<option value="${v}" ${S.theme === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
  ${field('goal', 'Streak target (% of habits)', S.streakGoal, 'number', 'min="10" max="100"')}
  <label class="field"><span>Your motivational messages, one per line</span><textarea name="quotes" id="f_quotes" rows="4">${esc(S.quotes.join('\n'))}</textarea></label>
  <h3>Reminders</h3><p class="muted small">Permission: ${perm}. A web app can only remind you while it is open or recently in the background. For alarms when it is closed, export the calendar file and import it into your calendar app.</p>
  ${btn('notify', S.notify ? 'Reminders are on · turn off' : 'Turn reminders on', 'ghost')}${btn('testNote', 'Send a test reminder', 'ghost')}${btn('reminderList', 'Choose which reminders', 'ghost')}${PREVIEW ? '' : btn('ics', 'Export calendar file (.ics)', 'ghost')}
  <h3>Backup</h3><p class="muted small">Covers habits, routines, workouts and settings. Music files are not included.</p>${btn('backup', 'Back up or restore', 'ghost')}`, d => {
        S.name = d.name.trim() || 'CRACKI';
        S.theme = d.theme;
        S.streakGoal = Math.min(100, Math.max(10, +d.goal || 80));
        S.quotes = d.quotes.split('\n').map(x => x.trim()).filter(Boolean);
        save();
        closeModal();
        render();
        toast('Settings saved.');
    });
}
function reminderList() {
    modal('Reminders', ['weekday', 'saturday', 'sunday'].map(t => `<h3>${t === 'weekday' ? 'Mon–Fri' : t[0].toUpperCase() + t.slice(1)}</h3><ul class="list">${sorted(t).filter(i => i.msg).map(i => `<li><div><b>${fmtTime(i.start)}</b><span>${esc(i.msg)}</span></div>${btn('remToggle', i.notify ? 'On' : 'Off', 'chip' + (i.notify ? ' on' : ''), `${t}|${i.id}`)}</li>`).join('')}</ul>`).join('') + '<p class="muted small">Add or reword reminders in Edit routine.</p>');
}
async function showNote(body) {
    toast(body);
    if (!('Notification' in window) || Notification.permission !== 'granted')
        return;
    try {
        const reg = await navigator.serviceWorker?.getRegistration();
        if (reg)
            await reg.showNotification('LIFEOS', { body, icon: 'icon-192.png', tag: body });
        else
            new Notification('LIFEOS', { body });
    }
    catch { }
}
/** Fires reminders that became due in the last 5 minutes, once each. */
function checkReminders(now = new Date()) {
    if (!S.notify)
        return;
    const k = dkey(now);
    const m = now.getHours() * 60 + now.getMinutes();
    let changed = false;
    for (const i of S.routines[dayType(k)]) {
        const late = m - mins(i.start);
        const key = `${k}|${i.id}`;
        if (i.notify && i.msg && late >= 0 && late < 5 && !S.sent[key]) {
            S.sent = Object.fromEntries(Object.entries(S.sent).filter(([x]) => x.startsWith(k)));
            S.sent[key] = true;
            changed = true;
            showNote(i.msg);
        }
    }
    if (changed)
        save();
}
function buildICS() {
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//LIFEOS//EN'];
    const q = (s) => s.replace(/\\/g, '\\\\').replace(/[,;]/g, c => '\\' + c).replace(/\n/g, ' ');
    for (const [type, days] of [['weekday', 'MO,TU,WE,TH,FR'], ['saturday', 'SA'], ['sunday', 'SU']]) {
        let first = dkey();
        while (calType(first) !== type)
            first = addDays(first, 1);
        for (const i of sorted(type).filter(x => x.notify && x.msg))
            lines.push('BEGIN:VEVENT', `UID:${type}-${i.id}@lifeos`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`, `DTSTART:${first.replace(/-/g, '')}T${i.start.replace(':', '')}00`, 'DURATION:PT5M', `RRULE:FREQ=WEEKLY;BYDAY=${days}`, `SUMMARY:${q(i.msg)}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${q(i.msg)}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT');
    }
    return [...lines, 'END:VCALENDAR'].join('\r\n');
}
function download(name, text, type) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function openBackup() {
    modal('Backup and restore', `<label class="field"><span>Backup text. Copy it somewhere safe, or paste a backup here to restore.</span><textarea id="f_backup" name="backup" rows="7">${esc(JSON.stringify(S))}</textarea></label>${btn('copyBackup', 'Copy', 'ghost')}${PREVIEW ? '' : btn('saveBackup', 'Download file', 'ghost')}<p class="muted small">Restoring replaces current habits, routines and history.</p>`, d => {
        try {
            const v = JSON.parse(d.backup);
            if (v.v !== 1 || !Array.isArray(v.habits) || !v.routines?.weekday || !v.log || !v.plans)
                throw 0;
            S = migrate(Object.assign(freshState(), v));
            save();
            closeModal();
            render();
            toast('Backup restored.');
        }
        catch {
            toast('That text is not a LIFEOS backup.');
        }
    }, 'Restore from this text');
}


// ---- running: GPS tracking and route map ----
// Active run: S.run. Saved runs: S.runs. A point is [lat, lon, segment]; a new segment starts after a pause or lost signal.
let runWatch = null, runPos = null, runFixAt = 0, runAcc = 0, runLock = null, runZoom = 0, runView = '';
const metres = (a, b) => { const r = Math.PI / 180, x = Math.sin((b[0] - a[0]) * r / 2), y = Math.sin((b[1] - a[1]) * r / 2); return 12742000 * Math.asin(Math.sqrt(x * x + Math.cos(a[0] * r) * Math.cos(b[0] * r) * y * y)); };
const runMs = (r) => !r ? 0 : r.ms + (r.since ? Date.now() - r.since : 0);
const km = (m) => (m / 1000).toFixed(2);
const pace = (ms, m) => { if (m < 50 || !ms)
    return '–'; const s = Math.round(ms / m); return `${Math.floor(s / 60)}:${pad(s % 60)}`; };
/** Street map tiles (OpenStreetMap) with the route drawn on top. The route still shows when tiles cannot load. */
function runMap(pts, here, zoom = 0) {
    const all = pts.length ? pts : here ? [here] : [];
    if (!all.length)
        return '<div class="empty">The map appears when GPS finds you.</div>';
    const W = 360, H = 300, merc = (p) => { const s = Math.sin(p[0] * Math.PI / 180); return [(p[1] + 180) / 360, .5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)]; };
    const xy = all.map(merc), xs = xy.map(p => p[0]), ys = xy.map(p => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const fit = Math.floor(Math.log2(Math.min((W - 50) / (256 * (x1 - x0 || 1e-9)), (H - 50) / (256 * (y1 - y0 || 1e-9)))));
    const z = Math.max(2, Math.min(19, Math.min(17, fit) + zoom)), size = 256 * 2 ** z;
    // When zoomed in, centre on the runner; otherwise on the whole route.
    const mid = zoom > 0 ? merc(here || all[all.length - 1]) : [(x0 + x1) / 2, (y0 + y1) / 2];
    const left = mid[0] * size - W / 2, top = mid[1] * size - H / 2;
    const at = (p) => { const [x, y] = merc(p); return `${(x * size - left).toFixed(1)},${(y * size - top).toFixed(1)}`; };
    let tiles = '';
    for (let x = Math.floor(left / 256); x * 256 < left + W; x++)
        for (let y = Math.floor(top / 256); y * 256 < top + H; y++)
            if (x >= 0 && y >= 0 && x < 2 ** z && y < 2 ** z)
                tiles += `<image href="https://tile.openstreetmap.org/${z}/${x}/${y}.png" x="${x * 256 - left}" y="${y * 256 - top}" width="256" height="256"/>`;
    const segs = {};
    pts.forEach(p => (segs[p[2]] ||= []).push(at(p)));
    const dot = (p, cls) => { const [x, y] = at(p).split(','); return `<circle class="${cls}" cx="${x}" cy="${y}" r="6"/>`; };
    return `<svg class="map" viewBox="0 0 ${W} ${H}" role="img" aria-label="Map of your route">${tiles}${Object.values(segs).map(l => `<polyline class="route" points="${l.join(' ')}"/>`).join('')}${pts.length ? dot(pts[0], 'start') : ''}${here || pts.length ? dot(here || pts[pts.length - 1], 'end') : ''}</svg><a class="muted small" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a>`;
}
const gpsText = () => !S.run?.since ? 'Paused' : !runFixAt || Date.now() - runFixAt > 15000 ? 'Searching for GPS…' : runAcc > 30 ? `Weak GPS (±${Math.round(runAcc)} m). Move to open sky.` : `GPS good (±${Math.round(runAcc)} m)`;
function runLive() {
    const r = S.run;
    if (!r || !$('#rkm'))
        return;
    $('#rkm').textContent = km(r.dist);
    $('#rclock').textContent = clockStr(Math.floor(runMs(r) / 1000));
    $('#rpace').textContent = pace(runMs(r), r.dist);
    $('#rgps').textContent = gpsText();
}
function drawRunMap() { const m = $('#rmap'); if (m && S.run)
    m.innerHTML = runMap(S.run.pts, runPos, runZoom); }
function onFix(g) {
    const r = S.run;
    if (!r?.since)
        return;
    const c = g.coords, now = Date.now(), lost = runFixAt && now - runFixAt > 30000;
    runFixAt = now;
    runAcc = c.accuracy;
    if (c.accuracy > 30)
        return runLive();
    runPos = [+c.latitude.toFixed(5), +c.longitude.toFixed(5)];
    if (lost && r.last) {
        r.seg++;
        r.last = null;
    }
    const d = r.last ? metres(r.last, runPos) : 0, secs = r.last ? (now - r.last[2]) / 1000 : 0;
    // Ignore GPS jitter while standing still, and impossible jumps.
    if (!r.last || (d >= Math.max(5, c.accuracy / 2) && d / Math.max(secs, 1) < 12)) {
        r.dist += d;
        r.last = [...runPos, now];
        r.pts.push([...runPos, r.seg]);
        while (r.dist >= (r.splits.length + 1) * 1000)
            r.splits.push(runMs(r) - r.splits.reduce((a, b) => a + b, 0));
        save();
        drawRunMap();
    }
    runLive();
}
function onFixError(e) {
    if (e.code !== 1)
        return runLive();
    pauseRun();
    save();
    render();
    toast('Location is blocked. Allow it for this site in your browser settings, then tap Resume.');
}
async function keepAwake() { try {
    if (S.run?.since && !document.hidden)
        runLock = await navigator.wakeLock?.request('screen');
}
catch { } }
function watchRun() {
    runFixAt = 0;
    runWatch = navigator.geolocation.watchPosition(onFix, onFixError, { enableHighAccuracy: true, maximumAge: 0, timeout: 20000 });
    keepAwake();
}
function stopWatch() {
    if (runWatch !== null)
        navigator.geolocation.clearWatch(runWatch);
    runWatch = null;
    runLock?.release().catch(() => { });
    runLock = null;
}
function startRun() {
    if (!navigator.geolocation)
        return toast('This device cannot share its location.');
    if (!S.run) {
        S.run = { start: Date.now(), ms: 0, dist: 0, pts: [], splits: [], seg: 0, last: null };
        runPos = null;
        runZoom = 0;
    }
    S.run.since = Date.now();
    S.run.last = null;
    if (S.run.pts.length)
        S.run.seg++;
    watchRun();
}
function pauseRun() {
    if (S.run?.since) {
        S.run.ms += Date.now() - S.run.since;
        delete S.run.since;
    }
    stopWatch();
}
function finishRun() {
    pauseRun();
    const r = S.run;
    if (r.dist < 20) {
        confirmBox('Discard run?', 'Less than 20 m was recorded, so there is nothing to save.', 'Discard', () => { S.run = null; save(); render(); });
        return;
    }
    // Keep points about 10 m apart so saved runs stay small.
    let kept;
    const pts = r.pts.filter((p, i) => { const keep = !kept || p[2] !== kept[2] || metres(kept, p) >= 10 || i === r.pts.length - 1 || r.pts[i + 1][2] !== p[2]; if (keep)
        kept = p; return keep; });
    S.runs.unshift({ id: uid(), start: r.start, ms: r.ms, dist: Math.round(r.dist), pts, splits: r.splits });
    S.run = null;
    toast('Run saved.');
}
function addRun() {
    modal('Add a run by hand', field('date', 'Date', dkey(), 'date', `max="${dkey()}"`) + field('km', 'Distance (km)', '', 'number', 'min="0" step="0.01" inputmode="decimal"') + field('min', 'Time (minutes)', '', 'number', 'min="0" step="0.1" inputmode="decimal"'), f => {
        if (!f.date || !(+f.km > 0) || !(+f.min > 0))
            return toast('Enter date, distance and time.');
        S.runs.push({ id: uid(), start: parseKey(f.date).getTime(), ms: +f.min * 60000, dist: Math.round(+f.km * 1000), pts: [], splits: [] });
        S.runs.sort((a, b) => b.start - a.start);
        save();
        closeModal();
        render();
    });
}
const runDay = (r) => dkey(new Date(r.start));
const sumDist = (list) => list.reduce((a, r) => a + r.dist, 0);
function runCard() {
    const week = S.runs.filter(r => weekStart(runDay(r)) === weekStart(dkey()));
    return `<section class="card glow"><header class="row"><h2>Running</h2><span class="muted">${week.length} run${week.length === 1 ? '' : 's'} · ${km(sumDist(week))} km this week</span></header><a class="primary runlink" href="#run">${S.run ? 'Return to current run' : 'Open run tracker'}</a></section>`;
}
function pageRun() {
    const r = S.run;
    const week = S.runs.filter(x => weekStart(runDay(x)) === weekStart(dkey()));
    const weeks = Array.from({ length: 6 }, (_, i) => { const a = addDays(weekStart(dkey()), -7 * (5 - i)); return { label: fmtDate(a), value: sumDist(S.runs.filter(x => weekStart(runDay(x)) === a)) / 1000 }; });
    const max = Math.max(1, ...weeks.map(w => w.value));
    const seen = S.runs.find(x => x.id === runView);
    return `
  <header class="title"><h1>Run</h1><a class="ghost" href="#workout">Back</a></header>
  <section class="card glow"><div class="stats"><div class="stat"><b id="rkm">${km(r?.dist || 0)}</b><span>km</span></div><div class="stat"><b id="rclock">${clockStr(Math.floor(runMs(r) / 1000))}</b><span>time</span></div><div class="stat"><b id="rpace">${pace(runMs(r), r?.dist || 0)}</b><span>min per km</span></div></div>
  ${r ? `<p class="muted small" id="rgps" role="status">${gpsText()}</p><div id="rmap">${runMap(r.pts, runPos, runZoom)}</div>
  <div class="row">${btn('runZoom', 'Zoom out', 'chip', '-1')}${btn('runZoom', 'Whole route', 'chip', '0')}${btn('runZoom', 'Zoom in', 'chip', '1')}</div>
  ${r.since ? btn('runPause', 'Pause', 'primary') : btn('runStart', 'Resume', 'primary')}${btn('runFinish', 'Finish and save', 'ghost')}${btn('runDiscard', 'Discard', 'ghost danger')}` : btn('runStart', 'Start run', 'primary')}</section>
  <p class="notice">Keep LIFEOS open with the screen on while you run. Locking the phone or switching apps can stop GPS. Run somewhere safe and watch the road, not the screen.</p>
  <section class="card"><h2>Totals</h2><div class="stats">${stat(S.runs.length, 'Runs')}${stat(km(sumDist(S.runs)), 'Total km')}${stat(km(Math.max(0, ...S.runs.map(x => x.dist))), 'Longest km')}${stat(week.length, 'Runs this week')}${stat(km(sumDist(week)), 'km this week')}</div></section>
  <section class="card"><h2>Weekly distance (km)</h2>${bars(weeks.map(w => ({ ...w, max, text: w.value.toFixed(1) })))}</section>
  ${seen ? `<section class="card"><header class="row"><h2>${fmtDate(runDay(seen))} · ${km(seen.dist)} km</h2>${btn('runShow', 'Close', 'chip', '')}</header>${seen.pts.length ? runMap(seen.pts) : '<p class="muted">Added by hand, so there is no map.</p>'}${seen.splits.length ? `<ul class="list">${seen.splits.map((ms, i) => `<li><div><b>Km ${i + 1}</b></div><span>${pace(ms, 1000)} min</span></li>`).join('')}</ul>` : ''}${btn('runDelete', 'Delete this run', 'ghost danger', seen.id)}</section>` : ''}
  <section class="card"><h2>History</h2>${S.runs.length ? `<ul class="list">${S.runs.slice(0, 30).map(x => `<li><div><b>${km(x.dist)} km</b><span>${fmtDate(runDay(x), { weekday: 'short', day: 'numeric', month: 'short' })} · ${clockStr(Math.floor(x.ms / 1000))} · ${pace(x.ms, x.dist)} /km</span></div>${btn('runShow', 'View', 'chip', x.id)}</li>`).join('')}</ul>` : '<div class="empty">Saved runs appear here.</div>'}${btn('runAdd', icon('plus') + 'Add a run by hand', 'ghost')}</section>`;
}

// Day chat: simple typed commands that run on the device (not an AI).
const chatLog = [];
function setHoliday(k, holiday) {
    const before = S.routines[dayType(k)];
    const done = S.routineDone[k] || {};
    const ticked = new Set(before.filter(i => done[i.id]).map(i => i.title));
    if (holiday && calType(k) !== 'sunday')
        S.override[k] = 'sunday';
    else
        delete S.override[k];
    // Keep ticks for activities that exist in both routines.
    for (const i of S.routines[dayType(k)])
        if (ticked.has(i.title))
            (S.routineDone[k] ||= {})[i.id] = true;
}
function runCommand(input) {
    const t = input.toLowerCase().replace(/’/g, "'");
    if (/yesterday|next week|monday|tuesday|wednesday|thursday|friday|saturday|sunday/.test(t) && !/today|tomorrow/.test(t))
        return 'I can only change today or tomorrow. Try "tomorrow is holiday".';
    const tomorrow = /tomorrow|tmrw/.test(t);
    const k = tomorrow ? addDays(dkey(), 1) : dkey();
    const when = tomorrow ? 'Tomorrow' : 'Today';
    const usual = { weekday: 'school day', saturday: 'Saturday', sunday: 'Sunday holiday' }[calType(k)];
    const asking = /\?\s*$|^\s*(is|what|which)\b/.test(t);
    const notHoliday = /\b(not|isn't|no)\s+(a\s+)?(holiday|chh?utti)/.test(t);
    const holiday = !notHoliday && /holiday|chh?utti|no school|school (is )?(closed|off|cancelled)/.test(t);
    const normal = notHoliday || /normal|usual|school|working day|cancel|undo/.test(t);
    if (asking)
        return `${when} is following the ${S.override[k] ? 'holiday (Sunday)' : usual} routine.`;
    if (holiday) {
        if (calType(k) === 'sunday')
            return `${when} is Sunday, so the holiday routine is already on.`;
        setHoliday(k, true);
        return `Done. ${when} is a holiday: Sunday routine, reminders and optional light workout. A skipped workout will not count against you.`;
    }
    if (normal) {
        setHoliday(k, false);
        return `Done. ${when} is back to the normal ${usual} routine.`;
    }
    return 'Try "today is holiday", "normal day" or "tomorrow is holiday".';
}
function openChat() {
    modal('Day chat', `<div class="msgs" aria-live="polite">${[{ me: false, text: 'Is today a holiday or a normal day?' }, ...chatLog].slice(-8).map(m => `<p class="msg${m.me ? ' me' : ''}">${esc(m.text)}</p>`).join('')}</div>
  <div class="chips">${['Today is holiday', 'Normal day', 'Tomorrow is holiday'].map(c => btn('say', c, 'chip', c)).join('')}</div>
  ${field('say', 'Type a command', '', 'text', 'autocomplete="off"')}`, d => say(d.say), 'Send');
}
function say(text) {
    if (!text.trim())
        return;
    chatLog.push({ me: true, text: text.trim() }, { me: false, text: runCommand(text) });
    ui.dayView = '';
    ui.wday = -1;
    save();
    render();
    openChat();
}


const PAGES = { home: pageHome, habits: pageHabits, workout: pageWorkout, healthmax: pageHealthmax, music: pageMusic, run: pageRun };
const route = () => PAGES[location.hash.slice(1)] ? location.hash.slice(1) : 'home';
let lastRoute = '', shownDay = '', shownNext = 0, shownGreet = '';
function render() {
    const r = route();
    const main = $('#app');
    const y = window.scrollY;
    const open = [...main.querySelectorAll('details[open]')].map(d => d.dataset.keep);
    document.body.dataset.theme = S.theme;
    document.body.dataset.page = r;
    main.classList.toggle('enter', r !== lastRoute);
    main.innerHTML = (storageOK ? '' : '<p class="notice">This browser is blocking storage, so changes will be lost on close. Leave private mode or allow site data.</p>') + PAGES[r]();
    open.forEach(id => main.querySelector(`details[data-keep="${id}"]`)?.setAttribute('open', ''));
    document.querySelectorAll('nav a').forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + (r === 'run' ? 'workout' : r)));
    window.scrollTo(0, r === lastRoute ? y : 0);
    lastRoute = r;
    shownDay = dkey();
    shownGreet = greeting();
    shownNext = nextActivity()?.at.getTime() || 0;
    syncPlayer();
    syncProgress();
    tick();
}
function tick() {
    const now = new Date();
    if (shownDay && (dkey(now) !== shownDay || greeting() !== shownGreet || (nextActivity()?.at.getTime() || 0) !== shownNext)) {
        if ($('#modal').hidden) {
            ui.dayView = '';
            ui.habitDate = '';
            ui.wday = -1;
            return render();
        }
    }
    const c = $('#clock');
    if (c)
        c.textContent = now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }) + ' · ' + now.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', second: '2-digit' });
    const cd = $('#countdown');
    if (cd) {
        const s = Math.max(0, Math.floor((+cd.dataset.at - now.getTime()) / 1000));
        cd.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
    }
    const w = $('#wtime');
    if (w)
        w.textContent = clockStr(sessionSecs(S.sessions[dkey()]));
    if (restEnds) {
        const left = Math.max(0, Math.ceil((restEnds - Date.now()) / 1000));
        const r = $('#rtime');
        if (r)
            r.textContent = clockStr(left);
        if (!left) {
            restEnds = 0;
            beep();
            toast('Rest over. Next set.');
        }
    }
    if (S.timer.endsAt && timerLeft() <= 0) {
        beep();
        focusFinish(true);
        save();
        if ($('#ftime'))
            openFocus();
    }
    const f = $('#ftime');
    if (f)
        f.textContent = clockStr(timerLeft());
    runLive();
    checkReminders(now);
}
function resetToday(what) {
    const label = { habits: 'habit marks', workout: 'workout', healthmax: 'Healthmax ticks', care: 'personal care ticks' };
    confirmBox('Reset today?', `This clears today’s ${label[what]} only. Earlier days stay.`, 'Reset today', () => {
        const k = dkey();
        if (what === 'habits')
            delete S.log[k];
        if (what === 'workout') {
            delete S.sessions[k];
            if (markOf(k, 'workout') === 'done')
                setMark(k, 'workout');
        }
        if (what === 'healthmax') {
            delete S.hm[k];
            syncHabit(k, 'healthmax', false);
        }
        if (what === 'care') {
            delete S.care[k];
            syncHabit(k, 'amskin', false);
            syncHabit(k, 'pmskin', false);
        }
        save();
        render();
    });
}
// Every button goes through here. Return false when the action manages its own screen.
const ACTIONS = {
    closeModal: () => { closeModal(); render(); return false; },
    dayView: a => { ui.dayView = a; }, toggleItem,
    editRoutine: a => { editRoutine(a); return false; }, editItem: a => { editItem(a); return false; },
    delItem: a => { const [t, id] = a.split('|'); const i = S.routines[t].find(x => x.id === id); confirmBox('Delete activity?', i.title, 'Delete', () => { S.routines[t] = S.routines[t].filter(x => x.id !== id); save(); render(); editRoutine(t); }); return false; },
    mark: a => { const [id, m] = a.split('|'); setHabit(id, m); },
    hdate: a => { if (!a)
        return false; ui.habitDate = a === dkey() ? '' : a; ui.month = a.slice(0, 7); },
    month: a => { ui.month = a; }, graph: a => { ui.graph = a; }, manage: () => { ui.manage = !ui.manage; },
    editHabit: a => { editHabit(a); return false; },
    delHabit: a => { const h = S.habits.find(x => x.id === a); confirmBox('Delete habit?', `“${h.name}” stops appearing from today. Past records stay.`, 'Delete', () => { h.deletedOn = dkey(); save(); render(); }); return false; },
    resetStreak: () => { confirmBox('Restart streak?', 'The current streak counts again from today. History and longest streak stay.', 'Restart', () => { S.streakFrom = dkey(); save(); render(); }); return false; },
    resetToday: a => { resetToday(a); return false; },
    wsel: a => { ui.wday = +a; },
    exCheck: a => { const s = session(); if (s.completedAt) {
        toast('Already recorded. Reset today’s workout to change it.');
        return;
    } s.checked[a] = !s.checked[a]; if (!s.startedAt && !s.elapsed)
        s.startedAt = Date.now(); },
    wtimer: () => { const s = session(); if (s.completedAt)
        return; if (s.startedAt) {
        s.elapsed += Date.now() - s.startedAt;
        delete s.startedAt;
    }
    else
        s.startedAt = Date.now(); },
    rest: a => { restEnds = +a ? Date.now() + +a * 1000 : 0; const r = $('#rtime'); if (r)
        r.textContent = clockStr(+a); toast(+a ? `Resting ${a} seconds.` : 'Rest timer stopped.'); return false; },
    runStart: startRun, runPause: pauseRun, runFinish: finishRun,
    runDiscard: () => { confirmBox('Discard this run?', 'It will not be saved.', 'Discard', () => { pauseRun(); S.run = null; save(); render(); }); return false; },
    runZoom: a => { runZoom = +a ? Math.max(-6, Math.min(5, runZoom + +a)) : 0; drawRunMap(); return false; },
    runShow: a => { runView = a; }, runAdd: () => { addRun(); return false; },
    runDelete: a => { confirmBox('Delete run?', 'This removes it from your history.', 'Delete', () => { S.runs = S.runs.filter(x => x.id !== a); save(); render(); }); return false; },
    finish: finishWorkout, editEx: a => { editExercise(a); return false; },
    delEx: a => { const [d, id] = a.split('|'); const e = S.plans[+d].find(x => x.id === id); confirmBox('Remove exercise?', e.name, 'Remove', () => { S.plans[+d] = S.plans[+d].filter(x => x.id !== id); save(); render(); }); return false; },
    hm: toggleHm, hmSkip: skipHm, care: toggleCare,
    toggle: () => { togglePlay(); return false; }, next: () => { step(1); return false; }, prev: () => { step(-1); return false; },
    shuffle: () => { S.shuffle = !S.shuffle; }, repeat: () => { S.repeat = S.repeat === 'off' ? 'all' : S.repeat === 'all' ? 'one' : 'off'; },
    mtab: a => { ui.musicTab = a; if (a === 'lists' && !ui.playlist)
        ui.playlist = S.playlists[0]?.id || ''; }, plsel: a => { ui.playlist = a; },
    song: a => { playTrack(a, visible().map(t => t.id)); return false; },
    fav: a => { S.favs = S.favs.includes(a) ? S.favs.filter(x => x !== a) : [a, ...S.favs]; },
    songMenu: a => { songMenu(a); return false; },
    plnew: a => { modal('New playlist', field('name', 'Playlist name'), d => { if (!d.name.trim())
        return toast('Name the playlist.'); const p = { id: uid(), name: d.name.trim(), songs: a ? [a] : [] }; S.playlists.push(p); ui.playlist = p.id; save(); closeModal(); render(); }, 'Create'); return false; },
    pladd: a => { const [p, id] = a.split('|'); const l = S.playlists.find(x => x.id === p); l.songs = l.songs.includes(id) ? l.songs.filter(x => x !== id) : [...l.songs, id]; save(); songMenu(id); return false; },
    plremove: a => { const l = S.playlists.find(x => x.id === ui.playlist); l.songs = l.songs.filter(x => x !== a); closeModal(); },
    pldel: a => { confirmBox('Delete playlist?', 'The songs stay in your library.', 'Delete', () => { S.playlists = S.playlists.filter(x => x.id !== a); ui.playlist = ''; save(); render(); }); return false; },
    songDel: a => { confirmBox('Delete song?', 'This removes the app’s copy. Your original file is not touched.', 'Delete', () => deleteSong(a)); return false; },
    openChat: () => { openChat(); return false; }, say: a => { say(a); return false; },
    openFocus: () => { openFocus(); return false; }, ftype: a => { if (S.timer.endsAt) {
        toast('Pause or finish the session first.');
        return false;
    } S.timer.type = a; save(); openFocus(); return false; },
    fmins: a => { if (S.timer.endsAt || S.timer.left < S.timer.mins * 60) {
        toast('Finish the current session first.');
        return false;
    } S.timer.mins = +a; S.timer.left = +a * 60; save(); openFocus(); return false; },
    fstart: () => { focusToggle(); save(); openFocus(); tick(); return false; }, fstop: () => { focusFinish(); save(); openFocus(); return false; },
    openReport: () => { ui.report = ''; openReport(); return false; }, rweek: a => { ui.report = a; openReport(); return false; },
    openSettings: () => { openSettings(); return false; },
    notify: () => { (async () => { if (!S.notify) {
        const p = 'Notification' in window ? await Notification.requestPermission().catch(() => 'denied') : 'unsupported';
        S.notify = true;
        toast(p === 'granted' ? 'Reminders on.' : 'Reminders will show inside the app only.');
    }
    else {
        S.notify = false;
        toast('Reminders off.');
    } save(); openSettings(); })(); return false; },
    testNote: () => { showNote(`GOOD MORNING, ${S.name}! Time to start your day.`); return false; },
    reminderList: () => { reminderList(); return false; },
    remToggle: a => { const [t, id] = a.split('|'); const i = S.routines[t].find(x => x.id === id); i.notify = !i.notify; save(); reminderList(); return false; },
    ics: () => { download('lifeos-reminders.ics', buildICS(), 'text/calendar'); return false; },
    backup: () => { openBackup(); return false; },
    copyBackup: () => { const t = $('#f_backup'); navigator.clipboard?.writeText(t.value).then(() => toast('Copied.'), () => { t.select(); toast('Select all and copy.'); }); return false; },
    saveBackup: () => { download(`lifeos-backup-${dkey()}.json`, JSON.stringify(S), 'application/json'); return false; },
};
document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (!b)
        return;
    e.preventDefault();
    if (ACTIONS[b.dataset.act](b.dataset.arg) !== false) {
        save();
        render();
    }
});
document.addEventListener('submit', e => { e.preventDefault(); modalSubmit?.(Object.fromEntries(new FormData(e.target))); });
document.addEventListener('change', e => { const t = e.target; if (t.id === 'files' && t.files.length)
    importFiles(t.files); if (t.id === 'volume' || t.id === 'seek') {
    save();
    t.blur();
} });
document.addEventListener('input', e => {
    const t = e.target;
    if (t.id === 'seek') {
        if (current)
            audio.currentTime = +t.value;
        t.style.setProperty('--p', +t.value / +t.max * 100 + '%');
    }
    if (t.id === 'volume') {
        S.volume = audio.volume = +t.value;
        t.style.setProperty('--p', +t.value * 100 + '%');
    }
    if (t.id === 'search') {
        ui.search = t.value;
        $('#songs').innerHTML = songList(visible());
    }
});
document.addEventListener('pointerdown', chartPointer);
document.addEventListener('pointermove', chartPointer);
window.addEventListener('hashchange', () => { closeModal(); render(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) {
    tick();
    keepAwake();
} });
(async () => {
    await loadState();
    await loadTracks();
    // The app was closed during a run: pause it at the last recorded point.
    if (S.run?.since) {
        S.run.ms += Math.max(0, (S.run.last?.[2] || S.run.since) - S.run.since);
        delete S.run.since;
    }
    $('nav').innerHTML = [['home', 'Home'], ['habits', 'Habits'], ['workout', 'Workout'], ['healthmax', 'Healthmax'], ['music', 'Music']].map(([r, l]) => `<a href="#${r}">${icon(r)}<span>${l}</span></a>`).join('');
    save();
    render();
    setInterval(tick, 1000);
    if (!PREVIEW && 'serviceWorker' in navigator)
        navigator.serviceWorker.register('sw.js').catch(() => { });
})();
