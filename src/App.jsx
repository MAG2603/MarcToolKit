import { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Search, BookOpen, X, Hash, Code, 
  Check, Copy, Layers, FileText, List, 
  Bookmark, Globe, Database, Users,
  CornerDownRight, ArrowRight, Sparkles
} from 'lucide-react';
import { marcData } from './data/marcData';

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const inputRef = useRef(null);

  // --- SAFETY CHECK ---
  if (!marcData) {
    return <div className="flex h-screen items-center justify-center text-red-500 font-bold">Error: Data tidak ditemukan. Cek file marcData.js</div>;
  }

  useEffect(() => {
    if (searchTerm || activeCategory) {
      setIsExpanded(true);
    } else {
      setIsExpanded(false);
    }
  }, [searchTerm, activeCategory]);

  // --- HELPER: Copy Text ---
  const [copiedIndex, setCopiedIndex] = useState(null);
  const handleCopy = (text, index) => {
    if (typeof text !== 'string') return;
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const resetView = () => {
    setSearchTerm('');
    setActiveCategory(null);
    if(inputRef.current) inputRef.current.focus();
  };

  // --- WARNA KATEGORI ---
  const getGroupColors = (key) => {
    const map = {
      '0XX': { gradient: 'from-slate-500 to-slate-700', text: 'text-slate-600', bg: 'bg-slate-50' },
      '1XX': { gradient: 'from-blue-500 to-blue-700', text: 'text-blue-600', bg: 'bg-blue-50' },
      '2XX': { gradient: 'from-indigo-500 to-indigo-700', text: 'text-indigo-600', bg: 'bg-indigo-50' },
      '3XX': { gradient: 'from-emerald-500 to-emerald-700', text: 'text-emerald-600', bg: 'bg-emerald-50' },
      '4XX': { gradient: 'from-orange-500 to-orange-700', text: 'text-orange-600', bg: 'bg-orange-50' },
      '5XX': { gradient: 'from-amber-500 to-amber-700', text: 'text-amber-600', bg: 'bg-amber-50' },
      '6XX': { gradient: 'from-rose-500 to-rose-700', text: 'text-rose-600', bg: 'bg-rose-50' },
      '7XX': { gradient: 'from-violet-500 to-violet-700', text: 'text-violet-600', bg: 'bg-violet-50' },
      '8XX': { gradient: 'from-fuchsia-500 to-fuchsia-700', text: 'text-fuchsia-600', bg: 'bg-fuchsia-50' },
      '9XX': { gradient: 'from-cyan-500 to-cyan-700', text: 'text-cyan-600', bg: 'bg-cyan-50' },
    };
    return map[key] || map['0XX'];
  };

  // --- LOGIC GROUPING ---
  const groups = useMemo(() => {
    const g = {
      '0XX': { title: 'Kontrol & Nomor', desc: 'ISBN, DDC', icon: Hash, items: [] },
      '1XX': { title: 'Entri Utama', desc: 'Pengarang', icon: Users, items: [] },
      '2XX': { title: 'Judul & Edisi', desc: 'Judul, Edisi', icon: BookOpen, items: [] },
      '3XX': { title: 'Fisik & RDA', desc: 'Fisik, Media', icon: Layers, items: [] },
      '4XX': { title: 'Seri', desc: 'Ket. Seri', icon: List, items: [] },
      '5XX': { title: 'Catatan', desc: 'Isi, Abstrak', icon: FileText, items: [] },
      '6XX': { title: 'Subjek', desc: 'Topik, Geografis', icon: Globe, items: [] },
      '7XX': { title: 'Entri Tambahan', desc: 'Editor, Illus', icon: Users, items: [] },
      '8XX': { title: 'Seri Tambahan', desc: 'Tajuk Seri', icon: Bookmark, items: [] },
      '9XX': { title: 'Lokal/Lainnya', desc: 'Data Lokal', icon: Database, items: [] },
    };
    
    if (marcData && Array.isArray(marcData)) {
      marcData.forEach(item => {
        if (!item.tag) return;
        const key = item.tag.charAt(0) + 'XX';
        if (g[key]) g[key].items.push(item);
      });
    }
    
     const nonEmptyGroups = {};
     Object.keys(g).forEach(key => {
       if(g[key].items.length > 0) nonEmptyGroups[key] = g[key];
     });

    return nonEmptyGroups;
  }, []);

  const filteredData = useMemo(() => {
    let data = marcData || [];
    if (activeCategory) {
      const catKey = activeCategory.charAt(0);
      data = data.filter(item => item.tag && item.tag.startsWith(catKey));
    }
    if (searchTerm) {
      data = data.filter(item => 
        (item.tag && item.tag.includes(searchTerm)) || 
        (item.name && item.name.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    return data;
  }, [searchTerm, activeCategory]);

  return (
    <div className="h-screen bg-[#F1F5F9] text-slate-800 font-sans relative font-inter selection:bg-indigo-500/20 selection:text-indigo-900 overflow-hidden flex flex-col">
      
      {/* BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-[#F1F5F9]">
        <div className="absolute inset-0 opacity-[0.6]" style={{ backgroundImage: `linear-gradient(#cbd5e1 1.5px, transparent 1.5px), linear-gradient(to right, #cbd5e1 1.5px, transparent 1.5px)`, backgroundSize: '30px 30px' }}></div>
        <div className="absolute top-[-10%] left-[20%] w-[50%] h-[50%] rounded-full bg-purple-300/40 blur-[130px] mix-blend-multiply animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-300/40 blur-[130px] mix-blend-multiply animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-300/40 blur-[130px] mix-blend-multiply animate-blob animation-delay-4000"></div>
      </div>

      {/* HEADER AREA */}
      <div className={`
          relative z-20 flex flex-col items-center flex-shrink-0 transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]
          ${isExpanded 
            ? `${searchTerm ? 'bg-indigo-500/95' : 'bg-white/90'} backdrop-blur-xl border-b ${searchTerm ? 'border-indigo-600/60' : 'border-slate-200/60'} shadow-sm py-3 px-6 ${searchTerm ? 'flex-col' : 'flex-row'} justify-between` 
            : 'pt-12 pb-6 px-4 justify-center'
          }
      `}>
          
          <div 
            className={`flex items-center gap-3 transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${isExpanded ? `scale-100 translate-y-0 origin-left flex-row ${searchTerm ? 'w-full justify-center mb-3' : ''}` : 'flex-col mb-4 scale-110 origin-center'}`} 
            onClick={resetView} 
            style={{ cursor: 'pointer' }}
          >
              <div className={`bg-white rounded-2xl flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-white/60 ${isExpanded ? 'w-12 h-12 p-2 rounded-xl shadow-sm' : 'w-28 h-28 p-4 mb-4'}`}>
                 <img src="/Logo.png" alt="MarcToolKit Logo" className={`transition-all duration-700 object-contain ${isExpanded ? 'w-8 h-8' : 'w-20 h-20'}`} />
              </div>
              <div className={`transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${isExpanded ? 'text-left' : 'text-center'}`}>
                  <h1 className={`font-black tracking-tight transition-all duration-700 ${isExpanded ? 'text-xl' : 'text-5xl md:text-7xl'} ${searchTerm && isExpanded ? 'text-white' : 'text-slate-900'}`}>
                      MarcTool<span className={`text-transparent bg-clip-text transition-all duration-700 ${searchTerm && isExpanded ? 'bg-gradient-to-r from-white to-indigo-100' : 'bg-gradient-to-r from-indigo-600 to-purple-600'}`}>Kit</span>
                  </h1>
                  <p className={`text-slate-500 font-medium transition-all duration-500 delay-100 ${isExpanded ? 'h-0 opacity-0 overflow-hidden scale-95' : 'h-auto opacity-100 text-lg mt-2 scale-100'}`}>Panduan Katalogisasi Modern</p>
              </div>
          </div>

          <div className={`relative transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${isExpanded ? `${searchTerm ? 'w-full max-w-3xl order-2' : 'w-full max-w-xl mx-4 order-2'}` : 'w-full max-w-2xl mt-6 order-2'}`}>
              <div className={`relative flex items-center transition-all duration-500 ease-out border ${searchTerm ? 'bg-white shadow-lg shadow-indigo-500/20' : 'bg-white'} ${isExpanded ? 'rounded-full py-2.5 px-4 shadow-sm focus-within:ring-2 focus-within:ring-indigo-100' : 'rounded-2xl py-5 px-6 shadow-2xl shadow-indigo-200/50 border-white/60 focus-within:scale-[1.02]'} ${searchTerm ? 'border-white' : 'border-slate-300'}`}>
                  <div className={`mr-3 transition-all duration-500 ${isExpanded ? 'scale-90' : 'scale-100'} ${searchTerm ? 'text-indigo-500' : 'text-slate-400'}`}><Search size={isExpanded ? 20 : 28} /></div>
                  <input ref={inputRef} type="text" className={`w-full bg-transparent outline-none font-medium transition-all duration-500 ${isExpanded ? 'text-sm' : 'text-xl'} ${searchTerm ? 'text-indigo-900 placeholder:text-indigo-400' : 'text-slate-800 placeholder:text-slate-400'}`} placeholder={isExpanded ? "Cari Tag..." : "Cari Tag (misal: 245), Judul..."} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} autoFocus />
                  {(searchTerm || activeCategory) && (<button onClick={resetView} className="ml-2 p-1 hover:bg-indigo-100 rounded-full transition ${searchTerm ? 'text-indigo-500 hover:text-red-500' : 'text-slate-400 hover:text-red-500'}"><X size={18} /></button>)}
              </div>
          </div>

          <div className={`hidden md:flex items-center transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] order-3 ${isExpanded ? 'opacity-100 w-auto translate-x-0' : 'opacity-0 w-0 overflow-hidden translate-x-10'} ${searchTerm ? 'hidden' : ''}`}>
              {activeCategory && (<div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold uppercase text-white shadow-md bg-gradient-to-r ${getGroupColors(activeCategory).gradient}`}><Hash size={14} className="text-white/80"/> {activeCategory}</div>)}
          </div>
      </div>

      {/* CONTENT AREA - Scrollable */}
      <div className="flex-1 overflow-y-auto z-10 w-full relative custom-scrollbar">
        <div className="max-w-6xl mx-auto px-4 pb-20 pt-4">
            
            {/* GRID KATEGORI (HOME) */}
            <div className={`transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${!isExpanded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-20 scale-95 pointer-events-none absolute inset-x-0 top-0'}`}>
                <div className="flex items-center justify-center gap-4 mb-8 opacity-70"><div className="h-px bg-slate-400 w-16"></div><span className="text-xs font-bold text-slate-600 uppercase tracking-[0.2em] bg-white/60 px-4 py-1 rounded-full border border-white/50 backdrop-blur-sm shadow-sm">Jelajahi Grup MARC</span><div className="h-px bg-slate-400 w-16"></div></div>
                
                <div className="flex flex-wrap justify-center gap-6">
                  {Object.keys(groups).map((key) => {
                    const group = groups[key]; const Icon = group.icon; const colors = getGroupColors(key);
                    return (
                    <button 
                      key={key} 
                      onClick={() => setActiveCategory(key)} 
                      className="relative w-[160px] md:w-[180px] h-[160px] bg-white rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group overflow-hidden text-left p-6 flex flex-col justify-between"
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                      
                      {/* BACKGROUND ICON (LEBIH JELAS: text-slate-100) */}
                      <Icon 
                        size={100} 
                        strokeWidth={1.5}
                        className={`absolute -right-5 -bottom-5 text-slate-100 group-hover:text-white/20 transition-all duration-500 -rotate-12 group-hover:rotate-0 group-hover:scale-110`} 
                      />

                      <div className="relative z-10">
                        <span className={`font-mono text-2xl font-black ${colors.text} group-hover:text-white transition-colors`}>
                          {key}
                        </span>
                      </div>

                      <div className="relative z-10">
                        <h3 className="font-bold text-slate-700 group-hover:text-white leading-tight transition-colors text-sm mb-1">
                          {group.title}
                        </h3>
                        <p className="text-[10px] font-medium text-slate-400 group-hover:text-white/80 transition-colors line-clamp-1">
                          {group.desc}
                        </p>
                      </div>
                    </button>
                  )})}
                </div>
            </div>

            {/* HASIL PENCARIAN */}
            <div className={`transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${isExpanded ? 'opacity-100 translate-y-0 delay-200' : 'opacity-0 translate-y-20 pointer-events-none hidden'}`}>
                <div className="flex items-center justify-between mb-6 px-2">
                    <div className="flex items-center gap-2"><CornerDownRight size={16} className="text-slate-400" /><span className="font-bold text-slate-700 text-sm">{searchTerm ? `Hasil: "${searchTerm}"` : `Grup: ${groups[activeCategory]?.title}`}</span></div>
                    <span className="bg-white border border-slate-200 text-slate-500 text-xs font-mono px-3 py-1 rounded-full shadow-sm">{filteredData.length} Data</span>
                </div>
                {filteredData.length === 0 ? (
                    <div className="text-center py-24 bg-white/60 backdrop-blur-md rounded-[2rem] border border-dashed border-slate-300">
                        <Sparkles className="mx-auto text-slate-300 mb-3" size={40}/>
                        <p className="text-slate-600 font-medium">Tidak ada data yang cocok.</p>
                        <p className="text-slate-400 text-sm mt-1">Coba kata kunci lain.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filteredData.map((item, idx) => {
                             if (!item.tag) return null; const tagGroup = item.tag.charAt(0) + 'XX'; const colors = getGroupColors(tagGroup);
                             return (
                            <div key={idx} onClick={() => setSelectedItem(item)} className="group bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1 cursor-pointer transition-all duration-300 flex flex-col justify-between overflow-hidden relative">
                              <div className={`absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b ${colors.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                              <div>
                                <div className="flex justify-between items-start mb-3 pl-2"><span className={`font-mono text-xl font-black ${colors.text} bg-slate-50/80 px-2.5 py-1 rounded-lg group-hover:bg-transparent transition-colors border border-slate-100 group-hover:border-transparent`}>{item.tag}</span><span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">{item.category}</span></div>
                                <h3 className="font-bold text-slate-800 leading-tight mb-2 pl-2 group-hover:text-indigo-700 transition-colors text-lg">{item.name}</h3>
                                <p className="text-sm text-slate-500 line-clamp-2 pl-2 leading-relaxed">{item.desc}</p>
                              </div>
                              <div className="mt-5 flex items-center justify-end gap-1 text-xs font-bold text-slate-400 group-hover:text-indigo-600 transition-colors pr-1">Detail <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></div>
                            </div>
                        )})}
                    </div>
                )}
            </div>
        </div>
      </div>

      {/* --- MODAL DETAIL --- */}
      {selectedItem && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-fade-in" onClick={() => setSelectedItem(null)} />
          <div className="relative w-full max-w-3xl bg-[#FCFCFD] rounded-[2.5rem] shadow-2xl overflow-hidden animate-scale-up flex flex-col max-h-[85vh] border border-white/50">
            <div className="px-8 py-6 border-b border-slate-200/50 flex justify-between items-center bg-white/80 backdrop-blur-md z-10">
               <div className="flex items-center gap-4">
                 <span className={`text-white font-mono font-bold text-xl px-4 py-2 rounded-xl shadow-lg bg-gradient-to-r ${getGroupColors(selectedItem.tag.charAt(0)+'XX').gradient}`}>{selectedItem.tag}</span>
                 <div className="h-8 w-px bg-slate-300/50"></div>
                 <span className="text-xs font-bold text-slate-500 uppercase tracking-wider bg-slate-100 px-3 py-1 rounded-full">{selectedItem.category}</span>
               </div>
               <button onClick={() => setSelectedItem(null)} className="p-3 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-500 transition"><X size={20} /></button>
            </div>
            
            <div className="p-8 overflow-y-auto custom-scrollbar space-y-8 bg-white/50">
               <div>
                 <h2 className="text-3xl font-black text-slate-900 mb-4 leading-tight">{selectedItem.name}</h2>
                 <p className="text-slate-700 leading-relaxed text-lg font-medium whitespace-pre-line">{selectedItem.desc}</p>
                 {selectedItem.helpUrl && (
                   <a href={selectedItem.helpUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-4 text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100 transition-colors"><Globe size={14}/> Buka Pedoman Online</a>
                 )}
               </div>

               <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-sm relative overflow-hidden">
                 <Hash size={120} className="absolute -right-6 -top-6 text-slate-100 pointer-events-none"/>
                 <h4 className="text-xs font-black text-slate-400 uppercase mb-6 flex items-center gap-2 relative z-10 tracking-widest"><Hash size={14} className="text-orange-500"/> Struktur Indikator</h4>
                 <div className="font-mono text-sm text-slate-700 space-y-3 relative z-10 whitespace-pre-line">{selectedItem.indicators}</div>
               </div>

               <div>
                 <div className="flex justify-between items-end mb-4"><h4 className="text-xs font-black text-slate-400 uppercase flex items-center gap-2 tracking-widest"><Code size={14} className="text-blue-500"/> Contoh RDA</h4></div>
                 
                 <div className="space-y-4">
                  {selectedItem.example && Array.isArray(selectedItem.example) ? (
                    selectedItem.example.map((ex, idx) => (
                      <div key={idx} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                        <div className="px-5 py-3 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">{ex.label}</span>
                            {ex.inds && (<span className="bg-indigo-100 text-indigo-700 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded">IND: {ex.inds}</span>)}
                          </div>
                          <button onClick={() => handleCopy(ex.content, idx)} className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700 transition">
                            {copiedIndex === idx ? <Check size={14}/> : <Copy size={14}/>} {copiedIndex === idx ? 'Disalin!' : 'Salin'}
                          </button>
                        </div>
                        <div className="p-4 bg-[#1E1E2E] font-mono text-sm text-indigo-200 overflow-x-auto">{ex.content}</div>
                      </div>
                    ))
                  ) : (
                    <div className="bg-[#1E1E2E] p-4 rounded-2xl font-mono text-sm text-indigo-200">
                      {selectedItem.example || "Tidak ada contoh."}
                    </div>
                  )}
                 </div>
                 <p className="text-center text-xs text-slate-400 mt-6 font-medium">*Tombol 'Salin' hanya mengambil data teks (tanpa indikator).</p>
               </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #cbd5e1; border-radius: 20px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background-color: #94a3b8; }
        
        .animate-blob { animation: blob 10s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
        @keyframes blob { 0% { transform: translate(0px, 0px) scale(1); } 33% { transform: translate(30px, -50px) scale(1.1); } 66% { transform: translate(-20px, 20px) scale(0.9); } 100% { transform: translate(0px, 0px) scale(1); } }
        .animate-fade-in { animation: fadeIn 0.4s cubic-bezier(0.4,0,0.2,1) forwards; }
        .animate-scale-up { animation: scaleUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        @keyframes fadeIn { from { opacity: 0; backdrop-filter: blur(0px); } to { opacity: 1; backdrop-filter: blur(12px); } }
        @keyframes scaleUp { from { opacity: 0; transform: scale(0.95) translateY(20px); } to { opacity: 1; transform: scale(1) translateY(0); } }
      `}</style>
    </div>
  );
};

export default App; 