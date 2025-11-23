import React from 'react';
import { Coffee, Lightbulb } from 'lucide-react';

export const Tutorials: React.FC = () => {
  return (
    <section id="tutorials" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-slate-900">🎓 保姆级 AI 注册与使用教程</h2>
      
      <div className="space-y-10">
        
        {/* Tutorial 1 */}
        <div className="bg-white p-6 md:p-10 rounded-2xl border border-slate-200 shadow-lg shadow-slate-200/50">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center font-bold text-xl mr-5 flex-shrink-0 shadow-inner">
              1
            </div>
            <h3 className="text-2xl font-bold text-slate-900">ChatGPT 怎么注册？(2025 最新保姆级攻略)</h3>
          </div>
          
          <div className="prose prose-slate max-w-none text-slate-600">
            <p className="mb-6 text-lg">很多朋友卡在“Access Denied”或者手机号验证上。其实只要搞定<strong>网络环境</strong>，注册非常简单。以下是解决“如何使用 ChatGPT”的详细步骤：</p>
            
            <div className="ml-4 md:ml-12 border-l-4 border-teal-500 pl-6 mb-8">
              <h4 className="font-bold text-slate-900 text-lg mb-4">第一步：准备“干净”的 ChatGPT 节点 (关键)</h4>
              <ul className="space-y-3 bg-slate-50 p-5 rounded-xl text-sm md:text-base">
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-2 mr-2"></span>
                  <span><strong>开启加速器</strong>：必须使用纯净度高的 <a href="#network" className="text-indigo-600 font-bold hover:underline">优质机场节点</a>（强烈推荐龙猫云或闪狐云的 IPLC 专线）。</span>
                </li>
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-2 mr-2"></span>
                  <span><strong>节点选择</strong>：强烈建议选择 <strong>美国 (US)</strong> 或 <strong>新加坡 (SG)</strong> 地区。</span>
                </li>
                <li className="flex items-start">
                   <span className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-2 mr-2"></span>
                   <span><strong>开启全局模式</strong>：确保浏览器所有流量都走代理，避免本地 IP 泄露。</span>
                </li>
                <li className="flex items-start text-red-500 font-medium">
                   <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 mr-2"></span>
                   <span>⚠️ 避坑提示：绝对不要使用香港节点，OpenAI 不支持香港地区访问。</span>
                </li>
              </ul>
            </div>

            <div className="ml-4 md:ml-12 border-l-4 border-teal-500 pl-6 mb-8">
              <h4 className="font-bold text-slate-900 text-lg mb-4">第二步：官网账号注册流程</h4>
              <ol className="list-decimal pl-5 space-y-3 text-sm md:text-base">
                <li>访问官网 <a href="https://chat.openai.com" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline font-medium">chat.openai.com</a>。</li>
                <li>点击 <strong>Sign Up</strong> (注册)。</li>
                <li><strong>🔥 技巧：推荐使用 Google 账号直接登录</strong> (Continue with Google)，成功率最高，且大概率免除手机验证环节。</li>
                <li>如果使用邮箱注册，请务必使用 <strong>Gmail, Outlook, Yahoo</strong> 等海外邮箱，<strong>不建议使用 QQ/163 邮箱</strong>，容易收不到邮件或被封号。</li>
              </ol>
            </div>

            <div className="ml-4 md:ml-12 border-l-4 border-teal-500 pl-6">
              <h4 className="font-bold text-slate-900 text-lg mb-4">第三步：如何解决手机号验证？(接码平台)</h4>
              <p className="mb-3 text-sm md:text-base">如果你运气不好被要求验证手机号，<strong>国内手机号 (+86) 是无法使用的</strong>。你需要一个海外接码平台：</p>
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600">
                <li>访问接码平台（推荐 sms-activate.org）。</li>
                <li>注册并充值少量金额（通常支持支付宝，几块钱人民币即可）。</li>
                <li>在左侧搜索 "OpenAI"，选择一个国家（推荐 <strong>印度尼西亚、马来西亚</strong>，价格便宜且成功率高）。</li>
                <li>购买后，将页面显示的号码填入 ChatGPT 注册页。</li>
                <li>等待平台接收短信验证码，填入 ChatGPT 即可完成注册。</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Tutorial 2 */}
        <div className="bg-white p-6 md:p-10 rounded-2xl border border-slate-200 shadow-lg shadow-slate-200/50">
          <div className="flex items-center mb-8">
             <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-xl mr-5 flex-shrink-0 shadow-inner">
              2
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Google Gemini 怎么用？(免手机号注册教程)</h3>
          </div>
          
          <div className="prose prose-slate max-w-none text-slate-600">
            <p className="mb-6 text-lg">Gemini (原 Bard) 是谷歌最强的 AI 模型，目前最新的 <strong>Gemini 1.5 Pro / Flash</strong> 均可免费使用。它的优势是<strong>通常不需要手机号验证</strong>，门槛比 ChatGPT 低，但对 <strong>IP 地区</strong>要求极高。</p>
            
            <div className="bg-slate-50 p-6 rounded-xl mb-8 border border-slate-100">
               <h4 className="font-bold text-slate-900 text-lg mb-2">核心门槛：IP 纯净度与地区检测</h4>
               <p className="text-slate-600">
                  谷歌的风控非常严格。如果你的节点是万人骑的免费梯子，打开网页会提示“当前国家不可用”或无限重定向。
                  <br className="mb-2" />
                  <strong>解决方案：</strong> 切换到 <a href="#network" className="text-indigo-600 font-bold hover:underline">龙猫云</a> 或 <a href="#network" className="text-indigo-600 font-bold hover:underline">肥猫云</a> 的 <strong>美国原生节点</strong>。
               </p>
            </div>

            <ol className="list-decimal pl-5 space-y-3 mb-8 text-sm md:text-base ml-4">
              <li><strong>环境检查</strong>：确保你的魔法工具已开启，并定位在 <strong>美国 (USA)</strong>。</li>
              <li><strong>账号准备</strong>：准备一个 Google 账号（Gmail）。建议使用老号，刚注册的新 Google 账号容易被风控验证手机。</li>
              <li>
                <strong>访问入口</strong>：
                <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-500">
                   <li>普通用户入口：<a href="https://gemini.google.com" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">gemini.google.com</a></li>
                   <li>开发者入口 (免费用 Pro 版)：<a href="https://aistudio.google.com" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">aistudio.google.com</a></li>
                </ul>
              </li>
              <li>点击 "Chat with Gemini" 或 "Sign in"。</li>
              <li>点击同意服务条款 (I agree)。</li>
              <li><strong>成功！</strong> 你现在可以直接开始对话了。</li>
            </ol>
            
            <div className="bg-blue-50 p-5 rounded-xl border border-blue-100 flex items-start text-sm text-blue-900">
               <Lightbulb className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
               <div>
                 <strong>💡 进阶技巧：如何免费使用 Gemini 1.5 Pro？</strong>
                 <br />
                 普通版 Gemini 可能使用的是 Flash 模型。如果你想体验更强的逻辑推理能力，请访问 <strong>Google AI Studio</strong>，那里目前提供每日免费的高级模型调用额度，非常良心！
               </div>
            </div>
          </div>
        </div>

        {/* Simplified Option Card */}
        <div className="bg-gradient-to-r from-slate-100 to-slate-50 p-8 rounded-2xl border border-slate-200 flex flex-col md:flex-row items-center justify-between shadow-inner">
           <div className="mb-6 md:mb-0 md:mr-6">
              <h3 className="font-bold text-xl mb-3 text-slate-900 flex items-center">
                <Coffee className="w-6 h-6 text-slate-700 mr-2" />
                不想折腾网络？国内 AI 快速通道
              </h3>
              <p className="text-slate-600 leading-relaxed">
                  如果上述步骤对你来说太复杂，国内的 <strong>Kimi 智能助手</strong> 和 <strong>DeepSeek</strong> 是最佳替代品。
                  直接访问官网，使用 +86 手机号注册即可，无需任何特殊网络设置，中文能力甚至优于 GPT-4。
              </p>
           </div>
           <a
             href="#featured"
             className="px-8 py-3 bg-white border border-slate-300 rounded-xl text-slate-700 font-bold hover:bg-white hover:text-blue-600 hover:border-blue-300 transition shadow-sm whitespace-nowrap"
           >
             查看国内工具
           </a>
        </div>
      </div>
    </section>
  );
};