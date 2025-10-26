// src/components/namaAnalyzer.jsx
import React, { useState } from "react";

const NamaAnalyzer = () => {
    const [nama, setNama] = useState("");
    const [harga, setHarga] = useState(0);
    const [panjangNama, setPanjangNama] = useState(0);
    const [total, setTotal] = useState(0);

    const handleSubmit = (e) => {
        e.preventDefault();

        //menghapus spasi di awal dan akhir nama untuk menghitung jumlah huruf
        const namaTanpaSpasi = nama.replace(/\s+/g, " ");
        const panjangNamaBaru = namaTanpaSpasi.length;

        //menghitung jumlah kata dengan memisahkan berdasarkan spasi
        const kataArray = namaTanpaSpasi.trim().split(/\s+/);

        //mengupdate state
        setPanjangNama(panjangNamaBaru);
        setTotal(harga - (harga * panjangNamaBaru) / 100);
    };

    return (
        <div style={{ margin: "50px auto ", textAlign: "center" }}>
            <h2>Program diskon berdasakan nama panjang</h2>
            <form onSubmit={handleSubmit}>
                <label>
                    Masukan Total Belanjaan :
                    <input type="number" onChange={(e) => setHarga(e.target.value)} placeholder="Masukan Total Belanja" style={{ marginLeft: "10px" }} />
                </label>
                <br></br>
                <label>
                    Masukan Nama :
                    <input type="text" onChange={(e) => setNama(e.target.value)} placeholder="Masukan nama " style={{ marginLeft: "10px" }} />
                </label>
                <br></br>
                <button type="submit" style={{ marginTop: "10px" }}>
                    Hitung
                </button>
            </form>
            <div style={{ marginTop: "20px" }}>
                <p>Panjang Nama (tanpa spasi): {panjangNama}</p>
                <p>Total diskon yang didapatkan : {panjangNama} %</p>
                <p> Harga Setelah Diskon : Rp.{total}</p>
            </div>
        </div>
    );
};

export default NamaAnalyzer;
