/* ==========================================================================
   Seoul 2026/27 Travel Guide — Interactive Leaflet Real-Coordinate Maps
   Powers Day 1-2 route maps (index.html) and Hongdae/Yeonnam bars map (bars.html)
   Privacy note: Homestay marker uses the general Yeonnam-dong area only.
   ========================================================================== */
(() => {
  if (typeof L === 'undefined') return;

  function addWarmBaseLayer(map) {
    L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
      subdomains: 'abc',
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap · HOT',
    }).addTo(map);
  }

  function makePinIcon(label, variant, isWide) {
    return L.divIcon({
      className: 'lf-pin-wrap',
      html: `<span class="lf-pin lf-pin--${variant}${isWide ? ' lf-pin--wide' : ''}">${label}</span>`,
      iconSize: isWide ? [40, 26] : [28, 28],
      iconAnchor: isWide ? [20, 13] : [14, 14],
      popupAnchor: [0, -16],
    });
  }

  function popupHtml(item) {
    const imgHtml = item.img
      ? `<div class="lf-pop-img"><img src="${item.img}" alt="${item.title}" loading="lazy" /></div>`
      : '';
    const jumpHtml = item.anchor
      ? `<a class="lf-pop-btn lf-pop-btn--primary" href="#${item.anchor}">看下方详情 ↓</a>`
      : '';
    const naverHtml = item.naver
      ? `<a class="lf-pop-btn" href="${item.naver}" target="_blank" rel="noopener noreferrer">Naver 导航 ↗</a>`
      : '';
    return `
      <div class="lf-pop">
        ${imgHtml}
        <div class="lf-pop-body">
          <div class="lf-pop-time">${item.time}</div>
          <div class="lf-pop-title">${item.title}</div>
          <p class="lf-pop-desc">${item.desc}</p>
          <div class="lf-pop-actions">${jumpHtml}${naverHtml}</div>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     1. DAY 1 HONGDAE -> YEONNAM REAL STREET MAP (index.html)
     ======================================================================== */
  const d1Container = document.querySelector('[data-d1-leaflet]');
  if (d1Container) {
    const mapEl = d1Container.querySelector('#d1-leaflet-map');
    const map = L.map(mapEl, {
      center: [37.5558, 126.9242],
      zoom: 15,
      scrollWheelZoom: false,
      zoomControl: true,
    });
    addWarmBaseLayer(map);

    // Real OSRM street-following Hongdae walking paths + Gongdeok subway leg
    const ROUTE_MORNING = [
      [37.55752, 126.92495], // Hongik Univ. Station
      [37.55460, 126.93580], // Sinchon direction
      [37.54448, 126.95136], // Gongdeok Station
      [37.54107, 126.94908], // Fritz Coffee Dohwa
    ];

    const ROUTE_SOUTH = [
      [37.55753, 126.92547], [37.55769, 126.92504], [37.55848, 126.92610],
      [37.55524, 126.92146], [37.55431, 126.92225], [37.55285, 126.92220],
      [37.55156, 126.92109], // Blue Elephant
      [37.55180, 126.91990], // COYSEIO HOUSE
      [37.55040, 126.91960],
      [37.54936, 126.91941], // Gentle Monster
      [37.54890, 126.92200], // SCULPTOR
      [37.55060, 126.92235],
      [37.55229, 126.92261], // Gukbogam Lunch
    ];

    const ROUTE_NORTH = [
      [37.55229, 126.92261], [37.55460, 126.92350], [37.55680, 126.92440],
      [37.55769, 126.92504], [37.55855, 126.92525], // Hetras
      [37.55966, 126.92437], // Salt Bread
      [37.56033, 126.92389], [37.56230, 126.92240], // Yeonnam Homestay
    ];

    const ROUTE_OATS = [
      [37.56230, 126.92240],
      [37.56547, 126.92194],
    ];

    const polyMorning = L.polyline(ROUTE_MORNING, { color: '#315675', weight: 3.5, dashArray: '7 6', opacity: 0.8 }).addTo(map);
    const polySouth = L.polyline(ROUTE_SOUTH, { color: '#c46246', weight: 4.5, opacity: 0.92 }).addTo(map);
    const polyNorth = L.polyline(ROUTE_NORTH, { color: '#3f6651', weight: 4.5, opacity: 0.92 }).addTo(map);
    const polyOats = L.polyline(ROUTE_OATS, { color: '#9c6416', weight: 2.5, dashArray: '4 5', opacity: 0.7 }).addTo(map);

    const D1_STOPS = [
      {
        id: 'stop-fritz', phase: 'morning', label: '1', variant: 'cobalt',
        coords: [37.541067, 126.949077],
        time: '① 08:00 - 09:40 · 早饭回血',
        title: 'Fritz Coffee 桃花总店（孔德站）',
        desc: '弘大存箱后坐 1 站地铁即达，复古韩屋吃现烤羊角包 + 拿铁 + 化妆。',
        img: './assets/images/d1-fritz.webp',
        anchor: 'stop-fritz',
        naver: 'https://map.naver.com/p/search/%ED%94%84%EB%A6%B3%EC%B8%A0+%EB%8F%84%ED%99%94%EC%A0%90',
      },
      {
        id: 'stop-daiso', phase: 'south', label: '2', variant: 'terra',
        coords: [37.55776, 126.92560],
        time: '② 10:00 - 10:45 · 4 号口',
        title: 'Daiso 大创 7 层旗舰店',
        desc: '踩点开门买暖宝宝、厚袜、分装瓶与伴手礼（Olive Young 留给 Day 3 晚弘大 Town 一次买齐）。',
        img: './assets/images/d1-daiso.webp',
        anchor: 'stop-daiso',
        naver: 'https://map.naver.com/p/search/%EB%8B%A4%EC%9D%B4%EC%86%8C+%ED%99%8D%EB%8C%802%ED%98%B8%EC%A0%90',
      },
      {
        id: 'stop-nyunyu', phase: 'south', label: '3', variant: 'terra',
        coords: [37.554315, 126.922245],
        time: '③a 10:55 - 11:20 · 9 号口',
        title: 'NYUNYU 弘大店',
        desc: '踩 11:00 开门第一波挑耳饰、帽子和发夹，可现场退税；结账务必核对新拿货品吊牌价与小票金额。',
        img: './assets/images/d1-nyunyu.webp',
        anchor: 'stop-nyunyu',
        naver: 'https://map.naver.com/p/search/%EB%89%B4%EB%89%B4+%ED%99%8D%EB%8C%80%EC%A0%90',
      },
      {
        id: 'stop-adidas-hd', phase: 'south', label: 'A', variant: 'terra',
        coords: [37.55530, 126.92195],
        time: '③b 11:22 - 11:45 · 9 号口旁',
        title: 'Adidas 弘大品牌中心（아디다스 홍대）',
        desc: '양화로 148（11:00-22:00）｜3 层大店服务好：1 楼三叶草、2 楼首尔限定刺绣定制、3 楼鞋墙，支持退税。',
        img: './assets/images/d2-seongsu-west.webp',
        anchor: 'stop-adidas-hd',
        naver: 'https://map.naver.com/p/search/%EC%95%84%EB%94%94%EB%8B%A4%EC%8A%A4+%ED%99%8D%EB%8C%80+%EB%B8%8C%EB%9E%9C%EB%93%9C+%EC%84%BC%ED%84%B0',
      },
      {
        id: 'stop-blueelephant', phase: 'south', label: '4', variant: 'terra',
        coords: [37.551564, 126.921088],
        time: '④ 11:50 - 12:05 · 墨镜平替',
        title: 'Blue Elephant 弘大旗舰店',
        desc: '约 49,900 韩元高颜值墨镜平替，修饰亚洲脸型，4 人互相帮挑超好玩。',
        img: './assets/images/d1-blueelephant.webp',
        anchor: 'stop-blueelephant',
        naver: 'https://map.naver.com/p/search/%EB%B8%94%EB%A3%A8%EC%97%98%EB%A6%AC%ED%8E%80%ED%8A%B8+%ED%99%8D%EB%8C%80',
      },
      {
        id: 'stop-coyseio', phase: 'south', label: '5', variant: 'terra',
        coords: [37.55180, 126.91990],
        time: '⑤ 12:07 - 12:25 · 12:00 开门',
        title: 'COYSEIO HOUSE 弘大旗舰店',
        desc: '距 Blue Elephant 仅步行 2 分钟！甜酷风蝴蝶结包、猫咪 Tee 与针织开衫首尔最全旗舰店。',
        img: './assets/images/d1-coyseio.webp',
        anchor: 'stop-coyseio',
        naver: 'https://map.naver.com/p/search/%EC%BD%94%EC%9D%B4%EC%84%B8%EC%9D%B4%EC%98%A4+%ED%95%98%EC%9A%B0%EC%8A%A4',
      },
      {
        id: 'stop-gm', phase: 'south', label: '6', variant: 'terra',
        coords: [37.549362, 126.919414],
        time: '⑥ 12:30 - 12:50 · 只试戴记型号',
        title: 'Gentle Monster 弘大旗舰店',
        desc: '最西南端艺术展厅：只试戴拍型号，回免税店 App 叠金卡买更省几百块！',
        img: './assets/images/d1-gm.webp',
        anchor: 'stop-gm',
        naver: 'https://map.naver.com/p/search/%EC%A0%A0%ED%8B%80%EB%AA%AC%EC%8A%A4%ED%84%B0+%ED%99%8D%EB%8C%80',
      },
      {
        id: 'stop-sculptor', phase: 'south', label: '7', variant: 'terra',
        coords: [37.54890, 126.92200],
        time: '⑦ 13:00 - 13:25 · 13:00 刚开门',
        title: 'SCULPTOR 弘大/上水旗舰店',
        desc: '距 Gentle Monster 向东仅步行 3 分钟！美式复古潮牌旗舰店，常有折扣（仅支持刷卡），逛完往北走吃午饭。',
        img: './assets/images/d1-sculptor.webp',
        anchor: 'stop-sculptor',
        naver: 'https://map.naver.com/p/search/%EC%8A%A4%EC%BB%AC%ED%94%84%ED%84%B0+%ED%99%8D%EB%8C%80',
      },
      {
        id: 'stop-gukbogam', phase: 'south', label: '8', variant: 'rose',
        coords: [37.552287, 126.922610],
        time: '⑧ 13:30 - 14:35 · Day 1 午饭',
        title: '国宝鉴 弘大本店（국보감）',
        desc: '从 SCULPTOR 向北步行 4 分钟！错峰吃土豆脊骨汤、白切菜包肉和芝士炒饭。',
        img: './assets/images/d1-gukbogam.webp',
        anchor: 'stop-gukbogam',
        naver: 'https://map.naver.com/p/search/%EA%B5%AD%EB%B3%B4%EA%B0%90+%ED%99%8D%EB%8C%80%EB%B3%B8%EC%A0%90',
      },
      {
        id: 'stop-hetras', phase: 'north', label: '9', variant: 'sage',
        coords: [37.55855, 126.92525],
        time: '⑨ 14:45 - 15:05 · 香氛伴手礼',
        title: 'Hetras 弘大/延南香氛店',
        desc: '平价香氛伴手礼店（含弘大限定 54 号香），最值大罐洗手液与香薰，护手霜满 5 支可退税。',
        img: './assets/images/d1-hetras.webp',
        anchor: 'stop-hetras',
        naver: 'https://map.naver.com/p/search/%ED%97%A4%ED%8A%B8%EB%9D%BC%EC%8A%A4+%ED%99%8D%EB%8C%80%EC%A0%90',
      },
      {
        id: 'stop-saltbread', phase: 'north', label: '10', variant: 'sage',
        coords: [37.55966, 126.92437],
        time: '⑩ 15:10 - 15:25 · 现烤盐面包',
        title: '自然岛盐面包 延南店',
        desc: '一袋 4 个约 12,000 韩元，刚好一人一个趁热 15 分钟内吃（冷掉偏油别囤 2 袋）！',
        img: './assets/images/d1-saltbread.webp',
        anchor: 'stop-saltbread',
        naver: 'https://map.naver.com/p/search/%EC%9E%90%EC%97%B0%EB%8F%84%EC%86%8C%EA%B8%88%EB%B9%B5+%EC%97%B0%EB%82%A8',
      },
      {
        id: 'stop-checkin', phase: 'north', label: '宿', variant: 'ink',
        coords: [37.56230, 126.92240],
        time: '🏠 15:30 - 18:00 · 入住补觉',
        title: '延南洞民宿（弘大 3 号口）',
        desc: '弘大 3 号口取 4 个箱子步行 8-11 分钟入住，洗澡午睡回血至 18:00 跨年！',
        anchor: 'stop-checkin',
      },
      {
        id: 'stop-oats', phase: 'north', label: '☕', variant: 'amber',
        coords: [37.565466, 126.921940],
        time: '机动点位 · 三天随时顺路去',
        title: 'Oats Coffee 延南店',
        desc: '维也纳奶油拿铁与黄油司康神店，就在延南洞民宿附近，不强绑 Day 1。',
        img: './assets/images/d1-oats.webp',
        anchor: 'stop-oats',
        naver: 'https://map.naver.com/p/search/%EC%98%A4%EC%B8%A0%EC%BB%A4%ED%94%BC+%EC%97%B0%EB%82%A8%EC%A0%90',
      },
      {
        id: 'stop-hanwoo-soup', phase: 'south', label: '🍲', variant: 'amber',
        coords: [37.55392, 126.92040],
        time: '机动点位 · 24 小时热汤宵夜',
        title: '3 日韩牛汤饭 弘大店',
        desc: '24 小时全年无休 + 中文点餐机，招牌韩牛软豆腐汤饭/辣韩牛汤饭滚烫解酒，弘大 9 号口走 4 分钟。',
        img: './assets/images/d1-hanwoo-soup.webp',
        anchor: 'stop-hanwoo-soup',
        naver: 'https://map.naver.com/p/search/3%EC%9D%BC%ED%95%9C%EC%9A%B0%EA%B5%AD%EB%B0%A5+%ED%99%8D%EB%8C%80%EC%A0%90',
      },
      {
        id: 'stop-kyochon', phase: 'north', label: '🍗', variant: 'amber',
        coords: [37.56210, 126.92540],
        time: '机动点位 · 12:00-24:00 宵夜打包',
        title: '桥村炸鸡 延南店',
        desc: '就在弘大 3 号口回延南民宿正路上！蜂蜜/半半组合到店现炸打包，0 配送费且拎回民宿还烫嘴酥脆。',
        img: './assets/images/d1-kyochon.webp',
        anchor: 'stop-kyochon',
        naver: 'https://map.naver.com/p/search/%EA%B5%90%EC%B4%8C%EC%B9%98%ED%82%A8+%EC%97%B0%EB%82%A8%EC%A0%90',
      },
      {
        id: 'stop-bhc', phase: 'south', label: '🍗', variant: 'amber',
        coords: [37.55525, 126.92220],
        time: '机动点位 · 12:00-23:30/24:00 堂食外带',
        title: 'BHC 炸鸡 弘大店',
        desc: '弘大 8/9 号口小巷 2 楼，距延南 3 号口步行 7-10 分钟。4 人点雪花芝士 Combo + 酱油辣椒 + 芝士球，21:30 后错峰最爽。',
        img: './assets/images/d1-bhc.webp',
        anchor: 'stop-bhc',
        naver: 'https://map.naver.com/p/search/BHC%EC%B9%98%ED%82%A8+%ED%99%8D%EB%8C%80%EC%A0%90',
      },
    ];

    const markerById = new Map();
    const titleEl = d1Container.querySelector('[data-d1-title]');
    const metaEl = d1Container.querySelector('[data-d1-meta]');
    const ctaEl = d1Container.querySelector('[data-d1-cta]');

    function updateInspector(stop) {
      if (titleEl) titleEl.textContent = `${stop.time}｜${stop.title}`;
      if (metaEl) metaEl.textContent = stop.desc;
      if (ctaEl && stop.anchor) ctaEl.setAttribute('href', `#${stop.anchor}`);
    }

    D1_STOPS.forEach((stop) => {
      const m = L.marker(stop.coords, {
        icon: makePinIcon(stop.label, stop.variant, false),
        zIndexOffset: stop.id === 'stop-gukbogam' ? 200 : 0,
      })
        .addTo(map)
        .bindPopup(popupHtml(stop), { maxWidth: 265, className: 'lf-editorial-popup' });

      m.on('click', () => updateInspector(stop));
      markerById.set(stop.id, { marker: m, stop });
    });

    // Subtle Hongik Univ. Station hub marker
    L.marker([37.55752, 126.92495], {
      icon: makePinIcon('地铁', 'metro', true),
      zIndexOffset: -50,
    })
      .addTo(map)
      .bindTooltip('弘大入口站（2号线 / 机场铁路）', { direction: 'top', offset: [0, -14] });

    // Initial fit on core Hongdae + Yeonnam walking loop (keeps map super detailed!)
    const coreBounds = L.latLngBounds([
      [37.5488, 126.9188],
      [37.5659, 126.9306],
    ]);
    map.fitBounds(coreBounds, { padding: [26, 26] });

    const filterPills = Array.from(d1Container.querySelectorAll('.map-pill[data-filter]'));
    function applyD1Filter(phase) {
      filterPills.forEach((pill) => {
        const on = pill.dataset.filter === phase;
        pill.classList.toggle('is-active', on);
        pill.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      polyMorning.setStyle({ opacity: phase === 'morning' ? 0.95 : phase === 'all' ? 0.45 : 0.14 });
      polySouth.setStyle({ opacity: phase === 'south' || phase === 'all' ? 0.92 : 0.18 });
      polyNorth.setStyle({ opacity: phase === 'north' || phase === 'all' ? 0.92 : 0.18 });
      polyOats.setStyle({ opacity: phase === 'north' || phase === 'all' ? 0.7 : 0.15 });

      const pts = [];
      markerById.forEach(({ marker, stop }) => {
        const active = phase === 'all' || stop.phase === phase;
        marker.setOpacity(active ? 1 : 0.3);
        if (active && !(phase === 'all' && stop.id === 'stop-fritz')) {
          pts.push(stop.coords);
        }
      });

      if (phase === 'morning') {
        map.flyToBounds(L.latLngBounds([[37.5400, 126.9220], [37.5595, 126.9525]]), { padding: [32, 32], duration: 0.7 });
        const fritz = markerById.get('stop-fritz');
        if (fritz) {
          updateInspector(fritz.stop);
          fritz.marker.openPopup();
        }
      } else if (pts.length) {
        map.flyToBounds(L.latLngBounds(pts), { padding: [32, 32], maxZoom: 16, duration: 0.7 });
      }
    }

    filterPills.forEach((pill) => {
      pill.addEventListener('click', () => applyD1Filter(pill.dataset.filter));
    });

    // Allow shop cards below to focus & open popup on the real map
    document.querySelectorAll('[data-focus-stop]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const entry = markerById.get(btn.dataset.focusStop);
        if (!entry) return;
        d1Container.scrollIntoView({ behavior: 'smooth', block: 'center' });
        map.flyTo(entry.stop.coords, 17, { duration: 0.65 });
        setTimeout(() => entry.marker.openPopup(), 450);
        updateInspector(entry.stop);
      });
    });

    // Fix Leaflet sizing when switching back to Day 1
    document.addEventListener('day:changed', (e) => {
      if (e.detail && e.detail.dayId === '1') {
        setTimeout(() => map.invalidateSize(), 60);
      }
    });
  }

  /* ========================================================================
     1B. DAY 1 EVENING NYE LOOP MAP: YEONNAM -> MAJANG-DONG -> DDP (index.html)
     ======================================================================== */
  const d1NyeContainer = document.querySelector('[data-d1-nye-leaflet]');
  if (d1NyeContainer) {
    const mapEl = d1NyeContainer.querySelector('#d1-nye-leaflet-map');
    const map = L.map(mapEl, {
      center: [37.565, 126.985],
      zoom: 12,
      scrollWheelZoom: false,
      zoomControl: true,
    });
    addWarmBaseLayer(map);

    const ORIGIN = [37.56230, 126.92240]; // General Yeonnam-dong area (privacy-safe)
    const HONGIK = [37.55752, 126.92495];
    const WANGSIMNI = [37.56113, 127.03547];
    const MAJANG_NORTH = [37.57030, 127.04220];
    const DDP_PLAZA = [37.56707, 127.00990];
    const DOOTA = [37.56883, 127.00877];
    const EXIT14 = [37.56665, 127.00765];

    // Outbound Line 2 Hongdae -> Wangsimni -> Majang North Gate
    const ROUTE_OUT = [
      ORIGIN, HONGIK,
      [37.55513, 126.93689], // Sinchon
      [37.55673, 126.94589], // Ewha
      [37.55734, 126.95614], // Ahyeon
      [37.55970, 126.96367], // Chungjeongno
      [37.56323, 126.97484], // City Hall
      [37.56590, 126.98178], // Euljiro 1-ga
      [37.56630, 126.99100], // Euljiro 3-ga
      [37.56694, 126.99808], // Euljiro 4-ga
      [37.56514, 127.00790], // DDP Station
      [37.56597, 127.01782], // Sindang
      WANGSIMNI,
      [37.56610, 127.04297], // Majang Station (Line 5)
      MAJANG_NORTH,
    ];

    // Taxi 4 people Majang North Gate -> DDP / Doota (3.5 km, 8-12 min)
    const ROUTE_TAXI = [
      MAJANG_NORTH,
      [37.57060, 127.03300],
      [37.56980, 127.02200],
      [37.56920, 127.01400],
      DDP_PLAZA,
    ];

    const polyOut = L.polyline(ROUTE_OUT, { color: '#2d8a56', weight: 4, opacity: 0.85 }).addTo(map);
    const polyTaxi = L.polyline(ROUTE_TAXI, { color: '#c46246', weight: 4.5, dashArray: '8 6', opacity: 0.95 }).addTo(map);

    const NYE_EVENING_STOPS = [
      {
        id: 'nye-origin', group: 'all', label: '宿', variant: 'ink',
        coords: ORIGIN,
        time: '18:00 出发 · 01:20 返回',
        title: '延南洞民宿片区（弘大 3 号口）',
        desc: '18:00 坐 2 号线去马场洞北门吃韩牛；跨完年从东大门广场 13/14 号口坐 2 号线 20 分钟直接回民宿。',
        anchor: 'stop-checkin',
      },
      {
        id: 'nye-northgate', group: 'majang', label: '北', variant: 'terra',
        coords: MAJANG_NORTH,
        time: '⑫ 18:40 抵达 · 认准北门与现代商街',
        title: '马场畜产品市场北门（마장축산물시장 북문）',
        desc: '从往十里打车 5 分钟直达北门；左侧即现代商街（肉朋友 1 楼 + 와&우 2 楼），进门 50m 右侧即石信韩牛。',
        img: './assets/images/d1-majang-northgate.webp',
        anchor: 'stop-majang',
        naver: 'https://map.naver.com/p/search/%EB%A7%88%EC%9E%A5%EC%B6%95%EC%82%B0%EB%AC%BC%EC%8B%9C%EC%9E%A5+%EB%B6%81%EB%AC%B8',
      },
      {
        id: 'nye-seokshin', group: 'majang', label: '石', variant: 'rose',
        coords: [37.56985, 127.04215],
        time: '首选 ① · 本地 4.7★ · 09:00-21:00',
        title: '石信韩牛（석신한우）',
        desc: '마장로35나길 9｜北门进 50m 右侧，主打熟成 1++ 韩牛，韩国本地实名高分王，买完步行 1 分钟上 2 楼 와&우。',
        img: './assets/images/d1-majang-seokshin.webp',
        anchor: 'shop-seokshin',
        naver: 'https://map.naver.com/p/search/%EB%A7%88%EC%9E%A5%EB%8F%99+%EC%84%9D%EC%8B%A0%ED%95%9C%EC%9A%B0',
      },
      {
        id: 'nye-gogifriend', group: 'majang', label: '肉', variant: 'cobalt',
        coords: [37.57060, 127.04250],
        time: '首选 ② · Naver 4.64★ · 现代商街 1 楼',
        title: '肉朋友（고기친구 · 대명）',
        desc: '마장로35길 76 현대상가 104호｜Naver 4.64★（310 评），买完直接上同一栋楼 2 楼 와&우 开烤。',
        img: './assets/images/d1-majang-gogifriend.webp',
        anchor: 'shop-gogifriend',
        naver: 'https://map.naver.com/p/search/%EB%A7%88%EC%9E%A5%EB%8F%99+%EA%B3%A0%EA%B8%B0%EC%B9%9C%EA%B5%AC',
      },
      {
        id: 'nye-wau', group: 'majang', label: '烤', variant: 'sage',
        coords: [37.57072, 127.04266],
        time: '2 楼 炭火代烤推荐 · 12:00-22:00',
        title: 'Wine & 牛（와&우 · 现代商街 2 楼）',
        desc: '就在肉朋友正楼上 2 楼！清吧风炭火代烤，干净明亮排烟好，最后点单 21:20。',
        anchor: 'majang-grill',
        naver: 'https://map.naver.com/p/search/%EB%A7%88%EC%9E%A5%EB%8F%99+%EC%99%80%EC%95%A4%EC%9A%B0',
      },
      {
        id: 'nye-sehwa', group: 'majang', label: '世', variant: 'amber',
        coords: [37.57064, 127.04258],
        time: '北门同楼 · 会中文 · 09:00-22:00',
        title: '世华韩牛（세화한우）',
        desc: '마장로35길 76 현대상가 107호｜肉朋友旁 3 间，专做 1++(9) 现切、会中文，买完直接上同栋 2 楼 와&우 开烤。',
        img: './assets/images/d1-majang-sehwa.webp',
        anchor: 'shop-sehwa',
        naver: 'https://map.naver.com/p/search/%EB%A7%88%EC%9E%A5%EB%8F%99+%EC%84%B8%ED%99%94%ED%95%9C%EC%9A%B0',
      },
      {
        id: 'nye-insaeng', group: 'majang', label: '人', variant: 'sage',
        coords: [37.56840, 127.03950],
        time: '备选 ④ · 4.4-4.5★ · 11:00-21:50',
        title: '人生韩牛（인생한우）',
        desc: '마장로31길 43, 2 楼｜西门外独立冷柜精肉餐厅，环境干净且营业更晚（最后点单 20:40）。',
        img: './assets/images/d1-majang-insaeng.webp',
        anchor: 'shop-insaeng',
        naver: 'https://map.naver.com/p/search/%EB%A7%88%EC%9E%A5%EB%8F%99+%EC%9D%B8%EC%83%9D%ED%95%9C%EC%9A%B0',
      },
      {
        id: 'nye-ddp', group: 'ddp', label: '⑬', variant: 'cobalt',
        coords: DDP_PLAZA,
        time: '⑬ 22:30 - 01:00 · 跨年主会场',
        title: '东大门设计广场（DDP）和谐广场',
        desc: '张基河 Live + 222m 外墙倒数 & 零点屋顶烟花 + 电音 After Party（免费免预约）。',
        img: './assets/images/nye-ddp.webp',
        anchor: 'stop-ddp',
        naver: 'https://map.naver.com/p/search/%EB%8F%99%EB%8C%80%EB%AC%B8%EB%94%94%EC%9E%90%EC%9D%B8%ED%94%8C%EB%9D%BC%EC%9E%90',
      },
      {
        id: 'nye-doota', group: 'ddp', label: '暖', variant: 'amber',
        coords: DOOTA,
        time: '21:00 - 22:15 取暖 & 洗手间',
        title: 'Doota Mall（营业至 24:00）',
        desc: '紧邻东大门设计广场西北侧！2 楼星巴克 / 4 楼咖啡厅取暖，22:25 前在此上好洗手间。',
        anchor: 'ddp-guide',
        naver: 'https://map.naver.com/p/search/%EB%91%90%ED%83%80%EB%AA%B0',
      },
      {
        id: 'nye-exit14', group: 'ddp', label: '14', variant: 'metro',
        coords: EXIT14,
        time: '00:35 - 01:20 · 散场人少的进站口',
        title: '东大门历史文化公园站 13 / 14 号口',
        desc: '避开极挤的 1 号口，步行 3 分钟绕至 13/14 号口进 2 号线，9 站约 20 分钟直达弘大！',
        anchor: 'ddp-guide',
        naver: 'https://map.naver.com/p/search/%EB%8F%99%EB%8C%80%EB%AC%B8%EC%97%AD%EC%82%AC%EB%AC%B8%ED%99%94%EA%B3%B5%EC%9B%90%EC%97%AD+14%EB%B2%88%EC%B6%9C%EA%B5%AC',
      },
    ];

    const nyeMarkerById = new Map();
    const nyeTitleEl = d1NyeContainer.querySelector('[data-d1nye-title]');
    const nyeMetaEl = d1NyeContainer.querySelector('[data-d1nye-meta]');
    const nyeCtaEl = d1NyeContainer.querySelector('[data-d1nye-cta]');

    function updateNyeInspector(stop) {
      if (nyeTitleEl) nyeTitleEl.textContent = `${stop.time}｜${stop.title}`;
      if (nyeMetaEl) nyeMetaEl.textContent = stop.desc;
      if (nyeCtaEl && stop.anchor) nyeCtaEl.setAttribute('href', `#${stop.anchor}`);
    }

    NYE_EVENING_STOPS.forEach((stop) => {
      const m = L.marker(stop.coords, {
        icon: makePinIcon(stop.label, stop.variant, false),
        zIndexOffset: stop.id === 'nye-ddp' || stop.id === 'nye-seokshin' ? 200 : 0,
      })
        .addTo(map)
        .bindPopup(popupHtml(stop), { maxWidth: 265, className: 'lf-editorial-popup' });
      m.on('click', () => updateNyeInspector(stop));
      nyeMarkerById.set(stop.id, { marker: m, stop });
    });

    const fullEveningBounds = L.latLngBounds([ORIGIN, [37.5715, 127.0445], [37.5540, 126.9220]]);
    map.fitBounds(fullEveningBounds, { padding: [28, 28] });

    const nyePills = Array.from(d1NyeContainer.querySelectorAll('.map-pill[data-nyefilter]'));
    function applyNyeFilter(group) {
      nyePills.forEach((pill) => {
        const on = pill.dataset.nyefilter === group;
        pill.classList.toggle('is-active', on);
        pill.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      if (group === 'all') {
        polyOut.setStyle({ opacity: 0.85 });
        polyTaxi.setStyle({ opacity: 0.95 });
        nyeMarkerById.forEach(({ marker }) => marker.setOpacity(1));
        map.flyToBounds(fullEveningBounds, { padding: [28, 28], duration: 0.7 });
        return;
      }

      const pts = [];
      nyeMarkerById.forEach(({ marker, stop }) => {
        const active = stop.group === group;
        marker.setOpacity(active ? 1 : 0.35);
        if (active) pts.push(stop.coords);
      });
      if (pts.length) {
        map.flyToBounds(L.latLngBounds(pts), { padding: [44, 44], maxZoom: 17, duration: 0.7 });
      }
    }

    nyePills.forEach((pill) => {
      pill.addEventListener('click', () => applyNyeFilter(pill.dataset.nyefilter));
    });

    document.querySelectorAll('[data-focus-nye]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const entry = nyeMarkerById.get(btn.dataset.focusNye);
        if (!entry) return;
        d1NyeContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        map.flyTo(entry.stop.coords, 17, { duration: 0.65 });
        setTimeout(() => entry.marker.openPopup(), 450);
        updateNyeInspector(entry.stop);
      });
    });

    document.addEventListener('day:changed', (e) => {
      if (e.detail && e.detail.dayId === '1') {
        setTimeout(() => map.invalidateSize(), 60);
      }
    });
  }

  /* ========================================================================
     2. DAY 2 FULL-CITY ROUTE MAP: ANGUK -> PALACE -> TOSOKCHON -> SEONGSU -> EULJIRO / LIGHTS
     ======================================================================== */
  const d2CityContainer = document.querySelector('[data-d2-city-leaflet]');
  if (d2CityContainer) {
    const mapEl = d2CityContainer.querySelector('#d2-city-leaflet-map');
    const map = L.map(mapEl, {
      center: [37.562, 126.995],
      zoom: 12,
      scrollWheelZoom: false,
      zoomControl: true,
    });
    addWarmBaseLayer(map);

    const ORIGIN = [37.56230, 126.92240]; // General Yeonnam-dong area (privacy-safe)
    const HONGIK = [37.55752, 126.92495];
    const THANKS_OAT = [37.57905, 126.98545];
    const GYEONGBOK = [37.57960, 126.97700];
    const HOISIK = [37.57745, 126.98540]; // 북촌로2길 10 (Anguk Exit 2)
    const SEONGSU_CORE = [37.54250, 127.05580];
    const SEONGSU_STN = [37.54444, 127.05611];
    const LOTTE_DF_MD = [37.56480, 126.98180];
    const SHINSEGAE_MD = [37.56090, 126.98100];
    const KIM_MAKHOE_D2 = [37.54070, 126.94810];

    // Morning: Yeonnam taxi -> Thanks Oat Anguk -> Gyeongbokgung (East Gate in/out) -> Hoisik Anguk
    const ROUTE_D2_TAXI_AM = [
      ORIGIN,
      [37.5680, 126.9520],
      [37.5758, 126.9740],
      THANKS_OAT,
    ];
    const ROUTE_D2_WALK_AM = [
      THANKS_OAT,
      [37.5793, 126.9798], // Gyeongbokgung East Gate (Geonchunmun)
      GYEONGBOK,
      [37.5793, 126.9798], // Back out East Gate -> Anguk
      HOISIK,
    ];
    // Midday taxi: Hoisik Anguk -> Seongsu Yeonmujang-gil (~20-25 min)
    const ROUTE_D2_TAXI_PM = [
      HOISIK,
      [37.5745, 126.9960],
      [37.5640, 127.0260],
      [37.5515, 127.0430],
      SEONGSU_CORE,
    ];
    // Evening Line 2: Seongsu -> Euljiro 1-ga (Lotte/Shinsegae DF & 3D Lights) -> Cheonggyecheon -> Neungdong -> Line 2 Hongdae
    const ROUTE_D2_LINE2 = [
      SEONGSU_STN,
      [37.54718, 127.04737], // Ttukseom
      [37.56113, 127.03547], // Wangsimni
      [37.56597, 127.01782], // Sindang
      [37.56514, 127.00790], // DDP
      [37.56694, 126.99808], // Euljiro 4-ga
      [37.56620, 126.99100], // Euljiro 3-ga
      [37.56590, 126.98178], // Euljiro 1-ga
      LOTTE_DF_MD,
    ];
    const ROUTE_D2_WALK_PM = [
      LOTTE_DF_MD,
      SHINSEGAE_MD,
    ];
    const ROUTE_D2_HOME = [
      SHINSEGAE_MD,
      [37.5540, 126.9630],
      KIM_MAKHOE_D2,
      [37.5490, 126.9350],
      HONGIK,
      ORIGIN,
    ];

    const polyTaxiAm = L.polyline(ROUTE_D2_TAXI_AM, { color: '#315675', weight: 3.5, dashArray: '7 6', opacity: 0.72 }).addTo(map);
    const polyWalkAm = L.polyline(ROUTE_D2_WALK_AM, { color: '#c46246', weight: 4.5, opacity: 0.95 }).addTo(map);
    const polyTaxiPm = L.polyline(ROUTE_D2_TAXI_PM, { color: '#9c6416', weight: 3.5, dashArray: '7 6', opacity: 0.78 }).addTo(map);
    const polyLine2 = L.polyline(ROUTE_D2_LINE2, { color: '#2d8a56', weight: 4, opacity: 0.88 }).addTo(map);
    const polyWalkPm = L.polyline(ROUTE_D2_WALK_PM, { color: '#9d435a', weight: 4.5, opacity: 0.95 }).addTo(map);
    const polyHome = L.polyline(ROUTE_D2_HOME, { color: '#2d8a56', weight: 3.5, dashArray: '5 6', opacity: 0.65 }).addTo(map);

    const D2_CITY_STOPS = [
      {
        id: 'd2-origin', group: 'all', label: '宿', variant: 'ink',
        coords: ORIGIN,
        time: '09:15 出发 · 22:05 返回换装',
        title: '延南洞民宿片区（弘大 3 号口）',
        desc: '09:15 4 人打车 18 分钟直达安国 Thanks Oat 吃早饭；晚间在麻浦吃完金生鱼片坐机场铁路 1 站或打车 8 分钟回民宿放袋子换装。',
      },
      {
        id: 'd2-thanksoat', group: 'morning', label: '1', variant: 'terra',
        coords: THANKS_OAT,
        time: '① 09:30 - 10:25 · 元旦早饭',
        title: 'Thanks Oat 安国店（땡스오트 안국）',
        desc: '북촌로 21-10（08:00-19:00）｜木质小院无糖手工希腊酸奶碗 + 巴西莓碗 + 三明治，免排 1 小时大长队，步行 6 分钟直接进景福宫。',
        img: './assets/images/d2-thanksoat.webp',
        anchor: 'stop-d2-thanksoat',
        naver: 'https://map.naver.com/p/search/%EB%95%A1%EC%8A%A4%EC%98%A4%ED%8A%B8+%EC%95%88%EA%B5%AD',
      },
      {
        id: 'd2-palace', group: 'morning', label: '2', variant: 'cobalt',
        coords: GYEONGBOK,
        time: '② 10:30 - 11:40 · 东门进东门出',
        title: '景福宫（경복궁）',
        desc: '사직로 161｜从安国步行 6 分钟经东门（建春门）入宫，11:00 逛宫时顺手用 CatchTable 远程取号「호이식」，东门出回安国吃午饭。',
        img: './assets/images/d2-gyeongbokgung.webp',
        anchor: 'stop-d2-palace',
        naver: 'https://map.naver.com/p/search/%EA%B2%BD%EB%B3%B5%EA%B6%81',
      },
      {
        id: 'd2-hoisik', group: 'morning', label: '3', variant: 'rose',
        coords: HOISIK,
        time: '③ 11:45 - 12:50 · Day 2 午饭',
        title: '호이식 钟路安国店（호이식 종로 안국）',
        desc: '북촌로2길 10｜安国 2 号口步行 3 分钟，浓汤一只鸡锅加年糕刀削面 + 直火辣炒鱿鱼 + 绿豆饼；饭后 3 号线转 2 号线 30-35 分钟去圣水。',
        img: './assets/images/d2-hoisik.webp',
        anchor: 'stop-d2-hoisik',
        naver: 'https://map.naver.com/p/search/%ED%98%B8%EC%9D%B4%EC%8B%9D+%EC%A2%85%EB%A1%9C+%EC%95%88%EA%B5%AD',
      },
      {
        id: 'd2-seongsu-hub', group: 'seongsu', label: '圣', variant: 'amber',
        coords: SEONGSU_CORE,
        time: '④-⑦ 13:25 - 17:20 · 圣水练武场路 4 站',
        title: '圣水洞练武场路 600 米逛吃圈',
        desc: '经典海礼咖啡 -> 人生四格 -> Verish -> 北面韩国限定 -> Musinsa Megastore / 大林仓库 / EQL。',
        img: './assets/images/d2-musinsa-eql.webp',
        anchor: 'phase-d2-seongsu',
        naver: 'https://map.naver.com/p/search/%EC%84%B1%EC%88%98+%EC%97%B0%EB%AC%B4%EC%9E%A5%EA%B8%B8',
      },
      {
        id: 'd2-dutyfree', group: 'evening', label: '8', variant: 'rose',
        coords: [37.56125, 126.98135],
        time: '⑧a 17:40 - 19:35 · 主逛明洞新世界免税',
        title: '明洞新世界免税店（신세계면세점 명동점 8-12 楼）',
        desc: '1/1 周五开至 20:30！人比乐天少很多，先上 12 楼 客服中心办金卡登记返点，再逛 11 楼 潮牌与 10 楼 美妆香氛。',
        img: './assets/images/tax-hero.webp',
        anchor: 'stop-d2-dutyfree',
        naver: 'https://map.naver.com/p/search/%EC%8B%A0%EC%84%B8%EA%B3%84%EB%A9%B4%EC%84%B8%EC%A0%90+%EB%AA%85%EB%8F%99%EC%A0%90',
      },
      {
        id: 'd2-lotte-df', group: 'evening', label: '乐', variant: 'cobalt',
        coords: LOTTE_DF_MD,
        time: '⑧b 可选顺逛 · 至 20:00',
        title: '明洞乐天免税店总店（롯데면세점 명동본점 9-12 楼）',
        desc: '乙支路入口站 7/8 号口直连！大牌名表珠宝最全，距新世界仅步行 5 分钟，19:30 前 12 楼 登记返点。',
        img: './assets/images/tax-hero.webp',
        anchor: 'stop-d2-dutyfree',
        naver: 'https://map.naver.com/p/search/%EB%A1%AF%EB%8D%B0%EB%A9%B4%EC%84%B8%EC%A0%90+%EB%AA%85%EB%8F%99%EB%B3%B8%EC%A0%90',
      },
      {
        id: 'd2-shinsegae', group: 'evening', label: '光', variant: 'amber',
        coords: SHINSEGAE_MD,
        time: '⑧c 19:35 顺拍 · 冬季 3D 巨幕',
        title: '明洞新世界百货本馆 3D 灯光秀',
        desc: '逛完新世界免税直接下楼顺拍！站斜对面首尔中央邮局一侧拍全景，1 月每晚 17:00-24:00 每 3 分钟一轮，门口直接打车去麻浦。',
        img: './assets/images/nye-myeongdong.webp',
        anchor: 'stop-d2-dutyfree',
        naver: 'https://map.naver.com/p/search/%EC%8B%A0%EC%84%B8%EA%B3%84%EB%B0%B1%ED%99%94%EC%A0%90+%EB%B3%B8%EC%A0%90',
      },
      {
        id: 'd2-kimmakhoe', group: 'evening', label: '9', variant: 'sage',
        coords: KIM_MAKHOE_D2,
        time: '⑨ 19:50 - 21:50 · Day 2 晚饭',
        title: '金生鱼片 麻浦店（김막회 마포점）',
        desc: '마포구 도화길 20-1｜新世界门口打车 12-15 分钟，开至凌晨 04-05 点；熟成生鱼片/冬季肥𫚕鱼 + 直火辣鸡爪 + 海鲜拉面，1/1 出发前查 Naver「영업중」。',
        img: './assets/images/d3-kimmakhoe.webp',
        anchor: 'stop-d2-kimmakhoe',
        naver: 'https://map.naver.com/p/search/%EA%B9%80%EB%A7%89%ED%9A%8C+%EB%A7%88%ED%8F%AC%EC%A0%90',
      },
    ];

    const cityMarkerById = new Map();
    const cityTitleEl = d2CityContainer.querySelector('[data-d2city-title]');
    const cityMetaEl = d2CityContainer.querySelector('[data-d2city-meta]');
    const cityCtaEl = d2CityContainer.querySelector('[data-d2city-cta]');

    function updateD2CityInspector(stop) {
      if (cityTitleEl) cityTitleEl.textContent = `${stop.time}｜${stop.title}`;
      if (cityMetaEl) cityMetaEl.textContent = stop.desc;
      if (cityCtaEl && stop.anchor) cityCtaEl.setAttribute('href', `#${stop.anchor}`);
    }

    D2_CITY_STOPS.forEach((stop) => {
      const m = L.marker(stop.coords, {
        icon: makePinIcon(stop.label, stop.variant, false),
        zIndexOffset: stop.id === 'd2-hoisik' || stop.id === 'd2-kimmakhoe' ? 200 : 0,
      })
        .addTo(map)
        .bindPopup(popupHtml(stop), { maxWidth: 265, className: 'lf-editorial-popup' });
      m.on('click', () => updateD2CityInspector(stop));
      cityMarkerById.set(stop.id, { marker: m, stop });
    });

    const fullD2Bounds = L.latLngBounds([ORIGIN, [37.5825, 127.0630], [37.5380, 126.9200]]);
    map.fitBounds(fullD2Bounds, { padding: [26, 26] });

    const d2CityPills = Array.from(d2CityContainer.querySelectorAll('.map-pill[data-d2filter]'));
    function applyD2CityFilter(group) {
      d2CityPills.forEach((pill) => {
        const on = pill.dataset.d2filter === group;
        pill.classList.toggle('is-active', on);
        pill.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      polyTaxiAm.setStyle({ opacity: group === 'all' || group === 'morning' ? 0.75 : 0.14 });
      polyWalkAm.setStyle({ opacity: group === 'all' || group === 'morning' ? 0.95 : 0.16 });
      polyTaxiPm.setStyle({ opacity: group === 'all' || group === 'seongsu' ? 0.78 : 0.14 });
      polyLine2.setStyle({ opacity: group === 'all' || group === 'evening' ? 0.88 : 0.16 });
      polyWalkPm.setStyle({ opacity: group === 'all' || group === 'evening' ? 0.95 : 0.16 });
      polyHome.setStyle({ opacity: group === 'all' || group === 'evening' ? 0.65 : 0.12 });

      if (group === 'all') {
        cityMarkerById.forEach(({ marker }) => marker.setOpacity(1));
        map.flyToBounds(fullD2Bounds, { padding: [26, 26], duration: 0.7 });
        return;
      }

      const pts = [];
      cityMarkerById.forEach(({ marker, stop }) => {
        const active = stop.group === group;
        marker.setOpacity(active ? 1 : 0.3);
        if (active) pts.push(stop.coords);
      });
      if (pts.length) {
        map.flyToBounds(L.latLngBounds(pts), { padding: [46, 46], maxZoom: 15, duration: 0.7 });
      }
    }

    d2CityPills.forEach((pill) => {
      pill.addEventListener('click', () => applyD2CityFilter(pill.dataset.d2filter));
    });

    document.querySelectorAll('[data-focus-d2]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const entry = cityMarkerById.get(btn.dataset.focusD2);
        if (!entry) return;
        d2CityContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        map.flyTo(entry.stop.coords, 16, { duration: 0.65 });
        setTimeout(() => entry.marker.openPopup(), 450);
        updateD2CityInspector(entry.stop);
      });
    });

    let d2CityFitted = false;
    document.addEventListener('day:changed', (e) => {
      if (e.detail && e.detail.dayId === '2') {
        setTimeout(() => {
          map.invalidateSize();
          if (!d2CityFitted) {
            map.fitBounds(fullD2Bounds, { padding: [26, 26] });
            d2CityFitted = true;
          }
        }, 70);
      }
    });
  }

  /* ========================================================================
     4. DAY 2 SEONGSU YEONMUJANG-GIL STREET-LEVEL MICRO MAP (index.html)
     ======================================================================== */
  const d2SeongsuContainer = document.querySelector('[data-d2-seongsu-leaflet]');
  if (d2SeongsuContainer) {
    const mapEl = d2SeongsuContainer.querySelector('#d2-seongsu-leaflet-map');
    const map = L.map(mapEl, {
      center: [37.5422, 127.0558],
      zoom: 16,
      scrollWheelZoom: false,
      zoomControl: true,
    });
    addWarmBaseLayer(map);

    // Real West -> East Yeonmujang-gil + Seongsui-ro walking path
    const SS_WEST_PATH = [
      [37.54308, 127.05310], // Classic Haerye Coffee (연무장길 28-20)
      [37.54298, 127.05375], // Seongsu Photo Booths (연무장길 17 / 연무장7길 5)
      [37.54275, 127.05395], // Verish Seongsu (연무장길 36)
    ];

    const SS_EAST_PATH = [
      [37.54275, 127.05395], // Verish Seongsu (연무장길 36)
      [37.54258, 127.05455], // TNF White Label Seongsu (연무장길 46-1)
      [37.54036, 127.05586], // MUSINSA MEGASTORE Seongsu (성수이로 62)
      [37.54215, 127.05632], // Musinsa @Daelim Changgo (성수이로 74)
      [37.54215, 127.05925], // EQL GROVE (연무장15길 11)
    ];

    const SS_TO_METRO = [
      [37.54215, 127.05632], // Musinsa @Daelim Changgo -> straight north
      [37.54444, 127.05611], // Seongsu Station Exit 3
    ];

    const polySsWest = L.polyline(SS_WEST_PATH, { color: '#c46246', weight: 4.5, opacity: 0.94 }).addTo(map);
    const polySsEast = L.polyline(SS_EAST_PATH, { color: '#315675', weight: 4.5, opacity: 0.94 }).addTo(map);
    const polySsMetro = L.polyline(SS_TO_METRO, { color: '#2d8a56', weight: 3.5, dashArray: '6 6', opacity: 0.8 }).addTo(map);

    const SEONGSU_STOPS = [
      {
        id: 'ss-haerye', group: 'west', label: '4', variant: 'amber',
        coords: [37.54308, 127.05310],
        time: '④ 13:25 - 14:15 · 咖啡甜品',
        title: '经典海礼咖啡 Classic Haerye Coffee',
        desc: '연무장길 28-20（11:30-22:00）｜宽敞红砖咖啡大店，必点海礼拿铁、手冲咖啡与吉拿甜甜圈。',
        img: './assets/images/d2-haerye.webp',
        anchor: 'stop-d2-haerye',
        naver: 'https://map.naver.com/p/search/%ED%81%B4%EB%9E%98%EC%8B%9D%ED%95%B4%EB%A1%80%EC%BB%A4%ED%94%BC+%EC%84%B1%EC%88%98',
      },
      {
        id: 'ss-photobooth', group: 'west', label: '拍', variant: 'rose',
        coords: [37.54298, 127.05375],
        time: '📸 14:15 · 圣水人生四格',
        title: 'Haru Film & Don\'t Lxxk Up 圣水店',
        desc: 'Haru Film（연무장길 17，海礼对面步行 1 分钟，显白最稳）& Don\'t Lxxk Up（연무장7길 5，海礼向东步行 2 分钟，俯拍酷炫）。',
        img: './assets/images/d2-photobooth.webp',
        anchor: 'stop-d2-photobooth',
        naver: 'https://map.naver.com/p/search/%ED%95%98%EB%A3%A8%ED%95%84%EB%A6%84+%EC%84%B1%EC%88%98%EC%A0%90',
      },
      {
        id: 'ss-verish', group: 'west', label: '5', variant: 'rose',
        coords: [37.54275, 127.05395],
        time: '⑤ 14:30 - 15:05 · 11:00-20:00',
        title: 'Verish 圣水旗舰店（베리시 성수）',
        desc: '연무장길 36｜海礼步行 2 分钟！韩国爆火无痕无钢圈内衣（Cool Fit 约 2.3-3 万₩），2 楼现场量码试穿并支持退税。',
        img: './assets/images/d2-verish.webp',
        anchor: 'stop-d2-verish',
        naver: 'https://map.naver.com/p/search/%EB%B2%A0%EB%A6%AC%EC%8B%9C+%EC%84%B1%EC%88%98',
      },
      {
        id: 'ss-tnf', group: 'east', label: '6', variant: 'rose',
        coords: [37.54258, 127.05455],
        time: '⑥ 15:10 - 15:50 · 北面韩国限定',
        title: '北面韩国限定旗舰店（White Label 圣水）',
        desc: '연무장길 46-1｜Verish 往东步行 1 分钟，韩国限定羽绒服与外套最新最全，带护照退税。',
        img: './assets/images/d2-musinsa-eql.webp',
        anchor: 'stop-d2-tnf',
        naver: 'https://map.naver.com/p/search/%EB%85%B8%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%8A%A4+%ED%99%94%EC%9D%B4%ED%8A%B8%EB%9D%BC%EB%B2%A8+%EC%84%B1%EC%88%98',
      },
      {
        id: 'ss-mega', group: 'east', label: '7', variant: 'cobalt',
        coords: [37.54036, 127.05586],
        time: '⑦a 15:55 - 16:45 · 2026 新开 5 层总店',
        title: 'MUSINSA MEGASTORE 圣水（무신사 메가스토어 성수）',
        desc: '성수이로 62（11:00-22:00）｜北面往东南走 3 分钟先逛 B1-4F 近千品牌总店（1-2F 韩潮 + 2F 美妆 + 3F Standard），逛完向北直走 2 分钟进大林仓库。',
        img: './assets/images/d2-musinsa-eql.webp',
        anchor: 'stop-d2-musinsa',
        naver: 'https://map.naver.com/p/search/%EB%AC%B4%EC%8B%A0%EC%82%AC+%EB%A9%94%EA%B0%80%EC%8A%A4%ED%86%A0%EC%96%B4+%EC%84%B1%EC%88%98',
      },
      {
        id: 'ss-musinsa', group: 'east', label: '仓', variant: 'cobalt',
        coords: [37.54215, 127.05632],
        time: '⑦b 16:45 - 17:00 · 红砖仓库顺路打卡',
        title: 'Musinsa Store 圣水 @大林仓库',
        desc: '성수이로 74（11:00-22:00）｜就在 Megastore 回圣水站 3 号口正路上！顺路 10-15 分钟拍红砖仓库大片；再向北 3 分钟进地铁，或向东 3-4 分钟顺逛 EQL。',
        img: './assets/images/d2-musinsa-eql.webp',
        anchor: 'stop-d2-musinsa',
        naver: 'https://map.naver.com/p/search/%EB%AC%B4%EC%8B%A0%EC%82%AC+%EC%8A%A4%ED%86%A0%EC%96%B4+%EC%84%B1%EC%88%98+%EB%8C%80%EB%A6%BC%EC%B0%BD%EA%B3%A0',
      },
      {
        id: 'ss-eql', group: 'east', label: 'E', variant: 'cobalt',
        coords: [37.54215, 127.05925],
        time: '⑦c 机动顺逛 · 先锋买手百货',
        title: 'EQL GROVE 圣水（이큐엘）',
        desc: '연무장15길 11｜大林仓库往东走 3-4 分钟，男女装+户外运动+生活杂货齐全，时间充裕可顺路扫 1 月初秋冬折扣。',
        img: './assets/images/d2-musinsa-eql.webp',
        anchor: 'stop-d2-musinsa',
        naver: 'https://map.naver.com/p/search/EQL+%EC%84%B1%EC%88%98',
      },
    ];

    const ssMarkerById = new Map();
    const ssTitleEl = d2SeongsuContainer.querySelector('[data-d2ss-title]');
    const ssMetaEl = d2SeongsuContainer.querySelector('[data-d2ss-meta]');
    const ssCtaEl = d2SeongsuContainer.querySelector('[data-d2ss-cta]');

    function updateSsInspector(stop) {
      if (ssTitleEl) ssTitleEl.textContent = `${stop.time}｜${stop.title}`;
      if (ssMetaEl) ssMetaEl.textContent = stop.desc;
      if (ssCtaEl && stop.anchor) ssCtaEl.setAttribute('href', `#${stop.anchor}`);
    }

    SEONGSU_STOPS.forEach((stop) => {
      const m = L.marker(stop.coords, {
        icon: makePinIcon(stop.label, stop.variant, false),
        zIndexOffset: stop.id === 'ss-haerye' || stop.id === 'ss-mega' ? 200 : 0,
      })
        .addTo(map)
        .bindPopup(popupHtml(stop), { maxWidth: 265, className: 'lf-editorial-popup' });
      m.on('click', () => updateSsInspector(stop));
      ssMarkerById.set(stop.id, { marker: m, stop });
    });

    // Seongsu Station 3/4 Exit hub marker
    L.marker([37.54444, 127.05611], {
      icon: makePinIcon('圣水站', 'metro', true),
      zIndexOffset: -50,
    })
      .addTo(map)
      .bindTooltip('圣水站 3/4 号口（2 号线 12 分钟直达乙支路三街）', { direction: 'top', offset: [0, -14] });

    const ssFullBounds = L.latLngBounds([[37.5390, 127.0510], [37.5449, 127.0608]]);
    map.fitBounds(ssFullBounds, { padding: [26, 26] });

    const ssPills = Array.from(d2SeongsuContainer.querySelectorAll('.map-pill[data-ssfilter]'));
    function applySsFilter(group) {
      ssPills.forEach((pill) => {
        const on = pill.dataset.ssfilter === group;
        pill.classList.toggle('is-active', on);
        pill.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      polySsWest.setStyle({ opacity: group === 'all' || group === 'west' ? 0.94 : 0.18 });
      polySsEast.setStyle({ opacity: group === 'all' || group === 'east' ? 0.94 : 0.18 });
      polySsMetro.setStyle({ opacity: group === 'all' || group === 'east' ? 0.8 : 0.18 });

      if (group === 'all') {
        ssMarkerById.forEach(({ marker }) => marker.setOpacity(1));
        map.flyToBounds(ssFullBounds, { padding: [26, 26], duration: 0.7 });
        return;
      }

      const pts = [];
      ssMarkerById.forEach(({ marker, stop }) => {
        const active = stop.group === group;
        marker.setOpacity(active ? 1 : 0.3);
        if (active) pts.push(stop.coords);
      });
      if (pts.length) {
        map.flyToBounds(L.latLngBounds(pts), { padding: [42, 42], maxZoom: 17, duration: 0.7 });
      }
    }

    ssPills.forEach((pill) => {
      pill.addEventListener('click', () => applySsFilter(pill.dataset.ssfilter));
    });

    document.querySelectorAll('[data-focus-ss]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const entry = ssMarkerById.get(btn.dataset.focusSs);
        if (!entry) return;
        d2SeongsuContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        map.flyTo(entry.stop.coords, 17, { duration: 0.65 });
        setTimeout(() => entry.marker.openPopup(), 450);
        updateSsInspector(entry.stop);
      });
    });

    let d2SeongsuFitted = false;
    document.addEventListener('day:changed', (e) => {
      if (e.detail && e.detail.dayId === '2') {
        setTimeout(() => {
          map.invalidateSize();
          if (!d2SeongsuFitted) {
            map.fitBounds(ssFullBounds, { padding: [26, 26] });
            d2SeongsuFitted = true;
          }
        }, 70);
      }
    });
  }

  /* =========================================================================
     MAP 6: Hongdae Clubs & Yeonnam Lounges Interactive Map (bars.html)
     ========================================================================= */
  const barsContainer = document.querySelector('[data-bars-leaflet]');
  if (barsContainer) {
    const map = L.map('bars-leaflet-map', {
      scrollWheelZoom: false,
      attributionControl: true,
    });

    addWarmBaseLayer(map);

    // BOXX <-> INCLE (20m across street) -> 3-Day Hanwoo Soup Rice (4-5 min walk north toward Hongdae Stn)
    const ROUTE_BOXX = [
      [37.55080, 126.92130], // INCLE
      [37.55052, 126.92145], // BOXX
      [37.55392, 126.92040], // 3-Day Hanwoo Soup Rice
    ];
    const ROUTE_17GIL = [
      [37.55232, 126.92195], // Club Aura
      [37.55078, 126.92295], // Purple
    ];

    const polyBoxx = L.polyline(ROUTE_BOXX, { color: '#9d435a', weight: 3.5, dashArray: '6 5', opacity: 0.88 }).addTo(map);
    const poly17gil = L.polyline(ROUTE_17GIL, { color: '#c46246', weight: 3.2, dashArray: '4 6', opacity: 0.72 }).addTo(map);

    const BAR_STOPS = [
      {
        id: 'bar-boxx', group: 'club', label: '1', variant: 'rose',
        coords: [37.55052, 126.92145],
        time: '① 主街气氛王 · 每日 22:00-08:00',
        title: 'BOXX（Box Seoul / 박스 서울）',
        desc: '实测最好蹦首选！잔다리로 16 B1，对面 20 米 INCLE，回弘大顺路步行 4-5 分钟到 3 日韩牛汤饭；排队先问 Free enter?。',
        img: './assets/images/bar-boxx.webp',
        anchor: 'bar-boxx',
        naver: 'https://map.naver.com/p/search/%ED%99%8D%EB%8C%80+%EB%B0%95%EC%8A%A4',
      },
      {
        id: 'bar-incle', group: 'club', label: '2', variant: 'rose',
        coords: [37.55080, 126.92130],
        time: '② BOXX 对面串场 · 22:00-07:00+',
        title: 'INCLE（홍대 인클）',
        desc: '잔다리로 11 B1，就在 BOXX 对面 20 米！场地更大、男女比例均衡、有 K-pop，无缝串场。',
        img: './assets/images/bar-incle.webp',
        anchor: 'bar-incle',
        naver: 'https://map.naver.com/p/search/%ED%99%8D%EB%8C%80+%EC%9D%B8%ED%81%B4',
      },
      {
        id: 'bar-aura', group: 'club', label: '3', variant: 'rose',
        coords: [37.55232, 126.92195],
        time: '③ 宽敞 K-pop / 存包 · 周三-日 22:00-07:00+',
        title: 'Club Aura / Aura2（클럽 아우라）',
        desc: '宽敞有座 K-pop + 电音场；楼下有 2,000₩ 投币存包柜（07:00 关，存包前先把护照拿出来）。',
        img: './assets/images/bar-aura.webp',
        anchor: 'bar-aura',
        naver: 'https://map.naver.com/p/search/%ED%99%8D%EB%8C%80+%ED%81%B4%EB%9F%BD+%EC%95%84%EC%9A%B0%EB%9D%BC',
      },
      {
        id: 'bar-purple', group: 'club', label: '4', variant: 'rose',
        coords: [37.55078, 126.92295],
        time: '④ 紫色社交场 · 周三-日 22:00-07:00+',
        title: 'Purple（홍대 퍼플）',
        desc: '高颜值紫色灯光社交夜店，流行 + Hip-hop 兼顾，拍照出片，23:00-23:30 进场不用排长队。',
        img: './assets/images/bar-purple.webp',
        anchor: 'bar-purple',
        naver: 'https://map.naver.com/p/search/%ED%99%8D%EB%8C%80+%ED%8D%BC%ED%94%8C',
      },
      {
        id: 'bar-poit', group: 'lounge', label: '5', variant: 'cobalt',
        coords: [37.56230, 126.92480],
        time: '⑤ 延南清吧首选 · 每日 17:00 起',
        title: 'poit（포잇 연남）',
        desc: '小红书 885+ 赞延南清吧爆款！暖木吧台可点歌、英文友好，柚子蜂蜜牛奶酒 + 米其林背景主厨下酒菜。',
        img: './assets/images/bar-poit.webp',
        anchor: 'bar-poit',
        naver: 'https://map.naver.com/p/search/%EC%97%B0%EB%82%A8+%ED%8F%AC%EC%9E%87',
      },
      {
        id: 'bar-tricycle', group: 'lounge', label: '6', variant: 'cobalt',
        coords: [37.56150, 126.92620],
        time: '⑥ 创意特调吧 · 每日 18:00 起',
        title: 'Try-Cycle（트라이싸이클）',
        desc: '东津市场旁高赞创意特调清吧，招牌水芹菜特调/梅雨季有故事感，支持 CatchTable 预约，步行回民宿。',
        img: './assets/images/bar-tricycle.webp',
        anchor: 'bar-tricycle',
        naver: 'https://map.naver.com/p/search/%EC%97%B0%EB%82%A8+%ED%8A%B8%EB%9D%BC%EC%9D%B4%EC%8B%B8%EC%9D%B4%ED%81%B4',
      },
    ];

    const barMarkerById = new Map();
    const bTitle = barsContainer.querySelector('[data-bars-title]');
    const bMeta = barsContainer.querySelector('[data-bars-meta]');
    const bCta = barsContainer.querySelector('[data-bars-cta]');

    function updateBarsInspector(stop) {
      if (bTitle) bTitle.textContent = `${stop.time}｜${stop.title}`;
      if (bMeta) bMeta.textContent = stop.desc;
      if (bCta && stop.anchor) bCta.setAttribute('href', `#${stop.anchor}`);
    }

    BAR_STOPS.forEach((stop) => {
      const m = L.marker(stop.coords, {
        icon: makePinIcon(stop.label, stop.variant, false),
        zIndexOffset: stop.id === 'bar-boxx' ? 220 : 0,
      })
        .addTo(map)
        .bindPopup(popupHtml(stop), { maxWidth: 265, className: 'lf-editorial-popup' });

      m.on('click', () => updateBarsInspector(stop));
      barMarkerById.set(stop.id, { marker: m, stop });
    });

    // Helper pins: Yeonnam Homestay Area, Hongdae Stn, 3-Day Hanwoo Soup Rice, Kyochon Yeonnam
    L.marker([37.56230, 126.92240], { icon: makePinIcon('宿', 'ink', true), zIndexOffset: -20 })
      .addTo(map)
      .bindTooltip('延南洞民宿片区（步行回民宿）', { direction: 'top', offset: [0, -14] });
    L.marker([37.55752, 126.92495], { icon: makePinIcon('地铁', 'metro', true), zIndexOffset: -40 })
      .addTo(map)
      .bindTooltip('弘大入口站 3/9 号口', { direction: 'top', offset: [0, -14] });
    L.marker([37.55392, 126.92040], { icon: makePinIcon('🍲', 'amber', true), zIndexOffset: -10 })
      .addTo(map)
      .bindTooltip('3 日韩牛汤饭 弘大店（24 小时，回弘大路上步行 4-5 分钟醒酒！）', { direction: 'top', offset: [0, -14] });
    L.marker([37.56210, 126.92540], { icon: makePinIcon('🍗', 'amber', true), zIndexOffset: -10 })
      .addTo(map)
      .bindTooltip('桥村炸鸡 延南店（散场打包回民宿当宵夜）', { direction: 'top', offset: [0, -14] });

    const barsFullBounds = L.latLngBounds([[37.5498, 126.9198], [37.5635, 126.9272]]);
    map.fitBounds(barsFullBounds, { padding: [26, 26] });

    const bPills = Array.from(barsContainer.querySelectorAll('.map-pill[data-barfilter]'));
    function applyBarsFilter(group) {
      bPills.forEach((pill) => {
        const on = pill.dataset.barfilter === group;
        pill.classList.toggle('is-active', on);
        pill.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      polyBoxx.setStyle({ opacity: group === 'all' || group === 'club' ? 0.88 : 0.16 });
      poly17gil.setStyle({ opacity: group === 'all' || group === 'club' ? 0.86 : 0.16 });

      if (group === 'all') {
        barMarkerById.forEach(({ marker }) => marker.setOpacity(1));
        map.flyToBounds(barsFullBounds, { padding: [26, 26], duration: 0.7 });
        return;
      }

      const pts = [];
      barMarkerById.forEach(({ marker, stop }) => {
        const active = stop.group === group;
        marker.setOpacity(active ? 1 : 0.25);
        if (active) pts.push(stop.coords);
      });
      if (pts.length) {
        map.flyToBounds(L.latLngBounds(pts), { padding: [46, 46], maxZoom: 17, duration: 0.7 });
      }
    }

    bPills.forEach((pill) => {
      pill.addEventListener('click', () => applyBarsFilter(pill.dataset.barfilter));
    });

    document.querySelectorAll('[data-focus-bar]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const entry = barMarkerById.get(btn.dataset.focusBar);
        if (!entry) return;
        barsContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        map.flyTo(entry.stop.coords, 17, { duration: 0.65 });
        setTimeout(() => entry.marker.openPopup(), 450);
        updateBarsInspector(entry.stop);
      });
    });
  }

  /* ========================================================================
     6. DAY 3 FULL-CITY LOOP MAP: YEOUIDO -> HANNAM -> MAPO -> YEONNAM (index.html)
     ======================================================================== */
  const d3CityContainer = document.querySelector('[data-d3-city-leaflet]');
  if (d3CityContainer) {
    const mapEl = d3CityContainer.querySelector('#d3-city-leaflet-map');
    const map = L.map(mapEl, {
      center: [37.5425, 126.9580],
      zoom: 12,
      scrollWheelZoom: false,
      zoomControl: true,
    });
    addWarmBaseLayer(map);

    const ORIGIN = [37.56230, 126.92240];
    const THE_HYUNDAI = [37.52590, 126.92845];
    const NEUNGDONG_YD = [37.52465, 126.92095];
    const MILESTONE_HN = [37.53793, 127.00268];
    const HANNAM_NORTH = [37.53708, 127.00125];
    const HANNAM_SOUTH = [37.53560, 126.99995];
    const MAJANG_NORTH_D3 = [37.57030, 127.04220];
    const SEOUL_OUTLET = [37.55462, 126.97069];
    const OY_HONGDAE = [37.55615, 126.92345];

    // Morning taxi: Yeonnam -> The Hyundai Seoul (via Seogang Bridge)
    const ROUTE_D3_AM_TAXI = [
      ORIGIN,
      [37.5515, 126.9255],
      [37.5385, 126.9285],
      THE_HYUNDAI,
    ];
    // Yeouido walk: The Hyundai -> Neungdong Minari Yeouido
    const ROUTE_D3_YD_WALK = [
      THE_HYUNDAI,
      [37.5253, 126.9248],
      NEUNGDONG_YD,
    ];
    // Midday taxi: Yeouido -> Hannam-dong North (across Han River)
    const ROUTE_D3_HANNAM_TAXI = [
      NEUNGDONG_YD,
      [37.5230, 126.9460],
      [37.5255, 126.9760],
      [37.5335, 126.9950],
      HANNAM_NORTH,
    ];
    // Hannam downhill walk: Milestone -> North (Alo/Miseki) -> South (MOSAIC/aeae/R&R)
    const ROUTE_D3_HANNAM_WALK = [
      MILESTONE_HN,
      HANNAM_NORTH,
      [37.5364, 127.0004],
      HANNAM_SOUTH,
    ];
    const MYEONGDONG_FLAGS = [37.5629, 126.9838];
    // Evening line: Hannam -> Taxi to Seoul Station Outlet -> Myeongdong Flagships -> Majang-dong North Gate -> Line 2 via Wangsimni -> Walk home
    const ROUTE_D3_PM_TAXI = [
      HANNAM_SOUTH,
      [37.5440, 126.9820],
      SEOUL_OUTLET,
      MYEONGDONG_FLAGS,
      [37.5625, 127.0150],
      MAJANG_NORTH_D3,
      [37.56113, 127.03547],
      [37.56514, 127.00790],
      [37.56323, 126.97484],
      ORIGIN,
    ];

    const polyAmTaxi = L.polyline(ROUTE_D3_AM_TAXI, { color: '#315675', weight: 3.5, dashArray: '7 6', opacity: 0.78 }).addTo(map);
    const polyYdWalk = L.polyline(ROUTE_D3_YD_WALK, { color: '#c46246', weight: 4.5, opacity: 0.95 }).addTo(map);
    const polyHnTaxi = L.polyline(ROUTE_D3_HANNAM_TAXI, { color: '#315675', weight: 3.5, dashArray: '7 6', opacity: 0.72 }).addTo(map);
    const polyHnWalk = L.polyline(ROUTE_D3_HANNAM_WALK, { color: '#c46246', weight: 4.5, opacity: 0.95 }).addTo(map);
    const polyPmTaxi = L.polyline(ROUTE_D3_PM_TAXI, { color: '#9d435a', weight: 3.8, dashArray: '6 6', opacity: 0.85 }).addTo(map);

    const D3_STOPS = [
      {
        id: 'd3-origin', group: 'all', label: '宿', variant: 'ink',
        coords: ORIGIN,
        time: '08:30 起床 · 09:30 出门 · 22:30 返回早休',
        title: '延南洞民宿片区（弘大 3 号口）',
        desc: '09:30 出门先买自然岛盐面包 + Mega 咖啡 -> 10:00 逛弘大 OY 并先放回民宿 -> 11:20 轻装赴汝矣岛；傍晚顺路逛首尔站奥莱、晚间吃马场洞韩牛后回屋早休，不喝酒。',
      },
      {
        id: 'd3-saltbread', group: 'morning', label: '1', variant: 'amber',
        coords: [37.5597, 126.9255],
        time: '① 09:30 - 09:55 · 延南早饭',
        title: '自然岛盐面包 延南店 + Mega Coffee',
        desc: '양화로21길 33（09:00 第一炉出炉，1 袋 4 个 12,000₩ 刷卡外带）-> 过马路去 Mega Coffee（홍익로6길 48）买咖啡，斜对面即弘大 OY。',
        img: './assets/images/d3-hyundai-b1.webp',
        anchor: 'stop-d3-hyundai-b1',
        naver: 'https://map.naver.com/p/search/%EC%9E%90%EC%97%B0%EB%8F%84%EC%86%8C%EA%B8%88%EB%B9%B5+%EC%97%B0%EB%82%A8',
      },
      {
        id: 'd3-oy-hongdae', group: 'morning', label: '2', variant: 'sage',
        coords: OY_HONGDAE,
        time: '② 10:00 - 11:05 · 开门先扫 OY',
        title: '弘大 Town Olive Young（3 层全品类旗舰）',
        desc: '마포구 홍익로6길 57（每日 10:00-22:30）｜刚开门零排队货最齐，满 1.5 万即时退税，买完先拎回延南民宿解放双手再赴汝矣岛。',
        img: './assets/images/d2-oyn.webp',
        anchor: 'stop-d3-oy-hongdae',
        naver: 'https://map.naver.com/p/search/%EC%98%AC%EB%A6%AC%EB%B8%8C%EC%98%81+%ED%99%8D%EB%8C%80%ED%83%80%EC%9A%B4',
      },
      {
        id: 'd3-neungdong', group: 'morning', label: '3', variant: 'rose',
        coords: NEUNGDONG_YD,
        time: '③ 12:00 - 13:00 · Day 3 午饭',
        title: '陵洞水芹菜 汝矣岛店（능동미나리 여의도점）',
        desc: '의사당대로 127｜周六 10:00-22:30 全天无午休，避开 13:00 高峰先吃水芹菜生牛肉拌饭 + 牛骨汤 + 牛肉煎饼，再步行去现代百货。',
        img: './assets/images/d2-neungdong.webp',
        anchor: 'stop-d3-neungdong',
        naver: 'https://map.naver.com/p/search/%EB%8A%A5%EB%8F%99%EB%AF%B8%EB%82%98%EB%A6%AC+%EC%97%AC%EC%9D%98%EB%8F%84%EC%A0%90',
      },
      {
        id: 'd3-hyundai', group: 'morning', label: '4', variant: 'cobalt',
        coords: THE_HYUNDAI,
        time: '④ 13:05 - 14:55 · 现代百货逛买',
        title: '现代百货 The Hyundai Seoul（含 1F GM & B2 Matin Kim）',
        desc: '여의대로 108｜6 楼领 H.Point Global 5% 券俯拍中庭 -> 1 楼逛 Gentle Monster（GM）-> B2（Matin Kim/LOW CLASSIC Lc/Rockfish/ARKET/depound）-> 2-3 楼 Alo & RL。',
        img: './assets/images/d3-hyundai-mall.webp',
        anchor: 'stop-d3-hyundai-mall',
        naver: 'https://map.naver.com/p/search/%EB%8D%94%ED%98%84%EB%8C%80+%EC%84%9C%EC%9A%B8',
      },
      {
        id: 'd3-milestone', group: 'hannam', label: '☕', variant: 'amber',
        coords: MILESTONE_HN,
        time: '☕ 15:05 顺路咖啡 · 每日 10:00-21:00',
        title: 'Milestone Coffee 汉南店（마일스톤 커피 한남）',
        desc: '한남대로27가길 26｜距 Alo 仅 200 米；推荐外带澳白 / 拿铁（5,800₩）或维也纳（6,800₩），周末堂食须门口手写登记，外带最快。',
        img: './assets/images/d3-milestone.webp',
        anchor: 'stop-d3-milestone',
        naver: 'https://map.naver.com/p/search/%EB%A7%88%EC%9D%BC%EC%8A%A4%ED%86%A4+%EC%BB%A4%ED%94%BC+%ED%95%9C%EB%82%A8',
      },
      {
        id: 'd3-hannam-north', group: 'hannam', label: '5', variant: 'terra',
        coords: HANNAM_NORTH,
        time: '⑤ 15:05 - 15:55 · 汉南洞北段起点',
        title: 'Alo 汉南 · Miseki · GLOWNY',
        desc: '이태원로 255（Alo）/ 이태원로55가길 21（Miseki）/ 이태원로45길 7, 2층（GLOWNY 步行 3-4 分钟，12:00-20:00）。',
        img: './assets/images/d3-hannam-north.webp',
        anchor: 'stop-d3-hannam-north',
        naver: 'https://map.naver.com/p/search/%EC%95%8C%EB%A1%9C+%ED%95%9C%EB%82%A8',
      },
      {
        id: 'd3-hannam-south', group: 'hannam', label: '6', variant: 'amber',
        coords: HANNAM_SOUTH,
        time: '⑥ 16:00 - 17:15 · 汉南洞下坡巷',
        title: 'MOSAIC (含 depound) · aeae · R&R',
        desc: '이태원로54길 13（MOSAIC 2F 即 depound 二号店）-> 이태원로42길 54/56（aeae & R&R）；17:15 路口打车 15 分钟赴首尔站乐天奥莱。',
        img: './assets/images/d3-hannam-south.webp',
        anchor: 'stop-d3-hannam-south',
        naver: 'https://map.naver.com/p/search/%EC%97%90%EC%9D%B4%EC%9D%B4%EC%97%90%EC%9D%B4%EC%9D%B4+%ED%95%9C%EB%82%A8',
      },
      {
        id: 'd3-seoul-outlet', group: 'evening', label: '7', variant: 'terra',
        coords: SEOUL_OUTLET,
        time: '⑦ 17:30 - 18:45 · 首尔站乐天奥莱',
        title: '首尔站乐天奥莱（4F 北面 / 2F 阿迪）',
        desc: '한강대로 405（周六 10:30-21:00）｜主逛 4F 北面与 2F 阿迪折扣、馆内退税；18:45 坐 4 号线 2 站到明洞站 6 号口（或打车 5 分钟）。',
        img: './assets/images/d2-musinsa-eql.webp',
        anchor: 'stop-d3-seoul-outlet',
        naver: 'https://map.naver.com/p/search/%EB%A1%AF%EB%8D%B0%EC%95%84%EC%9A%B8%EB%A0%9B+%EC%84%9C%EC%9A%B8%EC%97%AD%EC%A0%90',
      },
      {
        id: 'd3-myeongdong-flagships', group: 'evening', label: '8', variant: 'amber',
        coords: MYEONGDONG_FLAGS,
        time: '⑧ 19:00 - 19:35 · 明洞双旗舰',
        title: 'Verish 明洞店 & Matin Kim 3 层旗舰店',
        desc: '명동4길 35（Verish 开至 22:00）& 명동8길 15（Matin Kim 3 层独栋，两店相距 200 米走 3 分钟）；19:35 打车 15-20 分钟赴马场洞北门。',
        img: './assets/images/d2-verish.webp',
        anchor: 'stop-d3-myeongdong-flagships',
        naver: 'https://map.naver.com/p/search/%EB%B2%A0%EB%A6%AC%EC%8B%9C+%EB%AA%85%EB%8F%99',
      },
      {
        id: 'd3-majang', group: 'evening', label: '9', variant: 'rose',
        coords: MAJANG_NORTH_D3,
        time: '⑨ 20:05 - 21:45 · Day 3 晚饭',
        title: '马场洞北门 1++ 韩牛 + 2 楼 Wine & 牛',
        desc: '마장축산물시장 북문｜明洞打车 15-20 分钟直达，错开周六晚高峰；首选石信（21:00 关）或世华（22:00 关）买 1++ 上 2 楼 와&우 炭烤（21:20 截单），禁酒早休。',
        img: './assets/images/d1-majang-northgate.webp',
        anchor: 'stop-d3-majang',
        naver: 'https://map.naver.com/p/search/%EB%A7%88%EC%9E%A5%EC%B6%95%EC%82%B0%EB%AC%BC%EC%8B%9C%EC%9E%A5+%EB%B6%81%EB%AC%B8',
      },
    ];

    const d3MarkerById = new Map();
    const d3TitleEl = d3CityContainer.querySelector('[data-d3city-title]');
    const d3MetaEl = d3CityContainer.querySelector('[data-d3city-meta]');
    const d3CtaEl = d3CityContainer.querySelector('[data-d3city-cta]');

    function updateD3Inspector(stop) {
      if (d3TitleEl) d3TitleEl.textContent = `${stop.time}｜${stop.title}`;
      if (d3MetaEl) d3MetaEl.textContent = stop.desc;
      if (d3CtaEl && stop.anchor) d3CtaEl.setAttribute('href', `#${stop.anchor}`);
    }

    D3_STOPS.forEach((stop) => {
      const m = L.marker(stop.coords, {
        icon: makePinIcon(stop.label, stop.variant, false),
        zIndexOffset: stop.id === 'd3-majang' || stop.id === 'd3-neungdong' ? 200 : 0,
      })
        .addTo(map)
        .bindPopup(popupHtml(stop), { maxWidth: 265, className: 'lf-editorial-popup' });
      m.on('click', () => updateD3Inspector(stop));
      d3MarkerById.set(stop.id, { marker: m, stop });
    });

    const fullD3Bounds = L.latLngBounds([ORIGIN, NEUNGDONG_YD, MILESTONE_HN, HANNAM_NORTH, HANNAM_SOUTH, MAJANG_NORTH_D3, SEOUL_OUTLET, MYEONGDONG_FLAGS]);
    map.fitBounds(fullD3Bounds, { padding: [26, 26] });

    const d3Pills = Array.from(d3CityContainer.querySelectorAll('.map-pill[data-d3filter]'));
    function applyD3Filter(group) {
      d3Pills.forEach((pill) => {
        const on = pill.dataset.d3filter === group;
        pill.classList.toggle('is-active', on);
        pill.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      polyAmTaxi.setStyle({ opacity: group === 'all' || group === 'morning' ? 0.78 : 0.14 });
      polyYdWalk.setStyle({ opacity: group === 'all' || group === 'morning' ? 0.95 : 0.16 });
      polyHnTaxi.setStyle({ opacity: group === 'all' || group === 'hannam' ? 0.72 : 0.14 });
      polyHnWalk.setStyle({ opacity: group === 'all' || group === 'hannam' ? 0.95 : 0.16 });
      polyPmTaxi.setStyle({ opacity: group === 'all' || group === 'evening' ? 0.85 : 0.14 });

      if (group === 'all') {
        d3MarkerById.forEach(({ marker }) => marker.setOpacity(1));
        map.flyToBounds(fullD3Bounds, { padding: [26, 26], duration: 0.7 });
        return;
      }

      const pts = [];
      d3MarkerById.forEach(({ marker, stop }) => {
        const active = stop.group === group;
        marker.setOpacity(active ? 1 : 0.3);
        if (active) pts.push(stop.coords);
      });
      if (pts.length) {
        map.flyToBounds(L.latLngBounds(pts), { padding: [46, 46], maxZoom: 16, duration: 0.7 });
      }
    }

    d3Pills.forEach((pill) => {
      pill.addEventListener('click', () => applyD3Filter(pill.dataset.d3filter));
    });

    document.querySelectorAll('[data-focus-d3]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const entry = d3MarkerById.get(btn.dataset.focusD3);
        if (!entry) return;
        d3CityContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        map.flyTo(entry.stop.coords, 16, { duration: 0.65 });
        setTimeout(() => entry.marker.openPopup(), 450);
        updateD3Inspector(entry.stop);
      });
    });

    let d3CityFitted = false;
    document.addEventListener('day:changed', (e) => {
      if (e.detail && e.detail.dayId === '3') {
        setTimeout(() => {
          map.invalidateSize();
          if (!d3CityFitted) {
            map.fitBounds(fullD3Bounds, { padding: [26, 26] });
            d3CityFitted = true;
          }
        }, 70);
      }
    });
  }
})();
