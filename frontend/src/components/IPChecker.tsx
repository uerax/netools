import { useState, useEffect } from 'react';
import { GetNetworkStatus } from "../../wailsjs/go/main/App";
import { NetworkStatus, IPInfo } from '../types/network';

export function IPChecker() {
    const [status, setStatus] = useState<NetworkStatus | null>(null);
    const [loading, setLoading] = useState(false);

    const checkNetwork = async () => {
        if (loading) return;
        setLoading(true);
        setStatus(null);
        try {
            const result = await GetNetworkStatus();
            setStatus(result as NetworkStatus);
        } catch (err) {
            console.error("Failed to check network", err);
        } finally {
            setLoading(false);
        }
    };

    // Trigger check on mount
    useEffect(() => {
        checkNetwork();
    }, []);

    return (
        <div className="p-10 flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="text-center mb-12">
                <h1 className="text-4xl font-black mb-3 text-white tracking-tight">查询 IP 地址</h1>
                <p className="text-slate-500 text-sm font-medium">了解您当前真实的网络出口信息</p>
            </header>

            <button
                onClick={checkNetwork}
                disabled={loading}
                className={`
                    px-10 py-3 rounded-full font-bold text-lg transition-all transform hover:scale-105 active:scale-95 shadow-2xl mb-16
                    flex items-center space-x-3
                    ${loading 
                        ? 'bg-slate-800 cursor-not-allowed text-slate-500 border border-slate-700' 
                        : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/20 border border-blue-400/20'}
                `}
            >
                {loading ? (
                    <>
                        <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>检测中...</span>
                    </>
                ) : (
                    <span>一键重新检测</span>
                )}
            </button>

            <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
                <Card 
                    title="国内出口测试" 
                    subtitle="CN Node (直连)"
                    isLoading={loading}
                    data={status?.domestic}
                    className="bg-slate-900/40 border border-slate-800/50 shadow-2xl"
                    headerColor="text-blue-400"
                    icon="🇨🇳"
                />

                <Card 
                    title="国外出口测试" 
                    subtitle="Global Node (代理)"
                    isLoading={loading}
                    data={status?.foreign}
                    className="bg-slate-900/40 border border-slate-800/50 shadow-2xl"
                    headerColor="text-indigo-400"
                    icon="🌏"
                />
            </div>
            
            {status && (
                <div className="mt-12 text-slate-600 text-[11px] font-bold uppercase tracking-[0.2em] animate-pulse">
                    探测任务已完成
                </div>
            )}
        </div>
    );
}

function Card({ title, subtitle, isLoading, data, className, headerColor, icon }: any) {
    return (
        <div className={`rounded-[2rem] p-8 flex flex-col items-center text-center relative overflow-hidden group min-w-[300px] min-h-[320px] transition-all duration-500 hover:border-blue-500/30 ${className}`}>
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

            <div className="text-5xl mb-6 p-5 rounded-3xl bg-slate-950/80 shadow-inner flex items-center justify-center border border-white/5">{icon}</div>
            
            <h3 className={`text-xl font-black tracking-tight mb-1 ${headerColor}`}>{title}</h3>
            <p className="text-slate-500 text-[10px] mb-8 uppercase tracking-[0.2em] font-bold">{subtitle}</p>

            <div className="w-full space-y-5 flex-grow flex flex-col justify-center">
                {isLoading ? (
                    <div className="animate-pulse space-y-4">
                        <div className="h-12 bg-slate-800/80 rounded-2xl w-full border border-white/5"></div>
                        <div className="h-4 bg-slate-800/40 rounded w-1/2 mx-auto"></div>
                    </div>
                ) : data ? (
                    data.status === "error" ? (
                        <div className="text-red-400 font-bold bg-red-400/5 py-4 rounded-2xl border border-red-400/20">
                            请求超时或失败
                        </div>
                    ) : (
                        <>
                            <div className="bg-slate-950/80 rounded-2xl p-5 border border-white/5 shadow-inner group-hover:border-blue-500/20 transition-colors">
                                <p className="text-[10px] text-slate-600 mb-2 uppercase tracking-[0.1em] font-black">公网 IP 地址</p>
                                <p className="text-2xl font-mono text-white tracking-tighter break-all">
                                    {data.ip || "0.0.0.0"}
                                </p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-slate-300 text-sm font-bold tracking-tight">{data.location}</p>
                                <div className={`inline-flex items-center px-3 py-1 rounded-full bg-slate-950 text-[10px] font-black tracking-widest border border-white/5 ${
                                    (() => {
                                        const ms = parseInt(data.latency);
                                        if (isNaN(ms)) return 'text-slate-600';
                                        if (ms < 100) return 'text-emerald-400';
                                        if (ms < 200) return 'text-amber-400';
                                        return 'text-red-400';
                                    })()
                                }`}>
                                    延迟 {data.latency}
                                </div>
                            </div>
                        </>
                    )
                ) : (
                    <div className="text-slate-700 text-sm font-bold tracking-[0.1em] uppercase py-4">
                        等待就绪
                    </div>
                )}
            </div>
        </div>
    )
}
