import { useState } from 'react';
import packageJson from '../../wails.json';
import { IPChecker } from './components/IPChecker';

import './App.css';

type TabId = 'ip-checker' | 'coming-soon';

const VERSION = packageJson.info.version;

function App() {
    const [activeTab, setActiveTab] = useState<TabId>('ip-checker');

    return (
        <div id="App" className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-900/50 border-r border-slate-800 flex flex-col backdrop-blur-md">
                <div className="p-6 border-b border-slate-800">
                    <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400 tracking-tight">
                        NETOOLS
                    </h2>
                </div>
                
                <nav className="flex-grow p-4 space-y-2 overflow-y-auto">
                    <SidebarItem 
                        active={activeTab === 'ip-checker'} 
                        onClick={() => setActiveTab('ip-checker')}
                        icon="🔍"
                        label="查询IP地址"
                    />
                    <SidebarItem 
                        active={activeTab === 'coming-soon'} 
                        onClick={() => setActiveTab('coming-soon')}
                        icon="🛠️"
                        label="更多功能..."
                        disabled
                    />
                </nav>

                <div className="p-4 border-t border-slate-800 text-[10px] text-slate-500 text-center uppercase tracking-widest font-bold">
                    v{VERSION}
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow relative overflow-y-auto bg-slate-950">
                {activeTab === 'ip-checker' && <IPChecker />}
                {activeTab === 'coming-soon' && (
                    <div className="h-full flex items-center justify-center text-slate-600 italic">
                        功能开发中...
                    </div>
                )}
            </main>
        </div>
    );
}

function SidebarItem({ active, onClick, icon, label, disabled }: any) {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`
                w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group
                ${active 
                    ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-lg shadow-blue-500/5' 
                    : disabled 
                        ? 'opacity-40 cursor-not-allowed' 
                        : 'hover:bg-slate-800/50 text-slate-400 hover:text-slate-200 border border-transparent'}
            `}
        >
            <span className={`text-xl transition-transform duration-200 ${active ? 'scale-110' : 'group-hover:scale-110'}`}>
                {icon}
            </span>
            <span className="font-semibold tracking-wide text-sm">{label}</span>
            {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 shadow-glow"></div>}
        </button>
    );
}

export default App;
