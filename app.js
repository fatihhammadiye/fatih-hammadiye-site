const languageSelect = document.getElementById('language');
const currencySelect = document.getElementById('currency');
const productGrid = document.getElementById('product-grid');
let products = [];
let language = 'tr';
let currency = 'TRY';
const currencyFields = { TRY: 'price_try', USD: 'price_usd', SYP: 'price_syp' };
const currencyLabels = { TRY: '₺', USD: '$', SYP: 'ل.س' };

document.getElementById('year').textContent = new Date().getFullYear();
languageSelect.addEventListener('change', e => { language = e.target.value; applyLanguage(); renderProducts(); });
currencySelect.addEventListener('change', e => { currency = e.target.value; renderProducts(); });

function applyLanguage() {
  document.documentElement.lang = language;
  document.body.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-tr][data-ar]').forEach(el => { el.textContent = el.dataset[language]; });
}
function formatPrice(value) {
  if (value === null || value === undefined || value === '') return '';
  const number = Number(value);
  if (!Number.isFinite(number)) return '';
  return `${currencyLabels[currency]} ${new Intl.NumberFormat(language === 'ar' ? 'ar' : 'tr-TR', { maximumFractionDigits: 2 }).format(number)}`;
}
function renderProducts() {
  if (!products.length) {
    productGrid.innerHTML = `<div class="empty-state">${language === 'ar' ? 'لا توجد منتجات معروضة حالياً.' : 'Henüz listelenecek ürün yok.'}</div>`;
    return;
  }
  productGrid.innerHTML = products.map(product => {
    const name = language === 'ar' ? (product.name_ar || product.name_tr) : (product.name_tr || product.name_ar);
    const description = language === 'ar' ? (product.description_ar || product.description_tr) : (product.description_tr || product.description_ar);
    const price = formatPrice(product[currencyFields[currency]]);
    const image = product.image_url ? `<img src="${escapeHtml(product.image_url)}" alt="${escapeHtml(name || '')}" loading="lazy">` : (language === 'ar' ? 'صورة المنتج' : 'Ürün görseli');
    return `<article class="product-card"><div class="product-image">${image}</div><div class="product-info"><h3>${escapeHtml(name || '')}</h3><p>${escapeHtml(description || '')}</p>${price ? `<span class="price">${price}</span>` : ''}</div></article>`;
  }).join('');
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}
async function loadProducts() {
  const config = window.SITE_CONFIG || {};
  if (!config.supabaseUrl || !config.supabasePublishableKey) {
    productGrid.innerHTML = `<div class="empty-state">${language === 'ar' ? 'إعدادات المنتجات غير مكتملة.' : 'Ürün bağlantısı henüz ayarlanmadı.'}</div>`;
    return;
  }
  try {
    const response = await fetch(`${config.supabaseUrl}/rest/v1/products?select=id,name_tr,name_ar,description_tr,description_ar,price_try,price_usd,price_syp,stock,image_url&order=id.desc`, {
      headers: { apikey: config.supabasePublishableKey, Authorization: `Bearer ${config.supabasePublishableKey}` }
    });
    if (!response.ok) throw new Error(`Supabase HTTP ${response.status}`);
    products = await response.json();
    renderProducts();
  } catch (error) {
    console.error('Ürünler yüklenemedi:', error);
    productGrid.innerHTML = `<div class="empty-state">${language === 'ar' ? 'تعذر تحميل المنتجات. يرجى المحاولة لاحقاً.' : 'Ürünler şu anda yüklenemedi. Lütfen daha sonra tekrar deneyin.'}</div>`;
  }
}
applyLanguage();
loadProducts();
