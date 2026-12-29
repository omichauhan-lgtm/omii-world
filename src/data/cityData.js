export const cityData = [
    {
        id: 'handshake',
        type: 'cyber',
        category: 'AI EVALUATION · CURRENT',
        title: 'HANDSHAKE AI',
        subtitle: 'AI Evaluation Specialist (Jul 2026 – Present)',
        desc: 'Authoring containerized, offline (Docker) scientific AI evaluation benchmarks across applied mathematics and medicine, complete with reference oracle solutions and automated pytest verifiers validated via oracle/nop harness checks to stump frontier GPT-class LLMs.',
        stats: ['Docker Benchmarks', 'Oracle/NOP Harnesses', 'Frontier LLM Red-Teaming', 'RLHF Alignment'],
        pos: { x: 11, y: 3, z: -7 },
        color: '#10b981',
        links: [
            { label: 'View Resume', url: '/omii-world/resume.pdf' }
        ]
    },
    {
        id: 'langgraph',
        type: 'cyber',
        category: 'UPSTREAM OPEN SOURCE',
        title: 'LANGGRAPH',
        subtitle: 'Open Source Contributor · langchain-ai (Jul 2026 – Present)',
        desc: 'Patched a critical event-loop freezing bug in ToolNode.ainvoke() caused by silent MCP SSE read timeouts using configurable asyncio.wait_for wrappers (PR #8357). Resolved state-channel compilation in binop.py and _fields.py to preserve Pydantic default_factory values with annotated reducers (PR #8361, Issue #5225).',
        stats: ['PR #8357 Merged', 'PR #8361 Merged', 'Python asyncio', 'MCP Tooling'],
        pos: { x: 16, y: 3, z: 6 },
        color: '#06b6d4',
        links: [
            { label: 'GitHub Profile', url: 'https://github.com/omichauhan-lgtm' }
        ]
    },
    {
        id: 'aden',
        type: 'cyber',
        category: 'YC-BACKED OPEN SOURCE',
        title: 'ADEN (YC)',
        subtitle: 'Core Framework Contributor (Feb 2026 – Present)',
        desc: 'Engineered per-key asyncio.Lock synchronization to fix a TOCTOU race condition in checkpointing, refactored synchronous Exa/Apollo tools to native async (httpx.AsyncClient), patched directory traversal across 13 endpoints, and built a DNSSEC validation pipeline plus the Neutrosophic Scoring Module (RFC #7179).',
        stats: ['TOCTOU Lock Fix', 'httpx Async', '13 Security Patches', 'RFC #7179'],
        pos: { x: -12, y: 3, z: 12 },
        color: '#a855f7',
        links: [
            { label: 'GitHub Profile', url: 'https://github.com/omichauhan-lgtm' }
        ]
    },
    {
        id: 'quant',
        type: 'command',
        category: 'FEATURED IN AWESOME QUANT',
        title: 'QUANT TOOLS',
        subtitle: 'Quantitative Finance Tools · Python Library',
        desc: 'Production-grade, type-hinted Python library listed in the curated Awesome Quant catalog. Implements Mean-Variance Optimization (Sharpe Ratio maximization via SciPy SLSQP), parametric Value at Risk (VaR), and Conditional VaR (Expected Shortfall) with automated pytest invariants.',
        stats: ['Awesome Quant Listed', 'SciPy SLSQP', 'VaR & CVaR', 'pytest Verified'],
        pos: { x: -16, y: 3, z: -8 },
        color: '#f59e0b',
        links: [
            { label: 'Source Code', url: 'https://github.com/omichauhan-lgtm/quantitative-finance-tools' }
        ]
    },
    {
        id: 'omi-gateway',
        type: 'command',
        category: 'FLAGSHIP INFRASTRUCTURE',
        title: 'OMI GATEWAY',
        subtitle: 'Sovereign Multi-Provider AI Router',
        desc: 'Low-latency FastAPI routing gateway abstracting OpenAI, Anthropic, DeepSeek, Gemini, and Sarvam AI with BYOK overrides, dynamic provider fallback, deterministic mock testing, shadow evaluation, chaos simulations, and CI governance gates.',
        stats: ['FastAPI + Redis', 'Multi-Provider BYOK', 'Chaos & Red-Team', 'Docker'],
        pos: { x: 0, y: 3, z: 17 },
        color: '#38bdf8',
        links: [
            { label: 'Source Code', url: 'https://github.com/omichauhan-lgtm/omi-gateway' }
        ]
    },
    {
        id: 'nitw',
        type: 'foundry',
        category: 'EDUCATION & LEADERSHIP',
        title: 'NIT WARANGAL',
        subtitle: 'B.Tech (Aug 2023 – May 2027) · Class XII 96%',
        desc: 'Undergraduate at National Institute of Technology, Warangal. Head of PR & Sponsorship for Technozion & Springspree (50+ students & corporate sponsors). Certified in HackerRank SQL (Advanced), J.P. Morgan Quantitative Research, and EA Software Engineering.',
        stats: ['NIT Warangal 2027', 'Class XII: 96%', 'PR & Sponsorship Head', 'SQL Advanced'],
        pos: { x: -4, y: 3, z: -17 },
        color: '#fb7185',
        links: [
            { label: '2D Portfolio', url: 'https://omichauhan-lgtm.github.io/omi-portfolio/' },
            { label: 'LinkedIn', url: 'https://www.linkedin.com/in/omii-chauhan/' }
        ]
    }
]
