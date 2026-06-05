import { useState } from "react";
import MenuCard from "./MenuCard";

const daftarMenu = [
   { id:1, nama: "Nasgor goreng", harga: 15000, emoji: "🍛" },
   { id:2, nama: "Mie Ayam😋", harga: 13000, emoji: "🍜" },
   { id:3, nama: "Es Amer", harga: 5000, emoji: "🍺" },
   { id:4, nama: "Martabak Mani😋", harga: 13000, emoji: "🥞" }
];

function App() {
  const [pesanan, setPesanan] = useState([]);

  const [totalHarga, setTotalHarga] = useState(0);

  const handleTambahPesananan = (namaMenu, hargaMenu) => {
    setPesanan([...pesanan, namaMenu]);

    setTotalHarga(totalHarga + hargaMenu);
  };

  return (
    <div
    style={{
      display: "flex",
      gap: "50px",
      padding: "20px",
      fontFamily: "Arial, sans-serif"
    }}
    >
      <div style={{ flex: 1 }}>
        <h2>Menu Kantin😱</h2>

        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {daftarMenu.map((menu) => (
            <MenuCard
              key={menu.id}
              menu={menu}
              onTambah={handleTambahPesananan}
              />
          ))}
        </div>
      </div>

      <div style={{width: "300px", borderLeft: "2px solid #eee",
        paddingLeft: "20px"}}>
        <h2>Pesananmu🛒</h2>
        {pesanan.length === 0 ? (
          <p style={{color: "gray", fontStyle: "italic"}}>
            Cepet belii!!
          </p>
        ) : (
          <ul>
            {pesanan.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        )}

        <hr style={{margin:"20px 0"}}/>
        <h3 style={{color: "#d35400"}}>Total Harga: Rp {totalHarga}</h3>
      </div>

    </div>
  )
};

  
export default App;