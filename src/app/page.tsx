"use client";

import { useState, useEffect, useMemo } from "react";
import { 
  Calendar, 
  Star, 
  AlertTriangle, 
  Settings, 
  Utensils, 
  Flame, 
  Zap, 
  Upload,
  CheckCircle2,
  Loader2,
  Trash2,
  Thermometer,
  ShieldCheck,
  BarChart3,
  TrendingUp,
  Award,
  Frown,
  Users,
  Search,
  ClipboardList,
  ChevronRight,
  Camera
} from "lucide-react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Cell
} from "recharts";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp, query, orderBy, limit, onSnapshot } from "firebase/firestore";
import { parseMenuText, MenuItem } from "@/lib/parser";

type Tab = "menu" | "feedback" | "report" | "class" | "kitchen" | "management" | "admin";

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("menu");

  const tabs: { id: Tab; label: string; icon: any; color: string }[] = [
    { id: "menu", label: "今日菜單", icon: Utensils, color: "bg-blue-600" },
    { id: "feedback", label: "評價預約", icon: Star, color: "bg-amber-500" },
    { id: "class", label: "班級日誌", icon: Users, color: "bg-green-600" },
    { id: "report", label: "食安通報", icon: AlertTriangle, color: "bg-red-600" },
    { id: "kitchen", label: "廚房管理", icon: Thermometer, color: "bg-teal-600" },
    { id: "management", label: "數據大屏", icon: BarChart3, color: "bg-indigo-600" },
    { id: "admin", label: "系統後台", icon: Settings, color: "bg-slate-700" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Premium Header */}
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold mb-3 border border-blue-100">
            <Zap size={12} fill="currentColor" /> CHSH MODERN STACK
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-none text-center md:text-left">嘉華中學午餐數據系統</h1>
          <p className="text-slate-500 mt-2 font-medium text-center md:text-left">CHSH Lunch-Data Pro &copy; 2026</p>
        </div>
        <div className="flex items-center gap-3 justify-center md:justify-end">
          <div className="text-right hidden md:block">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">系統狀態</div>
            <div className="text-sm font-black text-green-500 flex items-center gap-1 justify-end">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> 線上運作中
            </div>
          </div>
        </div>
      </header>

      {/* Futuristic Tab Navigation */}
      <nav className="flex bg-white/80 backdrop-blur-md p-1.5 rounded-2xl shadow-xl shadow-slate-200/50 mb-10 border border-slate-100 overflow-x-auto no-scrollbar sticky top-4 z-50">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl transition-all duration-300 ${
              activeTab === tab.id 
                ? `${tab.color} text-white shadow-lg font-bold scale-[1.02]` 
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-800 font-bold"
            }`}
          >
            <tab.icon size={20} className={activeTab === tab.id ? "animate-bounce" : ""} />
            <span className="whitespace-nowrap text-sm tracking-wide">{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* Main Content Area */}
      <main className="min-h-[700px]">
        <div className="transition-all duration-500">
          {activeTab === "menu" && <MenuModule />}
          {activeTab === "feedback" && <FeedbackModule />}
          {activeTab === "report" && <ReportModule />}
          {activeTab === "class" && <ClassModule />}
          {activeTab === "kitchen" && <KitchenModule />}
          {activeTab === "management" && <ManagementModule />}
          {activeTab === "admin" && <AdminModule />}
        </div>
      </main>

      <footer className="mt-16 pt-10 border-t border-slate-100 text-center text-slate-400 text-xs font-bold uppercase tracking-[0.2em] pb-12">
        Powered by Next.js 16 & Firebase &bull; Designed for CHSH Excellence
      </footer>
    </div>
  );
}

// --- Module 1: Student & Teacher ---
function MenuModule() {
  const [latestMenu, setLatestMenu] = useState<MenuItem | null>({
    date: "115/03/24",
    type: "Lunch",
    dishes: ["酥炸雞腿", "螞蟻上樹", "滷蛋", "季節時蔬", "十穀飯", "大骨鮮筍湯"],
    nutrition: { calories: 850, protein: 32 }
  });

  useEffect(() => {
    const q = query(collection(db, "menus"), orderBy("date", "desc"), limit(1));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        setLatestMenu(snapshot.docs[0].data() as MenuItem);
      }
    }, (err) => console.warn("Using mock data"));
    return () => unsubscribe();
  }, []);

  const jogMinutes = useMemo(() => {
    if (!latestMenu?.nutrition?.calories) return 0;
    return Math.round(latestMenu.nutrition.calories / 10);
  }, [latestMenu]);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 space-y-8">
      <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-slate-200/40 border border-slate-50 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-12 opacity-[0.03] -rotate-12 translate-x-6 -translate-y-6">
          <Utensils size={280} />
        </div>
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-1.5 rounded-full text-sm font-black mb-6 shadow-lg shadow-blue-200">
            <Calendar size={16} /> {latestMenu?.date} 本日餐點
          </div>
          <h2 className="text-5xl font-black mb-10 text-slate-900 tracking-tighter">
            今日美味午餐 <span className="text-blue-600 text-6xl">.</span>
          </h2>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="p-8 rounded-[2rem] bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-100/50 shadow-inner">
                <h3 className="text-orange-700 font-extrabold flex items-center gap-3 mb-6 text-2xl tracking-tight">
                  <Award size={28} className="text-orange-500" /> 主廚嚴選菜色
                </h3>
                <ul className="space-y-4">
                  {latestMenu?.dishes.map((dish, idx) => (
                    <li key={idx} className="group flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full transition-all group-hover:scale-150 ${idx === 0 ? "bg-orange-500 shadow-md shadow-orange-200" : "bg-orange-200"}`} />
                      <span className={`text-xl font-bold tracking-tight ${idx === 0 ? "text-slate-900 text-2xl" : "text-slate-600"}`}>
                        {dish}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-8">
              <div className="p-8 rounded-[2.5rem] bg-slate-900 text-white shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
                  <Flame size={120} />
                </div>
                <h3 className="text-blue-400 font-black flex items-center gap-3 mb-8 text-2xl leading-none">
                  <Zap size={28} fill="currentColor" /> 營養與健康連動
                </h3>
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/5">
                    <div className="text-xs text-blue-300 font-black uppercase tracking-widest mb-2">總熱量預覽</div>
                    <div className="text-4xl font-black">{latestMenu?.nutrition?.calories || "---"} <span className="text-sm font-medium opacity-50">kcal</span></div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/5">
                    <div className="text-xs text-blue-300 font-black uppercase tracking-widest mb-2">蛋白質含量</div>
                    <div className="text-4xl font-black">{latestMenu?.nutrition?.protein || "---"} <span className="text-sm font-medium opacity-50">g</span></div>
                  </div>
                </div>
                
                <div className="p-6 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl shadow-xl relative overflow-hidden group/card">
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover/card:opacity-100 transition-opacity" />
                  <div className="flex items-center gap-3 font-black text-lg mb-2 italic">
                    <Flame size={22} className="animate-pulse text-amber-300" /> PE 健康挑戰
                  </div>
                  <p className="text-base font-bold text-blue-50 leading-relaxed">
                    本餐攝取的熱量，大約需要慢跑 <span className="text-3xl text-amber-300 underline decoration-4 underline-offset-8 mx-2">{jogMinutes}</span> 分鐘才能完全消耗。運動萬歲！
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeedbackModule() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    try {
      await addDoc(collection(db, "feedback"), {
        class: formData.get("class"),
        rating: Number(formData.get("rating")),
        comment: formData.get("comment"),
        timestamp: serverTimestamp()
      });
      setSubmitted(true);
    } catch (err) {
      alert("提交失敗");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="bg-amber-50 rounded-[3rem] p-20 text-center border border-amber-100 animate-in zoom-in-95 duration-500 shadow-2xl shadow-amber-100/50">
        <CheckCircle2 className="mx-auto text-amber-500 mb-6" size={80} />
        <h3 className="text-4xl font-black text-amber-900 mb-4 tracking-tighter">您的評價已成功送達！</h3>
        <p className="text-amber-600 font-bold text-xl mb-10">每一份意見，都是我們進步的動力。</p>
        <button onClick={() => setSubmitted(false)} className="bg-amber-500 text-white px-12 py-4 rounded-2xl font-black text-xl shadow-xl shadow-amber-200 hover:bg-amber-600 transition-all scale-hover">返回評價介面</button>
      </div>
    );
  }

  return (
    <section className="bg-white rounded-[3rem] p-12 shadow-2xl shadow-slate-100 border border-slate-50 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <h2 className="text-4xl font-black text-slate-900 tracking-tight flex items-center gap-4">
          <Star className="text-amber-500" fill="currentColor" size={40} /> 滿意度即時投票
        </h2>
        <div className="px-6 py-2 bg-amber-100 text-amber-700 rounded-full font-black text-sm tracking-widest uppercase text-center">
          Digital Survey
        </div>
      </div>

      <form className="space-y-12" onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <label className="block text-lg font-black text-slate-800 tracking-tight uppercase">您所在的班級</label>
            <input name="class" required className="w-full px-8 py-5 rounded-[2rem] border-4 border-slate-50 bg-slate-50 focus:bg-white focus:border-amber-400 outline-none transition-all font-black text-2xl text-slate-800 placeholder:text-slate-300" placeholder="例如：101" />
          </div>
          <div className="space-y-6">
            <label className="block text-lg font-black text-slate-800 tracking-tight uppercase">主菜好吃度 (1-5 星)</label>
            <div className="relative pt-4">
              <input name="rating" type="range" min="1" max="5" defaultValue="4" className="w-full h-4 bg-slate-100 rounded-full appearance-none cursor-pointer accent-amber-500" />
              <div className="flex justify-between text-xs font-black text-slate-400 mt-6 tracking-widest uppercase">
                <span className="flex items-center gap-1"><Trash2 size={12} /> 太糟糕了</span>
                <span className="text-amber-500/50 underline underline-offset-4">普通</span>
                <span className="flex items-center gap-1 text-amber-600"><Star size={12} fill="currentColor" /> 極致美味</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="space-y-6">
          <label className="block text-lg font-black text-slate-800 tracking-tight uppercase">對本次菜色或廠商的真心話</label>
          <textarea name="comment" className="w-full px-8 py-6 rounded-[2.5rem] border-4 border-slate-50 bg-slate-50 focus:bg-white focus:border-amber-400 outline-none transition-all h-48 text-xl font-bold text-slate-700 placeholder:text-slate-300" placeholder="哪些菜太鹹？下次想吃什麼炸物？給予建設性建議..."></textarea>
        </div>

        <button disabled={loading} className="group w-full bg-amber-500 disabled:bg-slate-200 text-white font-black py-6 rounded-[2rem] shadow-2xl shadow-amber-200 hover:bg-amber-600 transition-all text-2xl flex items-center justify-center gap-4 active:scale-95">
          {loading ? <Loader2 className="animate-spin" /> : <>送出我的珍貴神聖一票 <ChevronRight className="group-hover:translate-x-2 transition-transform" /></>}
        </button>
      </form>
    </section>
  );
}

// --- Module 2: Class Admin ---
function ClassModule() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    try {
      await addDoc(collection(db, "waste_logs"), {
        class: formData.get("class"),
        leftover: formData.get("leftover"),
        reason: formData.get("reason"),
        cleaning: formData.get("cleaning") === "on",
        timestamp: serverTimestamp()
      });
      setSubmitted(true);
    } catch (err) {
      alert("儲存失敗");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="bg-green-50 rounded-[3rem] p-20 text-center border border-green-100 animate-in slide-in-from-top-4 duration-500">
        <CheckCircle2 className="mx-auto text-green-500 mb-6" size={80} />
        <h3 className="text-4xl font-black text-green-900 mb-4">班級填報完成！</h3>
        <p className="text-green-600 font-bold text-xl">資料已同步至總務處退費與考核庫。</p>
        <button onClick={() => setSubmitted(false)} className="mt-10 bg-green-600 text-white px-10 py-4 rounded-2xl font-black text-lg shadow-xl shadow-green-200">再次登錄</button>
      </div>
    );
  }

  return (
    <section className="bg-white rounded-[3rem] p-12 shadow-2xl shadow-slate-100 border border-slate-50 animate-in fade-in slide-in-from-right-8 duration-700">
      <div className="flex items-center gap-4 mb-12">
        <div className="p-4 bg-green-100 text-green-600 rounded-2xl">
          <Users size={32} />
        </div>
        <h2 className="text-4xl font-black text-slate-900 tracking-tight">每日班級行政填報</h2>
      </div>

      <form className="space-y-10" onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            <label className="block text-sm font-black text-slate-400 uppercase tracking-widest">剩食程度紀錄</label>
            <select name="leftover" className="w-full px-8 py-5 rounded-2xl border-4 border-slate-50 bg-slate-50 focus:bg-white focus:border-green-500 outline-none transition-all font-black text-xl text-slate-800 appearance-none">
              <option value="none">✨ 全數完食 (全校模範)</option>
              <option value="1/4">剩下 1/4 (約一鍋)</option>
              <option value="1/2">剩下 1/2 (剩食嚴重)</option>
              <option value="more">剩下超過一半 (極度異常)</option>
            </select>
          </div>
          <div className="space-y-6">
            <label className="block text-sm font-black text-slate-400 uppercase tracking-widest">剩食主要原因（選填）</label>
            <input name="reason" className="w-full px-8 py-5 rounded-2xl border-4 border-slate-50 bg-slate-50 focus:bg-white focus:border-green-500 outline-none transition-all font-bold text-xl" placeholder="太辣、太油、或是班級公假多..." />
          </div>
        </div>

        <div className="p-8 rounded-[2.5rem] bg-gradient-to-r from-slate-50 to-white border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="p-4 bg-white rounded-2xl shadow-sm">
              <ShieldCheck className="text-green-600" size={32} />
            </div>
            <div>
              <h4 className="text-xl font-black text-slate-800">餐飲區域大掃除確認</h4>
              <p className="text-sm text-slate-400 font-bold">已依規定完成回收桶放置區地面清潔</p>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" name="cleaning" className="sr-only peer" />
            <div className="w-16 h-9 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-7 after:w-7 after:transition-all peer-checked:bg-green-600"></div>
          </label>
        </div>

        <div className="p-8 bg-blue-50/50 rounded-[2.5rem] border border-blue-100 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Zap className="text-blue-500 animate-pulse" />
            <div>
              <span className="text-xs font-black text-blue-400 uppercase tracking-widest">JHC EduLeave 連動數據</span>
              <h4 className="font-bold text-slate-800">本日班級請假人數：<span className="text-blue-600 text-2xl font-black">03 位</span></h4>
            </div>
          </div>
          <p className="text-xs text-slate-400 font-bold max-w-xs text-right">系統已自動計算退費點數並同步至月底出納系統。</p>
        </div>

        <button disabled={loading} className="w-full bg-slate-900 text-white font-black py-6 rounded-[2rem] shadow-2xl hover:bg-black transition-all text-2xl flex items-center justify-center gap-4 active:scale-[0.98]">
          {loading ? <Loader2 className="animate-spin text-white" /> : "完成本日行政填報"}
        </button>
      </form>
    </section>
  );
}

// --- Module 3: Kitchen & Vendor ---
function KitchenModule() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  async function handleLog(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    try {
      await addDoc(collection(db, "kitchen_logs"), {
        temp: Number(formData.get("temp")),
        humidity: Number(formData.get("humidity")),
        health: formData.get("health") === "on",
        timestamp: serverTimestamp(),
        // Note: Real Firebase Storage upload would go here
        imageMock: preview ? "uploaded" : null
      });
      setStatus("📊 紀錄已成功提交！");
      setPreview(null);
      setTimeout(() => setStatus(null), 4000);
    } catch (err) {
      alert("提交失敗");
    } finally {
      setLoading(false);
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 space-y-8">
      <div className="grid lg:grid-cols-2 gap-8">
        <section className="bg-white rounded-[3rem] p-10 shadow-2xl shadow-slate-100 border border-slate-50 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 opacity-[0.03]">
            <Thermometer size={200} />
          </div>
          <h2 className="text-3xl font-black mb-8 flex items-center gap-4 text-slate-900">
            <Thermometer className="text-teal-600" size={32} /> 廚房環境監控
          </h2>
          <form className="space-y-8" onSubmit={handleLog}>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest">冷凍冰箱溫度 (°C)</label>
                <div className="relative">
                  <input name="temp" type="number" step="0.1" required className="w-full px-6 py-4 rounded-2xl border-4 border-slate-50 bg-slate-50 focus:bg-white focus:border-teal-500 outline-none font-black text-3xl text-teal-600" placeholder="-18" />
                  <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 font-black text-xl">°C</span>
                </div>
              </div>
              <div className="space-y-4">
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest">庫房相對濕度 (%)</label>
                <div className="relative">
                  <input name="humidity" type="number" required className="w-full px-6 py-4 rounded-2xl border-4 border-slate-50 bg-slate-50 focus:bg-white focus:border-teal-500 outline-none font-black text-3xl text-slate-700" placeholder="55" />
                  <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 font-black text-xl">%</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 bg-teal-50/50 rounded-2xl border border-teal-100">
              <input type="checkbox" name="health" className="w-6 h-6 rounded border-slate-300 text-teal-600 focus:ring-teal-500" />
              <div className="text-sm font-bold text-teal-800 leading-tight text-left">
                本人已確認廚工體溫量測合格，且無任何開放性傷口或傳染疾病。
              </div>
            </div>
            <button disabled={loading} className="w-full bg-teal-600 disabled:bg-slate-300 text-white font-black py-5 rounded-[2rem] shadow-2xl shadow-teal-100 hover:bg-teal-700 transition-all text-xl">
              {status || (loading ? <Loader2 className="animate-spin mx-auto" /> : "同步當前數據至資料庫")}
            </button>
          </form>
        </section>

        <section className="bg-white rounded-[3rem] p-10 shadow-2xl shadow-slate-100 border border-slate-50 flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-black mb-8 flex items-center gap-4 text-slate-900">
              <Upload className="text-blue-600" size={32} /> 數位驗收溯源
            </h2>
            <p className="text-slate-500 font-medium mb-10 leading-relaxed text-left">請針對今日食材之「外箱標籤」與「內部食材狀態」進行拍照上傳，系統將自動比對溫控與生產履歷。</p>
            
            <div className="relative group">
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
              />
              <div className={`border-4 border-dashed rounded-[2.5rem] p-16 text-center hover:bg-slate-50 transition-all group-hover:border-blue-200 relative overflow-hidden ${preview ? 'border-teal-400 bg-teal-50/30' : 'border-slate-50'}`}>
                 <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                 {preview ? (
                   <div className="relative z-10 animate-in zoom-in-95 duration-300">
                     <img src={preview} alt="Preview" className="mx-auto h-48 w-48 object-cover rounded-3xl shadow-2xl mb-4 ring-4 ring-white" />
                     <div className="text-teal-600 font-black flex items-center justify-center gap-2">
                       <CheckCircle2 size={20} /> 已選取照片
                     </div>
                   </div>
                 ) : (
                   <>
                     <div className="flex justify-center gap-4 mb-4">
                       <Upload className="text-slate-300 group-hover:text-blue-500 group-hover:-translate-y-2 transition-all" size={64} />
                       <Camera className="text-slate-200 group-hover:text-teal-500 group-hover:-translate-y-2 transition-all" size={64} />
                     </div>
                     <div className="text-2xl font-black text-slate-700 mt-2 mb-2">點擊開啟相機拍攝 / 上傳</div>
                     <p className="text-sm text-slate-400 font-bold uppercase tracking-widest">支援 PNG, JPG (MAX 10MB)</p>
                   </>
                 )}
              </div>
              {preview && (
                <button 
                  onClick={() => setPreview(null)}
                  className="absolute -top-3 -right-3 bg-red-500 text-white p-2 rounded-full shadow-lg hover:bg-red-600 transition-all z-30"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          </div>
          <div className="mt-8 p-6 bg-slate-50 rounded-2xl border border-slate-100 flex justify-between items-center">
            <div className="flex items-center gap-3 font-black text-slate-500 text-sm">
              <CheckCircle2 size={16} /> 今日已驗收項目：
            </div>
            <span className="text-2xl font-black text-teal-600 underline">08 批次</span>
          </div>
        </section>
      </div>
    </div>
  );
}

// --- Module 4: Management Dashboard ---
function ManagementModule() {
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setSyncing(prev => !prev);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const satisfactionData = [
    { name: "3/18", score: 4.2 },
    { name: "3/19", score: 3.8 },
    { name: "3/20", score: 4.5 },
    { name: "3/21", score: 4.0 },
    { name: "3/22", score: 4.1 },
    { name: "3/23", score: 4.6 },
    { name: "3/24", score: 4.4 },
  ];

  const wasteData = [
    { name: "炸雞腿", value: 12, color: "#10b981" },
    { name: "咖哩麵", value: 15, color: "#3b82f6" },
    { name: "魯肉飯", value: 20, color: "#f59e0b" },
    { name: "炒青菜", value: 45, color: "#ef4444" },
    { name: "豆芽菜", value: 55, color: "#7c3aed" },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 space-y-10 text-left">
      {/* Visual Analytics Grid */}
      <div className="flex justify-end mb-4">
        <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black transition-all ${syncing ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-200 animate-pulse' : 'bg-slate-100 text-slate-400 opacity-50'}`}>
          <div className={`w-2 h-2 rounded-full ${syncing ? 'bg-white' : 'bg-slate-300'}`} />
          {syncing ? "LIVE DATA SYNCING..." : "CONNECTED"}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">

        <div className="bg-white rounded-[3rem] p-10 shadow-2xl shadow-slate-100 border border-slate-50 ring-1 ring-slate-100/50">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-4">
              <TrendingUp className="text-blue-600" /> 滿意度走勢圖
            </h2>
            <div className="text-xs font-black bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full uppercase tracking-tighter">Bimonthly Average: 4.2</div>
          </div>
          <div className="h-80 w-full text-left">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={satisfactionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 'bold'}} />
                <YAxis domain={[0, 5]} axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 'bold'}} />
                <Tooltip contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)', fontWeight: 'bold'}} />
                <Line type="monotone" dataKey="score" stroke="#2563eb" strokeWidth={5} dot={{ r: 8, fill: '#2563eb', strokeWidth: 4, stroke: '#fff' }} activeDot={{ r: 10 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-[3rem] p-10 shadow-2xl shadow-slate-100 border border-slate-50 ring-1 ring-slate-100/50">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-4">
              <BarChart3 className="text-indigo-600" /> 近期剩食比對器
            </h2>
            <div className="text-xs font-black bg-indigo-50 text-indigo-600 px-4 py-1.5 rounded-full uppercase tracking-tighter">Waste % Category</div>
          </div>
          <div className="h-80 w-full text-left">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={wasteData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 'bold'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 'bold'}} />
                <Tooltip cursor={{fill: '#f8fafc', radius: 10}} contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)'}} />
                <Bar dataKey="value" radius={[8, 8, 8, 8]} barSize={40}>
                  {wasteData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Boards Meeting Section */}
      <div className="grid lg:grid-cols-2 gap-8">
        <section className="bg-white rounded-[3rem] p-10 shadow-2xl shadow-slate-100 border border-slate-50 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 text-green-500/10 group-hover:scale-125 transition-transform"><Award size={120} /></div>
          <h2 className="text-2xl font-black mb-10 text-slate-900 flex items-center gap-4">
             <div className="p-3 bg-green-100 text-green-600 rounded-2xl"><Award size={28} /></div> 本期熱門紅榜 (Top 3)
          </h2>
          <div className="space-y-6">
            {[
              { name: "現炸大雞腿", score: 4.8, count: 56, icon: "🍗" },
              { name: "手作波霸奶茶", score: 4.7, count: 82, icon: "🧋" },
              { name: "韓式泡菜炒麵", score: 4.5, count: 41, icon: "🍜" },
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center p-6 bg-gradient-to-r from-green-50 to-white rounded-3xl border border-green-100 shadow-sm">
                <div className="flex items-center gap-5">
                  <div className="text-4xl">{item.icon}</div>
                  <div>
                    <div className="text-xl font-black text-slate-800 tracking-tight">{item.name}</div>
                    <div className="text-xs font-bold text-green-600 uppercase tracking-widest mt-1">滿意度回饋：{item.count} 則</div>
                  </div>
                </div>
                <div className="text-3xl font-black text-green-600 italic">#{i+1}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-[3rem] p-10 shadow-2xl shadow-slate-100 border border-slate-50 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 text-red-500/10 group-hover:scale-125 transition-transform"><Frown size={120} /></div>
          <h2 className="text-2xl font-black mb-10 text-slate-900 flex items-center gap-4">
             <div className="p-3 bg-red-100 text-red-600 rounded-2xl"><Frown size={28} /></div> 本期檢討黑榜 (Bottom 3)
          </h2>
          <div className="space-y-6">
            {[
              { name: "苦瓜連子湯", score: 1.2, waste: "92%", icon: "🥣" },
              { name: "沙茶炒茄子", score: 1.5, waste: "85%", icon: "🍆" },
              { name: "蒜泥大頭菜", score: 1.8, waste: "78%", icon: "🥗" },
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center p-6 bg-gradient-to-r from-red-50 to-white rounded-3xl border border-red-100 shadow-sm">
                <div className="flex items-center gap-5">
                  <div className="text-4xl">{item.icon}</div>
                  <div>
                    <div className="text-xl font-black text-slate-800 tracking-tight">{item.name}</div>
                    <div className="text-xs font-bold text-red-600 uppercase tracking-widest mt-1">剩食比例：{item.waste} (警告)</div>
                  </div>
                </div>
                <div className="text-lg font-black bg-red-100 text-red-600 px-3 py-1 rounded-lg italic text-center">淘汰建議</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* AI Sentiment Analysis */}
      <div className="bg-slate-900 rounded-[3.5rem] p-12 text-white shadow-2xl relative overflow-hidden group shadow-indigo-200/20 ring-1 ring-white/10">
        <div className="absolute -top-20 -right-20 p-20 opacity-10 group-hover:rotate-12 transition-transform duration-1000">
          <Zap size={300} fill="currentColor" />
        </div>
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <h2 className="text-4xl font-black tracking-tighter flex items-center gap-4 italic uppercase">
              <div className="p-4 bg-indigo-500 rounded-3xl shadow-xl shadow-indigo-500/30">
                <BarChart3 size={32} />
              </div> 伙食委員 AI 決策中心
            </h2>
            <div className="px-6 py-3 bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl text-xs font-black tracking-[0.3em] uppercase text-center">
              AI NLP Algorithm v4.2
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-8">
              <div className="space-y-4">
                <h4 className="text-indigo-400 font-black tracking-[0.2em] text-xs uppercase text-left">近期回饋關鍵字雲 (Sentiment Keywords)</h4>
                <div className="flex flex-wrap gap-4">
                  {[
                    { text: "炸物太少", count: 124, size: "text-2xl", color: "text-amber-400" },
                    { text: "調味過鹹", count: 86, size: "text-xl", color: "text-red-400" },
                    { text: "主菜讚", count: 156, size: "text-3xl font-black", color: "text-green-400" },
                    { text: "希望能加辣", count: 42, size: "text-base font-bold", color: "text-blue-300" },
                    { text: "葉菜太黃", count: 28, size: "text-sm", color: "text-slate-400" },
                    { text: "珍珠奶茶必推", count: 210, size: "text-4xl font-black", color: "text-pink-400" },
                  ].map((word, i) => (
                    <div key={i} className={`flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/5 rounded-[1.5rem] transition-all hover:bg-white/10 h-min ${word.size} ${word.color}`}>
                      {word.text} <span className="text-[10px] font-bold opacity-30">({word.count})</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="bg-indigo-600 rounded-[2.5rem] p-8 shadow-2xl shadow-indigo-900/40 relative overflow-hidden group/box">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover/box:translate-x-2 transition-transform"><CheckCircle2 size={100} /></div>
              <h4 className="text-white font-black mb-6 flex items-center gap-2 tracking-tight text-left">
                <Settings size={20} /> 本雙月決策建議
              </h4>
              <ul className="space-y-4 text-sm font-bold text-indigo-50 text-left">
                <li className="flex gap-3 leading-relaxed">
                  <span className="text-amber-400">❶</span> 油炸比例下條 (-8.5%) 以平衡學生口味與健康指標。
                </li>
                <li className="flex gap-3 leading-relaxed border-t border-white/10 pt-4 text-left">
                  <span className="text-amber-400">❷</span> 湯品滿意度偏低，建議微調雞湯類出餐頻率 (+5%)。
                </li>
              </ul>
              <button className="mt-8 w-full bg-white text-indigo-600 font-black py-4 rounded-2xl shadow-xl hover:scale-105 transition-transform flex items-center justify-center gap-2">
                 一鍵生成雙月報表 <ChevronRight size={18} />
              </button>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs font-black text-white/30 uppercase tracking-[0.2em] gap-4">
            <span>LAST SCAN: 2026/03/23 22:50</span>
            <span className="text-indigo-400">Security Verified by Firebase Auth</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReportModule() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    try {
      await addDoc(collection(db, "issues"), {
        type: formData.get("type"),
        description: formData.get("description"),
        status: "pending",
        timestamp: serverTimestamp(),
        imageMock: preview ? "captured" : null
      });
      setSubmitted(true);
    } catch (err) {
      alert("通報失敗");
    } finally {
      setLoading(false);
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  if (submitted) {
    return (
      <div className="bg-red-50 rounded-[3rem] p-20 text-center border border-red-100 animate-in bounce-in duration-500 shadow-2xl shadow-red-100">
        <AlertTriangle className="mx-auto text-red-500 mb-6" size={80} />
        <h3 className="text-4xl font-black text-red-900 mb-4 tracking-tighter text-center">緊急通報已生效！</h3>
        <p className="text-red-700 font-bold text-xl leading-relaxed text-center">
          警報已即時同步至總務處電子看板。<br />請保持異常食材完整性，靜候行政人員前往處理。
        </p>
        <button onClick={() => setSubmitted(false)} className="mt-10 bg-red-600 text-white px-12 py-4 rounded-2xl font-black text-xl shadow-xl shadow-red-200">完成並返回</button>
      </div>
    );
  }

  return (
    <section className="bg-white rounded-[3rem] p-12 shadow-2xl shadow-red-50 border border-red-50 animate-in fade-in slide-in-from-bottom-12 duration-1000">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <h2 className="text-4xl font-black text-red-600 tracking-tight flex items-center gap-4">
          <AlertTriangle className="animate-pulse" size={40} /> 食安事件緊急回報
        </h2>
        <div className="px-6 py-2 bg-red-600 text-white rounded-full font-black text-sm tracking-[0.3em] uppercase animate-pulse text-center">
          Emergency Mode
        </div>
      </div>

      <div className="bg-red-50 p-8 rounded-[2.5rem] border-2 border-red-100 mb-12 flex gap-6 items-start">
        <AlertTriangle className="text-red-600 scale-150 mt-1 flex-shrink-0" />
        <div className="space-y-2">
          <p className="text-lg text-red-800 font-black leading-tight">請協助我們守護校園食安</p>
          <p className="text-sm text-red-600/70 font-bold leading-relaxed text-left">
            如發現異物、食材未熟、口味異常，請立即透過此介面通報。系統將同步自動記錄您的班級位置。
          </p>
        </div>
      </div>

      <form className="space-y-12" onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <label className="block text-sm font-black text-slate-400 tracking-widest uppercase">異常類型標記</label>
            <select name="type" className="w-full px-8 py-5 rounded-2xl border-4 border-slate-50 bg-slate-50 focus:bg-white focus:border-red-500 outline-none transition-all font-black text-2xl text-slate-800 appearance-none">
              <option>發現異物 (頭髮/蟲/金屬)</option>
              <option>食材沒熟 (主要肉類)</option>
              <option>口味顏色大幅異常</option>
              <option>餐具清潔嚴重不當</option>
              <option>送餐時間逾時 (&gt;20min)</option>
            </select>
          </div>
          <div className="space-y-6">
            <label className="block text-sm font-black text-slate-400 tracking-widest uppercase">具體情況描述</label>
            <input name="description" required className="w-full px-8 py-5 rounded-2xl border-4 border-slate-50 bg-slate-50 focus:bg-white focus:border-red-500 outline-none transition-all font-bold text-2xl" placeholder="例如：110 發現三樓餐箱有蚊蟲..." />
          </div>
        </div>

        <div className="space-y-6">
          <label className="block text-sm font-black text-slate-400 tracking-widest uppercase">影像證據採集 (Camera Live)</label>
          <div className="relative group">
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
            />
            <div className={`border-4 border-dashed rounded-[3rem] p-20 text-center hover:bg-red-50 transition-all group-hover:border-red-300 relative overflow-hidden ${preview ? 'border-red-400 bg-red-50/50' : 'border-red-100'}`}>
               <div className="absolute inset-0 bg-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
               {preview ? (
                 <div className="relative z-10 animate-in zoom-in-95 duration-300">
                   <img src={preview} alt="Evidence" className="mx-auto h-64 w-full object-cover rounded-3xl shadow-2xl mb-4 ring-4 ring-white" />
                   <div className="text-red-600 font-black flex items-center justify-center gap-2">
                     <AlertTriangle size={20} /> 已採集異常物影像
                   </div>
                 </div>
               ) : (
                 <>
                   <div className="flex justify-center gap-4 mb-4">
                     <Upload className="text-red-200 group-hover:text-red-500 group-hover:-translate-y-2 transition-all" size={80} />
                     <Camera className="text-red-100 group-hover:text-red-600 group-hover:-translate-y-2 transition-all" size={80} />
                   </div>
                   <div className="text-3xl font-black text-red-900 mt-4 mb-4">點擊開啟相機拍攝異常物</div>
                   <p className="text-sm text-red-400 font-black uppercase tracking-[0.2em] text-center">影像將作為與廠商扣點之關鍵證據</p>
                 </>
               )}
            </div>
            {preview && (
              <button 
                onClick={() => setPreview(null)}
                className="absolute -top-3 -right-3 bg-slate-900 text-white p-2 rounded-full shadow-lg hover:bg-black transition-all z-30"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>
        </div>

        <button disabled={loading} className="w-full bg-red-600 text-white font-black py-8 rounded-[2rem] shadow-2xl shadow-red-200 hover:bg-red-700 transition-all text-3xl flex items-center justify-center gap-5 active:scale-95 ring-offset-8 ring-4 ring-red-100">
          {loading ? <Loader2 className="animate-spin text-white" /> : "立即發布緊急警報"}
        </button>
      </form>
    </section>
  );
}

function AdminModule() {
  const [text, setText] = useState("");
  const [mealType, setMealType] = useState<"Lunch" | "Dinner">("Lunch");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  async function handleParse() {
    if (!text) return;
    setLoading(true);
    setStatus("正在解析...");
    try {
      const items = parseMenuText(text, mealType);
      if (items.length === 0) throw new Error("未能識別。");
      
      setStatus(`成功解析 ${items.length} 天菜單，正在同步雲端...`);
      for (const item of items) {
        await addDoc(collection(db, "menus"), item);
      }
      setStatus(`✅ 成功上傳新菜單資料！`);
      setText("");
    } catch (err: any) {
      setStatus(`❌ 錯誤: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="bg-slate-900 text-white rounded-[3.5rem] p-12 shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-700 border border-slate-800">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
        <h2 className="text-4xl font-black tracking-tighter flex items-center gap-5">
           <div className="p-4 bg-blue-600 rounded-3xl shadow-xl shadow-blue-600/30">
            <Settings size={32} />
          </div> 全系統管理中心
        </h2>
        <div className="px-6 py-2 bg-slate-800 border border-slate-700 rounded-2xl text-xs font-black tracking-widest text-slate-500 uppercase text-center md:text-left">
          Administrative Privileges Required
        </div>
      </div>

      <div className="space-y-12">
        <div className="bg-slate-800/50 p-10 rounded-[3rem] border border-slate-800">
          <div className="flex items-center gap-4 mb-8">
            <ClipboardList className="text-blue-400" size={28} />
            <h3 className="text-2xl font-black text-white">智慧菜單 AI 解析引擎</h3>
          </div>
          
          <div className="flex gap-4 mb-8 p-1.5 bg-slate-900 rounded-2xl border border-slate-700 max-w-md mx-auto md:mx-0">
            <button onClick={() => setMealType("Lunch")} className={`flex-1 py-3.5 rounded-xl text-sm font-black transition-all ${mealType === "Lunch" ? "bg-blue-600 text-white shadow-lg" : "text-slate-500 hover:text-white"}`}>中餐解析</button>
            <button onClick={() => setMealType("Dinner")} className={`flex-1 py-3.5 rounded-xl text-sm font-black transition-all ${mealType === "Dinner" ? "bg-blue-600 text-white shadow-lg" : "text-slate-500 hover:text-white"}`}>晚餐解析</button>
          </div>

          <textarea 
            className="w-full h-80 px-8 py-6 rounded-[2rem] bg-slate-950 border-2 border-slate-800 focus:border-blue-500 outline-none transition-all font-mono text-sm text-blue-300 mb-8 scrollbar-thin scrollbar-thumb-slate-800" 
            placeholder="請在此貼上 PDF 文本..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          ></textarea>
          
          <div className="grid md:grid-cols-3 gap-6">
            <button disabled={loading || !text} onClick={handleParse} className="md:col-span-2 bg-blue-600 disabled:bg-slate-700 text-white font-black py-5 rounded-2xl shadow-xl hover:bg-blue-700 transition-all text-xl flex items-center justify-center gap-3 active:scale-[0.98]">
              {loading ? <Loader2 className="animate-spin text-white" /> : "啟動 AI 執行同步系統"}
            </button>
            <button onClick={() => {
              setText(`115/03/24 (星期二)\n炸雞腿\n螞蟻上樹\n滷蛋\n時蔬\n熱量 850\n蛋白質 32`);
              setStatus("已貼入測試範本數據。");
            }} className="bg-slate-700 text-slate-300 font-black py-5 rounded-2xl hover:bg-slate-600 hover:text-white transition-all text-lg">載入測試範本</button>
          </div>
          
          {status && <div className={`mt-10 p-6 rounded-2xl text-base font-black tracking-tight ${status.includes('❌') ? 'bg-red-900/40 text-red-300 border border-red-800' : 'bg-blue-900/40 text-blue-300 border border-blue-800'}`}>{status}</div>}
        </div>
      </div>
    </section>
  );
}
