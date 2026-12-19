/* ============================================================
   お知らせ設定
   ライブやリリースの告知が変わったら、このブロックだけ書き換える。
   link は '#live' '#disco' のような窓の名前、'#news-20261216' のような
   ニュース記事、'#disco-groceries' のような作品、または https:// の URL。
   ============================================================ */
window.LOOISBOS_ANNOUNCE = {
    ticker: [
        { text: '2/14(日) 下北沢 LIVE HAUS "permanent waves vol.03" 出演決定！', link: '#news-20261219' },
        { text: 'チケット取り置き受付中！バレンタインのペア割もあり🍫', link: 'toritori.html?event=livehaus-0214' },
        { text: 'ポッドキャスト「ゆっくりお茶でも」#60「福岡は36度5分」配信中🍵', link: '#news-20261217' },
        { text: '4th EP "Groceries" 配信中！', link: '#disco-groceries' },
    ],

    stickyNote: '2/14(日) 下北沢<br><strong>LIVE HAUS</strong><br>昼の公演！取り置き受付中',

    phoneMail: { text: '2/14 下北沢 LIVE HAUS 取り置き受付中', link: 'toritori.html?event=livehaus-0214' },

    // スマホのトップ画面に出すフライヤーの窓。出さないときは phoneFlyer: null にする
    phoneFlyer: {
        title: '!! NEXT LIVE 2/14 !!',
        image: 'assets/images/flyer_0214.jpg',
        alt: 'permanent waves vol.03 フライヤー',
        buttonText: '🎫 取り置き',
        link: 'toritori.html?event=livehaus-0214',
    },

    trayBalloon: {
        text: 'New EP "Groceries" 配信中！',
        linkText: '▶ 聴いてみる',
        link: 'https://friendship.lnk.to/Groceries_Looisbos',
    },

    beeLines: [
        '新EP『Groceries』ぜったい聴いてね！🎵',
        '"Teenage" のMVがYouTubeで公開中だよ！',
        '2/14は下北沢LIVE HAUSでライブ！取り置きはライブ一覧のボタンからだよ🎫',
    ],

    liveTile: '2/14 下北沢 LIVE HAUS',
    ticketTile: '2/14 受付中',

    countdownTo: '2027-02-14T00:00:00+09:00',
};

/* ここから下は触らなくてOK */
(function () {
    const data = window.LOOISBOS_ANNOUNCE || {};

    function makeLink(item, className) {
        const a = document.createElement('a');
        if (className) a.className = className;
        a.textContent = item.text;
        a.href = item.link;
        if (item.link.startsWith('#')) {
            a.classList.add('open-window-link');
            a.dataset.window = item.link.slice(1);
        } else {
            a.target = '_blank';
            a.rel = 'noopener';
        }
        return a;
    }

    const track = document.querySelector('.y2k-ticker-track');
    if (track && data.ticker && data.ticker.length) {
        track.textContent = '';
        data.ticker.forEach((item, i) => {
            if (i > 0) track.append(' ★ ');
            track.append(makeLink(item, 'y2k-ticker-link'));
        });
    }

    const sticky = document.querySelector('.sticky-note-yellow');
    if (sticky && data.stickyNote) sticky.innerHTML = data.stickyNote;

    const mailText = document.querySelector('#keitai-mail .keitai-mail-text span');
    const mail = document.getElementById('keitai-mail');
    if (mail && mailText && data.phoneMail) {
        mailText.textContent = data.phoneMail.text;
        if (data.phoneMail.link) mail.dataset.link = data.phoneMail.link;
    }

    const balloon = document.getElementById('y2k-balloon');
    if (balloon && data.trayBalloon) {
        const title = balloon.querySelector('.y2k-balloon-title');
        const link = balloon.querySelector('a');
        if (title) {
            const icon = title.querySelector('.ico');
            title.textContent = ' ' + data.trayBalloon.text;
            if (icon) title.prepend(icon);
        }
        if (link) {
            link.replaceWith(makeLink({ text: data.trayBalloon.linkText, link: data.trayBalloon.link }, ''));
        }
    }

    const setText = (selector, value) => {
        const el = document.querySelector(selector);
        if (el && value) el.textContent = value;
    };
    setText('[data-announce="live-tile"]', data.liveTile);
    setText('[data-announce="ticket-tile"]', data.ticketTile);

    const newsItems = document.querySelectorAll('#news .news-item');
    const latest = document.querySelector('#news .news-item .news-date');
    if (newsItems.length && latest) {
        setText('[data-announce="news-tile"]',
            newsItems.length + ' 件 ・ ' + latest.textContent.trim().split(' ')[0]);
    }

    const pastCount = document.querySelectorAll('#live-past .live-card').length;
    const pastTab = document.querySelector('[data-tab="live-past"]');
    if (pastTab) pastTab.textContent = '□ PAST (' + pastCount + ')';

    const countdown = document.getElementById('live-countdown');
    if (countdown && data.countdownTo) {
        const days = Math.ceil((new Date(data.countdownTo) - new Date()) / 86400000);
        countdown.textContent = days > 0 ? '開催まであと ' + days + ' 日'
            : days === 0 ? '★ 本日開催 ★' : '';
    }
})();
