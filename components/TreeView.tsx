
import React, { useState } from 'react';
import { Person } from '../types';

const INITIAL_PEOPLE: Person[] = [
  { id: '1', firstName: 'Elizabeth', lastName: 'Miller', birthYear: 1892, deathYear: 1964, imageUrl: 'https://picsum.photos/id/64/200/200', generation: 0 },
  { id: '2', firstName: 'John', lastName: 'Miller Sr.', birthYear: 1888, deathYear: 1952, imageUrl: 'https://picsum.photos/id/65/200/200', generation: 0 },
  { id: '3', firstName: 'Thomas', lastName: 'Miller', birthYear: 1921, deathYear: 1998, imageUrl: 'https://picsum.photos/id/177/200/200', generation: 1, isUser: true },
  { id: '4', firstName: 'Sarah', lastName: 'Jenkins', birthYear: 1925, deathYear: 2005, imageUrl: 'https://picsum.photos/id/342/200/200', generation: 1 },
];

const TreeView: React.FC = () => {
  const [zoom, setZoom] = useState(1);

  return (
    <div className="h-full w-full relative canvas-bg overflow-hidden flex flex-col">
      {/* Header Area */}
      <header className="absolute top-0 left-0 right-0 z-40 bg-background-dark/80 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-primary/10">
        <button className="p-2 rounded-full hover:bg-primary/10 text-primary">
          <span className="material-icons-round">arrow_back_ios_new</span>
        </button>
        <div className="flex flex-col items-center">
          <h1 className="text-xs font-bold tracking-widest uppercase text-accent-gold">Direct Ancestors</h1>
          <span className="text-xs opacity-60 italic text-slate-300">The Miller Family Lineage</span>
        </div>
        <button className="p-2 rounded-full hover:bg-primary/10 text-primary">
          <span className="material-icons-round">search</span>
        </button>
      </header>

      {/* Zoomable Canvas */}
      <div 
        className="flex-1 flex flex-col items-center justify-center transition-transform duration-300 relative"
        style={{ transform: `scale(${zoom})` }}
      >
        {/* SVG Connections */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          {/* Mock Connection Lines */}
          <path d="M 50% 120 L 50% 80 L 40% 80 L 40% 60" className="stroke-accent-gold/30 stroke-2 fill-none" />
          <path d="M 50% 280 L 50% 320 L 40% 320 L 40% 360" className="stroke-primary stroke-2 fill-none" />
          <path d="M 50% 320 L 60% 320 L 60% 360" className="stroke-accent-gold/30 stroke-2 fill-none" />
        </svg>

        {/* Person Cards Content */}
        <div className="flex flex-col gap-16 items-center pt-24 pb-32 overflow-auto w-full px-8 scrollbar-hide">
          {/* Gen 1 */}
          <div className="flex gap-8 justify-center">
            {INITIAL_PEOPLE.filter(p => p.generation === 0).map(person => (
              <PersonCard key={person.id} person={person} />
            ))}
          </div>

          {/* Gen 2 */}
          <div className="flex gap-8 justify-center">
            {INITIAL_PEOPLE.filter(p => p.generation === 1).map(person => (
              <PersonCard key={person.id} person={person} />
            ))}
          </div>

          {/* Add Placeholder */}
          <div className="w-40 h-32 border-2 border-dashed border-primary/20 rounded-xl flex flex-col items-center justify-center gap-2 group cursor-pointer hover:border-primary transition-colors bg-white/5">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
              <span className="material-icons-round">add</span>
            </div>
            <span className="text-[10px] font-bold text-primary/60 uppercase">Add Relative</span>
          </div>
        </div>
      </div>

      {/* Floating Zoom UI */}
      <div className="fixed bottom-28 right-6 flex flex-col gap-3 z-30">
        <button 
          onClick={() => setZoom(prev => Math.min(prev + 0.1, 2))}
          className="w-11 h-11 bg-parchment-dark rounded-full shadow-lg border border-primary/20 flex items-center justify-center text-primary active:scale-90 transition-transform"
        >
          <span className="material-icons-round">add</span>
        </button>
        <button 
          onClick={() => setZoom(prev => Math.max(prev - 0.1, 0.5))}
          className="w-11 h-11 bg-parchment-dark rounded-full shadow-lg border border-primary/20 flex items-center justify-center text-primary active:scale-90 transition-transform"
        >
          <span className="material-icons-round">remove</span>
        </button>
        <button 
          onClick={() => setZoom(1)}
          className="w-11 h-11 bg-parchment-dark rounded-full shadow-lg border border-primary/20 flex items-center justify-center text-primary active:scale-90 transition-transform"
        >
          <span className="material-icons-round">my_location</span>
        </button>
      </div>

      {/* Legend */}
      <div className="fixed bottom-28 left-6 z-30">
        <div className="bg-parchment-dark/80 backdrop-blur-sm p-3 rounded-xl border border-primary/10 shadow-xl flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary"></div>
            <span className="text-[10px] font-medium text-slate-400">Direct Lineage</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-accent-gold"></div>
            <span className="text-[10px] font-medium text-slate-400">Extended Family</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const PersonCard: React.FC<{ person: Person }> = ({ person }) => {
  const isSelected = person.isUser;

  return (
    <div className={`
      relative p-3 w-40 rounded-xl shadow-2xl transition-all duration-300
      ${isSelected 
        ? 'bg-primary/10 border-2 border-primary ring-4 ring-primary/5 scale-105 z-10' 
        : 'bg-parchment-dark border-t-2 border-accent-gold/40 hover:border-accent-gold opacity-90 hover:opacity-100'}
      flex flex-col items-center text-center
    `}>
      <div className={`
        w-16 h-16 rounded-full overflow-hidden mb-2 border-2 
        ${isSelected ? 'border-primary' : 'border-primary/20'}
      `}>
        <img 
          src={person.imageUrl} 
          alt={person.firstName} 
          className={`w-full h-full object-cover ${!isSelected ? 'grayscale' : ''}`} 
        />
      </div>
      <h3 className={`text-xs font-bold leading-tight ${isSelected ? 'text-primary' : 'text-slate-100'}`}>
        {person.firstName} {person.lastName}
      </h3>
      <p className="text-[10px] text-accent-gold mt-1">
        {person.birthYear} — {person.deathYear || 'Present'}
      </p>
      {isSelected && (
        <span className="absolute -top-2 -right-2 bg-primary text-white text-[8px] font-bold px-2 py-0.5 rounded-full shadow-lg">
          YOU
        </span>
      )}
    </div>
  );
};

export default TreeView;
