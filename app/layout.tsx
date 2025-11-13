import "./globals.css";

export const metadata = {
  title: "NeuroBridge AI",
  description: "Multilingual Cognitive Engine — NeuroBridge AI",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ padding: 24, maxWidth: 960, margin: "0 auto", fontFamily: "Inter, Arial, sans-serif" }}>
        <header style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 20 }}>
          <div style={{ width: 48, height: 48, borderRadius: 8, background: "#111827", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>
            NB
          </div>
          <div>
            <h1 style={{ margin: 0 }}>NeuroBridge AI</h1>
            <p style={{ margin: "4px 0 0", color: "#6b7280" }}>Multilingual cognitive engine — starter scaffold</p>
          </div>
        </header>

        <main>{children}</main>

        <footer style={{ marginTop: 48, color: "#9ca3af", fontSize: 13 }}>
          Built for Multilingual Hack — Starter scaffold. Add your keys to <code>.env.local</code>.
        </footer>
      </body>
    </html>
  );
}
