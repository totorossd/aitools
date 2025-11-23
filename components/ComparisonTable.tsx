import React from 'react';
import { Star } from 'lucide-react';
import { COMPARISON_DATA } from '../constants';

export const ComparisonTable: React.FC = () => {
  return (
    <section id="comparison" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">📊 中外顶级模型深度对比</h2>
        <div className="overflow-x-auto shadow-lg rounded-2xl border border-slate-200 bg-white">
          <table className="min-w-full">
            <thead className="bg-slate-100 border-b border-slate-200">
              <tr>
                <th className="py-5 px-6 text-left text-sm font-bold text-slate-600 uppercase tracking-wider">工具名称</th>
                <th className="py-5 px-6 text-left text-sm font-bold text-slate-600 uppercase tracking-wider">地区</th>
                <th className="py-5 px-6 text-left text-sm font-bold text-slate-600 uppercase tracking-wider">擅长领域</th>
                <th className="py-5 px-6 text-left text-sm font-bold text-slate-600 uppercase tracking-wider">网络门槛</th>
                <th className="py-5 px-6 text-left text-sm font-bold text-slate-600 uppercase tracking-wider">综合评价</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {COMPARISON_DATA.map((row, index) => (
                <tr key={index} className="hover:bg-blue-50/30 transition-colors">
                  <td className="py-5 px-6 font-bold text-slate-900">{row.name}</td>
                  <td className="py-5 px-6 text-sm text-slate-600">
                    <span className="mr-2 text-lg">{row.regionFlag}</span>
                    {row.region}
                  </td>
                  <td className="py-5 px-6 text-sm text-slate-600">{row.strength}</td>
                  <td className={`py-5 px-6 text-sm ${row.networkClass}`}>{row.network}</td>
                  <td className="py-5 px-6 text-sm flex items-center">
                     {/* Rendering simple stars for rating */}
                     {[...Array(Math.floor(row.rating))].map((_, i) => (
                       <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                     ))}
                     {row.rating % 1 !== 0 && (
                        <div className="relative w-4 h-4 overflow-hidden">
                           <Star className="w-4 h-4 text-slate-300 fill-slate-300 absolute" />
                           <div className="w-2 h-4 overflow-hidden absolute">
                             <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                           </div>
                        </div>
                     )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};