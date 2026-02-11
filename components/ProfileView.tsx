
import React from 'react';

const ProfileView: React.FC = () => {
  return (
    <div className="h-full w-full bg-background-dark overflow-y-auto px-6 pt-16 pb-32 scrollbar-hide flex flex-col">
      <header className="flex flex-col items-center mb-10">
        <div className="relative mb-4">
          <img src="https://picsum.photos/id/1025/200/200" alt="Profile" className="w-24 h-24 rounded-full border-4 border-parchment-dark object-cover shadow-2xl" />
          <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full border-4 border-background-dark flex items-center justify-center text-white">
            <span className="material-icons-round text-sm">edit</span>
          </button>
        </div>
        <h1 className="text-2xl font-bold text-white">Alex Anderson</h1>
        <p className="text-xs text-slate-500 font-medium mt-1">Free Member • Joined Sep 2024</p>
      </header>

      <section className="bg-parchment-dark/30 rounded-2xl p-6 border border-white/5 mb-8">
        <h2 className="text-xs font-bold text-primary uppercase tracking-widest mb-4">Subscription</h2>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white">Lineage Pro</h3>
            <p className="text-xs text-slate-500 mt-1">Unlock all records and AI hints</p>
          </div>
          <button className="px-4 py-2 bg-primary text-white text-[11px] font-bold rounded-full shadow-lg shadow-primary/20">
            UPGRADE
          </button>
        </div>
      </section>

      <div className="space-y-2">
        <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-4 mb-3">Settings</h2>
        <ProfileItem icon="settings" title="General Settings" />
        <ProfileItem icon="notifications" title="Notifications" />
        <ProfileItem icon="share" title="Family Sharing" />
        <ProfileItem icon="lock" title="Privacy & Security" />
        <ProfileItem icon="help" title="Help Center" />
        <ProfileItem icon="logout" title="Log Out" color="text-red-400" />
      </div>
    </div>
  );
};

const ProfileItem: React.FC<{ icon: string; title: string; color?: string }> = ({ icon, title, color = 'text-slate-100' }) => (
  <div className="flex items-center gap-4 bg-parchment-dark/50 p-4 rounded-xl border border-white/5 hover:bg-parchment-dark transition-all cursor-pointer group">
    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors">
      <span className="material-icons-round">{icon}</span>
    </div>
    <span className={`text-sm font-bold flex-1 ${color}`}>{title}</span>
    <span className="material-icons-round text-slate-700">chevron_right</span>
  </div>
);

export default ProfileView;
