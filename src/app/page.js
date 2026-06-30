'use client';
import React, { useState, useEffect } from 'react';

// Varian Rasa & Ukuran GELACOFFEE
const FLAVORS = ['Espresso', 'Cappucino', 'Mochacino', 'Caramel Machiato', 'Palm Sugar Latte'];
const SIZES = [
  { id: 'solo-cone', name: 'Solo Cone', scoop: 1, weight: 80, price: 25000 },
  { id: 'solo-cup', name: 'Solo Cup', scoop: 1, weight: 80, price: 22000 },
  { id: 'duet-cup', name: 'Duet Cup', scoop: 2, weight: 110, price: 38000 }, // 55gr per rasa
];

export default function POSDashboard() {
  // MANAGEMENT
  const [mounted, setMounted] = useState(false);
  const [inventory, setInventory] = useState({
    'Espresso': 3500, 'Cappucino': 3500, 'Mochacino': 3500, 'Caramel Machiato': 3500, 'Palm Sugar Latte': 3500
  });
  const [cart, setCart] = useState([]);
  const [salesHistory, setSalesHistory] = useState([]);
  const [selectedSize, setSelectedSize] = useState(SIZES[0]);
  const [selectedFlavors, setSelectedFlavors] = useState([]);
  const [staffMessage, setStaffMessage] = useState('');
  
  // Simulator Pengujian
  const [simulatedHour, setSimulatedHour] = useState(new Date().getHours());

  // HYDRATION & RE-CALCULATE SIMULATOR REMINDER
  useEffect(() => {
    setMounted(true);

    const updateAffirmation = () => {
      const hours = simulatedHour; 
      const txCount = salesHistory.length;

      // Waktu Operasional
      if (hours === 10) {
        setStaffMessage("✨ Jam 10 Pagi! Semangat opening! Jangan lupa kalibrasi mesin espresso & pastikan suhu showcase -14°C. Let's scoop!");
        return;
      } 
      else if (hours === 19) {
        setStaffMessage("🌙 Jam 7 Malam! Kerja bagus hari ini! Waktunya closing stok, pastikan semua pan gelato ditutup rapat.");
        return;
      }

      // Reminder Traffic
      if (txCount === 0) {
        setStaffMessage("☕ Belum Ramai. Relax, hari baru dimulai. Coba tawarkan tester rasa Palm Sugar Latte ke pelanggan!");
      } else if (txCount > 0 && txCount <= 5) {
        setStaffMessage("🍦 Cukup Ramai. Flow orderan mulai bagus. Tetap tersenyum dan jaga kebersihan counter!");
      } else {
        setStaffMessage("🚀 Ramai! Rush hour alert! Fokus pada kecepatan scooping dan kerapian struk. You rock!");
      }
    };

    updateAffirmation();
  }, [salesHistory, simulatedHour]);

  const handleFlavorSelect = (flavor) => {
    if (selectedFlavors.includes(flavor)) {
      setSelectedFlavors(selectedFlavors.filter(f => f !== flavor));
    } else if (selectedFlavors.length < selectedSize.scoop) {
      setSelectedFlavors([...selectedFlavors, flavor]);
    }
  };

  // PENJUALAN: TAMBAH KE KERANJANG
  const addToCart = () => {
    if (selectedFlavors.length !== selectedSize.scoop) {
      alert(`Silakan pilih ${selectedSize.scoop} rasa untuk ukuran ${selectedSize.name}`);
      return;
    }

    const cartItem = {
      id: Date.now(),
      name: selectedSize.name,
      flavors: [...selectedFlavors],
      price: selectedSize.price,
      weight: selectedSize.weight,
      sizeId: selectedSize.id
    };

    setCart([...cart, cartItem]);
    setSelectedFlavors([]); // Reset form selection
  };

  // CRUD PENJUALAN: PROSES CHECKOUT & AUTOMATIC GRAMASI REDUCTION
  const handleCheckout = () => {
    if (cart.length === 0) return;

    const updatedInventory = { ...inventory };
    let stockAvailable = true;

    // Pengurangan stok berdasarkan gramasi real-time sebelum sah terbayar
    cart.forEach(item => {
      const deductionPerFlavor = item.sizeId === 'duet-cup' ? 55 : 80;
      item.flavors.forEach(flv => {
        if (updatedInventory[flv] < deductionPerFlavor) {
          stockAvailable = false;
          alert(`Stok rasa ${flv} tidak mencukupi untuk pesanan ini!`);
        } else {
          updatedInventory[flv] -= deductionPerFlavor;
        }
      });
    });

    if (!stockAvailable) return;

    // Create Transaction Log
    setInventory(updatedInventory);
    
    const newInvoice = {
      id: `INV-${Date.now().toString().slice(-6)}`,
      time: new Date().toLocaleTimeString('id-ID'),
      items: [...cart],
      total: cart.reduce((sum, item) => sum + item.price, 0)
    };

    setSalesHistory([newInvoice, ...salesHistory]);
    
    // print hardware thermal browser
    setTimeout(() => {
      window.print();
      setCart([]); 
    }, 200);
  };

  return (
    <div className="min-h-screen bg-gelaco-cream text-gelaco-obsidian p-6 font-sans print:bg-white print:p-0">
      
      // HEADER UTAMA KEDAI
      <header className="mb-6 print:hidden">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-gelaco-brown tracking-wide">GELACOFFEE</h1>
          <span className="text-xs bg-gelaco-brown/10 text-gelaco-brown font-mono px-3 py-1.5 rounded-md border border-gelaco-brown/20">POS MODE v1.0</span>
        </div>
        
      // AFFIRMATION
        <div className="mt-4 bg-gelaco-brown text-gelaco-cream p-4 rounded-xl shadow-md border border-gelaco-obsidian/10">
          <p className="text-xs font-bold uppercase tracking-wider text-gelaco-cream/60">Staff Affirmation Notice:</p>
          <p className="text-base italic mt-0.5">{staffMessage}</p>
        </div>
      </header>

      // PANEL SIMULATOR
      <section className="mb-6 p-4 bg-white rounded-xl border-2 border-dashed border-gelaco-brown/30 print:hidden">
        <p className="text-xs font-bold text-gelaco-brown uppercase tracking-wider mb-2">🕹️ Developer UI/UX Simulator (Testing Alert Live)</p>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setSimulatedHour(10)} className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-all ${simulatedHour === 10 ? 'bg-gelaco-brown text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
            ⏱️ Set Jam Opening (10.00)
          </button>
          <button onClick={() => setSimulatedHour(19)} className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-all ${simulatedHour === 19 ? 'bg-gelaco-brown text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
            ⏱️ Set Jam Closing (19.00)
          </button>
          <button onClick={() => setSimulatedHour(14)} className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-all ${simulatedHour === 14 ? 'bg-gelaco-brown text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
            ⏱️ Set Jam Normal (14.00)
          </button>
          <div className="h-6 w-px bg-gray-300 mx-2 self-center"></div>
          <button onClick={() => setSalesHistory([])} className="px-3 py-1.5 text-xs font-bold rounded-lg bg-red-50 text-red-600 border border-red-200 hover:bg-red-100">
            🔄 Reset Transaksi (0)
          </button>
          <button onClick={() => setSalesHistory(new Array(6).fill({}))} className="px-3 py-1.5 text-xs font-bold rounded-lg bg-green-50 text-green-600 border border-green-200 hover:bg-green-100">
            🚀 Set Transaksi Ramai (&gt;5)
          </button>
        </div>
      </section>

      {/* ================= MAIN INTERFACE GRID ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* GRID KIRI: STOK & FORM ORDERAN*/}
        <div className="lg:col-span-2 space-y-6 print:hidden">
          
          {/* MONITOR STOK SATUAN GRAM */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gelaco-brown/10">
            <h2 className="text-lg font-bold text-gelaco-brown mb-3">Stok Gelato</h2>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {FLAVORS.map(flv => (
                <div key={flv} className={`p-3 rounded-xl border transition-all ${inventory[flv] < 500 ? 'bg-red-50 border-red-300 animate-pulse' : 'bg-gelaco-cream/10 border-gelaco-brown/10'}`}>
                  <p className="font-bold text-xs truncate text-gray-600">{flv}</p>
                  <p className="text-xl font-black text-gelaco-brown mt-1">
                    {inventory[flv]} <span className="text-[10px] font-normal text-gray-400">gr</span>
                  </p>
                  {inventory[flv] < 500 && <span className="text-[9px] text-red-600 font-bold block mt-1">⚠️ Low Stock</span>}
                </div>
              ))}
            </div>
          </section>

          {/* UTAMA INTERFACE PEMILIHAN ITEM KASIR */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gelaco-brown/10">
            <h2 className="text-lg font-bold text-gelaco-brown mb-4">🛒 Opsi Varian & Porsi</h2>
            
            {/* Form Porsi */}
            <div className="mb-5">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">1. Porsi</span>
              <div className="grid grid-cols-3 gap-3">
                {SIZES.map(sz => (
                  <button key={sz.id} onClick={() => { setSelectedSize(sz); setSelectedFlavors([]); }} className={`p-4 rounded-xl border text-left transition-all ${selectedSize.id === sz.id ? 'bg-gelaco-brown text-white border-gelaco-brown shadow-md scale-[1.01]' : 'bg-white border-gray-200 hover:border-gelaco-brown'}`}>
                    <p className="font-bold text-sm">{sz.name}</p>
                    <p className="text-xs mt-1 opacity-90">Rp {sz.price.toLocaleString('id-ID')}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Form Varian Rasa Kopi */}
            <div className="mb-6">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
                2. Rasa Gelato({selectedFlavors.length}/{selectedSize.scoop})
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {FLAVORS.map(flv => {
                  const isSelected = selectedFlavors.includes(flv);
                  return (
                    <button key={flv} onClick={() => handleFlavorSelect(flv)} className={`p-3 rounded-xl border text-xs transition-all text-center font-semibold ${isSelected ? 'bg-gelaco-cream border-gelaco-brown text-gelaco-brown font-bold shadow-sm' : 'bg-white border-gray-200 hover:bg-gray-50'}`}>
                      {flv}
                    </button>
                  );
                })}
              </div>
            </div>

            <button onClick={addToCart} className="w-full bg-gelaco-brown hover:bg-gelaco-obsidian text-white py-3.5 rounded-xl font-bold text-sm tracking-wider transition-colors shadow-sm">
              Tambahkan ke Keranjang (+ Rp {selectedSize.price.toLocaleString('id-ID')})
            </button>
          </section>
        </div>

        {/* GRID KANAN: DETAIL CHECKOUT & PRINTER STRUK */}
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-gelaco-brown/10 print:border-none print:shadow-none print:p-0">
          
          {/* ================= 📄 TAMPILAN INVOICE TERMAL (Otomatis Aktif Saat window.print()) ================= */}
          <div className="hidden print:block w-[58mm] text-[10px] font-mono mx-auto text-black leading-tight">
            <div className="text-center mb-3">
              <h2 className="text-sm font-bold tracking-widest uppercase">GELACOFFEE</h2>
              <p className="text-[8px]">"Scoop of Caffeine, Twist of Cream"</p>
              <p className="text-[8px] mt-1">
                {mounted ? `${new Date().toLocaleDateString('id-ID')} - ${new Date().toLocaleTimeString('id-ID')}` : ''}
              </p>
            </div>
            <div className="border-t border-b border-dashed border-black py-2 my-2 space-y-1">
              {cart.map((item, idx) => (
                <div key={idx} className="flex justify-between items-start">
                  <div>
                    <p className="font-bold">{item.name}</p>
                    <p className="text-[8px] text-gray-800 pl-1">↳ {item.flavors.join(' + ')}</p>
                  </div>
                  <p>Rp {item.price.toLocaleString('id-ID')}</p>
                </div>
              ))}
            </div>
            <div className="text-right font-bold text-xs mt-1.5">
              TOTAL TRANSAKSI: Rp {cart.reduce((s, i) => s + i.price, 0).toLocaleString('id-ID')}
            </div>
            <p className="text-center text-[7px] mt-6 border-t border-dashed border-black pt-3">Thank you for scooping with us today!</p>
          </div>

          {/*RINGKASAN STRUK SIDEBAR AKTIF KASIR (Hidden saat Print)*/}
          <div className="print:hidden flex flex-col h-full justify-between">
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold text-gelaco-brown">📋 Ringkasan Order</h2>
                <span className="bg-gelaco-cream text-gelaco-brown text-xs font-bold px-2.5 py-1 rounded-full">{cart.length} Item</span>
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-16 text-gray-300 text-sm border-2 border-dashed border-gray-100 rounded-xl">
                  <p>Belum ada item dalam struk.</p>
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                  {cart.map(item => (
                    <div key={item.id} className="p-3 bg-gelaco-cream/20 rounded-xl border border-gelaco-brown/10 flex justify-between items-center">
                      <div className="max-w-[70%]">
                        <p className="font-bold text-xs text-gelaco-brown truncate">{item.name}</p>
                        <p className="text-[10px] text-gray-500 italic mt-0.5 truncate">{item.flavors.join(', ')}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-bold text-gelaco-obsidian">Rp {item.price.toLocaleString('id-ID')}</p>
                        <button onClick={() => setCart(cart.filter(c => c.id !== item.id))} className="text-[10px] text-red-500 hover:underline mt-0.5 block ml-auto">
                          Hapus
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* TRANSAKSI */}
            <div className="mt-6 border-t border-gray-100 pt-4">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Pembayaran:</span>
                <span className="text-xl font-black text-gelaco-brown">
                  Rp {cart.reduce((sum, item) => sum + item.price, 0).toLocaleString('id-ID')}
                </span>
              </div>
              <button onClick={handleCheckout} disabled={cart.length === 0} className={`w-full py-3.5 rounded-xl text-sm font-bold text-center tracking-wide transition-all ${cart.length > 0 ? 'bg-gelaco-brown hover:bg-gelaco-obsidian text-white shadow-md cursor-pointer' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}>
                Cetak Struk & Simpan
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}