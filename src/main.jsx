import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { products, categories } from './catalog';
import ProductArt from './ProductArt';
import './styles.css';

const money = amount => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('form-field-cart') || '{}');
    return Object.fromEntries(products.filter(p => Number.isInteger(saved[p.id]) && saved[p.id] > 0).map(p => [p.id, Math.min(saved[p.id], 99)]));
  } catch { return {}; }
}
function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('featured');
  const [cart, setCart] = useState(readCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState('');
  useEffect(() => { try { localStorage.setItem('form-field-cart', JSON.stringify(cart)); } catch {} }, [cart]);
  useEffect(() => { if (!notice) return; const timer = setTimeout(() => setNotice(''), 2400); return () => clearTimeout(timer); }, [notice]);
  useEffect(() => {
    if (!cartOpen) return;
    const close = e => { if (e.key === 'Escape') setCartOpen(false); };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [cartOpen]);
  const visible = useMemo(() => {
    const filtered = products.filter(p => (category === 'All' || p.category === category) && (p.name+' '+p.category+' '+p.description).toLowerCase().includes(query.trim().toLowerCase()));
    if (sort === 'low') filtered.sort((a,b) => a.price-b.price);
    if (sort === 'high') filtered.sort((a,b) => b.price-a.price);
    return filtered;
  }, [query, category, sort]);
  const entries = products.filter(p => cart[p.id]);
  const count = Object.values(cart).reduce((a,b) => a+b, 0);
  const total = entries.reduce((sum,p) => sum + p.price*cart[p.id], 0);
  function change(id, delta) {
    setCart(old => {
      const next = { ...old }; const quantity = Math.min(99, (next[id] || 0) + delta);
      if (quantity <= 0) delete next[id]; else next[id] = quantity;
      return next;
    });
  }
  return <>
    <header><div className="header-inner wrap"><a className="logo" href="#top">form<span>&</span>field<span className="period">.</span></a><button className="cart-button" onClick={() => setCartOpen(true)}>Cart <span>{count}</span></button></div></header>
    <main id="top"><section className="intro wrap"><p className="kicker">THE OBJECT COLLECTION / 01</p><h1>Objects for everyday living.</h1><p>Thoughtfully shaped homewares in warm, natural tones.</p></section>
    <section className="catalog wrap" aria-label="Product catalog">
      <div className="tools"><label className="search">Search products<input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Try “vase” or “lighting”"/></label>
      <label className="sort">Sort by<select value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div>
      <div className="filters" aria-label="Filter by category">{categories.map(c => <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}</div>
      <p className="results" aria-live="polite">{visible.length} {visible.length === 1 ? 'product' : 'products'}</p>
      {visible.length ? <div className="products">{visible.map(p => <article className="product" key={p.id}><ProductArt product={p}/><div className="product-info"><p className="kicker">{p.category}</p><div className="product-title"><h2>{p.name}</h2><strong>{money(p.price)}</strong></div><p className="description">{p.description}</p><button onClick={() => { change(p.id, 1); setNotice(p.name+' added to cart'); }}>Add to cart <span aria-hidden="true">+</span></button></div></article>)}</div> : <div className="empty"><h2>No matching products</h2><button onClick={() => {setQuery(''); setCategory('All');}}>Clear filters</button></div>}
    </section></main>
    <footer className="wrap">Form & Field · Collection study</footer>
    {notice && <div className="toast" role="status">{notice}</div>}
    {cartOpen && <div className="overlay" onClick={() => setCartOpen(false)}><section className="drawer" role="dialog" aria-modal="true" aria-label="Shopping cart" onClick={e => e.stopPropagation()}>
      <div className="drawer-head"><h2>Your cart</h2><button autoFocus onClick={() => setCartOpen(false)} aria-label="Close cart">×</button></div>
      {entries.length ? <><div className="cart-items">{entries.map(p => <div className="cart-item" key={p.id}><div><strong>{p.name}</strong><p>{money(p.price)} each</p></div><div className="quantity"><button aria-label={'Remove one '+p.name} onClick={() => change(p.id,-1)}>−</button><span>{cart[p.id]}</span><button aria-label={'Add one '+p.name} onClick={() => change(p.id,1)}>+</button></div></div>)}</div><div className="total"><span>Subtotal</span><strong>{money(total)}</strong></div><p className="note">This storefront is a demo. Checkout is not enabled.</p><button className="clear" onClick={() => setCart({})}>Clear cart</button></> : <p>Your cart is empty. Explore the collection to add an item.</p>}
    </section></div>}
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);
