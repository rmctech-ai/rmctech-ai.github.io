/* 10-day CCP final review (Dec 1–10) + rehearsal (Dec 11–14) + exam day (Dec 15).
   One checklist shared by every hub page: the full plan lives on review10.html, and a "Today" bar sits at the top of
   Home, CCP Path, Exam Simulator and Drill. Ticks are saved in this browser (localStorage). Mock and practice exams are
   ticked automatically when the simulator records the attempt. */
window.REVIEW10 = (function () {
  const KEY = 'rmc-review10-v1', UI = 'rmc-review10-ui';
  const OFFICIAL = 'https://training.resources.awscloud.com/associate-certification-articles/updated-cloud-practitioner-exam-prep-course';
  const FG = 'https://rmctech-ai.github.io/aws-city-map/field-guide/';
  const RV = 'https://rmctech-ai.github.io/aws-city-map/reviewer/';
  const DOMS = { concepts: 'Cloud Concepts', security: 'Security & Compliance', tech: 'Cloud Technology & Services', billing: 'Billing, Pricing & Support' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // task helpers: id, text, minutes, link (href or 'review'), page tag (which reviewer it lives in), auto-detect rule
  const T = (id, t, min, href, page, auto) => ({ id, t, min, href, page, auto });
  const mistakes = d => T(d + '-mis', 'Clear every due card in My Mistakes', 20, 'review', 'home');
  const path = (d, mods, label) => T(d + '-path', `CCP Study Path modules ${label}: read, then tick the "I can…" checks`, 90, 'ccp.html#m' + mods, 'path');
  const fg = d => T(d + '-fg', 'Service Field Guide: today\'s services, then "Quiz me"', 0, FG, 'fg');
  const dom = (d, k) => T(d + '-dom', `Domain practice: ${DOMS[k]} (20 Q), read every explanation`, 45, 'exam.html#domain=' + k, 'exam', { label: 'Domain: ' + DOMS[k] });
  const drill = d => T(d + '-drill', '"Which service?" Drill: 1–2 rounds', 15, 'drill.html', 'drill', { drill: true });
  const note = d => T(d + '-note', 'Write the 3 things I keep mixing up (in the day\'s notes box on the 10-day plan)', 10, null, 'plan');
  const hook = d => T(d + '-hook', 'Visual Reviewer: today\'s memory hook cards. Cover the answers, say each trigger out loud', 20, RV + '#day-' + d.slice(1), 'reviewer');
  const routine = (d, mods, label, k) => [mistakes(d), path(d, mods, label), hook(d), fg(d), dom(d, k), drill(d), note(d)];

  const DAYS = [
    { n: 1, date: '2026-12-01', tip: 'Today is a map, not a grade. A low score now just shows us where to dig.', rev: [], hooks: [], title: 'Baseline', dom: 'all', focus: 'Find out where you stand. The score doesn\'t matter today; the wrong answers do.',
      topics: ['Take Mock 1 timed, like the real exam', 'Every miss goes into My Mistakes automatically'],
      tasks: [T('d1-mock', 'Mock Exam 1, timed (65 Q / 90 min)', 90, 'exam.html#mock=1', 'exam', { label: 'Mock exam 1' }),
        T('d1-rev', 'Review every wrong answer: why the right one is right, why mine was wrong', 45, 'exam.html', 'exam'),
        T('d1-weak', 'Write down my weakest domain from the result screen', 5, null, 'plan'), note('d1')] },
    { n: 2, date: '2026-12-02', tip: 'Domain 1 is the friendliest 24% of the exam. Know the 6 pillars and the 7 Rs cold and those points are yours.', rev: ['concepts', 'design', 'best', 'migrate'], hooks: ['adv', 'econ', 'qual', 'scale', 'models', 'wa', 'caf', '7r'], title: 'Domain 1 · Cloud Concepts (24%)', dom: 'concepts', focus: 'Benefits and economics of cloud, scaling, Well-Architected, CAF and migration.',
      topics: ['Six advantages of cloud', 'CapEx vs OpEx, TCO', 'Elasticity vs scalability, vertical vs horizontal', 'IaaS / PaaS / SaaS', 'Well-Architected 6 pillars', 'AWS CAF perspectives', '7 Rs of migration'],
      tasks: routine('d2', '01', '01, 03, 04', 'concepts') },
    { n: 3, date: '2026-12-03', tip: 'Security is 30%, the biggest domain. For every question, first ask: is this AWS\'s job or mine?', rev: ['shared', 'iam'], hooks: ['srm', 'iam', 'iam2'], title: 'Domain 2 · Security part 1 (30%)', dom: 'security', focus: 'Who is responsible for what, and how access works.',
      topics: ['Shared responsibility (who patches what)', 'IAM users, groups, roles, policies', 'MFA and root user best practices', 'IAM Identity Center', 'Organizations + SCPs'],
      tasks: routine('d3', '05', '05–06', 'security') },
    { n: 4, date: '2026-12-04', tip: 'Learn the services by their verb: GuardDuty detects, Inspector scans, Macie finds personal data, Detective investigates, Security Hub collects.', rev: ['security', 'monitoring'], hooks: ['detect', 'protect', 'crypt', 'logs'], title: 'Domain 2 · Security part 2', dom: 'security', focus: 'The security services and compliance tools.',
      topics: ['GuardDuty vs Inspector vs Macie vs Detective', 'Security Hub', 'Shield vs WAF', 'KMS vs CloudHSM vs Secrets Manager', 'CloudTrail vs Config', 'Artifact'],
      tasks: routine('d4', '07', '07–08', 'security') },
    { n: 5, date: '2026-12-05', tip: 'Picture a country: Regions are cities, AZs are districts, edge locations are corner stores near customers.', rev: ['global', 'ec2', 'elb', 'containers', 'storage'], hooks: ['global', 'compute', 'ec2types', 'elb', 'storage', 's3'], title: 'Domain 3 · Tech part 1 (34%)', dom: 'tech', focus: 'Global infrastructure, compute and storage.',
      topics: ['Regions, AZs, edge locations', 'EC2 and instance families', 'Lambda, ECS/Fargate, Elastic Beanstalk', 'Load balancing and Auto Scaling', 'S3 storage classes', 'EBS vs EFS vs S3'],
      tasks: routine('d5', '02', '02, 09, 10', 'tech') },
    { n: 6, date: '2026-12-06', tip: 'Draw the VPC from memory once today. If you can draw it, you can answer it.', rev: ['databases', 'network', 'route53'], hooks: ['db', 'net', 'connect', 'edge'], title: 'Domain 3 · Tech part 2', dom: 'tech', focus: 'Databases and networking. Sunday: also reread the whole week\'s notes.',
      topics: ['RDS vs Aurora vs DynamoDB', 'Redshift, ElastiCache', 'VPC basics', 'Route 53, CloudFront, Global Accelerator', 'Direct Connect vs Site-to-Site VPN'],
      tasks: routine('d6', '11', '11–12', 'tech').concat(T('d6-week', 'Sunday: reread every note from Days 1–6', 15, null, 'plan')) },
    { n: 7, date: '2026-12-07', tip: 'Many services today. Don\'t memorize details: memorize one trigger phrase per service.', rev: ['serverless', 'data', 'migrate', 'monitoring', 'cicd', 'dr'], hooks: ['integ', 'analytics', 'ai', 'mgmt', 'migtools', 'dr', 'enduser'], title: 'Domain 3 · Tech part 3', dom: 'tech', focus: 'Integration, analytics, AI/ML, management and developer tools.',
      topics: ['SQS vs SNS vs EventBridge', 'Athena, Glue, Kinesis, QuickSight', 'Bedrock, SageMaker, Rekognition, Comprehend, Textract', 'CloudFormation, CloudWatch, Systems Manager', 'DMS, Snow family'],
      tasks: routine('d7', '13', '13–15', 'tech') },
    { n: 8, date: '2026-12-08', tip: 'Billing is only 12%, but the questions are easy points: match the scenario to the pricing model or the tool.', rev: ['billing'], hooks: ['price', 'costtools', 'billing', 'support'], title: 'Domain 4 · Billing & Support (12%)', dom: 'billing', focus: 'Pricing models, cost tools and support plans.',
      topics: ['On-Demand vs Reserved vs Savings Plans vs Spot', 'Budgets vs Cost Explorer vs Pricing Calculator', 'Consolidated billing', 'Trusted Advisor', 'The four support plans'],
      tasks: routine('d8', '16', '16–17', 'billing') },
    { n: 9, date: '2026-12-09', tip: 'Treat this like the real thing: one sitting, phone away, no notes.', rev: [], hooks: [], title: 'Mock Exam 2', dom: 'all', focus: 'A full timed run, then a slow review.',
      topics: ['65 questions, 90 minutes, no notes', 'Spend the rest of the session on the wrong answers'],
      tasks: [mistakes('d9'), T('d9-mock', 'Mock Exam 2, timed (65 Q / 90 min)', 90, 'exam.html#mock=2', 'exam', { label: 'Mock exam 2' }),
        T('d9-rev', 'Review every wrong answer: why the right one is right, why mine was wrong', 60, 'exam.html', 'exam'), note('d9')] },
    { n: 10, date: '2026-12-10', tip: 'Fix, don\'t re-read. Spend your time only where Mocks 1 and 2 hurt.', rev: [], hooks: [], title: 'Fix weak spots + Mock 3', dom: 'all', focus: 'Redo the domain with your lowest score from Mocks 1–2, then the last mock.',
      topics: ['Which domain was lowest in Mock 1 and Mock 2?', 'Reread those Study Path modules', 'Then Mock 3'],
      tasks: [mistakes('d10'), T('d10-weak', 'Reread the Study Path modules of my weakest domain', 45, 'ccp.html', 'path'),
        T('d10-dom', 'Domain practice on my weakest domain (20 Q)', 30, 'exam.html', 'exam'),
        T('d10-mock', 'Mock Exam 3, timed (65 Q / 90 min)', 90, 'exam.html#mock=3', 'exam', { label: 'Mock exam 3' }), note('d10')] },
    { n: 11, date: '2026-12-11', tip: 'Under 70% in a domain? Swap today\'s random exam for that domain\'s practice and its hook cards.', rev: [], hooks: [], title: 'Rehearse 1', dom: 'all', rehearse: true, focus: 'Exam conditions. If Security or Technology is still under ~70%, swap the random exam for that domain.',
      topics: ['Target: 800+ on full exams', 'Official AWS question set'],
      tasks: [mistakes('d11'), T('d11-full', 'Full random practice exam (65 Q / 90 min)', 90, 'exam.html#mode=full', 'exam', { mode: 'full', sameDay: true }),
        T('d11-aws', 'Official AWS practice questions (free set)', 30, OFFICIAL, 'aws'), T('d11-rev', 'Review every wrong answer', 30, 'exam.html', 'exam')] },
    { n: 12, date: '2026-12-12', tip: 'Speed check: aim to finish with 15 minutes left for your flagged questions.', rev: [], hooks: [], title: 'Rehearse 2', dom: 'all', rehearse: true, focus: 'Same as yesterday: a fresh random exam, then the misses.',
      topics: ['Target: 800+ on full exams', 'Mistakes deck down to zero due'],
      tasks: [mistakes('d12'), T('d12-full', 'Full random practice exam (65 Q / 90 min)', 90, 'exam.html#mode=full', 'exam', { mode: 'full', sameDay: true }),
        T('d12-aws', 'Official AWS practice questions (finish the set)', 30, OFFICIAL, 'aws'), T('d12-rev', 'Review every wrong answer', 30, 'exam.html', 'exam')] },
    { n: 13, date: '2026-12-13', tip: 'Last full exam. After lunch, stop testing yourself: rest and confidence matter now.', rev: [], hooks: [], title: 'Last full exam', dom: 'all', rehearse: true, focus: 'One final full exam in the morning, then only light review.',
      topics: ['Morning: last full exam', 'Afternoon: notes + Drill only'],
      tasks: [T('d13-full', 'Morning: last full practice exam', 90, 'exam.html#mode=full', 'exam', { mode: 'full', sameDay: true }),
        T('d13-notes', 'Reread all my "mix-up" notes', 20, null, 'plan'), drill('d13'), mistakes('d13')] },
    { n: 14, date: '2026-12-14', tip: 'No new topics. Light review, ID ready, sleep early. You\'ve done the work.', rev: [], hooks: [], title: 'Light day', dom: 'all', rehearse: true, focus: 'Nothing new today. Rest is part of the plan.',
      topics: ['30 minutes of notes only', 'Logistics ready', 'Sleep early'],
      tasks: [T('d14-notes', '30 minutes: my "mix-up" notes, nothing new', 30, null, 'plan'),
        T('d14-m18', 'Read Study Path module 18: Exam Day & Final Review', 15, 'ccp.html#m18', 'path'),
        T('d14-id', 'Two original IDs ready (passport + a second ID with the same name and a signature) + Pearson VUE confirmation', 5, null, 'plan'),
        T('d14-trip', 'Travel to Echague; in daylight, walk from the ISU gate to the CCSICT Main Building, 2nd floor (CompTIA Testing Center Room)', 10, null, 'plan'),
        T('d14-sleep', 'Sleep early', 0, null, 'plan')] },
    { n: 15, date: '2026-12-15', tip: 'You prepared for this. Read slowly, and only change an answer when you find a clear reason.', rev: [], hooks: [], title: 'EXAM DAY', dom: 'all', exam: true, focus: 'Read the last line first · look for "most cost-effective", "least overhead", "managed" · eliminate two · flag and return · never leave a blank.',
      topics: ['Breakfast', 'At CCSICT by 7:30 AM', 'Exam 8:00 AM', 'Pass mark 700/1000'],
      tasks: [T('d15-go', 'At the test center by 7:30 AM (exam 8:00 AM; Pearson requires at least 15 min early)', 0, null, 'plan'), T('d15-done', 'Exam taken!', 0, null, 'plan'), T('d15-pass', 'PASSED 🎉 (then tell Claude: time to build InvoiceIQ)', 0, null, 'plan')] }
  ];

  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };
  const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const ui = () => { try { return JSON.parse(localStorage.getItem(UI) || '{}'); } catch (e) { return {}; } };
  const setUi = o => { try { localStorage.setItem(UI, JSON.stringify(Object.assign(ui(), o))); } catch (e) {} };
  const manila = t => new Date(t + 8 * 3600000).toISOString().slice(0, 10);   // Asia/Manila and Asia/Taipei are both UTC+8
  const todayStr = () => manila(Date.now());
  const history = () => { try { return JSON.parse(localStorage.getItem('ccp-sim-v1') || '{}').history || []; } catch (e) { return []; } };
  const drillPlayed = () => { try { return JSON.parse(localStorage.getItem('svc-drill-v1') || '{}'); } catch (e) { return {}; } };
  const START = Date.parse('2026-11-30T16:00:00Z');   // Dec 1, 00:00 UTC+8

  function autoDone(day, t) {
    if (!t.auto) return false; const h = history();
    if (t.auto.label) return h.some(x => x.label === t.auto.label && x.at >= START && (t.auto.label.startsWith('Mock') || manila(x.at) >= day.date));
    if (t.auto.mode) return h.some(x => x.mode === t.auto.mode && manila(x.at) === day.date);
    return false;
  }
  function isDone(s, day, t) { if (s[t.id] === false) return false; return !!s[t.id] || autoDone(day, t); }
  function dayStats(s, day) { const n = day.tasks.length, d = day.tasks.filter(t => isDone(s, day, t)).length; return { n, d, all: d === n }; }
  function todayDay() { const t = todayStr(); if (t < DAYS[0].date) return DAYS[0]; return DAYS.find(d => d.date === t) || null; }
  function totals(s) { let n = 0, d = 0; DAYS.forEach(day => { const x = dayStats(s, day); n += x.n; d += x.d; }); return { n, d, pct: Math.round(d / n * 100) }; }
  const fmtDate = d => new Date(d + 'T00:00:00+08:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'Asia/Manila' });
  const PAGE_LABEL = { home: 'HUB', path: 'STUDY PATH', exam: 'SIMULATOR', drill: 'DRILL', fg: 'FIELD GUIDE', reviewer: 'REVIEWER', aws: 'AWS SITE', plan: 'PLAN' };
  const ROOT = /^\/aws-city-map\//.test(location.pathname) ? '/' : '';
  const url = h => (!h || /^(https?:|#|\/)/.test(h)) ? h : ROOT + h;

  function taskHtml(s, day, t, here) {
    const done = isDone(s, day, t), auto = !s[t.id] && autoDone(day, t);
    const link = t.href === 'review' ? `<button class="r10-go" data-review="1">OPEN →</button>` : t.href ? `<a class="r10-go" href="${esc(url(t.href))}"${/^https?:/.test(t.href) ? ' target="_blank" rel="noopener"' : ''}>OPEN →</a>` : '';
    return `<li class="r10-t ${done ? 'done' : ''} ${here && t.page === here ? 'here' : ''}"><label><input type="checkbox" data-task="${t.id}" data-day="${day.n}" ${done ? 'checked' : ''}><span class="tx">${esc(t.t)}</span></label>
      <span class="r10-meta">${t.min ? `<i>${t.min} min</i>` : ''}<i class="pg">${PAGE_LABEL[t.page] || ''}</i>${auto ? '<i class="au" title="Ticked automatically from the simulator">AUTO ✓</i>' : ''}${link}</span></li>`;
  }
  function wire(root, rerender) {
    root.querySelectorAll('input[data-task]').forEach(cb => cb.onchange = () => { const s = load(); const day = DAYS.find(d => d.n === +cb.dataset.day); const t = day.tasks.find(x => x.id === cb.dataset.task);
      if (cb.checked) s[t.id] = true; else s[t.id] = autoDone(day, t) ? false : undefined; if (s[t.id] === undefined) delete s[t.id]; save(s); rerender(); if (window.HUB && cb.checked && dayStats(s, day).all) HUB.toast(`Day ${day.n} complete ✓`); });
    root.querySelectorAll('[data-review]').forEach(b => b.onclick = e => { e.preventDefault(); if (window.STUDY) STUDY.review(false); });
  }

  /* ---- the bar on every reviewer page ---- */
  function bar(page) {
    css(); const host = document.createElement('div'); host.id = 'r10bar'; const top = document.querySelector('header.top'); (top ? top.after(host) : document.body.prepend(host));
    const render = () => {
      const s = load(), day = todayDay(), u = ui(), open = u.open == null ? page === 'home' : u.open[page] != null ? u.open[page] : page === 'home';
      if (!day) { const after = todayStr() > DAYS[DAYS.length - 1].date; host.innerHTML = after ? `<div class="r10bar wrap"><div class="r10b-hd"><b>10-DAY REVIEW</b><span>Exam day has passed. Plan finished: ${totals(s).pct}% ✓</span><a href="review10.html">OPEN PLAN →</a></div></div>` : ''; return; }
      const st = dayStats(s, day), tt = totals(s);
      host.innerHTML = `<div class="r10bar wrap ${st.all ? 'alldone' : ''}"><div class="r10b-hd">
        <button class="r10-tog" title="Show / hide today's tasks">${open ? '▾' : '▸'}</button>
        <b>TODAY · DAY ${day.n} OF 15</b><span class="r10-ttl">${esc(day.title)}</span><span class="r10-cnt">${st.d}/${st.n} done${st.all ? ' ✓' : ''}</span>
        <div class="bar r10-mini"><i style="width:${tt.pct}%"></i></div><span class="r10-cnt">plan ${tt.pct}%</span><a href="review10.html">FULL PLAN →</a></div>
        ${open && day.tip ? `<p class="r10-tip" style="margin:0;border-radius:0">🧭 ${esc(day.tip)}</p>` : ''}${open ? `<ul class="r10-list">${day.tasks.map(t => taskHtml(s, day, t, page)).join('')}</ul>` : ''}</div>`;
      host.querySelector('.r10-tog').onclick = () => { const o = ui().open || {}; o[page] = !open; setUi({ open: o }); render(); };
      wire(host, render);
    };
    render(); window.addEventListener('storage', render); window.addEventListener('focus', render);
    API.refresh = render; return render;
  }

  /* ---- the full plan page ---- */
  function page(el) {
    css();
    const render = () => {
      const s = load(), tt = totals(s), today = todayStr(), h = history();
      const best = lbl => h.filter(x => x.label === lbl).reduce((a, x) => Math.max(a, x.score), -1);
      const fulls = h.filter(x => x.mode === 'full' && x.at >= START);
      const sc = v => v < 0 ? '<b class="mute">–</b>' : `<b style="color:${v >= 800 ? 'var(--green)' : v >= 700 ? 'var(--amber)' : 'var(--red)'}">${v}</b>`;
      const notes = s.notes || {};
      el.innerHTML = `
      <p class="kicker">AWS CLOUD PRACTITIONER · DEC 1 → DEC 15, 2026</p>
      <h1>My 10-day final review</h1>
      <p class="mute" style="max-width:860px">Ten study days, three rehearsal days, one light day, then the exam. Tick each task as you finish it; finished days are crossed out.
        Mock and practice exams tick themselves when the simulator saves your score. Today's tasks also appear at the top of the Hub, Study Path, Exam Simulator and Drill.</p>
      <div class="grid g4 r10-stats">
        <div class="card"><span>PLAN PROGRESS</span><b>${tt.d}/${tt.n}</b><div class="bar"><i style="width:${tt.pct}%"></i></div></div>
        <div class="card"><span>MOCK 1 · 2 · 3 BEST</span><b>${sc(best('Mock exam 1'))} · ${sc(best('Mock exam 2'))} · ${sc(best('Mock exam 3'))}</b><small>pass 700 · target 800+</small></div>
        <div class="card"><span>LATEST FULL EXAM</span><b>${fulls.length ? sc(fulls[fulls.length - 1].score) : sc(-1)}</b><small>${fulls.length} full exam(s) since Dec 1</small></div>
        <div class="card"><span>DAYS TO EXAM</span><b>${Math.max(0, Math.ceil((Date.parse('2026-12-15T08:00:00+08:00') - Date.now()) / 86400000))}</b><small>Dec 15, 8:00 AM · ISU Echague</small></div>
      </div>
      <div class="card r10-routine"><p class="kicker">EVERY STUDY DAY · ABOUT 3 HOURS</p>
        <ol><li><b>20 min</b> My Mistakes: clear what's due</li><li><b>90 min</b> Today's Study Path modules + Field Guide services</li><li><b>45 min</b> Domain practice in the simulator, every explanation</li><li><b>15 min</b> "Which service?" Drill</li><li><b>10 min</b> Notes: the 3 things you keep mixing up</li></ol></div>
      <div class="r10-days">${DAYS.map(day => { const st = dayStats(s, day), cls = [st.all ? 'done' : '', day.date === today ? 'today' : '', day.date < today && !st.all ? 'late' : '', day.rehearse ? 'reh' : '', day.exam ? 'exam' : ''].join(' ');
        return `<section class="card r10-day ${cls}" id="day${day.n}"><div class="r10-dh"><span class="r10-n">${day.n}</span><div><h3>${esc(day.title)}</h3><div class="mute r10-dt">${fmtDate(day.date)}${day.date === today ? ' · TODAY' : ''}${day.date < today && !st.all ? ' · CATCH UP' : ''}</div></div><span class="r10-cnt">${st.d}/${st.n}${st.all ? ' ✓' : ''}</span></div>
          <p class="r10-focus">${esc(day.focus)}</p>${day.tip ? `<p class="r10-tip">🧭 <b>Mentor:</b> ${esc(day.tip)}</p>` : ''}<div class="r10-topics">${day.topics.map(x => `<span>${esc(x)}</span>`).join('')}</div>
          <ul class="r10-list">${day.tasks.map(t => taskHtml(s, day, t, null)).join('')}</ul>
          ${day.exam ? '' : `<textarea class="r10-note" data-note="${day.n}" placeholder="Things I keep mixing up today (saved automatically)…">${esc(notes[day.n] || '')}</textarea>`}</section>`; }).join('')}</div>
      <div class="btnrow"><button class="btn gh" id="r10all">SHOW ALL MY NOTES</button><button class="btn gh" id="r10reset" style="margin-left:auto">RESET TICKS</button></div>
      <div id="r10notes"></div>`;
      wire(el, render);
      el.querySelectorAll('textarea[data-note]').forEach(ta => ta.oninput = () => { const s2 = load(); s2.notes = s2.notes || {}; s2.notes[ta.dataset.note] = ta.value; save(s2); });
      el.querySelector('#r10reset').onclick = () => { if (confirmReset()) { const s2 = load(); save({ notes: s2.notes || {} }); render(); } };
      el.querySelector('#r10all').onclick = () => { const n = load().notes || {}; el.querySelector('#r10notes').innerHTML = `<div class="card" style="margin-top:12px"><p class="kicker">ALL MY MIX-UP NOTES</p>${DAYS.filter(d => (n[d.n] || '').trim()).map(d => `<p><b>Day ${d.n} · ${esc(d.title)}</b><br>${esc(n[d.n]).replace(/\n/g, '<br>')}</p>`).join('') || '<p class="mute">No notes yet.</p>'}</div>`; };
      const td = el.querySelector('.r10-day.today'); if (td && !render.scrolled) { render.scrolled = true; setTimeout(() => td.scrollIntoView({ block: 'center' }), 50); }
    };
    // Two clicks instead of a browser dialog: the first arms the button, the second resets.
    let armed = 0; function confirmReset() { const b = el.querySelector('#r10reset'); if (Date.now() - armed < 4000) return true; armed = Date.now(); b.textContent = 'CLICK AGAIN TO RESET'; setTimeout(() => { if (b.isConnected) b.textContent = 'RESET TICKS'; }, 4000); return false; }
    render(); window.addEventListener('storage', render); window.addEventListener('focus', render);
  }

  function css() {
    if (document.getElementById('r10css')) return; const s = document.createElement('style'); s.id = 'r10css'; s.textContent = `
.r10bar{padding:10px 22px 0 !important;margin-bottom:-14px}
.r10bar>.r10b-hd,.r10bar>.r10-list{background:var(--panel);border:1.5px solid var(--blue);}
.r10b-hd{display:flex;align-items:center;gap:10px;flex-wrap:wrap;border-radius:8px;padding:8px 12px;font-size:11.5px}
.r10bar .r10-list{border-top:0;border-radius:0 0 8px 8px;margin:-4px 0 0;padding:6px 12px 8px}
.r10bar:has(.r10-list) .r10b-hd{border-radius:8px 8px 0 0}
.r10b-hd b{color:var(--blue);letter-spacing:.12em;font-size:11px} .r10b-hd a{margin-left:auto;font-weight:800;font-size:11px;text-decoration:none}
.r10-ttl{font-weight:700} .r10-cnt{color:var(--mute);font-size:11px;white-space:nowrap} .r10-mini{width:90px}
.r10-tog{border:1.5px solid var(--line);background:transparent;border-radius:4px;width:24px;height:22px;padding:0;font-size:12px;color:var(--blue)}
.r10bar.alldone>.r10b-hd,.r10bar.alldone>.r10-list{border-color:var(--green)} .r10bar.alldone .r10b-hd b{color:var(--green)}
.r10-list{list-style:none;margin:8px 0 0;padding:0}
.r10-t{display:flex;align-items:center;gap:10px;justify-content:space-between;padding:5px 4px;border-bottom:1px dashed var(--line);font-size:12.5px}
.r10-t:last-child{border-bottom:0} .r10-t label{display:flex;gap:8px;align-items:flex-start;cursor:pointer;flex:1}
.r10-t input{accent-color:var(--green);margin-top:3px;width:15px;height:15px;flex:none}
.r10-t.done .tx{text-decoration:line-through;color:var(--mute)} .r10-t.here .tx{font-weight:700}
.r10-meta{display:flex;gap:6px;align-items:center;flex:none} .r10-meta i{font-style:normal;font-size:10px;color:var(--mute);border:1px solid var(--line);border-radius:4px;padding:1px 5px}
.r10-meta i.au{color:var(--green);border-color:var(--green)} .r10-t.here .r10-meta i.pg{color:var(--blue);border-color:var(--blue)}
.r10-go{font-size:10.5px;font-weight:800;letter-spacing:.06em;color:var(--blue);text-decoration:none;border:1.5px solid var(--blue);border-radius:4px;padding:2px 7px;background:transparent}
.r10-stats .card span{display:block;font-size:10px;letter-spacing:.12em;color:var(--mute)} .r10-stats .card b{display:block;font-size:22px;color:var(--blue);margin:4px 0} .r10-stats small{color:var(--mute);font-size:11px}
.r10-routine{margin-top:14px} .r10-routine ol{margin:0;padding-left:20px;columns:2;font-size:12.5px} .r10-routine li{margin:3px 0}
.r10-days{display:grid;grid-template-columns:repeat(auto-fill,minmax(520px,1fr));gap:14px;margin-top:18px}
@media (max-width:640px){.r10-days{grid-template-columns:1fr}.r10-routine ol{columns:1}.r10-t{flex-wrap:wrap}}
.r10-day{display:flex;flex-direction:column;gap:6px}
.r10-dh{display:flex;align-items:center;gap:12px} .r10-dh h3{font-size:14px;margin:0;letter-spacing:.04em} .r10-dt{font-size:11px} .r10-dh .r10-cnt{margin-left:auto;font-weight:800}
.r10-n{display:grid;place-items:center;width:38px;height:38px;border:2px solid var(--blue);border-radius:8px;font-weight:800;font-size:16px;color:var(--blue);flex:none}
.r10-focus{margin:2px 0;font-size:12.5px} .r10-tip{margin:2px 0;font-size:12px;color:var(--ink);border-left:3px solid var(--amber);padding:2px 8px;background:color-mix(in srgb,var(--amber) 8%,transparent)} .r10-topics{display:flex;flex-wrap:wrap;gap:5px} .r10-topics span{font-size:10.5px;border:1px solid var(--line);border-radius:4px;padding:1px 6px;color:var(--mute)}
.r10-day.today{border-color:var(--blue);box-shadow:0 0 0 2px color-mix(in srgb,var(--blue) 35%,transparent)} .r10-day.today .r10-dt{color:var(--blue);font-weight:700}
.r10-day.late .r10-dt{color:var(--amber);font-weight:700} .r10-day.reh .r10-n{border-color:var(--purple);color:var(--purple)} .r10-day.exam .r10-n{border-color:var(--amber);color:var(--amber)}
.r10-day.done{border-color:var(--green)} .r10-day.done .r10-n{background:var(--green);border-color:var(--green);color:#fff}
.r10-day.done h3,.r10-day.done .r10-focus{text-decoration:line-through;color:var(--mute)} .r10-day.done .r10-cnt{color:var(--green)}
.r10-note{width:100%;min-height:54px;margin-top:6px;border:1.5px solid var(--line);border-radius:6px;background:transparent;color:var(--ink);font:inherit;font-size:12px;padding:7px 9px;resize:vertical}`;
    document.head.append(s);
  }
  function dayInfo(n) { const day = DAYS.find(d => d.n === n), s = load(); return Object.assign(dayStats(s, day), { done: day.tasks.map(t => isDone(s, day, t)) }); }
  function setDay(n, on) { const day = DAYS.find(d => d.n === n), s = load(); day.tasks.forEach(t => { if (on) s[t.id] = true; else if (autoDone(day, t)) s[t.id] = false; else delete s[t.id]; }); save(s); }
  function setTask(id, on) { const day = DAYS.find(d => d.tasks.some(t => t.id === id)), t = day.tasks.find(x => x.id === id), s = load(); if (on) s[id] = true; else if (autoDone(day, t)) s[id] = false; else delete s[id]; save(s); }
  const API = { DAYS, bar, page, todayDay, load, totals: () => totals(load()), dayInfo, setDay, setTask, url, refresh: null };
  return API;
})();
