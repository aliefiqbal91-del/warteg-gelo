import React, { useState } from 'react';
import {
  Utensils,
  Search,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  Flame,
  Clock,
  MapPin,
  Sparkles,
  Receipt,
  X,
  CreditCard,
  Banknote,
  ChefHat
} from 'lucide-react';

const MENU_ITEMS = [
  // Lauk Utama
  {
    id: 'lauk-1',
    name: 'Ayam Goreng Lengkuas',
    category: 'Lauk Utama',
    price: 12000,
    calories: '320 kkal',
    spicy: 0,
    popular: true,
    description: 'Ayam kampung ungkep bumbu kuning dengan taburan serundeng lengkuas gurih.',
    color: 'bg-amber-100 text-amber-800 border-amber-300',
    emoji: '🍗'
  },
  {
    id: 'lauk-2',
    name: 'Rendang Daging Sapi',
    category: 'Lauk Utama',
    price: 16000,
    calories: '410 kkal',
    spicy: 2,
    popular: true,
    description: 'Potongan daging sapi empuk dimasak perlahan dengan santan dan rempah Minang.',
    color: 'bg-red-100 text-red-900 border-red-300',
    emoji: '🥩'
  },
  {
    id: 'lauk-3',
    name: 'Tongkol Balado Pedas',
    category: 'Lauk Utama',
    price: 9000,
    calories: '240 kkal',
    spicy: 3,
    popular: false,
    description: 'Ikan tongkol suwir/potong berlumur sambal balado merah segar.',
    color: 'bg-rose-100 text-rose-800 border-rose-300',
    emoji: '🐟'
  },
  {
    id: 'lauk-4',
    name: 'Telur Dadar Barendo',
    category: 'Lauk Utama',
    price: 7000,
    calories: '210 kkal',
    spicy: 1,
    popular: true,
    description: 'Telur dadar tebal krispi di pinggir dengan irisan daun bawang dan cabai.',
    color: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    emoji: '🍳'
  },
  {
    id: 'lauk-5',
    name: 'Orek Tempe Basah',
    category: 'Lauk Utama',
    price: 5000,
    calories: '180 kkal',
    spicy: 1,
    popular: true,
    description: 'Tempe potong dadu dimasak kecap manis, lengkuas, dan irisan cabai hijau.',
    color: 'bg-orange-100 text-orange-900 border-orange-300',
    emoji: '🟫'
  },
  {
    id: 'lauk-6',
    name: 'Usus Ayam Bumbu Kuning',
    category: 'Lauk Utama',
    price: 6000,
    calories: '195 kkal',
    spicy: 1,
    popular: false,
    description: 'Usus ayam bersih yang diungkep bumbu kunyit aromatik tanpa amis.',
    color: 'bg-amber-100 text-amber-900 border-amber-300',
    emoji: '🍢'
  },

  // Sayuran
  {
    id: 'sayur-1',
    name: 'Sayur Sop Segar',
    category: 'Sayuran',
    price: 5000,
    calories: '95 kkal',
    spicy: 0,
    popular: true,
    description: 'Kuah kaldu bening hangat berisi wortel, kentang, buncis, kol, dan seledri.',
    color: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    emoji: '🥣'
  },
  {
    id: 'sayur-2',
    name: 'Tumis Kangkung Terasi',
    category: 'Sayuran',
    price: 5000,
    calories: '110 kkal',
    spicy: 2,
    popular: false,
    description: 'Kangkung segar ditumis cepat api besar dengan bawang putih dan terasi udang.',
    color: 'bg-green-100 text-green-800 border-green-300',
    emoji: '🥬'
  },
  {
    id: 'sayur-3',
    name: 'Sayur Lodeh Nangka',
    category: 'Sayuran',
    price: 6000,
    calories: '165 kkal',
    spicy: 1,
    popular: false,
    description: 'Nangka muda, kacang panjang, dan labu siam dalam kuah santan gurih.',
    color: 'bg-lime-100 text-lime-800 border-lime-300',
    emoji: '🍲'
  },
  {
    id: 'sayur-4',
    name: 'Capcay Kuah Kental',
    category: 'Sayuran',
    price: 7000,
    calories: '130 kkal',
    spicy: 0,
    popular: true,
    description: 'Aneka sayuran renyah dengan bakso ikan dan kuah bawang putih gurih.',
    color: 'bg-teal-100 text-teal-800 border-teal-300',
    emoji: '🥦'
  },

  // Gorengan & Pelengkap
  {
    id: 'goreng-1',
    name: 'Tempe Mendoan Hangat',
    category: 'Gorengan',
    price: 2500,
    calories: '120 kkal',
    spicy: 0,
    popular: true,
    description: 'Tempe tipis dibalut adonan tepung berbumbu ketumbar dan daun kucai.',
    color: 'bg-amber-50 text-amber-800 border-amber-200',
    emoji: '🥟'
  },
  {
    id: 'goreng-2',
    name: 'Bakwan Sayur Renyah',
    category: 'Gorengan',
    price: 2000,
    calories: '135 kkal',
    spicy: 0,
    popular: false,
    description: 'Gorengan kol, wortel, dan tauge renyah di luar, lembut di dalam.',
    color: 'bg-orange-50 text-orange-800 border-orange-200',
    emoji: '🍘'
  },
  {
    id: 'goreng-3',
    name: 'Perkedel Kentang',
    category: 'Gorengan',
    price: 3500,
    calories: '140 kkal',
    spicy: 0,
    popular: true,
    description: 'Kentang tumbuk lembut dengan seledri, bawang goreng, dan lada.',
    color: 'bg-yellow-50 text-yellow-800 border-yellow-200',
    emoji: '🥔'
  },
  {
    id: 'goreng-4',
    name: 'Kerupuk Kaleng Putih',
    category: 'Gorengan',
    price: 2000,
    calories: '75 kkal',
    spicy: 0,
    popular: false,
    description: 'Kerupuk legendaris teman wajib makan nasi warteg.',
    color: 'bg-stone-100 text-stone-700 border-stone-300',
    emoji: '☁️'
  },

  // Minuman
  {
    id: 'minum-1',
    name: 'Es Teh Manis Jumbo',
    category: 'Minuman',
    price: 4000,
    calories: '90 kkal',
    spicy: 0,
    popular: true,
    description: 'Teh melati seduh pekat dengan gula asli dan es batu kristal.',
    color: 'bg-amber-100 text-amber-900 border-amber-300',
    emoji: '🧋'
  },
  {
    id: 'minum-2',
    name: 'Es Jeruk Peras Murni',
    category: 'Minuman',
    price: 6000,
    calories: '110 kkal',
    spicy: 0,
    popular: true,
    description: 'Perasan jeruk pontianak segar tanpa pemanis buatan.',
    color: 'bg-orange-100 text-orange-800 border-orange-300',
    emoji: '🍊'
  },
  {
    id: 'minum-3',
    name: 'Teh Tawar Hangat',
    category: 'Minuman',
    price: 2000,
    calories: '0 kkal',
    spicy: 0,
    popular: false,
    description: 'Teh hangat tawar untuk menetralkan rasa gurih dan pedas.',
    color: 'bg-stone-100 text-stone-800 border-stone-300',
    emoji: '🍵'
  }
];

const RICE_OPTIONS = [
  { id: 'tanpa-nasi', name: 'Tanpa Nasi (Lauk Saja)', price: 0, desc: 'Cocok untuk dibawa pulang' },
  { id: 'nasi-setengah', name: 'Nasi Putih ½ Porsi', price: 3000, desc: 'Pas untuk porsi ringan' },
  { id: 'nasi-penuh', name: 'Nasi Putih 1 Porsi', price: 5000, desc: 'Porsi standar kenyang' },
  { id: 'nasi-uduk', name: 'Nasi Uduk Gurih', price: 6500, desc: 'Dengan taburan bawang goreng' }
];

const QUICK_NOTES = [
  'Sambal Terasi Pisah',
  'Kuah Sayur Banjir',
  'Bumbu Rendang Banyakin',
  'Tanpa Bawang Goreng',
  'Minta Sendok Plastik'
];

const CATEGORIES = ['Semua', 'Lauk Utama', 'Sayuran', 'Gorengan', 'Minuman'];

const formatRupiah = (number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(number);
};

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRice, setSelectedRice] = useState(RICE_OPTIONS[2]);
  const [cart, setCart] = useState([
    { ...MENU_ITEMS[0], qty: 1 },
    { ...MENU_ITEMS[4], qty: 1 },
    { ...MENU_ITEMS[6], qty: 1 }
  ]);
  const [selectedNotes, setSelectedNotes] = useState(['Sambal Terasi Pisah']);
  const [customNote, setCustomNote] = useState('');
  const [orderType, setOrderType] = useState('Makan di Tempat');
  const [paymentMethod, setPaymentMethod] = useState('QRIS');
  const [customerName, setCustomerName] = useState('');
  const [showReceipt, setShowReceipt] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  // Filter menu
  const filteredMenu = MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'Semua' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Tambah item ke piring
  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  // Kurangi atau hapus item
  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  // Paket hemat tanggal tua
  const applyPaketHemat = () => {
    setSelectedRice(RICE_OPTIONS[2]); // Nasi 1 porsi (5.000)
    setCart([
      { ...MENU_ITEMS[3], qty: 1 }, // Telur Dadar (7.000)
      { ...MENU_ITEMS[4], qty: 1 }, // Orek Tempe (5.000)
      { ...MENU_ITEMS[10], qty: 1 } // Tempe Mendoan (2.500)
    ]);
    setSelectedNotes(['Kuah Sayur Banjir', 'Sambal Terasi Pisah']);
  };

  // Toggle catatan cepat
  const toggleNote = (note) => {
    setSelectedNotes((prev) =>
      prev.includes(note) ? prev.filter((n) => n !== note) : [...prev, note]
    );
  };

  // Kalkulasi harga
  const itemsSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const ricePrice = selectedRice.price;
  const serviceFee = orderType === 'Bungkus' ? 1000 : orderType === 'Pesan Antar' ? 5000 : 0;
  const totalAmount = itemsSubtotal + ricePrice + serviceFee;
  const isFreeTeaEligible = itemsSubtotal + ricePrice >= 30000;

  const handleCheckout = (e) => {
    e.preventDefault();
    const randomNum = `WTG-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderNumber(randomNum);
    setShowReceipt(true);
  };

  const resetOrder = () => {
    setShowReceipt(false);
    setCart([]);
    setSelectedRice(RICE_OPTIONS[2]);
    setSelectedNotes([]);
    setCustomNote('');
    setCustomerName('');
  };

  return (
    <div className="min-h-screen bg-[#FDF8F2] text-stone-800 font-sans">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-30 bg-[#FDF8F2]/95 backdrop-blur-md border-b border-orange-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D95D24] text-white flex items-center justify-center shadow-sm">
              <Utensils className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-lg sm:text-xl tracking-tight text-stone-900 leading-none">
                Warteg Bahari <span className="text-[#D95D24]">Nusantara</span>
              </h1>
              <p className="text-xs text-stone-500 mt-0.5 flex items-center gap-1">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Masakan Rumah Hangat • Buka 06.00 – 22.00
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm text-stone-600">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#D95D24]" />
              Jl. Raya Pamulang No. 45
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#2E5A36]" />
              Siap Saji ±5 Menit
            </span>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-[#2E5A36] via-[#264b2d] to-[#1e3c24] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-amber-200 text-xs font-medium mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                Promo Harian: Belanja min. Rp 30.000 Gratis Es Teh Manis!
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Rakit Piringmu Sendiri, <br className="hidden sm:inline" />
                <span className="text-amber-300">Rasa Rumahan Harga Bersahabat.</span>
              </h2>
              <p className="text-emerald-100/90 text-sm sm:text-base mt-2.5 max-w-xl">
                Pilih lauk dari etalase kaca secara langsung, atur porsi nasi, dan tambahkan catatan
                kuah atau sambal sesuai selera Anda.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <button
                onClick={applyPaketHemat}
                className="px-5 py-3 rounded-xl bg-[#D95D24] hover:bg-[#c24e19] text-white font-semibold text-sm shadow-lg shadow-black/20 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <ChefHat className="w-4 h-4" />
                Paket Kenyang Tanggal Tua (Rp 19.500)
              </button>
              <p className="text-xs text-emerald-200 text-center">
                Isi: Nasi 1 Porsi + Telur Dadar + Orek Tempe + Mendoan
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Kolom Kiri: Etalase Menu */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-6">
            {/* Search & Category Tabs */}
            <div className="bg-white p-4 rounded-2xl border border-orange-100 shadow-xs space-y-4">
              <div className="relative">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari lauk favorit (misal: rendang, orek tempe, mendoan)..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#D95D24]/30 focus:border-[#D95D24]"
                />
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                      selectedCategory === category
                        ? 'bg-[#D95D24] text-white shadow-xs'
                        : 'bg-stone-100 text-stone-600 hover:bg-orange-50 hover:text-[#D95D24]'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid Kartu Menu */}
            {filteredMenu.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-orange-100">
                <p className="text-stone-500 font-medium">Lauk "{searchQuery}" tidak ditemukan di etalase.</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('Semua');
                  }}
                  className="mt-3 text-sm text-[#D95D24] font-semibold hover:underline cursor-pointer"
                >
                  Tampilkan semua menu
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredMenu.map((item) => {
                  const inCart = cart.find((c) => c.id === item.id);
                  return (
                    <div
                      key={item.id}
                      className={`bg-white rounded-2xl p-4 border transition flex flex-col justify-between ${
                        inCart
                          ? 'border-[#D95D24] ring-1 ring-[#D95D24]/20 shadow-sm'
                          : 'border-stone-200/80 hover:border-orange-300'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-12 h-12 rounded-xl border flex items-center justify-center text-2xl shrink-0 ${item.color}`}
                            >
                              {item.emoji}
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <h3 className="font-bold text-stone-900 text-base leading-snug">
                                  {item.name}
                                </h3>
                                {item.popular && (
                                  <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-amber-100 text-amber-800">
                                    Favorit
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-stone-500 mt-0.5 flex items-center gap-2">
                                <span>{item.category}</span>
                                <span>•</span>
                                <span>{item.calories}</span>
                                {item.spicy > 0 && (
                                  <span className="inline-flex items-center text-red-600 font-medium">
                                    <Flame className="w-3 h-3 fill-red-500 mr-0.5" />
                                    Pedas Lv.{item.spicy}
                                  </span>
                                )}
                              </p>
                            </div>
                          </div>
                        </div>

                        <p className="text-xs text-stone-600 mt-3 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                        <span className="font-extrabold text-[#2E5A36] text-base">
                          {formatRupiah(item.price)}
                        </span>

                        {inCart ? (
                          <div className="flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-xl px-2 py-1">
                            <button
                              onClick={() => updateQty(item.id, -1)}
                              className="w-7 h-7 rounded-lg bg-white text-stone-700 hover:bg-orange-100 flex items-center justify-center shadow-2xs cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-6 text-center font-bold text-sm text-stone-900">
                              {inCart.qty}
                            </span>
                            <button
                              onClick={() => updateQty(item.id, 1)}
                              className="w-7 h-7 rounded-lg bg-[#D95D24] text-white hover:bg-[#c24e19] flex items-center justify-center shadow-2xs cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => addToCart(item)}
                            className="px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-[#D95D24] text-white text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Tambah ke Piring
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Kolom Kanan: Rakit Piring & Checkout */}
          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24 space-y-5">
            <form
              onSubmit={handleCheckout}