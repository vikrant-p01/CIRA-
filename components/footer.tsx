export default function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-2">CIRA</h3>
            <p className="text-muted-foreground text-sm">Empowering citizens. Improving cities.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/report" className="hover:text-primary transition-colors">
                  Report Issue
                </a>
              </li>
              <li>
                <a href="/complaints" className="hover:text-primary transition-colors">
                  View Complaints
                </a>
              </li>
              <li>
                <a href="/admin/login" className="hover:text-primary transition-colors">
                  Admin Login
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Contact</h4>
            <p className="text-sm text-muted-foreground">support@cira.local</p>
            <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
          </div>
        </div>
        <div className="border-t border-border pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 City Issue Reporting App. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
