/* Post-CCP study roadmap: which Explorer to study next, how to study it, and what to build. */
(function () {
  const C = Object.fromEntries(HUB.COURSES.map(c => [c.key, c]));
  const esc = HUB.esc;
  const LANES = HUB.LANES;
  const PHASES = [
    ['0', 'Interview sprint', 'Dec 16 – Jan 14', 'Linux, IAM, VPC, NetProtocols (DNS, TLS, SSH) · n8n · TryHackMe + Hacksplaining', 'Portfolio on S3 + CloudFront, an n8n project, IAM and security badges, 6 STAR stories'],
    ['1', 'Foundations deep', 'Jan 16 – Feb 28', 'Bash, Git, Python, NetProtocols, AWS S3 & CloudFront · HTTP & API · Security Journey', 'boto3 audit script, one n8n offer you can sell'],
    ['2', 'Build and ship', 'Mar – Apr', 'IaC, Docker & Kubernetes, CI/CD, Observability · AI Agent · Cloud Security', '3-tier IaC app deployed by GitHub Actions with OIDC, with alarms and one written RCA'],
    ['3', 'Serverless product', 'May – Jun', 'Serverless, SQL · Claude Code · WebSecurity', 'Flagship app on Lambda + DynamoDB with an OpenAPI spec, auth and dashboards'],
    ['4', 'Architect and specialize', 'Jul →', 'Well-Architected, SAA · TypeScript · Go', 'SAA-C03, then the identity, detection and GRC courses']
  ];
  const NEXT = [
    ['Incident & RCA Explorer', 'On-call triage, runbooks, Systems Manager, postmortems'],
    ['Terraform Explorer', 'State, modules, remote state, plan reviews, Checkov'],
    ['Identity Explorer', 'SSO, SAML, OIDC, IAM Identity Center, Entra ID, Okta, AD basics'],
    ['Databases Explorer', 'RDS, Aurora, backups, Multi-AZ, DynamoDB key design'],
    ['Detection Explorer', 'Log hunting, detection rules, MITRE ATT&CK, SIEM basics'],
    ['CRM Automation Explorer', 'GoHighLevel and HubSpot APIs, webhooks, OAuth apps'],
    ['Bedrock Explorer', 'Bedrock, Knowledge Bases, Agents, Guardrails, cost control'],
    ['GRC Explorer', 'NIST CSF, ISO 27001, SOC 2, CIS, evidence collection']
  ];
  const LOOP = [
    ['5 min', 'Read the overview and the “why”. Say out loud where you would use it at work.'],
    ['20 min', 'Walk the 5 steps with the Diagram tab open. Write down each Memory Hook.'],
    ['15 min', 'Retype the commands or code in the lab. Don’t copy-paste.'],
    ['5 min', 'Take the quiz. Reread the step behind every wrong answer.'],
    ['15–30 min', 'Do the ⚑ challenge without the hint. Hint only after 15 minutes stuck.'],
    ['5 min', 'Log it: one line in your learning log with what you built and what surprised you.']
  ];
  const ghRepo = c => 'https://github.com/rmctech-ai/' + (c.repo.includes('/') ? c.repo.split('/')[0] + '/tree/main/' + c.repo.split('/')[1] : c.repo) + '#-how-it-works';
  let firstOpen = null;
  const row = (it, n) => { const c = C[it[0]]; if (!c) return ''; const p = HUB.progress(c);
    const st = p.pct === 100 ? 'done' : (firstOpen === null && (firstOpen = it[0]) ? 'now' : '');
    return `<tr class="${st}"><td class="no">${n}</td><td><a href="${HUB.BASE}${c.repo}/"><b>${c.em} ${esc(c.name)}</b></a><div class="mute">${esc(it[2])}</div></td>
      <td><span class="dp ${it[1].toLowerCase()}">${it[1]}</span></td><td class="mute">${esc(it[3])}</td>
      <td class="pr"><div class="bar"><i style="width:${p.pct}%"></i></div><small>${p.done}/${c.n}${st === 'now' ? ' · NEXT UP' : ''}</small></td>
      <td><a class="hw" href="${ghRepo(c)}" title="How it works (README)">HOW IT WORKS</a></td></tr>`; };
  let next = null;
  const lanes = LANES.map(l => { firstOpen = null; let n = 0; const rows = l.items.map(it => C[it[0]] ? row(it, ++n) : '').join('');
    if (l.id === 'cloud') next = firstOpen;
    return `<section class="card lane"><div class="lh"><p class="kicker">${l.title}</p><span class="pill">${l.hours}</span></div><p class="mute" style="margin:0 0 10px">${esc(l.goal)}</p>
      <div class="tw"><table class="rm"><thead><tr><th>#</th><th>COURSE · WHY NOW</th><th>DEPTH</th><th>FINISH IT WITH THIS PROJECT</th><th>PROGRESS</th><th></th></tr></thead><tbody>${rows}</tbody></table></div></section>`; }).join('');
  const nc = next && C[next];
  document.getElementById('app').innerHTML = `
  <p class="kicker">AFTER THE CCP EXAM · START HERE WHEN YOU'RE LOST</p>
  <h1>My study roadmap</h1>
  <p class="mute" style="max-width:860px">Three lanes at once, weighted toward the job I need first: about 25 hours a week split 15 / 5 / 5.
  Finish a course with a small project on GitHub, keep one main course per lane, and do the courses that serve two lanes first.</p>
  ${nc ? `<div class="card nextup"><div><p class="kicker">NEXT UP IN LANE 1</p><h3 style="font-size:17px">${nc.em} ${esc(nc.name)}</h3><div class="mute">${esc(nc.sub)}</div></div>
    <div class="btnrow" style="margin:0"><a class="btn" href="${HUB.BASE}${nc.repo}/">CONTINUE →</a><a class="btn gh" href="${ghRepo(nc)}">HOW IT WORKS</a></div></div>` : ''}
  <h2>THE FIVE PHASES</h2>
  <div class="phases">${PHASES.map((p, i) => `<div class="card ph ${i === 0 ? 'cur' : ''}"><div class="pn">PHASE ${p[0]}</div><h3>${esc(p[1])}</h3><div class="pd">${esc(p[2])}</div>
    <p><b>Study:</b> ${esc(p[3])}</p><p class="mute"><b>Ship:</b> ${esc(p[4])}</p></div>`).join('')}</div>
  <h2>PRIORITY ORDER, BY LANE</h2>
  <div class="grid">${lanes}</div>
  <h2>HOW EVERY EXPLORER WORKS</h2>
  <div class="grid g2">
    <div class="card"><p class="kicker">THE STUDY LOOP · 60–90 MIN PER LESSON</p><ol class="loop">${LOOP.map(s => `<li><b>${s[0]}</b> ${esc(s[1])}</li>`).join('')}</ol></div>
    <div class="card"><p class="kicker">THE LAYOUT (SAME IN EVERY COURSE)</p><ul>
      <li><b>Lessons</b> (left): dots show progress, amber = started, green = done.</li>
      <li><b>Diagram</b> tab: an animated picture of each step.</li>
      <li><b>Commands / Code</b> tab: the real commands with realistic output.</li>
      <li><b>Lab</b> tab: where you practise; ⚑ challenges check themselves.</li>
      <li><b>Step Details</b> (right): analogy, memory hook, trigger words, warnings.</li>
      <li><b>Cheat Sheet</b>: every lesson's hook and key syntax on one page.</li>
      <li><b>Keys:</b> <code>→ ←</code> steps · <code>Space</code> play · <code>Ctrl+K</code> search · <code>Ctrl+Enter</code> run.</li></ul>
      <p class="mute" style="margin:8px 0 0;font-size:12px">Each course's README has its own HOW IT WORKS note: the lab, what you type, a tip, and what to do for real afterwards. Progress is saved in this browser, so study on one browser profile.</p></div>
    <div class="card"><p class="kicker">EVERY SUNDAY · 1 HOUR</p><ul>
      <li>Reread the Cheat Sheet of every course touched this week.</li>
      <li>Redo one old challenge with no hints.</li>
      <li>Update the learning log and post one thing you built.</li>
      <li>Clear the <a href="index.html">My Mistakes</a> deck.</li></ul></div>
    <div class="card"><p class="kicker">BUSY WEEK? DO THE MINIMUM</p><ul>
      <li>20 minutes a day beats one lost Saturday.</li>
      <li>One step + its Memory Hook is a complete session.</li>
      <li>Open this page, press <b>CONTINUE</b>, and pick up where the dots stop.</li></ul></div>
  </div>
  <h2>COURSES COMING NEXT (SKILL GAPS)</h2>
  <div class="grid g4">${NEXT.map(n => `<div class="card"><h3>${esc(n[0])}</h3><div class="mute" style="font-size:12px">${esc(n[1])}</div></div>`).join('')}</div>`;
})();
