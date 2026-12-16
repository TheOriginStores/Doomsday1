'use client';

import { useEffect } from 'react';
import initStore from '../lib/initStore';

export default function Storefront() {
  useEffect(() => initStore(), []);

  return (
    <>
      <header className="site-header">
        <div className="nav-inner">
          <div />
          <a href="#top" className="brand-logo-wrap" aria-label="the origin. stores">
            <img src="/images/logo.png" alt="the origin. stores" className="brand-logo" />
          </a>
          <div className="nav-actions">
            <div className="search-box">
              <input type="text" id="searchInput" placeholder="What are you looking for?" autoComplete="off" />
              <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </div>
            <button className="icon-btn" id="accountBtn" title="My Orders">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </button>
            <button className="icon-btn" id="openWishlistBtn" title="Wishlist">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
              <span className="badge-count hidden" id="wishBadge">0</span>
            </button>
            <button className="icon-btn" id="openCartBtn" title="Shopping Bag">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="8" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
              </svg>
              <span className="badge-count hidden" id="cartBadge">0</span>
            </button>
          </div>
        </div>
        <div className="scroll-progress-track">
          <div className="scroll-progress-bar" id="scrollProgress" />
        </div>
      </header>
      <main id="top">
        <section className="hero-section" aria-label="Doomsday Hero Banner">
          <div className="hero-frame">
            <picture>
              <source media="(max-width: 720px)" srcSet="/images/hero-banner-mobile.png" />
              <img src="/images/hero-banner.png" alt="Doomsday is coming — Drop 1 now live" className="hero-img" />
            </picture>
          </div>
        </section>
        <section className="models-section" id="models-grid">
          <div className="container">
            <div className="section-head">
            <div style={{ width: '100%', textAlign: 'center' }}>
  <h2 className="section-title">THE DOOMSDAY COLLECTIONS </h2>
</div>
            </div>
            <p className="search-empty" id="searchEmpty" role="status" hidden>No products found.</p>
            <div className="models-grid" id="productGrid">
              <article className="product-card" data-id="f4-first-steps">
                <div className="card-media">
                  <img data-img="front" src="/images/front.jpg" alt="Fantastic 4: First Steps Oversized T-Shirt" />
                  <div className="fit-tag">
                    
                    <br />
                    
                  </div>
                  <div className="fabric-tag">
                    100% Cotton
                    <br />
                    Premium Fabric
                  </div>
                  <button className="card-wish-btn" data-wish="f4-first-steps" aria-label="Wishlist Fantastic 4">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                  </button>
                  <div className="card-hover-actions">
                    <button className="mini-action-btn primary" data-quick-add="f4-first-steps">+ Bag</button>
                  </div>
                </div>
                <div className="card-body">
                  <div className="card-row-top">
                    <div className="card-title">Fantastic 4: First Steps</div>
                    <div className="spotlight-price">
  <span className="original-price">₹ 1299</span>
  <span className="selling-price">₹ 799</span>
</div>
                  </div>
                  <div className="card-sub">
                    <span>Oversized T-Shirts</span>
                  </div>
                </div>
              </article>
              <article className="product-card" data-id="xmen-tee">
                <div className="card-media">
                  <img src="/images/xmen-tee-front.jpg" alt="X-Men Cyclops Oversized T-Shirt" />
                  <div className="fabric-tag">
                    100% Cotton
                    <br />
                    Premium Fabric
                  </div>
                  <button className="card-wish-btn" data-wish="xmen-tee" aria-label="Wishlist X-Men: Cyclops Oversized Tee">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                  </button>
                  <div className="card-hover-actions">
                    <button className="mini-action-btn primary" data-quick-add="xmen-tee">+ Bag</button>
                  </div>
                </div>
                <div className="card-body">
                  <div className="card-row-top">
                    <div className="card-title">X-Men: Cyclops Oversized Tee</div>
                    <div className="spotlight-price">
                      <span className="original-price">₹ 1299</span>
                      <span className="selling-price">₹ 799</span>
                    </div>
                  </div>
                  <div className="card-sub">
                    <span>Oversized T-Shirts</span>
                  </div>
                </div>
              </article>
              <article className="product-card" data-id="xmen-jacket">
                <div className="card-media">
                  <img src="/images/xmen-jacket-chest.png" alt="X-Men Cyclops Quarter-Zip Jacket" />
                  <div className="fabric-tag">
                    Premium
                    <br />
                    Fleece
                  </div>
                  <button className="card-wish-btn" data-wish="xmen-jacket" aria-label="Wishlist X-Men: Cyclops Quarter-Zip Jacket">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                  </button>
                  <div className="card-hover-actions">
                    <button className="mini-action-btn primary" data-quick-add="xmen-jacket">+ Bag</button>
                  </div>
                </div>
                <div className="card-body">
                  <div className="card-row-top">
                    <div className="card-title">X-Men: Cyclops Quarter-Zip Jacket</div>
                    <div className="spotlight-price">
                      <span className="original-price">₹ 1,499</span>
                      <span className="selling-price">₹ 1,099</span>
                    </div>
                  </div>
                  <div className="card-sub">
                    <span>Quarter-Zip Jackets</span>
                  </div>
                </div>
              </article>
              {/* DROP 3: Spider-Man hoodie (placeholder name / price: confirm before launch) */}
              <article className="product-card" data-id="spidey-hoodie">
                <div className="card-media">
                  <img src="/images/spidey-hoodie-front.jpg" alt="Spider-Man: Torn Suit Hoodie" />
                  <div className="fabric-tag">
                    Premium
                    <br />
                    Fleece
                  </div>
                  <button className="card-wish-btn" data-wish="spidey-hoodie" aria-label="Wishlist Spider-Man: Torn Suit Hoodie">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                  </button>
                  <div className="card-hover-actions">
                    <button className="mini-action-btn primary" data-quick-add="spidey-hoodie">+ Bag</button>
                  </div>
                </div>
                <div className="card-body">
                  <div className="card-row-top">
                    <div className="card-title">Spider-Man: Torn Suit Hoodie</div>
                    <div className="spotlight-price">
                      <span className="original-price">₹ 1,799</span>
                      <span className="selling-price">₹ 1,099</span>
                    </div>
                  </div>
                  <div className="card-sub">
                    <span>Hoodies</span>
                  </div>
                </div>
              </article>
              {/* DROP 4: Loki oversized tee (placeholder price: confirm before launch) */}
              <article className="product-card" data-id="loki-tee">
                <div className="card-media">
                  <img src="/images/loki-tee-front.jpg" alt="Loki: God of Mischief Oversized T-Shirt" />
                  <div className="fabric-tag">
                    100% Cotton
                    <br />
                    Premium Fabric
                  </div>
                  <button className="card-wish-btn" data-wish="loki-tee" aria-label="Wishlist Loki: God of Mischief Oversized Tee">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                  </button>
                  <div className="card-hover-actions">
                    <button className="mini-action-btn primary" data-quick-add="loki-tee">+ Bag</button>
                  </div>
                </div>
                <div className="card-body">
                  <div className="card-row-top">
                    <div className="card-title">Loki: God of Mischief Oversized Tee</div>
                    <div className="spotlight-price">
                      <span className="original-price">₹ 1299</span>
                      <span className="selling-price">₹ 799</span>
                    </div>
                  </div>
                  <div className="card-sub">
                    <span>Oversized T-Shirts</span>
                  </div>
                </div>
              </article>
              {/* DROP 5: Doctor Doom oversized tee (placeholder price: confirm before launch) */}
              <article className="product-card" data-id="doom-tee">
                <div className="card-media">
                  <img src="/images/doom-tee-front.jpg" alt="Doctor Doom Oversized T-Shirt" />
                  <div className="fabric-tag">
                    100% Cotton
                    <br />
                    Premium Fabric
                  </div>
                  <button className="card-wish-btn" data-wish="doom-tee" aria-label="Wishlist Doctor Doom Oversized Tee">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                  </button>
                  <div className="card-hover-actions">
                    <button className="mini-action-btn primary" data-quick-add="doom-tee">+ Bag</button>
                  </div>
                </div>
                <div className="card-body">
                  <div className="card-row-top">
                    <div className="card-title">Doctor Doom Oversized Tee</div>
                    <div className="spotlight-price">
                      <span className="original-price">₹ 1299</span>
                      <span className="selling-price">₹ 799</span>
                    </div>
                  </div>
                  <div className="card-sub">
                    <span>Oversized T-Shirts</span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="spotlight-section" id="spotlight-carousel">
          <div className="container">
            <div className="section-head">
              <div>
                <h2 className="section-title">Where The Design Began</h2>
              </div>
              <div className="carousel-controls">
                <span className="slide-counter" id="slideCounter">01 / 06</span>
                <button className="nav-circle-btn" id="prevSlideBtn" aria-label="Previous slide">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button className="nav-circle-btn" id="nextSlideBtn" aria-label="Next slide">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="carousel-viewport" id="carouselViewport">
              <div className="carousel-track" id="carouselTrack">
                <div className="spotlight-slide" data-product-id="f4-first-steps">
                  <div className="spotlight-header">
                    <div>
                      <h3 className="spotlight-title">Fantastic 4: First Steps</h3>
    <div className="spotlight-price">
  <span className="original-price">₹ 1299</span>
  <span className="selling-price">₹ 799</span>
</div>

                    </div>
                    <button className="card-wish-btn" style={{ position: 'static' }} data-wish="f4-first-steps" aria-label="Wishlist">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                      </svg>
                    </button>
                  </div>
                  <div className="spotlight-body">
                    <div className="spotlight-photo">
                      <img data-img="front" src="/images/front.jpg" alt="Fantastic 4: First Steps Model" />
                      <div className="fabric-tag">
                        100% Cotton
                        <br />
                        Premium Fabric
                      </div>
                    </div>
                    <div className="spotlight-details">
                      <div>
                        <div className="origin-label">Where the Design Began</div>
                        <div className="origin-artwork">
  <img src="/images/DeckDesign1.png" alt="Where the design began" />
</div>
                         <p className="origin-copy">Four individuals, four extraordinary powers, and one family that changed the Marvel Universe forever. Inspired by Marvel's First Family, this oversized tee features the iconic Fantastic Four emblem with bold racing-style stripes and a relaxed silhouette. A subtle nod to the heroes who started it all. Wear it and let the multiverse do the talking.</p>
                      </div>
                    
                      <div>
                        <div className="size-row" data-size-group="f4-first-steps">
                          <button className="size-btn">S</button>
                          <button className="size-btn selected">M</button>
                          <button className="size-btn">L</button>
                          <button className="size-btn">XL</button>
                          <button className="size-btn">XXL</button>
                          <button className="size-btn">XXXL</button>
                        </div>
                        <div className="cta-stack">
                          <button className="btn-add-cart" data-add-spotlight="f4-first-steps">Add to cart</button>
                          <button className="btn-add-wish" data-wish="f4-first-steps">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                            </svg>
                            <span>Add to wishlist</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="spotlight-slide" data-product-id="xmen-tee">
                  <div className="spotlight-header">
                    <div>
                      <h3 className="spotlight-title">X-Men: Cyclops Oversized Tee</h3>
                      <div className="spotlight-price">
                        <span className="original-price">₹ 1299</span>
                        <span className="selling-price">₹ 799</span>
                      </div>
                    </div>
                    <button className="card-wish-btn" style={{ position: 'static' }} data-wish="xmen-tee" aria-label="Wishlist">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                    </button>
                  </div>
                  <div className="spotlight-body">
                    <div className="spotlight-photo">
                      <img src="/images/xmen-tee-front.jpg" alt="X-Men: Cyclops Oversized Tee" />
                    </div>
                    <div className="spotlight-details">
                      <div>
                        <div className="origin-label">Where the Design Began</div>
                        <div className="origin-artwork">
                          <img src="/images/xmen deck.jpg" alt="Where the design began" />
                        </div>
                        <p className="origin-copy">Inspired by the X-Men’s iconic navy-and-gold uniform, this oversized tee carries the signature X emblem and crossing harness stripes across a relaxed, drop-shoulder silhouette. Wear it and let the multiverse do the talking.</p>
                      </div>
                      <div>
                        <div className="size-row" data-size-group="xmen-tee">
                          <button className="size-btn">S</button>
                          <button className="size-btn selected">M</button>
                          <button className="size-btn">L</button>
                          <button className="size-btn">XL</button>
                          <button className="size-btn">XXL</button>
                          <button className="size-btn">XXXL</button>
                        </div>
                        <div className="cta-stack">
                          <button className="btn-add-cart" data-add-spotlight="xmen-tee">Add to cart</button>
                          <button className="btn-add-wish" data-wish="xmen-tee">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                            <span>Add to wishlist</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="spotlight-slide" data-product-id="xmen-jacket">
                  <div className="spotlight-header">
                    <div>
                      <h3 className="spotlight-title">X-Men: Cyclops Quarter-Zip Jacket</h3>
                      <div className="spotlight-price">
                        <span className="original-price">₹ 1,499</span>
                        <span className="selling-price">₹ 1,099</span>
                      </div>
                    </div>
                    <button className="card-wish-btn" style={{ position: 'static' }} data-wish="xmen-jacket" aria-label="Wishlist">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                    </button>
                  </div>
                  <div className="spotlight-body">
                    <div className="spotlight-photo">
                      <img src="/images/xmen-jacket-front.png" alt="X-Men: Cyclops Quarter-Zip Jacket" />
                    </div>
                    <div className="spotlight-details">
                      <div>
                        <div className="origin-label">Where the Design Began</div>
                        <div className="origin-artwork">
                          <img src="/images/dec2xmen.jpg" alt="Where the design began" />
                        </div>
                        <p className="origin-copy">The same legendary uniform, built for colder days. A premium fleece quarter-zip with a ribbed collar, bold gold harness stripes and the X emblem front and centre.</p>
                      </div>
                      <div>
                        <div className="size-row" data-size-group="xmen-jacket">
                          <button className="size-btn">S</button>
                          <button className="size-btn selected">M</button>
                          <button className="size-btn">L</button>
                          <button className="size-btn">XL</button>
                          <button className="size-btn">XXL</button>
                          <button className="size-btn">XXXL</button>
                        </div>
                        <div className="cta-stack">
                          <button className="btn-add-cart" data-add-spotlight="xmen-jacket">Add to cart</button>
                          <button className="btn-add-wish" data-wish="xmen-jacket">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                            <span>Add to wishlist</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* DROP 3: Spider-Man hoodie slide (placeholder story / artwork: confirm before launch) */}
                <div className="spotlight-slide" data-product-id="spidey-hoodie">
                  <div className="spotlight-header">
                    <div>
                      <h3 className="spotlight-title">Spider-Man: Torn Suit Hoodie</h3>
                      <div className="spotlight-price">
                        <span className="original-price">₹ 1,799</span>
                        <span className="selling-price">₹ 1,099</span>
                      </div>
                    </div>
                    <button className="card-wish-btn" style={{ position: 'static' }} data-wish="spidey-hoodie" aria-label="Wishlist">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                      </svg>
                    </button>
                  </div>
                  <div className="spotlight-body">
                    <div className="spotlight-photo">
                      <img src="/images/spidey-hoodie-front.jpg" alt="Spider-Man: Torn Suit Hoodie" />
                      <div className="fabric-tag">
                        Premium
                        <br />
                        Fleece
                      </div>
                    </div>
                    <div className="spotlight-details">
                      <div>
                        <div className="origin-label">Where the Design Began</div>
                        <div className="origin-artwork">
                          <img src="/images/spidermandec.jpg" alt="Where the design began" />
                        </div>
                        <p className="origin-copy">With great power comes great responsibility. This premium fleece hoodie rips open to reveal the suit underneath: a web-lined red chest, the black spider emblem and a woven sleeve patch carrying Uncle Ben's words. Wear it and let the multiverse do the talking.</p>
                      </div>
                      <div>
                        <div className="size-row" data-size-group="spidey-hoodie">
                          <button className="size-btn">S</button>
                          <button className="size-btn selected">M</button>
                          <button className="size-btn">L</button>
                          <button className="size-btn">XL</button>
                          <button className="size-btn">XXL</button>
                          <button className="size-btn">XXXL</button>
                        </div>
                        <div className="cta-stack">
                          <button className="btn-add-cart" data-add-spotlight="spidey-hoodie">Add to cart</button>
                          <button className="btn-add-wish" data-wish="spidey-hoodie">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                            </svg>
                            <span>Add to wishlist</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* DROP 4: Loki oversized tee slide (placeholder story / artwork: confirm before launch) */}
                <div className="spotlight-slide" data-product-id="loki-tee">
                  <div className="spotlight-header">
                    <div>
                      <h3 className="spotlight-title">Loki: God of Mischief Oversized Tee</h3>
                      <div className="spotlight-price">
                        <span className="original-price">₹ 1299</span>
                        <span className="selling-price">₹ 799</span>
                      </div>
                    </div>
                    <button className="card-wish-btn" style={{ position: 'static' }} data-wish="loki-tee" aria-label="Wishlist">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                      </svg>
                    </button>
                  </div>
                  <div className="spotlight-body">
                    <div className="spotlight-photo">
                      <img src="/images/loki-tee-front.jpg" alt="Loki: God of Mischief Oversized Tee" />
                      <div className="fabric-tag">
                        100% Cotton
                        <br />
                        Premium Fabric
                      </div>
                    </div>
                    <div className="spotlight-details">
                      <div>
                        <div className="origin-label">Where the Design Began</div>
                        <div className="origin-artwork">
                          <img src="/images/lokidec.jpg" alt="Where the design began" />
                        </div>
                        <p className="origin-copy">Glorious purpose, glorious mischief. Inspired by the God of Mischief himself, this oversized tee sends shimmering emerald threads streaming from the sleeves across the chest, with the LOKI wordmark and his golden horns at the centre. A relaxed drop-shoulder fit for anyone who knows the best plans are the ones nobody sees coming. Wear it and let the multiverse do the talking.</p>
                      </div>
                      <div>
                        <div className="size-row" data-size-group="loki-tee">
                          <button className="size-btn">S</button>
                          <button className="size-btn selected">M</button>
                          <button className="size-btn">L</button>
                          <button className="size-btn">XL</button>
                          <button className="size-btn">XXL</button>
                          <button className="size-btn">XXXL</button>
                        </div>
                        <div className="cta-stack">
                          <button className="btn-add-cart" data-add-spotlight="loki-tee">Add to cart</button>
                          <button className="btn-add-wish" data-wish="loki-tee">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                            </svg>
                            <span>Add to wishlist</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* DROP 5: Doctor Doom slide (placeholder story / artwork: confirm before launch) */}
                <div className="spotlight-slide" data-product-id="doom-tee">
                  <div className="spotlight-header">
                    <div>
                      <h3 className="spotlight-title">Doctor Doom Oversized Tee</h3>
                      <div className="spotlight-price">
                        <span className="original-price">₹ 1299</span>
                        <span className="selling-price">₹ 799</span>
                      </div>
                    </div>
                    <button className="card-wish-btn" style={{ position: 'static' }} data-wish="doom-tee" aria-label="Wishlist">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                      </svg>
                    </button>
                  </div>
                  <div className="spotlight-body">
                    <div className="spotlight-photo">
                      <img src="/images/doom-tee-front.jpg" alt="Doctor Doom Oversized Tee" />
                      <div className="fabric-tag">
                        100% Cotton
                        <br />
                        Premium Fabric
                      </div>
                    </div>
                    <div className="spotlight-details">
                      <div>
                        <div className="origin-label">Where the Design Began</div>
                        <div className="origin-artwork">
                          <img src="/images/doomdec.jpeg" alt="Where the design began" />
                        </div>
                        <p className="origin-copy">Victor Von Doom rules Latveria with an iron fist and an iron mask. This oversized tee puts the Doctor Doom wordmark in toxic green over a sigil circle, with Doom and his armoured twin glaring out of the dark. A relaxed drop-shoulder fit for those who answer to no one. Wear it and let the multiverse do the talking.</p>
                      </div>
                      <div>
                        <div className="size-row" data-size-group="doom-tee">
                          <button className="size-btn">S</button>
                          <button className="size-btn selected">M</button>
                          <button className="size-btn">L</button>
                          <button className="size-btn">XL</button>
                          <button className="size-btn">XXL</button>
                          <button className="size-btn">XXXL</button>
                        </div>
                        <div className="cta-stack">
                          <button className="btn-add-cart" data-add-spotlight="doom-tee">Add to cart</button>
                          <button className="btn-add-wish" data-wish="doom-tee">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                            </svg>
                            <span>Add to wishlist</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="carousel-dots" id="carouselDots">
              <button className="dot-btn active" data-dot="0" aria-label="Slide 1" />
              <button className="dot-btn" data-dot="1" aria-label="Slide 2" />
              <button className="dot-btn" data-dot="2" aria-label="Slide 3" />
              <button className="dot-btn" data-dot="3" aria-label="Slide 4" />
              <button className="dot-btn" data-dot="4" aria-label="Slide 5" />
              <button className="dot-btn" data-dot="5" aria-label="Slide 6" />
            </div>
          </div>
        </section>
        <section className="lookbook-section" id="editorial-lookbook" aria-label="Editorial Lookbook">
          <div className="container" style={{ marginBottom: '18px' }}>
            <div className="section-head" style={{ marginBottom: '0' }}>
              <div>
                <h2 className="section-title">Broader T-Shirt Showcase</h2>
              </div>
            </div>
          </div>
          <div className="lookbook-grid">
            <div className="lookbook-panel">
              <img data-img="side" src="/images/side.jpg" alt="Fantastic 4: First Steps lookbook" />
              <div className="lookbook-label">
                <strong>Fantastic 4: First Steps</strong>
                
              </div>
              <button className="hotspot-btn" style={{ left: '40%', top: '60%' }} data-hotspot="pop-f4" aria-label="Shop Fantastic 4 Tee">+</button>
              <div className="hotspot-popover" id="pop-f4">
                <div className="pop-head">
                  <img data-img="front" src="/images/front.jpg" alt="" className="pop-thumb" />
                  <div>
                    <div className="pop-title">Fantastic 4: First Steps</div>
                    <div className="pop-price">₹ 799 · Oversized Tee</div>
                  </div>
                </div>
                <div className="pop-actions">
                  <button className="pop-btn" data-quick-add="f4-first-steps">Add to Bag</button>
                  <button className="pop-close" data-close-pop="">Close</button>
                </div>
              </div>
            </div>
            <div className="lookbook-panel">
              <img src="/images/xmen-tee-side.jpg" alt="X-Men: Cyclops Oversized Tee lookbook" />
              <div className="lookbook-label">
                <strong>X-Men: Cyclops Oversized Tee</strong>
               
              </div>
              <button className="hotspot-btn" style={{ left: '40%', top: '60%' }} data-hotspot="pop-xt" aria-label="Shop X-Men: Cyclops Oversized Tee">+</button>
              <div className="hotspot-popover" id="pop-xt">
                <div className="pop-head">
                  <img src="/images/xmen-tee-front.jpg" alt="" className="pop-thumb" />
                  <div>
                    <div className="pop-title">X-Men: Cyclops Oversized Tee</div>
                    <div className="pop-price">₹ 799 · Tee</div>
                  </div>
                </div>
                <div className="pop-actions">
                  <button className="pop-btn" data-quick-add="xmen-tee">Add to Bag</button>
                  <button className="pop-close" data-close-pop="">Close</button>
                </div>
              </div>
            </div>
            <div className="lookbook-panel">
              <img src="/images/xmen-jacket-side.jpg" alt="X-Men: Cyclops Quarter-Zip Jacket lookbook" />
              <div className="lookbook-label">
                <strong>X-Men: Cyclops Quarter-Zip Jacket</strong>
                
              </div>
              <button className="hotspot-btn" style={{ left: '42%', top: '57%' }} data-hotspot="pop-xj" aria-label="Shop X-Men: Cyclops Quarter-Zip Jacket">+</button>
              <div className="hotspot-popover" id="pop-xj">
                <div className="pop-head">
                  <img src="/images/xmen-jacket-front.png" alt="" className="pop-thumb" />
                  <div>
                    <div className="pop-title">X-Men: Cyclops Quarter-Zip Jacket</div>
                    <div className="pop-price">₹ 1,099 · Jacket</div>
                  </div>
                </div>
                <div className="pop-actions">
                  <button className="pop-btn" data-quick-add="xmen-jacket">Add to Bag</button>
                  <button className="pop-close" data-close-pop="">Close</button>
                </div>
              </div>
            </div>
            {/* DROP 3: Spider-Man hoodie showcase panel */}
            <div className="lookbook-panel">
              <img src="/images/spidey-hoodie-side.jpg" alt="Spider-Man: Torn Suit Hoodie lookbook" />
              <div className="lookbook-label">
                <strong>Spider-Man: Torn Suit Hoodie</strong>
               
              </div>
            <button className="hotspot-btn" style={{ left: '34%', top: '68%' }} data-hotspot="pop-sh" aria-label="Shop Spider-Man: Torn Suit Hoodie">+</button>
              <div className="hotspot-popover" id="pop-sh">
                <div className="pop-head">
                  <img src="/images/spidey-hoodie-front.jpg" alt="" className="pop-thumb" />
                  <div>
                    <div className="pop-title">Spider-Man: Torn Suit Hoodie</div>
                    <div className="pop-price">₹ 1,099 · Hoodie</div>
                  </div>
                </div>
                <div className="pop-actions">
                  <button className="pop-btn" data-quick-add="spidey-hoodie">Add to Bag</button>
                  <button className="pop-close" data-close-pop="">Close</button>
                </div>
              </div>
            </div>
            {/* DROP 4: Loki oversized tee showcase panel */}
            <div className="lookbook-panel">
              <img src="/images/loki-tee-side.jpg" alt="Loki: God of Mischief Oversized Tee lookbook" />
              <div className="lookbook-label">
                <strong>Loki: God of Mischief Oversized Tee</strong>
               
              </div>
              <button className="hotspot-btn" style={{ left: '58%', top: '66%' }} data-hotspot="pop-lk" aria-label="Shop Loki: God of Mischief Oversized Tee">+</button>
              <div className="hotspot-popover" id="pop-lk">
                <div className="pop-head">
                  <img src="/images/loki-tee-front.jpg" alt="" className="pop-thumb" />
                  <div>
                    <div className="pop-title">Loki: God of Mischief Oversized Tee</div>
                    <div className="pop-price">₹ 799 · Oversized Tee</div>
                  </div>
                </div>
                <div className="pop-actions">
                  <button className="pop-btn" data-quick-add="loki-tee">Add to Bag</button>
                  <button className="pop-close" data-close-pop="">Close</button>
                </div>
              </div>
            </div>
            {/* DROP 5: Doctor Doom showcase panel */}
            <div className="lookbook-panel">
              <img src="/images/doom-tee-side.jpg" alt="Doctor Doom Oversized Tee lookbook" />
              <div className="lookbook-label">
                <strong>Doctor Doom Oversized Tee</strong>
              </div>
              <button className="hotspot-btn" style={{ left: '50%', top: '66%' }} data-hotspot="pop-dm" aria-label="Shop Doctor Doom Oversized Tee">+</button>
              <div className="hotspot-popover" id="pop-dm">
                <div className="pop-head">
                  <img src="/images/doom-tee-front.jpg" alt="" className="pop-thumb" />
                  <div>
                    <div className="pop-title">Doctor Doom Oversized Tee</div>
                    <div className="pop-price">₹ 799 · Oversized Tee</div>
                  </div>
                </div>
                <div className="pop-actions">
                  <button className="pop-btn" data-quick-add="doom-tee">Add to Bag</button>
                  <button className="pop-close" data-close-pop="">Close</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    <footer className="site-footer">
  <div className="footer-inner">
    <div className="footer-brand">
      <img src="/images/logo.png" alt="the origin. stores" />
      <div className="footer-meta">
        <strong>the origin. stores</strong>
        {" — Doomsday Collection"}
        <br />
        100% Cotton Premium Fabric Machine Wash Country of Origin: India (and proud)
      </div>
    </div>
    <div className="footer-meta" style={{ marginLeft: 'auto', textAlign: 'right' }}>
      <strong>For any inquiries or assistance, contact us:</strong>
      <br />
      <a href="tel:+918550851330" style={{ color: 'inherit' }}>8550851330</a>
      {' | '}
      <a href="mailto:info@theoriginstores.com" style={{ color: 'inherit' }}>info@theoriginstores.com</a>
    </div>
  </div>
</footer>
      {/* CART / WISHLIST DRAWER */}
      <div className="drawer-backdrop" id="drawerBackdrop" />
      <aside className="drawer" id="drawerPanel" aria-label="Bag & Wishlist Drawer">
        <div className="drawer-head">
          <h3 id="drawerTitle">Your Bag</h3>
          <button id="closeDrawerBtn" style={{ fontSize: '20px', color: '#9cb0a1' }}>✕</button>
        </div>
        <div className="drawer-body" id="drawerBody" />
        <div className="drawer-foot" id="drawerFoot">
          <div className="total-row">
            <span>Subtotal</span>
            <span id="drawerTotal">₹ 0</span>
          </div>
          <button className="btn-add-cart" id="checkoutBtn">Proceed to Review Checkout</button>
        </div>
      </aside>
      <div className="toast" id="toast" />
      <div className="pdp" id="pdp">
        <div className="pdp-top">
          <button id="pdpClose" aria-label="Back">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5" />
              <path d="M12 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          <img id="pdpLogo" alt="the origin. stores" src="/images/logo-red.png" />
          <div className="ia">
            <button id="pdpWishBtn" aria-label="Wishlist">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              <span className="pdp-badge hidden" id="pdpWishBadge">0</span>
            </button>
            <button id="pdpBagBtn" aria-label="Bag">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span className="pdp-badge hidden" id="pdpCartBadge">0</span>
            </button>
          </div>
        </div>
        <div className="pdp-inner" id="pdpBody" />
      </div>
      <div id="pdpFade" />
      <div className="co-modal" id="coModal">
        <div className="co-box" id="coBox">
          <div className="co-head">
            <h3>Checkout</h3>
            <button className="co-close" id="coClose" type="button" aria-label="Close">×</button>
          </div>
          <div className="co-cols">
            <form id="coForm" className="co-form">
              <h4>Delivery details</h4>
              <div className="co-grid">
                <div className="co-field">
                  <label htmlFor="coName">Full name</label>
                  <input id="coName" required autoComplete="name" />
                </div>
                <div className="co-field">
                  <label htmlFor="coPhone">WhatsApp number</label>
                  <input id="coPhone" required inputMode="tel" autoComplete="tel" placeholder="98765 43210" />
                </div>
              </div>
              <div className="co-grid">
                <div className="co-field">
                  <label htmlFor="coEmail">Email</label>
                  <input id="coEmail" type="email" required autoComplete="email" placeholder="you@example.com" />
                </div>
                <div className="co-field">
                  <label htmlFor="coPin">Pincode</label>
                  <input id="coPin" required inputMode="numeric" maxLength={6} autoComplete="postal-code" placeholder="560102" />
                </div>
              </div>
              <div className="co-field">
                <label htmlFor="coAddr">Delivery address</label>
                <textarea id="coAddr" required autoComplete="street-address" placeholder="House / flat, street, area, city, state" />
              </div>
              <button type="submit" className="co-submit">Place order on WhatsApp</button>
              <p className="co-note">
                {"WhatsApp will open with your order details. Press "}
                <b>Send</b>
                {" there to confirm. We share payment details after verifying your order."}
              </p>
            </form>
            <aside className="co-sum">
              <h4>Order summary</h4>
              <div id="coOrder" />
            </aside>
          </div>
          <div className="co-success" id="coSuccess">
            <div className="co-tick">✓</div>
            <h3>Order placed</h3>
            <p>
              {"Your order "}
              <b id="coOid" />
              {" is ready. WhatsApp should now be open with the details. Press "}
              <b>Send</b>
              {" to confirm it, then track it under My Orders."}
            </p>
            <div className="co-actions">
              <button className="p" id="coViewOrders" type="button">View my orders</button>
              <button className="s" id="coContinue" type="button">Continue shopping</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}