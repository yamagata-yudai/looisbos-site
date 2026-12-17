/* ============================================================
   お知らせ設定
   ライブやリリースの告知が変わったら、このブロックだけ書き換える。
   link は '#live' '#disco' のような窓の名前、'#news-20261216' のような
   ニュース記事、'#disco-groceries' のような作品、または https:// の URL。
   ============================================================ */
window.LOOISBOS_ANNOUNCE = {
    ticker: [
        { text: '11/28 横浜天王町STUDIO OLIVE ご来場ありがとうございました🙏', link: '#news-20261216' },
        { text: '次のライブは準備中！決まり次第SNSでお知らせします', link: '#live' },
        { text: '4th EP "Groceries" 配信中！', link: '#disco-groceries' },
    ],

    stickyNote: '11/28 天王町<br><strong>STUDIO OLIVE</strong><br>ありがとう！次のライブ準備中',

    phoneMail: { text: '11/28 STUDIO OLIVE ありがとうございました', link: '#news-20261216' },

    trayBalloon: {
        text: 'New EP "Groceries" 配信中！',
        linkText: '▶ 聴いてみる',
        link: 'https://friendship.lnk.to/Groceries_Looisbos',
    },

    beeLines: [
        '新EP『Groceries』ぜったい聴いてね！🎵',
        '"Teenage" のMVがYouTubeで公開中だよ！',
        '次のライブは準備中！決まったらSNSでお知らせするね🎫',
    ],

    liveTile: '次回は準備中',
    ticketTile: '受付中の公演なし',

    countdownTo: null,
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
