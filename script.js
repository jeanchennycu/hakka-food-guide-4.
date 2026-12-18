// 1. 陽明交大客家文化學院（竹北六家校區）中心座標
const HAKKA_CAMPUS = {
  name: "國立陽明交通大學 客家文化學院",
  lat: 24.81175,
  lng: 121.02275
};

// 2. 精選 9 間陽明交大客家文化學院周邊美食資料（咖啡甜點 3 間 + 日常正餐 3 間 + 聚餐推薦 3 間）
const restaurants = [
  // ================= 咖啡甜點 (3間) =================
  {
    id: 1,
    name: "小吉羊 Little Sheep",
    category: "咖啡甜點",
    distance: "步行約 8 分鐘",
    price: "$$ ($150 - $300)",
    address: "新竹縣竹北市興隆路三段37巷8號",
    lat: 24.809383,
    lng: 121.022307,
    description: "溫馨木質調的社區質感咖啡館，提供香氣濃郁的自家烘焙手沖與每日限量手作甜點（招牌巴斯克乳酪），非常適合下課後靜心閱讀或整理報告。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=小吉羊+新竹縣竹北市興隆路三段37巷8號"
  },
  {
    id: 2,
    name: "興利咖啡",
    category: "咖啡甜點",
    distance: "步行約 3 分鐘",
    price: "$ ($100 - $220)",
    address: "新竹縣竹北市六家五路一段147號",
    lat: 24.809309,
    lng: 121.026158,
    description: "就在客家學院旁六家五路上的實力派咖啡店，拿鐵奶泡綿密順口，店內現烤黑糖肉桂捲與烘焙點心香氣迷人，是早八上課前或午後提神的絕佳補給站。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=興利咖啡+新竹縣竹北市六家五路一段147號"
  },
  {
    id: 3,
    name: "花院子",
    category: "咖啡甜點",
    distance: "步行約 5 分鐘（園區內）",
    price: "$$ ($200 - $380)",
    address: "新竹縣竹北市六家五路一段1號",
    lat: 24.812145,
    lng: 121.022999,
    description: "坐落於客家文化學院綠意園區內的森林系庭院咖啡廳，自然採光極佳且空間寬敞，點一份現烤季節水果鬆餅搭配花果茶，下課走路就能抵達的秘密花園。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=花院子+新竹縣竹北市六家五路一段1號"
  },

  // ================= 日常正餐 (3間) =================
  {
    id: 4,
    name: "桃司廚鐵板早午餐 竹北店",
    category: "日常正餐",
    distance: "步行約 12 分鐘",
    price: "$ ($100 - $220)",
    address: "新竹縣竹北市成功八路285號",
    lat: 24.816571,
    lng: 121.022026,
    description: "主打現點現煎的鐵板料理與酥脆吐司，從早午餐一路供應到下午，內用環境乾淨明亮，是沒有早八或中午想吃豐盛一點的熱門去處。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=桃司廚鐵板早午餐+新竹縣竹北市成功八路285號"
  },
  {
    id: 5,
    name: "黑皮驊魯肉飯 HAPPY-HWA",
    category: "日常正餐",
    distance: "步行約 11 分鐘",
    price: "$ ($60 - $130)",
    address: "新竹縣竹北市嘉興路150號",
    lat: 24.816675,
    lng: 121.026788,
    description: "竹北在地人從小吃到大的經典滷肉飯名店！肥瘦比例恰到好處的膠質滷汁淋在粒粒分明的白飯上，再配一碗筍絲與貢丸湯就是最道地的滿足。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=黑皮驊魯肉飯+新竹縣竹北市嘉興路150號"
  },
  {
    id: 6,
    name: "Yumsem 宴先韓式紫菜包飯 竹北六家店",
    category: "日常正餐",
    distance: "步行約 4 分鐘",
    price: "$$ ($150 - $280)",
    address: "新竹縣竹北市六家五路一段125號",
    lat: 24.809829,
    lng: 121.025426,
    description: "離客家學院步行僅需 4 分鐘的韓國連鎖美食！紫菜包飯內餡飽滿紮實，還有起司辣炒年糕拉麵與石鍋拌飯可選，趕時間外帶回系館吃也超方便。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Yumsem宴先韓式紫菜包飯+新竹縣竹北市六家五路一段125號"
  },

  // ================= 聚餐推薦 (3間) =================
  {
    id: 7,
    name: "UNCLE RAY 串燒•牛飲•咖喱 竹北店",
    category: "聚餐推薦",
    distance: "步行約 7 分鐘",
    price: "$$$ ($400 - $700)",
    address: "新竹縣竹北市文興路一段62號",
    lat: 24.812289,
    lng: 121.024856,
    description: "結合直火炭烤串燒與濃郁熟成咖哩的質感餐酒空間，氣氛熱絡放鬆，非常適合期末報告發表結束後，約實驗室同學一起大口吃肉暢聊。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=UNCLE+RAY+串燒+新竹縣竹北市文興路一段62號"
  },
  {
    id: 8,
    name: "今鶴義式餐酒館（竹北店）",
    category: "聚餐推薦",
    distance: "步行約 4 分鐘",
    price: "$$$ ($380 - $650)",
    address: "新竹縣竹北市嘉豐五路二段68號",
    lat: 24.809882,
    lng: 121.025951,
    description: "挑高寬敞的現代歐風裝潢，從炙燒干貝明太子義大利麵、松露燉飯到雲朵舒芙蕾一應俱全，是社團聚會、慶生與情侶約會的零失誤首選。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=今鶴義式餐酒館+新竹縣竹北市嘉豐五路二段68號"
  },
  {
    id: 9,
    name: "Musha Musha 熟成咖哩 竹北店",
    category: "聚餐推薦",
    distance: "步行約 10 分鐘",
    price: "$$ ($240 - $380)",
    address: "新竹縣竹北市成功十街112號",
    lat: 24.815245,
    lng: 121.022960,
    description: "歷經數十小時慢火熬煮與靜置熟成的深邃日式咖哩，搭配多汁厚實的手打漢堡排與滑嫩歐姆蛋，店內裝潢簡約有型，是下課後犒賞自己的熱門愛店。",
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

// 標記陽明交大客家文化學院地標（暖可可深棕標籤）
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

// 4. 渲染店家清單與地圖標記
function renderRestaurants(category = 'all') {
  const listContainer = document.getElementById('restaurant-list');
  listContainer.innerHTML = '';

  // 清除舊的餐廳 Marker
  Object.values(markersMap).forEach(marker => map.removeLayer(marker));

  const filtered = category === 'all'
    ? restaurants
    : restaurants.filter(r => r.category === category);

  filtered.forEach(item => {
    // 建立右側地圖數字標記
    const pinIcon = L.divIcon({
      className: '',
      html: `<div class="custom-pin" id="pin-${item.id}">${item.id}</div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    });

    const marker = L.marker([item.lat, item.lng], { icon: pinIcon })
      .addTo(map)
      .bindPopup(`
        <div style="min-width:180px;">
          <strong style="font-size:15px;color:#b85233;">${item.id}. ${item.name}</strong><br>
          <span style="font-size:12px;color:#756358;">${item.distance}</span><br>
          <a href="${item.mapUrl}" target="_blank" style="display:inline-block;margin-top:6px;color:#b85233;font-weight:700;font-size:12px;">開啟 Google 地圖導航 →</a>
        </div>
      `);

    markersMap[item.id] = marker;

    // 點擊地圖標記時，左側清單自動捲動並高亮對應卡片
    marker.on('click', () => {
      highlightCard(item.id, true);
    });

    // 建立左側餐廳卡片
    const card = document.createElement('article');
    card.className = 'restaurant-card';
    card.id = `card-${item.id}`;
    card.innerHTML = `
      <div class="card-top">
        <div class="number-badge">${item.id}</div>
        <div class="card-title-group">
          <h3>${item.name}</h3>
          <div class="card-meta">
            <span class="tag-pill">${item.category}</span>
            <span>${item.distance}</span>
            <span>價位：${item.price}</span>
          </div>
        </div>
      </div>
      <p class="card-desc">${item.description}</p>
      <div class="card-footer">
        <span class="address-text">⌖ ${item.address}</span>
        <a class="cta-link" href="${item.mapUrl}" target="_blank" rel="noopener" onclick="trackNavClick('${item.name}')">Google 導航</a>
      </div>
    `;

    // 滑鼠懸停或點擊卡片時，地圖飛躍至該餐廳並高亮標記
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
    // 每次打開時重置回表單畫面
    if (recForm) recForm.style.display = 'flex';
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

// 處理問卷送出
if (recForm) {
  recForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const recName = document.getElementById('rec-name').value;
    const recCategory = document.getElementById('rec-category').value;

    // GA4 追蹤誰推薦了什麼餐廳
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

// 「我餓了」：直接進入全部美食地圖
const btnHungry = document.getElementById('btn-hungry');
if (btnHungry) {
  btnHungry.addEventListener('click', () => enterMapExperience('all'));
}

// 「我不餓」：切換到影片畫面並從頭自動完整播放
const btnNotHungry = document.getElementById('btn-not-hungry');
const videoOverlay = document.getElementById('video-overlay');
const videoEl = document.getElementById('not-hungry-video');

if (btnNotHungry && videoOverlay) {
  btnNotHungry.addEventListener('click', () => {
    const heroEl = document.getElementById('landing-hero');
    if (heroEl) heroEl.classList.add('hidden');
    videoOverlay.classList.add('open');

    if (videoEl) {
      videoEl.currentTime = 0;
      videoEl.play().catch(() => {
        // 若瀏覽器阻擋自動播放，使用者仍可手動點擊播放鍵
      });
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
      videoEl.pause();
      videoEl.currentTime = 0;
    }
    enterMapExperience('all');
  });
}

// 點擊左上角品牌 Logo 可回到開場封面
const brandEl = document.querySelector('.brand');
if (brandEl) {
  brandEl.addEventListener('click', () => {
    const heroEl = document.getElementById('landing-hero');
    if (heroEl) heroEl.classList.remove('hidden');
  });
}
