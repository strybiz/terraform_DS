// Terraform website UI primitives
// All components attached to window for cross-script access.

// ── Top nav ────────────────────────────────────────────────────────
window.TFNav = function TFNav({ active = 'home' }) {
  const links = [
    { id: 'collection', label: 'Колекція' },
    { id: 'projects', label: 'Проєкти' },
    { id: 'partners', label: 'Партнерам' },
    { id: 'about', label: 'Про нас' },
  ];
  return (
    <nav style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '24px 48px', borderBottom: '1px solid var(--tf-line)',
      background: 'var(--tf-paper)',
    }}>
      <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, color: 'var(--tf-ink)', textDecoration: 'none' }}>
        <img src="../../assets/logomark-sharp.png?v=1777279460257" alt="" style={{ height: 30, width: 'auto', display: 'block' }} />
        <span style={{ fontFamily: 'var(--tf-display)', fontWeight: 300, fontSize: 24, letterSpacing: '-0.6px' }}>
          Terraform<span style={{ color: 'var(--tf-accent)', fontStyle: 'italic', fontWeight: 400 }}>.</span>
        </span>
      </a>
      <div style={{ display: 'flex', gap: 36 }}>
        {links.map(l => (
          <a key={l.id} href="#" style={{
            fontFamily: 'var(--tf-sans)', fontSize: 13, fontWeight: 400,
            color: active === l.id ? 'var(--tf-ink)' : 'var(--tf-ink-soft)',
            textDecoration: 'none', letterSpacing: 0.2,
            borderBottom: active === l.id ? '1px solid var(--tf-accent)' : '1px solid transparent',
            paddingBottom: 4, whiteSpace: 'nowrap',
          }}>{l.label}</a>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        <span style={{ fontFamily: 'var(--tf-mono)', fontSize: 11, color: 'var(--tf-ink-mute)', letterSpacing: 1.4 }}>UA · EN</span>
        <a href="#" style={{
          height: 36, padding: '0 18px', display: 'inline-flex', alignItems: 'center',
          fontFamily: 'var(--tf-sans)', fontWeight: 500, fontSize: 12, letterSpacing: 0.4,
          color: 'var(--tf-paper)', background: 'var(--tf-ink)', textDecoration: 'none',
          whiteSpace: 'nowrap',
        }}>Каталог →</a>
      </div>
    </nav>
  );
};

// ── Eyebrow tag ───────────────────────────────────────────────────
window.TFEyebrow = function TFEyebrow({ children, color = 'var(--tf-ink-mute)' }) {
  return <div style={{ fontFamily: 'var(--tf-mono)', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color, marginBottom: 18 }}>{children}</div>;
};

// ── Hero ──────────────────────────────────────────────────────────
window.TFHero = function TFHero() {
  return (
    <section style={{ padding: '110px 48px 90px', background: 'var(--tf-paper)' }}>
      <div style={{ maxWidth: 1300, margin: '0 auto' }}>
        <window.TFEyebrow color="var(--tf-accent)">◆ 01 / Колекція 2026</window.TFEyebrow>
        <h1 style={{
          fontFamily: 'var(--tf-display)', fontWeight: 300,
          fontSize: 'clamp(72px, 9vw, 116px)',
          letterSpacing: -2.4, lineHeight: 0.95, margin: 0, color: 'var(--tf-ink)',
        }}>
          Камінь,<br/>
          <em style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--tf-accent)' }}>переосмислений</em>.
        </h1>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 64, alignItems: 'flex-end' }}>
          <p style={{ fontFamily: 'var(--tf-sans)', fontSize: 18, fontWeight: 300, color: 'var(--tf-ink-soft)', maxWidth: 460, lineHeight: 1.55, margin: 0 }}>
            SPC-панелі архітектурної якості. Зроблено в&nbsp;Україні. Створено для тих, хто будує надовго.
          </p>
          <div style={{ fontFamily: 'var(--tf-mono)', fontSize: 11, letterSpacing: 1.4, color: 'var(--tf-ink-mute)', textAlign: 'right', whiteSpace: 'nowrap' }}>
            <div>11 ТОНІВ · 4 ФОРМАТИ</div>
            <div style={{ marginTop: 4 }}>50.4501°N · 30.5234°E</div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ── Material grid ─────────────────────────────────────────────────
window.TFMaterialGrid = function TFMaterialGrid() {
  const tones = [
    { name: 'Stone Calacatta', art: 'SPC-T240', a: '#e6dfcf', b: '#a89c82', t: '#2a251f' },
    { name: 'Concrete Soft', art: 'SPC-T118', a: '#a6a29a', b: '#6e6a62', t: '#fff' },
    { name: 'Wood Oak Burnt', art: 'SPC-T326', a: '#a07552', b: '#6a4a2c', t: '#fff' },
    { name: 'Slate Anthracite', art: 'SPC-T088', a: '#4d4a45', b: '#2a2824', t: '#fff' },
    { name: 'Sand Riviera', art: 'SPC-T412', a: '#d4c19c', b: '#a08a64', t: '#3a3328' },
    { name: 'Clay Terracotta', art: 'SPC-T219', a: '#b87b54', b: '#8c5736', t: '#fff' },
  ];
  return (
    <section style={{ padding: '110px 48px', background: 'var(--tf-cream)' }}>
      <div style={{ maxWidth: 1300, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 48 }}>
          <div>
            <window.TFEyebrow color="var(--tf-accent)">◆ 02 / Матеріали</window.TFEyebrow>
            <h2 style={{ fontFamily: 'var(--tf-display)', fontWeight: 300, fontSize: 'clamp(36px, 4.2vw, 52px)', letterSpacing: -1.2, lineHeight: 1.05, margin: 0, color: 'var(--tf-ink)', maxWidth: '18ch' }}>
              Шість тонів. <em style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--tf-accent)' }}>Один характер.</em>
            </h2>
          </div>
          <a href="#" style={{ fontFamily: 'var(--tf-sans)', fontSize: 13, color: 'var(--tf-ink)', textDecoration: 'underline', textDecorationColor: 'var(--tf-accent)', textUnderlineOffset: 5, whiteSpace: 'nowrap' }}>
            Усі 11 тонів →
          </a>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, background: 'var(--tf-line-strong)', border: '1px solid var(--tf-line-strong)' }}>
          {tones.map((t, i) => (
            <div key={i} style={{ background: 'var(--tf-cream)' }}>
              <div style={{ aspectRatio: '4/5', background: `linear-gradient(135deg, ${t.a} 0%, ${t.b} 100%)`, position: 'relative' }}>
                <div style={{ position: 'absolute', top: 14, left: 16, fontFamily: 'var(--tf-mono)', fontSize: 10, letterSpacing: 1.6, color: t.t, opacity: 0.85, whiteSpace: 'nowrap' }}>{t.art}</div>
              </div>
              <div style={{ padding: '20px 24px', background: 'var(--tf-cream)', display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ fontFamily: 'var(--tf-display)', fontWeight: 300, fontSize: 20, letterSpacing: -0.2, color: 'var(--tf-ink)' }}>{t.name}</div>
                <div style={{ fontFamily: 'var(--tf-mono)', fontSize: 11, letterSpacing: 1.4, color: 'var(--tf-ink-mute)' }}>→</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ── Manifesto strip ───────────────────────────────────────────────
window.TFManifesto = function TFManifesto() {
  return (
    <section style={{ padding: '120px 48px', background: 'var(--tf-ink)', color: 'var(--tf-paper)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <window.TFEyebrow color="var(--tf-accent-light)">◆ 03 / Маніфест</window.TFEyebrow>
        <div style={{ fontFamily: 'var(--tf-display)', fontWeight: 300, fontSize: 'clamp(36px, 4.4vw, 52px)', letterSpacing: -1.2, lineHeight: 1.2 }}>
          Ми не робимо <em style={{ color: 'var(--tf-accent-light)', fontWeight: 400 }}>трендів</em>.
          Ми робимо поверхні, які <em style={{ color: 'var(--tf-accent-light)', fontWeight: 400 }}>залишаються</em>
          {' '}коли тренди сходять.
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0, marginTop: 80, borderTop: '1px solid var(--tf-line-on-dark)' }}>
          <div style={{ padding: '32px 24px 0 0', borderRight: '1px solid var(--tf-line-on-dark)' }}>
            <div style={{ fontFamily: 'var(--tf-display)', fontWeight: 300, fontSize: 64, letterSpacing: -1, color: 'var(--tf-paper)', lineHeight: 1 }}>22</div>
            <div style={{ fontFamily: 'var(--tf-mono)', fontSize: 11, letterSpacing: 1.6, color: 'var(--tf-accent-light)', textTransform: 'uppercase', marginTop: 14 }}>МІСТА УКРАЇНИ</div>
          </div>
          <div style={{ padding: '32px 24px 0 32px', borderRight: '1px solid var(--tf-line-on-dark)' }}>
            <div style={{ fontFamily: 'var(--tf-display)', fontWeight: 300, fontSize: 64, letterSpacing: -1, color: 'var(--tf-paper)', lineHeight: 1 }}>25</div>
            <div style={{ fontFamily: 'var(--tf-mono)', fontSize: 11, letterSpacing: 1.6, color: 'var(--tf-accent-light)', textTransform: 'uppercase', marginTop: 14 }}>РОКІВ ГАРАНТІЇ</div>
          </div>
          <div style={{ padding: '32px 0 0 32px' }}>
            <div style={{ fontFamily: 'var(--tf-display)', fontWeight: 300, fontSize: 64, letterSpacing: -1, color: 'var(--tf-paper)', lineHeight: 1 }}>0</div>
            <div style={{ fontFamily: 'var(--tf-mono)', fontSize: 11, letterSpacing: 1.6, color: 'var(--tf-accent-light)', textTransform: 'uppercase', marginTop: 14 }}>ВНУТРІШНІ ЕМІСІЇ ЛОС</div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ── Footer ────────────────────────────────────────────────────────
window.TFFooter = function TFFooter() {
  return (
    <footer style={{ padding: '80px 48px 48px', background: 'var(--tf-paper)', borderTop: '1px solid var(--tf-line)' }}>
      <div style={{ maxWidth: 1300, margin: '0 auto', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src="../../assets/logomark-sharp.png?v=1777279460257" alt="" style={{ height: 40, width: 'auto', display: 'block' }} />
            <div style={{ fontFamily: 'var(--tf-display)', fontWeight: 300, fontSize: 32, letterSpacing: -0.8 }}>Terraform<span style={{ color: 'var(--tf-accent)', fontStyle: 'italic', fontWeight: 400 }}>.</span></div>
          </div>
          <p style={{ fontFamily: 'var(--tf-sans)', fontSize: 13, color: 'var(--tf-ink-soft)', maxWidth: 320, marginTop: 16, lineHeight: 1.55 }}>
            SPC-панелі. Хмельницький, Україна. <em style={{ color: 'var(--tf-accent)', fontStyle: 'italic' }}>Зроблено надовго.</em>
          </p>
        </div>
        {[
          { h: 'Продукт', l: ['Колекція', 'Технологія', 'Догляд', 'Гарантія'] },
          { h: 'Партнерам', l: ['Дилерам', 'Архітекторам', 'Технічна документація'] },
          { h: 'Контакти', l: ['+38 044 000 0000', 'hello@terraform.ua', 'м. Хмельницький'] },
        ].map((c, i) => (
          <div key={i}>
            <div style={{ fontFamily: 'var(--tf-mono)', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--tf-ink-mute)', marginBottom: 16 }}>{c.h}</div>
            {c.l.map((x, j) => (
              <div key={j} style={{ fontFamily: 'var(--tf-sans)', fontSize: 13, color: 'var(--tf-ink-soft)', marginBottom: 8 }}>{x}</div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ maxWidth: 1300, margin: '64px auto 0', paddingTop: 24, borderTop: '1px solid var(--tf-line)', display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--tf-mono)', fontSize: 11, color: 'var(--tf-ink-mute)', letterSpacing: 1.2 }}>
        <span>© 2026 TERRAFORM UKRAINE</span>
        <span>v1.0 / EDITORIAL</span>
      </div>
    </footer>
  );
};
