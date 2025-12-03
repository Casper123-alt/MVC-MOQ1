
import React from 'react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  Legend,
  Tooltip
} from 'recharts';
import { Activity, Shield, TrendingUp, AlertTriangle, Users, Database, Globe } from 'lucide-react';

export const PrototypeComparisonChart = () => {
  const data = [
    { subject: 'Speed', A: 5, B: 2, C: 5, fullMark: 6 },
    { subject: 'Cost', A: 5, B: 2, C: 4, fullMark: 6 },
    { subject: 'Adoption', A: 5, B: 3, C: 5, fullMark: 6 },
    { subject: 'Scaling', A: 3, B: 5, C: 6, fullMark: 6 },
    { subject: 'Privacy', A: 5, B: 3, C: 5, fullMark: 6 },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
        <PolarGrid stroke="#e2e8f0" />
        <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fontWeight: 600, fill: '#475569' }} />
        <Radar name="Dashboard" dataKey="A" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.2} />
        <Radar name="Automation" dataKey="B" stroke="#64748b" fill="#64748b" fillOpacity={0.2} />
        <Radar name="Hybrid (Chosen)" dataKey="C" stroke="#dc2626" fill="#dc2626" fillOpacity={0.4} />
        <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px', fontWeight: 'bold' }}/>
        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} itemStyle={{ fontSize: '12px' }}/>
      </RadarChart>
    </ResponsiveContainer>
  );
};

export const HubSpokeDiagram = () => {
  return (
    <div className="relative w-full h-[320px] flex items-center justify-center bg-slate-50/50 rounded-2xl border border-slate-100">
      {/* Central Hub */}
      <div className="absolute z-20 flex flex-col items-center justify-center w-32 h-32 bg-gradient-to-br from-red-600 to-red-700 text-white rounded-full shadow-xl shadow-red-200 ring-4 ring-white">
        <span className="font-extrabold text-lg tracking-tight">HUB</span>
        <span className="text-[10px] font-semibold opacity-90 uppercase tracking-widest mt-1">MV Canada</span>
      </div>

      {/* Spokes Ring */}
      <div className="absolute w-[240px] h-[240px] border border-dashed border-slate-300 rounded-full"></div>

      {/* Spokes */}
      {[0, 72, 144, 216, 288].map((deg, i) => (
        <div 
          key={i}
          className="absolute w-16 h-16 flex flex-col items-center justify-center bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-all group cursor-default"
          style={{ 
            transform: `rotate(${deg}deg) translate(120px) rotate(-${deg}deg)`,
          }}
        >
          <div className="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-red-500 mb-1 transition-colors"></div>
          <span className="font-bold text-[10px] text-slate-700">SME {i+1}</span>
        </div>
      ))}
      
      {/* Connector Lines */}
      {[0, 72, 144, 216, 288].map((deg, i) => (
         <div 
            key={`line-${i}`}
            className="absolute top-1/2 left-1/2 h-[1px] bg-slate-200 origin-left -z-10"
            style={{ 
              width: '120px', 
              transform: `rotate(${deg}deg)` 
            }}
         ></div>
      ))}
    </div>
  );
};

export const PhaseTimeline = () => {
  return (
    <div className="flex flex-col space-y-6 w-full pl-2">
      <div className="flex relative">
        <div className="flex flex-col items-center mr-4">
            <div className="w-3 h-3 bg-blue-600 rounded-full ring-4 ring-blue-50"></div>
            <div className="w-0.5 h-full bg-slate-200 my-1"></div>
        </div>
        <div className="pb-6">
            <div className="flex items-center mb-1">
                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase tracking-wider mr-2">Month 1</span>
                <h4 className="text-slate-900 font-bold text-sm">Pilot Launch</h4>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs">Platform setup, real-time tracking dashboard, payment escrow system.</p>
        </div>
      </div>

      <div className="flex relative">
        <div className="flex flex-col items-center mr-4">
            <div className="w-3 h-3 bg-red-600 rounded-full ring-4 ring-red-50"></div>
            <div className="w-0.5 h-full bg-slate-200 my-1"></div>
        </div>
        <div className="pb-6">
            <div className="flex items-center mb-1">
                <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded uppercase tracking-wider mr-2">Months 2-3</span>
                <h4 className="text-slate-900 font-bold text-sm">Scale & Monitor</h4>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs">Track savings, optimize workflows, onboard 3-5 pilot SMEs.</p>
        </div>
      </div>

      <div className="flex relative">
        <div className="flex flex-col items-center mr-4">
            <div className="w-3 h-3 bg-purple-600 rounded-full ring-4 ring-purple-50"></div>
        </div>
        <div>
            <div className="flex items-center mb-1">
                <span className="text-xs font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded uppercase tracking-wider mr-2">Months 4-6</span>
                <h4 className="text-slate-900 font-bold text-sm">Full Deployment</h4>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs">Automated integration, category expansion, 10-15 SMEs.</p>
        </div>
      </div>
    </div>
  )
}

export const UncertaintyMatrix = () => {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
       <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center mb-2">
            <div className="p-1.5 bg-red-50 rounded-lg mr-3"><Activity className="text-red-600" size={16} /></div>
            <h4 className="font-bold text-slate-900 text-sm">Market Risks</h4>
          </div>
          <div className="pl-[2.6rem]">
            <p className="text-xs text-slate-600 mb-1"><span className="font-semibold text-slate-900">Risk:</span> SMEs demand privacy.</p>
            <p className="text-xs text-slate-600"><span className="font-semibold text-green-600">Fix:</span> Neutral governance.</p>
          </div>
       </div>

       <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center mb-2">
            <div className="p-1.5 bg-blue-50 rounded-lg mr-3"><Database className="text-blue-600" size={16} /></div>
            <h4 className="font-bold text-slate-900 text-sm">Technical Risks</h4>
          </div>
          <div className="pl-[2.6rem]">
            <p className="text-xs text-slate-600 mb-1"><span className="font-semibold text-slate-900">Risk:</span> Integration complexity.</p>
            <p className="text-xs text-slate-600"><span className="font-semibold text-green-600">Fix:</span> Hybrid prototyping.</p>
          </div>
       </div>

       <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center mb-2">
            <div className="p-1.5 bg-purple-50 rounded-lg mr-3"><TrendingUp className="text-purple-600" size={16} /></div>
            <h4 className="font-bold text-slate-900 text-sm">Operational Risks</h4>
          </div>
          <div className="pl-[2.6rem]">
            <p className="text-xs text-slate-600 mb-1"><span className="font-semibold text-slate-900">Risk:</span> Workflow disruption.</p>
            <p className="text-xs text-slate-600"><span className="font-semibold text-green-600">Fix:</span> Hub-and-Spoke model.</p>
          </div>
       </div>

       <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center mb-2">
            <div className="p-1.5 bg-yellow-50 rounded-lg mr-3"><Users className="text-yellow-600" size={16} /></div>
            <h4 className="font-bold text-slate-900 text-sm">Ecosystem Risks</h4>
          </div>
          <div className="pl-[2.6rem]">
            <p className="text-xs text-slate-600 mb-1"><span className="font-semibold text-slate-900">Risk:</span> Supplier resistance.</p>
            <p className="text-xs text-slate-600"><span className="font-semibold text-green-600">Fix:</span> Capacity Stabilizer role.</p>
          </div>
       </div>
    </div>
  );
};
