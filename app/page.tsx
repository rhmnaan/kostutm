"use client";

import { useState } from "react";

/* =========================================================
   DATA DUMMY — nanti tinggal diganti hasil fetch dari Supabase
   ========================================================= */
const KOST_DATA = [
  {
    id: 1,
    nama: "Kost Salera Putri",
    jenis: "Putri",
    harga: 450000,
    jarakMeter: 150,
    fasilitas: ["Wifi", "AC", "K. Mandi Dalam"],
    status: "tersedia",
  },
  {
    id: 2,
    nama: "Kost Camplong Residence",
    jenis: "Putra",
    harga: 350000,
    jarakMeter: 400,
    fasilitas: ["Wifi", "Dapur Bersama"],
    status: "tersedia",
  },
  {
    id: 3,
    nama: "Kost Bunga Garam",
    jenis: "Campur",
    harga: 600000,
    jarakMeter: 700,
    fasilitas: ["Wifi", "AC", "Laundry", "Parkir Motor"],
    status: "penuh",
  },
  {
    id: 4,
    nama: "Kost Suramadu View",
    jenis: "Putri",
    harga: 500000,
    jarakMeter: 950,
    fasilitas: ["Wifi", "K. Mandi Dalam", "Parkir Motor"],
    status: "tersedia",
  },
  {
    id: 5,
    nama: "Kost Trunojoyo Asri",
    jenis: "Putra",
    harga: 400000,
    jarakMeter: 1200,
    fasilitas: ["Wifi", "Dapur Bersama", "Parkir Motor"],
    status: "tersedia",
  },
];

const JENIS_OPTIONS = ["Semua", "Putra", "Putri", "Campur"];

function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

function formatJarak(meter) {
  return meter < 1000 ? `${meter} m dari kampus` : `${(meter / 1000).toFixed(1)} km dari kampus`;
}

/* =========================================================
   Signature element — mistar jarak ke kampus
   ========================================================= */
function MistarJarak({ data }) {
  const maxJarak = 1500;
  return (
    <div className="relative mt-10 rounded-2xl border border-[#e4dcc8] bg-[#FBF9F3] p-6">
      <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#8a6b2f]">
        Peta jarak dari Gerbang UTM
      </p>
      <div className="relative h-14">
        {/* garis mistar */}
        <div className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 bg-[#d8cba6]" />
        {/* titik kampus */}
        <div className="absolute left-0 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
          <div className="h-4 w-4 rounded-full bg-[#16324F] ring-4 ring-[#16324F]/15" />
          <span className="mt-2 whitespace-nowrap text-[11px] font-medium text-[#16324F]">
            Kampus UTM
          </span>
        </div>
        {/* titik-titik kost */}
        {data.map((k) => {
          const posisi = Math.min((k.jarakMeter / maxJarak) * 100, 96);
          return (
            <div
              key={k.id}
              className="group absolute top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
              style={{ left: `${posisi}%` }}
            >
              <div className="h-3 w-3 rounded-full bg-[#B8542E] transition-transform group-hover:scale-125" />
              <span className="mt-2 max-w-[80px] truncate text-[10px] text-[#6b5b3e] opacity-0 transition-opacity group-hover:opacity-100">
                {k.nama}
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex justify-between text-[11px] text-[#a3906a]">
        <span>0 m</span>
        <span>1,5 km+</span>
      </div>
    </div>
  );
}

/* =========================================================
   Kartu kost
   ========================================================= */
function KartuKost({ kost }) {
  const penuh = kost.status === "penuh";
  return (
    <div className="group overflow-hidden rounded-2xl border border-[#e4dcc8] bg-white transition-shadow hover:shadow-[0_8px_30px_-12px_rgba(22,50,79,0.25)]">
      <div className="relative h-36 bg-gradient-to-br from-[#16324F] via-[#2c5478] to-[#B8542E]">
        <span
          className={`absolute right-3 top-3 rounded-full px-3 py-1 text-[11px] font-semibold ${
            penuh ? "bg-[#24211C]/70 text-white" : "bg-[#D9A441] text-[#24211C]"
          }`}
        >
          {penuh ? "Penuh" : "Tersedia"}
        </span>
      </div>
      <div className="p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-[#B8542E]">
          {kost.jenis}
        </p>
        <h3 className="mt-1 font-serif text-lg font-semibold text-[#16324F]">{kost.nama}</h3>
        <p className="mt-1 text-sm text-[#6b5b3e]">{formatJarak(kost.jarakMeter)}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {kost.fasilitas.map((f) => (
            <span
              key={f}
              className="rounded-full bg-[#F7F5F0] px-2.5 py-1 text-[11px] text-[#24211C]"
            >
              {f}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#eee6d3] pt-3">
          <span className="font-serif text-base font-semibold text-[#16324F]">
            {formatRupiah(kost.harga)}
            <span className="text-xs font-normal text-[#6b5b3e]"> /bulan</span>
          </span>
          <button
            disabled={penuh}
            className="rounded-full bg-[#16324F] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0F2438] disabled:cursor-not-allowed disabled:bg-[#c7c1b2]"
          >
            Lihat Detail
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   Halaman utama
   ========================================================= */
export default function HomePage() {
  const [jenisFilter, setJenisFilter] = useState("Semua");
  const [query, setQuery] = useState("");

  const hasil = KOST_DATA.filter((k) => {
    const cocokJenis = jenisFilter === "Semua" || k.jenis === jenisFilter;
    const cocokQuery = k.nama.toLowerCase().includes(query.toLowerCase());
    return cocokJenis && cocokQuery;
  });

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#24211C]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');
        .font-serif { font-family: 'Fraunces', serif; }
        body, .font-body { font-family: 'Plus Jakarta Sans', sans-serif; }
      `}</style>

      {/* NAVBAR */}
      <header className="sticky top-0 z-10 border-b border-[#e4dcc8] bg-[#F7F5F0]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="font-serif text-xl font-semibold text-[#16324F]">
            Kost<span className="text-[#B8542E]">UTM</span>
          </span>
          <button className="rounded-full border border-[#16324F] px-4 py-1.5 text-sm font-medium text-[#16324F] transition-colors hover:bg-[#16324F] hover:text-white">
            Daftarkan Kost
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-6xl px-6 pb-4 pt-14">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B8542E]">
          Bangkalan · Madura
        </p>
        <h1 className="mt-3 max-w-2xl font-serif text-4xl font-semibold leading-tight text-[#16324F] sm:text-5xl">
          Cari kost dekat Kampus UTM, tanpa muter-muter Bangkalan.
        </h1>
        <p className="mt-4 max-w-xl text-[#5a4f3a]">
          Semua kost di sekitar kampus, lengkap dengan jarak, harga, dan fasilitas —
          biar kamu tinggal pilih, bukan tinggal capek.
        </p>

        {/* SEARCH BAR */}
        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#e4dcc8] bg-white p-3 sm:flex-row sm:items-center">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama kost..."
            className="flex-1 rounded-xl border border-transparent bg-[#F7F5F0] px-4 py-2.5 text-sm outline-none focus:border-[#16324F]"
          />
          <div className="flex gap-2 overflow-x-auto">
            {JENIS_OPTIONS.map((opt) => (
              <button
                key={opt}
                onClick={() => setJenisFilter(opt)}
                className={`whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  jenisFilter === opt
                    ? "bg-[#16324F] text-white"
                    : "bg-[#F7F5F0] text-[#5a4f3a] hover:bg-[#eee6d3]"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <MistarJarak data={KOST_DATA} />
      </section>

      {/* LISTING */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-10">
        <div className="mb-5 flex items-baseline justify-between">
          <h2 className="font-serif text-xl font-semibold text-[#16324F]">
            {hasil.length} kost ditemukan
          </h2>
        </div>

        {hasil.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#d8cba6] bg-white py-16 text-center text-[#8a7d5f]">
            Belum ada kost yang cocok. Coba ganti kata kunci atau filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {hasil.map((kost) => (
              <KartuKost key={kost.id} kost={kost} />
            ))}
          </div>
        )}
      </section>

      <footer className="border-t border-[#e4dcc8] py-8 text-center text-xs text-[#8a7d5f]">
        Kost UTM — dibuat untuk memudahkan mahasiswa baru di sekitar kampus.
      </footer>
    </div>
  );
}