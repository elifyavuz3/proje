/* Pamuk'un Büyülü Pastanesi - Ana oyun betiği (kütüphanesiz) */

/* HTML öğelerini seçme bölümü */
const oyunTuvali = document.getElementById("oyunTuvali");
const cizim = oyunTuvali.getContext("2d");
const festivalTuvali = document.getElementById("festivalTuvali");
const festivalCizim = festivalTuvali.getContext("2d");

const ustPanel = document.getElementById("ustPanel");
const haritaDugmesi = document.getElementById("haritaDugmesi");
const toplamPuanGosterge = document.getElementById("toplamPuanGosterge");
const misafirGosterge = document.getElementById("misafirGosterge");
const sesDugmesi = document.getElementById("sesDugmesi");

const acilisEkrani = document.getElementById("acilisEkrani");
const haritaAcDugmesi = document.getElementById("haritaAcDugmesi");
const haritaEkrani = document.getElementById("haritaEkrani");
const bahceSecDugmesi = document.getElementById("bahceSecDugmesi");
const atolyeSecDugmesi = document.getElementById("atolyeSecDugmesi");
const butikSecDugmesi = document.getElementById("butikSecDugmesi");
const haritaBahceRekor = document.getElementById("haritaBahceRekor");
const haritaMisafirBilgi = document.getElementById("haritaMisafirBilgi");
const haritaButikBilgi = document.getElementById("haritaButikBilgi");
const haritaToplamRekor = document.getElementById("haritaToplamRekor");
const festivalOnizleDugmesi = document.getElementById("festivalOnizleDugmesi");
const sifirlaDugmesi = document.getElementById("sifirlaDugmesi");

const bahcePanel = document.getElementById("bahcePanel");
const bahcePuanGosterge = document.getElementById("bahcePuanGosterge");
const bahceSeviyeGosterge = document.getElementById("bahceSeviyeGosterge");
const komboGosterge = document.getElementById("komboGosterge");
const bahceRekorGosterge = document.getElementById("bahceRekorGosterge");
const kalkanGosterge = document.getElementById("kalkanGosterge");
const canGosterge = document.getElementById("canGosterge");
const kalpIkonlari = Array.from(canGosterge.querySelectorAll(".kalp-ikon"));
const bahceIpucu = document.getElementById("bahceIpucu");
const bahceBitisEkrani = document.getElementById("bahceBitisEkrani");
const bahceBitisBaslik = document.getElementById("bahceBitisBaslik");
const yeniRekorNotu = document.getElementById("yeniRekorNotu");
const sonBahcePuan = document.getElementById("sonBahcePuan");
const sonBahceRekor = document.getElementById("sonBahceRekor");
const tekrarDugmesi = document.getElementById("tekrarDugmesi");
const bahcedenHaritaya = document.getElementById("bahcedenHaritaya");

const atolyeEkrani = document.getElementById("atolyeEkrani");
const sabirCubugu = document.getElementById("sabirCubugu");
const atolyeSureBilgi = document.getElementById("atolyeSureBilgi");
const atolyeKalanPuan = document.getElementById("atolyeKalanPuan");
const musteriKarakter = document.getElementById("musteriKarakter");
const musteriIsim = document.getElementById("musteriIsim");
const balonYazi = document.getElementById("balonYazi");
const siparisOzet = document.getElementById("siparisOzet");
const pastaGeriBildirim = document.getElementById("pastaGeriBildirim");
const atolyePamukResim = document.getElementById("atolyePamukResim");
const pastaStandi = document.getElementById("pastaStandi");
const pastaKek = document.getElementById("pastaKek");
const pastaKrema = document.getElementById("pastaKrema");
const pastaSus = document.getElementById("pastaSus");
const secimOzet = document.getElementById("secimOzet");
const malzemeDugmeleri = Array.from(document.querySelectorAll(".malzeme-dugme"));
const temizleDugmesi = document.getElementById("temizleDugmesi");
const servisDugmesi = document.getElementById("servisDugmesi");

const butikEkrani = document.getElementById("butikEkrani");
const butikKartlari = document.getElementById("butikKartlari");
const butiktenHaritaya = document.getElementById("butiktenHaritaya");

const festivalEkrani = document.getElementById("festivalEkrani");
const mumlar = Array.from(document.querySelectorAll("#mumSirasi .mum"));
const festivalPuan = document.getElementById("festivalPuan");
const festivalRekor = document.getElementById("festivalRekor");
const festivalYeniDugme = document.getElementById("festivalYeniDugme");
const festivalHaritaDugme = document.getElementById("festivalHaritaDugme");

/* Göreli görsel yolları ve ön yükleme */
const gorselYollari = {
  arkaplan: "resimler/arkaplan.png.jpeg",
  tavsan: "resimler/tavsan.png",
  tavsanAsci: "resimler/tavsan-asci.png",
  tavsanPrenses: "resimler/tavsan-prenses.png",
  habibeHoca: "resimler/habibe-hoca.png..png",
  emreHoca: "resimler/emre-hoca.svg",
  kurdele: "resimler/kurdele.png",
  altin: "resimler/altin.png",
  bulut: "resimler/bulut.png",
  sahin: "resimler/sahin.png",
};

/* Butik görünümleri ve özel güçleri */
const GORUNUMLER = [
  {
    id: "klasik",
    ad: "Pamuk",
    fiyat: 0,
    resimKey: "tavsan",
    yol: "resimler/tavsan.png",
    guc: "Pamuk'un sevimli klasik görünümü.",
    legendary: false,
  },
  {
    id: "asci",
    ad: "Aşçı Pamuk",
    fiyat: 400,
    resimKey: "tavsanAsci",
    yol: "resimler/tavsan-asci.png",
    guc: "Pasta Atölyesi'nde sabır çubuğu daha yavaş azalır.",
    legendary: false,
  },
  {
    id: "prenses",
    ad: "Prenses Pamuk",
    fiyat: 800,
    resimKey: "tavsanPrenses",
    yol: "resimler/tavsan-prenses.png",
    guc: "Kurdele Bahçesi'nde kurdeleler %20 fazla puan verir.",
    legendary: false,
  },
  {
    id: "habibe",
    ad: "Habibe Hoca",
    fiyat: 1500,
    resimKey: "habibeHoca",
    yol: "resimler/habibe-hoca.png..png",
    guc: "Kurdele Bahçesi'nde her oyuna 1 kalkanla başlanır.",
    legendary: true,
  },
  {
    id: "emre",
    ad: "Emre Hoca",
    fiyat: 2000,
    resimKey: "emreHoca",
    yol: "resimler/emre-hoca.svg",
    guc: "Pasta Atölyesi'nde süre 3 saniye uzar.",
    legendary: true,
  },
];

const gorseller = {};
Object.keys(gorselYollari).forEach((anahtar) => {
  const resim = new Image();
  resim.src = gorselYollari[anahtar];
  gorseller[anahtar] = resim;
});

/* Tarayıcı içi kayıt ayarları */
const KAYIT_ANAHTARI = "pamuk_buyulu_pastane_kayit_v1";
const HEDEF_MISAFIR = 5;

function varsayilanKayit() {
  return {
    toplamPuan: 0,
    enYuksekToplamPuan: 0,
    enYuksekBahcePuan: 0,
    mutluMisafir: 0,
    sesKapali: false,
    sahipGorunumler: ["klasik"],
    seciliGorunum: "klasik",
  };
}

function kayitOku() {
  try {
    const ham = localStorage.getItem(KAYIT_ANAHTARI);
    if (!ham) return varsayilanKayit();
    const veri = JSON.parse(ham);
    const gecerliIdler = new Set(GORUNUMLER.map((g) => g.id));
    const sahip = Array.isArray(veri.sahipGorunumler)
      ? Array.from(new Set(["klasik", ...veri.sahipGorunumler.filter((id) => gecerliIdler.has(id))]))
      : ["klasik"];
    const secili = sahip.includes(veri.seciliGorunum) ? veri.seciliGorunum : "klasik";
    return {
      toplamPuan: Math.max(0, Math.floor(Number(veri.toplamPuan) || 0)),
      enYuksekToplamPuan: Math.max(0, Math.floor(Number(veri.enYuksekToplamPuan) || 0)),
      enYuksekBahcePuan: Math.max(0, Math.floor(Number(veri.enYuksekBahcePuan) || 0)),
      mutluMisafir: Math.min(HEDEF_MISAFIR, Math.max(0, Math.floor(Number(veri.mutluMisafir) || 0))),
      sesKapali: Boolean(veri.sesKapali),
      sahipGorunumler: sahip,
      seciliGorunum: secili,
    };
  } catch (hata) {
    return varsayilanKayit();
  }
}

function seciliGorunumBilgisi() {
  return GORUNUMLER.find((g) => g.id === kayit.seciliGorunum) || GORUNUMLER[0];
}

function seciliTavsanResmi() {
  return gorseller[seciliGorunumBilgisi().resimKey] || gorseller.tavsan;
}

const kayit = kayitOku();

function kayitYaz() {
  try {
    localStorage.setItem(KAYIT_ANAHTARI, JSON.stringify(kayit));
  } catch (hata) {
    // Depolama erişilemezse sessizce devam edilir
  }
}

/* Hafif Web Audio melodi ve efekt sesleri */
let sesBaglami = null;

function sesBaglamiHazirla() {
  if (kayit.sesKapali) return null;
  try {
    if (!sesBaglami) {
      const SesSinifi = window.AudioContext || window.webkitAudioContext;
      if (!SesSinifi) return null;
      sesBaglami = new SesSinifi();
    }
    if (sesBaglami.state === "suspended") {
      sesBaglami.resume();
    }
    return sesBaglami;
  } catch (hata) {
    return null;
  }
}

function notaCal(frekans, sure, tur, sesDuzeyi, gecikme) {
  const baglam = sesBaglamiHazirla();
  if (!baglam) return;

  const baslangic = baglam.currentTime + (gecikme || 0);
  const osilator = baglam.createOscillator();
  const kazanc = baglam.createGain();

  osilator.type = tur || "sine";
  osilator.frequency.setValueAtTime(frekans, baslangic);

  kazanc.gain.setValueAtTime(0.0001, baslangic);
  kazanc.gain.exponentialRampToValueAtTime(sesDuzeyi || 0.075, baslangic + 0.02);
  kazanc.gain.exponentialRampToValueAtTime(0.0001, baslangic + sure);

  osilator.connect(kazanc);
  kazanc.connect(baglam.destination);
  osilator.start(baslangic);
  osilator.stop(baslangic + sure + 0.02);
}

function sesKurdele() {
  notaCal(659.25, 0.16, "triangle", 0.07, 0);
  notaCal(880, 0.2, "sine", 0.05, 0.06);
}

function sesAltin() {
  notaCal(783.99, 0.2, "triangle", 0.075, 0);
  notaCal(987.77, 0.2, "sine", 0.065, 0.06);
  notaCal(1318.5, 0.34, "sine", 0.06, 0.12);
}

function sesKutlama() {
  [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
    notaCal(f, 0.38, "sine", 0.06, i * 0.065);
  });
}

function sesBulut() {
  notaCal(220, 0.18, "triangle", 0.085, 0);
  notaCal(164.81, 0.28, "sine", 0.075, 0.08);
}

function sesSecim() {
  notaCal(587.33, 0.09, "sine", 0.05, 0);
}

function sesHata() {
  notaCal(261.63, 0.15, "triangle", 0.065, 0);
  notaCal(220, 0.22, "triangle", 0.06, 0.08);
}

function sesTesekkur() {
  notaCal(523.25, 0.18, "triangle", 0.07, 0);
  notaCal(659.25, 0.18, "sine", 0.065, 0.08);
  notaCal(783.99, 0.28, "sine", 0.07, 0.16);
}

/* Şahin Hoca uyarısı ve güçlendirici sesleri */
function sesUyari() {
  notaCal(440, 0.14, "triangle", 0.06, 0);
  notaCal(392, 0.18, "triangle", 0.06, 0.16);
}

function sesGuclendirici() {
  notaCal(659.25, 0.14, "sine", 0.07, 0);
  notaCal(880, 0.16, "sine", 0.065, 0.07);
  notaCal(1174.66, 0.26, "sine", 0.06, 0.14);
}

function sesKalkanKorudu() {
  notaCal(740, 0.15, "triangle", 0.065, 0);
  notaCal(987.77, 0.22, "sine", 0.06, 0.06);
}

/* Genel ekran ve puan durumu */
let aktifEkran = "acilis"; // "acilis" | "harita" | "bahce" | "atolye" | "butik" | "festival"
let ekranGenislik = window.innerWidth;
let ekranYukseklik = window.innerHeight;
let dpr = 1;
let zamanlayici = 0;
let sonKareZamani = 0;

function puanEkle(miktar) {
  kayit.toplamPuan += miktar;
  if (kayit.toplamPuan > kayit.enYuksekToplamPuan) {
    kayit.enYuksekToplamPuan = kayit.toplamPuan;
  }
  kayitYaz();
  ustArayuzuGuncelle();
}

function ustArayuzuGuncelle() {
  toplamPuanGosterge.textContent = String(kayit.toplamPuan);
  misafirGosterge.textContent = `Mutlu misafir ${kayit.mutluMisafir}/${HEDEF_MISAFIR}`;
  haritaBahceRekor.textContent = String(kayit.enYuksekBahcePuan);
  haritaMisafirBilgi.textContent = `${kayit.mutluMisafir}/${HEDEF_MISAFIR} misafir mutlu`;
  haritaButikBilgi.textContent = `${kayit.sahipGorunumler.length}/${GORUNUMLER.length} açık`;
  haritaToplamRekor.textContent = String(kayit.enYuksekToplamPuan);
  festivalOnizleDugmesi.hidden = kayit.mutluMisafir < HEDEF_MISAFIR;
  atolyePamukResim.src = seciliGorunumBilgisi().yol;

  sesDugmesi.classList.toggle("sessiz", kayit.sesKapali);
  sesDugmesi.setAttribute("aria-pressed", String(kayit.sesKapali));
  sesDugmesi.setAttribute("aria-label", kayit.sesKapali ? "Sesi aç" : "Sesi kapat");
}

function ekranGoster(yeniEkran) {
  aktifEkran = yeniEkran;

  acilisEkrani.hidden = yeniEkran !== "acilis";
  haritaEkrani.hidden = yeniEkran !== "harita";
  oyunTuvali.hidden = yeniEkran !== "bahce";
  bahcePanel.hidden = yeniEkran !== "bahce";
  bahceIpucu.hidden = yeniEkran !== "bahce";
  bahceBitisEkrani.hidden = true;
  atolyeEkrani.hidden = yeniEkran !== "atolye";
  butikEkrani.hidden = yeniEkran !== "butik";
  festivalEkrani.hidden = yeniEkran !== "festival";

  ustPanel.hidden = yeniEkran === "acilis" || yeniEkran === "festival";
  haritaDugmesi.hidden = yeniEkran === "harita" || yeniEkran === "acilis" || yeniEkran === "festival";

  if (yeniEkran !== "atolye") {
    atolyeZamanlayicisiniDurdur();
  }
  if (yeniEkran !== "festival") {
    mumZamanlayicilari.forEach((id) => clearTimeout(id));
    mumZamanlayicilari = [];
  }
  if (yeniEkran === "bahce") {
    boyutlariGuncelle();
    bahceOyunuBaslat();
  }
  if (yeniEkran === "atolye") {
    atolyeBaslat();
  }
  if (yeniEkran === "butik") {
    butikGuncelle();
  }
  if (yeniEkran === "festival") {
    festivalBaslat();
  }

  ustArayuzuGuncelle();
}

/* ==========================================================================
   KURDELE BAHÇESİ (seviye, kombo, Şahin Hoca ve güçlendiriciler)
   ========================================================================== */
let bahceDurumu = "oynuyor"; // "oynuyor" | "bitti"
let bahcePuan = 0;
let seviye = 1;
let can = 3;
const MAKS_CAN = 3;
let komboSeri = 0;
let komboCarpan = 1;
let prensesBonusKalan = 0;
let kalkanSuresi = 0;
let kalkanHakki = 0;
let kalpBekleme = 30;
let yildizBekleme = 45;
let sahinUyarilari = [];
let sahinSayaci = 5.5;
let uretmeSayaci = 0.5;
let sonBulutX = -1000;
let sarsintiSuresi = 0;
let kirmiziFlas = 0;
let kutlamaYazisi = null;
let ipucuZamanlayici = null;

const tavsan = {
  x: 0,
  y: 0,
  ziplamaYukseklik: 0,
  ziplamaHizi: 0,
  boy: 132,
  yon: -1,
  ezilme: 0,
  yurumeFaz: 0,
  dokunulmazlik: 0,
  hiz: 0,
};

const tuslar = { sol: false, sag: false };
let isaretciAktif = false;
let isaretciX = 0;

let nesneler = [];
let piriltilar = [];
let parcaciklar = [];
let halkalar = [];
let yazilar = [];
let ortamTozlari = [];

/* Tuval boyutlarını güncelleme */
function boyutlariGuncelle() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  ekranGenislik = window.innerWidth;
  ekranYukseklik = window.innerHeight;

  oyunTuvali.width = Math.round(ekranGenislik * dpr);
  oyunTuvali.height = Math.round(ekranYukseklik * dpr);
  oyunTuvali.style.width = `${ekranGenislik}px`;
  oyunTuvali.style.height = `${ekranYukseklik}px`;
  cizim.setTransform(dpr, 0, 0, dpr, 0, 0);

  festivalTuvali.width = Math.round(ekranGenislik * dpr);
  festivalTuvali.height = Math.round(ekranYukseklik * dpr);
  festivalTuvali.style.width = `${ekranGenislik}px`;
  festivalTuvali.style.height = `${ekranYukseklik}px`;
  festivalCizim.setTransform(dpr, 0, 0, dpr, 0, 0);

  const kucukKenar = Math.min(ekranGenislik, ekranYukseklik);
  tavsan.boy = Math.max(92, Math.min(156, kucukKenar * 0.22));
  const altBosluk = ekranYukseklik < 640 ? 22 : Math.min(54, ekranYukseklik * 0.065);
  tavsan.y = ekranYukseklik - altBosluk;

  if (tavsan.x === 0) {
    tavsan.x = ekranGenislik / 2;
  } else {
    tavsan.x = tavsanSinirla(tavsan.x);
  }
}

function tavsanSinirla(xDegeri) {
  const kenarPay = tavsan.boy * 0.28;
  return Math.max(kenarPay, Math.min(ekranGenislik - kenarPay, xDegeri));
}

function ortamTozlariniOlustur() {
  ortamTozlari = [];
  const adet = Math.min(24, Math.max(12, Math.floor(ekranGenislik / 65)));
  for (let i = 0; i < adet; i++) {
    ortamTozlari.push({
      x: Math.random() * ekranGenislik,
      y: Math.random() * ekranYukseklik,
      boy: 1.5 + Math.random() * 2.8,
      hizY: -5 - Math.random() * 9,
      faz: Math.random() * Math.PI * 2,
      renk: i % 3 === 0 ? "#fffdf9" : i % 3 === 1 ? "#f7c7d4" : "#f3da97",
    });
  }
}

/* Bahçe göstergelerini güncelleme (seviye, can, kombo, kalkan) */
function bahceArayuzuGuncelle() {
  bahcePuanGosterge.textContent = String(bahcePuan);
  bahceSeviyeGosterge.textContent = String(seviye);
  bahceRekorGosterge.textContent = String(kayit.enYuksekBahcePuan);
  komboGosterge.textContent = `Kombo x${komboCarpan}`;
  komboGosterge.classList.toggle("kombo-2", komboCarpan === 2);
  komboGosterge.classList.toggle("kombo-3", komboCarpan === 3);

  if (kalkanSuresi > 0 && kalkanHakki > 0) {
    kalkanGosterge.hidden = false;
    kalkanGosterge.textContent = `Kalkan x${kalkanHakki} · ${kalkanSuresi.toFixed(1)} sn`;
  } else if (kalkanSuresi > 0) {
    kalkanGosterge.hidden = false;
    kalkanGosterge.textContent = `Kalkan ${kalkanSuresi.toFixed(1)} sn`;
  } else if (kalkanHakki > 0) {
    kalkanGosterge.hidden = false;
    kalkanGosterge.textContent = `Kalkan x${kalkanHakki}`;
  } else {
    kalkanGosterge.hidden = true;
  }

  canGosterge.setAttribute("aria-label", `Kalan can: ${can}`);
  kalpIkonlari.forEach((kalp, sira) => {
    kalp.classList.toggle("kayip", sira >= can);
  });
}

/* Kombo en fazla x2 olabilir */
function komboArtir() {
  komboSeri += 1;
  komboCarpan = komboSeri >= 2 ? 2 : 1;
}

function komboSifirla() {
  komboSeri = 0;
  komboCarpan = 1;
}

/* İmza etkileşimi: Her 10 bahçe puanında pırıltı yağmuru ve tavşan zıplaması */
function kutlamaBaslat(kilometreTasi) {
  tavsan.ziplamaHizi = Math.max(430, tavsan.boy * 3.8);
  tavsan.ezilme = -0.18;

  halkalar.push({
    x: tavsan.x,
    y: tavsan.y - tavsan.boy * 0.25,
    yaricap: 18,
    maksYaricap: tavsan.boy * 1.15,
    omur: 0,
    sure: 0.72,
    renk: "rgba(241, 204, 114, 0.85)",
  });
  halkalar.push({
    x: tavsan.x,
    y: tavsan.y - tavsan.boy * 0.25,
    yaricap: 10,
    maksYaricap: tavsan.boy * 0.88,
    omur: -0.09,
    sure: 0.7,
    renk: "rgba(240, 166, 186, 0.85)",
  });

  const piriltiSayisi = ekranGenislik < 520 ? 58 : 88;
  const renkler = ["#fffdf7", "#f6d57a", "#f4b2c4", "#ffe9a8", "#fbe1e8"];
  for (let i = 0; i < piriltiSayisi; i++) {
    piriltilar.push({
      x: Math.random() * ekranGenislik,
      y: -15 - Math.random() * (ekranYukseklik * 0.65),
      boy: 5 + Math.random() * 10,
      hizY: 95 + Math.random() * 155,
      sallanmaHiz: 1.5 + Math.random() * 2.4,
      sallanmaGenlik: 18 + Math.random() * 34,
      faz: Math.random() * Math.PI * 2,
      aci: Math.random() * Math.PI,
      donusHiz: (Math.random() - 0.5) * 3.4,
      renk: renkler[i % renkler.length],
      omur: 0,
      sure: 2.3 + Math.random() * 1.4,
    });
  }

  kutlamaYazisi = {
    metin: `Seviye ${seviye}!`,
    omur: 0,
    sure: 1.5,
  };
  sesKutlama();
}

/* Şahin Hoca düşmeden 1 saniye önce sütun uyarısı başlatma */
function sahinUyarisiBaslat() {
  const kucukKenar = Math.min(ekranGenislik, ekranYukseklik);
  const boy = Math.max(70, Math.min(104, kucukKenar * 0.145));
  const kenarPay = boy * 0.62;
  const x = kenarPay + Math.random() * Math.max(20, ekranGenislik - kenarPay * 2);

  sahinUyarilari.push({
    x,
    boy,
    kalan: 1.0,
    sure: 1.0,
  });
  sesUyari();
}

function yakalamaEfekti(x, y, renk, yazi, yaziRenk) {
  for (let i = 0; i < 14; i++) {
    const aci = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.4;
    const hiz = 55 + Math.random() * 125;
    parcaciklar.push({
      x,
      y,
      hizX: Math.cos(aci) * hiz,
      hizY: Math.sin(aci) * hiz - 35,
      boy: 4 + Math.random() * 6,
      omur: 0,
      sure: 0.48 + Math.random() * 0.28,
      renk,
      aci: Math.random() * Math.PI,
    });
  }

  yazilar.push({
    x,
    y: y - 10,
    metin: yazi,
    renk: yaziRenk,
    omur: 0,
    sure: 0.92,
  });
}

function nesneUret() {
  const oran = Math.random();
  const seviyeFaktor = Math.min(8, seviye - 1);
  let tur = "kurdele";

  // Güçlendiriciler nadir düşer, süre dolmadan ve aynı anda ekrana gelmez
  const guclendiriciVar = nesneler.some((n) => n.tur === "kalp" || n.tur === "yildiz");
  const kalpUygun = !guclendiriciVar && kalpBekleme <= 0 && can < MAKS_CAN;
  const yildizUygun = !guclendiriciVar && yildizBekleme <= 0;
  const kalpOlasi = kalpUygun ? 0.05 : 0;
  const yildizOlasi = yildizUygun ? 0.04 : 0;
  const altinOlasi = 0.15;
  const bulutOlasi = 0.2 + seviyeFaktor * 0.022;

  if (oran < kalpOlasi) {
    tur = "kalp";
    kalpBekleme = 30;
  } else if (oran < kalpOlasi + yildizOlasi) {
    tur = "yildiz";
    yildizBekleme = 45;
  } else if (oran < kalpOlasi + yildizOlasi + altinOlasi) {
    tur = "altin";
  } else if (oran < kalpOlasi + yildizOlasi + altinOlasi + bulutOlasi) {
    tur = "bulut";
  }

  const kucukKenar = Math.min(ekranGenislik, ekranYukseklik);
  const temelBoy = Math.max(54, Math.min(82, kucukKenar * 0.115));
  let boy = temelBoy;
  if (tur === "bulut") boy = temelBoy * 1.18;
  else if (tur === "altin") boy = temelBoy * 1.06;
  else if (tur === "kalp" || tur === "yildiz") boy = temelBoy * 0.88;

  const kenarPay = boy * 0.58;
  let x = kenarPay + Math.random() * Math.max(20, ekranGenislik - kenarPay * 2);

  if (tur === "bulut" && Math.abs(x - sonBulutX) < boy * 1.4 && ekranGenislik > boy * 4) {
    x = x < ekranGenislik / 2
      ? ekranGenislik - kenarPay - Math.random() * (ekranGenislik * 0.35)
      : kenarPay + Math.random() * (ekranGenislik * 0.35);
  }
  if (tur === "bulut") {
    sonBulutX = x;
  }

  // Her 10 puanda seviye artar; üst hız sınırı oynanabilir kalır
  const hizCarpan = 0.88 + seviyeFaktor * 0.115;
  const temelHiz = Math.max(125, ekranYukseklik * 0.2);
  let hiz = temelHiz * hizCarpan * (0.92 + Math.random() * 0.2);
  if (tur === "altin") hiz *= 1.1;
  if (tur === "bulut") hiz *= 0.96;
  if (tur === "kalp" || tur === "yildiz") hiz *= 0.9;

  // 30 puandan sonra bulutlar belirgin şekilde sağa sola sallanır
  let sallanmaGenlik = 10 + Math.random() * 14;
  let sallanmaHiz = 1.5 + Math.random() * 0.8;
  if (tur === "bulut") {
    if (bahcePuan >= 30) {
      sallanmaGenlik = Math.min(76, 42 + Math.random() * 32);
      sallanmaHiz = 1.9 + Math.random() * 0.7;
    } else {
      sallanmaGenlik = 0;
      sallanmaHiz = 0;
    }
  } else if (tur === "kalp" || tur === "yildiz") {
    sallanmaGenlik = 12 + Math.random() * 10;
    sallanmaHiz = 2.0;
  }

  nesneler.push({
    tur,
    x,
    baslangicX: x,
    y: -boy * 0.75,
    boy,
    hiz,
    faz: Math.random() * Math.PI * 2,
    sallanmaGenlik,
    sallanmaHiz,
    aci: 0,
  });
}

function kutularCakisiyor(a, b) {
  return a.sol < b.sag && a.sag > b.sol && a.ust < b.alt && a.alt > b.ust;
}

function bahceOyunuBaslat() {
  sesBaglamiHazirla();
  bahceDurumu = "oynuyor";
  bahcePuan = 0;
  seviye = 1;
  can = MAKS_CAN;
  komboSifirla();
  prensesBonusKalan = 0;
  kalkanSuresi = 0;
  // Habibe Hoca seçiliyse her oyuna 1 kalkan hakkıyla başlanır
  kalkanHakki = kayit.seciliGorunum === "habibe" ? 1 : 0;
  kalpBekleme = 30;
  yildizBekleme = 45;
  sahinUyarilari = [];
  sahinSayaci = 5.5;
  uretmeSayaci = 0.42;
  sonBulutX = -1000;
  sarsintiSuresi = 0;
  kirmiziFlas = 0;
  kutlamaYazisi = null;

  nesneler = [];
  piriltilar = [];
  parcaciklar = [];
  halkalar = [];
  yazilar = [];

  tavsan.x = ekranGenislik / 2;
  tavsan.ziplamaYukseklik = 0;
  tavsan.ziplamaHizi = 0;
  tavsan.ezilme = 0;
  tavsan.dokunulmazlik = 0;
  tavsan.hiz = 0;
  isaretciAktif = false;

  bahceBitisBaslik.textContent = "Tur Tamamlandı";
  bahceBitisEkrani.hidden = true;
  bahceIpucu.classList.remove("soluk");
  clearTimeout(ipucuZamanlayici);
  ipucuZamanlayici = setTimeout(() => {
    bahceIpucu.classList.add("soluk");
  }, 3200);

  bahceArayuzuGuncelle();
}

function bahceOyunuBitir(neden) {
  bahceDurumu = "bitti";
  sahinUyarilari = [];
  const yeniRekor = bahcePuan > kayit.enYuksekBahcePuan;
  if (yeniRekor) {
    kayit.enYuksekBahcePuan = bahcePuan;
    kayitYaz();
  }

  bahceBitisBaslik.textContent = neden === "sahin" ? "Şahin Hoca'ya yakalandın!" : "Tur Tamamlandı";
  sonBahcePuan.textContent = String(bahcePuan);
  sonBahceRekor.textContent = String(kayit.enYuksekBahcePuan);
  yeniRekorNotu.hidden = !yeniRekor;

  bahceArayuzuGuncelle();
  ustArayuzuGuncelle();
  bahceBitisEkrani.hidden = false;
}

function bahceGuncelle(dt) {
  ortamTozlari.forEach((toz) => {
    toz.y += toz.hizY * dt;
    toz.x += Math.sin(zamanlayici * 0.8 + toz.faz) * 8 * dt;
    if (toz.y < -10) {
      toz.y = ekranYukseklik + 10;
      toz.x = Math.random() * ekranGenislik;
    }
  });

  if (sarsintiSuresi > 0) sarsintiSuresi = Math.max(0, sarsintiSuresi - dt);
  if (kirmiziFlas > 0) kirmiziFlas = Math.max(0, kirmiziFlas - dt * 2.2);
  if (tavsan.dokunulmazlik > 0) tavsan.dokunulmazlik = Math.max(0, tavsan.dokunulmazlik - dt);

  // Yıldız kalkanı ve güçlendirici bekleme sürelerini güncelle
  if (bahceDurumu === "oynuyor") {
    if (kalpBekleme > 0) kalpBekleme = Math.max(0, kalpBekleme - dt);
    if (yildizBekleme > 0) yildizBekleme = Math.max(0, yildizBekleme - dt);
    if (kalkanSuresi > 0) {
      kalkanSuresi = Math.max(0, kalkanSuresi - dt);
      bahceArayuzuGuncelle();
    }
  }

  if (tavsan.ziplamaYukseklik > 0 || tavsan.ziplamaHizi > 0) {
    tavsan.ziplamaYukseklik += tavsan.ziplamaHizi * dt;
    tavsan.ziplamaHizi -= 1350 * dt;
    if (tavsan.ziplamaYukseklik <= 0) {
      tavsan.ziplamaYukseklik = 0;
      tavsan.ziplamaHizi = 0;
      tavsan.ezilme = 0.2;
    }
  }
  tavsan.ezilme += (0 - tavsan.ezilme) * Math.min(1, dt * 11);

  if (bahceDurumu === "oynuyor") {
    const klavyeHizi = Math.max(400, Math.min(680, ekranGenislik * 0.78));
    let hedefHiz = 0;

    if (tuslar.sol && !tuslar.sag) {
      isaretciAktif = false;
      hedefHiz = -klavyeHizi;
      tavsan.x = tavsanSinirla(tavsan.x + hedefHiz * dt);
    } else if (tuslar.sag && !tuslar.sol) {
      isaretciAktif = false;
      hedefHiz = klavyeHizi;
      tavsan.x = tavsanSinirla(tavsan.x + hedefHiz * dt);
    } else if (isaretciAktif) {
      const fark = tavsanSinirla(isaretciX) - tavsan.x;
      const adim = fark * Math.min(1, dt * 15);
      tavsan.x = tavsanSinirla(tavsan.x + adim);
      hedefHiz = adim / Math.max(dt, 0.001);
    }

    tavsan.hiz = hedefHiz;
    if (Math.abs(hedefHiz) > 25) {
      tavsan.yon = hedefHiz < 0 ? -1 : 1;
      tavsan.yurumeFaz += dt * 13;
    } else {
      tavsan.yurumeFaz *= 0.9;
    }

    // Seviye arttıkça nesne düşme sıklığı artar (üst sınır oynanabilir kalır)
    const seviyeFaktor = Math.min(8, seviye - 1);
    uretmeSayaci -= dt;
    if (uretmeSayaci <= 0) {
      nesneUret();
      uretmeSayaci = Math.max(0.42, 0.96 - seviyeFaktor * 0.068) + Math.random() * 0.2;
    }

    // 15 puandan sonra ara sıra Şahin Hoca uyarısı başlat
    const sahinVar = sahinUyarilari.length > 0 || nesneler.some((n) => n.tur === "sahin");
    if (bahcePuan >= 15 && !sahinVar) {
      sahinSayaci -= dt;
      if (sahinSayaci <= 0) {
        sahinUyarisiBaslat();
        sahinSayaci = Math.max(6.0, 9.5 - seviyeFaktor * 0.35) + Math.random() * 3.0;
      }
    }

    // Aktif 1 saniyelik Şahin Hoca uyarılarını güncelle ve bitince düşür
    for (let i = sahinUyarilari.length - 1; i >= 0; i--) {
      const uyari = sahinUyarilari[i];
      uyari.kalan -= dt;
      if (uyari.kalan <= 0) {
        const sahinHiz = Math.max(210, ekranYukseklik * 0.32) * (0.95 + seviyeFaktor * 0.075);
        nesneler.push({
          tur: "sahin",
          x: uyari.x,
          baslangicX: uyari.x,
          y: -uyari.boy * 0.72,
          boy: uyari.boy,
          hiz: Math.min(sahinHiz, ekranYukseklik * 0.56),
          faz: 0,
          sallanmaGenlik: 0,
          sallanmaHiz: 0,
          aci: 0,
        });
        sahinUyarilari.splice(i, 1);
      }
    }

    const tavsanSolX = tavsan.x - tavsan.boy * 0.5;
    const tavsanUstY = tavsan.y - tavsan.ziplamaYukseklik - tavsan.boy * 0.92;
    const tavsanKutu = {
      sol: tavsanSolX + tavsan.boy * 0.24,
      sag: tavsanSolX + tavsan.boy * 0.76,
      ust: tavsanUstY + tavsan.boy * 0.14,
      alt: tavsanUstY + tavsan.boy * 0.9,
    };

    for (let i = nesneler.length - 1; i >= 0; i--) {
      const nesne = nesneler[i];
      nesne.y += nesne.hiz * dt;

      if (nesne.sallanmaGenlik > 0) {
        const hamX = nesne.baslangicX + Math.sin(zamanlayici * nesne.sallanmaHiz + nesne.faz) * nesne.sallanmaGenlik;
        const kenarPay = nesne.boy * 0.5;
        nesne.x = Math.max(kenarPay, Math.min(ekranGenislik - kenarPay, hamX));
        nesne.aci = Math.sin(zamanlayici * nesne.sallanmaHiz + nesne.faz) * (nesne.tur === "bulut" ? 0.08 : 0.14);
      } else {
        nesne.x = nesne.baslangicX;
        nesne.aci = 0;
      }

      const nSol = nesne.x - nesne.boy * 0.5;
      const nUst = nesne.y - nesne.boy * 0.5;

      let nesneKutu;
      if (nesne.tur === "bulut") {
        nesneKutu = {
          sol: nSol + nesne.boy * 0.2,
          sag: nSol + nesne.boy * 0.8,
          ust: nUst + nesne.boy * 0.2,
          alt: nUst + nesne.boy * 0.62,
        };
      } else if (nesne.tur === "sahin") {
        nesneKutu = {
          sol: nSol + nesne.boy * 0.24,
          sag: nSol + nesne.boy * 0.76,
          ust: nUst + nesne.boy * 0.18,
          alt: nUst + nesne.boy * 0.85,
        };
      } else {
        nesneKutu = {
          sol: nSol + nesne.boy * 0.13,
          sag: nSol + nesne.boy * 0.87,
          ust: nUst + nesne.boy * 0.13,
          alt: nUst + nesne.boy * 0.88,
        };
      }

      if (kutularCakisiyor(tavsanKutu, nesneKutu)) {
        if (nesne.tur === "kurdele" || nesne.tur === "altin") {
          const oncekiBahce = bahcePuan;
          const oncekiSeviye = seviye;
          komboArtir();
          const temel = nesne.tur === "altin" ? 3 : 1;
          let ekPuan = temel * komboCarpan;
          // Prenses Pamuk seçiliyse kurdeleler %20 fazla puan verir
          if (kayit.seciliGorunum === "prenses") {
            const bonuslu = ekPuan * 1.2 + prensesBonusKalan;
            ekPuan = Math.floor(bonuslu);
            prensesBonusKalan = bonuslu - ekPuan;
          }
          bahcePuan += ekPuan;
          seviye = 1 + Math.floor(bahcePuan / 10);

          if (bahcePuan > kayit.enYuksekBahcePuan) {
            kayit.enYuksekBahcePuan = bahcePuan;
          }
          puanEkle(ekPuan);

          const etiket = komboCarpan > 1 ? `+${ekPuan} (x${komboCarpan})` : `+${ekPuan}`;
          if (nesne.tur === "altin") {
            yakalamaEfekti(nesne.x, nesne.y, "#f3cf70", etiket, "#a37b23");
            sesAltin();
          } else {
            yakalamaEfekti(nesne.x, nesne.y, "#f0a9bb", etiket, "#b85c74");
            sesKurdele();
          }

          if (seviye > oncekiSeviye || Math.floor(bahcePuan / 10) > Math.floor(oncekiBahce / 10)) {
            kutlamaBaslat(seviye * 10 - 10);
          }

          bahceArayuzuGuncelle();
          nesneler.splice(i, 1);
          continue;
        } else if (nesne.tur === "kalp") {
          if (can < MAKS_CAN) {
            can += 1;
            yakalamaEfekti(nesne.x, nesne.y, "#ee8ea4", "+1 can", "#b84f6a");
          } else {
            yakalamaEfekti(nesne.x, nesne.y, "#f7c2cf", "Can dolu", "#a86174");
          }
          sesGuclendirici();
          bahceArayuzuGuncelle();
          nesneler.splice(i, 1);
          continue;
        } else if (nesne.tur === "yildiz") {
          kalkanSuresi = 3.0;
          yakalamaEfekti(nesne.x, nesne.y, "#f5d36d", "Kalkan 3 sn", "#9e721b");
          sesGuclendirici();
          bahceArayuzuGuncelle();
          nesneler.splice(i, 1);
          continue;
        } else if (nesne.tur === "sahin") {
          if (kalkanSuresi > 0 || kalkanHakki > 0) {
            if (kalkanSuresi <= 0 && kalkanHakki > 0) kalkanHakki -= 1;
            yakalamaEfekti(nesne.x, nesne.y, "#f5d36d", "Kalkan korudu!", "#9e721b");
            sesKalkanKorudu();
            bahceArayuzuGuncelle();
            nesneler.splice(i, 1);
            continue;
          }
          sarsintiSuresi = 0.36;
          kirmiziFlas = 0.42;
          sesBulut();
          nesneler.splice(i, 1);
          bahceOyunuBitir("sahin");
          break;
        } else if (nesne.tur === "bulut") {
          if (kalkanSuresi > 0 || kalkanHakki > 0) {
            if (kalkanSuresi <= 0 && kalkanHakki > 0) kalkanHakki -= 1;
            yakalamaEfekti(nesne.x, nesne.y, "#f5d36d", "Kalkan korudu!", "#9e721b");
            sesKalkanKorudu();
            bahceArayuzuGuncelle();
            nesneler.splice(i, 1);
            continue;
          }
          if (tavsan.dokunulmazlik <= 0) {
            can = Math.max(0, can - 1);
            komboSifirla();
            tavsan.dokunulmazlik = 1.25;
            sarsintiSuresi = 0.28;
            kirmiziFlas = 0.34;
            yakalamaEfekti(nesne.x, nesne.y, "#b8b6c2", "-1 can", "#8c5362");
            sesBulut();
            bahceArayuzuGuncelle();
            nesneler.splice(i, 1);

            if (can <= 0) {
              bahceOyunuBitir("can");
              break;
            }
            continue;
          }
        }
      }

      if (nesne.y > ekranYukseklik + nesne.boy) {
        if (nesne.tur === "kurdele" || nesne.tur === "altin") {
          komboSifirla();
          bahceArayuzuGuncelle();
        }
        nesneler.splice(i, 1);
      }
    }
  }

  for (let i = piriltilar.length - 1; i >= 0; i--) {
    const p = piriltilar[i];
    p.omur += dt;
    p.y += p.hizY * dt;
    p.x += Math.sin(zamanlayici * p.sallanmaHiz + p.faz) * p.sallanmaGenlik * dt;
    p.aci += p.donusHiz * dt;
    if (p.omur >= p.sure || p.y > ekranYukseklik + 30) {
      piriltilar.splice(i, 1);
    }
  }

  for (let i = parcaciklar.length - 1; i >= 0; i--) {
    const pr = parcaciklar[i];
    pr.omur += dt;
    pr.x += pr.hizX * dt;
    pr.y += pr.hizY * dt;
    pr.hizY += 220 * dt;
    pr.aci += dt * 3;
    if (pr.omur >= pr.sure) {
      parcaciklar.splice(i, 1);
    }
  }

  for (let i = halkalar.length - 1; i >= 0; i--) {
    const h = halkalar[i];
    h.omur += dt;
    if (h.omur >= h.sure) halkalar.splice(i, 1);
  }

  for (let i = yazilar.length - 1; i >= 0; i--) {
    const y = yazilar[i];
    y.omur += dt;
    y.y -= 52 * dt;
    if (y.omur >= y.sure) yazilar.splice(i, 1);
  }

  if (kutlamaYazisi) {
    kutlamaYazisi.omur += dt;
    if (kutlamaYazisi.omur >= kutlamaYazisi.sure) kutlamaYazisi = null;
  }
}

/* Dört köşeli suluboya pırıltı yıldızı çizme */
function yildizCiz(hedefCizim, x, y, yaricap, aci, renk, opaklik) {
  hedefCizim.save();
  hedefCizim.translate(x, y);
  hedefCizim.rotate(aci);
  hedefCizim.globalAlpha = Math.max(0, Math.min(1, opaklik));
  hedefCizim.fillStyle = renk;

  const ic = yaricap * 0.28;
  hedefCizim.beginPath();
  hedefCizim.moveTo(0, -yaricap);
  hedefCizim.lineTo(ic, -ic);
  hedefCizim.lineTo(yaricap, 0);
  hedefCizim.lineTo(ic, ic);
  hedefCizim.lineTo(0, yaricap);
  hedefCizim.lineTo(-ic, ic);
  hedefCizim.lineTo(-yaricap, 0);
  hedefCizim.lineTo(-ic, -ic);
  hedefCizim.closePath();
  hedefCizim.fill();
  hedefCizim.restore();
}

function arkaplanCiz() {
  const resim = gorseller.arkaplan;
  if (!resim.complete || resim.naturalWidth === 0) {
    const gecis = cizim.createLinearGradient(0, 0, 0, ekranYukseklik);
    gecis.addColorStop(0, "#f7dbe2");
    gecis.addColorStop(0.65, "#fff5e5");
    gecis.addColorStop(1, "#cfd9ba");
    cizim.fillStyle = gecis;
    cizim.fillRect(0, 0, ekranGenislik, ekranYukseklik);
    return;
  }

  const resimOran = resim.naturalWidth / resim.naturalHeight;
  const ekranOran = ekranGenislik / ekranYukseklik;
  let cizGenislik;
  let cizYukseklik;
  let kaydirX = 0;
  let kaydirY = 0;

  if (ekranOran > resimOran) {
    cizGenislik = ekranGenislik;
    cizYukseklik = ekranGenislik / resimOran;
    kaydirY = (ekranYukseklik - cizYukseklik) * 0.85;
  } else {
    cizYukseklik = ekranYukseklik;
    cizGenislik = ekranYukseklik * resimOran;
    kaydirX = (ekranGenislik - cizGenislik) * 0.5;
  }

  cizim.drawImage(resim, kaydirX, kaydirY, cizGenislik, cizYukseklik);
}

/* Canvas ile kalp güçlendiricisi çizme */
function kalpCiz(hedefCizim, x, y, boy) {
  const olcek = boy / 52;
  hedefCizim.save();
  hedefCizim.translate(x, y);

  // Yumuşak pembe hale
  const hale = hedefCizim.createRadialGradient(0, 0, boy * 0.1, 0, 0, boy * 0.62);
  hale.addColorStop(0, "rgba(244, 168, 186, 0.58)");
  hale.addColorStop(1, "rgba(244, 168, 186, 0)");
  hedefCizim.fillStyle = hale;
  hedefCizim.beginPath();
  hedefCizim.arc(0, 0, boy * 0.62, 0, Math.PI * 2);
  hedefCizim.fill();

  hedefCizim.scale(olcek, olcek);
  hedefCizim.beginPath();
  hedefCizim.moveTo(0, 17);
  hedefCizim.bezierCurveTo(-22, 2, -26, -15, -12, -19);
  hedefCizim.bezierCurveTo(-4, -21, 0, -14, 0, -10);
  hedefCizim.bezierCurveTo(0, -14, 4, -21, 12, -19);
  hedefCizim.bezierCurveTo(26, -15, 22, 2, 0, 17);
  hedefCizim.closePath();
  hedefCizim.fillStyle = "#eb8ea5";
  hedefCizim.fill();
  hedefCizim.lineWidth = 2.4;
  hedefCizim.strokeStyle = "#b95c74";
  hedefCizim.stroke();

  // Üst ışık parlaması
  hedefCizim.beginPath();
  hedefCizim.ellipse(-8, -10, 4.5, 2.8, -0.5, 0, Math.PI * 2);
  hedefCizim.fillStyle = "rgba(255, 252, 249, 0.85)";
  hedefCizim.fill();
  hedefCizim.restore();
}

/* Canvas ile yıldız kalkan güçlendiricisi çizme */
function kalkanYildizCiz(hedefCizim, x, y, boy, aci) {
  hedefCizim.save();
  hedefCizim.translate(x, y);

  // Altın hale ve ince dönen çember
  const hale = hedefCizim.createRadialGradient(0, 0, boy * 0.08, 0, 0, boy * 0.68);
  hale.addColorStop(0, "rgba(255, 232, 146, 0.78)");
  hale.addColorStop(1, "rgba(255, 232, 146, 0)");
  hedefCizim.fillStyle = hale;
  hedefCizim.beginPath();
  hedefCizim.arc(0, 0, boy * 0.68, 0, Math.PI * 2);
  hedefCizim.fill();

  hedefCizim.save();
  hedefCizim.rotate(zamanlayici * 1.4);
  hedefCizim.strokeStyle = "rgba(218, 174, 68, 0.75)";
  hedefCizim.lineWidth = 2;
  hedefCizim.setLineDash([5, 5]);
  hedefCizim.beginPath();
  hedefCizim.arc(0, 0, boy * 0.44, 0, Math.PI * 2);
  hedefCizim.stroke();
  hedefCizim.restore();

  // Beş köşeli parlak yıldız
  hedefCizim.rotate(aci * 0.6);
  const dis = boy * 0.36;
  const ic = boy * 0.16;
  hedefCizim.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? dis : ic;
    const a = -Math.PI / 2 + (Math.PI * i) / 5;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) hedefCizim.moveTo(px, py);
    else hedefCizim.lineTo(px, py);
  }
  hedefCizim.closePath();
  hedefCizim.fillStyle = "#f9d872";
  hedefCizim.fill();
  hedefCizim.lineWidth = 2;
  hedefCizim.strokeStyle = "#b5852a";
  hedefCizim.stroke();
  hedefCizim.restore();
}

/* Şahin Hoca 1 saniyelik sütun uyarısı çizimi */
function sahinUyariCiz(uyari) {
  const ilerleme = 1 - Math.max(0, uyari.kalan) / uyari.sure;
  const nabiz = 0.55 + 0.45 * Math.sin(zamanlayici * 24);
  const sutunGenislik = uyari.boy * 0.92;

  cizim.save();
  // Yumuşak mavi-gri dikey uyarı sütunu
  cizim.fillStyle = `rgba(122, 154, 192, ${0.14 + nabiz * 0.12})`;
  cizim.fillRect(uyari.x - sutunGenislik / 2, 0, sutunGenislik, ekranYukseklik);

  cizim.strokeStyle = `rgba(92, 124, 166, ${0.42 + nabiz * 0.35})`;
  cizim.lineWidth = 2.5;
  cizim.setLineDash([9, 8]);
  cizim.beginPath();
  cizim.moveTo(uyari.x - sutunGenislik / 2, 0);
  cizim.lineTo(uyari.x - sutunGenislik / 2, ekranYukseklik);
  cizim.moveTo(uyari.x + sutunGenislik / 2, 0);
  cizim.lineTo(uyari.x + sutunGenislik / 2, ekranYukseklik);
  cizim.stroke();
  cizim.setLineDash([]);

  // Üst sütunda "Şahin Hoca geliyor!" etiketi
  const metin = "Şahin Hoca geliyor!";
  const fontBoy = Math.round(Math.min(18, Math.max(13, ekranGenislik * 0.032)));
  cizim.font = `700 ${fontBoy}px "Georgia", serif`;
  const metinGenislik = cizim.measureText(metin).width;
  const kutuG = metinGenislik + 26;
  const kutuY = 30;
  const kutuX = Math.max(10 + kutuG / 2, Math.min(ekranGenislik - 10 - kutuG / 2, uyari.x));
  const yUst = Math.min(ekranYukseklik * 0.28, Math.max(122, ekranYukseklik * 0.19)) - ilerleme * 4;

  cizim.fillStyle = "rgba(255, 250, 245, 0.96)";
  cizim.strokeStyle = "#6c8db5";
  cizim.lineWidth = 2;
  cizim.beginPath();
  cizim.roundRect(kutuX - kutuG / 2, yUst, kutuG, kutuY, 999);
  cizim.fill();
  cizim.stroke();

  cizim.fillStyle = "#3f5b7c";
  cizim.textAlign = "center";
  cizim.textBaseline = "middle";
  cizim.fillText(metin, kutuX, yUst + kutuY / 2 + 1);
  cizim.restore();
}

function bahceCiz() {
  cizim.save();

  if (sarsintiSuresi > 0) {
    const guc = (sarsintiSuresi / 0.28) * 7;
    cizim.translate((Math.random() - 0.5) * guc * 2, (Math.random() - 0.5) * guc);
  }

  cizim.imageSmoothingEnabled = true;
  cizim.imageSmoothingQuality = "high";

  arkaplanCiz();

  ortamTozlari.forEach((toz) => {
    const parilti = 0.4 + 0.35 * Math.sin(zamanlayici * 2 + toz.faz);
    yildizCiz(cizim, toz.x, toz.y, toz.boy, zamanlayici * 0.3 + toz.faz, toz.renk, parilti);
  });

  halkalar.forEach((h) => {
    if (h.omur < 0) return;
    const oran = h.omur / h.sure;
    const yaricap = h.yaricap + (h.maksYaricap - h.yaricap) * (1 - Math.pow(1 - oran, 3));
    cizim.save();
    cizim.beginPath();
    cizim.ellipse(h.x, h.y, yaricap, yaricap * 0.42, 0, 0, Math.PI * 2);
    cizim.strokeStyle = h.renk;
    cizim.globalAlpha = Math.max(0, 1 - oran);
    cizim.lineWidth = 4 * (1 - oran) + 1;
    cizim.stroke();
    cizim.restore();
  });

  // Şahin Hoca düşmeden önce sütun uyarısını çiz
  sahinUyarilari.forEach((uyari) => {
    sahinUyariCiz(uyari);
  });

  nesneler.forEach((nesne) => {
    if (nesne.tur === "kalp") {
      kalpCiz(cizim, nesne.x, nesne.y, nesne.boy);
      return;
    }
    if (nesne.tur === "yildiz") {
      kalkanYildizCiz(cizim, nesne.x, nesne.y, nesne.boy, nesne.aci);
      return;
    }

    const resim = gorseller[nesne.tur];
    cizim.save();
    cizim.translate(nesne.x, nesne.y);

    if (nesne.tur === "altin") {
      const nabiz = 1 + Math.sin(zamanlayici * 6 + nesne.faz) * 0.1;
      const hale = cizim.createRadialGradient(0, 0, nesne.boy * 0.1, 0, 0, nesne.boy * 0.62 * nabiz);
      hale.addColorStop(0, "rgba(255, 232, 154, 0.65)");
      hale.addColorStop(1, "rgba(255, 232, 154, 0)");
      cizim.fillStyle = hale;
      cizim.beginPath();
      cizim.arc(0, 0, nesne.boy * 0.62 * nabiz, 0, Math.PI * 2);
      cizim.fill();
    }

    cizim.rotate(nesne.aci);
    if (resim.complete && resim.naturalWidth > 0) {
      cizim.drawImage(resim, -nesne.boy / 2, -nesne.boy / 2, nesne.boy, nesne.boy);
    }
    cizim.restore();
  });

  const yukseklikOran = Math.max(0.45, 1 - tavsan.ziplamaYukseklik / 240);
  cizim.save();
  cizim.fillStyle = "rgba(116, 102, 82, 0.22)";
  cizim.beginPath();
  cizim.ellipse(tavsan.x, tavsan.y - 2, tavsan.boy * 0.26 * yukseklikOran, tavsan.boy * 0.065 * yukseklikOran, 0, 0, Math.PI * 2);
  cizim.fill();
  cizim.restore();

  const kosuZiplama = Math.abs(tavsan.hiz) > 25 && tavsan.ziplamaYukseklik === 0 ? Math.abs(Math.sin(tavsan.yurumeFaz)) * 7 : 0;
  const nefesOlcek = 1 + Math.sin(zamanlayici * 2.8) * 0.014;
  const olcekX = (1 + tavsan.ezilme) * nefesOlcek;
  const olcekY = (1 - tavsan.ezilme) / nefesOlcek;

  // Aktif kalkan halkası (süreli yıldız kalkanı veya Habibe Hoca kalkan hakkı)
  if (kalkanSuresi > 0 || kalkanHakki > 0) {
    const kalkanGorunur = kalkanHakki > 0 || kalkanSuresi > 1.2 || Math.sin(zamanlayici * 20) > -0.2;
    if (kalkanGorunur) {
      const merkezY = tavsan.y - tavsan.ziplamaYukseklik - kosuZiplama - tavsan.boy * 0.48;
      const yaricap = tavsan.boy * 0.56;
      cizim.save();
      const kalkanHale = cizim.createRadialGradient(tavsan.x, merkezY, yaricap * 0.5, tavsan.x, merkezY, yaricap * 1.15);
      kalkanHale.addColorStop(0, "rgba(255, 240, 175, 0.06)");
      kalkanHale.addColorStop(0.8, "rgba(249, 214, 108, 0.28)");
      kalkanHale.addColorStop(1, "rgba(249, 214, 108, 0)");
      cizim.fillStyle = kalkanHale;
      cizim.beginPath();
      cizim.arc(tavsan.x, merkezY, yaricap * 1.15, 0, Math.PI * 2);
      cizim.fill();

      cizim.translate(tavsan.x, merkezY);
      cizim.rotate(zamanlayici * 1.2);
      cizim.strokeStyle = "rgba(218, 172, 62, 0.85)";
      cizim.lineWidth = 3;
      cizim.setLineDash([10, 8]);
      cizim.beginPath();
      cizim.arc(0, 0, yaricap, 0, Math.PI * 2);
      cizim.stroke();
      cizim.restore();
    }
  }

  cizim.save();
  cizim.translate(tavsan.x, tavsan.y - tavsan.ziplamaYukseklik - kosuZiplama);
  if (tavsan.dokunulmazlik > 0) {
    cizim.globalAlpha = Math.sin(zamanlayici * 28) > 0 ? 0.55 : 0.95;
  }
  cizim.scale(tavsan.yon === 1 ? -olcekX : olcekX, olcekY);
  const tavsanResim = seciliTavsanResmi();
  if (tavsanResim.complete && tavsanResim.naturalWidth > 0) {
    cizim.drawImage(tavsanResim, -tavsan.boy / 2, -tavsan.boy * 0.92, tavsan.boy, tavsan.boy);
  }
  cizim.restore();

  parcaciklar.forEach((pr) => {
    const oran = pr.omur / pr.sure;
    yildizCiz(cizim, pr.x, pr.y, pr.boy * (1 - oran * 0.4), pr.aci, pr.renk, 1 - oran);
  });

  piriltilar.forEach((p) => {
    const kalan = 1 - p.omur / p.sure;
    const parilti = (0.55 + 0.45 * Math.sin(zamanlayici * 8 + p.faz)) * Math.min(1, kalan * 2.2);
    yildizCiz(cizim, p.x, p.y, p.boy, p.aci, p.renk, parilti);
  });

  yazilar.forEach((y) => {
    const oran = y.omur / y.sure;
    cizim.save();
    cizim.globalAlpha = Math.max(0, 1 - Math.pow(oran, 1.5));
    cizim.font = `700 ${Math.round(Math.max(18, tavsan.boy * 0.19))}px "Georgia", serif`;
    cizim.textAlign = "center";
    cizim.lineWidth = 4;
    cizim.strokeStyle = "rgba(255, 250, 245, 0.92)";
    cizim.strokeText(y.metin, y.x, y.y);
    cizim.fillStyle = y.renk;
    cizim.fillText(y.metin, y.x, y.y);
    cizim.restore();
  });

  if (kutlamaYazisi) {
    const oran = kutlamaYazisi.omur / kutlamaYazisi.sure;
    const gorunurluk = oran < 0.2 ? oran / 0.2 : Math.max(0, 1 - (oran - 0.2) / 0.8);
    const yaziY = Math.max(130, tavsan.y - tavsan.boy * 1.42) - oran * 24;
    cizim.save();
    cizim.globalAlpha = gorunurluk;
    cizim.font = `700 ${Math.round(Math.min(42, Math.max(26, ekranGenislik * 0.06)))}px "Georgia", serif`;
    cizim.textAlign = "center";
    cizim.lineWidth = 7;
    cizim.strokeStyle = "rgba(255, 250, 245, 0.94)";
    cizim.strokeText(kutlamaYazisi.metin, ekranGenislik / 2, yaziY);
    cizim.fillStyle = "#b5852a";
    cizim.fillText(kutlamaYazisi.metin, ekranGenislik / 2, yaziY);
    cizim.restore();
  }

  if (kirmiziFlas > 0) {
    cizim.fillStyle = `rgba(196, 108, 128, ${kirmiziFlas})`;
    cizim.fillRect(0, 0, ekranGenislik, ekranYukseklik);
  }

  cizim.restore();
}

/* ==========================================================================
   PASTA ATÖLYESİ (kedi, ayı, sincap müşteriler, sabır çubuğu ve pasta yapımı)
   ========================================================================== */
const MUSTERILER = [
  { sinif: "kedi", ad: "Kedi Pamir" },
  { sinif: "ayi", ad: "Ayı Bal" },
  { sinif: "sincap", ad: "Sincap Fındık" },
];

const MALZEME_ADLARI = {
  kek: { vanilya: "Vanilya", kakao: "Kakao", cilekli: "Çilekli" },
  krema: { pembe: "Pembe", krem: "Krem", cikolata: "Çikolata" },
  sus: { cilek: "Çilek", kurdele: "Kurdele", yildiz: "Yıldız" },
};

const RENK_SINIFLARI = {
  vanilya: "n-vanilya",
  kakao: "n-kakao",
  cilekli: "n-cilekli",
  pembe: "n-pembe",
  krem: "n-krem",
  cikolata: "n-cikolata",
  cilek: "n-cilek-sus",
  yildiz: "n-yildiz-sus",
};

const SIPARIS_CUMLERI = [
  "Şu pastayı rica edebilir miyim?",
  "Bugün canım şöyle bir pasta çekti:",
  "Festival için bu pastayı alabilir miyim?",
];

const TESEKKUR_CUMLERI = [
  "Çok teşekkür ederim, harika görünüyor!",
  "Mis gibi olmuş, eline sağlık Pamuk!",
  "Tam istediğim gibi, çok teşekkürler!",
];

let musteriSira = 0;
let mevcutMusteri = MUSTERILER[0];
let aktifSiparis = { kek: "vanilya", krema: "pembe", sus: "cilek" };
let seciliPasta = { kek: null, krema: null, sus: null };
let sabirSure = 26;
let kalanSabir = 26;
let atolyeKilitli = false;
let gecisZamanlayici = null;
let bildirimZamanlayici = null;

function rastgeleEleman(dizi) {
  return dizi[Math.floor(Math.random() * dizi.length)];
}

function atolyeZamanlayicisiniDurdur() {
  clearTimeout(gecisZamanlayici);
  clearTimeout(bildirimZamanlayici);
  gecisZamanlayici = null;
}

function bildirimGoster(metin, hataMi) {
  clearTimeout(bildirimZamanlayici);
  pastaGeriBildirim.textContent = metin;
  pastaGeriBildirim.classList.toggle("hata", Boolean(hataMi));
  pastaGeriBildirim.hidden = false;
  bildirimZamanlayici = setTimeout(() => {
    pastaGeriBildirim.hidden = true;
  }, 1500);
}

function pastaOnizlemeyiGuncelle() {
  pastaKek.className = "pasta-kek" + (seciliPasta.kek ? ` ${seciliPasta.kek}` : "");
  pastaKrema.className = "pasta-krema" + (seciliPasta.krema ? ` ${seciliPasta.krema}` : "");
  pastaSus.className = "pasta-sus" + (seciliPasta.sus ? ` ${seciliPasta.sus}` : "");

  if (seciliPasta.sus === "kurdele") {
    pastaSus.innerHTML = '<img src="resimler/kurdele.png" alt="">';
  } else {
    pastaSus.innerHTML = "";
  }

  malzemeDugmeleri.forEach((dugme) => {
    const tur = dugme.dataset.tur;
    const deger = dugme.dataset.deger;
    dugme.classList.toggle("secili", seciliPasta[tur] === deger);
  });

  const parcalar = [];
  if (seciliPasta.kek) parcalar.push(`${MALZEME_ADLARI.kek[seciliPasta.kek]} kek`);
  if (seciliPasta.krema) parcalar.push(`${MALZEME_ADLARI.krema[seciliPasta.krema]} krema`);
  if (seciliPasta.sus) parcalar.push(`${MALZEME_ADLARI.sus[seciliPasta.sus]} süs`);
  secimOzet.textContent = parcalar.length ? parcalar.join(" + ") : "Kek tabanı, krema ve süs seç";
}

function pastayiTemizle() {
  seciliPasta = { kek: null, krema: null, sus: null };
  pastaOnizlemeyiGuncelle();
}

function siparisCipOlustur(tur, deger) {
  const cip = document.createElement("span");
  cip.className = "siparis-cip";

  if (tur === "sus" && deger === "kurdele") {
    const ikon = document.createElement("img");
    ikon.className = "nokta-resim";
    ikon.src = "resimler/kurdele.png";
    ikon.alt = "";
    cip.appendChild(ikon);
  } else {
    const nokta = document.createElement("i");
    nokta.className = `renk-nokta ${RENK_SINIFLARI[deger]}`;
    cip.appendChild(nokta);
  }

  const yazi = document.createTextNode(MALZEME_ADLARI[tur][deger]);
  cip.appendChild(yazi);
  return cip;
}

function yeniMusteriGetir() {
  atolyeKilitli = false;
  mevcutMusteri = MUSTERILER[musteriSira % MUSTERILER.length];
  musteriSira += 1;

  musteriKarakter.className = `hayvan-musteri ${mevcutMusteri.sinif}`;
  musteriIsim.textContent = mevcutMusteri.ad;

  aktifSiparis = {
    kek: rastgeleEleman(Object.keys(MALZEME_ADLARI.kek)),
    krema: rastgeleEleman(Object.keys(MALZEME_ADLARI.krema)),
    sus: rastgeleEleman(Object.keys(MALZEME_ADLARI.sus)),
  };

  balonYazi.textContent = rastgeleEleman(SIPARIS_CUMLERI);
  siparisOzet.innerHTML = "";
  siparisOzet.appendChild(siparisCipOlustur("kek", aktifSiparis.kek));
  siparisOzet.appendChild(siparisCipOlustur("krema", aktifSiparis.krema));
  siparisOzet.appendChild(siparisCipOlustur("sus", aktifSiparis.sus));

  // Her siparişte 12 saniye; Emre Hoca seçiliyse 3 saniye uzar (15 saniye)
  sabirSure = kayit.seciliGorunum === "emre" ? 15 : 12;
  kalanSabir = sabirSure;
  sabirCubuguGuncelle();
  pastayiTemizle();
}

/* Kalan süreye göre kazanılacak pasta puanı (en çok 10, en az 2) */
function hesaplaPastaPuani() {
  if (kalanSabir <= 0) return 0;
  const oran = Math.max(0, Math.min(1, kalanSabir / sabirSure));
  return Math.max(2, Math.min(10, 2 + Math.round(oran * 8)));
}

function sabirCubuguGuncelle() {
  const oran = Math.max(0, Math.min(1, kalanSabir / sabirSure));
  sabirCubugu.style.width = `${oran * 100}%`;
  sabirCubugu.classList.toggle("orta", oran <= 0.55 && oran > 0.25);
  sabirCubugu.classList.toggle("kritik", oran <= 0.25);
  atolyeSureBilgi.textContent = `${Math.max(0, kalanSabir).toFixed(1)} sn`;
  atolyeKalanPuan.textContent = `Puan: ${hesaplaPastaPuani()}`;
}

function atolyeBaslat() {
  sesBaglamiHazirla();
  atolyeZamanlayicisiniDurdur();
  pastaGeriBildirim.hidden = true;
  yeniMusteriGetir();
}

function atolyeSureBitti() {
  kalanSabir = 0;
  sabirCubuguGuncelle();
  atolyeKilitli = true;
  musteriKarakter.classList.add("uzgun");
  balonYazi.textContent = "Bir dahaki sefere uğrarım.";
  sesHata();
  bildirimGoster("Süre doldu (0 puan)", true);
  gecisZamanlayici = setTimeout(() => {
    if (aktifEkran === "atolye") yeniMusteriGetir();
  }, 1250);
}

function atolyeGuncelle(dt) {
  if (atolyeKilitli) return;
  // Aşçı Pamuk seçiliyse sabır çubuğu daha yavaş azalır
  const sabirHiz = kayit.seciliGorunum === "asci" ? 0.68 : 1;
  kalanSabir -= dt * sabirHiz;
  if (kalanSabir <= 0) {
    atolyeSureBitti();
    return;
  }
  sabirCubuguGuncelle();
}

function pastayiServisEt() {
  if (atolyeKilitli) return;
  if (!seciliPasta.kek || !seciliPasta.krema || !seciliPasta.sus) {
    bildirimGoster("Önce kek, krema ve süs seç", true);
    sesHata();
    return;
  }

  const dogruMu =
    seciliPasta.kek === aktifSiparis.kek &&
    seciliPasta.krema === aktifSiparis.krema &&
    seciliPasta.sus === aktifSiparis.sus;

  if (!dogruMu) {
    pastaStandi.classList.remove("hata-salla");
    void pastaStandi.offsetWidth;
    pastaStandi.classList.add("hata-salla");
    musteriKarakter.classList.remove("uzgun");
    void musteriKarakter.offsetWidth;
    musteriKarakter.classList.add("uzgun");
    balonYazi.textContent = "Siparişim biraz farklıydı, tekrar dener misin?";
    bildirimGoster("Tekrar dene", true);
    sesHata();
    return;
  }

  // Doğru pasta kalan süreye göre 2 ile 10 arası puan kazandırır
  atolyeKilitli = true;
  const kazanilanPuan = hesaplaPastaPuani();
  const festivalAcilsinMi = kayit.mutluMisafir < HEDEF_MISAFIR && kayit.mutluMisafir + 1 === HEDEF_MISAFIR;

  if (kayit.mutluMisafir < HEDEF_MISAFIR) {
    kayit.mutluMisafir += 1;
  }
  puanEkle(kazanilanPuan);

  pastaStandi.classList.remove("servis-anim");
  void pastaStandi.offsetWidth;
  pastaStandi.classList.add("servis-anim");
  musteriKarakter.classList.remove("uzgun");
  musteriKarakter.classList.add("mutlu");
  balonYazi.textContent = rastgeleEleman(TESEKKUR_CUMLERI);
  bildirimGoster(`+${kazanilanPuan} puan`, false);
  sesTesekkur();

  gecisZamanlayici = setTimeout(() => {
    if (aktifEkran !== "atolye") return;
    if (festivalAcilsinMi) {
      ekranGoster("festival");
    } else {
      yeniMusteriGetir();
    }
  }, 1350);
}

/* ==========================================================================
   BUTİK (puanla görünüm satın alma, seçme ve pırıltı efekti)
   ========================================================================== */
function butikPiriltiPatlat(kartElemani) {
  const siniflar = ["", "pembe", "beyaz"];
  const adet = 16;
  for (let i = 0; i < adet; i++) {
    const yildiz = document.createElement("span");
    yildiz.className = `butik-pirilti ${siniflar[i % siniflar.length]}`;
    const aci = (Math.PI * 2 * i) / adet + (Math.random() - 0.5) * 0.35;
    const mesafe = 52 + Math.random() * 58;
    yildiz.style.setProperty("--dx", `${Math.round(Math.cos(aci) * mesafe)}px`);
    yildiz.style.setProperty("--dy", `${Math.round(Math.sin(aci) * mesafe)}px`);
    kartElemani.appendChild(yildiz);
    setTimeout(() => yildiz.remove(), 900);
  }
}

function butikGuncelle(piriltiId) {
  butikKartlari.innerHTML = "";

  GORUNUMLER.forEach((gorunum) => {
    const sahip = kayit.sahipGorunumler.includes(gorunum.id);
    const secili = kayit.seciliGorunum === gorunum.id;
    const eksik = Math.max(0, gorunum.fiyat - kayit.toplamPuan);

    const kart = document.createElement("article");
    kart.className = `gorunum-kart${gorunum.legendary ? " legendary" : ""}${secili ? " secili" : ""}`;

    if (gorunum.legendary) {
      const rozet = document.createElement("span");
      rozet.className = "legendary-rozet";
      rozet.textContent = "LEGENDARY";
      kart.appendChild(rozet);
    }

    const resimKutu = document.createElement("div");
    resimKutu.className = "gorunum-resim-kutu";
    const resim = document.createElement("img");
    resim.src = gorunum.yol;
    resim.alt = gorunum.ad;
    resimKutu.appendChild(resim);

    const ad = document.createElement("h3");
    ad.className = "gorunum-ad";
    ad.textContent = gorunum.ad;

    const fiyat = document.createElement("span");
    fiyat.className = `gorunum-fiyat${gorunum.fiyat === 0 ? " ucretsiz" : ""}`;
    fiyat.textContent = gorunum.fiyat === 0 ? "Ücretsiz" : `${gorunum.fiyat} puan`;

    const guc = document.createElement("p");
    guc.className = "gorunum-guc";
    guc.textContent = gorunum.guc;

    const islem = document.createElement("div");
    islem.className = "gorunum-islem";

    const dugme = document.createElement("button");
    dugme.type = "button";

    if (secili) {
      dugme.className = "gorunum-dugme aktif";
      dugme.textContent = "Kullanılıyor";
      dugme.disabled = true;
    } else if (sahip) {
      dugme.className = "gorunum-dugme kullan";
      dugme.textContent = "Kullan";
      dugme.addEventListener("click", () => {
        kayit.seciliGorunum = gorunum.id;
        kayitYaz();
        sesSecim();
        ustArayuzuGuncelle();
        butikGuncelle();
      });
    } else {
      dugme.className = "gorunum-dugme satin-al";
      dugme.textContent = "Satın al";
      if (eksik > 0) {
        dugme.disabled = true;
        const eksikYazi = document.createElement("span");
        eksikYazi.className = "eksik-puan-yazi";
        eksikYazi.textContent = `${eksik} puan eksik`;
        islem.appendChild(dugme);
        islem.appendChild(eksikYazi);
      } else {
        dugme.addEventListener("click", () => {
          if (kayit.toplamPuan < gorunum.fiyat || kayit.sahipGorunumler.includes(gorunum.id)) return;
          kayit.toplamPuan -= gorunum.fiyat;
          kayit.sahipGorunumler.push(gorunum.id);
          kayitYaz();
          sesKutlama();
          ustArayuzuGuncelle();
          butikGuncelle(gorunum.id);
        });
      }
    }

    if (!islem.contains(dugme)) {
      islem.appendChild(dugme);
    }

    kart.appendChild(resimKutu);
    kart.appendChild(ad);
    kart.appendChild(fiyat);
    kart.appendChild(guc);
    kart.appendChild(islem);
    butikKartlari.appendChild(kart);

    if (piriltiId === gorunum.id) {
      butikPiriltiPatlat(kart);
    }
  });
}

/* ==========================================================================
   FESTİVAL EKRANI (pırıltı yağmuru, yanan mumlar, zıplayan Pamuk)
   ========================================================================== */
let festivalPiriltilari = [];
let mumZamanlayicilari = [];

function festivalBaslat() {
  boyutlariGuncelle();
  festivalPuan.textContent = String(kayit.toplamPuan);
  festivalRekor.textContent = String(kayit.enYuksekToplamPuan);

  festivalPiriltilari = [];
  const adet = ekranGenislik < 520 ? 52 : 85;
  const renkler = ["#fffdf7", "#f6d57a", "#f4b2c4", "#ffe9a8", "#fbe1e8"];
  for (let i = 0; i < adet; i++) {
    festivalPiriltilari.push({
      x: Math.random() * ekranGenislik,
      y: Math.random() * ekranYukseklik,
      boy: 5 + Math.random() * 10,
      hizY: 55 + Math.random() * 95,
      sallanmaHiz: 1.2 + Math.random() * 2,
      sallanmaGenlik: 16 + Math.random() * 28,
      faz: Math.random() * Math.PI * 2,
      aci: Math.random() * Math.PI,
      donusHiz: (Math.random() - 0.5) * 2.5,
      renk: renkler[i % renkler.length],
    });
  }

  mumZamanlayicilari.forEach((id) => clearTimeout(id));
  mumZamanlayicilari = [];
  mumlar.forEach((mum, sira) => {
    mum.classList.remove("yandi");
    const id = setTimeout(() => {
      mum.classList.add("yandi");
      notaCal(523.25 + sira * 110, 0.25, "sine", 0.05, 0);
    }, 240 + sira * 240);
    mumZamanlayicilari.push(id);
  });

  sesKutlama();
}

function festivalGuncelleVeCiz(dt) {
  festivalCizim.clearRect(0, 0, ekranGenislik, ekranYukseklik);
  festivalPiriltilari.forEach((p) => {
    p.y += p.hizY * dt;
    p.x += Math.sin(zamanlayici * p.sallanmaHiz + p.faz) * p.sallanmaGenlik * dt;
    p.aci += p.donusHiz * dt;
    if (p.y > ekranYukseklik + 20) {
      p.y = -18;
      p.x = Math.random() * ekranGenislik;
    }
    const parilti = 0.55 + 0.45 * Math.sin(zamanlayici * 5 + p.faz);
    yildizCiz(festivalCizim, p.x, p.y, p.boy, p.aci, p.renk, parilti);
  });
}

/* Ana animasyon döngüsü */
function dongu(simdi) {
  if (!sonKareZamani) sonKareZamani = simdi;
  const dt = Math.min(0.05, Math.max(0, (simdi - sonKareZamani) / 1000));
  sonKareZamani = simdi;
  zamanlayici += dt;

  if (aktifEkran === "bahce") {
    bahceGuncelle(dt);
    bahceCiz();
  } else if (aktifEkran === "atolye") {
    atolyeGuncelle(dt);
  } else if (aktifEkran === "festival") {
    festivalGuncelleVeCiz(dt);
  }

  requestAnimationFrame(dongu);
}

/* Olay dinleyicileri: yönlendirme, kontrol ve düğmeler */
window.addEventListener("resize", () => {
  boyutlariGuncelle();
  ortamTozlariniOlustur();
});

haritaAcDugmesi.addEventListener("click", () => {
  sesBaglamiHazirla();
  sesSecim();
  ekranGoster("harita");
});

haritaDugmesi.addEventListener("click", () => {
  sesSecim();
  ekranGoster("harita");
});

bahceSecDugmesi.addEventListener("click", () => {
  sesSecim();
  ekranGoster("bahce");
});

atolyeSecDugmesi.addEventListener("click", () => {
  sesSecim();
  ekranGoster("atolye");
});

butikSecDugmesi.addEventListener("click", () => {
  sesSecim();
  ekranGoster("butik");
});

butiktenHaritaya.addEventListener("click", () => {
  sesSecim();
  ekranGoster("harita");
});

bahcedenHaritaya.addEventListener("click", () => {
  sesSecim();
  ekranGoster("harita");
});

tekrarDugmesi.addEventListener("click", () => {
  sesSecim();
  bahceOyunuBaslat();
});

festivalOnizleDugmesi.addEventListener("click", () => {
  sesSecim();
  ekranGoster("festival");
});

festivalHaritaDugme.addEventListener("click", () => {
  sesSecim();
  ekranGoster("harita");
});

festivalYeniDugme.addEventListener("click", () => {
  kayit.mutluMisafir = 0;
  kayitYaz();
  sesSecim();
  ekranGoster("atolye");
});

sifirlaDugmesi.addEventListener("click", () => {
  kayit.toplamPuan = 0;
  kayit.enYuksekToplamPuan = 0;
  kayit.enYuksekBahcePuan = 0;
  kayit.mutluMisafir = 0;
  kayit.sahipGorunumler = ["klasik"];
  kayit.seciliGorunum = "klasik";
  kayitYaz();
  sesSecim();
  ustArayuzuGuncelle();
});

sesDugmesi.addEventListener("click", () => {
  kayit.sesKapali = !kayit.sesKapali;
  kayitYaz();
  ustArayuzuGuncelle();
  if (!kayit.sesKapali) {
    sesKurdele();
  }
});

/* Pasta Atölyesi malzeme seçim ve servis düğmeleri */
malzemeDugmeleri.forEach((dugme) => {
  dugme.addEventListener("click", () => {
    if (atolyeKilitli) return;
    const tur = dugme.dataset.tur;
    const deger = dugme.dataset.deger;
    seciliPasta[tur] = deger;
    pastaOnizlemeyiGuncelle();

    // Yanlış katman seçildiğinde 3 saniye azalır
    if (deger !== aktifSiparis[tur]) {
      kalanSabir = Math.max(0, kalanSabir - 3);
      sabirCubuguGuncelle();
      pastaStandi.classList.remove("hata-salla");
      void pastaStandi.offsetWidth;
      pastaStandi.classList.add("hata-salla");
      bildirimGoster("Yanlış katman (-3 sn)", true);
      sesHata();
      if (kalanSabir <= 0) {
        atolyeSureBitti();
      }
      return;
    }

    sesSecim();
  });
});

temizleDugmesi.addEventListener("click", () => {
  if (atolyeKilitli) return;
  sesSecim();
  pastayiTemizle();
});

servisDugmesi.addEventListener("click", pastayiServisEt);

/* Kurdele Bahçesi klavye, fare ve dokunma kontrolleri */
window.addEventListener("keydown", (olay) => {
  if (aktifEkran !== "bahce") return;
  if (olay.key === "ArrowLeft" || olay.key === "a" || olay.key === "A") {
    tuslar.sol = true;
    olay.preventDefault();
  } else if (olay.key === "ArrowRight" || olay.key === "d" || olay.key === "D") {
    tuslar.sag = true;
    olay.preventDefault();
  } else if ((olay.key === "Enter" || olay.key === " ") && bahceDurumu === "bitti") {
    bahceOyunuBaslat();
    olay.preventDefault();
  }
});

window.addEventListener("keyup", (olay) => {
  if (olay.key === "ArrowLeft" || olay.key === "a" || olay.key === "A") {
    tuslar.sol = false;
  } else if (olay.key === "ArrowRight" || olay.key === "d" || olay.key === "D") {
    tuslar.sag = false;
  }
});

function isaretciGuncelle(olay) {
  if (aktifEkran !== "bahce" || bahceDurumu !== "oynuyor") return;
  const sinir = oyunTuvali.getBoundingClientRect();
  isaretciX = olay.clientX - sinir.left;
  isaretciAktif = true;
}

oyunTuvali.addEventListener("pointermove", isaretciGuncelle);
oyunTuvali.addEventListener("pointerdown", (olay) => {
  sesBaglamiHazirla();
  isaretciGuncelle(olay);
});

/* İlk kurulum ve ana döngünün başlatılması */
boyutlariGuncelle();
ortamTozlariniOlustur();
ustArayuzuGuncelle();
ekranGoster("acilis");
requestAnimationFrame(dongu);
