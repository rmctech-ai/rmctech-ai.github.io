/* Shared header, footer, theme and toast for the hub pages. */
window.HUB = (function () {
  const COURSES = [
    { key: 'linux-explorer-v1', repo: 'Linux-Explorer', name: 'Linux Explorer', em: '🐧', n: 22, sub: 'Shell, files, permissions, processes, networking' },
    { key: 'python-explorer-v1', repo: 'Python-Explorer', name: 'Python Explorer', em: '🐍', n: 22, sub: 'Python for cloud, automation and security' },
    { key: 'go-explorer-v1', repo: 'Go-Explorer', name: 'Go Explorer', em: '🐹', n: 18, sub: 'Go for cloud, networking and security tools' },
    { key: 'sql-explorer-v1', repo: 'SQL-Explorer', name: 'SQL Explorer', em: '🗄️', n: 16, sub: 'SQL for cloud, automation and threat hunting' },
    { key: 'bash-explorer-v1', repo: 'Bash-Explorer', name: 'Bash Explorer', em: '💲', n: 16, sub: 'Shell scripting for Linux automation, cloud and security' },
    { key: 'git-explorer-v1', repo: 'Git-Explorer', name: 'Git Explorer', em: '🌿', n: 16, sub: 'Version control, teamwork and Git security for cloud and DevOps' },
    { key: 'typescript-explorer-v1', repo: 'TypeScript-Explorer', name: 'TypeScript Explorer', em: '🟦', n: 16, sub: 'Typed code for CDK, Lambda, security tooling and AI agents' },
    { key: 'ruby-explorer-v1', repo: 'Ruby-Explorer', name: 'Ruby Explorer', em: '💎', n: 16, sub: 'Ruby for DevOps tooling, log parsing and compliance as code' },
    { key: 'iam-explorer-v1', repo: 'IAM-Explorer', name: 'IAM Explorer', em: '🔐', n: 13, sub: 'Policies, roles, SCPs, policy simulator' },
    { key: 'vpc-explorer-v1', repo: 'VPC-Explorer', name: 'VPC Explorer', em: '🌐', n: 13, sub: 'Subnets, routing, SGs, NACLs, packet tracer' },
    { key: 'iac-explorer-v1', repo: 'IaC-Explorer', name: 'IaC Explorer', em: '🏗️', n: 13, sub: 'CloudFormation, SAM, Terraform, CDK' },
    { key: 'serverless-explorer-v1', repo: 'Serverless-Explorer', name: 'Serverless Explorer', em: 'λ', n: 13, sub: 'Lambda, API Gateway, DynamoDB, events' },
    { key: 'docker-explorer-v1', repo: 'Docker-Explorer', name: 'Docker & Kubernetes Explorer', em: '🐳', n: 16, sub: 'Dockerfiles, Compose, Kubernetes, EKS and container security' },
    { key: 'aiagent-explorer-v1', repo: 'AIAgent-Explorer', name: 'AI Agent Explorer', em: '🤖', n: 16, sub: 'AI agents, tool use, agent security and RAG in Python' },
    { key: 'netprotocols-explorer-v1', repo: 'NetProtocols-Explorer', name: 'NetProtocols Explorer', em: '🛰️', n: 18, sub: 'ARP to gRPC: DNS, TCP, TLS, SSH, VPNs, email auth, packet-capture lab' },
    { key: 'http-explorer-v1', repo: 'HTTP-Explorer', name: 'HTTP & API Explorer', em: '🌐', n: 16, sub: 'HTTP, REST design, OAuth/JWT, API security, OpenAPI, webhooks' },
    { key: 'aws-explorer-v1', repo: 'AWS-Explorer', name: 'AWS, S3 & CloudFront Explorer', em: '☁️', n: 16, sub: 'IAM evaluation, S3 file servers, CloudFront CDN, OAC, WAF' },
    { key: 'websecurity-explorer-v1', repo: 'WebSecurity-Explorer', name: 'WebSecurity Explorer', em: '🔐', n: 16, sub: 'Cryptography in Go, XSS, CSRF, SSRF, JWTs and API defense' },
    { key: 'cicd-explorer-v1', repo: 'CICD-Explorer', name: 'CI/CD Explorer', em: '🚀', n: 16, sub: 'GitHub Actions, OIDC, migrations, releases, DevSecOps' },
    { key: 'observability-explorer-v1', repo: 'Observability-Explorer', name: 'Observability Explorer', em: '📈', n: 14, sub: 'CloudWatch metrics, logs, alarms, dashboards, X-Ray, PromQL, SLOs' },
    { key: 'cloudsecurity-explorer-v1', repo: 'CloudSecurity-Explorer', name: 'Cloud Security Explorer', em: '🛡️', n: 12, sub: 'CloudTrail hunting, KMS, GuardDuty, IR' },
    { key: 'wellarchitected-explorer-v1', repo: 'WellArchitected-Explorer', name: 'Well-Architected Explorer', em: '🏛️', n: 16, sub: '16 design principles, 6 pillars, review board' },
    { key: 'security-journey-v1', repo: 'aws-security-journey/course', name: 'Security Journey Explorer', em: '🧭', n: 15, sub: 'Attack · Defense · In my world, Python defense lab' },
    { key: 'n8n-explorer-v1', repo: 'N8N-Explorer', name: 'n8n Explorer', em: '🔁', n: 15, sub: 'Process mapping, core nodes, AI agents, RAG' },
    { key: 'claudecode-explorer-v1', repo: 'ClaudeCode-Explorer', name: 'Claude Code Explorer', em: '🤖', n: 14, sub: 'Claude Code, MCP, Claude API, Bedrock' },
    { key: 'saa-explorer-v1', repo: 'SAA-Explorer', name: 'SAA Explorer', em: '🎓', n: 16, sub: 'SAA-C03 + roadmap to master Solutions Architect' }
  ];
  /* Study priority (post-CCP): Lane 1 Cloud Engineer first, Lane 2 AI automation side hustle, Lane 3 security long-term.
     items: [course key, depth, why now, finish-it project, phase (0-4, 5 = optional)], sorted by phase. Shared by the hub and the roadmap. */
  const LANES = [
    { id: 'cloud', title: 'LANE 1 · CLOUD ENGINEER', hours: '15 h / week', goal: 'Get hired: Cloud Support, Junior Cloud Engineer, DevOps-leaning roles.', items: [
      ['linux-explorer-v1', 'Deep', 'Every support and on-call ticket starts in a shell', 'Harden an EC2 instance: users, sudo, SSH keys, log review', 0],
      ['iam-explorer-v1', 'Deep', 'Cloud and security interviews both test it', 'Least-privilege roles for a 3-tier app', 0],
      ['vpc-explorer-v1', 'Deep', 'The network is behind most outages and RCA questions', 'Design the 3-tier VPC and trace every packet path', 0],
      ['netprotocols-explorer-v1', 'Deep', 'DNS, TLS, SSH, NAT: the language of troubleshooting', 'A written RCA of a DNS or TLS failure', 0],
      ['bash-explorer-v1', 'Deep', 'Automate the boring parts of operations', 'A daily health-check script (disk, services, logs)', 1],
      ['git-explorer-v1', 'Deep', 'Every repo, pipeline and code review needs it', 'Branches and PRs on every portfolio repo', 1],
      ['aws-explorer-v1', 'Deep', 'Static hosting, bucket policies and CDN', 'Host the portfolio on S3 + CloudFront with OAC', 1],
      ['python-explorer-v1', 'Deep', 'boto3, Lambda and automation all run on Python', 'A boto3 script that reports public or untagged resources', 1],
      ['http-explorer-v1', 'Deep', 'Every API, webhook and integration (also Lane 2)', 'OpenAPI spec + contract tests for your API', 1],
      ['iac-explorer-v1', 'Deep', 'Job posts ask for IaC and Terraform', 'The 3-tier app in CloudFormation, then Terraform', 2],
      ['docker-explorer-v1', 'Deep', 'Containers and EKS are everywhere', 'Containerize an app; Compose and K8s manifests', 2],
      ['cicd-explorer-v1', 'Deep', 'Pipelines with OIDC are how teams deploy', 'GitHub Actions deploy to AWS with OIDC', 2],
      ['observability-explorer-v1', 'Deep', 'On-call work starts with an alarm', 'Dashboards, alarms and an SLO for your own app', 2],
      ['serverless-explorer-v1', 'Deep', 'The cheapest real project (under $10 a month)', 'An API on Lambda + DynamoDB', 3],
      ['sql-explorer-v1', 'Skim', 'RDS, log queries, Athena', 'Athena queries over your own CloudTrail logs', 3],
      ['wellarchitected-explorer-v1', 'Skim', 'The language of design reviews', 'A Well-Architected review of your 3-tier app', 4],
      ['saa-explorer-v1', 'Later', 'The next certification', 'SAA-C03, plus an ADR per project', 4]] },
    { id: 'ai', title: 'LANE 2 · AI AUTOMATION', hours: '5 h / week', goal: 'Side income: workflows, APIs, agents, productized offers.', items: [
      ['n8n-explorer-v1', 'Deep', 'The fastest path to paid work', 'A job-application tracker workflow', 0],
      ['http-explorer-v1', 'Deep', 'Shared with Lane 1', 'Webhooks with HMAC signing into n8n', 1],
      ['aiagent-explorer-v1', 'Deep', 'Agents and RAG are what clients ask for', 'A RAG assistant over your own notes', 2],
      ['claudecode-explorer-v1', 'Deep', 'MCP, Claude API and Bedrock', 'An MCP server exposing your workflows', 3],
      ['typescript-explorer-v1', 'Skim', 'CDK, n8n Code nodes, MCP servers', 'One Code node and one CDK stack', 4]] },
    { id: 'sec', title: 'LANE 3 · SECURITY · IAM · CLOUD SECURITY', hours: '5 h / week, more once hired', goal: 'The long-term career: IAM Engineer, Cloud Security, Solutions Architect.', items: [
      ['security-journey-v1', 'Deep', 'Attack and defense foundations', 'One page per attack + the AWS control that stops it', 1],
      ['cloudsecurity-explorer-v1', 'Deep', 'CloudTrail hunting, KMS, GuardDuty, IR', 'A leaked-key runbook + auto-remediation Lambda', 2],
      ['websecurity-explorer-v1', 'Deep', 'OWASP, crypto, tokens for API security', 'Secure your API: auth, validation, headers', 3],
      ['go-explorer-v1', 'Skim', 'Security and cloud-native tools are written in Go', 'A small port or secret scanner', 4],
      ['ruby-explorer-v1', 'Optional', 'Compliance as code, older DevOps tools', 'Only if a job needs it', 5]] }
  ];
  const PHASE_NAMES = ['Phase 0 · Dec 16 – Jan 14', 'Phase 1 · Jan 16 – Feb 28', 'Phase 2 · Mar – Apr', 'Phase 3 · May – Jun', 'Phase 4 · Jul →', 'Optional'];
  const BASE = 'https://rmctech-ai.github.io/';
  const EXAM_DATE = new Date('2026-12-15T08:00:00+08:00');
  const progress = c => { try { const p = JSON.parse(localStorage.getItem(c.key) || '{}'); const done = Object.keys(p.done || {}).length; return { done, xp: p.xp || 0, pct: Math.min(100, Math.round(done / c.n * 100)), started: !!p.last || done > 0 }; } catch (e) { return { done: 0, xp: 0, pct: 0, started: false }; } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function theme() { let t = 'dark'; try { t = localStorage.getItem('rmc-theme') || 'dark'; } catch (e) {} document.documentElement.dataset.theme = t; }
  function header(active) {
    theme();
    const links = [['index.html', 'HOME', 'home'], ['review10.html', '10-DAY PLAN', 'plan10'], ['aws-city-map/drama/', '🎬 EXAM DRAMA', 'drama'], ['roadmap.html', 'ROADMAP', 'roadmap'], ['ccp.html', 'CCP PATH 01–18', 'path'], ['exam.html', 'CCP EXAM', 'exam'], ['drill.html', 'SERVICE DRILL', 'drill']];
    const h = document.createElement('header'); h.className = 'top';
    h.innerHTML = `<a class="brand" href="index.html"><span class="lg">RMC</span><span><b>CLOUD LEARNING HUB</b><small>RAUL · RMCTECH-AI</small></span></a>
      <nav class="nav">${links.map(([u, t, k]) => `<a class="tbtn ${k === active ? 'on' : ''}" href="${u}">${t}</a>`).join('')}<span id="stAnchor"></span><button class="tbtn" id="themeBtn" title="Light / dark">◐</button></nav>`;
    document.body.prepend(h);
    h.querySelector('#themeBtn').onclick = () => { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = t; try { localStorage.setItem('rmc-theme', t); } catch (e) {} };
    const f = document.createElement('footer'); f.className = 'wrap'; f.style.paddingTop = 0;
    f.innerHTML = `<div class="foot"><span>Built by <a href="https://github.com/rmctech-ai">Raul (@rmctech-ai)</a> · Original concept &amp; design by Raul · Only the Explorer course format is inspired by <a href="https://protocol-explorer-alpha.vercel.app/">Protocol Explorer</a></span><span>Practice questions are original study material, not real exam questions. Always confirm details in the AWS docs.</span></div>`;
    document.body.append(f);
  }
  let tt; function toast(t) { let el = document.querySelector('.toast'); if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.append(el); } el.textContent = t; el.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), 2200); }
  return { COURSES, LANES, PHASE_NAMES, BASE, EXAM_DATE, progress, esc, header, toast };
})();
