import React from 'react';
import { Rocket, ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-slate-50 via-blue-50/50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-bold mb-8 shadow-sm">
          <span className="mr-2">🚀</span> 收录全球 50+ 顶尖 AIGC 工具
        </div>
        
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight text-slate-900">
          无论 <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">国内大模型</span> 还是{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500">海外AI</span>
          <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">生成式 AI</span> 一网打尽
        </h1>
        
        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-3xl mx-auto leading-relaxed">
          从国产之光 Kimi、DeepSeek，到全球霸主 ChatGPT、Midjourney。
          <br />
          我们要做的，是帮你打破信息差，解决<strong className="text-slate-900">科学上网</strong>障碍，提供最全的<strong className="text-slate-900">魔法上网</strong>方案。
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="#featured"
            className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-500/30 flex items-center justify-center group"
          >
            开始探索 AI 工具箱
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#network"
            className="px-8 py-4 bg-white text-indigo-600 border border-indigo-200 rounded-xl font-bold hover:bg-indigo-50 transition flex items-center justify-center shadow-sm hover:shadow-md"
          >
            <Rocket className="w-5 h-5 mr-2" />
            获取稳定梯子推荐
          </a>
        </div>
      </div>
    </section>
  );
};