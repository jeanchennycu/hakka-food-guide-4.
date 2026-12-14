// 1. 陽明交大客家文化學院（竹北六家校區）中心座標
const HAKKA_CAMPUS = {
  name: "國立陽明交通大學 客家文化學院",
  lat: 24.8087,
  lng: 121.0286
};

// 2. 預設竹北六家周邊 8 間精選店家資料
const restaurants = [
  {
    id: 1,
    name: "花院子",
    category: "咖啡甜點",
    distance: "客院旁・步行約 2 分鐘",
    price: "$$",
    lat: 24.8093,
    lng: 121.0278,
    address: "新竹縣竹北市六家五路一段（交大客家學院旁）",
    description: "藏身在客家文化學院旁的綠意玻璃屋咖啡廳，被植物包圍的靜謐空間，提供早午餐、手沖咖啡與手作甜點，是客院師生課間討論與放鬆的首選據點。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=花院子+竹北"
  },
  {
    id: 2,
    name: "紅瓦紫藤咖啡館",
    category: "咖啡甜點",
    distance: "新瓦屋園區內・步行約 4 分鐘",
    price: "$$",
    lat: 24.8080,
    lng: 121.0315,
    address: "新竹縣竹北市文興路一段123號（新瓦屋13號）",
    description: "坐落於新瓦屋客家文化保存區荷花池畔的紅磚老屋，巧妙將客家梅干扣肉融入法式鄉村燉飯，兼具在地文化風味與午後悠閒氛圍。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=紅瓦紫藤咖啡館+竹北"
  },
  {
    id: 3,
    name: "或者蔬食（或者書店 2F）",
    category: "日常正餐",
    distance: "新瓦屋園區內・步行約 4 分鐘",
    price: "$$",
    lat: 24.8083,
    lng: 121.0310,
    address: "新竹縣竹北市文興路一段123號2樓",
    description: "結合獨立書店與在地小農料理的蔬食餐廳，大片窗景俯瞰新瓦屋聚落綠意，餐點清爽無負擔，適合想要安靜用餐與閱讀的午後。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=或者書店+竹北"
  },
  {
    id: 4,
    name: "瓦香煨湯（文興店）",
    category: "日常正餐",
    distance: "新瓦屋對面・步行約 5 分鐘",
    price: "$",
    lat: 24.8075,
    lng: 121.0312,
    address: "新竹縣竹北市文興路一段168號",
    description: "門口四座大瓦罐十分醒目，主打慢火炭煨的養生雞湯與排骨湯，搭配香氣十足的紅麴肉燥飯，是學生平日午餐高 CP 值的暖胃選擇。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=瓦香煨湯+文興店+竹北"
  },
  {
    id: 5,
    name: "Seed Bakery 麵包籽（文興創始店）",
    category: "咖啡甜點",
    distance: "文興路一段・步行約 5 分鐘",
    price: "$",
    lat: 24.8076,
    lng: 121.0298,
    address: "新竹縣竹北市文興路一段197號",
    description: "竹北人氣排隊烘焙坊創始店，下午一點出爐即湧現人潮，招牌海鹽奶油卷、脆皮菠蘿與爆漿泡芙是下午趕課前的最佳能量補給。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Seed+Bakery+麵包籽+文興店"
  },
  {
    id: 6,
    name: "善菓堂 SHAN GUO TANG",
    category: "聚餐推薦",
    distance: "莊敬南路・騎車約 3 分鐘",
    price: "$$$",
    lat: 24.8122,
    lng: 121.0258,
    address: "新竹縣竹北市莊敬南路188號",
    description: "榮獲《米其林必比登推介》的精緻創意蔬食餐廳，禪意木質空間寬敞舒適，將台式與川味料理手法融入蔬食，非常適合招待師長或家庭聚餐。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=善菓堂+竹北"
  },
  {
    id: 7,
    name: "今鶴義式餐酒館（竹北店）",
    category: "聚餐推薦",
    distance: "嘉豐五路・騎車約 3 分鐘",
    price: "$$",
    lat: 24.8105,
    lng: 121.0335,
    address: "新竹縣竹北市嘉豐五路二段68號",
    description: "竹北高人氣義式與早午餐餐廳，從和風醬燒梅子雞早午餐、松露燉飯到舒芙蕾與焦糖布蕾可麗餅一應俱全，同學慶生或小組聚餐首選。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=今鶴義式餐酒館+竹北"
  },
  {
    id: 8,
    name: "老井極上燒肉（竹北店）",
    category: "聚餐推薦",
    distance: "文興路一段・騎車約 4 分鐘",
    price: "$$$",
    lat: 24.8078,
    lng: 121.0355,
    address: "新竹縣竹北市文興路一段31號",
    description: "獨棟氣派包廂式和牛燒肉名店，專人代烤服務與無限續喝的濃郁雞湯、醋飲冰沙，是期末報告結束或社團慶功犒賞自己的頂級選擇。",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=老井極上燒肉+竹北店"
  }
];

// 3. 初始化地圖（使用 CartoDB Positron 淺色簡約底圖，呈現 Eater 編輯質感）
const map = L.map('map').setView([HAKKA_CAMPUS.lat, HAKKA_CAMPUS.lng], 16);

L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
  attribution: 'Tiles &copy; Esri',
  maxZoom: 16
}).addTo(map);

// 加上銀白色街道與地標文字（選用，不加就是純黑極簡風）
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}', {
  maxZoom: 16
}).addTo(map);

// 標記陽明交大客家文化學院地標
const campusIcon = L.divIcon({
  className: '',
  html: `<div style="background:#1f3a52;color:#fff;padding:4px 10px;border-radius:14px;font-size:12px;font-weight:700;white-space:nowrap;border:2px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,0.3);">🏫 交大客家學院</div>`,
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
        <div style="font-family:'Noto Sans TC',sans-serif;min-width:180px;">
          <strong style="font-size:15px;color:#d9232e;">${item.id}. ${item.name}</strong><br>
          <span style="font-size:12px;color:#666;">${item.distance}</span><br>
          <a href="${item.mapUrl}" target="_blank" style="display:inline-block;margin-top:6px;color:#d9232e;font-weight:700;font-size:12px;">開啟 Google 地圖導航 →</a>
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
        <span class="address-text">📍 ${item.address}</span>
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

// 6. GA4 自訂事件追蹤（追蹤使用者點擊導航按鈕的轉換行為）
function trackNavClick(restaurantName) {
  if (typeof gtag === 'function') {
    gtag('event', 'click_google_maps', {
      'event_category': 'engagement',
      'event_label': restaurantName
    });
  }
}

// 7. 「規劃理念與報告」彈窗控制
const modal = document.getElementById('about-modal');
document.getElementById('btn-about-modal').addEventListener('click', () => {
  modal.classList.add('open');
});
document.getElementById('close-modal').addEventListener('click', () => {
  modal.classList.remove('open');
});
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.remove('open');
});

// 初始載入全部店家
renderRestaurants('all');
// 8. 互動式開場封面控制（點擊情境卡片或進入按鈕後平滑收起並切換篩選）
function enterMapExperience(selectedCategory = 'all') {
  const heroEl = document.getElementById('landing-hero');
  if (heroEl) {
    heroEl.classList.add('hidden');
  }

  // 同步切換左側篩選按鈕狀態與地圖店家
  document.querySelectorAll('.filter-chip').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-category') === selectedCategory);
  });
  renderRestaurants(selectedCategory);

  // 確保 Leaflet 地圖在封面收起後重新計算尺寸並置中
  setTimeout(() => {
    map.invalidateSize();
    map.setView([HAKKA_CAMPUS.lat, HAKKA_CAMPUS.lng], 16);
  }, 400);

  // GA4 追蹤使用者選擇的情境入口
  if (typeof gtag === 'function') {
    gtag('event', 'enter_map_from_hero', {
      'event_category': 'engagement',
      'event_label': selectedCategory
    });
  }
}

// 綁定三張情境卡片點擊事件
document.querySelectorAll('.mood-card').forEach(card => {
  card.addEventListener('click', () => {
    const preset = card.getAttribute('data-preset');
    enterMapExperience(preset);
  });
});

// 綁定「探索全部 8 間美食地圖」按鈕
const enterAllBtn = document.getElementById('btn-enter-all');
if (enterAllBtn) {
  enterAllBtn.addEventListener('click', () => enterMapExperience('all'));
}

// 點擊頂部左上角 Logo 可隨時回到開場互動封面
document.querySelector('.brand').style.cursor = 'pointer';
document.querySelector('.brand').addEventListener('click', () => {
  const heroEl = document.getElementById('landing-hero');
  if (heroEl) heroEl.classList.remove('hidden');
});
