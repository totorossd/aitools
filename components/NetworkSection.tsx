import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { VPN_DATA } from '../constants';

export const NetworkSection: React.FC = () => {
  return (
    <section id="network" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute top-10 left-10 w-96 h-96 bg-purple-600 rounded-full filter blur-[100px]"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600 rounded-full filter blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">⚠️ 访问海外 AI (ChatGPT/Midjourney) 必备</h2>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg leading-relaxed">
            使用海外工具最头疼的就是“Access Denied”或卡顿。
            <br />
            以下是我们严选的<strong>AI专用机场</strong>，支持 IPLC 专线，4K 秒开，解锁 Netflix/Disney+，稳定不封号。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {VPN_DATA.map((vpn, index) => (
            <div
              key={index}
              className={`bg-gradient-to-b from-slate-800 to-slate-900 rounded-2xl p-6 border transition transform hover:-translate-y-2 relative group flex flex-col h-full ${
                vpn.theme.border
              } hover:${vpn.theme.hoverBorder}`}
            >
              {vpn.theme.badgeLabel && (
                <div
                  className={`absolute top-0 right-0 ${vpn.theme.badgeBg} ${vpn.theme.badgeText} text-xs font-bold px-3 py-1.5 rounded-bl-xl rounded-tr-xl shadow-md`}
                >
                  {vpn.theme.badgeLabel}
                </div>
              )}
              
              <div className="mb-6 mt-2">
                <div className="flex items-center mb-2">
                    <vpn.icon className={`w-8 h-8 mr-3 ${vpn.theme.iconColor}`} />
                    <h3 className="text-2xl font-bold text-white">{vpn.name}</h3>
                </div>
                <p className="text-slate-400 text-sm font-medium">{vpn.slogan}</p>
              </div>

              <ul className="text-sm text-slate-300 space-y-3 mb-8 flex-grow">
                {vpn.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={vpn.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full text-center ${vpn.theme.btnBg} text-white font-bold py-3 rounded-lg transition shadow-lg ${vpn.theme.btnHoverBg} flex items-center justify-center`}
              >
                立即试用 <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};