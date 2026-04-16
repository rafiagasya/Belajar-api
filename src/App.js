import { useState, useEffect } from "react";
import "./App.css";

const API = "http://localhost:8080";

export default function App() {
    const [produk, setProduk] = useState([]);
    const [keranjang, setKeranjang] = useState([]);
    const [search, setSearch] = useState("");
    const [kategori, setKategori] = useState("Semua");
    const [showKeranjang, setShowKeranjang] = useState(false);

    useEffect(() => {
        fetch(`${API}/produk`)
            .then(res => res.json())
            .then(data => setProduk(data))
            .catch(() => setProduk([]));
    }, []);

    const tambahKeranjang = (item) => {
        setKeranjang(prev => {
            const ada = prev.find(p => p.id === item.id);
            if (ada) return prev.map(p => p.id === item.id ? {...p, qty: p.qty + 1} : p);
            return [...prev, {...item, qty: 1}];
        });
    };

    const hapusKeranjang = (id) => {
        setKeranjang(prev => prev.filter(p => p.id !== id));
    };

    const totalKeranjang = keranjang.reduce((a, b) => a + b.qty, 0);
    const totalHarga = keranjang.reduce((a, b) => a + (b.harga * b.qty), 0);

    const filtered = produk.filter(p =>
        p.nama.toLowerCase().includes(search.toLowerCase()) &&
        (kategori === "Semua" || p.kategori === kategori)
    );

    const kategoriList = ["Semua", "Elektronik", "Fashion", "Makanan", "Olahraga"];

    return (
        <div>
            {/* NAVBAR ATAS */}
            <nav className="navbar">
                <div className="navbar-logo">🛒 <span>TokoKu</span></div>
                <div className="navbar-location">📍 Kirim ke<br/><b>Indonesia</b></div>
                <div className="search-wrapper">
                    <select className="search-select">
                        <option>Semua</option>
                        {kategoriList.slice(1).map(k => <option key={k}>{k}</option>)}
                    </select>
                    <input className="search-bar" placeholder="Cari produk..."
                           value={search} onChange={e => setSearch(e.target.value)} />
                    <button className="search-btn">🔍</button>
                </div>
                <div className="navbar-right">
                    <div className="nav-item">Halo, Masuk<br/><b>Akun & Daftar</b></div>
                    <div className="nav-item">Pengembalian<br/><b>& Pesanan</b></div>
                    <div className="nav-cart" onClick={() => setShowKeranjang(!showKeranjang)}>
                        🛒 <span className="cart-count">{totalKeranjang}</span><br/><b>Keranjang</b>
                    </div>
                </div>
            </nav>

            {/* NAVBAR2 */}
            <div className="navbar2">
                <span className="nav2-all">☰ Semua</span>
                {["Penawaran Hari Ini", "Elektronik", "Fashion", "Makanan", "Olahraga", "Prime"].map(k => (
                    <span key={k} className="nav2-item" onClick={() => setKategori(k === "Penawaran Hari Ini" ? "Semua" : k)}>
            {k}
          </span>
                ))}
            </div>

            {/* BANNER */}
            <div className="banner">
                <div className="banner-text">
                    <h2>🔥 Penawaran Terbaik Hari Ini</h2>
                    <p>Hemat hingga 50% untuk produk pilihan</p>
                    <button className="banner-btn">Lihat Semua Penawaran</button>
                </div>
            </div>

            {/* MAIN CONTENT */}
            <div className="main-layout">
                {/* SIDEBAR */}
                <aside className="sidebar">
                    <h3>Department</h3>
                    <ul className="sidebar-list">
                        {kategoriList.map(k => (
                            <li key={k} className={kategori === k ? "active" : ""}
                                onClick={() => setKategori(k)}>{k}</li>
                        ))}
                    </ul>

                    <hr/>
                    <h3>Customer Reviews</h3>
                    <div className="star-filter">
                        {[4,3,2,1].map(s => (
                            <div key={s} className="star-row">
                                {"★".repeat(s)}{"☆".repeat(4-s)} & ke atas
                            </div>
                        ))}
                    </div>

                    <hr/>
                    <h3>Diskon</h3>
                    <div className="discount-filter">
                        <div>10% ke atas</div>
                        <div>25% ke atas</div>
                        <div>50% ke atas</div>
                        <div>70% ke atas</div>
                    </div>
                </aside>

                {/* PRODUK */}
                <div className="content">
                    <div className="result-info">
                        {filtered.length} hasil untuk "{kategori === "Semua" ? "semua produk" : kategori}"
                    </div>
                    <div className="produk-grid">
                        {filtered.map((p, i) => {
                            const diskon = [13, 23, 20, 50, 11, 30][i % 6];
                            const hargaAsli = Math.round(p.harga / (1 - diskon/100));
                            return (
                                <div key={p.id} className="produk-card">
                                    <div className="badge-diskon">{diskon}% off</div>
                                    <div className="badge-deal">Penawaran Terbatas</div>
                                    <img src={p.gambar} alt={p.nama} className="produk-img"
                                         onError={e => e.target.src = "https://via.placeholder.com/200x200?text=No+Image"} />
                                    <div className="produk-info">
                                        <h3 className="produk-nama">{p.nama}</h3>
                                        <div className="stars">★★★★☆ <span className="review-count">(128)</span></div>
                                        <div className="harga-wrapper">
                                            <span className="diskon-pct">{diskon}% off</span>
                                            <div>
                                                <span className="harga-asli">Rp {hargaAsli.toLocaleString("id-ID")}</span>
                                                <span className="harga-sekarang">Rp {p.harga.toLocaleString("id-ID")}</span>
                                            </div>
                                        </div>
                                        <div className="pengiriman">✓ Gratis Ongkir</div>
                                        <button className="btn-tambah" onClick={() => tambahKeranjang(p)}>
                                            Tambah ke Keranjang
                                        </button>
                                        <button className="btn-beli">Beli Sekarang</button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* KERANJANG POPUP */}
            {showKeranjang && (
                <div className="keranjang-popup">
                    <h3>🛒 Keranjang Belanja</h3>
                    {keranjang.length === 0 ? <p className="empty-cart">Keranjang kosong</p> : (
                        <>
                            {keranjang.map(item => (
                                <div key={item.id} className="keranjang-item">
                                    <div className="ki-nama">{item.nama}</div>
                                    <div className="ki-detail">
                                        <span>x{item.qty}</span>
                                        <span>Rp {(item.harga * item.qty).toLocaleString("id-ID")}</span>
                                        <button onClick={() => hapusKeranjang(item.id)} className="ki-hapus">✕</button>
                                    </div>
                                </div>
                            ))}
                            <div className="keranjang-total">
                                Subtotal: <b>Rp {totalHarga.toLocaleString("id-ID")}</b>
                            </div>
                            <button className="btn-checkout">Lanjut ke Pembayaran</button>
                        </>
                    )}
                </div>
            )}

            {/* FOOTER */}
            <footer className="footer">
                <div className="footer-links">
                    <span>Tentang Kami</span>
                    <span>Karir</span>
                    <span>Hubungi Kami</span>
                    <span>Kebijakan Privasi</span>
                </div>
                <p>© 2026 TokoKu — Belanja Mudah, Harga Terjangkau</p>
            </footer>
        </div>
    );
}