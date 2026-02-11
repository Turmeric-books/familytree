
import React from 'react';

const ARCHIVE_ITEMS = [
  { id: '1', title: 'Nana Interview', date: '14 AUG 1992', type: 'audio', img: 'https://picsum.photos/id/102/300/300' },
  { id: '2', title: 'Summer of 1942', date: '04 JUL 1942', type: 'image', img: 'https://picsum.photos/id/103/300/300' },
  { id: '3', title: 'Marriage License', date: '12 NOV 1895', type: 'pdf', img: 'https://picsum.photos/id/104/300/300' },
  { id: '4', title: 'Grandpa Joe', date: 'Circa 1955', type: 'image', img: 'https://picsum.photos/id/106/300/300' },
];

const ArchiveView: React.FC = () => {
  return (
    <div className="h-full w-full bg-background-dark overflow-y-auto px-6 pt-16 pb-32 scrollbar-hide">
      <header className="mb-8">
        <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Archive</span>
        <div className="flex justify-between items-center mt-2">
          <h1 className="text-4xl font-extrabold text-white">Family History</h1>
          <div className="flex gap-2">
            <button className="p-2.5 rounded-full bg-parchment-dark border border-white/10 text-primary">
              <span className="material-icons-round text-xl">search</span>
            </button>
            <button className="p-2.5 rounded-full bg-parchment-dark border border-white/10 text-primary">
              <span className="material-icons-round text-xl">tune</span>
            </button>
          </div>
        </div>
      </header>

      {/* Collections */}
      <section className="mb-10">
        <div className="flex justify-between items-center mb-5">
          <div className="flex items-center gap-2">
            <span className="material-icons-round text-primary text-xl">folder</span>
            <h2 className="text-lg font-bold text-slate-100">Collections</h2>
          </div>
          <button className="text-primary text-xs font-bold uppercase tracking-wider">View All</button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-parchment-dark p-5 rounded-2xl border border-white/5 flex flex-col gap-3 group cursor-pointer hover:border-primary/20 transition-all">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-icons-round">photo_library</span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100">Old Photos</h3>
              <p className="text-[11px] text-slate-500">128 items</p>
            </div>
          </div>
          <div className="bg-parchment-dark p-5 rounded-2xl border border-white/5 flex flex-col gap-3 group cursor-pointer hover:border-primary/20 transition-all">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-icons-round">description</span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100">Certificates</h3>
              <p className="text-[11px] text-slate-500">42 items</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Media */}
      <section>
        <div className="flex items-center gap-2 mb-6">
          <span className="material-icons-round text-primary text-xl">history</span>
          <h2 className="text-lg font-bold text-slate-100">Recent Media</h2>
        </div>
        <div className="grid grid-cols-2 gap-6">
          {ARCHIVE_ITEMS.map(item => (
            <div key={item.id} className="flex flex-col gap-3 group cursor-pointer">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-parchment-dark">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                
                {/* Overlay Icon based on type */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {item.type === 'audio' && (
                    <div className="w-12 h-12 rounded-full bg-primary/80 backdrop-blur-md flex items-center justify-center text-white shadow-xl">
                      <span className="material-icons-round">mic</span>
                    </div>
                  )}
                </div>

                {/* Top Right Type Tag */}
                <div className="absolute top-2 right-2 p-1 rounded-md bg-black/40 backdrop-blur-sm">
                  <span className="material-icons-round text-[14px] text-white">
                    {item.type === 'image' ? 'image' : item.type === 'audio' ? 'volume_up' : 'description'}
                  </span>
                </div>
              </div>
              <div>
                <h3 className="text-[13px] font-bold text-white group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-[10px] text-slate-500 uppercase font-medium mt-0.5">
                  {item.type.toUpperCase()} • {item.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ArchiveView;
