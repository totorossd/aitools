import React, { useState } from 'react';
import { ExternalLink, AlertTriangle } from 'lucide-react';
import { CN_TOOLS, GLOBAL_TOOLS } from '../constants';

export const FeaturedTools: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'cn' | 'global'>('cn');

  const tools = activeTab === 'cn' ? CN_TOOLS : GLOBAL_TOOLS;

  const groupedTools = tools.reduce((acc, tool) => {
    // Simplify category grouping for display
    const key = tool.category.includes('绘画') ? '绘画 & 视频生成' : '文本写作 & 智能助手';
    if (!acc[key]) acc[key] = [];
    acc[key].push(tool);
    return acc;
  }, {} as Record<string, typeof tools>);

  return (
    <section id="featured" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white">
      {/* Tabs */}
      <div className="flex justify-center mb-12">
        <div className="bg-slate-100 p-1.5 rounded-xl inline-flex shadow-inner">
          <button
            onClick={() => setActiveTab('cn')}
            className={`px-6 py-3 rounded-lg text-sm font-bold transition-all flex items-center ${
              activeTab === 'cn'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200'
            }`}
          >
            <span className="mr-2 text-lg">🇨🇳</span> 国内好用 (直连)
          </button>
          <button
            onClick={() => setActiveTab('global')}
            className={`px-6 py-3 rounded-lg text-sm font-bold transition-all flex items-center ml-2 ${
              activeTab === 'global'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200'
            }`}
          >
            <span className="mr-2 text-lg">🌍</span> 海外最强 (需加速)
          </button>
        </div>
      </div>

      {/* Warning for Global Tab */}
      {activeTab === 'global' && (
        <div className="bg-amber-50 border-l-4 border-amber-500 p-5 mb-10 rounded-r-xl flex items-start animate-fade-in">
          <AlertTriangle className="w-6 h-6 text-amber-500 mt-0.5 mr-4 flex-shrink-0" />
          <div>
            <h4 className="font-bold text-amber-800 text-lg mb-1">使用前必读</h4>
            <p className="text-sm text-amber-700 leading-relaxed">
              以下工具服务器均在海外，中国大陆网络无法直接访问。请务必配合{' '}
              <a href="#network" className="underline font-bold hover:text-amber-900 decoration-amber-500/50 hover:decoration-amber-900">
                网络加速器 (如龙猫云/闪狐云)
              </a>{' '} 
              使用，否则会出现无法登录或连接中断的情况。
            </p>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="animate-fade-in space-y-16">
        {Object.entries(groupedTools).map(([category, items]) => (
          <div key={category}>
            <h3 className={`text-2xl font-bold text-slate-900 mb-8 flex items-center border-l-4 pl-4 ${category.includes('绘画') ? 'border-purple-500' : 'border-blue-500'}`}>
               {category.includes('绘画') ? '🎨 ' : '📝 '} {category} {activeTab === 'global' && '(海外)'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {items.map((tool) => (
                <div
                  key={tool.name}
                  className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 flex flex-col h-full relative overflow-hidden group hover:border-blue-200"
                >
                  {tool.specialBadge && (
                    <div className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                      {tool.specialBadge}
                    </div>
                  )}
                  
                  <div className="flex justify-between items-start mb-5">
                    <div className="flex items-center">
                      <div className={`w-12 h-12 ${tool.iconBg} text-white rounded-xl flex items-center justify-center font-bold text-xl shadow-md`}>
                        {tool.iconChar}
                      </div>
                      <h4 className="ml-4 font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors">
                        {tool.name}
                      </h4>
                    </div>
                    <span className={`text-xs ${tool.tagColor} px-2.5 py-1 rounded-full font-medium mt-1`}>
                      {tool.tag}
                    </span>
                  </div>
                  
                  <p className="text-sm text-slate-600 mb-6 flex-grow leading-relaxed">
                    {tool.description}
                  </p>
                  
                  <div className="mt-auto pt-4 border-t border-slate-100">
                    <a
                      href={tool.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center py-2.5 bg-slate-50 hover:bg-blue-50 text-slate-600 hover:text-blue-600 rounded-xl font-bold text-sm transition flex items-center justify-center"
                    >
                      访问官网 <ExternalLink className="w-4 h-4 ml-1.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};