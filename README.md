# ☁️ Cloud Learning Hub, by Raul (@rmctech-ai)

**Live:** https://rmctech-ai.github.io/

My home base for learning cloud engineering, on the way from AWS Cloud Practitioner to Solutions Architect and Cloud Security.

## What's here

| | |
|---|---|
| 🏠 **Home** | All 16 Explorer courses with live progress (read from your browser), CCP countdown, stats and roadmap |
| ✅ **10-Day Final Review** | A day-by-day checklist for Dec 1–15: Study Path modules, domain practice, mock exams, rehearsal days and exam-day prep. Tick tasks as you go, finished days are crossed out, mock and full exams tick themselves, and today's tasks show at the top of the Hub, Study Path, Simulator and Drill. |
| 🧭 **CCP Study Path 01–18** | 18 numbered modules in exam-guide order (must-know facts, exam traps, links into every resource, "I can…" checklists), 4 free-tier labs, the 20 most common mistakes, a glossary and an exam-eve checklist. Progress is saved in the browser. |
| 📝 **CCP Exam Simulator** | 407 original CLF-C02-style questions, aligned with exam guide v1.3 (Oct 2026), across the 4 domains, including **3 fixed 65-question mock exams** (kept out of the random pool so they stay fresh) and links to AWS's official practice question set and pretest. Full exam (65 Q / 90 min, domain-weighted), half exam, quick 10 and domain practice. Flag for review, timer, domain breakdown, and an explanation for **every** option. Options are shuffled each attempt and least-seen questions come first. |
| ⚡ **"Which service?" Drill** | 99 real-world scenarios, 108 AWS services, 15 seconds per round, same-category distractors, streak bonuses and a searchable service cheat sheet |
| 📚 **My Mistakes** | A spaced-repetition deck shared by the hub **and all 16 courses**: every missed question comes back after 1 day and 3 days until it's answered right 3 times |

## Portfolio projects

Well-Architected, production-ready designs I'm building on AWS after my CCP exam. Each repo has an interactive simulator: switch security controls off and watch what an attacker or a failure does.

| Project | What it is | Simulator |
|---|---|---|
| [🧾 InvoiceIQ](https://github.com/rmctech-ai/InvoiceIQ) | AI invoice processing: WAF, Cognito, GuardDuty malware scan, Step Functions, Textract, Bedrock Guardrails + Claude, human approval, EventBridge → n8n | [Open ▶](https://rmctech-ai.github.io/InvoiceIQ/) |
| [🏥 ClinicQueue](https://github.com/rmctech-ai/ClinicQueue) | Clinic booking on ECS Fargate in a 3-tier VPC across 2 AZs, RDS Multi-AZ, no double bookings, SMS/email reminders, blue/green deploys | [Open ▶](https://rmctech-ai.github.io/ClinicQueue/) |
| [🛡️ GuardRail](https://github.com/rmctech-ai/GuardRail-AWS) | Multi-account security baseline: Organizations, Identity Center, SCPs/RCPs, org CloudTrail with Object Lock, Config, Security Hub, GuardDuty, auto-remediation | [Open ▶](https://rmctech-ai.github.io/GuardRail-AWS/) |

## The Explorer series

| Course | Topic |
|---|---|
| [🐧 Linux Explorer](https://rmctech-ai.github.io/Linux-Explorer/) | Shell, files, permissions, processes, networking |
| [🐍 Python Explorer](https://rmctech-ai.github.io/Python-Explorer/) | Python for cloud, automation and security |
| [🐹 Go Explorer](https://rmctech-ai.github.io/Go-Explorer/) | Go for cloud, networking and security tools, with real Go running in the browser |
| [🗄️ SQL Explorer](https://rmctech-ai.github.io/SQL-Explorer/) | SQL for cloud, automation and security, ending in a SQL threat hunt |
| [💲 Bash Explorer](https://rmctech-ai.github.io/Bash-Explorer/) | Shell scripting for Linux automation, cloud and security, with a bash simulator checked against real GNU bash |
| [🔐 IAM Explorer](https://rmctech-ai.github.io/IAM-Explorer/) | Policies, roles, SCPs, policy simulator |
| [🌐 VPC Explorer](https://rmctech-ai.github.io/VPC-Explorer/) | Subnets, routing, SGs, NACLs, packet tracer |
| [🏗️ IaC Explorer](https://rmctech-ai.github.io/IaC-Explorer/) | CloudFormation, SAM, Terraform, CDK |
| [λ Serverless Explorer](https://rmctech-ai.github.io/Serverless-Explorer/) | Lambda, API Gateway, DynamoDB, events |
| [🐳 Docker & Kubernetes Explorer](https://rmctech-ai.github.io/Docker-Explorer/) | Dockerfiles, Compose, Kubernetes, EKS, container security |
| [🤖 AI Agent Explorer](https://rmctech-ai.github.io/AIAgent-Explorer/) | AI agents, tool use, agent security, RAG in Python |
| [🛰️ NetProtocols Explorer](https://rmctech-ai.github.io/NetProtocols-Explorer/) | One lesson per protocol (ARP, DHCP, TCP, DNS, NAT, TLS, SSH, VPNs, email, SMB, MQTT, gRPC) with a packet-capturing network lab |
| [🌐 HTTP & API Explorer](https://rmctech-ai.github.io/HTTP-Explorer/) | HTTP end to end, REST API design, OAuth 2.0/JWT, API security, OpenAPI, webhooks |
| [☁️ AWS, S3 & CloudFront Explorer](https://rmctech-ai.github.io/AWS-Explorer/) | IAM policy evaluation, S3 file servers, CloudFront CDN, OAC, signed URLs, WAF |
| [🔐 WebSecurity Explorer](https://rmctech-ai.github.io/WebSecurity-Explorer/) | Cryptography in Go, OWASP web attacks, API defense |
| [🚀 CI/CD Explorer](https://rmctech-ai.github.io/CICD-Explorer/) | GitHub Actions, OIDC, DevSecOps |
| [📈 Observability Explorer](https://rmctech-ai.github.io/Observability-Explorer/) | CloudWatch metrics and percentiles, logs and Logs Insights, alarms, golden-signals dashboards, X-Ray, PromQL, SLOs, with a lab that replays a production hour |
| [🛡️ Cloud Security Explorer](https://rmctech-ai.github.io/CloudSecurity-Explorer/) | CloudTrail hunting, KMS, GuardDuty, incident response |
| [🏛️ Well-Architected Explorer](https://rmctech-ai.github.io/WellArchitected-Explorer/) | The 16 cloud design principles, the six pillars and a Review Board lab |
| [🧭 Security Journey Explorer](https://rmctech-ai.github.io/aws-security-journey/course/) | My post-CCP security roadmap: foundations, AWS security, web/API/LLM attacks, GRC |
| [🔁 n8n Explorer](https://rmctech-ai.github.io/N8N-Explorer/) | Process mapping, core nodes, error handling, AI agents and RAG with a workflow simulator |
| [🤖 Claude Code Explorer](https://rmctech-ai.github.io/ClaudeCode-Explorer/) | Claude Code, MCP, the Claude API and Claude on Amazon Bedrock (Claude Academy path) |
| [🎓 SAA Explorer](https://rmctech-ai.github.io/SAA-Explorer/) | SAA-C03 across all four domains, the roadmap to master Solutions Architect, and an Architect Lab |

## AWS City Map study kit

| | |
|---|---|
| [🗺️ AWS City Map](https://rmctech-ai.github.io/aws-city-map/) | Clickable CLF-C02 mind map: AWS as a city |
| [🏛️ Architecture Atlas](https://rmctech-ai.github.io/aws-city-map/atlas/) | 5 real-world designs, mock exams, Select TWO/THREE trainer |
| [🛰️ Request Explorer](https://rmctech-ai.github.io/aws-city-map/explorer/) | Animated request flows through my portfolio projects |
| [📘 Service Field Guide](https://rmctech-ai.github.io/aws-city-map/field-guide/) | 119 services, exam traps, Quiz me |
| [🧰 HostGator → AWS](https://rmctech-ai.github.io/hostgator-to-aws/) | My 3 years of HostGator support mapped to AWS: stack map, troubleshooter, CLI translator, STAR stories, quiz |

## Notes

- Static site (HTML/CSS/vanilla JS), no build step, no tracking. Progress is stored only in your browser's localStorage.
- The practice questions are original study material written to match the published CLF-C02 exam guide domains. They are **not** real exam questions. Always confirm details in the AWS documentation.
- Original concept and design by Raul (rmctech-ai). Only the Explorer course format is inspired by [Protocol Explorer](https://protocol-explorer-alpha.vercel.app/) by Dilum Sanjaya; the hub, CCP simulator, service drill, review deck and the AWS City Map study kit are my own.

## License

MIT © 2026 Raul (rmctech-ai)
