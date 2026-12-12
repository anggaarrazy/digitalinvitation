(function () {
  "use strict";
  var C = window.UNDANGAN || {};
  var params = new URLSearchParams(location.search);

  // Tema: ?tema=pastel di link mengalahkan config (berguna untuk demo)
  var theme = (params.get("tema") || C.tema || "olive").toLowerCase();
  if (theme !== "olive" && theme !== "pastel") theme = "olive";
  document.body.dataset.theme = theme;
  document.querySelectorAll("[data-asset]").forEach(function (img) {
    img.src = "assets/" + theme + "/" + img.dataset.asset;
  });

  // ---------- tanggal ----------
  var HARI = ["MINGGU", "SENIN", "SELASA", "RABU", "KAMIS", "JUMAT", "SABTU"];
  var BULAN = ["JANUARI", "FEBRUARI", "MARET", "APRIL", "MEI", "JUNI", "JULI", "AGUSTUS", "SEPTEMBER", "OKTOBER", "NOVEMBER", "DESEMBER"];
  var target = new Date(C.tanggalAcara || Date.now());
  // tampilkan sesuai WIB walau dibuka dari zona waktu lain
  var wib = new Date(target.getTime() + 7 * 3600000);
  var pad = function (n) { return String(n).padStart(2, "0"); };

  var W = C.mempelaiWanita || {}, P = C.mempelaiPria || {};
  var acara = C.acara || [];
  var data = {
    pasangan: (W.panggilan || "") + " & " + (P.panggilan || ""),
    monogram: C.monogram || "",
    tanggalPendek: HARI[wib.getUTCDay()] + " · " + pad(wib.getUTCDate()) + "." + pad(wib.getUTCMonth() + 1) + "." + wib.getUTCFullYear(),
    hari: HARI[wib.getUTCDay()],
    tanggal: wib.getUTCDate(),
    bulan: BULAN[wib.getUTCMonth()],
    tahun: wib.getUTCFullYear(),
    tempatUtama: acara.length ? acara[acara.length - 1].tempat : "",
    "wanita.namaLengkap": W.namaLengkap, "wanita.orangTua": W.orangTua,
    "pria.namaLengkap": P.namaLengkap, "pria.orangTua": P.orangTua,
    kalimatPembuka: C.kalimatPembuka, keteranganFoto: C.keteranganFoto,
    dressCode: C.dressCode, kalimatPenutup: C.kalimatPenutup, batasRSVP: C.batasRSVP,
  };
  document.querySelectorAll("[data-bind]").forEach(function (el) {
    var v = data[el.dataset.bind];
    if (v != null) el.textContent = v;
  });
  document.title = "Undangan Pernikahan " + data.pasangan;

  // ---------- nama tamu: ?to=Budi+Santoso ----------
  var guest = params.get("to") || params.get("kepada");
  if (guest) {
    document.getElementById("guestName").textContent = guest.slice(0, 60);
    document.getElementById("rsvpName").value = guest.slice(0, 60);
  }

  // ---------- foto & video ----------
  var foto = C.foto || {};
  document.querySelectorAll("[data-photo]").forEach(function (slot) {
    var src = foto[slot.dataset.photo];
    if (!src) return;
    var media;
    if (/\.(mp4|webm|mov)$/i.test(src)) {
      media = document.createElement("video");
      media.muted = true; media.loop = true; media.autoplay = true; media.playsInline = true;
      media.setAttribute("playsinline", "");
    } else {
      media = document.createElement("img");
      media.alt = "";
      media.loading = "lazy";
    }
    media.src = src;
    media.onerror = function () { media.remove(); };
    slot.appendChild(media);
  });

  // ---------- acara ----------
  var ev = document.getElementById("events");
  acara.forEach(function (a) {
    var d = document.createElement("div");
    d.className = "event";
    ["h3", "p", "small"].forEach(function (tag, i) {
      var e = document.createElement(tag);
      e.textContent = [a.nama, a.waktu, a.tempat][i] || "";
      d.appendChild(e);
    });
    ev.appendChild(d);
  });
  if (acara.length === 1) ev.style.gridTemplateColumns = "1fr";
  document.getElementById("mapsLink").href = C.linkMaps || "#";

  // Google Calendar
  var end = new Date(target.getTime() + 6 * 3600000);
  var gcal = function (d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); };
  document.getElementById("calLink").href =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=" + encodeURIComponent("Pernikahan " + data.pasangan) +
    "&dates=" + gcal(target) + "/" + gcal(end) +
    "&location=" + encodeURIComponent(acara.map(function (a) { return a.tempat + ", " + (a.alamat || ""); }).join(" | "));

  // ---------- rekening ----------
  var acc = document.getElementById("accounts");
  var list = C.rekening || [];
  if (!list.length) document.getElementById("giftSection").remove();
  list.forEach(function (r) {
    var box = document.createElement("div");
    box.className = "account";
    var b = document.createElement("p"); b.className = "account__bank"; b.textContent = r.bank + " · a.n. " + r.atasNama;
    var n = document.createElement("p"); n.className = "account__no"; n.textContent = r.nomor;
    var btn = document.createElement("button"); btn.type = "button"; btn.className = "btn"; btn.textContent = "SALIN NOMOR";
    btn.addEventListener("click", function () {
      var done = function () { btn.textContent = "TERSALIN"; setTimeout(function () { btn.textContent = "SALIN NOMOR"; }, 2000); };
      if (navigator.clipboard) navigator.clipboard.writeText(String(r.nomor).replace(/\s/g, "")).then(done, done);
      else done();
    });
    box.append(b, n, btn);
    acc.appendChild(box);
  });

  // ---------- RSVP via WhatsApp ----------
  document.getElementById("rsvpForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("rsvpName").value.trim();
    if (!name) { document.getElementById("rsvpName").focus(); return; }
    var hadir = (document.querySelector('input[name="hadir"]:checked') || {}).value || "";
    var msg = document.getElementById("rsvpMsg").value.trim();
    var text = "Halo " + data.pasangan + ", saya " + name + ".\n" +
      "Konfirmasi: " + hadir + " (" + document.getElementById("rsvpCount").value + ")." +
      (msg ? "\n\nUcapan: " + msg : "");
    window.open("https://wa.me/" + String(C.nomorWhatsApp || "").replace(/\D/g, "") + "?text=" + encodeURIComponent(text), "_blank", "noopener");
  });

  // ---------- musik ----------
  var audio = document.getElementById("bgm");
  var musicBtn = document.getElementById("musicBtn");
  if (C.musik) {
    audio.src = C.musik;
    musicBtn.addEventListener("click", function () {
      if (audio.paused) audio.play().catch(function () {}); else audio.pause();
    });
    audio.addEventListener("play", function () { musicBtn.classList.add("is-playing"); });
    audio.addEventListener("pause", function () { musicBtn.classList.remove("is-playing"); });
  }

  // ---------- buka amplop ----------
  var envelope = document.getElementById("envelope");
  var openBtn = document.getElementById("openInvite");
  document.getElementById("seal").addEventListener("click", function () {
    envelope.classList.add("is-open");
    document.getElementById("hint").hidden = true;
    setTimeout(function () { openBtn.hidden = false; openBtn.focus({ preventScroll: true }); }, 1300);
    if (C.musik) { musicBtn.hidden = false; audio.play().catch(function () {}); }
  });
  openBtn.addEventListener("click", function () {
    var invite = document.getElementById("invite");
    invite.hidden = false;
    document.body.classList.remove("is-locked");
    invite.scrollIntoView({ behavior: "smooth" });
  });

  // ---------- hitung mundur ----------
  function tick() {
    var ms = Math.max(0, target - Date.now());
    var s = Math.floor(ms / 1000);
    document.getElementById("cdDays").textContent = Math.floor(s / 86400);
    document.getElementById("cdHours").textContent = pad(Math.floor(s / 3600) % 24);
    document.getElementById("cdMins").textContent = pad(Math.floor(s / 60) % 60);
    document.getElementById("cdSecs").textContent = pad(s % 60);
  }
  tick(); setInterval(tick, 1000);

  // ---------- animasi muncul saat scroll ----------
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { threshold: 0.15 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
  }
})();
