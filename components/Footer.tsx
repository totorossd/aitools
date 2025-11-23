import React, { useState } from 'react';
import { SitemapModal } from './SitemapModal';

export const Footer: React.FC = () => {
  const [isSitemapOpen, setIsSitemapOpen] = useState(false);

  return (
    <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h4 className="text-white text-lg font-bold mb-6">AI 探索站</h4>
            <p className="text-sm leading-relaxed">
              打破信息壁垒，连接全球智慧。无论是国产之光还是海外霸主，这里都有你的最佳选择。
            </p>
          </div>
          <div>
            <h4 className="text-white text-lg font-bold mb-6">快速链接</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#featured" className="hover:text-white transition-colors">工具导航</a></li>
              <li><a href="#network" className="hover:text-white text-yellow-500 font-medium transition-colors">科学加速 (必看)</a></li>
              <li><a href="#comparison" className="hover:text-white transition-colors">价格对比</a></li>
              <li><a href="#tutorials" className="hover:text-white transition-colors">教程中心</a></li>
              <li>
                <button 
                    onClick={() => setIsSitemapOpen(true)}
                    className="hover:text-white transition-colors text-left flex items-center"
                >
                    网站地图 (Sitemap)
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white text-lg font-bold mb-6">免责声明</h4>
            <p className="text-xs leading-relaxed">
              本站内容仅供学习和研究使用。请遵守《生成式人工智能服务管理暂行办法》及当地法律法规。请勿利用 AI 生成虚假信息。
            </p>
          </div>
        </div>

        {/* SEO Keywords Links */}
        <div className="border-t border-slate-800 pt-8">
          <div className="text-xs text-slate-600 flex flex-wrap justify-center gap-x-4 gap-y-2">
            <span className="text-slate-500">热门搜索：</span>
            <a href="#featured" className="hover:text-slate-400 transition-colors">ChatGPT中文版</a>
            <span className="text-slate-800">|</span>
            <a href="#network" className="hover:text-slate-400 transition-colors">好用的梯子推荐</a>
            <span className="text-slate-800">|</span>
            <a href="#featured" className="hover:text-slate-400 transition-colors">免费AI写作工具</a>
            <span className="text-slate-800">|</span>
            <a href="#network" className="hover:text-slate-400 transition-colors">2025稳定机场</a>
            <span className="text-slate-800">|</span>
            <a href="#featured" className="hover:text-slate-400 transition-colors">Midjourney免费版</a>
            <span className="text-slate-800">|</span>
            <a href="#network" className="hover:text-slate-400 transition-colors">翻墙软件下载</a>
            <span className="text-slate-800">|</span>
            <a href="#tutorials" className="hover:text-slate-400 transition-colors">OpenAI账号注册</a>
            <span className="text-slate-800">|</span>
            <a href="#featured" className="hover:text-slate-400 transition-colors">国产大模型排名</a>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-slate-600">
          &copy; {new Date().getFullYear()} AI 探索站. All rights reserved.
        </div>
      </div>
      
      {/* Sitemap Modal */}
      <SitemapModal isOpen={isSitemapOpen} onClose={() => setIsSitemapOpen(false)} />
    </footer>
  );
};