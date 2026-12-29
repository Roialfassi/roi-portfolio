/**
 * ============================================
 * PORTFOLIO DATA CONFIGURATION
 * ============================================
 * Roi Alfassi - AI Engineer Portfolio
 */

const portfolioData = {
    // ==========================================
    // PERSONAL INFORMATION
    // ==========================================
    personal: {
        name: "Roi Alfassi",
        title: "Production AI & GenAI Engineer · AI & Data Architecture",
        tagline: "Shipping Production GenAI Systems",
        description: "I architect and ship production GenAI assistants, verification-first agent pipelines, and large-scale data & ML systems in Python. At AIO Systems, I lead client technical discovery and own the AI and data architecture end-to-end across a global telecom IoT platform.",
        email: "roialfassi@gmail.com",
        github: "https://github.com/Roialfassi",
        linkedin: "https://www.linkedin.com/in/roi-alfassi/",
        location: "Haifa, Israel",
        available: false, // No badge
        cvFile: "Resources/Roi_Alfassi_2026.pdf"
    },

    // ==========================================
    // SERVICES / WHAT I DO
    // ==========================================
    services: [
        {
            title: "Production GenAI & Agentic Systems",
            description: "Architecting tool-calling assistants, MCP integrations, and hybrid RAG over structured and unstructured data — instrumented with custom evals, guardrails, and LLM usage/cost telemetry.",
            icon: "ai",
            highlights: ["OpenAI Responses API", "MCP & Tool Calling", "End-to-End RAG", "Evals & Guardrails"]
        },
        {
            title: "Data Architecture & Predictive ML",
            description: "Owning cloud data warehouses and Python ETL/ELT pipelines at ~1B-row scale across 10+ sources, powering production forecasting models and anomaly-detection analytics.",
            icon: "data",
            highlights: ["~1B-Row Data Warehouse", "Python ETL / ELT", "XGBoost in Production", "Azure & AWS"]
        },
        {
            title: "End-to-End Product Engineering",
            description: "Shipping complete applications across web (TypeScript, React, Vue), desktop (Python/PyQt, Electron, C#), and Android/TV (Kotlin, Jetpack Compose) built for real-world usability and accessibility.",
            icon: "code",
            highlights: ["Python & FastAPI", "TypeScript / React / Vue", "Kotlin & Compose", "Desktop & BLE"]
        },
        {
            title: "Applied AI Research & Speaking",
            description: "Translating empirical NLP and Human–AI Interaction research into rigorous system design and technical talks — backed by three first-author publications (IJHCI), the 2025 Research Excellence Award, and academic lecturing.",
            icon: "research",
            highlights: ["3× First-Author (IJHCI)", "LLM Stylometry (LPA)", "Human–AI Interaction", "Lectures & Workshops"]
        }
    ],

    // ==========================================
    // ABOUT SECTION
    // ==========================================
    about: {
        paragraphs: [
            "My engineering trajectory spans mission-critical test automation at Rafael Advanced Defense Systems, building cloud NLP infrastructure and annotation platforms for Israel's National NLP Program (NNLP-IL) at Webiks, and today owning AI and data architecture at AIO Systems. Working directly with global telecom clients, I re-architected our production AI assistant on the OpenAI Responses API with MCP tool-calling and multi-source RAG, own our ~1B-row data warehouse, and deployed production XGBoost fuel-consumption forecasting across remote African sites — instrumented end-to-end with LLM usage and cost telemetry.",
            "Alongside industry work, I completed my M.Sc. in Information Systems at the University of Haifa (GPA 90, Thesis 95) — authoring three first-author publications including IJHCI (Taylor & Francis) on generative AI, Latent Personal Analysis (LPA) stylometry, and human–AI interaction, receiving the 2025 Research Excellence Award, and lecturing at the University of Haifa, Atid College, and international venues (ACM IUI). Outside work, I build practical, local-first tools for developers and real people — from verification harnesses for coding agents to elder-accessible TV and Bluetooth medical apps built for my family."
        ]
    },

    // ==========================================
    // SKILLS / TECH STACK
    // ==========================================
    skills: [
        // GenAI & Agents
        { name: "OpenAI & Claude APIs", icon: "llm", category: "genai" },
        { name: "MCP & Tool Calling", icon: "ai", category: "genai" },
        { name: "RAG & Vector DBs", icon: "sql", category: "genai" },
        { name: "LLM Evals & Guardrails", icon: "shield", category: "genai" },
        { name: "Ollama & vLLM", icon: "terminal", category: "genai" },
        // ML, NLP & Data
        { name: "PyTorch & Hugging Face", icon: "ai", category: "ml_data" },
        { name: "XGBoost & scikit-learn", icon: "chart", category: "ml_data" },
        { name: "NLP & Embeddings", icon: "nlp", category: "ml_data" },
        { name: "SQL & Data Warehousing", icon: "sql", category: "ml_data" },
        { name: "Python ETL & Pandas", icon: "pandas", category: "ml_data" },
        // Cloud & Infrastructure
        { name: "Azure & Azure OpenAI", icon: "cloud", category: "cloud_ops" },
        { name: "AWS (EC2, S3)", icon: "aws", category: "cloud_ops" },
        { name: "Docker & Kubernetes", icon: "docker", category: "cloud_ops" },
        { name: "GitHub Actions CI/CD", icon: "git", category: "cloud_ops" },
        // Languages & Frameworks
        { name: "Python & FastAPI", icon: "python", category: "dev" },
        { name: "TypeScript · React · Vue", icon: "javascript", category: "dev" },
        { name: "Kotlin & Jetpack Compose", icon: "kotlin", category: "dev" },
        { name: "C# / .NET", icon: "code", category: "dev" }
    ],

    // ==========================================
    // FEATURED WORK (Apps + Projects Combined)
    // ==========================================
    featuredWork: [
        // ===== ROW 1: FLAGSHIP TV APP & AI SYSTEMS =====
        {
            id: "iptv-tv",
            type: "app",
            category: "apps",
            title: "Alfassi TV",
            description: "Android TV app with elder-friendly 'Easy Mode'. Large buttons, simple navigation, and familiar channel switching for accessibility.",
            image: null, // Use logo instead
            icon: "Resources/app_logo.jpg",
            previewImage: "assets/images/iptv_tv_app.png",
            previewNote: "Currently in Google Play Closed Beta — preview the elder-friendly Easy Mode TV interface above, open Google Play if you're an invited tester, or request beta access.",
            platform: "Android TV",
            downloadFile: "https://play.google.com/apps/internaltest/4698715405678683216",
            githubUrl: null,
            liveUrl: null,
            tags: ["Kotlin", "Android TV", "Leanback", "Accessibility"],
            featured: true
        },
        {
            id: "dimmer",
            type: "project",
            category: "ai",
            title: "dimmer — Agentic Coding Harness",
            description: "Verification-first pipeline for AI coding agents (Claude Code, Codex, OpenCode). Isolates runs in git worktrees, guards test and CI files against tampering, evaluates out-of-repo holdout tests, and enforces budget limits.",
            image: null,
            icon: null,
            glyph: "agent",
            platform: "Agent Harness",
            downloadFile: null,
            githubUrl: "https://github.com/Roialfassi/Software-Factory-Example",
            liveUrl: null,
            tags: ["TypeScript", "AI Agents", "Holdout Evals", "Git Worktrees"],
            featured: true
        },
        {
            id: "recipe-assistant",
            type: "project",
            category: "ai",
            title: "Recipe Chat Assistant",
            description: "Multi-provider AI cooking assistant supporting 8 cloud and local LLM backends (OpenAI, Anthropic, Gemini, Ollama). Features live token streaming, multimodal dish-photo input, Pydantic structured schemas, SQLite pantry planning, and CLI/REST modes.",
            image: null,
            icon: null,
            glyph: "sparkles",
            platform: "Desktop & API",
            downloadFile: null,
            githubUrl: "https://github.com/Roialfassi/Recipe-Chat-Assistant-Application",
            liveUrl: null,
            tags: ["Python", "LLMs & Multimodal", "Pydantic", "PyQt5", "SQLite"],
            featured: true
        },
        // ===== ROW 2: HEBREW NLP & CROSS-PLATFORM STREAMING APPS =====
        {
            id: "nlp-il-index",
            type: "project",
            category: "ai",
            title: "NLP IL Index",
            description: "Bilingual (Hebrew/English) NLP resource index and leveled learning roadmap cataloging 488 schema-validated corpora, models, benchmarks, and papers with instant client-side search and automated CI validation.",
            image: null,
            icon: null,
            glyph: "language",
            platform: "Web App",
            downloadFile: null,
            githubUrl: "https://github.com/Roialfassi/NLP-IL-INDEX",
            liveUrl: "https://roialfassi.github.io/NLP-IL-INDEX/",
            tags: ["Vue 3", "NLP", "Hebrew AI", "Fuse.js", "CI Validation"],
            featured: true
        },
        {
            id: "iptv-phone",
            type: "app",
            category: "apps",
            title: "Alfassi Phone TV",
            description: "IPTV streaming app for Android built with Kotlin and Jetpack Compose. M3U playlist support, Chromecast integration, favorites, history, and offline downloads.",
            image: null, // Use logo instead
            icon: "Resources/app_logo.jpg",
            previewImage: "assets/images/iptv_phone_app.png",
            previewNote: "Currently in Google Play Closed Beta — preview the mobile streaming & Chromecast interface above, open Google Play if you're an invited tester, or request beta access.",
            platform: "Android",
            downloadFile: "https://play.google.com/apps/internaltest/4701693477024329318",
            githubUrl: null,
            liveUrl: null,
            tags: ["Kotlin", "Jetpack Compose", "ExoPlayer", "Chromecast"],
            featured: true
        },
        {
            id: "iptv-desktop",
            type: "app",
            category: "apps",
            title: "IPTV Saba",
            description: "Desktop IPTV application with multi-profile support, channel favorites, watch history, and 'Easy Mode' for elderly users.",
            image: null, // Use logo instead
            icon: "Resources/iptv-logo2.ico",
            platform: "Windows",
            downloadFile: "https://github.com/Roialfassi/IPTV-Saba/releases/download/v1.0.0/IPTV-Saba.exe",
            releaseUrl: "https://github.com/Roialfassi/IPTV-Saba/releases/tag/v1.0.0",
            githubUrl: "https://github.com/Roialfassi/IPTV-Saba",
            liveUrl: null,
            tags: ["Python", "PyQt", "VLC", "Multi-Profile"],
            featured: true
        },
        // ===== ROW 3: HARDWARE / BLE, LOCAL-FIRST & EDTECH =====
        {
            id: "pulseguard",
            type: "project",
            category: "apps",
            title: "PulseGuard",
            description: "Elder-accessible Windows desktop app reading blood pressure from Omron monitors over Bluetooth LE. Engineered around mid-inflation BLE radio drops to deliver zero-jargon, actionable health feedback.",
            image: null,
            icon: null,
            glyph: "pulse",
            platform: "Windows",
            downloadFile: null,
            githubUrl: "https://github.com/Roialfassi/Pulseguard",
            liveUrl: null,
            tags: ["C# / .NET", "Bluetooth LE", "Health Tech", "Accessibility"],
            featured: true
        },
        {
            id: "smart-gallery",
            type: "project",
            category: "apps",
            title: "Smart Gallery Timeline",
            description: "Local-first photo timeline that discovers trips, places, and years across existing folders. Search in natural language, browse interactive trip views, and generate slideshows or videos over a local SQLite catalog — 100% offline.",
            image: null,
            icon: null,
            glyph: "gallery",
            platform: "Desktop App",
            downloadFile: null,
            githubUrl: "https://github.com/Roialfassi/Smart-Gallery-Timeline",
            liveUrl: null,
            tags: ["JavaScript", "Node.js", "Electron", "SQLite", "Local-First"],
            featured: true
        },
        {
            id: "csharp-learning",
            type: "project",
            category: "web",
            title: "C# & C Learning Platform",
            description: "Interactive Hebrew-first (RTL) learning platform featuring two complete 15-module courses in C# and C — with theory lessons, quizzes, mini-projects, and an in-browser C compiler with automated exercise grading.",
            image: null,
            icon: null,
            glyph: "education",
            platform: "Web App",
            downloadFile: null,
            githubUrl: "https://github.com/Roialfassi/csharp-learning-site",
            liveUrl: "https://roialfassi.github.io/csharp-learning-site/",
            tags: ["React 19", "TypeScript", "In-Browser Compiler", "EdTech"],
            featured: true
        },
        // ===== MORE PROJECTS (Tools, Data & Finance) =====
        {
            id: "prompt-queue",
            type: "project",
            category: "ai",
            title: "PromptQueueRunner",
            description: "CLI tool for batch processing prompts with local LLMs. Queue prompts, customize system roles, and automate response generation.",
            image: null, // Use logo instead
            icon: "assets/images/PromptQueueRunner.webp",
            iconZoom: 2.1, // Crop into the central "R" emblem at icon size
            iconFocus: "50% 36%",
            platform: "CLI Tool",
            downloadFile: null,
            githubUrl: "https://github.com/Roialfassi/PromptQueueRunner",
            liveUrl: null,
            tags: ["Python", "LLM", "CLI", "Automation"],
            featured: false
        },
        {
            id: "world-temp",
            type: "project",
            category: "web",
            title: "Global Temperature Dashboard",
            description: "Interactive data visualization of global temperature changes. D3.js-powered world maps, bubble charts, line graphs, and scatterplots with time-series animation.",
            image: null, // Use logo instead
            icon: "assets/images/WorldTemp.webp",
            iconZoom: 1.6, // Focus on the globe artwork, crop caption text
            iconFocus: "50% 40%",
            platform: "Web App",
            downloadFile: null,
            githubUrl: "https://github.com/Roialfassi/ViZ_Project",
            liveUrl: "https://roialfassi.github.io/ViZ_Project/",
            tags: ["D3.js", "JavaScript", "Data Visualization"],
            featured: false
        },
        {
            id: "stock-comparator",
            type: "project",
            category: "web",
            title: "Stock Comparator",
            description: "Streamlit app for comparing historical performance of stocks, ETFs, and index funds. Interactive charts and comparative analytics.",
            image: null, // Use glyph icon instead
            icon: null,
            glyph: "chart",
            platform: "Web App",
            downloadFile: null,
            githubUrl: "https://github.com/Roialfassi/Stock_Comparator",
            liveUrl: "https://stock-comparator.streamlit.app/",
            tags: ["Python", "Streamlit", "Finance", "yFinance"],
            featured: false
        },
        {
            id: "buying-vs-renting",
            type: "project",
            category: "web",
            title: "Buying vs. Renting Calculator",
            description: "Financial decision tool comparing buying vs. renting a home over time — modeling opportunity cost and investment returns, not just monthly payments. Break-even analysis, regional presets, and shareable scenario URLs.",
            image: null, // Use logo instead
            icon: "Resources/buyingvsrenting.jpg",
            iconZoom: 1.3, // Tighten framing on the house illustration
            platform: "Web App",
            downloadFile: null,
            githubUrl: "https://github.com/Roialfassi/BuyingVsRenting",
            liveUrl: "https://roialfassi.github.io/BuyingVsRenting/",
            tags: ["TypeScript", "Vite", "Fluent UI", "Finance"],
            featured: false
        },
        {
            id: "personal-finances",
            type: "project",
            category: "web",
            title: "Salary Budget Splitter",
            description: "Local-first budgeting app that turns take-home pay into a practical monthly budget. Multiple pay frequencies, budget templates (50/30/20, Ramsey, savings/debt-focused), one-click balancing, and CSV/JSON export — fully browser-based, no backend.",
            image: null, // Use glyph icon instead
            icon: null,
            glyph: "wallet",
            platform: "Web App",
            downloadFile: null,
            githubUrl: "https://github.com/Roialfassi/PersonalFinances",
            liveUrl: "https://roialfassi.github.io/PersonalFinances/",
            tags: ["React", "TypeScript", "Vite", "Finance"],
            featured: false
        },
        {
            id: "weight-calculator",
            type: "project",
            category: "web",
            title: "Weight Loss Calculator",
            description: "Web app for calculating weight loss timelines, walking goals, BMI, and calorie deficits. Dark mode and health-aware warnings.",
            image: null, // Use glyph icon instead
            icon: null,
            glyph: "health",
            platform: "Web App",
            downloadFile: null,
            githubUrl: "https://github.com/Roialfassi/weight-loss-calculator",
            liveUrl: "https://roialfassi.github.io/weight-loss-calculator/",
            tags: ["React", "JavaScript", "Health"],
            featured: false
        }
    ],

    // ==========================================
    // PUBLICATIONS
    // ==========================================
    publications: [
        {
            id: "fanfiction-ai",
            title: "Fanfiction in the Age of AI: Community Perspectives on Creativity, Authenticity and Adoption",
            journal: "IJHCI · Taylor & Francis · Vol. 42(5)",
            year: "2025",
            badge: "8+ Citations",
            description: "First-author journal article in the International Journal of Human–Computer Interaction (pp. 3062–3094) investigating how 157 creative writing community members perceive AI-generated content — authenticity, creativity, transparency, and adoption.",
            url: "https://doi.org/10.1080/10447318.2025.2531272",
            linkLabel: "Journal (DOI)",
            secondaryUrl: "https://arxiv.org/abs/2506.18706",
            secondaryLabel: "arXiv",
            tags: ["GenAI", "NLP", "HCI", "Taylor & Francis"]
        },
        {
            id: "hai-gen",
            title: "Online Storytelling Spaces: Exploring Participants' Perceptions of Overt and Covert AI Agents",
            journal: "HAI-Gen · ACM IUI 2025 · CEUR-WS Vol-3957",
            year: "2025",
            description: "First-author workshop paper (pp. 225–235) examining how participants evaluate visible (overt) versus hidden (covert) AI agents in collaborative storytelling environments. Presented at ACM IUI 2025, Cagliari, Italy.",
            url: "https://ceur-ws.org/Vol-3957/HAI-GEN-paper04.pdf",
            linkLabel: "Read PDF",
            tags: ["Human-AI Interaction", "AI Agents", "ACM IUI 2025"]
        },
        {
            id: "netscix-fanfiction",
            title: "Identifying Differences Between Human- and AI-Generated Fanfiction Stories",
            journal: "NetSci-X 2025 · IIT Indore",
            year: "2025",
            description: "First-author network-science study quantifying stylistic and structural signatures distinguishing human-written and LLM-generated stories via Latent Personal Analysis (LPA), embeddings, clustering, and classification.",
            url: "https://netscix2025.iiti.ac.in/wp-content/uploads/2023/11/Abstract-BooK.pdf",
            linkLabel: "Proceedings",
            tags: ["LLM Detection", "LPA", "NLP", "Network Science"]
        }
    ],

    // ==========================================
    // WAYS TO COLLABORATE (Contact Section)
    // ==========================================
    collaborations: [
        {
            number: "01",
            icon: "mic",
            title: "Lectures & Team Workshops",
            badge: "Hebrew & English",
            description: "Keynotes, company tech talks, academic guest lectures, and hands-on sessions on production GenAI, MCP & tool-calling, RAG architecture, and verification-first agentic coding.",
            topics: ["Agentic Coding & Harnesses", "Production RAG & MCP", "Human–AI Interaction"],
            venues: "Past speaking & teaching: ACM IUI 2025 (Cagliari) · NetSci-X 2025 · University of Haifa · Atid College",
            sampleTalks: [
                {
                    title: "From Chatbot to Production Agent: MCP, Tool-Calling & Hybrid RAG at Scale",
                    format: "Keynote / R&D Deep-Dive"
                },
                {
                    title: "Verification-First Agentic Coding: Guarding Tests, Holdout Evals & Token Budgets",
                    format: "Hands-On Team Workshop"
                },
                {
                    title: "Human vs. AI Writing: What Stylometry (LPA) Detects & How Communities React",
                    format: "Research & Product Talk"
                }
            ],
            ctaLabel: "Invite to speak",
            subject: "Speaking / Workshop Inquiry"
        },
        {
            number: "02",
            icon: "compass",
            title: "1:1 AI & Data Advisory",
            badge: "Limited Availability · HE / EN",
            description: "Occasional architecture reviews and 1:1 consultations for founders and engineering teams — untangling RAG reliability, LLM evals & cost telemetry, local/on-prem LLMs, or ETL & data warehouse design.",
            topics: ["Architecture Review", "RAG & Eval Audits", "Data & ML Strategy"],
            ctaLabel: "Ask about advising",
            subject: "1:1 AI / Data Consultation Inquiry"
        },
        {
            number: "03",
            icon: "build",
            title: "Select Custom Builds & MVPs",
            badge: "Select Projects · HE / EN",
            description: "Well-scoped end-to-end builds when the problem is a strong fit — custom AI assistants, private LLM tools, analytics dashboards, interactive web tools, or desktop, Android & BLE applications.",
            topics: ["AI Assistants & Tools", "Dashboards & Data Apps", "Web · Desktop · Android"],
            ctaLabel: "Discuss a project",
            subject: "Custom Build / Project Inquiry"
        },
        {
            number: "04",
            icon: "network",
            title: "Career, Research & Collaborations",
            badge: "Always Open",
            description: "Glad to connect with engineering leaders, founders, and researchers regarding senior AI & data leadership opportunities, applied NLP/HCI research collaborations, or interesting problems.",
            topics: ["AI & Data Leadership", "Research Collaborations", "Tech Ecosystem"],
            ctaLabel: "Start a conversation",
            subject: "Connecting via Portfolio"
        }
    ],

    // ==========================================
    // SOCIAL LINKS
    // ==========================================
    socialLinks: [
        {
            name: "GitHub",
            url: "https://github.com/Roialfassi",
            icon: "github"
        },
        {
            name: "LinkedIn",
            url: "https://www.linkedin.com/in/roi-alfassi/",
            icon: "linkedin"
        },
        {
            name: "Email",
            url: "mailto:roialfassi@gmail.com",
            icon: "email"
        }
    ]
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = portfolioData;
}
