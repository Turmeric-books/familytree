
import React from 'react';
import { CensusRecord } from '../types';

const RECORDS: CensusRecord[] = [
  { id: '1', title: '1940 US Census', count: '132.2M Records', icon: 'description' },
  { id: '2', title: '1911 UK Census', count: '36.1M Records', icon: 'travel_explore' },
  { id: '3', title: '1921 Canada', count: '8.8M Records', icon: 'menu_book' },
  { id: '4', title: 'State Census', count: 'Multiple Regions', icon: 'layers' },
];

const DiscoveryView: React.FC = () => {
  return (
    <div className="h-full w-full bg-background-dark overflow-y-auto px-6 pt-16 pb-32 scrollbar-hide">
      <header className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-extrabold text-white">Discovery</h1>
          <button className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-icons-round">account_circle</span>
          </button>
        </div>

        {/* Search Bar Group */}
        <div className="bg-parchment-dark/50 p-5 rounded-2xl border border-white/5 shadow-inner">
          <div className="flex items-center gap-3 bg-background-dark/80 px-4 py-3 rounded-xl border border-white/10 mb-3">
            <span className="material-icons-round text-slate-500 text-xl">person</span>
            <input 
              type="text" 
              placeholder="First & Last Name" 
              className="bg-transparent border-none text-sm w-full focus:ring-0 text-white placeholder:text-slate-600"
            />
          </div>
          <div className="flex gap-3">
            <div className="flex-1 flex items-center gap-3 bg-background-dark/80 px-4 py-3 rounded-xl border border-white/10">
              <span className="material-icons-round text-slate-500 text-xl">location_on</span>
              <input 
                type="text" 
                placeholder="Birthplace/Location" 
                className="bg-transparent border-none text-sm w-full focus:ring-0 text-white placeholder:text-slate-600"
              />
            </div>
            <button className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="material-icons-round text-white">search</span>
            </button>
          </div>
        </div>

        <div className="flex gap-2 mt-4 overflow-x-auto scrollbar-hide">
          <Chip label="John Smith (1892)" />
          <Chip label="Recent: London, UK" />
        </div>
      </header>

      {/* Potential Matches */}
      <section className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-slate-200">Potential Matches</h2>
          <button className="text-primary text-xs font-bold uppercase tracking-wider">View All</button>
        </div>
        <div className="flex gap-4 overflow-x-auto scrollbar-hide">
          <MatchCard 
            name="William Harrison" 
            confidence="94% CONFIDENCE"
            matchText="Matches your 2nd Great Grandfather from Manchester, UK (1845-1912)."
            imageUrl="https://picsum.photos/id/237/100/100"
          />
          <MatchCard 
            name="Margaret Bell" 
            confidence="82% CONFIDENCE"
            matchText="Possible match found in 1891 Census Records for Leeds."
            imageUrl="https://picsum.photos/id/1027/100/100"
          />
        </div>
      </section>

      {/* Census Records Grid */}
      <section className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-slate-200">Census Records</h2>
          <button className="text-primary text-xs font-bold uppercase tracking-wider">Browse All</button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {RECORDS.map(record => (
            <div key={record.id} className="bg-parchment-dark p-5 rounded-2xl flex flex-col items-center text-center gap-3 border border-white/5 hover:bg-parchment-dark/70 transition-colors">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-icons-round">{record.icon}</span>
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-100">{record.title}</h3>
                <p className="text-[10px] text-slate-500 mt-0.5">{record.count}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Military Archives */}
      <section className="mb-10">
        <h2 className="text-lg font-bold text-slate-200 mb-4">Military Archives</h2>
        <div className="space-y-3">
          <ArchiveListCard icon="military_tech" title="WWII Draft Registration" subtitle="Fourth Registration 'Old Man's Draft'" />
          <ArchiveListCard icon="security" title="Civil War Service Records" subtitle="Union and Confederate Personnel" />
        </div>
      </section>

      {/* Hero Banner */}
      <div className="relative rounded-2xl overflow-hidden h-44 group cursor-pointer">
        <img 
          src="https://picsum.photos/id/48/800/400" 
          alt="Vintage Map" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6">
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">New Collection</span>
          <h3 className="text-xl font-bold text-white">Ellis Island Passenger Lists</h3>
          <p className="text-xs text-slate-400 mt-1 opacity-80">Explore 65+ million arrivals (1892-1954)</p>
        </div>
      </div>
    </div>
  );
};

const Chip: React.FC<{ label: string }> = ({ label }) => (
  <span className="px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-full text-[11px] font-bold whitespace-nowrap">
    {label}
  </span>
);

const MatchCard: React.FC<{ name: string; confidence: string; matchText: string; imageUrl: string }> = ({ name, confidence, matchText, imageUrl }) => (
  <div className="min-w-[280px] bg-parchment-dark border border-white/5 rounded-2xl p-4 flex flex-col gap-4">
    <div className="flex items-center gap-3">
      <div className="relative">
        <img src={imageUrl} alt={name} className="w-12 h-12 rounded-full object-cover border-2 border-primary/20" />
        <div className="absolute -bottom-1 -right-1 bg-primary-green w-4 h-4 rounded-full flex items-center justify-center border-2 border-parchment-dark">
          <span className="material-icons-round text-[10px] text-white">check</span>
        </div>
      </div>
      <div>
        <h3 className="text-sm font-bold text-white">{name}</h3>
        <span className="text-[9px] font-bold text-primary-green tracking-wider">{confidence}</span>
      </div>
    </div>
    <p className="text-[11px] text-slate-400 leading-relaxed">
      {matchText}
    </p>
    <button className="w-full py-2.5 bg-primary/10 text-primary text-[11px] font-bold rounded-lg border border-primary/20 hover:bg-primary/20 transition-all">
      Review Tree Connection
    </button>
  </div>
);

const ArchiveListCard: React.FC<{ icon: string; title: string; subtitle: string }> = ({ icon, title, subtitle }) => (
  <div className="flex items-center gap-4 bg-parchment-dark p-4 rounded-xl border border-white/5 hover:border-primary/20 transition-all group cursor-pointer">
    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors">
      <span className="material-icons-round">{icon}</span>
    </div>
    <div className="flex-1">
      <h3 className="text-sm font-bold text-slate-100">{title}</h3>
      <p className="text-[11px] text-slate-500">{subtitle}</p>
    </div>
    <span className="material-icons-round text-slate-700">chevron_right</span>
  </div>
);

export default DiscoveryView;
