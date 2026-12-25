import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  ShoppingCart,
  Truck,
  UserRound,
  X,
} from 'lucide-react'
import './App.css'

const products = [
  { id: 1, name: 'شمعة خشبية فاخرة', category: 'ديكور', price: 8500, oldPrice: 12000, badge: 'الأكثر مبيعاً', image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85' },
  { id: 2, name: 'طقم هدايا فخم', category: 'أطقم هدايا', price: 18500, badge: 'جديد', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=85' },
  { id: 3, name: 'فازة سيراميك', category: 'ديكور', price: 10500, image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=85' },
  { id: 4, name: 'مبخرة عمانية', category: 'عطور وعود', price: 14500, image: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=900&q=85' },
  { id: 5, name: 'سلة هدايا موسمية', category: 'أطقم هدايا', price: 22000, badge: 'عرض خاص', image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=900&q=85' },
  { id: 6, name: 'كوب سيراميك مطبوع', category: 'هدايا شخصية', price: 6500, image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=85' },
]

const categories = [
  { name: 'كل الهدايا', icon: '🎁' },
  { name: 'أطقم هدايا', icon: '🧺' },
  { name: 'ديكور', icon: '🪔' },
  { name: 'عطور وعود', icon: '🌸' },
  { name: 'هدايا شخصية', icon: '✨' },
]

function formatPrice(price) {
  return `${price.toLocaleString('ar-YE')} ر.ي`
}

function App() {
  const [activeCategory, setActiveCategory] = useState('كل الهدايا')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [favorites, setFavorites] = useState([])
  const [search, setSearch] = useState('')

  const filteredProducts = useMemo(() => products.filter((product) => {
    const categoryMatch = activeCategory === 'كل الهدايا' || product.category === activeCategory
    const searchMatch = !search || product.name.includes(search)
    return categoryMatch && searchMatch
  }), [activeCategory, search])

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  function addToCart(product) {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id)
      if (existing) return current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      return [...current, { ...product, quantity: 1 }]
    })
  }

  function changeQuantity(id, amount) {
    setCart((current) => current
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
      .filter((item) => item.quantity > 0))
  }

  function toggleFavorite(id) {
    setFavorites((current) => current.includes(id) ? current.filter((favoriteId) => favoriteId !== id) : [...current, id])
  }

  return (
    <div className="app" dir="rtl">
      <div className="announcement">
        <span>توصيل مجاني للطلبات فوق 25,000 ر.ي</span>
        <span className="announcement-divider">•</span>
        <span>الدفع عند الاستلام متاح</span>
      </div>

      <header className="header">
        <button className="icon-button mobile-menu" onClick={() => setMenuOpen(true)} aria-label="القائمة"><Menu size={22} /></button>
        <a className="brand" href="#" aria-label="متجر تسهيل">
          <span className="brand-mark">ت</span>
          <span className="brand-copy"><strong>متجر تسهيل</strong><small>هدية تستحقها اللحظة</small></span>
        </a>
        <nav className="nav">
          <a className="active" href="#">الرئيسية</a><a href="#products">الهدايا</a><a href="#categories">التصنيفات</a><a href="#about">من نحن</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="البحث"><Search size={20} /></button>
          <button className="icon-button" aria-label="الحساب"><UserRound size={20} /></button>
          <button className="cart-button" onClick={() => setCartOpen(true)} aria-label="سلة التسوق">
            <ShoppingBag size={20} />{cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-overlay" onClick={() => setMenuOpen(false)}>
          <aside className="mobile-menu-panel" onClick={(event) => event.stopPropagation()}>
            <div className="drawer-heading"><strong>القائمة</strong><button className="icon-button" onClick={() => setMenuOpen(false)}><X size={20} /></button></div>
            <a href="#">الرئيسية</a><a href="#products">الهدايا</a><a href="#categories">التصنيفات</a><a href="#about">من نحن</a>
          </aside>
        </div>
      )}

      <main>
        <section className="hero">
          <div className="hero-pattern" />
          <div className="hero-content">
            <span className="eyebrow">إهداء يليق باللحظة</span>
            <h1>اجعل هديتك<br /><em>تبقى في القلب</em></h1>
            <p>اختيارات هادئة ومميزة، مختارة بعناية لتقول ما لا تقوله الكلمات.</p>
            <a className="primary-button" href="#products">تسوق الآن <ArrowLeft size={18} /></a>
          </div>
          <div className="hero-image-wrap">
            <div className="hero-image"><img src="https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=1000&q=90" alt="هدية أنيقة مغلفة" /></div>
            <div className="hero-note"><span>هدية مختارة بحب</span><strong>من قلب اليمن</strong></div>
          </div>
        </section>

        <section className="trust-strip">
          <div><Truck size={22} /><span><strong>توصيل لجميع المحافظات</strong><small>خدمة موثوقة وسريعة</small></span></div>
          <div><ShoppingBag size={22} /><span><strong>الدفع عند الاستلام</strong><small>ادفع بسهولة عند وصول طلبك</small></span></div>
          <div><Heart size={22} /><span><strong>مختارات بعناية</strong><small>منتجات تصلح لكل المناسبات</small></span></div>
        </section>

        <section className="categories-section" id="categories">
          <div className="section-heading"><div><span className="section-kicker">تصفح حسب المناسبة</span><h2>تصنيفات الهدايا</h2></div><a href="#products">عرض الكل <ArrowLeft size={16} /></a></div>
          <div className="categories-grid">
            {categories.map((category) => (
              <button key={category.name} className={`category-card ${activeCategory === category.name ? 'selected' : ''}`} onClick={() => setActiveCategory(category.name)}>
                <span className="category-icon">{category.icon}</span><strong>{category.name}</strong>
              </button>
            ))}
          </div>
        </section>

        <section className="products-section" id="products">
          <div className="section-heading">
            <div><span className="section-kicker">اختياراتنا لك</span><h2>الأكثر حباً</h2></div>
            <div className="search-box"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="ابحث عن هدية..." aria-label="ابحث عن هدية" /></div>
          </div>
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  {product.badge && <span className="badge">{product.badge}</span>}
                  <button className={`favorite ${favorites.includes(product.id) ? 'liked' : ''}`} onClick={() => toggleFavorite(product.id)} aria-label="إضافة للمفضلة"><Heart size={19} fill={favorites.includes(product.id) ? 'currentColor' : 'none'} /></button>
                  <img src={product.image} alt={product.name} />
                  <button className="quick-add" onClick={() => addToCart(product)}><ShoppingCart size={17} />أضف للسلة</button>
                </div>
                <div className="product-info"><span>{product.category}</span><h3>{product.name}</h3><div className="price-row"><strong>{formatPrice(product.price)}</strong>{product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}</div></div>
              </article>
            ))}
          </div>
          {filteredProducts.length === 0 && <div className="empty-products">لا توجد هدايا مطابقة لبحثك.</div>}
        </section>

        <section className="about-banner" id="about">
          <div><span className="section-kicker">عن متجر تسهيل</span><h2>كل هدية لها قصة، ونحن نساعدك تحكيها</h2><p>نختار لك الهدايا التي تنقل المشاعر بذكاء وأناقة، بخدمة تليق بمناسباتك.</p></div>
          <a className="outline-button" href="#products">اكتشف المجموعة <ArrowLeft size={17} /></a>
        </section>
      </main>

      <footer className="footer">
        <div className="brand footer-brand"><span className="brand-mark">ت</span><span className="brand-copy"><strong>متجر تسهيل</strong><small>هدية تستحقها اللحظة</small></span></div>
        <p>© 2026 متجر تسهيل. جميع الحقوق محفوظة.</p>
      </footer>

      {cartOpen && (
        <div className="cart-overlay" onClick={() => setCartOpen(false)}>
          <aside className="cart-drawer" onClick={(event) => event.stopPropagation()}>
            <div className="drawer-heading"><strong>سلة التسوق ({cartCount})</strong><button className="icon-button" onClick={() => setCartOpen(false)}><X size={20} /></button></div>
            {cart.length === 0 ? (
              <div className="empty-cart"><ShoppingBag size={42} /><h3>السلة فارغة</h3><p>أضف بعض الهدايا الجميلة إلى سلتك.</p></div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <img src={item.image} alt={item.name} />
                      <div className="cart-item-info"><strong>{item.name}</strong><span>{formatPrice(item.price)}</span><div className="quantity"><button onClick={() => changeQuantity(item.id, -1)}>−</button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id, 1)}>+</button></div></div>
                    </div>
                  ))}
                </div>
                <div className="cart-summary"><div><span>المجموع</span><strong>{formatPrice(cartTotal)}</strong></div><button className="checkout-button">إتمام الطلب — الدفع عند الاستلام</button></div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  )
}

export default App
