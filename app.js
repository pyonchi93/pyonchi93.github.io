/* =========================================================
   MDmedical — Đặc quyền Giao thời Xuân Sắc (2026–2027)
   2.5D Interactive KV Controller (VIP Privilege Edition)
   ========================================================= */

(function () {
  const SERVICE_ROWS = [
    ['05 buổi điều trị mụn', 'Tặng 1 buổi Peel (MD1O, MD1S) hoặc 1 buổi Tinh khiết da (MDAS)', '950.000đ (>20% combo)'],
    ['Plasma 10 phút', 'Tặng thêm 2 phút Plasma', 'Tương đương 20% thời lượng'],
    ['03 buổi SkinNeedler', 'Giảm 20% & Tặng 1 bộ kit chăm sóc sau SkinNeedler', '9.000.000đ + 3.500.000đ'],
    ['05 buổi Dưỡng Collagen', 'Tặng 1 buổi MD3', '2.000.000đ'],
    ['10 buổi Dưỡng Collagen', 'Tặng 2 buổi Oxygen', '4.000.000đ'],
    ['KH mới – Khám + chăm sóc da mụn + Plasma 2 phút', '990.000đ / buổi đầu tiên', '500.000đ'],
    ['MesoJet', 'Giảm 20%', '8.000.000đ (giá sau ưu đãi)'],
    ['HIFU', 'Giảm 20%', 'Theo giá trị thực tế liệu trình'],
    ['05 buổi Vega', 'Mua 5 tặng 1', '7.000.000đ'],
    ['05 buổi Ultrasound', 'Mua 5 tặng 1', '6.000.000đ'],
    ['B.A.P', 'Giảm 20%', '3.000.000đ'],
    ['B.A.P 4 buổi', 'Mua 3 tặng 1', '15.000.000đ']
  ];

  const PRODUCT_ROWS = [
    ['Enzyme Foam – Tẩy tế bào chết', 'Mua 5 gói tặng 1 gói', '80.000đ'],
    ['Smoothing Double Peel 200ml (tẩy tế bào chết body)', 'Tặng Velvet Illusion Lipstick (3.5g, nhiều màu lựa chọn)', 'Quà tặng son cao cấp'],
    ['Enzyme Foam Powder hộp 20 gói (tẩy tế bào chết vật lý cho mặt)', 'Tặng Purity Roll-on Forte 10ml (con lăn vùng mụn)', '1.089.000đ'],
    ['Bộ sản phẩm sau điều trị > Trên 5 triệu', 'Tặng Mineral Lacquer Gloss 2C Candied Strawberry 4.5ml', '1.067.000đ'],
    ['Bộ sản phẩm sau điều trị > Trên 10 triệu', 'Tặng Smoothing Double Peel 200ml (tẩy tế bào chết body)', '2.030.000đ']
  ];

  const ZONES = {
    'giao-thoi': {
      badge: 'ĐẶC QUYỀN ƯU TIÊN',
      title: 'Dịch vụ & Sản phẩm Ưu đãi',
      subtitle: 'Áp dụng ưu đãi đến hết ngày 03/02/2027',
      nextZone: 'chia-se',
      nextLabel: 'Xem Đặc quyền Chia sẻ →',
      intro: 'Quý khách hàng thân thiết của MDmedical được ưu tiên sử dụng toàn bộ các dịch vụ và sản phẩm ưu đãi trong chiến dịch Giao thời Xuân Sắc.',
      milestones: [
        'Cải thiện mụn',
        'Giảm thô sần',
        'Giảm nhạy cảm',
        'Hàng rào bảo vệ da khỏe mạnh',
        'Da đồng đều màu sắc hơn',
        'Da căng hơn & Giảm nếp nhăn',
        'Giảm dầu, bít tắc'
      ]
    },
    'chia-se': {
      badge: 'ĐẶC QUYỀN CHIA SẺ',
      title: 'Đặc quyền Chia sẻ',
      subtitle: 'Trao gửi Đặc quyền tới Người thân & Bạn bè đến hết 03/02/2027',
      nextZone: 'xuan-sac',
      nextLabel: 'Xem mục tiêu Xuân sắc →',
      intro: 'Quý khách có thể trao tặng hoặc chuyển đổi suất sử dụng ưu đãi cho người thân, bạn bè bằng cách giới thiệu và xác nhận trực tiếp với Chuyên viên Chăm sóc Khách hàng MDmedical.',
      milestones: [
        'Người được nhận hưởng nguyên vẹn chính sách ưu đãi của chương trình',
        'Được bác sĩ thăm khám 1:1 và tùy chọn cơ sở (Lê Trọng Tấn hoặc Ecopark)',
        'Giới thiệu và xác nhận trực tiếp với Chuyên viên CSKH MDmedical'
      ]
    },
    'xuan-sac': {
      badge: 'HÀNH TRÌNH XUÂN SẮC',
      title: 'Làn da Rạng rỡ Cát tường',
      subtitle: 'Áp dụng ưu đãi đến hết ngày 03/02/2027',
      nextZone: 'giao-thoi',
      nextLabel: 'Xem lại Dịch vụ Ưu đãi',
      intro: 'Các giải pháp công nghệ cao an toàn, hiệu quả nhanh giúp làn da căng bóng, săn chắc và rạng rỡ đón năm mới.',
      milestones: [
        'Làn da không mụn',
        'Bề mặt da mịn màng',
        'Rạng rỡ, tinh thần tốt',
        'Thu nhỏ lỗ chân lông',
        'Làn da sáng khỏe',
        'Da săn chắc đàn hồi & Đường nét hài hòa',
        'Da ẩm mượt & Có độ bóng đẹp'
      ]
    }
  };

  // =========================================================
  // RENDER UNIFIED PROMOTION TABLE (DỊCH VỤ + SẢN PHẨM)
  // =========================================================
  function buildUnifiedTableHtml() {
    const renderRows = (rows) => rows.map((r) => `
      <tr>
        <td class="col-name">${r[0]}</td>
        <td class="col-perk">${r[1]}</td>
        <td class="col-value">${r[2]}</td>
      </tr>
    `).join('');

    return `
      <div class="table-scroll">
        <table class="promo-table">
          <thead>
            <tr>
              <th>Hạng mục ưu đãi</th>
              <th>Chính sách ưu đãi</th>
              <th>Giá trị ưu đãi / Quà tặng</th>
            </tr>
          </thead>
          <tbody>
            <tr class="table-group-row">
              <td colspan="3">✨ BẢNG DỊCH VỤ</td>
            </tr>
            ${renderRows(SERVICE_ROWS)}
            <tr class="table-group-row">
              <td colspan="3">🎁 BẢNG SẢN PHẨM</td>
            </tr>
            ${renderRows(PRODUCT_ROWS)}
          </tbody>
        </table>
      </div>
    `;
  }

  function buildCompactTableHtml(headers, rows) {
    const thead = headers.map((h) => `<th>${h}</th>`).join('');
    const tbody = rows.map((r) => `
      <tr>
        <td class="col-name">${r[0]}</td>
        <td class="col-perk">${r[1]}</td>
        <td class="col-value">${r[2]}</td>
      </tr>
    `).join('');
    return `
      <div class="table-scroll">
        <table class="promo-table compact">
          <thead><tr>${thead}</tr></thead>
          <tbody>${tbody}</tbody>
        </table>
      </div>
    `;
  }

  const tableContainer = document.getElementById('offers-table-container');
  if (tableContainer) {
    tableContainer.innerHTML = buildUnifiedTableHtml();
  }

  // Floating ambient sakura petals
  const petalsLayer = document.getElementById('petals-layer');
  if (petalsLayer) {
    for (let i = 0; i < 16; i++) {
      const p = document.createElement('span');
      p.className = 'petal';
      const size = 8 + (i % 4) * 4;
      p.style.width = `${size}px`;
      p.style.height = `${Math.round(size * 0.72)}px`;
      p.style.left = `${(i * 6.3) % 100}%`;
      p.style.animationDuration = `${9 + (i % 5) * 2.5}s`;
      p.style.animationDelay = `${-(i * 1.1)}s`;
      petalsLayer.appendChild(p);
    }
  }

  // =========================================================
  // DRAWER CONTROLLER (Synced with Embedded Map)
  // =========================================================
  const drawer = document.getElementById('zone-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const dBadge = document.getElementById('drawer-badge');
  const dTitle = document.getElementById('drawer-title');
  const dSub = document.getElementById('drawer-subtitle');
  const dBody = document.getElementById('drawer-body');
  const dNext = document.getElementById('drawer-next-zone');
  const dClose = document.getElementById('drawer-close');
  const dCta = document.getElementById('drawer-cta');
  const mapFrame = document.getElementById('gilded-map-frame');
  let activeZoneId = null;

  function syncMapPreset(presetKey) {
    const mappedPreset = presetKey === 'chia-se' ? 'passport' : presetKey;
    if (mapFrame && mapFrame.contentWindow) {
      mapFrame.contentWindow.postMessage({ type: 'setMapPreset', preset: mappedPreset }, '*');
    }
  }

  function openZoneDrawer(zoneId) {
    const z = ZONES[zoneId];
    if (!z || !drawer) return;
    activeZoneId = zoneId;
    dBadge.textContent = z.badge;
    dTitle.textContent = z.title;
    dSub.textContent = z.subtitle;
    dNext.textContent = z.nextLabel;

    let html = `
      <p style="font-size:0.9rem;color:var(--ink-muted);margin-bottom:14px;">${z.intro}</p>
      <ul class="milestone-list">
        ${z.milestones.map((m) => `<li>${m}</li>`).join('')}
      </ul>
    `;

    if (zoneId === 'giao-thoi' || zoneId === 'xuan-sac') {
      html += `
        <div class="drawer-section-label">Bảng dịch vụ ưu đãi</div>
        ${buildCompactTableHtml(['Dịch vụ', 'Chính sách ưu đãi', 'Quà tặng / Giá trị'], SERVICE_ROWS)}
        <div class="drawer-section-label">Bảng sản phẩm ưu đãi</div>
        ${buildCompactTableHtml(['Sản phẩm', 'Chính sách ưu đãi', 'Quà tặng / Giá trị'], PRODUCT_ROWS)}
      `;
    }

    dBody.innerHTML = html;
    dBody.scrollTop = 0;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    backdrop.classList.add('open');
  }

  function closeZoneDrawer() {
    if (!drawer) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.classList.remove('open');
  }

  if (dClose) dClose.addEventListener('click', closeZoneDrawer);
  if (backdrop) backdrop.addEventListener('click', closeZoneDrawer);
  if (dCta) dCta.addEventListener('click', closeZoneDrawer);
  if (dNext) {
    dNext.addEventListener('click', () => {
      if (activeZoneId && ZONES[activeZoneId]) {
        const nextKey = ZONES[activeZoneId].nextZone;
        syncMapPreset(nextKey);
        openZoneDrawer(nextKey);
      }
    });
  }

  // =========================================================
  // REFERRAL / SHARE PRIVILEGE MODAL
  // =========================================================
  const refModal = document.getElementById('referral-modal');
  const refBackdrop = document.getElementById('referral-backdrop');
  const refClose = document.getElementById('referral-close');
  const refForm = document.getElementById('referral-form');
  const refToast = document.getElementById('referral-toast');

  function openReferralModal() {
    if (!refModal || !refBackdrop) return;
    refModal.classList.add('open');
    refModal.setAttribute('aria-hidden', 'false');
    refBackdrop.classList.add('open');
  }

  function closeReferralModal() {
    if (!refModal || !refBackdrop) return;
    refModal.classList.remove('open');
    refModal.setAttribute('aria-hidden', 'true');
    refBackdrop.classList.remove('open');
  }

  document.querySelectorAll('.js-open-referral').forEach((btn) => {
    btn.addEventListener('click', openReferralModal);
  });

  if (refClose) refClose.addEventListener('click', closeReferralModal);
  if (refBackdrop) refBackdrop.addEventListener('click', closeReferralModal);

  if (refForm && refToast) {
    refForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('ref-name').value.trim();
      const phone = document.getElementById('ref-phone').value.trim();
      const mode = document.getElementById('ref-mode').value;
      const branch = document.getElementById('ref-branch').value;
      refToast.textContent = `✓ Đã ghi nhận giới thiệu cho ${name} (${phone}) — Hình thức: ${mode} tại ${branch}. Chuyên viên CSKH MDmedical sẽ xác nhận và kích hoạt ưu đãi áp dụng đến hết 03/02/2027.`;
      refToast.classList.add('show');
      refForm.reset();
    });
  }

  // =========================================================
  // TOPBAR SCROLL
  // =========================================================
  const topbar = document.getElementById('topbar');
  if (topbar) {
    window.addEventListener('scroll', () => {
      topbar.classList.toggle('scrolled', window.scrollY > 24);
    }, { passive: true });
  }
})();
