const PROJECTS = [
    {
        id: 'breadboard-monsters',
        badge: 'Embedded C++ • Hardware',
        title: 'Breadboard Monsters - AVR C++ Microcontroller RPG (Breadboard System)',
        subtitle: 'Pokemon-Inspired Turn-Based RPG on Physical Microcontroller Hardware',
        metrics: ['No OS Overhead', 'Bare-Metal AVR', 'Custom Breadboard I/O'],
        tags: ['C++', 'AVR', 'State Machines', 'Breadboard Hardware', 'GPIO / ISR'],
        repoUrl: '',
        summary: 'Engineered a turn-based RPG in AVR C++ wired to a physical breadboard setup, using concurrent state machines and direct pin manipulation.',
        bullets: [
            'Built a complete turn-based battle loop and overworld state machine running directly on microcontroller hardware without an operating system.',
            'Designed and wired a physical breadboard integrating GPIO pins and display peripherals via SPI and bit-masked register I/O.',
            'Managed strict SRAM and flash memory constraints by packing sprites and combat state data into fixed-width integer structures.'
        ]
    },
    {
        id: 'shopkeeper-sim',
        badge: 'Unity 2D • C# • Gameplay & UI',
        title: 'Shopkeeper Sim - Custom LLM-Driven Isometric 2D Shopkeeper Simulation Game',
        subtitle: 'Player Interactions & UI Systems for an LLM-Driven Shop Sim',
        metrics: ['Player I/O', 'Backend Shop Management', 'Shop UI & HUD'],
        tags: ['Unity 2D', 'C#', 'Player Controller', 'UI / Menu Systems', 'Team Git Flow'],
        repoUrl: 'https://github.com/AlecKBeau/Shopkeeper-Sim',
        summary: 'Co-developed a 2D Unity shopkeeper simulation featuring custom LLM customers; built the core player movement/interaction controller, shelf stocking mechanics, player HUD, and shop UI.',
        bullets: [
            'Co-developed a 2D simulation game in Unity (C#) alongside teammates integrating custom LLM-driven customers for dynamic negotiation and shop economy gameplay.',
            'Engineered 2D player movement, raycast/trigger interaction controllers, and modular shelf functionality for stocking, displaying, and retrieving shop merchandise.',
            'Designed and wired the shop flow, settings navigation, and responsive in-game UI panels interfacing cleanly with the shop state.'
        ]
    },
    {
        id: 'project-arcane',
        badge: 'C++ • CMake • CI/CD',
        title: 'Project Arcane — Custom Terminal C++ Text RPG',
        subtitle: 'Zero-Dependency Console RPG with ANSI Rendering & GitHub Actions Tests',
        metrics: ['4 Classes & Biomes', '20+ Bosses/Enemies', 'GitHub Actions CI'],
        tags: ['C++', 'CMake', 'GitHub Actions', 'JSON Save/Load', 'Manual Pointers', 'ANSI UI'],
        repoUrl: 'https://github.com/AlecKBeau/Project-Arcane',
        summary: 'C++ terminal RPG built with classmates in 5 weeks, featuring live ANSI window resizing, manual pointer memory management, and automated unit tests.',
        bullets: [
            'Co-architected a multi-biome RPG featuring 4 playable character classes, 4 companion mechanics, and 20+ enemies/bosses.',
            'Managed dynamic inventory and equipment slots using low-level double pointers (Item**) verified leak-free with automated test suites.',
            'Built a JSON save/load serialization engine and cross-platform CMake build pipeline integrated with GitHub Actions CI.'
        ]
    },
    {
        id: 'project-frontier',
        badge: 'Unity 2D • C# • Solo Dev',
        title: 'Project Frontier — 2D Tactical Hybrid Game',
        subtitle: 'Grid-Based Tactical Board & Tower Defense Hybrid',
        metrics: ['Solo Development', 'Passion Project', 'WIP'],
        tags: ['Unity 2D', 'C#', 'Git', 'Unity Systems', 'Aseprite'],
        repoUrl: '',
        summary: '2D tactical game combining lane-defense wave mechanics with turn-based grid movement, featuring custom Aseprite pixel art and modular C# scripts.',
        bullets: [
            'Pivoted cleanly from a real-time tower defense prototype into a tactical grid hybrid.',
            'Engineered modular C# systems including CurrencyManager, WaveSpawner, and interactive tile placement validation.',
            'Designed custom pixel art towers and HUD assets in Aseprite wired to responsive TextMeshPro UI panels.'
        ]
    },
    {
        id: 'dnd-sheets',
        badge: 'JavaScript • HTML • CSS PWA',
        title: 'DnD Sheets — Character Tracker PWA',
        subtitle: 'Hand-Coded Progressive Web App with Multi-Key Sorting & RegEx Parsers',
        metrics: ['Zero Frameworks', 'Offline PWA', 'Multi-Key Sorter'],
        tags: ['JavaScript', 'HTML', 'CSS Grid', 'JSON Schema', 'RegEx', 'PWA'],
        repoUrl: 'https://github.com/abeau010/DnD-Sheets',
        summary: 'Streamlined Progressive Web App built from scratch to track campaign stats, spell slots, and class action uses.',
        bullets: [
            'Designed a clean JSON schema storing character attributes, spell levels, hit points, and inventory without relying on bulky frontend frameworks.',
            'Implemented multi-key sorting (grouping spells by level tier first, then alphabetically) and RegEx rule formatting.',
            'Built collapsible 5etools-inspired cards using responsive CSS Grid for fast mobile and desktop table play.'
        ]
    }
];

function showToast(msg) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-msg');
    toastMsg.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(label)).catch(() => fallbackCopy(text, label));
    } else {
        fallbackCopy(text, label);
    }
}

function fallbackCopy(text, label) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    showToast(label);
}

function renderProjects() {
    const container = document.getElementById('projects-container');
    container.innerHTML = '';

    PROJECTS.forEach(p => {
        const card = document.createElement('article');
        card.className = 'surface-card project-card';

        const metricsHtml = p.metrics.map(m => `<span class="metric-chip">${m}</span>`).join('');
        const tagsHtml = p.tags.map(t => `<span class="skill-tag">${t}</span>`).join('');
        const repoLinkHtml = p.repoUrl
            ? `<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="repo-link-btn">GitHub ↗</a>`
            : '';

        card.innerHTML = `
            <span class="card-badge">${p.badge}</span>
            <h2 class="card-title">${p.title}</h2>
            <p class="card-subtitle">${p.subtitle}</p>
            <p class="card-summary">${p.summary}</p>
            <div class="metrics-row">${metricsHtml}</div>
            <div class="card-footer">
                <div class="tags-row">${tagsHtml}</div>
                <div class="card-actions">
                    ${repoLinkHtml}
                    <button type="button" data-inspect="${p.id}" class="inspect-btn">
                        <span>More Info</span>
                        <span>→</span>
                    </button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });

    document.querySelectorAll('.inspect-btn[data-inspect]').forEach(btn => {
        btn.addEventListener('click', () => {
            openProjectModal(btn.getAttribute('data-inspect'));
        });
    });
}

function openProjectModal(projId) {
    const p = PROJECTS.find(item => item.id === projId);
    if (!p) return;

    document.getElementById('modal-badge').textContent = p.badge;
    document.getElementById('modal-title').textContent = p.title;
    document.getElementById('modal-bullets').innerHTML = p.bullets.map(b => `<li>${b}</li>`).join('');

    const modalRepoBtn = document.getElementById('modal-repo-link');
    if (p.repoUrl) {
        modalRepoBtn.href = p.repoUrl;
        modalRepoBtn.style.display = 'inline-flex';
    } else {
        modalRepoBtn.style.display = 'none';
    }

    document.getElementById('project-modal').classList.add('active');
}

function closeProjectModal() {
    document.getElementById('project-modal').classList.remove('active');
}

function openResumeModal() {
    document.getElementById('info-modal').classList.add('active');
}

function closeResumeModal() {
    document.getElementById('info-modal').classList.remove('active');
}

window.addEventListener('DOMContentLoaded', () => {
    renderProjects();

    document.getElementById('btn-copy-email').addEventListener('click', () => {
        copyText('alec@sandyluc.com', 'Copied alec@sandyluc.com to clipboard!');
    });

    document.getElementById('btn-open-resume').addEventListener('click', openResumeModal);
    document.getElementById('modal-copy-email-btn').addEventListener('click', () => {
        copyText('alec@sandyluc.com', 'Copied alec@sandyluc.com to clipboard!');
    });

    document.getElementById('btn-close-modal').addEventListener('click', closeProjectModal);
    document.getElementById('btn-close-info-modal').addEventListener('click', closeResumeModal);

    document.getElementById('project-modal').addEventListener('click', (e) => {
        if (e.target.id === 'project-modal') closeProjectModal();
    });
    document.getElementById('info-modal').addEventListener('click', (e) => {
        if (e.target.id === 'info-modal') closeResumeModal();
    });
});
