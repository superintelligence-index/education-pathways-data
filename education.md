# ASI SI — Superintelligence Index: SI-LEARN100 Education Decision OS

> Independent, evidence-capped education decision intelligence comparing validated degrees, credentials, apprenticeships, and executive programs with live ECB FX, direct-ATS job demand, separated blueprints, and offline SHA-256 verification.

- **Canonical URL:** https://aki1k.com/education
- **Sealed Lock:** `EDUCATION-LOCK-002` (Weekly Monday 06:00 UTC)
- **SHA-256 Digest:** `37dad1bdd1ec1d964bd47af4a9816b29c63f8211c2d969dc36a4070fd0b1f876`
- **Cohort:** 67 validated core ranked + 6 separated blueprints (in_composite=false) + 480 ROR watchlist (never padded)
- **Formula (si-learn-v1.0):** Outcomes 30% + Skill Currency 20% + Total-Cost ROI 20% + Access/Visa/Lang 15% + Integrity 15% (Shadow overlay: `si-learn-v2.0-shadow` 8% forward/stackability)
- **Evidence Caps:** Tier A = 100 | Tier B = 85 | Tier C = 70 | Tier D = NE / cap 55
- **ECB Reference FX:** 2026-12-28 (live_ecb)
- **ATS Demand Source:** JOBS-LOCK-2026-12-29 (5,520 active roles)
- **Paid Rank Weight:** 0.00% (ZIP-1.0 enforced in code)
- **Fit Formula:** `fit_score = round2(0.40*si_learn_score + 0.22*goal_fit + 0.14*budget_fit + 0.10*time_fit + 0.08*visa_lang_fit + 0.06*modality_risk_fit), each sub-score normalized 0..100 (zero LLM, paid_rank_weight = 0.00%).`
- **GitHub Mirror Bridge:** [education-pathways-data](https://github.com/superintelligence-index/education-pathways-data) (tag `EDUCATION-LOCK-001`, hub: https://aki1k.com/github)
- **Machine Endpoints:** JSON (`/education.json`) · CSV (`/education.csv`) · Recompute (`/education/recompute.mjs`) · Rankers (`/education/rankers.json`, `.csv`, `.md`, `/education/rankers/recompute.mjs`) · Watchlist (`/education/watchlist`) · ROI (`/education/roi`) · MCP (`/api/v2/education/mcp`) · Conformance (`/api/v2/education/conformance`)

## Deterministic 6-Step Tie-Break Rules
- 1. Effective si_learn_score DESC (capped by Evidence Tier A=100, B=85, C=70, D=55)
- 2. Raw uncapped composite score DESC (breaks Tier B 85.0 ties by underlying pillar strength)
- 3. Evidence Tier Cap DESC (A > B > C > D)
- 4. Agentic Readiness composite DESC (6-pillar MCP/A2A/tool-use/evals/safety/HITL)
- 5. True Total Cost USD ASC (lower full economic cost wins remaining ties)
- 6. Canonical pathway ID ASC (strict total deterministic ordering)

## All 67 Validated Core Pathways (in_composite=true, EDUCATION-LOCK-002)

| Rank | Class | Pathway | Provider | Tier | Score (Raw) | Shadow v2 | Agentic | ATS Roles | True Total Cost | Native Salary Outcome | As Of |
|---:|---|---|---|---:|---:|---:|---:|---:|---:|---|---|
| 1 | degree | [Master of Science in Computer Science (Machine Intelligence Major)](https://aki1k.com/education/pathway/eth-zurich-msc-computer-science-machine-intelligence) | ETH Zürich | A | 91.55 (91.55) | 91.03 | 87.17 | 997 | $126,150 | CHF 104,000 (~$120,213 USD) [proxy] (2025, n=620) | 2026-12-14 |
| 2 | degree | [Online Master of Science in Computer Science (OMSCS — Machine Learning & AI)](https://aki1k.com/education/pathway/georgia-tech-omscs-machine-learning) | Georgia Institute of Technology | A | 90.95 (90.95) | 90.07 | 78 | 788 | $7,850 | NE | 2026-12-18 |
| 3 | degree | [Master of Science in Computer Science (AI & Data Specialization)](https://aki1k.com/education/pathway/epfl-msc-computer-science-data-ai) | EPFL (École Polytechnique Fédérale de Lausanne) | A | 90.55 (90.55) | 90.03 | 85.33 | 997 | $116,600 | CHF 98,500 (~$113,856 USD) [proxy] (2025, n=410) | 2026-12-13 |
| 4 | degree | [BS in Data Science and Applications (AI & Machine Learning Track)](https://aki1k.com/education/pathway/iit-madras-bs-data-science-applications) | Indian Institute of Technology Madras (IIT Madras) | A | 90.05 (90.05) | 89.01 | 72 | 788 | $4,550 | INR 1,120,000 (~$11,979 USD) (2025, n=420) | 2026-12-20 |
| 5 | degree | [M.Tech in Artificial Intelligence](https://aki1k.com/education/pathway/iisc-bengaluru-mtech-artificial-intelligence) | Indian Institute of Science (IISc Bengaluru) | A | 89.65 (89.65) | 88.88 | 75.67 | 1365 | $32,150 | INR 2,800,000 (~$29,948 USD) [proxy] (2025, n=72) | 2026-12-20 |
| 6 | degree | [Master of Computing — Artificial Intelligence Specialization (MComp AI)](https://aki1k.com/education/pathway/nus-master-of-computing-ai-singapore) | National University of Singapore (NUS School of Computing) | A | 88.7 (88.7) | 88.08 | 79 | 997 | $128,000 | SGD 82,800 (~$63,638 USD) [proxy] (2025, n=780) | 2026-12-20 |
| 7 | apprenticeship | [UK Level 7 Artificial Intelligence (AI) Data Specialist Apprenticeship](https://aki1k.com/education/pathway/uk-level-7-ai-data-specialist-degree-apprenticeship) | UK Institute for Apprenticeships & Technical Education (IfATE / Approved Providers) | A | 88.6 (88.6) | 88.07 | 81.17 | 997 | $0 | GBP 58,000 (~$74,130 USD) (2025, n=1420) | 2026-12-15 |
| 8 | degree | [Master of Engineering (MEng) in EECS — Data Science & AI Systems](https://aki1k.com/education/pathway/uc-berkeley-meng-eecs-data-science-systems) | University of California, Berkeley (Fung Institute) | A | 88.4 (88.4) | 88.21 | 89.67 | 788 | $132,135 | $158,000 (2025, n=162) | 2026-12-16 |
| 9 | degree | [Master of Science in Artificial Intelligence and Innovation (MSAII)](https://aki1k.com/education/pathway/cmu-msaii-artificial-intelligence-innovation) | Carnegie Mellon University (School of Computer Science) | A | 87.95 (87.95) | 87.79 | 90.67 | 997 | $237,335 | $172,000 (2025, n=184) | 2026-12-15 |
| 10 | apprenticeship | [Swiss Dual VET Informatiker EFZ → University of Applied Sciences (FH) AI Pathway](https://aki1k.com/education/pathway/swiss-dual-vet-informatik-fh-ai-pathway) | Swiss State Secretariat for Education, Research and Innovation (SERI) | A | 87.9 (87.9) | 87.35 | 79.67 | 788 | $2,900 | CHF 94,000 (~$108,654 USD) (2025, n=1150) | 2026-12-14 |
| 11 | degree | [MPhil in Machine Learning and Machine Intelligence](https://aki1k.com/education/pathway/cambridge-mphil-machine-learning-machine-intelligence) | University of Cambridge (Department of Engineering) | A | 87 (87) | 86.76 | 85.33 | 1365 | $115,850 | GBP 72,500 (~$92,662 USD) [proxy] (2025, n=94) | 2026-12-14 |
| 12 | degree | [Master of Science in Computer Science (Artificial Intelligence Track)](https://aki1k.com/education/pathway/stanford-ms-computer-science-ai-track) | Stanford University | A | 86.85 (86.85) | 86.86 | 92.67 | 997 | $227,135 | NE | 2026-12-16 |
| 13 | degree | [MSc in Advanced Computer Science](https://aki1k.com/education/pathway/oxford-msc-advanced-computer-science) | University of Oxford | A | 86.85 (86.85) | 86.7 | 87 | 997 | $118,350 | GBP 74,000 (~$94,580 USD) [proxy] (2025, n=118) | 2026-12-14 |
| 14 | degree | [MSc in Artificial Intelligence](https://aki1k.com/education/pathway/university-of-edinburgh-msc-artificial-intelligence) | University of Edinburgh (School of Informatics) | A | 86.55 (86.55) | 86.27 | 84.83 | 1365 | $109,750 | GBP 58,000 (~$74,130 USD) [proxy] (2025, n=210) | 2026-12-13 |
| 15 | apprenticeship | [US Department of Labor Registered AI & Software Tech Apprenticeships](https://aki1k.com/education/pathway/us-dol-registered-ai-software-apprenticeships) | Apprenticeship.gov / Employer Sponsors (IBM, Google, Accenture, Microsoft) | A | 86.25 (86.25) | 85.59 | 75.67 | 788 | $0 | $80,000 (2025, n=2840) | 2026-12-15 |
| 16 | degree | [MSc in Machine Learning](https://aki1k.com/education/pathway/ucl-msc-machine-learning) | University College London (UCL) | A | 86.15 (86.15) | 85.98 | 85.17 | 687 | $119,700 | GBP 66,000 (~$84,355 USD) [proxy] (2025, n=164) | 2026-12-14 |
| 17 | degree | [Master of Engineering in Computer Science (Product Studio & AI)](https://aki1k.com/education/pathway/cornell-tech-meng-computer-science) | Cornell Tech (New York City) | A | 85.8 (85.8) | 85.58 | 85.67 | 788 | $146,635 | $148,000 (2025, n=148) | 2026-12-16 |
| 18 | degree | [MSc in Artificial Intelligence](https://aki1k.com/education/pathway/imperial-college-london-msc-artificial-intelligence) | Imperial College London | A | 85.8 (85.8) | 85.58 | 84.17 | 997 | $123,450 | GBP 70,000 (~$89,467 USD) [proxy] (2025, n=176) | 2026-12-15 |
| 19 | credential | [Anthropic Academy: Model Context Protocol (MCP) & Production AI Engineering](https://aki1k.com/education/pathway/anthropic-academy-mcp-building-effective-agents) | Anthropic (Official Developer Education) | B | 85 (92.15) | 85 | 95.67 | 997 | $50 | NE | 2026-12-22 |
| 20 | credential | [Hugging Face AI Agents Course (Open-Source MCP, smolagents & Evals)](https://aki1k.com/education/pathway/hugging-face-agents-course-certified) | Hugging Face | B | 85 (91.8) | 84.84 | 91.17 | 997 | $25 | NE | 2026-12-21 |
| 21 | credential | [Stanford CS336 (Language Modeling from Scratch) & CS224N Open Courseware](https://aki1k.com/education/pathway/stanford-cs336-language-modeling-from-scratch-open) | Stanford University (Open Materials) | B | 85 (91.8) | 84.6 | 81.5 | 997 | $150 | NE | 2026-12-20 |
| 22 | apprenticeship | [Google Summer of Code (GSoC) — Open-Source AI & ML Organizations Track](https://aki1k.com/education/pathway/google-summer-of-code-open-source-ai) | Google Open Source (NumFOCUS, PyTorch, Hugging Face, Apache, Julia) | B | 85 (91.65) | 84.84 | 82.67 | 788 | $0 | NE | 2026-12-18 |
| 23 | apprenticeship | [LFX Mentorship — Paid Open-Source AI & Cloud-Native Infrastructure Track](https://aki1k.com/education/pathway/linux-foundation-lfx-open-source-ai-mentorship) | Linux Foundation / LF AI & Data / CNCF | B | 85 (91.6) | 84.92 | 84.67 | 788 | $0 | NE | 2026-12-18 |
| 24 | credential | [Practical Deep Learning for Coders (Parts 1 & 2)](https://aki1k.com/education/pathway/fastai-practical-deep-learning-for-coders) | fast.ai (Jeremy Howard) | B | 85 (90.45) | 84.36 | 78.67 | 788 | $0 | NE | 2026-12-19 |
| 25 | degree | [MSc in Computer Science — Machine Learning (Mila Affiliated)](https://aki1k.com/education/pathway/mila-udem-professional-msc-machine-learning) | Université de Montréal & Mila Quebec AI Institute | B | 85 (89.95) | 85 | 87.67 | 687 | $96,000 | NE | 2026-12-13 |
| 26 | apprenticeship | [Recurse Center — Self-Directed Computing & AI Systems Retreat](https://aki1k.com/education/pathway/recurse-center-self-directed-ai-systems) | Recurse Center (NYC & Remote) | B | 85 (89.4) | 84.92 | 86.33 | 788 | $16,500 | NE | 2026-12-17 |
| 27 | credential | [DeepLearning.AI Agentic AI & Generative AI Engineering Track](https://aki1k.com/education/pathway/deeplearning-ai-agentic-ai-specialization) | DeepLearning.AI (Andrew Ng) | B | 85 (89.3) | 84.84 | 90.5 | 997 | $197 | NE | 2026-12-20 |
| 28 | degree | [Master of Science in Applied Computing (MScAC — Artificial Intelligence)](https://aki1k.com/education/pathway/university-of-toronto-mscac-applied-computing-ai) | University of Toronto | B | 85 (89.2) | 84.92 | 85 | 997 | $107,350 | NE | 2026-12-14 |
| 29 | credential | [Full Stack Deep Learning — Production LLM & Eval Engineering](https://aki1k.com/education/pathway/full-stack-deep-learning-llm-production) | Full Stack Deep Learning | B | 85 (89.05) | 84.76 | 87.33 | 997 | $50 | NE | 2026-12-17 |
| 30 | degree | [MS in Artificial Intelligence (Kim Jaechul Graduate School of AI)](https://aki1k.com/education/pathway/kaist-kim-jaechul-graduate-school-of-ai) | KAIST (Korea Advanced Institute of Science and Technology) | B | 85 (88.9) | 84.92 | 85.33 | 1365 | $77,650 | NE | 2026-12-12 |
| 31 | degree | [Online Master of Science in Artificial Intelligence (MSAI)](https://aki1k.com/education/pathway/ut-austin-online-ms-artificial-intelligence) | University of Texas at Austin | B | 85 (88.85) | 84.76 | 82.17 | 997 | $10,450 | NE | 2026-12-17 |
| 32 | credential | [Google Cloud Professional Machine Learning Engineer Certification](https://aki1k.com/education/pathway/google-cloud-professional-ml-engineer) | Google Cloud | B | 85 (88.65) | 84.52 | 81.83 | 997 | $200 | NE | 2026-12-18 |
| 33 | degree | [Master of Science in Machine Learning (100% Full Scholarship)](https://aki1k.com/education/pathway/mbzuai-msc-machine-learning-abu-dhabi) | Mohamed bin Zayed University of Artificial Intelligence (MBZUAI) | B | 85 (88.4) | 84.6 | 77 | 997 | $42,000 | NE | 2026-12-20 |
| 34 | credential | [AWS Certified Machine Learning Engineer — Associate (MLA-C01)](https://aki1k.com/education/pathway/aws-certified-machine-learning-engineer-associate) | Amazon Web Services (AWS Training & Certification) | B | 85 (88.35) | 84.44 | 79 | 788 | $150 | NE | 2026-12-18 |
| 35 | credential | [Linux Foundation & PyTorch Foundation — Open AI & Cloud-Native ML Track](https://aki1k.com/education/pathway/linux-foundation-pytorch-genai-open-credentials) | Linux Foundation Training & Certification | B | 85 (88.05) | 84.6 | 82.17 | 788 | $250 | NE | 2026-12-19 |
| 36 | degree | [MS in Computer Science (AI & Machine Learning · Full Fellowship)](https://aki1k.com/education/pathway/kaust-ms-computer-science-ai-saudi-arabia) | King Abdullah University of Science and Technology (KAUST) | B | 85 (88) | 84.44 | 72.17 | 1365 | $36,000 | NE | 2026-12-20 |
| 37 | credential | [Microsoft Certified: Azure AI Engineer Associate (AI-102)](https://aki1k.com/education/pathway/microsoft-certified-azure-ai-engineer-associate) | Microsoft Learn | B | 85 (87.85) | 84.6 | 83.83 | 997 | $165 | NE | 2026-12-18 |
| 38 | degree | [Online Master of Computer Science (MCS — Data Science & AI)](https://aki1k.com/education/pathway/uiuc-online-master-computer-science) | University of Illinois Urbana-Champaign (Siebel School) | B | 85 (87.7) | 84.6 | 77.17 | 788 | $23,000 | NE | 2026-12-16 |
| 39 | degree | [MSc in Informatics (Machine Learning & Analytics Focus)](https://aki1k.com/education/pathway/tu-munich-msc-informatics-ml-ai) | Technical University of Munich (TUM) | B | 85 (87.4) | 84.76 | 82.17 | 1365 | $122,150 | NE | 2026-12-12 |
| 40 | degree | [Master of Engineering / Science in Computer Science and Technology (AI Track)](https://aki1k.com/education/pathway/tsinghua-university-ms-computer-science-ai) | Tsinghua University | B | 85 (87.35) | 84.92 | 85.5 | 788 | $76,750 | NE | 2026-12-12 |
| 41 | credential | [NVIDIA-Certified Associate: Generative AI & LLMs (NCA-GENL / DLI)](https://aki1k.com/education/pathway/nvidia-dli-generative-ai-llm-certification) | NVIDIA Deep Learning Institute | B | 85 (87.3) | 84.44 | 80.5 | 997 | $215 | NE | 2026-12-18 |
| 42 | degree | [Master of Science in Artificial Intelligence (Performance-Based Admissions)](https://aki1k.com/education/pathway/cu-boulder-online-ms-artificial-intelligence) | University of Colorado Boulder | B | 85 (87.2) | 84.68 | 79.67 | 1365 | $16,150 | NE | 2026-12-16 |
| 43 | degree | [Master of Information Science & Technology (AI & Machine Intelligence)](https://aki1k.com/education/pathway/university-of-tokyo-msc-information-science-ai) | The University of Tokyo (Graduate School of IST) | B | 85 (87.2) | 84.52 | 73.67 | 1365 | $85,650 | NE | 2026-12-18 |
| 44 | degree | [Master of Data Science and Artificial Intelligence (MDSAI — Co-op)](https://aki1k.com/education/pathway/university-of-waterloo-mdsai-co-op) | University of Waterloo | B | 85 (86.8) | 84.76 | 81.83 | 788 | $103,400 | NE | 2026-12-13 |
| 45 | credential | [MITx MicroMasters Program in Statistics and Data Science](https://aki1k.com/education/pathway/mitx-micromasters-statistics-data-science) | MITx (edX) | B | 85 (86.8) | 84.04 | 66.33 | 997 | $1,500 | NE | 2026-12-16 |
| 46 | apprenticeship | [Multiverse Applied AI & Data Fellowship (Employer-Sponsored Apprenticeship)](https://aki1k.com/education/pathway/multiverse-applied-ai-data-apprenticeship) | Multiverse | B | 85 (86.4) | 84.68 | 81.17 | 788 | $0 | NE | 2026-12-16 |
| 47 | degree | [Master of Science in Artificial Intelligence (MSc AI)](https://aki1k.com/education/pathway/nus-singapore-msc-artificial-intelligence) | National University of Singapore (NUS Computing) | B | 85 (86.25) | 84.84 | 84.33 | 1365 | $118,500 | NE | 2026-12-13 |
| 48 | apprenticeship | [42 Network — Tuition-Free Peer-to-Peer Software & AI Engineering Curriculum](https://aki1k.com/education/pathway/42-network-tuition-free-peer-engineering) | 42 Network (50+ Global Campuses) | B | 85 (86.25) | 84.52 | 77.33 | 788 | $42,000 | NE | 2026-12-16 |
| 49 | degree | [Master of Computer and Information Technology (MCIT Online — AI Electives)](https://aki1k.com/education/pathway/upenn-mcit-online-ai-electives) | University of Pennsylvania (Penn Engineering) | B | 85 (85.95) | 84.6 | 77.33 | 788 | $37,700 | NE | 2026-12-15 |
| 50 | degree | [MSc in Artificial Intelligence](https://aki1k.com/education/pathway/university-of-amsterdam-msc-artificial-intelligence) | University of Amsterdam (UvA) | B | 85 (85.75) | 84.92 | 84.83 | 1365 | $148,050 | NE | 2026-12-12 |
| 51 | credential | [Machine Learning Specialization (Stanford Online & DeepLearning.AI)](https://aki1k.com/education/pathway/stanford-deeplearning-machine-learning-specialization) | Stanford Online / Coursera | B | 85 (85.65) | 83.8 | 61.5 | 788 | $147 | NE | 2026-12-18 |
| 52 | degree | [Master of Science in Intelligence Science and Technology](https://aki1k.com/education/pathway/peking-university-ms-intelligence-science) | Peking University (School of Intelligence Science & Technology) | B | 85 (85.4) | 84.76 | 83 | 1365 | $75,550 | NE | 2026-12-12 |
| 53 | degree | [Master of Science in Engineering (MSE) in Computer Science & Engineering](https://aki1k.com/education/pathway/university-of-michigan-mse-computer-science-engineering) | University of Michigan | A | 84.95 (84.95) | 84.71 | 82.5 | 1365 | $189,235 | $141,000 (2025, n=195) | 2026-12-15 |
| 54 | degree | [MSc in Machine Learning](https://aki1k.com/education/pathway/kth-stockholm-msc-machine-learning) | KTH Royal Institute of Technology (Stockholm) | B | 84.95 (84.95) | 84.71 | 81.33 | 1264 | $119,750 | NE | 2026-12-12 |
| 55 | degree | [MSc in Computer Science (Artificial Intelligence Technology Track)](https://aki1k.com/education/pathway/tu-delft-msc-computer-science-ai-tech) | Delft University of Technology (TU Delft) | B | 84.9 (84.9) | 84.67 | 83.17 | 997 | $135,950 | NE | 2026-12-12 |
| 56 | degree | [Master of Engineering in Electrical Engineering and Computer Science (Course 6-4 AI)](https://aki1k.com/education/pathway/mit-meng-eecs-ai-decision-making) | Massachusetts Institute of Technology (MIT) | A | 84.75 (84.75) | 84.85 | 89.67 | 1365 | $145,435 | $165,000 (2025, n=245) | 2026-12-15 |
| 57 | executive | [Executive Certificate in AI Governance & Enterprise Leadership](https://aki1k.com/education/pathway/nus-iss-executive-certificate-ai-leadership) | NUS Institute of Systems Science (NUS-ISS) | B | 84.75 (84.75) | 84.13 | 81.17 | 687 | $4,200 | NE | 2026-12-14 |
| 58 | degree | [MS in Data Science (AI & Machine Learning Track)](https://aki1k.com/education/pathway/nyu-center-for-data-science-msds) | New York University (Center for Data Science) | A | 84.7 (84.7) | 84.64 | 84.33 | 997 | $209,735 | $142,000 (2025, n=152) | 2026-12-15 |
| 59 | executive | [AI for Business Specialization (Wharton Online)](https://aki1k.com/education/pathway/wharton-online-ai-for-business-specialization) | The Wharton School, University of Pennsylvania | B | 84.5 (84.5) | 83.42 | 71.67 | 687 | $120 | NE | 2026-12-16 |
| 60 | degree | [Professional Master’s Program (PMP) in Computer Science & Engineering](https://aki1k.com/education/pathway/university-of-washington-pmp-computer-science) | University of Washington (Paul G. Allen School) | B | 84.1 (84.1) | 84.09 | 84.67 | 1365 | $44,800 | NE | 2026-12-15 |
| 61 | executive | [Artificial Intelligence: Implications for Business Strategy](https://aki1k.com/education/pathway/mit-sloan-ai-implications-business-strategy) | MIT Sloan School of Management & CSAIL | B | 83.75 (83.75) | 82.97 | 78.33 | 997 | $3,500 | NE | 2026-12-16 |
| 62 | executive | [Oxford Artificial Intelligence Programme](https://aki1k.com/education/pathway/oxford-said-artificial-intelligence-programme) | Saïd Business School, University of Oxford | B | 83.35 (83.35) | 82.6 | 76.5 | 687 | $3,100 | NE | 2026-12-15 |
| 63 | degree | [Master of Computer Science (Artificial Intelligence Specialization)](https://aki1k.com/education/pathway/university-of-melbourne-master-computer-science) | University of Melbourne | A | 83.15 (83.15) | 82.98 | 80.83 | 997 | $173,000 | AUD 68,000 (~$44,206 USD) [proxy] (2025, n=310) | 2026-12-13 |
| 64 | executive | [Transforming Your Business with AI](https://aki1k.com/education/pathway/insead-transforming-business-with-ai) | INSEAD Executive Education | B | 83.1 (83.1) | 82.29 | 74.67 | 687 | $2,800 | NE | 2026-12-15 |
| 65 | executive | [Stanford GSB — Leading with AI & Digital Transformation](https://aki1k.com/education/pathway/stanford-gsb-executive-ai-business-transformation) | Stanford Graduate School of Business | B | 79.55 (79.55) | 79.11 | 78 | 687 | $16,000 | NE | 2026-12-15 |
| 66 | credential | [LangChain Academy — Stateful Multi-Agent Systems & Human-in-the-Loop](https://aki1k.com/education/pathway/langchain-academy-langgraph-agent-engineering) | LangChain | C | 70 (86.5) | 70 | 89.5 | 997 | $30 | NE | 2026-12-19 |
| 67 | credential | [Weights & Biases — LLM Evaluation, Tracing & Production Agents Courses](https://aki1k.com/education/pathway/weights-biases-ai-engineering-evals-courses) | Weights & Biases (W&B) | C | 70 (86.25) | 70 | 85.67 | 997 | $0 | NE | 2026-12-17 |

## Separated Blueprint Lane — Unvalidated Self-Directed Tracks (in_composite=false, 6 tracks)

> Moved outside the validated core composite in EDUCATION-LOCK-002 while remaining Navigator-visible for cost/ROI comparison.

| Lane # | Blueprint | Provider | Tier | Score | Agentic | 6-Artifacts | ATS Roles |
|---:|---|---|---:|---:|---:|---:|---:|
| BP-1 | Agentic Portfolio Track 1: Production MCP Server + Tool-Use Eval Suite | Open Protocol Blueprint (MCP Spec + GitHub + Cloudflare Workers) | B | 85 | 95 | 6/6 | 997 |
| BP-2 | Agentic Portfolio Track 2: Multi-Agent A2A Orchestration & Safety Red-Teaming | Open Protocol Blueprint (A2A Spec + Inspect AI / UK AISI Evals) | B | 85 | 96.67 | 6/6 | 997 |
| BP-3 | Agentic Portfolio Track 3: Open-Weights Quantization, vLLM & Edge Inference | Open Systems Blueprint (vLLM + llama.cpp + Hugging Face) | B | 85 | 82 | 3/6 | 788 |
| BP-4 | Agentic Portfolio Track 4: Hybrid Grounded RAG, Citation Verification & Guardrails | Open Architecture Blueprint (OpenTelemetry + Hybrid Vector/BM25 + Guardrails) | B | 85 | 89.67 | 5/6 | 997 |
| BP-5 | Agentic Portfolio Track 6: Domain AI Product Audit & NIST/EU AI Act Compliance Pack | Open Governance Blueprint (NIST AI RMF + EU AI Act + ISO/IEC 42001) | B | 85 | 86.67 | 4/6 | 997 |
| BP-6 | Agentic Portfolio Track 5: Reproducible Research Paper Implementation & Ablation | Open Science Blueprint (Papers With Code / ML Reproducibility Challenge) | B | 85 | 80.33 | 3/6 | 997 |

## Ranking of the Rankers (ror-edu-v1.0 · SHA-256: `9ec42a2dd6643f`)

| Rank | Ranker | Category | Score | Paid Independence | Machine Access |
|---:|---|---|---:|---:|---:|
| 1 | [CSRankings (Emery Berger / UMass)](https://csrankings.org/) | Research Metric | 90 | 100 | 94 |
| 2 | [ASI SI — SI-LEARN100 (Self-Audit · Capped)](https://aki1k.com/education) | ASI SI Self-Audit | 86 (capped <=86) | 100 | 98 |
| 3 | [Class Central (Online Course & MOOC Aggregator)](https://www.classcentral.com/subject/ai) | MOOC & Credential Directory | 77.1 | 72 | 68 |
| 4 | [Financial Times Executive Education Rankings](https://rankings.ft.com/rankings/2958/executive-education-open-2024) | University Ranker | 71.6 | 78 | 50 |
| 5 | [Times Higher Education (THE) — Computer Science](https://www.timeshighereducation.com/world-university-rankings/by-subject) | University Ranker | 70.6 | 62 | 54 |
| 6 | [QS World University Rankings (Data Science & AI)](https://www.topuniversities.com/university-subject-rankings/data-science-artificial-intelligence) | University Ranker | 68.75 | 56 | 52 |
| 7 | [U.S. News Best Graduate Schools (Artificial Intelligence)](https://www.usnews.com/best-graduate-schools/top-science-schools/artificial-intelligence-rankings) | University Ranker | 61.65 | 64 | 44 |
| 8 | [Coursera Catalog & Popularity Rankings](https://www.coursera.org/browse/data-science/machine-learning) | MOOC & Credential Directory | 56.9 | 28 | 56 |
| 9 | [edX (2U) Course & MicroMasters Directory](https://www.edx.org/learn/artificial-intelligence) | MOOC & Credential Directory | 54.6 | 26 | 52 |

---
License: CC-BY-4.0 | ASI SI — Superintelligence Index (https://aki1k.com/education)
