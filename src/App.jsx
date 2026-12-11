import React, { useState, useEffect, useCallback } from 'react';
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
  ChefHat,
  History,
  RefreshCw,
  Database,
  LogIn,
  LogOut,
  UserCheck,
  Mail,
  Lock,
  User
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from './supabaseClient';

const LOCAL_STORAGE_KEY = 'warteg_bahari_saved_orders_v1';
const LOCAL_SESSION_KEY = 'warteg_bahari_local_user_v1';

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

const formatDateTime = (isoString) => {
  if (!isoString) return '';
  return new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(isoString));
};

const readLocalOrders = (userId) => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    if (!userId) return [];
    return list.filter((item) => item.user_id === userId);
  } catch {
    return [];
  }
};

const writeAllLocalOrders = (orders) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Abaikan jika penyimpanan lokal penuh
  }
};

const readAllLocalOrders = () => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const readLocalUser = () => {
  try {
    const raw = localStorage.getItem(LOCAL_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const writeLocalUser = (user) => {
  try {
    if (user) {
      localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(LOCAL_SESSION_KEY);
    }
  } catch {
    // Abaikan
  }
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

  // State Autentikasi (Supabase Auth + Fallback Lokal)
  const [currentUser, setCurrentUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'
  const [authFullName, setAuthFullName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authInfo, setAuthInfo] = useState('');

  // State Pop-up Pesanan Tersimpan & Supabase
  const [showSavedModal, setShowSavedModal] = useState(false);
  const [savedOrders, setSavedOrders] = useState([]);
  const [isLoadingOrders, setIsLoadingOrders] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dbStatus, setDbStatus] = useState(
    isSupabaseConfigured ? 'supabase' : 'local'
  );
  const [dbError, setDbError] = useState('');

  useEffect(() => {
    let active = true;

    const initSession = async () => {
      if (!isSupabaseConfigured || !supabase) {
        if (active) {
          setCurrentUser(readLocalUser());
          setAuthLoading(false);
        }
        return;
      }

      const { data } = await supabase.auth.getSession();
      if (active) {
        setCurrentUser(data?.session?.user || null);
        setAuthLoading(false);
      }
    };

    initSession();

    if (!isSupabaseConfigured || !supabase) {
      return () => {
        active = false;
      };
    }

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) {
        setCurrentUser(session?.user || null);
      }
    });

    return () => {
      active = false;
      listener?.subscription?.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (currentUser && !customerName) {
      const displayName =
        currentUser.user_metadata?.full_name ||
        (currentUser.email ? currentUser.email.split('@')[0] : '');
      if (displayName) {
        setCustomerName(displayName);
      }
    }
  }, [currentUser, customerName]);

  const fetchSavedOrders = useCallback(async () => {
    setIsLoadingOrders(true);
    setDbError('');

    if (!currentUser) {
      setSavedOrders([]);
      setIsLoadingOrders(false);
      return;
    }

    if (!isSupabaseConfigured || !supabase) {
      setDbStatus('local');
      setSavedOrders(readLocalOrders(currentUser.id));
      setIsLoadingOrders(false);
      return;
    }

    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('user_id', currentUser.id)
      .order('created_at', { ascending: false })
      .limit(30);

    if (error) {
      setDbStatus('local');
      setDbError(error.message);
      setSavedOrders(readLocalOrders(currentUser.id));
    } else {
      setDbStatus('supabase');
      setSavedOrders(data || []);
    }

    setIsLoadingOrders(false);
  }, [currentUser]);

  useEffect(() => {
    fetchSavedOrders();
  }, [fetchSavedOrders]);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthSubmitting(true);
    setAuthError('');
    setAuthInfo('');

    const cleanEmail = authEmail.trim();
    const cleanName = authFullName.trim();

    if (!isSupabaseConfigured || !supabase) {
      const mockUser = {
        id: `local-user-${btoa(cleanEmail).slice(0, 12)}`,
        email: cleanEmail,
        user_metadata: { full_name: cleanName || cleanEmail.split('@')[0] }
      };
      writeLocalUser(mockUser);
      setCurrentUser(mockUser);
      setShowAuthModal(false);
      setAuthPassword('');
      setAuthSubmitting(false);
      return;
    }

    if (authMode === 'register') {
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password: authPassword,
        options: {
          data: { full_name: cleanName || cleanEmail.split('@')[0] }
        }
      });

      if (error) {
        setAuthError(error.message);
      } else if (data?.user) {
        if (data.session) {
          await supabase.from('profiles').upsert([
            {
              id: data.user.id,
              email: cleanEmail,
              full_name: cleanName || cleanEmail.split('@')[0],
              role: 'customer'
            }
          ]);
          setCurrentUser(data.user);
          setShowAuthModal(false);
          setAuthPassword('');
        } else {
          setAuthInfo(
            'Akun berhasil didaftarkan. Silakan cek kotak masuk email untuk verifikasi lalu login.'
          );
          setAuthMode('login');
        }
      }
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password: authPassword
      });

      if (error) {
        setAuthError(error.message);
      } else if (data?.user) {
        await supabase.from('profiles').upsert([
          {
            id: data.user.id,
            email: data.user.email || cleanEmail,
            full_name:
              data.user.user_metadata?.full_name || cleanEmail.split('@')[0],
            role: 'customer'
          }
        ]);
        setCurrentUser(data.user);
        setShowAuthModal(false);
        setAuthPassword('');
      }
    }

    setAuthSubmitting(false);
  };

  const handleLogout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    } else {
      writeLocalUser(null);
    }
    setCurrentUser(null);
    setSavedOrders([]);
  };

  const filteredMenu = MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'Semua' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const applyPaketHemat = () => {
    setSelectedRice(RICE_OPTIONS[2]);
    setCart([
      { ...MENU_ITEMS[3], qty: 1 },
      { ...MENU_ITEMS[4], qty: 1 },
      { ...MENU_ITEMS[10], qty: 1 }
    ]);
    setSelectedNotes(['Kuah Sayur Banjir', 'Sambal Terasi Pisah']);
  };

  const toggleNote = (note) => {
    setSelectedNotes((prev) =>
      prev.includes(note) ? prev.filter((n) => n !== note) : [...prev, note]
    );
  };

  const itemsSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const ricePrice = selectedRice.price;
  const serviceFee = orderType === 'Bungkus' ? 1000 : orderType === 'Pesan Antar' ? 5000 : 0;
  const totalAmount = itemsSubtotal + ricePrice + serviceFee;
  const isFreeTeaEligible = itemsSubtotal + ricePrice >= 30000;

  const handleCheckout = async (e) => {
    e.preventDefault();

    if (!currentUser) {
      setAuthError('Silakan login terlebih dahulu agar pesanan tersimpan ke akun dan database Anda.');
      setAuthMode('login');
      setShowAuthModal(true);
      return;
    }

    setIsSubmitting(true);
    setDbError('');

    const randomNum = `WTG-${Math.floor(1000 + Math.random() * 9000)}`;
    const combinedNotes = [...selectedNotes, customNote].filter(Boolean).join(', ');
    const compactItems = cart.map((item) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      qty: item.qty,
      emoji: item.emoji
    }));

    const payload = {
      user_id: currentUser.id,
      order_number: randomNum,
      customer_name: customerName.trim(),
      order_type: orderType,
      payment_method: paymentMethod,
      rice_name: selectedRice.name,
      rice_price: ricePrice,
      service_fee: serviceFee,
      items_subtotal: itemsSubtotal,
      total_amount: totalAmount,
      free_tea: isFreeTeaEligible,
      notes: combinedNotes,
      items: compactItems
    };

    let savedRecord = {
      ...payload,
      id: `local-${Date.now()}`,
      created_at: new Date().toISOString()
    };

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from('orders')
        .insert([payload])
        .select()
        .single();

      if (error) {
        setDbStatus('local');
        setDbError(error.message);
        const updatedAll = [savedRecord, ...readAllLocalOrders()];
        writeAllLocalOrders(updatedAll);
        setSavedOrders(readLocalOrders(currentUser.id));
      } else if (data) {
        setDbStatus('supabase');
        savedRecord = data;
        setSavedOrders((prev) => [data, ...prev]);
      }
    } else {
      setDbStatus('local');
      const updatedAll = [savedRecord, ...readAllLocalOrders()];
      writeAllLocalOrders(updatedAll);
      setSavedOrders(readLocalOrders(currentUser.id));
    }

    setOrderNumber(savedRecord.order_number);
    setShowReceipt(true);
    setIsSubmitting(false);
  };

  const handleReorderSaved = (order) => {
    const matchedRice =
      RICE_OPTIONS.find((r) => r.name === order.rice_name) || RICE_OPTIONS[2];
    setSelectedRice(matchedRice);

    const rebuiltCart = Array.isArray(order.items)
      ? order.items.map((savedItem) => {
          const baseMenu = MENU_ITEMS.find((m) => m.id === savedItem.id);
          if (baseMenu) {
            return { ...baseMenu, qty: savedItem.qty || 1 };
          }
          return {
            id: savedItem.id || `custom-${savedItem.name}`,
            name: savedItem.name,
            price: savedItem.price || 0,
            qty: savedItem.qty || 1,
            emoji: savedItem.emoji || '🍽️'
          };
        })
      : [];

    setCart(rebuiltCart);
    setCustomerName(order.customer_name || '');
    setOrderType(order.order_type || 'Makan di Tempat');
    setPaymentMethod(order.payment_method || 'QRIS');
    setCustomNote(order.notes || '');
    setSelectedNotes([]);
    setShowSavedModal(false);
  };

  const handleDeleteSavedOrder = async (order) => {
    if (isSupabaseConfigured && supabase && !String(order.id).startsWith('local-')) {
      const { error } = await supabase.from('orders').delete().eq('id', order.id);
      if (error) {
        setDbError(error.message);
        return;
      }
    }
    const remainingAll = readAllLocalOrders().filter((item) => item.id !== order.id);
    writeAllLocalOrders(remainingAll);
    setSavedOrders((prev) => prev.filter((item) => item.id !== order.id));
  };

  const resetOrder = () => {
    setShowReceipt(false);
    setCart([]);
    setSelectedRice(RICE_OPTIONS[2]);
    setSelectedNotes([]);
    setCustomNote('');
  };

  const activeUserLabel =
    currentUser?.user_metadata?.full_name ||
    currentUser?.email ||
    'Akun';

  return (
    <div className="min-h-screen bg-[#FDF8F2] text-stone-800 font-sans">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-30 bg-[#FDF8F2]/95 backdrop-blur-md border-b border-orange-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#D95D24] text-white flex items-center justify-center shadow-sm shrink-0">
              <Utensils className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h1 className="font-bold text-base sm:text-xl tracking-tight text-stone-900 leading-none truncate">
                Warteg Bahari <span className="text-[#D95D24]">Nusantara</span>
              </h1>
              <p className="text-xs text-stone-500 mt-0.5 hidden sm:flex items-center gap-1.5 truncate">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
                Masakan Rumah Hangat • Buka 06.00 – 22.00
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden xl:flex items-center gap-4 text-sm text-stone-600 mr-1">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#D95D24]" />
                Jl. Raya Pamulang No. 45
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#2E5A36]" />
                Siap Saji ±5 Menit
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowSavedModal(true);
                fetchSavedOrders();
              }}
              className="px-3 py-2 rounded-xl bg-white hover:bg-orange-50 border border-orange-200 text-stone-800 text-xs sm:text-sm font-semibold flex items-center gap-1.5 shadow-2xs transition cursor-pointer"
            >
              <History className="w-4 h-4 text-[#D95D24]" />
              <span className="hidden md:inline">Pesanan Tersimpan</span>
              <span className="px-2 py-0.5 rounded-full bg-[#2E5A36] text-white text-xs font-bold">
                {savedOrders.length}
              </span>
            </button>

            {authLoading ? null : currentUser ? (
              <div className="flex items-center gap-1.5">
                <div className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold max-w-[160px] truncate">
                  <UserCheck className="w-3.5 h-3.5 text-[#2E5A36] shrink-0" />
                  <span className="truncate">{activeUserLabel}</span>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Keluar akun"
                  className="px-3 py-2 rounded-xl bg-stone-100 hover:bg-red-50 hover:text-red-700 border border-stone-200 text-stone-700 text-xs font-semibold flex items-center gap-1 transition cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Keluar</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setAuthError('');
                  setAuthInfo('');
                  setAuthMode('login');
                  setShowAuthModal(true);
                }}
                className="px-3.5 py-2 rounded-xl bg-[#2E5A36] hover:bg-[#24472a] text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 shadow-xs transition cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Masuk</span>
              </button>
            )}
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
                type="button"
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
                    type="button"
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

            {filteredMenu.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-orange-100">
                <p className="text-stone-500 font-medium">Lauk "{searchQuery}" tidak ditemukan di etalase.</p>
                <button
                  type="button"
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
                              type="button"
                              onClick={() => updateQty(item.id, -1)}
                              className="w-7 h-7 rounded-lg bg-white text-stone-700 hover:bg-orange-100 flex items-center justify-center shadow-2xs cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-6 text-center font-bold text-sm text-stone-900">
                              {inCart.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, 1)}
                              className="w-7 h-7 rounded-lg bg-[#D95D24] text-white hover:bg-[#c24e19] flex items-center justify-center shadow-2xs cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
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
              className="bg-white rounded-2xl border border-orange-200/90 shadow-md overflow-hidden"
            >
              <div className="bg-[#2E5A36] text-white px-5 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-5 h-5 text-amber-300" />
                  <div>
                    <h2 className="font-bold text-base">Piring Pesanan Anda</h2>
                    <p className="text-xs text-emerald-200">
                      {cart.reduce((sum, i) => sum + i.qty, 0)} lauk terpilih
                    </p>
                  </div>
                </div>
                {cart.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCart([])}
                    className="text-xs text-emerald-200 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Kosongkan
                  </button>
                )}
              </div>

              <div className="p-5 space-y-5">
                {!currentUser && !authLoading && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-2 text-xs text-amber-950">
                    <span>Masuk akun dulu agar pesanan tersimpan ke database.</span>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthError('');
                        setAuthInfo('');
                        setShowAuthModal(true);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-[#2E5A36] text-white font-semibold shrink-0 cursor-pointer"
                    >
                      Masuk
                    </button>
                  </div>
                )}

                <div className="bg-[#F4EFE6] rounded-2xl p-4 border border-stone-200/80 text-center">
                  <div className="w-44 h-44 mx-auto rounded-full bg-white border-4 border-stone-200 shadow-inner flex items-center justify-center relative overflow-hidden">
                    <div className="w-36 h-36 rounded-full bg-[#3A7244] border-2 border-dashed border-emerald-200/50 flex flex-wrap items-center justify-center gap-1.5 p-3">
                      {selectedRice.id !== 'tanpa-nasi' && (
                        <span
                          title={selectedRice.name}
                          className="px-2 py-1 rounded-full bg-white text-stone-800 text-[11px] font-bold shadow-xs"
                        >
                          🍚 Nasi
                        </span>
                      )}
                      {cart.length === 0 ? (
                        <span className="text-xs text-emerald-100/90 font-medium px-2">
                          Piring masih kosong, pilih lauk di samping
                        </span>
                      ) : (
                        cart.map((item) => (
                          <span
                            key={item.id}
                            title={`${item.name} (${item.qty}x)`}
                            className="w-8 h-8 rounded-full bg-white/95 shadow-xs flex items-center justify-center text-base relative"
                          >
                            {item.emoji}
                            {item.qty > 1 && (
                              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#D95D24] text-white text-[9px] font-bold flex items-center justify-center">
                                {item.qty}
                              </span>
                            )}
                          </span>
                        ))
                      )}
                    </div>
                  </div>
                  <p className="text-[11px] text-stone-500 mt-2">
                    Simulasi penyajian piring beralas daun pisang
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
                    1. Pilih Porsi Nasi
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {RICE_OPTIONS.map((rice) => (
                      <button
                        type="button"
                        key={rice.id}
                        onClick={() => setSelectedRice(rice)}
                        className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                          selectedRice.id === rice.id
                            ? 'border-[#D95D24] bg-orange-50/70'
                            : 'border-stone-200 hover:border-stone-300'
                        }`}
                      >
                        <div className="font-semibold text-xs text-stone-900">{rice.name}</div>
                        <div className="text-xs font-bold text-[#2E5A36] mt-0.5">
                          {rice.price === 0 ? 'Gratis' : formatRupiah(rice.price)}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
                    2. Rincian Lauk & Sayur
                  </label>
                  {cart.length === 0 ? (
                    <p className="text-xs text-stone-400 italic py-2">
                      Belum ada lauk yang ditambahkan.
                    </p>
                  ) : (
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between text-sm bg-stone-50 px-3 py-2 rounded-xl"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span>{item.emoji}</span>
                            <div className="truncate">
                              <p className="font-medium text-stone-800 truncate">{item.name}</p>
                              <p className="text-xs text-stone-500">
                                {formatRupiah(item.price)} x {item.qty}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, -1)}
                              className="w-6 h-6 rounded-md bg-white border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-stone-100 cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-5 text-center text-xs font-bold">{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, 1)}
                              className="w-6 h-6 rounded-md bg-white border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-stone-100 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
                    3. Catatan Racikan (Opsional)
                  </label>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {QUICK_NOTES.map((note) => {
                      const active = selectedNotes.includes(note);
                      return (
                        <button
                          type="button"
                          key={note}
                          onClick={() => toggleNote(note)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition cursor-pointer ${
                            active
                              ? 'bg-[#2E5A36] text-white border-[#2E5A36]'
                              : 'bg-stone-50 text-stone-600 border-stone-200 hover:border-stone-300'
                          }`}
                        >
                          {active ? '✓ ' : '+ '}
                          {note}
                        </button>
                      );
                    })}
                  </div>
                  <input
                    type="text"
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder="Catatan tambahan (misal: ayam bagian paha)..."
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:border-[#D95D24]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 pt-2 border-t border-stone-100">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                      4. Penyajian & Pembayaran
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {['Makan di Tempat', 'Bungkus', 'Pesan Antar'].map((type) => (
                        <button
                          type="button"
                          key={type}
                          onClick={() => setOrderType(type)}
                          className={`py-2 px-2 rounded-xl text-xs font-semibold border text-center transition cursor-pointer ${
                            orderType === type
                              ? 'bg-orange-50 border-[#D95D24] text-[#D95D24]'
                              : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('QRIS')}
                      className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
                        paymentMethod === 'QRIS'
                          ? 'bg-stone-900 text-white border-stone-900'
                          : 'border-stone-200 text-stone-600'
                      }`}
                    >
                      <CreditCard className="w-3.5 h-3.5" />
                      QRIS
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('Tunai')}
                      className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
                        paymentMethod === 'Tunai'
                          ? 'bg-stone-900 text-white border-stone-900'
                          : 'border-stone-200 text-stone-600'
                      }`}
                    >
                      <Banknote className="w-3.5 h-3.5" />
                      Tunai di Kasir
                    </button>
                  </div>

                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Nama Pemesan / Nomor Meja..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:border-[#D95D24]"
                  />
                </div>

                <div className="bg-stone-50 rounded-xl p-3.5 space-y-1.5 text-xs">
                  <div className="flex justify-between text-stone-600">
                    <span>Subtotal Lauk & Minum</span>
                    <span>{formatRupiah(itemsSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>{selectedRice.name}</span>
                    <span>{formatRupiah(ricePrice)}</span>
                  </div>
                  {serviceFee > 0 && (
                    <div className="flex justify-between text-stone-600">
                      <span>
                        {orderType === 'Bungkus' ? 'Kertas Minyak & Karet' : 'Ongkos Kirim Lokal'}
                      </span>
                      <span>{formatRupiah(serviceFee)}</span>
                    </div>
                  )}
                  {isFreeTeaEligible && (
                    <div className="flex justify-between text-emerald-700 font-semibold">
                      <span>🎁 Bonus Es Teh Manis</span>
                      <span>GRATIS</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-stone-200 flex justify-between items-center text-base font-extrabold text-stone-900">
                    <span>Total Bayar</span>
                    <span className="text-[#D95D24]">{formatRupiah(totalAmount)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || (cart.length === 0 && selectedRice.id === 'tanpa-nasi')}
                  className="w-full py-3.5 rounded-xl bg-[#D95D24] hover:bg-[#c24e19] disabled:bg-stone-300 text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Receipt className="w-4 h-4" />
                  {isSubmitting
                    ? 'Menyimpan Pesanan...'
                    : `Pesan Sekarang • ${formatRupiah(totalAmount)}`}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>

      {/* Modal Login / Daftar Akun */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-stone-200">
            <div className="flex items-center justify-between pb-4 border-b border-stone-200">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#2E5A36] text-white flex items-center justify-center">
                  <LogIn className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-stone-900 leading-tight">
                    {authMode === 'login' ? 'Masuk ke Akun' : 'Daftar Akun Baru'}
                  </h3>
                  <p className="text-xs text-stone-500">
                    {isSupabaseConfigured
                      ? 'Autentikasi & database Supabase'
                      : 'Mode penyimpanan lokal (LocalStorage)'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowAuthModal(false)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5 bg-stone-100 p-1 rounded-xl mt-4">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  setAuthError('');
                }}
                className={`py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  authMode === 'login'
                    ? 'bg-white text-stone-900 shadow-2xs'
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                Masuk
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('register');
                  setAuthError('');
                }}
                className={`py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  authMode === 'register'
                    ? 'bg-white text-stone-900 shadow-2xs'
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                Daftar
              </button>
            </div>

            {authError && (
              <div className="mt-4 px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                {authError}
              </div>
            )}

            {authInfo && (
              <div className="mt-4 px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-medium">
                {authInfo}
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="mt-4 space-y-3.5">
              {authMode === 'register' && (
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Nama Lengkap
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={authFullName}
                      onChange={(e) => setAuthFullName(e.target.value)}
                      placeholder="Nama Anda..."
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:border-[#2E5A36]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:border-[#2E5A36]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Kata Sandi
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    placeholder="Minimal 6 karakter"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:border-[#2E5A36]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={authSubmitting}
                className="w-full py-3 rounded-xl bg-[#D95D24] hover:bg-[#c24e19] disabled:bg-stone-300 text-white font-bold text-sm shadow-md transition cursor-pointer"
              >
                {authSubmitting
                  ? 'Memproses...'
                  : authMode === 'login'
                    ? 'Masuk Sekarang'
                    : 'Buat Akun'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Pop-up Pesanan Tersimpan */}
      {showSavedModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-stone-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-orange-100 text-[#D95D24] flex items-center justify-center">
                  <History className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base sm:text-lg text-stone-900 leading-tight">
                    Pesanan Tersimpan
                  </h3>
                  <p className="text-xs text-stone-500 flex items-center gap-1 mt-0.5">
                    <Database className="w-3 h-3 text-[#2E5A36]" />
                    {dbStatus === 'supabase'
                      ? 'Terhubung ke Supabase'
                      : 'Mode Lokal (LocalStorage)'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={fetchSavedOrders}
                  title="Muat ulang"
                  className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-600 cursor-pointer"
                >
                  <RefreshCw className={`w-4 h-4 ${isLoadingOrders ? 'animate-spin' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => setShowSavedModal(false)}
                  className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {dbError && (
              <div className="mx-6 mt-4 px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                Supabase fallback aktif: {dbError}
              </div>
            )}

            <div className="p-6 overflow-y-auto space-y-3 flex-1">
              {!currentUser ? (
                <div className="text-center py-10 space-y-3">
                  <p className="text-sm font-semibold text-stone-700">
                    Anda belum masuk akun.
                  </p>
                  <p className="text-xs text-stone-500 max-w-xs mx-auto">
                    Masuk terlebih dahulu untuk melihat dan memuat kembali riwayat pesanan dari database Anda.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setShowSavedModal(false);
                      setShowAuthModal(true);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#2E5A36] hover:bg-[#24472a] text-white text-xs font-bold cursor-pointer"
                  >
                    Masuk Sekarang
                  </button>
                </div>
              ) : isLoadingOrders ? (
                <p className="text-sm text-stone-500 text-center py-8">
                  Memuat daftar pesanan tersimpan...
                </p>
              ) : savedOrders.length === 0 ? (
                <div className="text-center py-10 space-y-2">
                  <p className="text-sm font-medium text-stone-600">
                    Belum ada pesanan tersimpan untuk akun ini.
                  </p>
                  <p className="text-xs text-stone-400">
                    Pesanan yang Anda checkout akan otomatis tersimpan di sini.
                  </p>
                </div>
              ) : (
                savedOrders.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-2xl border border-stone-200 p-4 bg-[#FDF8F2]/60 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-extrabold text-sm text-stone-900">
                            {order.order_number}
                          </span>
                          <span className="text-xs font-semibold text-[#2E5A36]">
                            • {order.customer_name}
                          </span>
                        </div>
                        <p className="text-[11px] text-stone-500 mt-0.5">
                          {formatDateTime(order.created_at)} • {order.order_type} •{' '}
                          {order.payment_method}
                        </p>
                      </div>
                      <span className="font-extrabold text-sm text-[#D95D24] shrink-0">
                        {formatRupiah(order.total_amount || 0)}
                      </span>
                    </div>

                    <div className="text-xs text-stone-700 bg-white rounded-xl p-2.5 border border-stone-100">
                      <span className="font-semibold">{order.rice_name}</span>
                      {Array.isArray(order.items) && order.items.length > 0 && (
                        <span>
                          {' '}
                          +{' '}
                          {order.items
                            .map((it) => `${it.name} (${it.qty}x)`)
                            .join(', ')}
                        </span>
                      )}
                      {order.notes && (
                        <p className="text-[11px] text-amber-800 mt-1">
                          Catatan: {order.notes}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleDeleteSavedOrder(order)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold text-red-600 hover:bg-red-50 flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Hapus
                      </button>
                      <button
                        type="button"
                        onClick={() => handleReorderSaved(order)}
                        className="px-3.5 py-1.5 rounded-lg bg-[#2E5A36] hover:bg-[#24472a] text-white text-xs font-semibold cursor-pointer"
                      >
                        Muat ke Piring
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal Struk Digital */}
      {showReceipt && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-stone-200 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-dashed border-stone-300">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-7 h-7 text-emerald-600" />
                <div>
                  <h3 className="font-extrabold text-lg text-stone-900">Pesanan Diterima!</h3>
                  <p className="text-xs text-stone-500">
                    No. Antrean: {orderNumber} •{' '}
                    {dbStatus === 'supabase' ? 'Tersimpan di Supabase' : 'Tersimpan Lokal'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowReceipt(false)}
                className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-500 hover:text-stone-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-4 space-y-3 text-sm">
              <div className="flex justify-between text-xs text-stone-500">
                <span>Pemesan: <strong className="text-stone-800">{customerName}</strong></span>
                <span>{orderType} • {paymentMethod}</span>
              </div>

              <div className="bg-stone-50 rounded-2xl p-3.5 space-y-2 border border-stone-100">
                {selectedRice.id !== 'tanpa-nasi' && (
                  <div className="flex justify-between text-xs">
                    <span>{selectedRice.name}</span>
                    <span className="font-semibold">{formatRupiah(selectedRice.price)}</span>
                  </div>
                )}
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between text-xs">
                    <span>
                      {item.name} <span className="text-stone-400">x{item.qty}</span>
                    </span>
                    <span className="font-semibold">{formatRupiah(item.price * item.qty)}</span>
                  </div>
                ))}
                {isFreeTeaEligible && (
                  <div className="flex justify-between text-xs text-emerald-700 font-semibold">
                    <span>Bonus Es Teh Manis (Promo)</span>
                    <span>Rp 0</span>
                  </div>
                )}
              </div>

              {(selectedNotes.length > 0 || customNote) && (
                <div className="text-xs bg-amber-50 text-amber-900 p-3 rounded-xl border border-amber-200/70">
                  <span className="font-bold">Catatan Dapur: </span>
                  {[...selectedNotes, customNote].filter(Boolean).join(', ')}
                </div>
              )}

              <div className="pt-2 border-t border-dashed border-stone-300 flex justify-between items-center font-extrabold text-base">
                <span>Total Dibayar</span>
                <span className="text-[#D95D24]">{formatRupiah(totalAmount)}</span>
              </div>
            </div>

            <div className="pt-2 flex gap-2.5">
              <button
                type="button"
                onClick={resetOrder}
                className="w-full py-3 rounded-xl bg-[#2E5A36] hover:bg-[#24472a] text-white font-semibold text-sm transition cursor-pointer"
              >
                Buat Pesanan Baru
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}