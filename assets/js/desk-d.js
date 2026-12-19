document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    if (body.classList.contains('desktop-os') || !window.matchMedia('(max-width: 768px)').matches) return;
    body.classList.add('deskd');

    const LISTEN = 'https://friendship.lnk.to/Groceries_Looisbos';
    const notice = (window.LOOISBOS_ANNOUNCE || {}).phoneMail;
    const flyer = (window.LOOISBOS_ANNOUNCE || {}).phoneFlyer;

    const top = document.createElement('div');
    top.className = 'deskd-top deskd-bev';
    top.innerHTML =
        '<button type="button" class="deskd-btn deskd-bev deskd-home">LOOISBOS</button>' +
        '<button type="button" class="deskd-btn deskd-bev deskd-menu" data-deskd="mycomputer">MENU</button>';

    const desk = document.createElement('div');
    desk.className = 'deskd-desk';
    desk.innerHTML =
        '<img class="deskd-logo" src="assets/images/logo-letters.png?v=20261217" alt="Looisbos">' +
        '<section class="deskd-ep deskd-bev" aria-label="New EP Groceries">' +
            '<div class="deskd-ep-bar"><span>!! NEW EP OUT NOW !!</span>' +
            '<button type="button" class="deskd-x deskd-bev" aria-label="閉じる">×</button></div>' +
            '<div class="deskd-ep-body">' +
                '<a class="deskd-jacket" href="#disco-groceries"><img src="assets/images/groceries_jacket.jpg" alt="Groceries ジャケット"></a>' +
                '<div class="deskd-ep-row"><span class="deskd-ep-title">Groceries<small>4th EP ・ 5曲</small></span>' +
                '<a class="deskd-btn deskd-bev deskd-listen" href="' + LISTEN + '" target="_blank" rel="noopener">▶ LISTEN</a></div>' +
            '</div>' +
        '</section>' +
        '<svg class="deskd-scene" aria-hidden="true" viewBox="0 4 64 15" shape-rendering="crispEdges"><g fill="#fff">' +
            '<rect x="6" y="9" width="10" height="1"/><rect x="6" y="10" width="1" height="5"/><rect x="15" y="10" width="1" height="5"/><rect x="16" y="11" width="2" height="1"/><rect x="18" y="12" width="1" height="1"/><rect x="16" y="13" width="2" height="1"/><rect x="7" y="15" width="8" height="1"/><rect x="4" y="16" width="14" height="1"/>' +
            '<rect x="9" y="5" width="1" height="2"/><rect x="12" y="6" width="1" height="2"/>' +
            '<rect x="24" y="10" width="12" height="1"/><rect x="24" y="11" width="1" height="5"/><rect x="35" y="11" width="1" height="5"/><rect x="24" y="16" width="12" height="1"/><rect x="25" y="12" width="10" height="1"/><rect x="27" y="14" width="1" height="1"/><rect x="31" y="14" width="1" height="1"/><rect x="29" y="8" width="2" height="2"/>' +
            '<rect x="46" y="8" width="4" height="1"/><rect x="45" y="9" width="6" height="4"/><rect x="44" y="9" width="1" height="2"/><rect x="51" y="9" width="1" height="2"/><rect x="47" y="13" width="2" height="3"/><rect x="42" y="6" width="3" height="2"/><rect x="51" y="6" width="3" height="2"/>' +
            '<rect x="0" y="18" width="64" height="1"/>' +
        '</g></svg>';

    if (flyer && flyer.image) {
        const win = document.createElement('section');
        win.className = 'deskd-ep deskd-flyer deskd-bev';
        win.setAttribute('aria-label', flyer.alt || 'フライヤー');
        win.innerHTML =
            '<div class="deskd-ep-bar"><span></span>' +
            '<button type="button" class="deskd-x deskd-bev" aria-label="閉じる">×</button></div>' +
            '<div class="deskd-ep-body">' +
                '<a class="deskd-jacket deskd-flyer-img" target="_blank" rel="noopener"><img alt=""></a>' +
                '<div class="deskd-ep-row"><span class="deskd-flyer-hint">タップで拡大</span>' +
                '<a class="deskd-btn deskd-bev deskd-listen deskd-flyer-btn"></a></div>' +
            '</div>';
        win.querySelector('.deskd-ep-bar span').textContent = flyer.title || 'NEXT LIVE';
        const imgLink = win.querySelector('.deskd-flyer-img');
        imgLink.href = flyer.image;
        imgLink.querySelector('img').src = flyer.image;
        imgLink.querySelector('img').alt = flyer.alt || '';
        const btn = win.querySelector('.deskd-flyer-btn');
        btn.textContent = flyer.buttonText || '詳しく見る';
        btn.href = flyer.link || '#live';
        if (!btn.getAttribute('href').startsWith('#')) {
            btn.target = '_blank';
            btn.rel = 'noopener';
        }
        desk.querySelector('.deskd-logo').after(win);
    }

    if (notice && notice.text) {
        const a = document.createElement('a');
        a.className = 'deskd-notice deskd-bev';
        a.href = notice.link || '#news';
        if (!a.getAttribute('href').startsWith('#')) {
            a.target = '_blank';
            a.rel = 'noopener';
        }
        a.textContent = '✉ ' + notice.text;
        desk.querySelector('.deskd-ep:not(.deskd-flyer)').after(a);
    }

    const dock = document.createElement('nav');
    dock.className = 'deskd-dock deskd-bev';
    dock.setAttribute('aria-label', 'メニュー');
    [['disco', 'tape', 'Music'], ['live', 'ticket', 'Live'], ['news', 'notepad', 'News'], ['bio', 'floppy', 'Bio'], ['contact', 'envelope', 'Contact']]
        .forEach(([id, icon, label]) => {
            const a = document.createElement('a');
            a.href = '#' + id;
            a.className = 'deskd-dock-item';
            a.dataset.deskd = id;
            a.innerHTML = '<img src="assets/icons/single/' + icon + '-32.png" alt="" width="32" height="32">';
            a.append(label);
            dock.append(a);
        });

    const main = document.querySelector('main.container');
    main.before(top, desk);
    main.after(dock);

    const store = (fn) => { try { return fn(window.sessionStorage); } catch (e) { return null; } };
    [['.deskd-ep:not(.deskd-flyer)', 'lb_deskd_ep_closed'], ['.deskd-flyer', 'lb_deskd_flyer_closed']].forEach(([sel, key]) => {
        const win = desk.querySelector(sel);
        if (!win) return;
        if (store(s => s.getItem(key))) win.hidden = true;
        win.querySelector('.deskd-x').addEventListener('click', () => {
            win.hidden = true;
            store(s => s.setItem(key, '1'));
        });
    });

    let current = null;
    let savedY = 0;

    function windowFor(id) {
        if (!id || id === 'hero') return null;
        if (id.startsWith('disco-')) return document.getElementById('disco');
        const el = document.getElementById(id);
        if (!el) return null;
        return el.classList.contains('window') ? el : el.closest('main .window');
    }

    function markDock() {
        dock.querySelectorAll('.deskd-dock-item').forEach(a => {
            const on = !!current && current.id === a.dataset.deskd;
            a.classList.toggle('is-on', on);
            if (on) a.setAttribute('aria-current', 'page');
            else a.removeAttribute('aria-current');
        });
    }

    function open(win) {
        if (current === win) return;
        if (current) current.classList.remove('deskd-open');
        else savedY = window.scrollY;
        current = win;
        win.classList.add('deskd-open');
        body.classList.add('deskd-win-open');
        const content = win.querySelector('.window-content');
        if (content) content.scrollTop = 0;
        markDock();
    }

    function close() {
        if (!current) return;
        current.classList.remove('deskd-open');
        current = null;
        body.classList.remove('deskd-win-open');
        window.scrollTo(0, savedY);
        markDock();
    }

    function clearHash() {
        if (!location.hash) return;
        try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; }
    }

    function go(id) {
        const win = windowFor(id);
        if (!win) return false;
        open(win);
        if (decodeURIComponent(location.hash.slice(1)) === id) {
            if (window.looisbosFocusFromHash) window.looisbosFocusFromHash();
        } else {
            location.hash = id;
        }
        return true;
    }

    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.deskd-open .window-btn[data-action]');
        if (btn) {
            e.preventDefault();
            e.stopPropagation();
            if (btn.dataset.action !== 'maximize') {
                close();
                clearHash();
            }
            return;
        }
        if (e.target.closest('.deskd-home')) {
            close();
            clearHash();
            ep.hidden = false;
            store(s => s.removeItem('lb_deskd_ep_closed'));
            window.scrollTo(0, 0);
            return;
        }
        const link = e.target.closest('[data-deskd], a[href^="#"], .open-window-link[data-window]');
        if (!link || link.closest('.photo-viewer, .startup-overlay')) return;
        const raw = link.dataset.deskd || link.dataset.window || (link.getAttribute('href') || '').slice(1);
        const id = decodeURIComponent(raw);
        if (!id) return;
        if (id === 'hero') {
            e.preventDefault();
            e.stopPropagation();
            close();
            clearHash();
            return;
        }
        if (!windowFor(id)) return;
        e.preventDefault();
        e.stopPropagation();
        go(id);
    }, true);

    window.addEventListener('hashchange', () => {
        const id = decodeURIComponent(location.hash.slice(1));
        const win = windowFor(id);
        if (!win) {
            if (!id) close();
            return;
        }
        open(win);
        if (window.looisbosFocusFromHash) window.looisbosFocusFromHash();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && current && !document.querySelector('.photo-viewer.open, .trash-dialog.open')) {
            close();
            clearHash();
        }
    });

    const first = windowFor(decodeURIComponent(location.hash.slice(1)));
    if (first) {
        open(first);
        if (window.looisbosFocusFromHash) window.looisbosFocusFromHash();
    }
});
