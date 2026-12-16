        const navLinks = Array.from(document.querySelectorAll('.main-nav a[href^="#"]'));
        const navSections = navLinks
            .map(link => ({
                link,
                section: document.querySelector(link.getAttribute('href'))
            }))
            .filter(item => item.section);
        const siteHeader = document.querySelector('.site-header');

        function updateActiveNavLink() {
            const activationLine = siteHeader.getBoundingClientRect().height + 400;
            let activeLink = navSections[0].link;

            navSections.forEach(({ link, section }) => {
                if (section.getBoundingClientRect().top <= activationLine) {
                    activeLink = link;
                }
            });

            const atPageBottom = window.scrollY > 0
                && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
            if (atPageBottom && navSections.length > 1) {
                activeLink = navSections[navSections.length - 1].link;
            }

            navLinks.forEach(link => {
                const isActive = link === activeLink;
                link.classList.toggle('active', isActive);
                if (isActive) {
                    link.setAttribute('aria-current', 'location');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        }

        window.addEventListener('scroll', updateActiveNavLink, { passive: true });
        window.addEventListener('resize', updateActiveNavLink);
        updateActiveNavLink();
  