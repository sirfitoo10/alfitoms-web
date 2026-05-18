export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom right, #050816, #0f172a)",
        color: "white",
        fontFamily: "Arial",
        padding: "40px",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "60px",
            color: "#00ffff",
            marginBottom: "10px",
          }}
        >
          ALFITO MUZZAMIL
        </h1>

        <p
          style={{
            color: "#94a3b8",
            fontSize: "20px",
            marginBottom: "10px",
          }}
        >
          Indonesia • Crypto • Airdrop • Degen Meme Coins
        </p>

        <p
          style={{
            color: "#64748b",
            marginBottom: "50px",
          }}
        >
          GitHub: sirfitoo10
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
            marginBottom: "50px",
          }}
        >
          <div
            style={{
              background: "#111827",
              padding: "30px",
              borderRadius: "20px",
              border: "1px solid #1e293b",
            }}
          >
            <h2 style={{ color: "#00ffff" }}>Crypto</h2>

            <p style={{ color: "#cbd5e1" }}>
              Exploring blockchain ecosystem and Web3 trends.
            </p>
          </div>

          <div
            style={{
              background: "#111827",
              padding: "30px",
              borderRadius: "20px",
              border: "1px solid #1e293b",
            }}
          >
            <h2 style={{ color: "#ff00ff" }}>Airdrop Hunter</h2>

            <p style={{ color: "#cbd5e1" }}>
              Farming testnets and discovering early projects.
            </p>
          </div>

          <div
            style={{
              background: "#111827",
              padding: "30px",
              borderRadius: "20px",
              border: "1px solid #1e293b",
            }}
          >
            <h2 style={{ color: "#00ff99" }}>Degen Meme Coins</h2>

            <p style={{ color: "#cbd5e1" }}>
              Love meme culture and hunting viral communities early.
            </p>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "15px",
            flexWrap: "wrap",
          }}
        >
          <a
            href="https://instagram.com/alfitoms"
            target="_blank"
            style={{
              background: "#e1306c",
              color: "white",
              padding: "14px 28px",
              borderRadius: "12px",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Instagram
          </a>

          <a
            href="https://t.me/alfitoms"
            target="_blank"
            style={{
              background: "#229ED9",
              color: "white",
              padding: "14px 28px",
              borderRadius: "12px",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Telegram
          </a>

          <a
            href="https://web.facebook.com/muhammad.m.saputra.330/"
            target="_blank"
            style={{
              background: "#1877f2",
              color: "white",
              padding: "14px 28px",
              borderRadius: "12px",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Facebook
          </a>

          <a
            href="https://github.com/sirfitoo10"
            target="_blank"
            style={{
              background: "#24292e",
              color: "white",
              padding: "14px 28px",
              borderRadius: "12px",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  )
}