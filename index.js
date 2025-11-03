// index.js
var express = require("express");
var app = express();

// Aktifkan CORS (Cross-Origin Resource Sharing)
// Ini diperlukan agar freeCodeCamp dapat menguji API Anda dari domain mereka
var cors = require("cors");
app.use(cors({ optionsSuccessStatus: 200 })); // some legacy browsers choke on 204

// Tampilkan halaman statis (index.html dari boilerplate)
app.use(express.static("public"));

// Rute dasar untuk halaman utama
app.get("/", function (req, res) {
  res.sendFile(__dirname + "/views/index.html");
});

// =======================================================
// === LOGIKA UTAMA ===
// =======================================================

// Rute API untuk penanganan tanggal
// :date? <- Tanda tanya (?) membuatnya menjadi parameter opsional
app.get("/api/:date?", (req, res) => {
  // 1. Ambil parameter tanggal dari URL
  const dateParam = req.params.date;
  let date;

  // 2. Logika untuk 3 skenario input
  if (!dateParam) {
    // SKENARIO 1: Parameter kosong (Tes 7 & 8)
    // Jika tidak ada parameter, gunakan waktu saat ini
    date = new Date();
  } else {
    // Cek apakah dateParam adalah angka (timestamp UNIX)
    if (/^\d+$/.test(dateParam)) {
      // SKENARIO 2: Parameter adalah timestamp UNIX (Tes 4)
      // Konversi string angka menjadi integer
      date = new Date(parseInt(dateParam));
    } else {
      // SKENARIO 3: Parameter adalah string tanggal (Tes 2, 3, 5)
      // Biarkan constructor Date() mem-parsing string tanggal
      date = new Date(dateParam);
    }
  }

  // 3. Logika untuk output (Respon JSON)
  // Cek apakah tanggal yang dihasilkan valid
  if (isNaN(date.getTime())) {
    // SKENARIO 4: Tanggal tidak valid (Tes 6)
    // new Date() akan menghasilkan "Invalid Date"
    res.json({ error: "Invalid Date" });
  } else {
    // SKENARIO 5: Tanggal valid (Tes 2, 3, 4, 7, 8)
    // Kembalikan objek JSON yang sesuai
    res.json({
      unix: date.getTime(), // Unix timestamp dalam milidetik
      utc: date.toUTCString(), // String tanggal dalam format GMT
    });
  }
});

// =======================================================
// === AKHIR DARI LOGIKA PROYEK ===
// =======================================================

// Jalankan server
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log("Your app is listening on port " + listener.address().port);
});
