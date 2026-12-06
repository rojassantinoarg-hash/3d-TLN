const cards = [...document.querySelectorAll('.work-card')];
        const filters = [...document.querySelectorAll('.filter')];
        const toggle = document.getElementById('galleryToggle');
        const count = document.getElementById('galleryCount');
        const noResults = document.getElementById('noResults');
        const menuToggle = document.getElementById('menuToggle');
        const navLinks = document.getElementById('navLinks');
        const heroVideo = document.querySelector('.hero-video');
        const whatsappNumber = '543468587480';
        const initialCards = 4;
        let activeFilter = 'todos';
        let expanded = false;

        cards.forEach(card => {
            const productName = card.querySelector('h3')?.textContent.trim();
            const cardCopy = card.querySelector('.card-copy');
            if (!productName || !cardCopy) return;

            const inquiry = document.createElement('a');
            const message = `Hola, quería consultar por el modelo: ${productName}.`;
            inquiry.className = 'product-inquiry';
            inquiry.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
            inquiry.target = '_blank';
            inquiry.rel = 'noopener';
            inquiry.innerHTML = 'Consultar este modelo <span aria-hidden="true">↗</span>';
            cardCopy.append(inquiry);
        });

        if (heroVideo && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            heroVideo.pause();
        }

        function renderGallery() {
            const matches = cards.filter(card => {
                if (activeFilter === 'todos') return true;
                if (activeFilter === 'nuevos') return card.dataset.new === 'true';
                return card.dataset.category.split(' ').includes(activeFilter);
            });

            cards.forEach(card => { card.hidden = true; });
            matches.slice(0, expanded ? matches.length : initialCards).forEach(card => { card.hidden = false; });

            const hiddenCount = Math.max(0, matches.length - initialCards);
            toggle.hidden = hiddenCount === 0;
            toggle.setAttribute('aria-expanded', String(expanded));
            toggle.innerHTML = expanded
                ? 'Mostrar menos trabajos <span aria-hidden="true">↑</span>'
                : `Mostrar más trabajos <span class="count-badge">${hiddenCount}</span> <span aria-hidden="true">↓</span>`;
            count.textContent = activeFilter === 'todos'
                ? `${expanded ? matches.length : Math.min(initialCards, matches.length)} de ${matches.length} trabajos`
                : `${matches.length} ${matches.length === 1 ? 'trabajo' : 'trabajos'} en esta categoría`;
            noResults.hidden = matches.length !== 0;
        }

        filters.forEach(filter => {
            filter.addEventListener('click', () => {
                activeFilter = filter.dataset.filter;
                expanded = false;
                filters.forEach(item => {
                    const selected = item === filter;
                    item.classList.toggle('active', selected);
                    item.setAttribute('aria-pressed', String(selected));
                });
                renderGallery();
            });
        });

        toggle.addEventListener('click', () => {
            expanded = !expanded;
            renderGallery();
        });

        menuToggle.addEventListener('click', () => {
            const open = menuToggle.getAttribute('aria-expanded') !== 'true';
            menuToggle.setAttribute('aria-expanded', String(open));
            menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
            navLinks.classList.toggle('open', open);
        });
        navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Abrir menú');
        }));

        renderGallery();
