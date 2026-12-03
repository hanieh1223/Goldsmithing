import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Search, ShoppingBag, Heart, Menu, X, Instagram, MapPin, Phone, Mail, ChevronDown, Plus, Minus, Trash2, UserRound, Gem, Truck, ShieldCheck, Sparkles } from "lucide-react";
import { products as sampleProducts, categories, money } from "./data/products";
import { api } from "./services/api";

const aboutText = "جواهرات روژین مفتخریم که از سال ۱۳۸۸ در عرصه طراحی و تولید طلا و جواهر فعال بوده و به صورت پخش عمده بین بنکداران و مغازه‌داران تهران و شهرستان فعالیت داشتیم. در سال ۱۳۹۴ تصمیم گرفتیم با حذف واسطه و ارتباط مستقیم بین تولیدکننده و مصرف‌کننده، تولیدات خود را با قیمت مناسب به دست مصرف‌کننده برسانیم. در سال ۱۳۹۷ موفق به دریافت گواهینامه تأیید کیفیت ISO 9001 از کشور آلمان شدیم. با کسب جواز تولید سالیانه مصنوعات زینتی از طلا و با برند ثبت‌شده روژین آریا، تلاش می‌کنیم تنوع مدل، کیفیت بالا و قیمت مناسب را در کنار هم ارائه کنیم.";

function getRoute() {
  const hash = window.location.hash.replace(/^#\/?/, "");
  return hash || "home";
}
function Header({ count, navigate }) {
  const [open, setOpen] = useState(false);
  const links = [["خانه","home"],["فروشگاه","shop"],["وبلاگ","blog"],["درباره ما","about"],["تماس با ما","contact"]];
  return <header className="site-header"><div className="header-inner">
    <button className="mobile-toggle icon-btn" onClick={() => setOpen(!open)} aria-label="باز کردن منو">{open ? <X/> : <Menu/>}</button>
    <nav className={open ? "main-nav is-open" : "main-nav"}>{links.map(([label,path]) => <a key={path} href={"#"+path} onClick={() => {navigate(path);setOpen(false)}}>{label}</a>)}</nav>
    <a className="brand" href="#home" onClick={() => navigate("home")}><span className="brand-mark"><Gem size={23}/></span><span>روژین<small>جواهرات ماندگار</small></span></a>
    <div className="header-actions">
      <a className="icon-btn" href="#login" aria-label="حساب کاربری"><UserRound/></a>
      <a className="icon-btn bag-button" href="#cart" aria-label="سبد خرید"><ShoppingBag/>{count > 0 && <b>{count}</b>}</a>
    </div>
  </div></header>;
}
function Footer({navigate}) {
  return <footer className="footer"><div className="footer-main">
    <div className="footer-brand"><div className="brand footer-logo"><span className="brand-mark"><Gem/></span><span>روژین<small>جواهرات ماندگار</small></span></div><p>زیبایی در جزئیات است؛ انتخابی ظریف برای لحظه‌هایی که ماندگار می‌شوند.</p></div>
    <div><h4>دسترسی سریع</h4><a href="#shop">فروشگاه</a><a href="#about">درباره ما</a><a href="#blog">وبلاگ</a><a href="#contact">تماس با ما</a></div>
    <div><h4>ارتباط با روژین</h4><p><MapPin size={16}/> بازار بزرگ، خیابان ناصر خسرو، پاساژ نگین ناصر خسرو، طبقه زیرهمکف، پلاک ۱۲</p><p><Phone size={16}/> ۰۲۱-۵۵۵۵۵۵۵۵</p><p><Mail size={16}/> info@rozhin-jewelry.ir</p></div>
  </div><div className="footer-bottom"><span>© تمامی حقوق برای جواهرات روژین محفوظ است.</span><span>ساخته‌شده با ظرافت و دقت</span></div></footer>;
}
function ProductCard({product,onAdd,onFavorite,favorites}) {
  return <article className="product-card"><a className="product-image" href={"#product/"+product.id}><img src={product.image} alt={product.title} onError={e=>e.currentTarget.src="/images/mahsol.jpg"}/>{product.badge && <span className="product-badge">{product.badge}</span>}</a>
    <button className={"favorite-btn "+(favorites.includes(product.id)?"selected":"")} onClick={()=>onFavorite(product.id)} aria-label="افزودن به علاقه‌مندی‌ها"><Heart size={18}/></button>
    <div className="product-info"><a href={"#product/"+product.id} className="product-title">{product.title}</a><strong>{money(product.price)}</strong><button className="add-button" onClick={()=>onAdd(product)}>افزودن به سبد <ShoppingBag size={15}/></button></div>
  </article>;
}
function SectionHeading({eyebrow,title,link,href="#shop"}) { return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{link && <a className="text-link" href={href}>{link}<ArrowLeft size={17}/></a>}</div>; }
function Home({onAdd,onFavorite,favorites,products}) {
 const [slide,setSlide]=useState(0);
 const slides=["/images/stilshow3.jpg","/images/stilsow1.jpg","/images/stilshow2.jpg"];
 useEffect(()=>{const id=setInterval(()=>setSlide(s=>(s+1)%slides.length),5500);return()=>clearInterval(id)},[]);
 return <><section className="hero"><img src={slides[slide]} alt="مجموعه جواهرات روژین" onError={e=>e.currentTarget.style.display="none"}/><div className="hero-shade"/><div className="hero-copy"><span>زیبایی، در جزئیات</span><h1>درخشش تو، امضای توست</h1><p>جواهراتی برای لحظه‌هایی که قرار است همیشه به خاطر بمانند.</p><a className="gold-button" href="#shop">مشاهده مجموعه <ArrowLeft size={17}/></a></div><div className="hero-controls"><button onClick={()=>setSlide((slide+2)%3)} aria-label="اسلاید قبلی"><ArrowRight/></button><span>۰{slide+1} <i>/ ۰۳</i></span><button onClick={()=>setSlide((slide+1)%3)} aria-label="اسلاید بعدی"><ArrowLeft/></button></div></section>
 <section className="category-section page-container"><SectionHeading eyebrow="مجموعه‌های روژین" title="در جست‌وجوی درخشش خودت" /><div className="category-grid">{categories.map((c,i)=><a href={"#shop?category="+encodeURIComponent(c.title)} className="category-card" key={c.title}><img src={c.image} alt={c.title} onError={e=>e.currentTarget.src="/images/mahsol.jpg"}/><span>{c.title}<ArrowLeft size={16}/></span></a>)}</div></section>
 <section className="featured-section"><div className="page-container"><SectionHeading eyebrow="انتخاب‌های محبوب" title="پیشنهادات ویژه" link="مشاهده همه محصولات"/><div className="product-grid">{products.slice(0,4).map(p=><ProductCard key={p.id} product={p} onAdd={onAdd} onFavorite={onFavorite} favorites={favorites}/>)}</div></div></section>
 <section className="story-band"><div className="story-image"><img src="/images/sefaresh.jpg" alt="طراحی اختصاصی جواهرات" onError={e=>e.currentTarget.src="/images/mahsol.jpg"}/></div><div className="story-copy"><span className="eyebrow">ساخته‌شده برای شما</span><h2>جواهری به ظرافت سلیقه شما</h2><p>اگر طرحی در ذهن دارید، همراه شما هستیم تا آن را به زیورآلاتی ماندگار تبدیل کنیم.</p><a className="outline-button" href="#contact">ثبت سفارش اختصاصی <ArrowLeft size={16}/></a></div></section>
 <section className="benefits page-container"><div><Gem/><h3>طراحی و ساخت اختصاصی</h3><p>تبدیل ایده‌های شما به جواهر</p></div><div><ShieldCheck/><h3>کیفیت و اصالت</h3><p>توجه به کیفیت در تمام جزئیات</p></div><div><Truck/><h3>ارسال به سراسر کشور</h3><p>ارسال سفارش به تمام نقاط ایران</p></div></section>
 <section className="blog-section page-container"><SectionHeading eyebrow="مجله روژین" title="اخبار و مقالات" link="مطالعه همه مطالب" href="#blog"/><div className="article-grid"><article><img src="/images/articles1.jpg" alt="راهنمای خرید جواهرات"/><span>راهنمای خرید</span><h3>۴ نکته که هنگام خرید جواهرات باید بدانید</h3><p>برای انتخاب جواهر مناسب، بهتر است پیش از خرید به چند نکته مهم توجه کنید.</p><a href="#blog">ادامه مطلب <ArrowLeft size={15}/></a></article><article><img src="/images/articles2.jpg" alt="دستبند دوستی"/><span>سبک زندگی</span><h3>دستبند دوستی برای دوستان دور و نزدیک</h3><p>زیورآلات گاهی حامل خاطره‌ها و معناهایی فراتر از زیبایی هستند.</p><a href="#blog">ادامه مطلب <ArrowLeft size={15}/></a></article></div></section>
 </>;
}
function Shop({onAdd,onFavorite,favorites,products}) {
 const [category,setCategory]=useState("همه"); const [query,setQuery]=useState("");
 const shown=useMemo(()=>products.filter(p=>(category==="همه"||p.category===category)&&p.title.includes(query)),[category,query]);
 return <main className="page-container inner-page"><div className="page-intro"><span className="eyebrow">مجموعه جواهرات</span><h1>فروشگاه روژین</h1><p>قطعه‌ای ظریف برای درخشش هر روز شما</p></div><div className="shop-toolbar"><div className="filters">{["همه","انگشتر","نیم ست","دستبند","حلقه","گوشواره"].map(c=><button className={category===c?"active":""} key={c} onClick={()=>setCategory(c)}>{c}</button>)}</div><label className="search-field"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="جست‌وجوی محصول..."/></label></div><p className="result-count">{shown.length} محصول</p><div className="product-grid">{shown.map(p=><ProductCard key={p.id} product={p} onAdd={onAdd} onFavorite={onFavorite} favorites={favorites}/>)}</div>{!shown.length&&<div className="empty-state">محصولی با این مشخصات پیدا نشد.</div>}</main>;
}
function ProductDetail({id,onAdd}) {
 const product=products.find(p=>p.id===Number(id)); if(!product)return <div className="empty-state">محصول موردنظر پیدا نشد.</div>;
 return <main className="page-container inner-page product-detail"><div className="detail-image"><img src={product.image} alt={product.title}/></div><div className="detail-copy"><span className="eyebrow">{product.category}</span><h1>{product.title}</h1><strong className="detail-price">{money(product.price)}</strong><p>{product.description}</p><ul><li>طراحی ظریف و پرداخت دقیق</li><li>امکان هماهنگی برای سفارش اختصاصی</li><li>برای اطلاع از موجودی و قیمت روز تماس بگیرید</li></ul><button className="gold-button" onClick={()=>onAdd(product)}>افزودن به سبد خرید <ShoppingBag size={17}/></button><p className="muted-note">قیمت‌ها و موجودی ممکن است با توجه به نوسانات بازار تغییر کنند.</p></div></main>;
}
function About(){return <main className="page-container inner-page about-page"><div className="page-intro"><span className="eyebrow">داستان ما</span><h1>درباره جواهرات روژین</h1><p>زیبایی، کیفیت و اعتماد از سال ۱۳۸۸</p></div><div className="about-layout"><img src="/images/darbare.jpg" alt="جواهرات روژین" onError={e=>e.currentTarget.src="/images/mahsol.jpg"}/><div><h2>روایت روژین</h2><p>{aboutText}</p><p>از اینکه با همراهی، نظرات و پیشنهادهای خود ما را در این مسیر یاری می‌کنید، صمیمانه سپاسگزاریم.</p></div></div></main>}
function Contact(){const [sent,setSent]=useState(false);return <main className="page-container inner-page"><div className="page-intro"><span className="eyebrow">در کنار شما هستیم</span><h1>تماس با ما</h1><p>برای مشاوره خرید و سفارش اختصاصی با ما در ارتباط باشید.</p></div><div className="contact-layout"><div className="contact-info"><div><MapPin/><section><h3>نشانی</h3><p>بازار بزرگ، خیابان ناصر خسرو، پاساژ نگین ناصر خسرو، طبقه زیرهمکف، پلاک ۱۲</p></section></div><div><Phone/><section><h3>تلفن تماس</h3><p>۰۲۱-۵۵۵۵۵۵۵۵</p></section></div><div><Mail/><section><h3>ایمیل</h3><p>info@rozhin-jewelry.ir</p></section></div></div><form className="contact-form" onSubmit={async e=>{e.preventDefault();const formElement=e.currentTarget;const form=new FormData(formElement);try{await api.sendContact({fullName:form.get("fullName"),phone:form.get("phone"),message:form.get("message")});setSent(true);formElement.reset();}catch(error){setSent(false);alert(error.message+" (برای ثبت پیام، API و MySQL باید اجرا باشند.)");}}}><h2>پیام خود را بنویسید</h2><label>نام و نام خانوادگی<input name="fullName" required placeholder="نام شما"/></label><label>شماره تماس<input name="phone" required type="tel" placeholder="۰۹۱۲۱۲۳۴۵۶۷"/></label><label>پیام شما<textarea name="message" required rows="5" placeholder="چطور می‌توانیم کمک‌تان کنیم؟"/></label><button className="gold-button">ارسال پیام</button>{sent&&<p className="success-message">پیام شما با موفقیت در سامانه ثبت شد.</p>}</form></div></main>}
function Auth(){const [mode,setMode]=useState("login");const [done,setDone]=useState(false);return <main className="auth-page"><form className="auth-card" onSubmit={e=>{e.preventDefault();setDone(true)}}><span className="eyebrow">خوش آمدید</span><h1>{mode==="login"?"ورود به حساب کاربری":"ایجاد حساب کاربری"}</h1><p>برای تجربه بهتر خرید در روژین همراه ما باشید.</p>{mode==="register"&&<><label>نام و نام خانوادگی<input required placeholder="نام شما"/></label><label>کد ملی<input required inputMode="numeric" placeholder="کد ملی"/></label></>}<label>شماره موبایل<input required type="tel" placeholder="09xxxxxxxxx"/></label><label>رمز عبور<input required type="password" minLength="6" placeholder="رمز عبور"/></label><button className="gold-button">{mode==="login"?"ورود":"ثبت‌نام"}</button>{done&&<p className="success-message">این فرم نمایشی است؛ برای احراز هویت واقعی باید API پیاده‌سازی شود.</p>}<button type="button" className="switch-auth" onClick={()=>{setMode(mode==="login"?"register":"login");setDone(false)}}>{mode==="login"?"حساب کاربری ندارید؟ ثبت‌نام":"حساب دارید؟ ورود"}</button></form></main>}
function Cart({items,setItems}){const total=items.reduce((sum,item)=>sum+item.price*item.quantity,0);return <main className="page-container inner-page"><div className="page-intro"><span className="eyebrow">خرید شما</span><h1>سبد خرید</h1></div>{!items.length?<div className="empty-state"><ShoppingBag size={34}/><h2>سبد خرید شما خالی است</h2><a className="gold-button" href="#shop">رفتن به فروشگاه</a></div>:<div className="cart-layout"><div className="cart-items">{items.map(item=><div className="cart-row" key={item.id}><img src={item.image} alt={item.title}/><div><h3>{item.title}</h3><strong>{money(item.price)}</strong><div className="quantity"><button onClick={()=>setItems(items.map(x=>x.id===item.id?{...x,quantity:Math.max(1,x.quantity-1)}:x))}><Minus size={14}/></button><span>{item.quantity}</span><button onClick={()=>setItems(items.map(x=>x.id===item.id?{...x,quantity:x.quantity+1}:x))}><Plus size={14}/></button></div></div><button className="remove-btn" onClick={()=>setItems(items.filter(x=>x.id!==item.id))}><Trash2/></button></div>)}</div><aside className="cart-summary"><h3>خلاصه سفارش</h3><p>جمع کل <strong>{money(total)}</strong></p><p className="muted-note">هزینه ارسال پس از هماهنگی مشخص می‌شود.</p><button className="gold-button" onClick={()=>alert("برای ثبت سفارش واقعی، اتصال بک‌اند و درگاه پرداخت لازم است.")}>ادامه و ثبت سفارش</button></aside></div>}</main>}
function Blog(){return <main className="page-container inner-page"><div className="page-intro"><span className="eyebrow">مجله روژین</span><h1>اخبار و مقالات</h1><p>راهنمای انتخاب و نگهداری از جواهرات</p></div><div className="article-grid blog-list"><article><img src="/images/articles1.jpg" alt="راهنمای خرید جواهرات"/><span>راهنمای خرید</span><h3>۴ نکته که هنگام خرید جواهرات باید بدانید</h3><p>برای انتخاب جواهر مناسب، بهتر است پیش از خرید به چند نکته مهم توجه کنید.</p></article><article><img src="/images/articles2.jpg" alt="دستبند دوستی"/><span>سبک زندگی</span><h3>دستبند دوستی برای دوستان دور و نزدیک</h3><p>زیورآلات گاهی حامل خاطره‌ها و معناهایی فراتر از زیبایی هستند.</p></article></div></main>}
export default function App(){
 const [route,setRoute]=useState(getRoute); const [cart,setCart]=useState([]); const [favorites,setFavorites]=useState([]);\n const [catalog,setCatalog]=useState(sampleProducts);
 useEffect(()=>{const change=()=>setRoute(getRoute());window.addEventListener("hashchange",change);return()=>window.removeEventListener("hashchange",change)},[]);\n useEffect(()=>{api.products().then(rows=>{if(Array.isArray(rows)&&rows.length)setCatalog(rows.map(p=>({...p,image:p.image||"/images/mahsol.jpg",price:Number(p.price)})));}).catch(()=>{/* Keep local sample catalogue when the API is offline. */});},[]);
 const navigate=path=>{window.location.hash=path;setRoute(path)};
 const add=product=>setCart(old=>old.some(x=>x.id===product.id)?old.map(x=>x.id===product.id?{...x,quantity:x.quantity+1}:x):[...old,{...product,quantity:1}]);
 const favorite=id=>setFavorites(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
 const [page,parameter]=route.split("/");
 let content;
 if(page==="home")content=<Home onAdd={add} onFavorite={favorite} favorites={favorites} products={catalog}/>;
 else if(page==="shop")content=<Shop onAdd={add} onFavorite={favorite} favorites={favorites} products={catalog}/>;
 else if(page==="product")content=<ProductDetail id={parameter} onAdd={add} products={catalog}/>;
 else if(page==="about")content=<About/>;
 else if(page==="contact")content=<Contact/>;
 else if(page==="login")content=<Auth/>;
 else if(page==="cart")content=<Cart items={cart} setItems={setCart}/>;
 else if(page==="blog")content=<Blog/>;
 else content=<Home onAdd={add} onFavorite={favorite} favorites={favorites}/>;
 return <><Header count={cart.reduce((n,x)=>n+x.quantity,0)} navigate={navigate}/>{content}<Footer navigate={navigate}/></>;
}