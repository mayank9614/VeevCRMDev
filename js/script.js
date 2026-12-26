document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = [...document.querySelectorAll('.nav-links a')];

    const closeMenu = () => {
        if (!hamburger || !navLinks) return;
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'Open navigation menu');
        document.body.classList.remove('menu-open');
    };

    hamburger?.addEventListener('click', () => {
        const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
        hamburger.classList.toggle('active', !isOpen);
        navLinks?.classList.toggle('active', !isOpen);
        hamburger.setAttribute('aria-expanded', String(!isOpen));
        hamburger.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
        document.body.classList.toggle('menu-open', !isOpen);
    });

    navItems.forEach((item) => item.addEventListener('click', closeMenu));

    // The page's own markup is the Salesforce view. Other views replace parts of it.
    const zohoContent = {
        '.hero-content > .eyebrow': 'Zoho Developer | Bengaluru, India',
        '.hero-content h1': 'Building Zoho solutions that simplify everyday work.',
        '.hero-summary': 'I build dynamic widgets, Creator applications, and Deluge automations, connecting Zoho with third-party platforms to turn complex processes into user-friendly tools.',
        '.hero-stats': '<div class="stat"><strong>100K+</strong><span>Records supported by a Creator import app</span></div><div class="stat"><strong>Widgets</strong><span>Dynamic Zoho experiences</span></div><div class="stat"><strong>Deluge</strong><span>Custom workflow automation</span></div>',
        '#about .section-heading h2': 'Built for your business.<br>Connected through Zoho.',
        '#about .about-text': '<p class="lead">I specialize in dynamic Zoho widgets, Deluge scripting, and custom applications that make everyday business processes easier.</p><p>My work spans Zoho CRM customization, Creator development, workflow automation, and integrations with third-party applications through REST APIs and webhooks.</p><p>I have built a Creator application that can import more than 100,000 records, with a focus on practical tools, data accuracy, and reliable delivery.</p>',
        '#experience > .container > .section-title h2': 'My Zoho experience.',
        '#experience > .container > .section-title > p:last-child': 'Dynamic widgets, custom applications, and connected workflows across the Zoho ecosystem.',
        '#expertise .section-title h2': 'What I build with Zoho',
        '#expertise .expertise-grid': [
            ['Dynamic widgets', 'Interactive Zoho widgets tailored to business workflows and user needs.', 'code'],
            ['Creator applications', 'Custom business applications, including an import tool supporting more than 100,000 records.', 'layer-group'],
            ['Deluge automation', 'Custom functions and workflow scripts that reduce repetitive work.', 'gears'],
            ['Connected systems', 'REST APIs and webhooks connecting Zoho with third-party applications.', 'plug']
        ].map(([title, copy, icon], i) => `<article class="expertise-card"><span class="card-number">0${i + 1}</span><i class="fas fa-${icon}" aria-hidden="true"></i><h3>${title}</h3><p>${copy}</p></article>`).join(''),
        '#projects .section-title h2': 'Zoho solutions I have built',
        '#projects .projects-grid': [
            ['Creator development', 'Large-volume record imports', 'A Zoho Creator application capable of importing more than 100,000 records to support business data workflows.', ['Zoho Creator', 'Data imports']],
            ['Widget development', 'Dynamic Zoho widgets', 'Custom widgets that bring interactive, user-friendly experiences into Zoho workflows.', ['Widgets', 'Zoho CRM']],
            ['Integration & automation', 'Connected business workflows', 'Deluge automation and integrations linking Zoho with third-party applications through REST APIs and webhooks.', ['Deluge', 'REST APIs', 'Webhooks']]
        ].map(([label, title, copy, tags]) => `<article class="project-card"><div class="project-top"><span>${label}</span></div><h3>${title}</h3><p>${copy}</p><div class="tech-stack">${tags.map(tag => `<span>${tag}</span>`).join('')}</div></article>`).join(''),
        '#skills .section-heading h2': 'My Zoho development toolkit',
        '#skills .section-heading > p:last-child': 'From custom interfaces and applications to automation, integrations, and data management.',
        '#skills .skills-container': [
            ['Applications', ['Zoho CRM', 'Zoho Creator', 'Zoho Books', 'Zoho Desk', 'Zoho Forms', 'Zoho Flow']],
            ['Development & integration', ['Dynamic widgets', 'Deluge', 'Custom functions', 'REST APIs', 'Webhooks']],
            ['Configuration & delivery', ['Blueprint', 'Approval processes', 'Validation rules', 'Data migration', 'Reports & dashboards', 'Testing & support']]
        ].map(([title, tags]) => `<div class="skills-category"><h3>${title}</h3><ul class="skills-list">${tags.map(tag => `<li>${tag}</li>`).join('')}</ul></div>`).join(''),
        '#contact .contact-card > div:first-child > p:last-child': 'Let&#39;s discuss Zoho widgets, Creator applications, Deluge automation, and integrations for your business.'
    };
    const personalContent = {
        '.hero-content > .eyebrow': 'Personal projects | Bengaluru, India',
        '.hero-content h1': 'Building my own apps and AI tools.',
        '.hero-summary': 'A private AI setup that runs on my laptop, an Android app for students, and a news reader that keeps up with AI. Here is what I am making and how each one works.',
        '.hero-stats': '<div class="stat"><strong>3</strong><span>Local AI models on one laptop</span></div><div class="stat"><strong>2</strong><span>Languages in the Disha app</span></div><div class="stat"><strong>2x</strong><span>Deepwire updates scheduled a day</span></div>',
        '#contact .contact-card > div:first-child > p:last-child': 'I&#39;m always happy to talk about local AI, Android apps, and small tools that solve a real problem.'
    };
    const description = document.querySelector('meta[name="description"]');
    // Each view lists what it hides. Anything a view does not replace keeps its Salesforce markup.
    const views = {
        salesforce: {
            content: {},
            hides: '[data-only="personal"]',
            title: document.title,
            description: description.content,
            themeColor: '#0176d3',
            hash: ''
        },
        zoho: {
            content: zohoContent,
            hides: '[data-only="personal"], .role-card, a[download], #recognition',
            title: 'Mayank Anand | Zoho Developer',
            description: 'Mayank Anand builds dynamic Zoho widgets, Creator applications, Deluge automations, and third-party integrations.',
            themeColor: '#bc2724',
            hash: '#zoho'
        },
        personal: {
            content: personalContent,
            hides: '.role-card, a[download], #about, #experience, #expertise, #projects, #skills, #recognition',
            title: 'Mayank Anand | Personal Projects',
            description: 'Personal projects by Mayank Anand: a private AI setup on a Windows laptop, the Disha career guidance app, and the Deepwire AI news reader.',
            themeColor: '#0f766e',
            hash: '#personal'
        }
    };
    const swappedElements = [...new Set([...Object.keys(zohoContent), ...Object.keys(personalContent)])].map((selector) => {
        const element = document.querySelector(selector);
        return { selector, element, original: element.innerHTML };
    });
    const hideableElements = document.querySelectorAll(Object.values(views).map(({ hides }) => hides).join(', '));
    const viewButtons = [...document.querySelectorAll('.view-switch [data-view]')];
    const platformTabs = [...document.querySelectorAll('[data-platform]')];
    let currentView = 'salesforce';

    const setView = (name) => {
        const view = views[name];
        currentView = name;
        document.body.classList.toggle('zoho-mode', name === 'zoho');
        document.body.classList.toggle('personal-mode', name === 'personal');
        swappedElements.forEach(({ selector, element, original }) => { element.innerHTML = view.content[selector] ?? original; });
        hideableElements.forEach((element) => { element.hidden = element.matches(view.hides); });
        navItems.forEach((item) => { item.parentElement.hidden = Boolean(document.querySelector(item.hash)?.closest('section')?.hidden); });
        viewButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.view === name)));
        document.title = view.title;
        description.content = view.description;
        document.querySelector('meta[name="theme-color"]').content = view.themeColor;

        // The Experience tabs only cover the two platforms.
        if (name === 'personal') return;
        platformTabs.forEach((tab) => {
            const selected = tab.id === `platform-${name}`;
            tab.classList.toggle('active', selected);
            tab.setAttribute('aria-selected', String(selected));
            tab.tabIndex = selected ? 0 : -1;
            document.getElementById(tab.dataset.platform).hidden = !selected;
        });
        document.querySelector('#experience').classList.toggle('zoho-selected', name === 'zoho');
    };

    viewButtons.forEach((button) => button.addEventListener('click', () => {
        const name = button.dataset.view;
        closeMenu();
        if (name === currentView) return;
        // The Personal view has different sections, so start it (and leave it) at the top.
        const changesSections = name === 'personal' || currentView === 'personal';
        setView(name);
        if (changesSections) window.scrollTo({ top: 0, behavior: 'instant' });
        history.replaceState(null, '', views[name].hash || window.location.pathname + window.location.search);
    }));
    platformTabs.forEach((tab, index) => {
        const nameOf = (item) => item.id.replace('platform-', '');
        tab.addEventListener('click', () => setView(nameOf(tab)));
        tab.addEventListener('keydown', (event) => {
            let next;
            if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') next = 1 - index;
            if (event.key === 'Home') next = 0;
            if (event.key === 'End') next = platformTabs.length - 1;
            if (next === undefined) return;
            event.preventDefault();
            setView(nameOf(platformTabs[next]));
            platformTabs[next].focus();
        });
    });

    // Links such as #zoho, #personal, or #build-disha open the view that holds them.
    const openLinkedView = () => {
        const { hash } = window.location;
        if (hash === '#zoho') {
            setView('zoho');
            document.getElementById('experience').scrollIntoView({ block: 'start' });
            return;
        }
        if (hash === '#personal') {
            setView('personal');
            window.scrollTo({ top: 0, behavior: 'instant' });
            return;
        }
        const target = document.getElementById(hash.slice(1));
        if (!target?.closest('section')?.hidden) return;
        setView(target.closest('[data-only="personal"]') ? 'personal' : 'salesforce');
        target.scrollIntoView({ block: 'start' });
    };
    setView('salesforce');
    window.addEventListener('hashchange', openLinkedView);
    openLinkedView();

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeMenu();
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 800) closeMenu();
    });

    const careerTabs = [...document.querySelectorAll('[data-career-target]')];
    const careerPanels = [...document.querySelectorAll('.career-panel')];

    const showCareerChapter = (selectedTab, moveFocus = false) => {
        const targetId = selectedTab?.dataset.careerTarget;
        if (!targetId) return;

        careerTabs.forEach((tab) => {
            const isSelected = tab === selectedTab;
            tab.classList.toggle('active', isSelected);
            tab.setAttribute('aria-selected', String(isSelected));
            tab.setAttribute('tabindex', isSelected ? '0' : '-1');
        });

        careerPanels.forEach((panel) => {
            const isSelected = panel.id === targetId;
            panel.hidden = !isSelected;
            panel.classList.toggle('active', isSelected);
        });

        if (moveFocus) {
            selectedTab.focus();
            selectedTab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
    };

    careerTabs.forEach((tab, index) => {
        tab.addEventListener('click', () => showCareerChapter(tab));
        tab.addEventListener('keydown', (event) => {
            let nextIndex;

            if (event.key === 'ArrowDown' || event.key === 'ArrowRight') nextIndex = (index + 1) % careerTabs.length;
            if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') nextIndex = (index - 1 + careerTabs.length) % careerTabs.length;
            if (event.key === 'Home') nextIndex = 0;
            if (event.key === 'End') nextIndex = careerTabs.length - 1;
            if (nextIndex === undefined) return;

            event.preventDefault();
            showCareerChapter(careerTabs[nextIndex], true);
        });
    });

    const scrollTopButton = document.createElement('button');
    scrollTopButton.className = 'scroll-top-btn';
    scrollTopButton.type = 'button';
    scrollTopButton.setAttribute('aria-label', 'Scroll to top');
    scrollTopButton.innerHTML = '<i class="fas fa-arrow-up" aria-hidden="true"></i>';
    document.body.appendChild(scrollTopButton);

    const updateScrollButton = () => {
        scrollTopButton.classList.toggle('show', window.scrollY > 500);
    };

    window.addEventListener('scroll', updateScrollButton, { passive: true });
    updateScrollButton();

    scrollTopButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    const revealElements = document.querySelectorAll(
        '.career-explorer, .expertise-card, .project-card, .build-item, .more-item, .skills-category, .panel, .interest-card'
    );

    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        revealElements.forEach((element) => element.classList.add('reveal'));

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -35px' });

        revealElements.forEach((element) => revealObserver.observe(element));
    }

    const sections = [...document.querySelectorAll('main section[id]:not(#building), .build-item[id]')];

    if ('IntersectionObserver' in window) {
        const sectionObserver = new IntersectionObserver((entries) => {
            const visibleSection = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

            if (!visibleSection) return;
            const currentId = visibleSection.target.id;
            navItems.forEach((item) => {
                const isCurrent = item.getAttribute('href') === `#${currentId}`;
                item.classList.toggle('active', isCurrent);
                if (isCurrent) item.setAttribute('aria-current', 'page');
                else item.removeAttribute('aria-current');
            });
        }, { threshold: [0.2, 0.45], rootMargin: '-80px 0px -45% 0px' });

        sections.forEach((section) => sectionObserver.observe(section));
    }

    const year = document.querySelector('#current-year');
    if (year) year.textContent = String(new Date().getFullYear());
});
