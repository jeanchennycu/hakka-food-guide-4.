// 1. 陽明交大客家文化學院（竹北六家校區）中心座標
const HAKKA_CAMPUS = {
  name: "國立陽明交通大學 客家文化學院",
  lat: 24.81175,
  lng: 121.02275
};

// 2. 精選 9 間陽明交大客家文化學院周邊美食資料（含必點、價位、時段、深度介紹與地圖連結）
const restaurants = [
  // ================= 咖啡甜點 (3間) =================
  {
    id: 1,
    name: "小吉羊 Little Sheep",
    category: "咖啡甜點",
    distance: "步行約 5 分鐘",
    price: "$$ ($150 - $300)",
    mustTry: "招牌奶酪、季節限定切片蛋糕",
    hours: "下午茶／課後放鬆",
    address: "新竹縣竹北市興隆路三段37巷8號",
    lat: 24.809383,
    lng: 121.022307,
    description: "藏身在興隆路巷弄內的質感甜點店，雖然單價偏高，但原料與口感都非常有水準，被不少竹北人封為口袋名單。店內招牌奶酪香氣濃郁、入口滑順，很適合下課後犒賞自己或跟朋友一起來吃下午茶。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=小吉羊+新竹縣竹北市興隆路三段37巷8號"
  },
  {
    id: 2,
    name: "興利咖啡",
    category: "咖啡甜點",
    distance: "步行約 7 分鐘",
    price: "$ ($100 - $220)",
    mustTry: "現烤黑糖肉桂捲、手沖單品咖啡",
    hours: "平日午後／讀書趕報告",
    address: "新竹縣竹北市六家五路一段147號",
    lat: 24.809309,
    lng: 121.026158,
    description: "六家五路上的溫暖系咖啡廳，一進門就能聞到濃濃的咖啡豆與烘焙香氣。他們家的現烤黑糖肉桂捲外皮微酥、內層鬆軟且不會過分甜膩，搭配一杯咖啡剛剛好，是客院同學下午茶與讀書休息的好選擇。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=興利咖啡+新竹縣竹北市六家五路一段147號"
  },
  {
    id: 3,
    name: "花院子",
    category: "咖啡甜點",
    distance: "步行約 1 分鐘",
    price: "$$ ($200 - $380)",
    mustTry: "學生特餐、花茶系列、輕食甜點",
    hours: "早午餐／空堂休息",
    address: "新竹縣竹北市六家五路一段1號",
    lat: 24.812145,
    lng: 121.022999,
    description: "就在客家文化學院正旁邊，步行只要 1 分鐘是距離最近的一間店！店內採光極佳且充滿植物綠意，除了一般菜單之外還貼心提供學生菜單，可以相對優惠的價格快速解決一餐，不過食量較大的同學可能會吃不太飽。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=花院子+新竹縣竹北市六家五路一段1號"
  },

  // ================= 日常正餐 (3間) =================
  {
    id: 4,
    name: "桃司廚鐵板早午餐 竹北店",
    category: "日常正餐",
    distance: "步行約 12 分鐘",
    price: "$ ($100 - $220)",
    mustTry: "鐵板酥皮蛋餅、厚切吐司、特製簡餐",
    hours: "早餐／午餐尖峰",
    address: "新竹縣竹北市成功八路285號",
    lat: 24.816571,
    lng: 121.022026,
    description: "竹北人氣很高的鐵板早午餐店，餐點選擇多元，從酥脆蛋餅、吐司到份量十足的簡餐都很推薦。雖然離學校稍微遠一點，但價格親民、出餐穩定，唯一要注意的是中午尖峰時段常常客滿，建議提早出發或先訂位。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=桃司廚鐵板早午餐+新竹縣竹北市成功八路285號"
  },
  {
    id: 5,
    name: "黑皮驊魯肉飯 HAPPY-HWA",
    category: "日常正餐",
    distance: "步行約 13 分鐘",
    price: "$ ($60 - $130)",
    mustTry: "招牌魯肉飯、白菜滷、貢丸湯",
    hours: "平日午晚餐／高 CP 值",
    address: "新竹縣竹北市嘉興路150號",
    lat: 24.816675,
    lng: 121.026788,
    description: "六家一帶非常知名的平價台式小吃，屬於偏甜口的滷肉飯，醬汁鹹甜回甘、肥瘦適中非常下飯。百元內就能吃得很飽，是月底想省荷包的學生救星，不過熱門用餐時間排隊人潮不少，建議避開最尖峰時段。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=黑皮驊魯肉飯+新竹縣竹北市嘉興路150號"
  },
  {
    id: 6,
    name: "Yumsem 宴先韓式紫菜包飯 竹北六家店",
    category: "日常正餐",
    distance: "步行約 6 分鐘",
    price: "$$ ($150 - $280)",
    mustTry: "酥炸豬排飯、經典韓式紫菜包飯",
    hours: "平日午晚餐／快速用餐",
    address: "新竹縣竹北市六家五路一段125號",
    lat: 24.809829,
    lng: 121.025426,
    description: "來自韓國的連鎖紫菜包飯品牌，店內裝潢明亮乾淨、翻桌率快，很適合下課時間不多但想好好吃一頓的時候。價位在日常正餐中稍微偏高一點，但餐點品質穩定，除了紫菜包飯外也非常推薦他們的炸豬排飯。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Yumsem宴先韓式紫菜包飯+新竹縣竹北市六家五路一段125號"
  },

  // ================= 聚餐推薦 (3間) =================
  {
    id: 7,
    name: "UNCLE RAY 串燒•牛飲•咖喱 竹北店",
    category: "聚餐推薦",
    distance: "步行約 8 分鐘",
    price: "$$$ ($400 - $700)",
    mustTry: "綜合炭火串燒、特製香料咖哩、生啤酒",
    hours: "晚餐／宵夜慶祝",
    address: "新竹縣竹北市文興路一段62號",
    lat: 24.812289,
    lng: 121.024856,
    description: "充滿大人系氛圍的質感串燒與咖哩店，環境熱鬧有氣氛，非常適合考完試、交完報告或朋友生日時來大吃一頓。不過單價偏高，點起來很容易不知不覺超出預算，來之前記得做好花大錢犒賞自己的心理準備！",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=UNCLE+RAY+串燒+新竹縣竹北市文興路一段62號"
  },
  {
    id: 8,
    name: "今鶴義式餐酒館（竹北店）",
    category: "聚餐推薦",
    distance: "步行約 7 分鐘",
    price: "$$$ ($380 - $650)",
    mustTry: "松露野菇義大利麵、早午餐拼盤、舒芙蕾",
    hours: "假日聚餐／約會",
    address: "新竹縣竹北市嘉豐五路二段68號",
    lat: 24.809882,
    lng: 121.025951,
    description: "裝潢非常漂亮且很好拍照的義式餐酒館，從早午餐、義大利麵到甜點都頗具水準，整體用餐環境舒適寬敞。雖然價位屬於中高檔，但餐點口味與擺盤都有對得起價格，是同學聚餐或系上慶祝的首選。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=今鶴義式餐酒館+新竹縣竹北市嘉豐五路二段68號"
  },
  {
    id: 9,
    name: "Musha Musha 熟成咖哩 竹北店",
    category: "聚餐推薦",
    distance: "步行約 10 分鐘",
    price: "$$ ($240 - $380)",
    mustTry: "熟成香料雞肉咖哩、溫泉蛋漢堡排",
    hours: "平日晚餐／朋友小聚",
    address: "新竹縣竹北市成功十街112號",
    lat: 24.815245,
    lng: 121.022960,
    description: "隱身在住宅區內、風格簡單可愛的日式熟成咖哩小店，店內座位不算多，建議想吃可以先提早到場。咖哩醬汁經過熟成後層次豐富、香氣濃郁，很適合跟兩三位好朋友約來這裡安靜地吃一頓晚餐。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Musha+Musha+熟成咖哩+新竹縣竹北市成功十街112號"
  }
];

// 3. 初始化地圖（Mapbox 客製化極簡白）
const map = L.map('map').setView([HAKKA_CAMPUS.lat, HAKKA_CAMPUS.lng], 16);

const MAPBOX_TOKEN = 'pk.eyJ1IjoiamVhbmNoZW4wNzMxIiwiYSI6ImNteHE1bWk0dDBqejUzMG9pbzZpYzlleWkifQ.4SLdCZErz0J-vO3ZzRJTqQ';
const MAPBOX_STYLE = 'jeanchen0731/c8zzoad7zmyqth49a5fbf04bx';

L.tileLayer(`https://api.mapbox.com/styles/v1/${MAPBOX_STYLE}/tiles/512/{z}/{x}/{y}@2x?access_token=${MAPBOX_TOKEN}`, {
  attribution: '&copy; <a href="https://www.mapbox.com/">Mapbox</a> &copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  tileSize: 512,
  zoomOffset: -1,
  maxZoom: 19
}).addTo(map);

// 標記陽明交大客家文化學院地標
const campusIcon = L.divIcon({
  className: '',
  html: `<div style="background:#3d2b1f;color:#fff;padding:4px 10px;border-radius:14px;font-size:12px;font-weight:700;white-space:nowrap;border:2px solid #fff;box-shadow:0 2px 8px rgba(61,43,31,0.35);">🏫 交大客家學院</div>`,
  iconSize: [110, 28],
  iconAnchor: [55, 14]
});

L.marker([HAKKA_CAMPUS.lat, HAKKA_CAMPUS.lng], { icon: campusIcon })
  .addTo(map)
  .bindPopup(`<strong>${HAKKA_CAMPUS.name}</strong><br>新竹縣竹北市六家五路一段1號`);

// 儲存地圖 Marker 以便雙向連動
const markersMap = {};

// 4. 渲染店家清單與地圖標記（使用 Bootstrap Card 結構）
function renderRestaurants(category = 'all') {
  const listContainer = document.getElementById('restaurant-list');
  listContainer.innerHTML = '';

  // 清除舊的餐廳 Marker
  Object.values(markersMap).forEach(marker => map.removeLayer(marker));

  const filtered = category === 'all'
    ? restaurants
    : restaurants.filter(r => r.category === category);

  filtered.forEach(item => {
    const pinIcon = L.divIcon({
      className: '',
      html: `<div class="custom-pin" id="pin-${item.id}">${item.id}</div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    });

    const marker = L.marker([item.lat, item.lng], { icon: pinIcon })
      .addTo(map)
      .bindPopup(`
        <div style="min-width:200px;">
          <strong style="font-size:15px;color:#b85233;">${item.id}. ${item.name}</strong><br>
          <span style="font-size:12px;color:#756358;">${item.distance}｜${item.price}</span><br>
          <span style="font-size:12px;color:#332419;display:inline-block;margin-top:4px;"><strong>必點：</strong>${item.mustTry}</span><br>
          <a href="${item.mapUrl}" target="_blank" style="display:inline-block;margin-top:6px;color:#b85233;font-weight:700;font-size:12px;">開啟 Google 地圖導航 →</a>
        </div>
      `);

    markersMap[item.id] = marker;

    marker.on('click', () => {
      highlightCard(item.id, true);
    });

    // 建立左側餐廳卡片（套用 Bootstrap card class）
    const card = document.createElement('article');
    card.className = 'card restaurant-card';
    card.id = `card-${item.id}`;
    card.innerHTML = `
      <div class="card-body p-0">
        <div class="card-top d-flex align-items-start gap-2">
          <div class="number-badge">${item.id}</div>
          <div class="card-title-group">
            <h3 class="card-title mb-1">${item.name}</h3>
            <div class="card-meta d-flex flex-wrap align-items-center gap-2">
              <span class="badge rounded-pill tag-pill">${item.category}</span>
              <span>${item.distance}</span>
              <span class="price-text">${item.price}</span>
            </div>
          </div>
        </div>

        <div class="must-try-box mt-2 mb-2">
          <span class="must-try-label">必點</span>
          <span class="must-try-text">${item.mustTry}</span>
        </div>

        <p class="card-text card-desc">${item.description}</p>

        <div class="card-footer-custom d-flex flex-wrap justify-content-between align-items-center gap-2">
          <span class="address-text">⌖ ${item.address}</span>
          <a class="btn btn-sm cta-link" href="${item.mapUrl}" target="_blank" rel="noopener" onclick="trackNavClick('${item.name}')">Google 導航 →</a>
        </div>
      </div>
    `;

    card.addEventListener('mouseenter', () => {
      const pinEl = document.getElementById(`pin-${item.id}`);
      if (pinEl) pinEl.classList.add('highlight');
    });

    card.addEventListener('mouseleave', () => {
      const pinEl = document.getElementById(`pin-${item.id}`);
      if (pinEl && !card.classList.contains('active')) {
        pinEl.classList.remove('highlight');
      }
    });

    card.addEventListener('click', (e) => {
      if (e.target.classList.contains('cta-link')) return;
      highlightCard(item.id, false);
      map.flyTo([item.lat, item.lng], 17, { duration: 0.8 });
      marker.openPopup();
    });

    listContainer.appendChild(card);
  });
}

// 高亮指定卡片與地圖標記
function highlightCard(id, scrollIntoView) {
  document.querySelectorAll('.restaurant-card').forEach(c => c.classList.remove('active'));
  document.querySelectorAll('.custom-pin').forEach(p => p.classList.remove('highlight'));

  const targetCard = document.getElementById(`card-${id}`);
  const targetPin = document.getElementById(`pin-${id}`);

  if (targetCard) {
    targetCard.classList.add('active');
    if (scrollIntoView) {
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
  if (targetPin) {
    targetPin.classList.add('highlight');
  }
}

// 5. 分類篩選器事件
document.querySelectorAll('.filter-chip').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-chip').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const category = btn.getAttribute('data-category');
    renderRestaurants(category);
  });
});

// 6. GA4 自訂事件追蹤
function trackNavClick(restaurantName) {
  if (typeof gtag === 'function') {
    gtag('event', 'click_google_maps', {
      'event_category': 'engagement',
      'event_label': restaurantName
    });
  }
}

// 7. 「你的推薦」小問卷彈窗控制
const modal = document.getElementById('about-modal');
const recForm = document.getElementById('recommend-form');
const recThanks = document.getElementById('recommend-thanks');
const btnRecDone = document.getElementById('btn-rec-done');

if (modal && document.getElementById('btn-about-modal')) {
  document.getElementById('btn-about-modal').addEventListener('click', () => {
    if (recForm) recForm.style.display = 'block';
    if (recThanks) recThanks.style.display = 'none';
    modal.classList.add('open');
  });

  document.getElementById('close-modal').addEventListener('click', () => {
    modal.classList.remove('open');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });
}

if (recForm) {
  recForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const recName = document.getElementById('rec-name').value;
    const recCategory = document.getElementById('rec-category').value;

    if (typeof gtag === 'function') {
      gtag('event', 'submit_recommendation', {
        'event_category': 'engagement',
        'event_label': `${recCategory} - ${recName}`
      });
    }

    recForm.style.display = 'none';
    recThanks.style.display = 'block';
    recForm.reset();
  });
}

if (btnRecDone) {
  btnRecDone.addEventListener('click', () => {
    modal.classList.remove('open');
  });
}

// 初始載入全部店家
renderRestaurants('all');

// 8. 互動式開場封面與「我不餓」影片切換控制
function enterMapExperience(selectedCategory = 'all') {
  const heroEl = document.getElementById('landing-hero');
  if (heroEl) {
    heroEl.classList.add('hidden');
  }

  document.querySelectorAll('.filter-chip').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-category') === selectedCategory);
  });
  renderRestaurants(selectedCategory);

  setTimeout(() => {
    map.invalidateSize();
    map.setView([HAKKA_CAMPUS.lat, HAKKA_CAMPUS.lng], 16);
  }, 400);

  if (typeof gtag === 'function') {
    gtag('event', 'enter_map_from_hero', {
      'event_category': 'engagement',
      'event_label': selectedCategory
    });
  }
}

const btnHungry = document.getElementById('btn-hungry');
if (btnHungry) {
  btnHungry.addEventListener('click', () => enterMapExperience('all'));
}

// 「我不餓」：切換到影片畫面並自動播放（相容 <video> MP4 與 <iframe>）
const btnNotHungry = document.getElementById('btn-not-hungry');
const videoOverlay = document.getElementById('video-overlay');
const videoEl = document.getElementById('not-hungry-video');

if (btnNotHungry && videoOverlay) {
  btnNotHungry.addEventListener('click', () => {
    const heroEl = document.getElementById('landing-hero');
    if (heroEl) heroEl.classList.add('hidden');
    videoOverlay.classList.add('open');

    if (videoEl) {
      if (videoEl.tagName === 'VIDEO') {
        videoEl.currentTime = 0;
        videoEl.play().catch(() => {
          // 若瀏覽器阻擋有聲自動播放，改為靜音自動播放
          videoEl.muted = true;
          videoEl.play();
        });
      } else if (videoEl.dataset && videoEl.dataset.src) {
        videoEl.src = videoEl.dataset.src;
      }
    }

    if (typeof gtag === 'function') {
      gtag('event', 'click_not_hungry_video', {
        'event_category': 'engagement'
      });
    }
  });
}

// 影片頁面的「我其實餓了」：暫停影片並跳轉至美食地圖
const btnActuallyHungry = document.getElementById('btn-actually-hungry');
if (btnActuallyHungry && videoOverlay) {
  btnActuallyHungry.addEventListener('click', () => {
    videoOverlay.classList.remove('open');
    if (videoEl) {
      if (videoEl.tagName === 'VIDEO') {
        videoEl.pause();
        videoEl.currentTime = 0;
      } else {
        videoEl.src = '';
      }
    }
    enterMapExperience('all');
  });
}

const brandEl = document.querySelector('.brand');
if (brandEl) {
  brandEl.addEventListener('click', () => {
    const heroEl = document.getElementById('landing-hero');
    if (heroEl) heroEl.classList.remove('hidden');
  });
}

// 開場封面純圖片自動輪播
const slides = document.querySelectorAll('#hero-carousel .carousel-slide');
if (slides.length > 0) {
  let currentSlide = 0;
  setInterval(() => {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
  }, 2800);
}
