export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background: '#080a0c', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: '#f97316' }}>
                <span className="text-black font-black text-xs">FGF</span>
              </div>
              <div>
                <div className="font-black text-white text-sm uppercase tracking-wider">FGF Hot Shot</div>
                <div className="text-[9px] text-text-muted uppercase tracking-[0.2em]">Dispatch Network</div>
              </div>
            </div>
            <p className="text-text-muted text-sm leading-relaxed max-w-xs">
              The highest-paying Hot Shot dispatch network in the country.
              Built for owner-operators, run by industry veterans.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-bold text-text-muted uppercase tracking-widest mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Live Loads', href: '#live-map' },
                { label: 'Why FGF', href: '#why-us' },
                { label: 'About Us', href: '#about' },
                { label: 'Driver Stats', href: '#stats' },
                { label: 'Apply Now', href: '#apply' },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-text-muted hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold text-text-muted uppercase tracking-widest mb-5">Contact</h4>
            <ul className="space-y-3">
              {[
                { label: 'dispatch@fgfhotshot.com', href: 'mailto:dispatch@fgfhotshot.com' },
                { label: '1-800-555-0199', href: 'tel:+18005550199' },
                { label: 'Dispatch: 24/7 · All shifts', href: '#' },
              ].map((c) => (
                <li key={c.label}>
                  <a href={c.href} className="text-sm text-text-muted hover:text-white transition-colors">
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <p className="text-xs text-text-muted">© {year} FGF Hot Shot Dispatch. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service'].map((item) => (
              <a key={item} href="#" className="text-xs text-text-muted hover:text-white transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
