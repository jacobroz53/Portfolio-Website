/* =============================================================================
   MAIN  —  js/main.js
   Nav · scroll reveals · 3-way theme toggle · tile rendering · bottom sheet.

   You shouldn't need to edit this file to add content.
   Content lives in js/work-data.js and js/journal-data.js.
   ============================================================================= */
(function () {
  'use strict';

  var $  = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Background colours per theme, for the mobile browser chrome (<meta theme-color>) */
  var THEME_COLORS = {
    copywriting: '#f7f3ec',
    passion:     '#08090a',
    journal:     '#e9dfcb'
  };

  /* ---------------------------------------------------------------------------
     1. Footer year
     ------------------------------------------------------------------------- */
  var yearEl = $('#year');
  if (yearEl) { yearEl.textContent = String(new Date().getFullYear()); }

  /* ---------------------------------------------------------------------------
     2. Scroll reveals
     ------------------------------------------------------------------------- */
  function initReveals(scope) {
    var items = $$('.reveal', scope || document).filter(function (el) { return !el.classList.contains('is-in'); });
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    items.forEach(function (el, i) {
      el.style.setProperty('--i', i);
      io.observe(el);
    });
  }

  /* ---------------------------------------------------------------------------
     3. Rendering helpers
     ------------------------------------------------------------------------- */
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) { node.className = className; }
    if (text != null) { node.textContent = text; }
    return node;
  }

  /* Turns a `body` array from work-data.js into DOM.
     Strings  -> <p> (inline HTML like <strong> is allowed — it's your own file)
     {heading}-> <h3>
     {list}   -> <ul><li> */
  /* Centre the short last row of a logo wall.

     auto-fill decides the column count at render time, so neither the CSS nor
     this file can know it in advance: 17 marks come out 5x4 on a desktop sheet
     and 2x9 on a narrow phone, leaving two over in one case and one in the
     other. Read the count back off the resolved track list, then shift the
     leftover cells right by half the empty space with a transform, which moves
     them without disturbing the grid. Called whenever a sheet is filled, a tab
     is shown, or the window resizes. */
  function centerLogoTail(scope) {
    var grids = (scope || document).querySelectorAll('.logos__grid');
    Array.prototype.forEach.call(grids, function (grid) {
      var cells = grid.children, i;
      for (i = 0; i < cells.length; i++) {
        cells[i].classList.remove('logos__cell--tail');
        cells[i].style.removeProperty('--logo-shift');
      }
      if (!cells.length) { return; }

      var cs = getComputedStyle(grid);
      /* A hidden panel reports the authored value ("repeat(auto-fill, ...)")
         rather than px tracks, because it has never been laid out. Leave it
         alone — selectTab calls this again once the panel is visible. */
      var tracks = cs.gridTemplateColumns.split(' ').filter(function (t) {
        return t.slice(-2) === 'px';
      });
      if (!tracks.length) { return; }

      var cols = tracks.length;
      var over = cells.length % cols;
      if (!over) { return; }          /* the last row is full */

      var gap = parseFloat(cs.columnGap) || 0;
      var shift = (cols - over) * (parseFloat(tracks[0]) + gap) / 2;
      for (i = cells.length - over; i < cells.length; i++) {
        cells[i].classList.add('logos__cell--tail');
        cells[i].style.setProperty('--logo-shift', shift.toFixed(2) + 'px');
      }
    });
  }

  function renderBody(container, blocks) {
    (blocks || []).forEach(function (block) {
      if (typeof block === 'string') {
        var p = document.createElement('p');
        p.innerHTML = block;
        container.appendChild(p);
      } else if (block && block.heading) {
        container.appendChild(el('h3', null, block.heading));
      } else if (block && block.list) {
        /* `ordered: true` gives <ol>. It is a real distinction, not a style
           one: a numbered list says the items were counted, which is what a
           list of "we had three customers in mind" is claiming. */
        var ul = document.createElement(block.ordered ? 'ol' : 'ul');
        block.list.forEach(function (item) {
          var li = document.createElement('li');
          li.innerHTML = item;
          ul.appendChild(li);
        });
        container.appendChild(ul);
      } else if (block && block.pointer) {
        /* A drawn arrow from a sentence down to the thing it is talking about.
           Decorative and aria-hidden: the sentence above it already says
           "you can click to toggle", so a screen reader loses nothing. */
        var pw = el('div', 'pointer');
        pw.setAttribute('aria-hidden', 'true');
        pw.insertAdjacentHTML('beforeend',
          '<svg class="pointer__svg" viewBox="0 0 132 92" fill="none"' +
          ' stroke="currentColor" stroke-width="3" stroke-linecap="round"' +
          ' stroke-linejoin="round" focusable="false">' +
          '<path d="M6 5c20 43 52 71 112 77"/>' +
          '<path d="M101 71 118 82 100 90"/>' +
          '</svg>');
        container.appendChild(pw);
      } else if (block && block.pdf) {
        /* A whole document, embedded rather than cut into pictures.
           The <iframe> hands the file to the browser's own PDF viewer, which
           scrolls, zooms and prints for free — but only on desktop. iOS Safari
           renders page one of a framed PDF and will not scroll it, and Android
           Chrome generally refuses to render one inline at all. So the frame is
           hidden under 760px by CSS and the link below it carries the weight
           there. The link is present at every size: it is the honest control
           either way, and it is also the only thing a browser with no PDF
           support ever sees.

           src is only set here, as the sheet is built, so the file is not
           fetched until someone actually opens this project. */
        var pf = block.pdf;
        var dfig = el('figure', 'doc');
        var frame = document.createElement('iframe');
        frame.className = 'doc__frame';
        frame.title = pf.title || 'Document';
        frame.loading = 'lazy';
        dfig.appendChild(frame);

        /* The src is withheld until the frame is actually on screen. A hidden
           iframe still downloads its src in Chrome, and on the phone — where
           the frame is display:none and the link does the work — that is 13MB
           fetched for something nobody can see. Asking the frame for its own
           computed display keeps the breakpoint in the stylesheet, where the
           rest of the layout's breakpoints live, instead of copying the
           number into here where the two could drift apart.
           #view=FitH fits the page to the frame's width; navpanes=0 starts
           Chrome's viewer with its thumbnail rail collapsed, which otherwise
           takes about a third of the width. */
        (function (f, src) {
          var done = false;
          function tryLoad() {
            if (done || !f.isConnected) { return; }
            if (getComputedStyle(f).display === 'none') { return; }
            done = true;
            f.src = src + '#view=FitH&navpanes=0';
            window.removeEventListener('resize', tryLoad);
          }
          requestAnimationFrame(tryLoad);
          /* a phone turned on its side can cross the breakpoint after the
             sheet is already open */
          window.addEventListener('resize', tryLoad);
        }(frame, pf.src));

        var dcap = el('figcaption', 'doc__cap');
        if (pf.note) { dcap.appendChild(el('p', 'doc__note', pf.note)); }
        var dlink = el('a', 'doc__link', pf.linkLabel || 'Open the PDF');
        dlink.href = pf.src;
        dlink.target = '_blank';
        dlink.rel = 'noopener';
        dcap.appendChild(dlink);
        dfig.appendChild(dcap);
        container.appendChild(dfig);
      } else if (block && block.asset) {
        var a = block.asset;
        var fig = el('figure', 'asset'
          + (a.narrow ? ' asset--narrow' : '')
          + (a.split ? ' asset--split' : '')
          + (a.flip ? ' asset--flip' : ''));
        var ai = document.createElement('img');
        ai.className = 'asset__img';
        ai.src = a.image;
        ai.alt = a.alt || '';
        ai.loading = 'lazy';
        ai.decoding = 'async';
        fig.appendChild(ai);

        /* Hand-drawn pointer from the note across to the thing being discussed.
           The nudges all sit at the foot of their screenshot, so it aims low. */
        if (a.arrow) {
          fig.insertAdjacentHTML('beforeend',
            '<svg class="asset__arrow" viewBox="0 0 70 52" fill="none" stroke="currentColor"' +
            ' stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"' +
            ' aria-hidden="true" focusable="false">' +
            '<path d="M65 5c-16 3-37 12-52 33"/>' +
            '<path d="M24.5 37 12.5 39.5 16.5 28"/>' +
            '</svg>');
        }

        if (a.label || a.note) {
          var figcap = el('figcaption', 'asset__cap');
          if (a.label) { figcap.appendChild(el('p', 'asset__label', a.label)); }
          /* `note` is a string, or an array when the note runs to more than one
             paragraph. Same shape as a product's `text`; spacing between them
             is .asset__note + .asset__note in the CSS. Set through innerHTML,
             not textContent, so a note can carry inline <strong>/<em>/<a> the
             way body paragraphs and list items already do — work-data.js is
             your own file, not anything a visitor supplies. */
          if (a.note) {
            (Array.isArray(a.note) ? a.note : [a.note]).forEach(function (n) {
              var np = el('p', 'asset__note');
              np.innerHTML = n;
              figcap.appendChild(np);
            });
          }
          fig.appendChild(figcap);
        }
        container.appendChild(fig);
      } else if (block && block.logos) {
        /* Logo wall. Each mark sits in its own white cell: the source files are
           a mix of transparent PNGs and white-background JPEGs, and a white
           cell renders both identically with no visible plate behind one. */
        var lg = block.logos;
        var lbox = el('div', 'logos');
        if (lg.label) { lbox.appendChild(el('h3', 'logos__label', lg.label)); }
        var grid = el('ul', 'logos__grid');
        (lg.items || []).forEach(function (it) {
          var cell = el('li', 'logos__cell');
          var im = document.createElement('img');
          im.className = 'logos__img';
          im.src = it.src;
          im.alt = it.alt || '';
          im.loading = 'lazy';
          im.decoding = 'async';
          cell.appendChild(im);
          grid.appendChild(cell);
        });
        lbox.appendChild(grid);
        if (lg.note) { lbox.appendChild(el('p', 'logos__note', lg.note)); }
        container.appendChild(lbox);
      } else if (block && block.brands) {
        /* A set of brand names, set in display type and wrapping like a wall. */
        var br = block.brands;
        var bbox = el('div', 'brands');
        if (br.label) { bbox.appendChild(el('h3', 'brands__label', br.label)); }
        var blist = el('ul', 'brands__list');
        (br.items || []).forEach(function (name) {
          blist.appendChild(el('li', 'brands__item', name));
        });
        bbox.appendChild(blist);
        if (br.note) { bbox.appendChild(el('p', 'brands__note', br.note)); }
        container.appendChild(bbox);
      } else if (block && block.brief) {
        /* A client brief, quoted as it was written. It is set apart from
           Jacob's own prose rather than blended into it: centred, with the
           brief's own section headers kept bold. Items are the same
           shapes the body takes — a string is a paragraph (inline HTML
           allowed), {heading} is one of the brief's headers, {bullets} is its
           bullet list. */
        var bw = el('div', 'brief');
        block.brief.forEach(function (item) {
          if (typeof item === 'string') {
            var bp = el('p', 'brief__p');
            bp.innerHTML = item;
            bw.appendChild(bp);
          } else if (item && item.heading) {
            bw.appendChild(el('p', 'brief__h', item.heading));
          } else if (item && item.bullets) {
            var bul = el('ul', 'brief__list');
            item.bullets.forEach(function (t) {
              var bli = el('li', 'brief__item');
              bli.innerHTML = t;
              bul.appendChild(bli);
            });
            bw.appendChild(bul);
          }
        });
        container.appendChild(bw);
      } else if (block && block.fineprint) {
        container.appendChild(el('p', 'fineprint', block.fineprint));
      } else if (block && block.routes) {
        /* Headline options, set as display type so they read as lines rather
           than list items. \n inside an item becomes a line break. */
        var rt = block.routes;
        var rbox = el('div', 'routes');
        if (rt.label) { rbox.appendChild(el('h3', 'routes__label', rt.label)); }
        var rlist = el('ul', 'routes__list');
        (rt.items || []).forEach(function (line) {
          var li = el('li', 'routes__item');
          String(line).split('\n').forEach(function (part, i) {
            if (i) { li.appendChild(document.createElement('br')); }
            li.appendChild(document.createTextNode(part));
          });
          rlist.appendChild(li);
        });
        rbox.appendChild(rlist);
        if (rt.note) { rbox.appendChild(el('p', 'routes__note', rt.note)); }
        container.appendChild(rbox);
      } else if (block && block.quote) {
        /* A pull-out of copy worth reading in full, styled like the excerpt box. */
        var q = block.quote;
        var qbox = el('div', 'sheet__excerpt');
        if (q.label) { qbox.appendChild(el('h3', null, q.label)); }
        qbox.appendChild(el('p', null, q.text || ''));
        container.appendChild(qbox);
      } else if (block && block.email) {
        /* A send, shown twice: the screenshot as evidence, and the copy as
           live text beside it. A copywriter's email is mostly read in the
           preview pane, so the lines that do the work — subject, preheader —
           never appear in the screenshot at all. */
        var em = block.email;
        var efig = el('figure', 'email');
        if (em.image) {
          var eimg = document.createElement('img');
          eimg.className = 'email__shot';
          eimg.src = em.image;
          eimg.alt = em.alt || '';
          eimg.loading = 'lazy';
          eimg.decoding = 'async';

          /* The send opens full size. At card width the copy inside the
             screenshot is about seven pixels tall, which is there as evidence
             rather than as something anyone reads — this makes it readable.
             A real <button> rather than a click handler on the image, so
             Enter and Space work and the control announces itself. */
          var zoom = document.createElement('button');
          zoom.type = 'button';
          zoom.className = 'email__zoom';
          zoom.setAttribute('aria-label',
            'Open this email at full size' + (em.subject ? ': ' + em.subject : ''));
          zoom.appendChild(eimg);
          zoom.addEventListener('click', function () {
            openLightbox(em.image, em.alt || '', zoom);
          });
          efig.appendChild(zoom);
        }
        var ebody = el('div', 'email__copy');
        if (em.meta) { ebody.appendChild(el('p', 'email__meta', em.meta)); }
        var dl = el('dl', 'email__lines');
        [['Subject', em.subject], ['Preheader', em.preheader],
         ['Headline', em.headline], ['Body', em.body], ['CTA', em.cta]]
          .forEach(function (row) {
            if (!row[1]) { return; }
            dl.appendChild(el('dt', null, row[0]));
            /* body copy can be several lines; each keeps its own break */
            (Array.isArray(row[1]) ? row[1] : [row[1]]).forEach(function (line) {
              dl.appendChild(el('dd', null, line));
            });
          });
        ebody.appendChild(dl);
        if (em.note) { ebody.appendChild(el('p', 'email__note', em.note)); }
        efig.appendChild(ebody);
        container.appendChild(efig);
      } else if (block && block.product) {
        var pr = block.product;
        var pcard = el('div', 'product');
        /* `image` is one shot across the whole card. `images` is a list — two
           angles of the same frame, which the CSS splits down the middle. */
        var shots = pr.images || (pr.image ? [{ src: pr.image, alt: pr.alt }] : []);
        if (shots.length) {
          var shotbox = shots.length > 1 ? el('div', 'product__shots') : pcard;
          shots.forEach(function (sh, i) {
            var pi = document.createElement('img');
            pi.className = 'product__shot';
            pi.src = sh.src;
            pi.alt = sh.alt || '';
            pi.loading = 'lazy';
            pi.decoding = 'async';

            /* `logo` puts the brand mark in the empty bottom-right of the FIRST
               shot, the way a retailer page badges a licensed frame. Only the
               first: repeating it on the second angle would read as wallpaper.
               The shot has to be wrapped for the overlay to position against it,
               so a product with no logo keeps the plain <img> and the markup it
               has always had. Two products run without one — Wicked and
               Celebrity Pink, which have no mark in img/logos. */
            if (i === 0 && pr.logo) {
              var frame = el('div', 'product__frame');
              frame.appendChild(pi);
              var mark = document.createElement('img');
              mark.className = 'product__brand' +
                (pr.logoSpot ? ' product__brand--' + pr.logoSpot : '');
              mark.src = pr.logo;
              /* decorative: the product name underneath already says the brand,
                 so a screen reader announcing it again would only be noise */
              mark.alt = '';
              mark.setAttribute('aria-hidden', 'true');
              mark.loading = 'lazy';
              mark.decoding = 'async';
              frame.appendChild(mark);
              shotbox.appendChild(frame);
            } else {
              shotbox.appendChild(pi);
            }
          });
          if (shotbox !== pcard) { pcard.appendChild(shotbox); }
        }
        var pbody = el('div', 'product__copy');
        pbody.appendChild(el('h4', 'product__name', pr.name || ''));
        /* `text` is a string, or an array when the real product page ran to
           more than one paragraph. Spacing between them lives in the CSS. */
        (Array.isArray(pr.text) ? pr.text : [pr.text || '']).forEach(function (t) {
          pbody.appendChild(el('p', 'product__text', t));
        });
        pcard.appendChild(pbody);
        container.appendChild(pcard);
      } else if (block && block.caption) {
        /* A writing sample shown as a card. Inserted as text, never parsed as
           markup, so quotes and emoji in real copy survive intact. */
        var c = block.caption;
        var card = el('div', 'post' + (c.live ? ' post--live' : ''));

        /* A screenshot of the post as it actually ran. It goes across the top
           of the card rather than beside the copy: the frame is a wide one, and
           at thumbnail width the caption inside it would be unreadable. The
           copy still appears underneath in full size — the screenshot is the
           proof that it shipped, not the place anyone reads it. */
        if (c.live) {
          var liveShot = document.createElement('img');
          liveShot.className = 'post__live';
          liveShot.src = c.live;
          liveShot.alt = c.alt || '';
          liveShot.loading = 'lazy';
          liveShot.decoding = 'async';
          liveShot.width = 1620; liveShot.height = 866;
          card.appendChild(liveShot);
        }

        /* lazy — these sit inside a closed window, so they cost nothing until
           someone actually opens the project */
        if (!c.live && c.image) {
          var shot = document.createElement('img');
          shot.className = 'post__shot';
          shot.src = c.image;
          shot.alt = c.alt || '';
          shot.loading = 'lazy';
          shot.decoding = 'async';
          shot.width = 560; shot.height = 700;
          card.appendChild(shot);
        }

        var copy = el('div', 'post__copy');
        if (c.school) { copy.appendChild(el('p', 'post__school', c.school)); }
        copy.appendChild(el('p', 'post__text', c.text || ''));
        if (c.featured || c.tags) {
          var meta = el('p', 'post__meta');
          if (c.featured) { meta.appendChild(document.createTextNode('Featured: ' + c.featured)); }
          if (c.featured && c.tags) { meta.appendChild(document.createElement('br')); }
          if (c.tags) { meta.appendChild(document.createTextNode(c.tags)); }
          copy.appendChild(meta);
        }
        if (c.note) { copy.appendChild(el('p', 'post__note', c.note)); }
        card.appendChild(copy);
        container.appendChild(card);
      }
    });
  }

  /* ---------------------------------------------------------------------------
     4. Work tiles
     ------------------------------------------------------------------------- */

  /* Tilt the card toward the pointer. Only on devices with a real pointer — on a
     touchscreen there's nothing to follow, and :hover would stick after a tap. */
  var canTilt = window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reduceMotion;
  var MAX_TILT = 8;   // degrees at the very edge of the card

  function addTilt(wrap, tile) {
    var raf = 0, rx = 0, ry = 0;

    function apply() {
      raf = 0;
      tile.style.setProperty('--rx', rx.toFixed(2) + 'deg');
      tile.style.setProperty('--ry', ry.toFixed(2) + 'deg');
    }

    wrap.addEventListener('pointermove', function (e) {
      var r = tile.getBoundingClientRect();
      if (!r.width || !r.height) { return; }
      ry = (((e.clientX - r.left) / r.width) - 0.5) * 2 * MAX_TILT;
      rx = (((e.clientY - r.top) / r.height) - 0.5) * -2 * MAX_TILT;
      if (!raf) { raf = requestAnimationFrame(apply); }   /* one write per frame */
    });

    wrap.addEventListener('pointerleave', function () {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      tile.style.setProperty('--rx', '0deg');
      tile.style.setProperty('--ry', '0deg');
    });
  }
  function buildTile(item, groupKey) {
    var btn = el('button', 'tile');
    btn.type = 'button';
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.dataset.group = groupKey;
    btn.dataset.id = item.id;

    /* optional image slot — a labelled placeholder box until a file is set */
    if (item.media) {
      var media = el('div', 'tile__media');
      if (item.media.image) {
        media.classList.add('tile__media--art');
        var img = document.createElement('img');
        img.src = item.media.image;
        img.alt = item.media.alt || '';
        img.loading = 'lazy';
        img.decoding = 'async';
        media.appendChild(img);
      } else {
        media.classList.add('tile__media--empty');
        media.appendChild(el('span', 'chip', '[PLACEHOLDER]'));
      }
      btn.appendChild(media);
    }

    var head = el('div', 'tile__head');
    head.appendChild(el('span', 'tile__eyebrow', item.eyebrow || ''));

    btn.appendChild(head);
    btn.appendChild(el('h3', 'tile__title', item.title || 'Untitled'));
    btn.appendChild(el('p', 'tile__summary', item.summary || ''));

    /* `foot: false` in work-data.js takes the whole bottom row off a tile —
       the stat (or the [PLACEHOLDER] chip), the arrow, and the rule above
       them — so the card ends on its summary. Leave the key out and the row
       renders as it always has. The tile is still a button and still opens
       the sheet; the arrow was decoration, and `aria-hidden` already kept it
       out of the accessible name. */
    if (item.foot !== false) {
      var foot = el('div', 'tile__foot');
      if (item.placeholder) {
        foot.appendChild(el('span', 'chip', '[PLACEHOLDER]'));
      } else if (item.footnote) {
        foot.appendChild(el('span', null, item.footnote));
      } else {
        /* No stat to show: drop the span entirely rather than centring an empty
           one (flex gap still counts it, which would nudge the arrow off-centre),
           and let the CSS take the rule above it away too. */
        foot.classList.add('tile__foot--bare');
      }
      var arrow = el('span', 'tile__arrow');
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '↗';
      foot.appendChild(arrow);
      btn.appendChild(foot);
    }

    btn.addEventListener('click', function () { openSheet(item, btn); });

    /* the wrapper owns the perspective; the button is what actually rotates */
    var wrap = el('div', 'tile3d');
    wrap.appendChild(btn);
    if (canTilt) { addTilt(wrap, btn); }
    return wrap;
  }

  function renderTiles(groupKey, mountId) {
    var mount = $(mountId);
    if (!mount || typeof WORK_DATA === 'undefined') { return; }
    var items = WORK_DATA[groupKey] || [];
    mount.innerHTML = '';
    if (!items.length) {
      mount.appendChild(el('p', 'work__intro', 'Nothing here yet. Add a project in js/work-data.js.'));
      return;
    }
    items.forEach(function (item) { mount.appendChild(buildTile(item, groupKey)); });
  }

  /* ---------------------------------------------------------------------------
     5. Journal feed  (newest first, sorted by date)
     ------------------------------------------------------------------------- */
  function formatDate(iso) {
    var d = new Date(iso + 'T00:00:00');
    if (isNaN(d.getTime())) { return iso; }
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  function renderJournal() {
    var mount = $('#journal-feed');
    if (!mount || typeof JOURNAL_ENTRIES === 'undefined') { return; }

    var entries = JOURNAL_ENTRIES.slice().sort(function (a, b) {
      return new Date(b.date) - new Date(a.date);   /* newest first */
    });

    mount.innerHTML = '';
    if (!entries.length) {
      mount.appendChild(el('p', 'work__intro', 'No entries yet. Add one in js/journal-data.js.'));
      return;
    }

    entries.forEach(function (entry, i) {
      /* Blank lines in the template literal become separate paragraphs. */
      var paras = String(entry.body || '').trim().split(/\n\s*\n/)
        .map(function (chunk) { return chunk.replace(/\s*\n\s*/g, ' ').trim(); })
        .filter(Boolean);

      mount.appendChild(buildTile({
        id: 'entry-' + i,
        media: { image: entry.image || null, alt: entry.imageAlt || '' },
        eyebrow: formatDate(entry.date),
        title: entry.title || 'Untitled',
        footnote: 'Read entry',
        placeholder: false,
        plainBody: paras
      }, 'journal'));
    });
  }

  /* ---------------------------------------------------------------------------
     6. Segmented toggle — swaps the panel AND the whole page theme
     ------------------------------------------------------------------------- */

  /* ---------------------------------------------------------------------------
     The heading flip. Each letter is its own element so they can stagger; the
     typeface is exchanged while they're blurred out, hiding the swap.
     ------------------------------------------------------------------------- */
  var reflection = $('.neon__reflection');
  var workTitle = $('#work-title');
  var FLIP_MS = 620, STAGGER = 22, letterCount = 0, flipTimer = 0, swapTimer = 0;

  if (reflection && workTitle) { reflection.textContent = workTitle.textContent; }

  if (workTitle) {
    var headingText = workTitle.textContent;
    /* the split is decorative — the heading keeps one readable name for AT */
    workTitle.setAttribute('aria-label', headingText);

    var letters = el('span', 'flip');
    letters.setAttribute('aria-hidden', 'true');
    headingText.split('').forEach(function (ch, i) {
      var sp = el('span', 'ltr', ch === ' ' ? '\u00A0' : ch);
      sp.style.setProperty('--i', i);
      letters.appendChild(sp);
    });
    letterCount = headingText.length;
    workTitle.textContent = '';
    workTitle.appendChild(letters);
  }

  function flipHeading(key) {
    if (!workTitle) { return; }

    if (reduceMotion) {                       /* no theatre — just swap */
      document.body.setAttribute('data-headfont', key);
      return;
    }

    window.clearTimeout(swapTimer);
    window.clearTimeout(flipTimer);

    workTitle.classList.remove('is-flip');
    void workTitle.offsetWidth;               /* restart the animation */
    workTitle.classList.add('is-flip');

    /* swap when the middle letter is at its most blurred */
    var swapAt = FLIP_MS * 0.5 + (letterCount / 2) * STAGGER;
    swapTimer = window.setTimeout(function () {
      document.body.setAttribute('data-headfont', key);
    }, swapAt);

    flipTimer = window.setTimeout(function () {
      workTitle.classList.remove('is-flip');
    }, FLIP_MS + letterCount * STAGGER + 60);
  }

  /* Tilt the neon sign toward the pointer as you move around the section header,
     so it reads as an object standing off the wall rather than flat artwork.
     Passion theme only, real pointers only. */
  (function () {
    var neon = $('.neon');
    var area = $('.work__head');
    if (!canTilt || !neon || !area || !workTitle) { return; }

    var raf = 0, rx = 0, ry = 0;
    function clamp(v, max) { return Math.max(-max, Math.min(max, v)); }

    function apply() {
      raf = 0;
      workTitle.style.setProperty('--nrx', rx.toFixed(2) + 'deg');
      workTitle.style.setProperty('--nry', ry.toFixed(2) + 'deg');
    }

    area.addEventListener('pointermove', function (e) {
      if (document.body.dataset.theme !== 'passion') { return; }
      var r = neon.getBoundingClientRect();
      if (!r.width || !r.height) { return; }
      /* clamped: the tracking area is taller than the sign, so without this the
         pointer near the tiles would swing it far past the intended range */
      ry = clamp((((e.clientX - r.left) / r.width) - 0.5) * 12, 6);
      rx = clamp((((e.clientY - r.top) / r.height) - 0.5) * -8, 4);
      if (!raf) { raf = requestAnimationFrame(apply); }
    });

    function level() {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      workTitle.style.setProperty('--nrx', '0deg');
      workTitle.style.setProperty('--nry', '0deg');
    }
    area.addEventListener('pointerleave', level);
    window.addEventListener('themechange', level);
  })();

  /* The neon script face is only ever used by the Passion theme, so it isn't in
     index.html — it's fetched the first time someone opens that tab. */
  var neonFontRequested = false;
  function loadNeonFont() {
    if (neonFontRequested) { return; }
    neonFontRequested = true;
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Allura&display=swap';
    document.head.appendChild(link);
  }
  var tabs = $$('.segmented__btn');
  var pill = $('.segmented__pill');
  var introEl = $('#work-intro');
  var themeMeta = $('meta[name="theme-color"]');

  function movePillTo(thumb, btn) {
    if (!thumb || !btn) { return; }
    thumb.style.width = btn.offsetWidth + 'px';
    thumb.style.transform = 'translateX(' + btn.offsetLeft + 'px)';
  }

  function movePill(btn) { movePillTo(pill, btn); }

  /* ---------------------------------------------------------------------------
     Channel tabs inside a project window. Same control as the page toggle, same
     keyboard contract: roving tabindex, arrows/Home/End, one panel visible.
     ------------------------------------------------------------------------- */
  function buildSectionTabs(sections, mount, uid) {
    var list = el('div', 'segmented segmented--inline');
    list.setAttribute('role', 'tablist');
    list.setAttribute('aria-label', 'Channels in this project');

    var thumb = el('span', 'segmented__pill');
    thumb.setAttribute('aria-hidden', 'true');
    list.appendChild(thumb);
    list.style.gridTemplateColumns = 'repeat(' + sections.length + ', 1fr)';

    var btns = [], panels = [];

    sections.forEach(function (sec, i) {
      var b = el('button', 'segmented__btn', sec.label);
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.id = uid + '-tab-' + sec.id;
      b.setAttribute('aria-controls', uid + '-panel-' + sec.id);
      b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      b.tabIndex = i === 0 ? 0 : -1;
      list.appendChild(b);
      btns.push(b);

      var panel = el('div', 'sheet__section');
      panel.id = uid + '-panel-' + sec.id;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', b.id);
      panel.tabIndex = 0;
      renderBody(panel, sec.blocks);
      if (i !== 0) { panel.hidden = true; }
      panels.push(panel);
    });

    function select(i, focus) {
      btns.forEach(function (b, j) {
        b.setAttribute('aria-selected', j === i ? 'true' : 'false');
        b.tabIndex = j === i ? 0 : -1;
        panels[j].hidden = j !== i;
      });
      movePillTo(thumb, btns[i]);
      if (focus) { btns[i].focus(); }
      /* A panel that was hidden has no laid-out grid, so a logo wall inside one
         can only be measured now that it is visible. */
      centerLogoTail(panels[i]);
      requestAnimationFrame(updateScrollEnd);   /* panel height changed */
    }

    btns.forEach(function (b, i) {
      b.addEventListener('click', function () { select(i); });
      b.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { next = (i + 1) % btns.length; }
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { next = (i - 1 + btns.length) % btns.length; }
        else if (e.key === 'Home') { next = 0; }
        else if (e.key === 'End') { next = btns.length - 1; }
        if (next !== null) { e.preventDefault(); select(next, true); }
      });
    });

    mount.appendChild(list);
    panels.forEach(function (p) { mount.appendChild(p); });
    /* the control has no width until it's in the document */
    requestAnimationFrame(function () { movePillTo(thumb, btns[0]); });
  }

  function selectTab(btn, opts) {
    opts = opts || {};
    if (!btn) { return; }
    var key = btn.dataset.themeKey;

    tabs.forEach(function (t) {
      var on = t === btn;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;

      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (!panel) { return; }
      if (on) {
        panel.hidden = false;
        /* restart the panel entry animation */
        panel.style.animation = 'none';
        void panel.offsetHeight;
        panel.style.animation = '';
      } else {
        panel.hidden = true;
      }
    });

    /* The neon sign is switched off — the heading row is collapsed on both
       tabs — so the script face is no longer fetched. Restore this line if
       the sign ever comes back. */
    /* if (key === 'passion') { loadNeonFont(); } */
    flipHeading(key);
    window.dispatchEvent(new Event('themechange'));

    /* The page-wide theme crossfade lives entirely in CSS. */
    document.body.setAttribute('data-theme', key);
    if (themeMeta && THEME_COLORS[key]) { themeMeta.setAttribute('content', THEME_COLORS[key]); }

    if (introEl && typeof WORK_COPY !== 'undefined') {
      /* An empty string is a real value here, not "leave it alone": a tab with
         no intro line hides the paragraph rather than keeping the last one. */
      var intro = WORK_COPY[key] || '';
      introEl.textContent = intro;
      introEl.hidden = !intro;
    }

    movePill(btn);
    if (opts.focus) { btn.focus(); }
    initReveals();
  }

  tabs.forEach(function (btn, index) {
    btn.addEventListener('click', function () { selectTab(btn); });

    /* Roving-tabindex keyboard support for the tablist */
    btn.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { next = tabs[(index + 1) % tabs.length]; }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { next = tabs[(index - 1 + tabs.length) % tabs.length]; }
      else if (e.key === 'Home') { next = tabs[0]; }
      else if (e.key === 'End') { next = tabs[tabs.length - 1]; }
      if (next) { e.preventDefault(); selectTab(next, { focus: true }); }
    });
  });

  window.addEventListener('resize', function () {
    movePill(tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0]);
    if (sheetOpen) { updateScrollEnd(); centerLogoTail($('#sheet-body')); }
  });

  /* ---------------------------------------------------------------------------
     7. Nav — active link highlighting
     ------------------------------------------------------------------------- */
  function initNav() {
    var links = $$('.nav__link');
    var sections = links
      .map(function (a) { return document.querySelector(a.getAttribute('href')); })
      .filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) { return; }

    var visible = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { visible[entry.target.id] = entry.isIntersecting ? entry.intersectionRatio : 0; });

      var bestId = null, best = 0;
      Object.keys(visible).forEach(function (id) {
        if (visible[id] > best) { best = visible[id]; bestId = id; }
      });
      if (!bestId) { return; }
      links.forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('href') === '#' + bestId);
      });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] });

    sections.forEach(function (s) { io.observe(s); });
  }

  /* ---------------------------------------------------------------------------
     8. Bottom sheet (project detail overlay)
     ------------------------------------------------------------------------- */
  var sheet      = $('#sheet');
  var scrim      = $('#scrim');
  var sheetScroll= $('#sheet-scroll');
  var closeBtn   = $('#sheet-close');
  var lastFocus  = null;
  var sheetOpen  = false;

  var FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

  /* Clears the bottom fade once there's nothing left to scroll to, so a short
     entry doesn't look like it's been cut off. */
  function updateScrollEnd() {
    if (!sheetScroll) { return; }
    var reachedEnd = sheetScroll.scrollTop + sheetScroll.clientHeight >= sheetScroll.scrollHeight - 4;
    var fitsAlready = sheetScroll.scrollHeight <= sheetScroll.clientHeight + 4;
    sheet.classList.toggle('is-end', reachedEnd || fitsAlready);
  }

  if (sheetScroll) {
    sheetScroll.addEventListener('scroll', updateScrollEnd, { passive: true });
  }

  function lockScroll(lock) {
    if (lock) {
      var gap = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.paddingRight = gap > 0 ? gap + 'px' : '';
      document.body.classList.add('is-locked');
    } else {
      document.body.classList.remove('is-locked');
      document.body.style.paddingRight = '';
    }
  }

  function fillSheet(item) {
    /* Per-project accent. Falls back to the theme's own ink when a project
       doesn't set one, so every rule using it still works. */
    sheet.style.setProperty('--accent-piece', item.accent || 'var(--fg)');
    sheet.classList.toggle('has-hero', !!(item.hero && item.hero.image));

    var hero = $('#sheet-hero');
    if (item.hero && item.hero.image) {
      hero.innerHTML = '';
      var art = document.createElement('img');
      art.className = 'sheet__hero-img';
      art.src = item.hero.image;
      art.alt = item.hero.alt || '';
      hero.appendChild(art);
      hero.hidden = false;
    } else {
      hero.hidden = true;
      hero.innerHTML = '';
    }

    /* Name the dialog explicitly rather than relying on the heading element,
       which some layouts hide. aria-label wins over aria-labelledby. */
    sheet.setAttribute('aria-label', item.title || 'Project details');

    $('#sheet-eyebrow').textContent = item.eyebrow || '';
    $('#sheet-title').textContent = item.title || '';

    var tagList = $('#sheet-tags');
    tagList.innerHTML = '';
    (item.tags || []).forEach(function (tag) { tagList.appendChild(el('li', null, tag)); });
    tagList.hidden = !(item.tags && item.tags.length);

    var metaList = $('#sheet-meta');
    metaList.innerHTML = '';
    (item.meta || []).forEach(function (row) {
      var wrap = document.createElement('div');
      wrap.appendChild(el('dt', null, row.label));
      wrap.appendChild(el('dd', null, row.value));
      metaList.appendChild(wrap);
    });
    metaList.hidden = !(item.meta && item.meta.length);

    var body = $('#sheet-body');
    body.innerHTML = '';
    if (item.plainBody) {
      /* journal prose — inserted as text, never parsed as markup */
      item.plainBody.forEach(function (para) { body.appendChild(el('p', null, para)); });
    } else {
      renderBody(body, item.body);
    }

    /* Channel tabs, when a project is split across them */
    if (item.sections && item.sections.length) {
      buildSectionTabs(item.sections, body, 'sec-' + (item.id || 'x'));
    }

    /* Optional pull-out block of sample copy */
    if (item.excerpt && item.excerpt.lines && item.excerpt.lines.length) {
      var box = el('div', 'sheet__excerpt');
      if (item.excerpt.label) { box.appendChild(el('h3', null, item.excerpt.label)); }
      item.excerpt.lines.forEach(function (line) {
        var p = document.createElement('p');
        p.innerHTML = line;
        box.appendChild(p);
      });
      body.appendChild(box);
    }

    /* Optional outbound link */
    if (item.link && item.link.href) {
      var a = el('a', 'sheet__link', item.link.label || 'View project');
      a.href = item.link.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.insertAdjacentHTML('beforeend', ' <span aria-hidden="true">↗</span>');
      var row = el('p', 'sheet__linkrow');
      row.appendChild(a);
      body.appendChild(row);
    }

    /* After everything is in the DOM, so the grid has real track widths */
    centerLogoTail(body);
  }

  function openSheet(item, trigger) {
    lastFocus = trigger || document.activeElement;
    fillSheet(item);

    scrim.hidden = false;
    sheetOpen = true;
    sheet.setAttribute('aria-hidden', 'false');
    lockScroll(true);

    requestAnimationFrame(function () {
      scrim.classList.add('is-open');
      sheet.classList.add('is-open');
    });

    sheetScroll.scrollTop = 0;
    requestAnimationFrame(updateScrollEnd);          /* after the content is in */
    window.setTimeout(function () { closeBtn.focus(); }, reduceMotion ? 0 : 120);
  }

  function closeSheet() {
    if (!sheetOpen) { return; }
    /* the viewer lives on top of this window; it cannot outlast it */
    if (lightboxOpen) { closeLightbox(); }
    sheetOpen = false;
    sheet.classList.remove('is-open');
    scrim.classList.remove('is-open');
    sheet.setAttribute('aria-hidden', 'true');
    lockScroll(false);

    window.setTimeout(function () {
      if (!sheetOpen) { scrim.hidden = true; }
    }, reduceMotion ? 0 : 440);

    if (lastFocus && typeof lastFocus.focus === 'function') { lastFocus.focus(); }
  }

  if (scrim) { scrim.addEventListener('click', closeSheet); }
  if (closeBtn) { closeBtn.addEventListener('click', closeSheet); }

  /* ---------------------------------------------------------------------------
     8b. Full-size image viewer

     A second layer over the detail window, for the email sends. It can only be
     opened from inside an open sheet, so the body is already scroll-locked and
     this never touches lockScroll — unlocking on close would unlock the sheet
     behind it too. Escape and Tab are handled in the sheet's own keydown
     listener below, which checks this first: a second listener would fire
     after that one and close the sheet out from under the viewer.
     ------------------------------------------------------------------------- */
  var lightbox      = $('#lightbox');
  var lightboxImg   = $('#lightbox-img');
  var lightboxShut  = $('#lightbox-close');
  var lightboxScroll= $('#lightbox-scroll');
  var lightboxOpen  = false;
  var lightboxFrom  = null;

  function openLightbox(src, alt, trigger) {
    if (!lightbox) { return; }
    lightboxFrom = trigger || document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    lightbox.hidden = false;
    lightboxOpen = true;
    lightboxScroll.scrollTop = 0;
    requestAnimationFrame(function () { lightbox.classList.add('is-open'); });
    window.setTimeout(function () { lightboxShut.focus(); }, reduceMotion ? 0 : 80);
  }

  function closeLightbox() {
    if (!lightboxOpen) { return; }
    lightboxOpen = false;
    lightbox.classList.remove('is-open');
    window.setTimeout(function () {
      if (!lightboxOpen) {
        lightbox.hidden = true;
        /* drop the source so a closed viewer isn't holding a decoded 520px
           image per send the visitor happened to open */
        lightboxImg.removeAttribute('src');
      }
    }, reduceMotion ? 0 : 260);
    if (lightboxFrom && typeof lightboxFrom.focus === 'function') { lightboxFrom.focus(); }
  }

  if (lightboxShut) { lightboxShut.addEventListener('click', closeLightbox); }
  if (lightboxScroll) {
    /* click anywhere off the image to close — the image itself does not, so a
       stray click while reading doesn't dismiss what you're reading */
    lightboxScroll.addEventListener('click', function (e) {
      if (e.target !== lightboxImg) { closeLightbox(); }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (!sheetOpen) { return; }

    /* The viewer is the top layer, so it answers first — Escape closes the
       send and leaves the detail window open behind it. */
    if (lightboxOpen) {
      if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); return; }
      if (e.key === 'Tab') {
        /* one control in here, so Tab has nowhere else to go */
        e.preventDefault(); lightboxShut.focus();
      }
      return;
    }

    if (e.key === 'Escape') { e.preventDefault(); closeSheet(); return; }

    /* Focus trap */
    if (e.key === 'Tab') {
      var focusables = $$(FOCUSABLE, sheet).filter(function (n) {
        return n.offsetWidth || n.offsetHeight || n.getClientRects().length;
      });
      if (!focusables.length) { e.preventDefault(); return; }
      var first = focusables[0];
      var last = focusables[focusables.length - 1];

      if (!sheet.contains(document.activeElement)) {
        e.preventDefault(); first.focus(); return;
      }
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------------------------------------------------------------------------
     9. Boot
     ------------------------------------------------------------------------- */
  renderTiles('copywriting', '#tiles-copywriting');
  renderTiles('passion', '#tiles-passion');
  renderJournal();
  initNav();
  initReveals();

  /* Default state: Copywriting */
  var initialTab = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0] || tabs[0];
  if (initialTab) {
    if (introEl && typeof WORK_COPY !== 'undefined') {
      introEl.textContent = WORK_COPY[initialTab.dataset.themeKey] || '';
      introEl.hidden = !introEl.textContent;
    }
    /* No transition on the very first pill placement */
    var prev = pill ? pill.style.transition : '';
    if (pill) { pill.style.transition = 'none'; }
    movePill(initialTab);
    requestAnimationFrame(function () { if (pill) { pill.style.transition = prev; } });
  }

  /* Fonts can change button widths — reposition once they land */
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      movePill(tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0]);
    });
  }
})();
