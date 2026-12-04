import { mkdirSync, writeFileSync } from "node:fs";

// Cerita pendek terpilih: "Kamera Kedelapan"
// Ditulis sebagai string literal agar output 100% deterministik:
// tanpa membaca file lain, tanpa network, tanpa randomness.
const STORY = `Pak Wiryo menjual foto keliling Pasar Beringharjo dengan tujuh kamera tergantung di lehernya. Kamera kedelapan, yang paling kecil dan berkarat, tidak pernah ia pakai. Suatu pagi, putrinya yang berusia tujuh tahun, Laras, merebut kamera itu: 'Ayah tidak pernah ada di foto!' Pak Wiryo merebutnya kembali, tapi terlambat. Di layar kecil kamera itu, ia melihat bangku pasar itu kosong — tujuh kameranya tergantung di sandaran, dan di atasnya tergeletak foto Laras yang sudah menguning. Ia menyelipkan kamera itu ke saku. Malam itu, untuk pertama kalinya dalam dua puluh tahun, ia pulang sebelum pasar tutup, menggendong Laras yang tertidur, dan memotretnya dengan kamera biasa.`;

// Hardening: tolak cerita kosong atau melebihi batas 1000 karakter.
if (STORY.length < 1 || STORY.length > 1000 || STORY.trim() === "") {
  console.error(
    `STORY tidak valid: panjang ${STORY.length} karakter (harus 1-1000, bukan whitespace saja).`
  );
  process.exit(1);
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", STORY, "utf8");
} catch (err) {
  console.error("Gagal menulis /output/entry.txt:", err);
  process.exit(1);
}

console.log(`Berhasil menulis /output/entry.txt (${STORY.length} karakter).`);
