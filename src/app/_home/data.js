// Text and lists shown on the homepage. Edit content here, not in the components.

export const NAV_LINKS = [
  { href: "#contact", label: "Холбоо барих" },
  { href: "#faq", label: "Асуулт & хариулт" },
  { href: "#offer", label: "Үйлчилгээ" },
  { href: "#about", label: "Бидний тухай" },
  { href: "#home", label: "Нүүр", active: true },
];

export const NAV_ORDER = [...NAV_LINKS].reverse();

export const STATS = [
  { value: "400+", label: "Суралцагч" },
  { value: "200+", label: "Хичээл" },
  { value: "6", label: "Сэдэв" },
  { value: "94%", label: "Сэтгэл ханамж" },
];

export const OFFERS = [
  {
    title: "Үгийн сан",
    desc: "Кирилл монгол хэлэнд түгээмэл алдаатай бичигддэг журамласан 700 үгийг зөв бичиж сурах дасгал ажлууд",
    icon: "pencil",
  },
  {
    title: "Зөв бичих дүрэм",
    desc: "Гээгдэх гээгдэхгүй эгшгийн дүрэм, эгшигт болон заримдаг гийгүүлэгчийн дүрэм, зөөлний тэмдгийн дүрэм гэх мэт зөв бичгийн дүрмийн дасгалууд",
    icon: "book",
  },
  {
    title: "Монгол бичиг",
    desc: "Хэл бичгийн элсэлтийн шалгалтанд орж ирдэг богино эхүүдийг кирилл бичигт хөрвүүлэх дасгалууд",
    icon: "quill",
  },
  {
    title: "Хэлц үгс",
    desc: "Одоогийн нийгэмд цөөн хэрэглэгдэх өвөрмөц далд утгатай хэлц үгсийг танин мэдэх",
    icon: "bubble",
  },
];

export const FAQS = [
  {
    q: "Төлбөртэй юу?",
    a: "Үгүй.",
  },
  {
    q: "Үр дүнтэй юу?",
    a: "Тийм ээ, өдөр бүр тогтмол дасгал хийсэн суралцагчид 4–6 долоо хоногийн дараа зөв бичих дүрэмдээ мэдэгдэхүйц ахиц гаргадаг.",
  },
  {
    q: "Гар утсанд ашиглах боломжтой юу?",
    a: "Тийм ээ, вэбсайт бүх төхөөрөмж дээр ажиллана",
  },
  {
    q: "Эх сурвалж баталгаатай юу?",
    a: "Тийм ээ, бид 2017 оны журамласан толь болон монгол хэлний мэргэжлийн багш нараас зөвлөгөө аван ажилладаг.",
  },
];

// Add `photo` (a file in public/) to show a founder's picture instead of the sheep.
// Optional `photoPos` moves the photo inside the circle (default "50% 20%"; smaller 2nd number = photo sits lower).
// `latin` is the full name in Latin letters, shown small under the Mongolian name so Google can match name searches.
// `cutout` is the photo with the background removed plus the outline and shadow (made from `photo`).
// Optional `bio` is a short line shown in the box under the photo.
export const FOUNDERS = [
  { name: "Н. Одбаяр", latin: "Odbayar Nyambayar", photo: "/images/founders/odbayar.jpg", cutout: "/images/founders/cutout/odbayar.png", photoPos: "50% 8%" },
  { name: "С. Төгөлдөр", latin: "Tuguldur S.", photo: "/images/founders/tuguldur.jpg", cutout: "/images/founders/cutout/tuguldur.png", photoPos: "50% 50%" },
  { name: "Ч. Мичид-Эрдэнэ", latin: "Michid-Erdene Chadraabal", photo: "/images/founders/michid.jpg", cutout: "/images/founders/cutout/michid.png" },
  { name: "Г. Ундрам", latin: "Undram Ganzorig", photo: "/images/founders/undram.jpg", cutout: "/images/founders/cutout/undram.png" },
];

export const AVATAR_BG = ["#e0f2fe", "#dcfce7", "#fef9c3", "#fce7f3", "#ede9fe"];

// Soft card colours (background, border, accent) used for the stat and service cards.
export const PASTELS = [
  { bg: "#eff6ff", border: "#dbeafe", accent: "#0284c7" },
  { bg: "#f0fdf4", border: "#dcfce7", accent: "#16a34a" },
  { bg: "#fefce8", border: "#fef08a", accent: "#ca8a04" },
  { bg: "#fdf2f8", border: "#fbcfe8", accent: "#db2777" },
];
