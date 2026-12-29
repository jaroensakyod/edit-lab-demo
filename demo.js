'use strict';

(() => {
  const byId = id => document.getElementById(id);
  const menu = byId('menu');
  const nav = byId('nav');

  function toggleMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.querySelector('use').setAttribute('href', open ? '#i-cross' : '#i-menu');
  }

  menu.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    toggleMenu(open);
    if (open) nav.querySelector('a').focus({preventScroll: true});
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target) && (!nav.contains(event.target) || event.target.closest('a'))) {
      toggleMenu(false);
    }
  });
  document.addEventListener('focusin', event => {
    if (!menu.contains(event.target) && !nav.contains(event.target)) toggleMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      toggleMenu(false);
      menu.focus();
    }
  });

  const filters = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('.sample[data-demo]')];
  const notes = {
    featured: 'ลองเทียบก่อนและหลังตัดพร้อมแทร็ก หรือสลับดูสองเวอร์ชันในงานสินค้า ห้องพัก และที่ดิน',
    class: 'ชุดฝึกมี 4 งาน เริ่มจากลุงเอขายเบอร์เกอร์ แล้วลองตัดรีวิวครีม พาชมห้อง และนำเสนอที่ดิน',
    highlight: 'ไฮไลต์เป็นตัวอย่างผลงานเพิ่มเติม ดูวิธีตามคน จับจังหวะเพลง และเว้นจังหวะก่อนเฉลยมุก',
    all: 'ในคอร์สมี 4 งานให้ฝึกตาม อีก 6 คลิปเป็นตัวอย่างเพิ่มเติมให้ดูเทคนิคการตัดต่อ'
  };
  const more = byId('more');
  byId('note').setAttribute('aria-live', 'polite');

  function filterGallery(group) {
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === group)));
    cards.forEach((card, index) => {
      card.hidden = !(group === 'all' || (group === 'featured' ? index < 5 : card.dataset.group === group));
    });
    more.parentElement.hidden = group === 'all';
    byId('note').textContent = notes[group];
  }
  filters.forEach(button => button.addEventListener('click', () => filterGallery(button.dataset.filter)));
  more.addEventListener('click', () => {
    const firstExtra = cards.find(card => card.hidden);
    filterGallery('all');
    if (firstExtra) firstExtra.focus();
  });
  filterGallery('featured');

  const clips = {
    comedy: {
      title: 'ลุงเอขายเบอร์เกอร์',
      tip: 'ช่วงวินาทีที่ 10 ฟังคำถามเรื่องราคา แล้วดูว่าตัวเลข 5,000 บาทขึ้นตรงกับคำตอบในมุกตอนไหน'
    },
    land: {
      title: 'ที่ดินสู่บ้านจำลอง',
      tip: 'ลองเปิดด้วยที่ดินแล้วสลับไปดูบ้านก่อน แนวเขตและบ้านเป็นภาพจำลองเพื่อฝึกตัดต่อ',
      alternate: 'land-house',
      labels: ['เปิดด้วยที่ดิน', 'เปิดด้วยบ้าน']
    },
    sport: {
      title: 'ไฮไลต์ฟุตบอล',
      tip: 'ดูว่ากรอบภาพขยับตามคนและบอลอย่างไร แล้วฟังเสียงคนดูในสนามช่วงวินาทีที่ 18'
    },
    cream: {
      title: 'รีวิวครีม',
      tip: 'เทียบเวลาที่เห็นเนื้อครีมและวิธีทา เมื่อตัดให้เหลือ 5 วินาทียังเห็นขั้นตอนไหนชัดบ้าง',
      alternate: 'cream-short',
      labels: ['ฉบับ 11 วินาที', 'ฉบับ 5 วินาที']
    },
    room: {
      title: 'พาชมห้องพัก',
      tip: 'สลับสองมุมเปิด แล้วดูว่ามุมไหนช่วยให้เห็นจุดเด่นของห้องตั้งแต่ภาพแรก',
      alternate: 'room-bed',
      labels: ['เปิดด้วยระเบียง', 'เปิดด้วยเตียง']
    },
    edm: {
      title: 'เวทีดีเจ',
      tip: 'ระวังภาพไฟกะพริบ • ช่วงวินาทีที่ 15 ดูการแบ่งภาพสามช่องให้ตรงจังหวะเพลง'
    },
    surf: {
      title: 'โต้คลื่น',
      tip: 'จอซ้ายเป็นคลิปกระโดดร่มที่ใช้ดูจังหวะ จอกลางเป็นคลิปดิบ และจอขวาเป็นผลงานหลังตัด'
    },
    podcast: {
      title: 'สัมภาษณ์นักวิจัย',
      tip: 'ฟังคำอธิบายเรื่องภูเขา Ahuna Mons แล้วดูว่าซับภาษาอังกฤษขึ้นตรงกับคำพูดอย่างไร'
    },
    sell: {
      title: 'สกินแคร์ 5 มุม',
      tip: 'ดูการสลับภาพ 5 มุมเพื่อให้เห็นเนื้อครีมกับวิธีใช้ แล้วฟังว่าใส่เสียงตรงไหนในภาพที่เดิมไม่มีเสียง'
    },
    cat: {
      title: 'มุกลูกแมว',
      tip: 'ช่วงวินาทีที่ 7 ลองฟังเสียงหัวเราะจริงพร้อมดูจังหวะซูมและเปลี่ยนคำบนจอ'
    }
  };

  // All routes and media paths come from the fixed catalogue, never the raw URL.
  const routes = new Map();
  for (const [key, clip] of Object.entries(clips)) {
    const slugs = clip.alternate ? [key, clip.alternate] : [key + '-compare', key];
    const labels = clip.labels || ['เทียบพร้อมแทร็ก', 'หลังตัด'];
    clip.versions = slugs.map((slug, index) => {
      const version = {
        key, slug, index, label: labels[index],
        url: (clip.alternate ? 'examples/' : '') + slug + '.mp4',
        poster: clip.alternate ? 'examples/' + key + '.webp' : slug + '.jpg'
      };
      routes.set(slug, version);
      return version;
    });
  }
  routes.set('burger', routes.get('comedy'));
  routes.set('burger-compare', routes.get('comedy-compare'));

  const player = byId('player');
  const video = player.querySelector('video');
  const play = player.querySelector('[data-play]');
  const variants = ['compare', 'final'].map(mode => player.querySelector('[data-variant="' + mode + '"]'));
  const booking = byId('booking');
  const message = booking.querySelector('textarea');
  const linkStatus = byId('linkStatus');
  let active = null;

  function start() {
    const requested = active;
    video.play().catch(error => {
      if (requested === active && error.name !== 'AbortError') play.hidden = false;
    });
  }

  function show(version, autoplay = false) {
    const clip = clips[version.key];
    const sameClip = active && active.key === version.key;
    const position = sameClip && !clip.alternate && !video.ended ? video.currentTime : 0;
    active = version;
    video.pause();
    byId('ptitle').textContent = clip.title;
    byId('pdesc').textContent = clip.tip + (clip.alternate ? ' • ตัวอย่างฝึกภาพ ไม่มีเสียง' : '');
    byId('direct').href = version.url;
    linkStatus.replaceChildren();
    variants.forEach((button, index) => {
      button.textContent = clip.versions[index].label;
      button.setAttribute('aria-pressed', String(index === version.index));
    });
    video.setAttribute('aria-label', clip.title + ' ' + version.label);
    video.setAttribute('aria-describedby', 'pdesc');
    const wide = ['surf', 'cat'].includes(version.key);
    video.style.setProperty('--ratio', clip.alternate || version.index ? '9/16' : (wide ? '16/9' : '1'));
    video.poster = version.poster;
    video.src = version.url;
    video.load();
    video.onloadedmetadata = () => {
      if (active === version && position > 0) video.currentTime = Math.min(position, video.duration);
    };
    play.hidden = autoplay;
    if (!player.open) {
      player.showModal();
      player.querySelector('[data-close]').focus({preventScroll: true});
    }
    player.scrollTop = 0;
    if (autoplay) start();
  }

  function stop() {
    active = null;
    video.pause();
    video.removeAttribute('src');
    video.removeAttribute('poster');
    video.load();
    if (player.open) player.close();
  }

  play.addEventListener('click', start);
  byId('direct').addEventListener('click', () => video.pause());
  video.addEventListener('play', () => { play.hidden = true; });
  video.addEventListener('ended', () => { play.hidden = false; });
  video.addEventListener('error', () => {
    if (active) linkStatus.textContent = 'เล่นไม่ได้ ลองเปิดไฟล์วิดีโอโดยตรง';
  });

  document.querySelectorAll('[data-demo]').forEach(button => {
    button.addEventListener('click', () => {
      const version = clips[button.dataset.demo].versions[0];
      // One entry per open dialog so Back always returns to the original gallery position.
      history.pushState({editLabPlayer: true}, '', '#' + version.slug);
      show(version, version.key !== 'edm');
    });
  });
  variants.forEach((button, index) => button.addEventListener('click', () => {
    if (!active || active.index === index) return;
    const version = clips[active.key].versions[index];
    const autoplay = version.key !== 'edm' || !video.paused;
    history.replaceState(history.state, '', '#' + version.slug);
    show(version, autoplay);
  }));

  function followUrl() {
    const version = routes.get(location.hash.slice(1));
    if (version && active !== version) {
      if (booking.open) booking.close();
      show(version);
    } else if (!version && active) {
      stop();
    }
  }
  window.addEventListener('hashchange', followUrl);
  window.addEventListener('popstate', followUrl);

  function dismiss(dialog) {
    if (dialog !== player) {
      dialog.close();
      return;
    }
    stop();
    if (history.state?.editLabPlayer && history.length > 1) history.back();
    else history.replaceState(history.state, '', location.pathname + location.search);
  }
  for (const dialog of [player, booking]) {
    dialog.querySelector('[data-close]').addEventListener('click', () => dismiss(dialog));
    dialog.addEventListener('cancel', event => {
      event.preventDefault();
      dismiss(dialog);
    });
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dismiss(dialog);
    });
  }

  const messages = {
    490: 'สนใจคอร์ส Edit Lab แบบวิดีโอเรียนเอง 490 บาท ขอรายละเอียดการสมัครและวิธีรับไฟล์ฝึกหน่อยได้ไหม 😊',
    990: 'สนใจเรียน Edit Lab ตัวต่อตัว 1 ชั่วโมง ราคา 990 บาท มีคิวว่างวันไหนบ้าง 😊',
    1490: 'สนใจเรียน Edit Lab ตัวต่อตัว 2 ชั่วโมง ราคา 1,490 บาท อยากฝึกกับคลิปของตัวเอง มีคิวว่างวันไหนบ้าง แล้วต้องเตรียมคลิปยังไง 😊'
  };
  document.querySelectorAll('[data-plan]').forEach(button => button.addEventListener('click', () => {
    message.value = messages[button.dataset.plan];
    byId('notice').textContent = '';
    booking.showModal();
    booking.querySelector('[data-close]').focus({preventScroll: true});
  }));

  async function copy(text, status, success, field) {
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = success;
    } catch {
      status.textContent = 'เลือกไว้ให้แล้ว กดคัดลอกได้เลย';
      if (!field) {
        field = document.createElement('input');
        field.readOnly = true;
        field.value = text;
        field.setAttribute('aria-label', 'ลิงก์สำหรับคัดลอก');
        field.style.cssText = 'width:100%;max-width:100%;font-size:16px';
        status.appendChild(field);
      }
      field.focus();
      field.select();
    }
  }
  byId('copybutton').addEventListener('click', () => {
    copy(message.value, byId('notice'), 'คัดลอกแล้ว กลับไปวางในแชทได้เลย', message);
  });
  byId('copylink').addEventListener('click', () => {
    const url = new URL(location.href);
    url.search = '';
    url.hash = active.slug;
    copy(url.href, linkStatus, 'คัดลอกลิงก์แล้ว');
  });
  followUrl();
})();
