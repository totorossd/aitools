import React from 'react';
import { X, ExternalLink, Map } from 'lucide-react';
import { CN_TOOLS, GLOBAL_TOOLS, VPN_DATA } from '../constants';

interface SitemapModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SitemapModal: React.FC<SitemapModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      <div className="relative bg-white rounded-2xl w-full max-w-4xl max-h-[85vh] overflow-y-auto shadow-2xl animate-fade-in flex flex-col">
        
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur border-b border-slate-100 p-5 flex justify-between items-center z-10">
          <h2 className="text-xl font-bold text-slate-900 flex items-center">
            <Map className="w-6 h-6 mr-2 text-blue-600" />
            网站地图 (Sitemap)
          </h2>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-slate-100 text-slate-500 hover:text-slate-800 rounded-full transition-colors"
            aria-label="关闭"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        {/* Content */}
        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-10">
            
            {/* Column 1: Navigation */}
            <div>
                <h3 className="font-bold text-slate-900 mb-5 pb-2 border-b-2 border-blue-500 inline-block">
                    📍 站内导航
                </h3>
                <ul className="space-y-3 text-slate-600">
                    <li>
                        <a href="#" onClick={onClose} className="hover:text-blue-600 hover:translate-x-1 transition-transform inline-block">
                            🏠 首页 (Home)
                        </a>
                    </li>
                    <li>
                        <a href="#featured" onClick={onClose} className="hover:text-blue-600 hover:translate-x-1 transition-transform inline-block">
                            🛠️ AI 工具导航
                        </a>
                    </li>
                    <li>
                        <a href="#network" onClick={onClose} className="hover:text-blue-600 hover:translate-x-1 transition-transform inline-block">
                            🚀 科学加速推荐
                        </a>
                    </li>
                    <li>
                        <a href="#comparison" onClick={onClose} className="hover:text-blue-600 hover:translate-x-1 transition-transform inline-block">
                            📊 模型深度对比
                        </a>
                    </li>
                    <li>
                        <a href="#tutorials" onClick={onClose} className="hover:text-blue-600 hover:translate-x-1 transition-transform inline-block">
                            🎓 注册教程中心
                        </a>
                    </li>
                </ul>

                <h3 className="font-bold text-slate-900 mt-8 mb-5 pb-2 border-b-2 border-indigo-500 inline-block">
                    🌐 网络资源
                </h3>
                <ul className="space-y-3 text-sm text-slate-600">
                     {VPN_DATA.map(v => (
                        <li key={v.name}>
                            <a href={v.link} target="_blank" rel="noreferrer" className="hover:text-indigo-600 flex items-center group">
                                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full mr-2 group-hover:bg-indigo-600 transition-colors"></span>
                                {v.name} <span className="text-xs text-slate-400 ml-1">({v.slogan})</span>
                            </a>
                        </li>
                     ))}
                </ul>
            </div>

            {/* Column 2: Domestic Tools */}
            <div>
                 <h3 className="font-bold text-slate-900 mb-5 pb-2 border-b-2 border-teal-500 inline-block">
                    🇨🇳 国内直连工具
                 </h3>
                 <ul className="space-y-3 text-sm text-slate-600">
                    {CN_TOOLS.map(t => (
                        <li key={t.name}>
                            <a href={t.link} target="_blank" rel="noreferrer" className="hover:text-teal-600 flex items-center justify-between group p-2 rounded-lg hover:bg-teal-50 transition-colors border border-transparent hover:border-teal-100">
                                <span className="font-medium">{t.name}</span>
                                <ExternalLink className="w-3 h-3 opacity-30 group-hover:opacity-100 transition-opacity"/>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Column 3: Global Tools */}
            <div>
                 <h3 className="font-bold text-slate-900 mb-5 pb-2 border-b-2 border-purple-500 inline-block">
                    🌍 海外精选工具
                 </h3>
                 <ul className="space-y-3 text-sm text-slate-600">
                    {GLOBAL_TOOLS.map(t => (
                        <li key={t.name}>
                            <a href={t.link} target="_blank" rel="noreferrer" className="hover:text-purple-600 flex items-center justify-between group p-2 rounded-lg hover:bg-purple-50 transition-colors border border-transparent hover:border-purple-100">
                                <span className="font-medium">{t.name}</span>
                                <ExternalLink className="w-3 h-3 opacity-30 group-hover:opacity-100 transition-opacity"/>
                            </a>
                        </li>
                    ))}
                </ul>
                <p className="mt-4 text-xs text-amber-600 bg-amber-50 p-3 rounded border border-amber-100">
                    ⚠️ 注：海外工具需配合加速器使用
                </p>
            </div>
        </div>
        
        <div className="bg-slate-50 p-4 text-center text-xs text-slate-500 border-t border-slate-200 mt-auto">
            &copy; {new Date().getFullYear()} AI 探索站 - 全球 AI 工具一站式导航
        </div>
      </div>
    </div>
  );
};