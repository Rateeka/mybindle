import React from "react";

const HomePageView = ({
  rootRef,
  heroRef,
  featuresRef,
  connectionsRef,
  installRef,
  smileRef,
  testimonialsRef,
  downloadRef,
  features,
  testimonials
}) => {
  return (
    <div className="page" ref={rootRef}>
      <main>
        {/* HERO: Stay Connected */}
        <section className="hero hero-main" ref={heroRef}>
          <div className="hero-inner">
            <div className="hero-brand">
              <img
                src="/mybindle-logo.png"
                alt="MyBindle logo"
                className="hero-logo-image"
              />
              <span className="hero-brand-name">MyBindle</span>
            </div>

            <div className="hero-main-row">
              <div className="hero-content">
                <h1 className="hero-title">
                  Stay Connected
                  <br />
                  Stay Social
                  <br />
                  Stay You!
                </h1>
                <p className="hero-subtitle">
                  A place where friendships grow, communities thrive, and
                  moments turn into unforgettable experiences. Whether you're
                  looking to reconnect with old friends, build new
                  relationships, or share what matters most to you – MyBindle is
                  your home on the internet.
                </p>
                <div className="hero-actions">
                  <button className="primary-btn">Get Started</button>
                </div>
              </div>

              <div className="hero-phones">
                <div className="hero-phone">
                  <div className="hero-phone-frame">
                    <div className="hero-phone-screen">
                      <img
                        src="/mybindle-phone.jpeg"
                        alt="MyBindle app preview"
                      />
                    </div>
                  </div>

                  <div className="hero-tag hero-tag-top">
                    🔥 Seamless Connections
                  </div>
                  <div className="hero-tag hero-tag-bottom">
                    🌍 Discover &amp; Explore
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES: Cards grid */}
        <section className="section section-features" ref={featuresRef}>
          <div className="section-inner features-inner">
            <h2 className="features-title">Features That Keep You Hooked!</h2>
            <p className="features-subtitle">
              Meet, Chat, Share – Anytime, Anywhere!
            </p>
            <div className="grid grid-features">
              {features.map((item) => (
                <article className="feature-card" key={item.title}>
                  <div className="feature-header">
                    <div className="feature-icon">{item.icon}</div>
                    <h3 className="feature-title">{item.title}</h3>
                  </div>

                  <p className="feature-body">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WHERE EVERY CLICK SPARKS A CONNECTION */}
        <section className="section section-connections" ref={connectionsRef}>
          <div className="connections-inner">
            <div className="connections-left">
              <div className="connections-visual">
                <img
                  src="/connections-phones.png"
                  alt="MyBindle app previews"
                  className="connections-image"
                />
              </div>
            </div>

            <div className="connections-right">
              <h2 className="connections-heading">
                Where Every Click
                <br />
                Sparks a Connection!
              </h2>
              <p className="connections-subheading">
                Bring your moments to life with social experiences that feel
                real, personal, and always in sync with the people you care
                about most.
              </p>

              <div className="connections-list">
                <article className="connection-card">
                  <div className="connection-icon">🎥</div>
                  <div className="connection-text">
                    <h3>Short Videos &amp; Reels</h3>
                    <p>
                      Share engaging, bite‑sized clips that keep your friends
                      entertained and inspired.
                    </p>
                  </div>
                </article>
                <article className="connection-card">
                  <div className="connection-icon">🔔</div>
                  <div className="connection-text">
                    <h3>Smart Notifications</h3>
                    <p>
                      Stay updated on the moments that matter without all the
                      extra noise.
                    </p>
                  </div>
                </article>
                <article className="connection-card">
                  <div className="connection-icon">👥</div>
                  <div className="connection-text">
                    <h3>Interest-Based Communities</h3>
                    <p>
                      Join groups, topics, and spaces that match your vibe and
                      passions.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* HOW TO INSTALL OUR APP */}
        <section className="section section-light" ref={installRef}>
          <div className="section-inner install-section">
            <h2 className="section-title">How to Install Our App</h2>
            <p className="section-subtitle install-subtitle">
              Getting started is quick and easy! Follow these simple steps to
              install and start using MyBindle today.
            </p>

            <div className="install-progress">
              <div className="install-progress-item">
                <span>01</span>
              </div>
              <div className="install-progress-divider" />
              <div className="install-progress-item1">
                <span>02</span>
              </div>
              <div className="install-progress-divider" />
              <div className="install-progress-item1">
                <span>03</span>
              </div>
            </div>

            <div className="install-grid">
              <article className="install-step">
                <h3>Download</h3>
                <p>Open Play Store or App Store.</p>
              </article>
              <article className="install-step">
                <h3>Install App</h3>
                <p>The app will install automatically.</p>
              </article>
              <article className="install-step">
                <h3>Ready to Use</h3>
                <p>Sign up or log in to start exploring!</p>
              </article>
            </div>
          </div>
        </section>

        {/* HERO: Be the Reason Someone Smiles */}
        <section className="hero hero-smile" ref={smileRef}>
          <div className="smile-inner">
            <div className="smile-left">
              <h2 className="smile-heading">
                Be the Reason
                <br />
                Someone Smiles Today!
              </h2>
              <p className="smile-subheading">
                Your generosity can change lives every donation brings hope,
                support, and a brighter future. Give today and make a
                difference!
              </p>
              <div>
                <button className="smile-btn">Donate Now</button>
              </div>
            </div>

            <div className="smile-right1">
              <div className="smile-images1">
                <img
                  src="/back.png"
                  alt="Payment Screen"
                  className="smile-img1 smile-img-back1"
                />
                <img
                  src="/front.png"
                  alt="Thank You Screen"
                  className="smile-img1 smile-img-front1"
                />
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="section" ref={testimonialsRef}>
          <div className="section-inner">
            <h2 className="section-title">What Our Users Say</h2>
            <p className="section-subtitle">
              Stories from people who discovered a better way to connect.
            </p>

            <div className="grid grid-testimonials">
              {testimonials.map((t) => (
                <article className="testimonial-card" key={t.name}>
                  <div className="rating">★★★★★</div>
                  <p className="testimonial-quote">“{t.quote}”</p>
                  <p className="testimonial-name">{t.name}</p>
                  <p className="testimonial-role">{t.role}</p>
                </article>
              ))}
            </div>

            <div className="see-more-wrapper">
              <button className="ghost-btn light">See More</button>
            </div>
          </div>
        </section>

        {/* Download Section */}
        <section className="section section-accent" ref={downloadRef}>
          <div className="download-inner">
            <div className="download-text">
              <h2 className="section-title section-title-light">
                Join the Fun – Download MyBindle Now!
              </h2>
              <p className="section-subtitle section-subtitle-light">
                Your social home base, now in your pocket. Start sharing, start
                connecting, and start being you.
              </p>
              <div className="store-buttons">
                <button className="store-btn store-btn-apple">
                  <img
                    src="/apple-logo.png"
                    alt="Apple"
                    className="store-icon"
                  />
                  <div className="store-text">
                    <span className="store-label">Download on the</span>
                    <span className="store-name">App Store</span>
                  </div>
                </button>

                <button className="store-btn store-btn-google">
                  <img
                    src="/playstore.png"
                    alt="Google Play"
                    className="store-icon"
                  />
                  <div className="store-text">
                    <span className="store-label">Get it on</span>
                    <span className="store-name">Google Play</span>
                  </div>
                </button>
              </div>
            </div>

            <div className="smile-right">
              <div className="smile-images">
                <img
                  src="/back1.png"
                  alt="Payment Screen"
                  className="smile-img smile-img-back"
                />
                <img
                  src="/front1.png"
                  alt="Thank You Screen"
                  className="smile-img smile-img-front"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePageView;

