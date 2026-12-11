import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight, ShoppingBag, Search, Globe2, ShieldCheck,
  PaintBucket, Package, Phone, MapPin, LogOut, Plus,
  Trash2, Pencil, RefreshCw
} from 'lucide-react';
import { supabase, isConfigured } from './supabase';
import './style.css';

const copy = {
  tr: {
    home:'Ana Sayfa', products:'Ürünler', categories:'Kategoriler', contact:'İletişim',
    hero:'Renklerin ve yapı malzemelerinin güvenilir adresi',
    sub:'Boya, yardımcı malzemeler ve yapı ürünlerinde aradığınız çözümler.',
    explore:'Ürünleri İncele', all:'Tüm Ürünler', search:'Ürün ara...',
    empty:'Henüz ürün eklenmemiş.', login:'Yönetici Girişi', email:'E-posta',
    password:'Şifre', signIn:'Giriş Yap', signOut:'Çıkış Yap', add:'Ürün Ekle',
    edit:'Düzenle', delete:'Sil', name:'Ürün adı', desc:'Açıklama',
    price:'Fiyat (₺)', stock:'Stok', image:'Ürün fotoğrafı', save:'Kaydet',
    cancel:'Vazgeç', noConfig:'Site henüz veritabanına bağlanmadı. Kurulum için README dosyasına bakın.',
    loading:'Yükleniyor...', adminOnly:'Bu bölüm yalnızca yönetici içindir.',
    loginError:'Giriş başarısız. E-posta ve şifreni kontrol et.',
    saved:'Kaydedildi.', deleted:'Ürün silindi.',
    footer:'Boya ve yapı malzemelerinde hizmetinizde.',
    aboutTitle:'Hakkımızda',
aboutText:'FATİH HAMMADİYE olarak Kilis’te boya ve yapı malzemeleri alanında hizmet veriyoruz. İhtiyacınıza uygun ürünleri ve çözümleri müşterilerimizle buluşturuyoruz.',
addressTitleStore:'Mağaza Adresi',
workingHours:'Çalışma Saatleri',
weekdays:'Pazartesi – Cumartesi: 07:30 – 18:00',
sunday:'Pazar: 10:00 – 15:00',
callUs:'Bizi Arayın',
whatsapp:'WhatsApp',
trackTitle:'Sipariş Takibi',
trackPlaceholder:'Sipariş numaranızı girin',
trackButton:'WhatsApp ile Sorgula',
trackInfo:'Siparişinizin durumunu öğrenmek için sipariş numaranızı WhatsApp üzerinden bize gönderin.',
paymentTitle:'Ödeme Yöntemi',
cashPayment:'Kapıda Ödeme',
paylinkPayment:'WhatsApp ile PayLink İstiyorum',
onlinePayment:'Online Kartla Ödeme',
comingSoon:'Şu an kullanılamıyor. Yakında hizmete açılacaktır.',
orderWhatsapp:'Sipariş Bilgilerini WhatsApp ile Gönder',
orderReceived:'Siparişiniz alındı.',
    adminPanel:'Yönetim Paneli', welcome:'Mağazamıza hoş geldiniz',
    cart:'Sepetim', addToCart:'Sepete Ekle', outOfStock:'Stokta yok', addedToCart:'Ürün sepete eklendi.', continueShopping:'Alışverişe Devam Et', checkout:'Siparişi Tamamla', backToCart:'Sepete Dön', remove:'Kaldır', emptyCart:'Sepetiniz boş.',
    account:'Hesabım', createAccount:'Hesap Oluştur', signInAccount:'Giriş Yap', fullName:'Ad Soyad', confirmPassword:'Şifreyi Onayla', haveAccount:'Zaten hesabın var mı?', noAccount:'Hesabın yok mu?', register:'Kayıt Ol', accountRequired:'Sipariş verebilmek için önce hesabına giriş yapmalısın.', authError:'İşlem başarısız. Bilgilerini kontrol et.', passwordMismatch:'Şifreler eşleşmiyor.', signupSuccess:'Hesabın oluşturuldu. E-posta doğrulaması gerekiyorsa gelen kutunu kontrol et.', signInSuccess:'Giriş başarılı.',
    deliveryInfo:'Teslimat bilgileri', deliverySubtitle:'Siparişinizin ulaşacağı kişi ve adres', phoneLabel:'Telefon Numarası', countryLabel:'Ülke', cityLabel:'Şehir', districtLabel:'İlçe', neighborhoodLabel:'Mahalle', addressTitle:'Adres Başlığı', home:'Ev', work:'İş yeri', other:'Diğer', streetAddress:'Açık Adres', addressPlaceholder:'Cadde, sokak, bina no, daire no ve tarifi yazın.', deliveryNote:'Teslimat Notu', optional:'İsteğe bağlı', deliveryNotePlaceholder:'Kurye için ek bilgi...', orderSummary:'Sipariş özeti', total:'Genel Toplam', pieces:'adet', deliveryFeeNote:'Teslimat ücreti varsa mağaza tarafından ayrıca bildirilecektir.', orderDisclaimer:'Siparişi onayladığınızda verdiğiniz bilgiler sipariş kaydı için kullanılacaktır. Bu ekranda henüz çevrim içi kart ödemesi alınmaz.', confirmOrder:'Siparişi Onayla', creatingOrder:'Sipariş oluşturuluyor...', passwordMin:'Şifre en az 6 karakter olmalı.', logoutAccount:'Hesaptan Çıkış Yap', currency:'Para Birimi', currencyNote:'Seçtiğiniz para birimi ürün ve sepet fiyatlarını değiştirir. Dilediğiniz zaman değiştirebilirsiniz.', tryName:'Türk Lirası (₺)', usdName:'ABD Doları ($)', sypName:'Suriye Lirası (ل.س)'
  },
  ar: {
    home:'الرئيسية', products:'المنتجات', categories:'الفئات', contact:'اتصل بنا',
    hero:'وجهتك الموثوقة للدهانات ومواد البناء',
    sub:'حلول متنوعة من الدهانات ومستلزمات البناء.',
    explore:'تصفح المنتجات', all:'كل المنتجات', search:'ابحث عن منتج...',
    empty:'لا توجد منتجات بعد.', login:'دخول المدير', email:'البريد الإلكتروني',
    password:'كلمة المرور', signIn:'تسجيل الدخول', signOut:'تسجيل الخروج',
    add:'إضافة منتج', edit:'تعديل', delete:'حذف', name:'اسم المنتج',
    desc:'الوصف', price:'السعر (₺)', stock:'المخزون', image:'صورة المنتج',
    save:'حفظ', cancel:'إلغاء',
    noConfig:'لم يتم ربط الموقع بقاعدة البيانات بعد. راجع ملف README.',
    loading:'جار التحميل...', adminOnly:'هذا القسم مخصص للمدير فقط.',
    loginError:'فشل تسجيل الدخول. تحقق من البريد وكلمة المرور.',
    saved:'تم الحفظ.', deleted:'تم حذف المنتج.',
    footer:'في خدمتكم في الدهانات ومواد البناء.',
    aboutTitle:'من نحن',
aboutText:'تقدم FATİH HAMMADİYE خدماتها في مجال الدهانات ومواد البناء في مدينة كيليس، ونوفر لعملائنا المنتجات والحلول المناسبة لاحتياجاتهم.',
addressTitleStore:'عنوان المتجر',
workingHours:'ساعات العمل',
weekdays:'الاثنين – السبت: 07:30 – 18:00',
sunday:'الأحد: 10:00 – 15:00',
callUs:'اتصل بنا',
whatsapp:'واتساب',
trackTitle:'تتبع الطلب',
trackPlaceholder:'أدخل رقم الطلب',
trackButton:'الاستفسار عبر واتساب',
trackInfo:'أرسل رقم طلبك إلينا عبر واتساب للاستفسار عن حالته.',
paymentTitle:'طريقة الدفع',
cashPayment:'الدفع عند الاستلام',
paylinkPayment:'أريد رابط دفع عبر واتساب',
onlinePayment:'الدفع بالبطاقة عبر الإنترنت',
comingSoon:'غير متاح حالياً. سيتم تفعيله قريباً.',
orderWhatsapp:'إرسال تفاصيل الطلب عبر واتساب',
orderReceived:'تم استلام طلبك.',
    adminPanel:'لوحة الإدارة', welcome:'أهلاً بكم في متجرنا',
    cart:'سلة التسوق', addToCart:'أضف إلى السلة', outOfStock:'غير متوفر', addedToCart:'تمت إضافة المنتج إلى السلة.', continueShopping:'متابعة التسوق', checkout:'إتمام الطلب', backToCart:'العودة إلى السلة', remove:'إزالة', emptyCart:'سلتك فارغة.',
    account:'حسابي', createAccount:'إنشاء حساب', signInAccount:'تسجيل الدخول', fullName:'الاسم الكامل', confirmPassword:'تأكيد كلمة المرور', haveAccount:'لديك حساب بالفعل؟', noAccount:'ليس لديك حساب؟', register:'إنشاء الحساب', accountRequired:'لإتمام الطلب، يرجى تسجيل الدخول إلى حسابك أولاً.', authError:'تعذر إتمام العملية. تحقق من بياناتك.', passwordMismatch:'كلمتا المرور غير متطابقتين.', signupSuccess:'تم إنشاء الحساب. إذا طُلب تأكيد البريد الإلكتروني، تحقق من صندوق الوارد.', signInSuccess:'تم تسجيل الدخول بنجاح.',
    deliveryInfo:'معلومات التوصيل', deliverySubtitle:'الشخص والعنوان الذي سيصله الطلب', phoneLabel:'رقم الهاتف', countryLabel:'الدولة', cityLabel:'المدينة', districtLabel:'المنطقة', neighborhoodLabel:'الحي', addressTitle:'عنوان التوصيل', home:'المنزل', work:'العمل', other:'أخرى', streetAddress:'العنوان بالتفصيل', addressPlaceholder:'اكتب الشارع ورقم البناء والشقة وأي تفاصيل للوصول.', deliveryNote:'ملاحظات التوصيل', optional:'اختياري', deliveryNotePlaceholder:'معلومات إضافية لمندوب التوصيل...', orderSummary:'ملخص الطلب', total:'الإجمالي', pieces:'قطعة', deliveryFeeNote:'سيتم إبلاغك بأي رسوم توصيل إن وجدت.', orderDisclaimer:'ستُستخدم المعلومات المقدمة لتسجيل طلبك. الدفع الإلكتروني بالبطاقة غير متاح في هذه الصفحة حالياً.', confirmOrder:'تأكيد الطلب', creatingOrder:'جارٍ إنشاء الطلب...', passwordMin:'يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.', logoutAccount:'تسجيل الخروج من الحساب', currency:'العملة', currencyNote:'تغيير العملة يحدّث أسعار المنتجات والسلة، ويمكنك تغييرها في أي وقت.', tryName:'الليرة التركية (₺)', usdName:'الدولار الأمريكي ($)', sypName:'الليرة السورية (ل.س)'
  }
};

function App() {
  useEffect(() => {
  const title = rtl
    ? 'FATİH HAMMADİYE | دهانات ومواد بناء في كيليس'
    : 'Kilis Boya ve Yapı Malzemeleri | FATİH HAMMADİYE';

  const description = rtl
    ? 'متجر FATİH HAMMADİYE للدهانات ومواد البناء في كيليس، تركيا.'
    : 'Kilis boya bayisi, Filli Boya ve yapı malzemeleri. FATİH HAMMADİYE mağaza ve iletişim bilgileri.';

  document.title = title;

  let meta = document.querySelector('meta[name="description"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'description';
    document.head.appendChild(meta);
  }
  meta.content = description;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'HardwareStore',
    name: 'FATİH HAMMADİYE',
    description,
    telephone: '+90 543 543 68 97',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Mıhali Mah. Şıh Ahmet Cad. 29/C',
      addressLocality: 'Kilis',
      addressCountry: 'TR'
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday','Tuesday','Wednesday',
          'Thursday','Friday','Saturday'
        ],
        opens: '07:30',
        closes: '18:00'
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Sunday',
        opens: '10:00',
        closes: '15:00'
      }
    ]
  };

  let script = document.getElementById('store-schema');
  if (!script) {
    script = document.createElement('script');
    script.id = 'store-schema';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema);
}, [rtl]);
  const adminRoute = window.location.pathname.replace(/\/+$/, '') === '/admin';
  const [lang, setLang] = useState('tr');
  const [currency, setCurrency] = useState(() => {
    try { return localStorage.getItem('fh_currency') || 'TRY'; } catch { return 'TRY'; }
  });
  const [currencyChosen, setCurrencyChosen] = useState(() => {
    try { return localStorage.getItem('fh_currency') !== null; } catch { return false; }
  });
  const t = copy[lang];
  const rtl = lang === 'ar';
  useEffect(() => {
    if (!currencyChosen) setCurrency(lang === 'ar' ? 'SYP' : 'TRY');
  }, [lang, currencyChosen]);
  useEffect(() => {
    try { localStorage.setItem('fh_currency', currency); } catch {}
  }, [currency]);
  const chooseCurrency = value => {
    setCurrency(value);
    setCurrencyChosen(true);
    try { localStorage.setItem('fh_currency', value); } catch {}
  };
  const getPrice = product => Number(
    currency === 'USD' ? product.price_usd :
    currency === 'SYP' ? product.price_syp : product.price_try
  ) || 0;
  const currencySymbol = currency === 'USD' ? '$' : currency === 'SYP' ? 'ل.س' : '₺';
  const formatMoney = amount => `${Number(amount || 0).toLocaleString(rtl ? 'ar' : 'tr-TR', {
    minimumFractionDigits: currency === 'SYP' ? 0 : 2,
    maximumFractionDigits: currency === 'SYP' ? 0 : 2
  })} ${currencySymbol}`;
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [session, setSession] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name_tr:'', name_ar:'', description_tr:'', description_ar:'',
    price_try:'', price_usd:'', price_syp:'', stock:0, image_url:''
  });
  const [imageFile, setImageFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [ordering, setOrdering] = useState(false);
  const [orderError, setOrderError] = useState('');
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('signup');
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authConfirm, setAuthConfirm] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [customer, setCustomer] = useState({
    customer_name:'', phone:'', country:'Türkiye', city:'', district:'',
    neighborhood:'', address_title:'Ev', address:'', delivery_note:''
  });

  const refresh = async () => {
    if (!supabase) { setLoading(false); return; }
    setLoading(true);
    const [p, c] = await Promise.all([
      supabase.from('products').select('*').order('id', { ascending:false }),
      supabase.from('categories').select('*').order('id')
    ]);
    if (p.error) alert('Ürün yükleme hatası: ' + p.error.message);
    else setProducts(p.data || []);
    if (!c.error) setCategories(c.data || []);
    setLoading(false);
  };

  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    refresh();
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: { subscription } } =
      supabase.auth.onAuthStateChange((_event, newSession) => setSession(newSession));
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    let active = true;
    async function checkAdmin() {
      if (!supabase || !session?.user) { setIsAdmin(false); return; }
      const { data, error } = await supabase.from('admin_users')
        .select('user_id').eq('user_id', session.user.id).maybeSingle();
      if (active) setIsAdmin(!error && !!data);
    }
    checkAdmin();
    return () => { active = false; };
  }, [session]);

  const filtered = useMemo(() => products.filter(p =>
    `${p.name_tr || ''} ${p.name_ar || ''} ${p.description_tr || ''}`
      .toLowerCase().includes(query.toLowerCase())
  ), [products, query]);

  const name = p => rtl ? (p.name_ar || p.name_tr) : (p.name_tr || p.name_ar);
  const desc = p => rtl
    ? (p.description_ar || p.description_tr)
    : (p.description_tr || p.description_ar);

  const addToCart = product => {
    if (Number(product.stock || 0) < 1) return;
    setCart(current => {
      const found = current.find(item => item.product.id === product.id);
      if (found) {
        if (found.quantity >= Number(product.stock || 0)) return current;
        return current.map(item => item.product.id === product.id
          ? { ...item, quantity:item.quantity + 1 } : item);
      }
      return [...current, { product, quantity:1 }];
    });
    setNotice(t.addedToCart);
  };

  const removeFromCart = productId => {
    setCart(current => current.filter(item => item.product.id !== productId));
  };

  const changeQuantity = (productId, change) => {
    setCart(current => current.map(item => item.product.id === productId
      ? { ...item, quantity:item.quantity + change } : item
    ).filter(item => item.quantity > 0));
  };

  const cartTotal = cart.reduce(
    (sum, item) => sum + getPrice(item.product) * item.quantity, 0
  );

  useEffect(() => { if (session?.user?.user_metadata?.full_name) setCustomer(current => ({ ...current, customer_name: current.customer_name || session.user.user_metadata.full_name })); }, [session]);

  const submitOrder = async e => {
    e.preventDefault();
    if (!session?.user) {
      setCheckoutOpen(false);
      setAuthMode('signup');
      setAuthOpen(true);
      setAuthError(t.accountRequired);
      return;
    }
    if (!supabase || !cart.length || ordering) return;
    if (currency !== 'TRY') {
      setOrderError(rtl
        ? 'يتم حفظ الطلبات حالياً بالليرة التركية فقط. اختر TRY لإتمام الطلب.'
        : 'Sipariş altyapısı şu anda siparişleri yalnızca TL olarak kaydediyor. Siparişi tamamlamak için TRY seçin.');
      return;
    }
    setOrdering(true);
    setOrderError('');
    const { data, error } = await supabase.rpc('place_order', {
      p_customer_name:customer.customer_name.trim(),
      p_phone:customer.phone.trim(),
      p_country:customer.country.trim(),
      p_address:[
        `Adres başlığı: ${customer.address_title}`,
        `Şehir: ${customer.city.trim()}`,
        `İlçe: ${customer.district.trim()}`,
        `Mahalle: ${customer.neighborhood.trim()}`,
        `Açık adres: ${customer.address.trim()}`,
        customer.delivery_note.trim() ? `Teslimat notu: ${customer.delivery_note.trim()}` : ''
      ].filter(Boolean).join(' | '),
      p_items:cart.map(item => ({
        product_id:item.product.id, quantity:item.quantity
      }))
    });
    if (error) {
      setOrderError(error.message);
      setOrdering(false);
      return;
    }
    setCart([]);
    setCartOpen(false);
    setCheckoutOpen(false);
    setCustomer({
      customer_name:'', phone:'', country:'Türkiye', city:'', district:'',
      neighborhood:'', address_title:'Ev', address:'', delivery_note:''
    });
const STORE_PHONE = '905435436897';
const STORE_ADDRESS = 'Mıhali Mah. Şıh Ahmet Cad. 29/C, Kilis, Türkiye';
const STORE_MAP = 'https://share.google/OwlTpiIHqTXmiBr8o';
const orderMessage = [
  `Merhaba, FATİH HAMMADİYE üzerinden sipariş oluşturdum.`,
  `Sipariş numaram: ${data}`,
  `Ad Soyad: ${customer.customer_name}`,
  `Telefon: ${customer.phone}`,
  `Toplam: ${cartTotal.toFixed(2)} TL`,
  `Ödeme: ${paymentMethod === 'cod' ? 'Kapıda ödeme' : 'WhatsApp PayLink talebi'}`
].join('\n');

const orderMessage = [
  `Merhaba, FATİH HAMMADİYE üzerinden sipariş oluşturdum.`,
  `Sipariş numaram: ${data}`,
  `Ad Soyad: ${customer.customer_name}`,
  `Telefon: ${customer.phone}`,
  `Toplam: ${cartTotal.toFixed(2)} TL`,
  `Ödeme: ${paymentMethod === 'cod' ? 'Kapıda ödeme' : 'WhatsApp PayLink talebi'}`
].join('\n');

setLastOrder({
  id: data,
  whatsappUrl: `https://wa.me/905435436897?text=${encodeURIComponent(orderMessage)}`
});

setCart([]);
setCartOpen(false);
setCheckoutOpen(false);
setCustomer({
  customer_name:'', phone:'', country:'Türkiye', city:'', district:'',
  neighborhood:'', address_title:'Ev', address:'', delivery_note:''
});
setNotice(`${t.orderReceived} Sipariş no: ${data}`);

setNotice(`${t.orderReceived} Sipariş no: ${data}`);
    await refresh();
    setOrdering(false);
  };

  const signIn = async e => {
    e.preventDefault();
    if (!supabase) return;
    setError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(t.loginError);
    else setPassword('');
  };

  const customerSignIn = async e => {
    e.preventDefault();
    if (!supabase || authBusy) return;
    setAuthBusy(true); setAuthError('');
    const { error } = await supabase.auth.signInWithPassword({
      email:authEmail.trim(), password:authPassword
    });
    if (error) setAuthError(t.authError);
    else {
      setAuthOpen(false); setAuthPassword('');
      setNotice(t.signInSuccess);
      if (cart.length) { setCartOpen(true); setCheckoutOpen(true); }
    }
    setAuthBusy(false);
  };

  const customerSignUp = async e => {
    e.preventDefault();
    if (!supabase || authBusy) return;
    setAuthError('');
    if (authPassword.length < 6) { setAuthError(t.passwordMin); return; }
    if (authPassword !== authConfirm) { setAuthError(t.passwordMismatch); return; }
    setAuthBusy(true);
    const { data, error } = await supabase.auth.signUp({
      email:authEmail.trim(),
      password:authPassword,
      options:{ data:{ full_name:authName.trim() } }
    });
    if (error) setAuthError(t.authError);
    else if (data.session) {
      setAuthOpen(false);
      setCustomer(current => ({ ...current, customer_name:authName.trim() }));
      setAuthPassword(''); setAuthConfirm('');
      setNotice(t.signupSuccess);
      if (cart.length) { setCartOpen(true); setCheckoutOpen(true); }
    } else {
      setAuthOpen(false);
      setNotice(t.signupSuccess);
    }
    setAuthBusy(false);
  };

  const signOut = async () => {
    if (supabase) await supabase.auth.signOut();
    setIsAdmin(false);
    setAuthOpen(false);
  };

  const startNew = () => {
    setEditing(null);
    setForm({
      name_tr:'', name_ar:'', description_tr:'', description_ar:'',
      price_try:'', price_usd:'', price_syp:'', stock:0, image_url:''
    });
    setImageFile(null);
  };

  const startEdit = p => {
    setEditing(p.id);
    setForm({
      ...p, price_try:p.price_try ?? '',
      price_usd:p.price_usd ?? '', price_syp:p.price_syp ?? ''
    });
    setImageFile(null);
  };

  const saveProduct = async e => {
    e.preventDefault();
    if (!supabase || !isAdmin) return;
    setSaving(true);
    setError('');
    let image_url = form.image_url;
    if (imageFile) {
      const safe = imageFile.name.toLowerCase().replace(/[^a-z0-9.-]/g, '-');
      const path = `${Date.now()}-${safe}`;
      const { error: uploadError } = await supabase.storage.from('product-images')
        .upload(path, imageFile, { upsert:false, contentType:imageFile.type });
      if (uploadError) {
        setError(uploadError.message); setSaving(false); return;
      }
      image_url = supabase.storage.from('product-images').getPublicUrl(path).data.publicUrl;
    }
    const payload = {
      name_tr:form.name_tr, name_ar:form.name_ar,
      description_tr:form.description_tr, description_ar:form.description_ar,
      price_try:Number(form.price_try) || 0,
      price_usd:Number(form.price_usd) || 0,
      price_syp:Number(form.price_syp) || 0,
      stock:Number(form.stock) || 0, image_url
    };
    const result = editing
      ? await supabase.from('products').update(payload).eq('id', editing)
      : await supabase.from('products').insert(payload);
    if (result.error) setError(result.error.message);
    else { setNotice(t.saved); startNew(); await refresh(); }
    setSaving(false);
  };

  const deleteProduct = async id => {
    if (!confirm(t.delete + '?')) return;
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) setError(error.message);
    else { setNotice(t.deleted); await refresh(); }
  };

  if (adminRoute) return (
    <div className="app adminRoute" dir={rtl ? 'rtl' : 'ltr'}>
      <header className="header"><div className="wrap nav">
        <a className="brand" href="/"><span className="brandmark"><PaintBucket size={25}/></span>
          <span><b>FATİH HAMMADİYE</b><small>YÖNETİM ALANI</small></span></a>
        <div className="navactions">
          <button className="lang" onClick={() => setLang(rtl ? 'tr' : 'ar')}>
            <Globe2 size={17}/>{rtl ? 'Türkçe' : 'العربية'}</button>
          <a className="outline" href="/">Mağazaya dön</a>
        </div>
      </div></header>
      <main className="adminPanel"><div className="wrap">
        <div className="adminTop"><div><span className="eyebrow">FATİH HAMMADİYE</span><h2>{t.adminPanel}</h2></div>
          {session && <button className="outline" onClick={signOut}><LogOut size={16}/>{t.signOut}</button>}
        </div>
        {!session ? (
          <form className="modal adminLogin" onSubmit={signIn}>
            <div className="modalIcon"><ShieldCheck/></div><h2>{t.login}</h2>
            <label>{t.email}<input type="email" required value={email} onChange={e => setEmail(e.target.value)}/></label>
            <label>{t.password}<input type="password" required value={password} onChange={e => setPassword(e.target.value)}/></label>
            {error && <p className="error">{error}</p>}
            <button className="primary full" type="submit">{t.signIn}</button>
          </form>
        ) : !isAdmin ? (
          <div className="empty"><ShieldCheck size={30}/><p>{t.adminOnly}</p>
            <button className="outline" onClick={signOut}>{t.signOut}</button></div>
        ) : <>
          <form className="adminForm" onSubmit={saveProduct}><h3>{editing ? t.edit : t.add}</h3>
            <div className="formGrid">
              <label>Türkçe {t.name}<input required value={form.name_tr || ''} onChange={e => setForm({ ...form, name_tr:e.target.value })}/></label>
              <label>العربية {t.name}<input value={form.name_ar || ''} onChange={e => setForm({ ...form, name_ar:e.target.value })}/></label>
              <label>Türkçe {t.desc}<textarea value={form.description_tr || ''} onChange={e => setForm({ ...form, description_tr:e.target.value })}/></label>
              <label>العربية {t.desc}<textarea value={form.description_ar || ''} onChange={e => setForm({ ...form, description_ar:e.target.value })}/></label>
              <label>{t.price}<input type="number" min="0" step="0.01" value={form.price_try} onChange={e => setForm({ ...form, price_try:e.target.value })}/></label>
              <label>USD<input type="number" min="0" step="0.01" value={form.price_usd} onChange={e => setForm({ ...form, price_usd:e.target.value })}/></label>
              <label>SYP<input type="number" min="0" step="1" value={form.price_syp} onChange={e => setForm({ ...form, price_syp:e.target.value })}/></label>
              <label>{t.stock}<input type="number" min="0" step="1" value={form.stock} onChange={e => setForm({ ...form, stock:e.target.value })}/></label>
              <label className="fileLabel">{t.image}<input type="file" accept="image/png,image/jpeg,image/webp" onChange={e => setImageFile(e.target.files?.[0] || null)}/></label>
            </div>
            {error && <p className="error">{error}</p>}
            <div className="formActions">
              <button className="primary" disabled={saving} type="submit"><Plus size={17}/>{saving ? '...' : t.save}</button>
              <button className="outline" type="button" onClick={startNew}>{t.cancel}</button>
            </div>
          </form>
          <section className="adminProductList"><h3>{t.all}</h3>
            {products.length === 0 ? <p>{t.empty}</p> : products.map(p => (
              <div className="adminProductRow" key={p.id}>
                <span>{rtl ? (p.name_ar || p.name_tr) : (p.name_tr || p.name_ar)}</span>
                <div>
                  <button className="outline" type="button" onClick={() => { startEdit(p); window.scrollTo({ top:0, behavior:'smooth' }); }}><Pencil size={15}/>{t.edit}</button>
                  <button className="outline danger" type="button" onClick={() => deleteProduct(p.id)}><Trash2 size={15}/>{t.delete}</button>
                </div>
              </div>
            ))}
          </section>
        </>}
      </div></main>
    </div>
  );

  return (
    <div className="app" dir={rtl ? 'rtl' : 'ltr'}>
      <div className="topline"><div className="wrap topinner">
        <span><MapPin size={14}/> Kilis, Türkiye</span><span>{t.welcome}</span>
      </div></div>
      <header className="header"><div className="wrap nav">
        <a className="brand" href="#home"><span className="brandmark"><PaintBucket size={25}/></span>
          <span><b>FATİH HAMMADİYE</b><small>BOYA & YAPI MALZEMELERİ</small></span></a>
        <nav><a href="#home">{t.home}</a><a href="#products">{t.products}</a>
          <a href="#categories">{t.categories}</a><a href="#contact">{t.contact}</a></nav>
        <div className="navactions">
          <label style={{display:'flex',alignItems:'center',gap:6,fontSize:12,fontWeight:600}}>
            <span>{t.currency}</span>
            <select aria-label={t.currency} value={currency} onChange={e => chooseCurrency(e.target.value)}
              style={{padding:'8px 9px',border:'1px solid #d9dee7',borderRadius:9,background:'#fff',maxWidth:125}}>
              <option value="TRY">TRY ₺</option><option value="USD">USD $</option><option value="SYP">SYP ل.س</option>
            </select>
          </label>
          <button className="outline" type="button" onClick={() => { setCheckoutOpen(false); setCartOpen(true); }}>
            <ShoppingBag size={17}/>{t.cart} ({cart.reduce((n, item) => n + item.quantity, 0)})</button>
          {session?.user ? <button className="outline" type="button" onClick={signOut}><LogOut size={16}/>{t.logoutAccount}</button>
            : <button className="outline" type="button" onClick={() => { setAuthMode('signin'); setAuthError(''); setAuthOpen(true); }}>{t.account}</button>}
          <button className="lang" onClick={() => setLang(rtl ? 'tr' : 'ar')}>
            <Globe2 size={17}/>{rtl ? 'Türkçe' : 'العربية'}</button>
        </div>
      </div></header>

      <main id="home">
        <section className="hero"><div className="wrap heroGrid">
          <div className="heroText"><div className="eyebrow"><span></span> FATİH HAMMADİYE</div>
            <h1>{t.hero}</h1><p>{t.sub}</p><a className="primary" href="#products">{t.explore}<ArrowRight size={18}/></a>
            <div className="heroFacts"><span><ShieldCheck size={17}/> Güvenilir ürünler</span><span><Package size={17}/> Yapı çözümleri</span></div>
          </div>
          <div className="heroArt"><div className="paintcan can1"></div><div className="paintcan can2"></div>
            <div className="paintcan can3"></div><div className="artlabel">FATİH<br/><strong>HAMMADİYE</strong><small>RENK KATAR</small></div><div className="sun"></div>
          </div>
        </div></section>

        <section className="wrap categories" id="categories">
          <div className="sectionhead"><div><span className="eyebrow">KOLEKSİYON</span><h2>{t.categories}</h2></div></div>
          <div className="categoryGrid">
            {(categories.length ? categories : [
              { name_tr:'İç Cephe Boyaları', name_ar:'دهانات داخلية' },
              { name_tr:'Dış Cephe Boyaları', name_ar:'دهانات خارجية' },
              { name_tr:'Boya Yardımcıları', name_ar:'مستلزمات الدهان' },
              { name_tr:'Yapı Malzemeleri', name_ar:'مواد البناء' }
            ]).map((c, i) => (
              <div className="categoryTile" key={c.id || i}>
                <div className="catIcon">{[<PaintBucket/>, <Package/>, <RefreshCw/>, <ShieldCheck/>][i % 4]}</div>
                <b>{rtl ? (c.name_ar || c.name_tr) : (c.name_tr || c.name_ar)}</b><span>{String(i + 1).padStart(2, '0')}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="productsSection" id="products"><div className="wrap">
          <div className="sectionhead productHead">
            <div><span className="eyebrow">MAĞAZAMIZ</span><h2>{t.all}</h2></div>
            <label className="search"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder={t.search}/></label>
          </div>
          {!isConfigured ? <div className="empty"><Package size={30}/><p>{t.noConfig}</p></div>
          : loading ? <div className="empty">{t.loading}</div>
          : filtered.length === 0 ? <div className="empty"><Package size={30}/><p>{t.empty}</p></div>
          : <div className="productGrid">
            {filtered.map(p => (
              <article className="productCard" key={p.id}>
                <div className="productImage">
                  {p.image_url ? <img src={p.image_url} alt={name(p)}/>
                    : <div className="placeholder"><PaintBucket size={42}/><span>FATİH HAMMADİYE</span></div>}
                </div>
                <div className="productInfo"><small>FATİH HAMMADİYE</small><h3>{name(p)}</h3>
                  <p>{desc(p) || ' '}</p>
                  <div className="productBottom"><strong>{formatMoney(getPrice(p))}</strong><span>{t.stock}: {p.stock ?? 0}</span></div>
                  <button className="primary full" type="button" disabled={Number(p.stock || 0) < 1}
                    onClick={() => addToCart(p)}>
                    <ShoppingBag size={17}/>{Number(p.stock || 0) < 1 ? t.outOfStock : t.addToCart}
                  </button>
                </div>
              </article>
            ))}
          </div>}
        </div></section>

        <section className="wrap" style={{padding:'45px 20px'}}>
  <div style={{
    background:'#f5f6f8',
    borderRadius:16,
    padding:24,
    maxWidth:650,
    margin:'auto'
  }}>
    <h2>{t.trackTitle}</h2>
    <p>{t.trackInfo}</p>

    <input
      type="text"
      value={trackingNumber}
      onChange={e => setTrackingNumber(e.target.value)}
      placeholder={t.trackPlaceholder}
      style={{
        width:'100%',
        padding:13,
        border:'1px solid #ddd',
        borderRadius:9,
        boxSizing:'border-box',
        marginBottom:12
      }}
    />

    <a
      className="primary"
      href={`https://wa.me/${STORE_PHONE}?text=${encodeURIComponent(
        (rtl ? 'مرحباً، أريد الاستفسار عن الطلب رقم: ' : 'Merhaba, şu siparişin durumunu öğrenmek istiyorum: ') + trackingNumber
      )}`}
      target="_blank"
      rel="noreferrer"
      style={{
        display:'inline-flex',
        textDecoration:'none',
        opacity:trackingNumber.trim() ? 1 : 0.5,
        pointerEvents:trackingNumber.trim() ? 'auto' : 'none'
      }}
    >
      {t.trackButton}
    </a>
  </div>
</section>
        <section className="contactBand" id="contact">
  <div className="wrap contactInner">
    <div>
      <span className="eyebrow">{t.aboutTitle}</span>
      <h2>FATİH HAMMADİYE</h2>
      <p>{t.aboutText}</p>
    </div>

    <div className="contactDetails">
      <span>
        <MapPin />
        {STORE_ADDRESS}
      </span>

      <span>
        <Phone />
        <a href="tel:+905435436897">+90 543 543 68 97</a>
      </span>

      <span>
        <a
          href={`https://wa.me/${STORE_PHONE}`}
          target="_blank"
          rel="noreferrer"
        >
          {t.whatsapp}
        </a>
      </span>

      <span>
        <a href={STORE_MAP} target="_blank" rel="noreferrer">
          {rtl ? 'افتح الموقع على الخريطة' : 'Google Haritalar’da Aç'}
        </a>
      </span>

      <h3>{t.workingHours}</h3>
      <span>{t.weekdays}</span>
      <span>{t.sunday}</span>
    </div>
  </div>
</section>
      </main>

      <footer><div className="wrap foot"><b>FATİH HAMMADİYE</b><span>© {new Date().getFullYear()} · {t.footer}</span></div></footer>

      {cartOpen && <div style={{
        position:'fixed', inset:0, zIndex:1000, background:'rgba(0,0,0,.55)',
        display:'flex', justifyContent:'center', alignItems:'center', padding:16
      }}>
        <section style={{
          background:'#fff', color:'#222', width:'100%', maxWidth:720,
          maxHeight:'92vh', overflowY:'auto', borderRadius:16, padding:22
        }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', gap:12 }}>
            <h2>{checkoutOpen ? t.checkout : t.cart}</h2>
            <button className="outline" type="button" onClick={() => { setCartOpen(false); setCheckoutOpen(false); }}>✕</button>
          </div>
          {cart.length === 0 ? <p>{t.emptyCart}</p> : !checkoutOpen ? <>
            {cart.map(item => <div key={item.product.id} style={{
              display:'flex', justifyContent:'space-between', alignItems:'center',
              gap:12, padding:'12px 0', borderBottom:'1px solid #eee'
            }}>
              <div>
                <b>{rtl ? (item.product.name_ar || item.product.name_tr) : (item.product.name_tr || item.product.name_ar)}</b>
                <p>{item.quantity} {t.pieces}</p>
                <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                  <button type="button" className="outline" onClick={() => changeQuantity(item.product.id, -1)}>−</button>
                  <span>{item.quantity}</span>
                  <button type="button" className="outline" disabled={item.quantity >= Number(item.product.stock || 0)}
                    onClick={() => changeQuantity(item.product.id, 1)}>+</button>
                  <button type="button" className="outline danger" onClick={() => removeFromCart(item.product.id)}>{t.remove}</button>
                </div>
              </div>
              <b>{formatMoney(getPrice(item.product) * item.quantity)}</b>
            </div>)}
            <h3>{t.total}: {formatMoney(cartTotal)}</h3>
            <div style={{ display:'flex', gap:10, flexWrap:'wrap', marginTop:16 }}>
              <button className="outline" type="button" onClick={() => setCartOpen(false)}>{t.continueShopping}</button>
              <button className="primary" type="button" onClick={() => {
                if (!session?.user) { setAuthMode('signup'); setAuthError(t.accountRequired); setAuthOpen(true); }
                else setCheckoutOpen(true);
              }}>{t.checkout}</button>
            </div>
          </> : <>
            <div style={{display:'grid',gridTemplateColumns:'1fr',gap:18,marginTop:8}}>
<div style={{
  border:'1px solid #e8ebef',
  borderRadius:14,
  padding:16
}}>
  <b style={{fontSize:17}}>{t.paymentTitle}</b>

  <label style={{display:'flex',gap:10,alignItems:'center',marginTop:14}}>
    <input
      type="radio"
      name="payment"
      checked={paymentMethod === 'cod'}
      onChange={() => setPaymentMethod('cod')}
    />
    {t.cashPayment}
  </label>

  <label style={{display:'flex',gap:10,alignItems:'center',marginTop:12}}>
    <input
      type="radio"
      name="payment"
      checked={paymentMethod === 'paylink'}
      onChange={() => setPaymentMethod('paylink')}
    />
    {t.paylinkPayment}
  </label>

  <label style={{
    display:'flex',
    gap:10,
    alignItems:'center',
    marginTop:12,
    opacity:0.55
  }}>
    <input type="radio" disabled />
    <span>
      {t.onlinePayment}
      <small style={{display:'block'}}>{t.comingSoon}</small>
    </span>
  </label>
</div>
              <div style={{background:'#f7f8fa',border:'1px solid #e8ebef',borderRadius:14,padding:16}}>
                <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:8}}>
                  <span style={{width:30,height:30,borderRadius:50,background:'#202b3c',color:'#fff',display:'grid',placeItems:'center',fontWeight:700}}>1</span>
                  <div><b style={{fontSize:17}}>{t.deliveryInfo}</b><div style={{fontSize:12,color:'#687385'}}>{t.deliverySubtitle}</div></div>
                </div>
                <form id="checkout-form" onSubmit={submitOrder}>
                  <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(210px,1fr))',gap:12}}>
                    <label style={{display:'grid',gap:6,fontSize:13,fontWeight:600}}>{t.fullName}
                      <input required autoComplete="name" value={customer.customer_name}
                        onChange={e => setCustomer({ ...customer, customer_name:e.target.value })}
                        placeholder="Teslim alacak kişinin adı soyadı"
                        style={{width:'100%',boxSizing:'border-box',padding:12,border:'1px solid #d9dee7',borderRadius:9}}/>
                    </label>
                    <label style={{display:'grid',gap:6,fontSize:13,fontWeight:600}}>{t.phoneLabel}
                      <input required type="tel" autoComplete="tel" value={customer.phone}
                        onChange={e => setCustomer({ ...customer, phone:e.target.value })}
                        placeholder="05XX XXX XX XX"
                        style={{width:'100%',boxSizing:'border-box',padding:12,border:'1px solid #d9dee7',borderRadius:9}}/>
                    </label>
                    <label style={{display:'grid',gap:6,fontSize:13,fontWeight:600}}>{t.countryLabel}
                      <select required value={customer.country}
                        onChange={e => setCustomer({ ...customer, country:e.target.value })}
                        style={{width:'100%',boxSizing:'border-box',padding:12,border:'1px solid #d9dee7',borderRadius:9,background:'#fff'}}>
                        <option value="Türkiye">{rtl ? 'تركيا' : 'Türkiye'}</option><option value="Suriye">{rtl ? 'سوريا' : 'Suriye'}</option><option value="Diğer">{t.other}</option>
                      </select>
                    </label>
                    <label style={{display:'grid',gap:6,fontSize:13,fontWeight:600}}>{t.cityLabel}
                      <input required autoComplete="address-level1" value={customer.city}
                        onChange={e => setCustomer({ ...customer, city:e.target.value })}
                        placeholder="Şehir"
                        style={{width:'100%',boxSizing:'border-box',padding:12,border:'1px solid #d9dee7',borderRadius:9}}/>
                    </label>
                    <label style={{display:'grid',gap:6,fontSize:13,fontWeight:600}}>{t.districtLabel}
                      <input required autoComplete="address-level2" value={customer.district}
                        onChange={e => setCustomer({ ...customer, district:e.target.value })}
                        placeholder="İlçe"
                        style={{width:'100%',boxSizing:'border-box',padding:12,border:'1px solid #d9dee7',borderRadius:9}}/>
                    </label>
                    <label style={{display:'grid',gap:6,fontSize:13,fontWeight:600}}>{t.neighborhoodLabel}
                      <input required value={customer.neighborhood}
                        onChange={e => setCustomer({ ...customer, neighborhood:e.target.value })}
                        placeholder="Mahalle"
                        style={{width:'100%',boxSizing:'border-box',padding:12,border:'1px solid #d9dee7',borderRadius:9}}/>
                    </label>
                    <label style={{display:'grid',gap:6,fontSize:13,fontWeight:600}}>{t.addressTitle}
                      <select value={customer.address_title}
                        onChange={e => setCustomer({ ...customer, address_title:e.target.value })}
                        style={{width:'100%',boxSizing:'border-box',padding:12,border:'1px solid #d9dee7',borderRadius:9,background:'#fff'}}>
                        <option>{t.home}</option><option>{t.work}</option><option>{t.other}</option>
                      </select>
                    </label>
                  </div>
                  <label style={{display:'grid',gap:6,fontSize:13,fontWeight:600,marginTop:12}}>{t.streetAddress}
                    <textarea required rows={3} autoComplete="street-address" value={customer.address}
                      onChange={e => setCustomer({ ...customer, address:e.target.value })}
                      placeholder={t.addressPlaceholder}
                      style={{width:'100%',boxSizing:'border-box',padding:12,border:'1px solid #d9dee7',borderRadius:9,resize:'vertical'}}/>
                  </label>
                  <label style={{display:'grid',gap:6,fontSize:13,fontWeight:600,marginTop:12}}>{t.deliveryNote} <span style={{fontWeight:400,color:'#788394'}}>({t.optional})</span>
                    <textarea rows={2} value={customer.delivery_note}
                      onChange={e => setCustomer({ ...customer, delivery_note:e.target.value })}
                      placeholder={t.deliveryNotePlaceholder}
                      style={{width:'100%',boxSizing:'border-box',padding:12,border:'1px solid #d9dee7',borderRadius:9,resize:'vertical'}}/>
                  </label>
                </form>
              </div>
              <div style={{border:'1px solid #e8ebef',borderRadius:14,padding:16}}>
                <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:12}}>
                  <span style={{width:30,height:30,borderRadius:50,background:'#202b3c',color:'#fff',display:'grid',placeItems:'center',fontWeight:700}}>2</span>
                  <b style={{fontSize:17}}>{t.orderSummary}</b>
                </div>
                {cart.map(item => <div key={item.product.id} style={{display:'flex',justifyContent:'space-between',gap:12,padding:'9px 0',borderBottom:'1px solid #edf0f3',fontSize:14}}>
                  <span>{rtl ? (item.product.name_ar || item.product.name_tr) : (item.product.name_tr || item.product.name_ar)} <span style={{color:'#77808d'}}>× {item.quantity} {t.pieces}</span></span>
                  <b style={{whiteSpace:'nowrap'}}>{formatMoney(getPrice(item.product) * item.quantity)}</b>
                </div>)}
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',paddingTop:14,fontSize:17}}>
                  <b>{t.total}</b><b style={{fontSize:21}}>{formatMoney(cartTotal)}</b>
                </div>
                <p style={{fontSize:12,color:'#77808d',marginBottom:0}}>{t.deliveryFeeNote}</p>
              </div>
              {orderError && <p className="error">{orderError}</p>}
              <div style={{display:'flex',gap:10,flexWrap:'wrap',justifyContent:'space-between'}}>
                <button className="outline" type="button" onClick={() => setCheckoutOpen(false)}>{t.backToCart}</button>
                <button className="primary" type="submit" form="checkout-form" disabled={ordering}>
                  {ordering ? t.creatingOrder : t.confirmOrder}
                </button>
              </div>
              <p style={{fontSize:11,color:'#77808d',margin:0}}>{t.orderDisclaimer}</p>
            </div>
          </>}
        </section>
      </div>}
      {authOpen && <div style={{position:'fixed',inset:0,zIndex:1200,background:'rgba(0,0,0,.58)',display:'flex',justifyContent:'center',alignItems:'center',padding:16}}>
        <section style={{background:'#fff',color:'#202733',width:'100%',maxWidth:460,maxHeight:'92vh',overflowY:'auto',borderRadius:18,padding:24,boxShadow:'0 24px 80px rgba(0,0,0,.22)'}} dir={rtl ? 'rtl' : 'ltr'}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12}}>
            <div><small style={{color:'#7b8492',fontWeight:700}}>FATİH HAMMADİYE</small><h2 style={{margin:'5px 0 0'}}>{authMode === 'signup' ? t.createAccount : t.signInAccount}</h2></div>
            <button className="outline" type="button" onClick={() => setAuthOpen(false)}>✕</button>
          </div>
          <div style={{display:'flex',gap:8,margin:'20px 0'}}>
            <button type="button" className={authMode === 'signup' ? 'primary' : 'outline'} onClick={() => {setAuthMode('signup');setAuthError('');}}>{t.register}</button>
            <button type="button" className={authMode === 'signin' ? 'primary' : 'outline'} onClick={() => {setAuthMode('signin');setAuthError('');}}>{t.signInAccount}</button>
          </div>
          <form onSubmit={authMode === 'signup' ? customerSignUp : customerSignIn} style={{display:'grid',gap:12}}>
            {authMode === 'signup' && <label style={{display:'grid',gap:6,fontWeight:600,fontSize:13}}>{t.fullName}
              <input required autoComplete="name" value={authName} onChange={e => setAuthName(e.target.value)} style={{padding:12,border:'1px solid #d9dee7',borderRadius:9}}/>
            </label>}
            <label style={{display:'grid',gap:6,fontWeight:600,fontSize:13}}>{t.email}
              <input required type="email" autoComplete="email" value={authEmail} onChange={e => setAuthEmail(e.target.value)} style={{padding:12,border:'1px solid #d9dee7',borderRadius:9}}/>
            </label>
            <label style={{display:'grid',gap:6,fontWeight:600,fontSize:13}}>{t.password}
              <input required type="password" minLength={6} autoComplete={authMode === 'signup' ? 'new-password' : 'current-password'} value={authPassword} onChange={e => setAuthPassword(e.target.value)} style={{padding:12,border:'1px solid #d9dee7',borderRadius:9}}/>
            </label>
            {authMode === 'signup' && <label style={{display:'grid',gap:6,fontWeight:600,fontSize:13}}>{t.confirmPassword}
              <input required type="password" minLength={6} autoComplete="new-password" value={authConfirm} onChange={e => setAuthConfirm(e.target.value)} style={{padding:12,border:'1px solid #d9dee7',borderRadius:9}}/>
            </label>}
            {authError && <p className="error" style={{margin:0}}>{authError}</p>}
            <button className="primary full" type="submit" disabled={authBusy}>{authBusy ? '...' : authMode === 'signup' ? t.createAccount : t.signInAccount}</button>
          </form>
          <p style={{fontSize:13,color:'#657184',marginBottom:0}}>{authMode === 'signup' ? t.haveAccount : t.noAccount}
            {' '}<button type="button" className="lang" onClick={() => {setAuthMode(authMode === 'signup' ? 'signin' : 'signup');setAuthError('');}}>{authMode === 'signup' ? t.signInAccount : t.register}</button>
          </p>
        </section>
      </div>}
      {lastOrder && (
  <div style={{marginTop:20}}>
    <p>
      {t.orderReceived} #{lastOrder.id}
    </p>

    <a
      className="primary"
      href={lastOrder.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      style={{display:'inline-flex',textDecoration:'none'}}
    >
      {t.orderWhatsapp}
    </a>
  </div>
)}
      {notice && <button className="toast" onClick={() => setNotice('')}>{notice} ×</button>}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App/>);
