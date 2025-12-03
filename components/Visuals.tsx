import React from 'react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  Tooltip
} from 'recharts';
import { Activity, Shield, TrendingUp, AlertTriangle } from 'lucide-react';

export const PrototypeComparisonChart = () => {
  // Converted qualitative data to 1-5 scale
  const data = [
    { subject: 'Speed to Market', A: 5, B: 2, C: 5, fullMark: 6 },
    { subject: 'Cost Efficiency', A: 5, B: 2, C: 4, fullMark: 6 },
    { subject: 'SME Adoption', A: 5, B: 3, C: 5, fullMark: 6 },
    { subject: 'Scaling Potential', A: 3, B: 5, C: 6, fullMark: 6 },
    { subject: 'Privacy Control', A: 5, B: 3, C: 5, fullMark: 6 },
  ];

  return (
    <ResponsiveContainer width="100%" height={380}>
      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
        <PolarGrid />
        <PolarAngleAxis dataKey="subject" tick={{ fontSize: 16, fontWeight: 700, fill: '#374151' }} />
        <PolarRadiusAxis angle={30} domain={[0, 6]} hide />
        <Radar name="A: Dashboard Only" dataKey="A" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.3} />
        <Radar name="B: Automation" dataKey="B" stroke="#64748b" fill="#64748b" fillOpacity={0.3} />
        <Radar name="C: Hybrid (Chosen)" dataKey="C" stroke="#dc2626" fill="#dc2626" fillOpacity={0.5} />
        <Legend wrapperStyle={{ fontSize: '16px', paddingTop: '24px', fontWeight: 'bold' }}/>
        <Tooltip />
      </RadarChart>
    </ResponsiveContainer>
  );
};

export const HubSpokeDiagram = () => {
  return (
    <div className="relative w-full h-[450px] flex items-center justify-center bg-white rounded-2xl">
      {/* Central Hub */}
      <div className="absolute z-20 flex flex-col items-center justify-center w-48 h-48 bg-red-600 text-white rounded-full shadow-2xl animate-pulse ring-8 ring-red-100">
        <span className="font-extrabold text-3xl">HUB</span>
        <span className="text-lg font-semibold mt-1">MV Canada</span>
        <span className="text-sm mt-1 opacity-90">(Anchor Client)</span>
      </div>

      {/* Spokes Ring */}
      <div className="absolute w-[360px] h-[360px] border-4 border-dashed border-gray-300 rounded-full animate-spin-slow" style={{ animationDuration: '30s' }}></div>

      {/* Spokes */}
      {[0, 72, 144, 216, 288].map((deg, i) => (
        <div 
          key={i}
          className="absolute w-28 h-28 flex flex-col items-center justify-center bg-white border-2 border-gray-200 rounded-full shadow-lg text-gray-800 p-2"
          style={{ 
            transform: `rotate(${deg}deg) translate(180px) rotate(-${deg}deg)`,
            transition: 'all 0.3s ease'
          }}
        >
          <span className="font-bold text-base block">SME {i+1}</span>
          <span className="text-sm text-gray-500 font-medium">Spoke</span>
        </div>
      ))}
      
      {/* Connector Lines (Static visual) */}
      {[0, 72, 144, 216, 288].map((deg, i) => (
         <div 
            key={`line-${i}`}
            className="absolute top-1/2 left-1/2 h-0.5 bg-gray-300 origin-left -z-10"
            style={{ 
              width: '180px', 
              transform: `rotate(${deg}deg)` 
            }}
         ></div>
      ))}
    </div>
  );
};

export const PhaseTimeline = () => {
  return (
    <div className="flex flex-col space-y-8 w-full mt-6">
      <div className="flex items-center group">
        <div className="w-32 shrink-0 font-bold text-gray-600 text-right pr-8 text-xl">Month 1</div>
        <div className="w-8 h-8 rounded-full bg-blue-600 shrink-0 relative z-10 group-hover:scale-125 transition-transform ring-4 ring-white shadow-md"></div>
        <div className="flex-1 ml-8 bg-white border-l-8 border-blue-600 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
          <h4 className="text-blue-900 font-bold text-2xl mb-2">Phase 1: Pilot Launch</h4>
          <p className="text-lg text-gray-600 leading-relaxed">Platform setup, Real-time pool tracking, Payment escrow, Initial user engagement.</p>
        </div>
      </div>

      <div className="flex items-center group">
        <div className="w-32 shrink-0 font-bold text-gray-600 text-right pr-8 text-xl">Months 2-3</div>
        <div className="w-8 h-8 rounded-full bg-red-600 shrink-0 relative z-10 group-hover:scale-125 transition-transform ring-4 ring-white shadow-md"></div>
        <div className="flex-1 ml-8 bg-white border-l-8 border-red-600 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
          <h4 className="text-red-900 font-bold text-2xl mb-2">Phase 2: Scale & Monitor</h4>
          <p className="text-lg text-gray-600 leading-relaxed">Monitor pool completion, Track cost savings, Onboard 3-5 SMEs, Fix bottlenecks.</p>
        </div>
      </div>

      <div className="flex items-center group">
        <div className="w-32 shrink-0 font-bold text-gray-600 text-right pr-8 text-xl">Months 4-6</div>
        <div className="w-8 h-8 rounded-full bg-purple-600 shrink-0 relative z-10 group-hover:scale-125 transition-transform ring-4 ring-white shadow-md"></div>
        <div className="flex-1 ml-8 bg-white border-l-8 border-purple-600 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
          <h4 className="text-purple-900 font-bold text-2xl mb-2">Phase 3: Stabilize & Full Deploy</h4>
          <p className="text-lg text-gray-600 leading-relaxed">Increase product categories, Full deployment, 10-15 SMEs, Automated integration.</p>
        </div>
      </div>
      
      {/* Vertical Line */}
      <div className="absolute left-[8.9rem] top-8 bottom-12 w-1 bg-gray-200 -z-10 hidden md:block"></div>
    </div>
  )
}

export const UncertaintyMatrix = () => {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8">
       <div className="bg-white p-8 rounded-2xl border-l-8 border-red-500 shadow-md hover:-translate-y-1 transition-transform">
          <div className="flex items-center mb-5">
            <Activity className="text-red-600 mr-4" size={32} />
            <h4 className="font-bold text-gray-900 text-2xl">Market Uncertainty</h4>
          </div>
          <ul className="text-lg text-gray-700 space-y-4">
            <li className="flex items-start">
               <span className="font-bold mr-3 text-red-700 min-w-[3rem]">Risk:</span> SMEs demand privacy.
            </li>
            <li className="flex items-start">
               <span className="font-bold mr-3 text-green-600 min-w-[3rem]">Fix:</span> Data firewalls & neutral governance.
            </li>
          </ul>
       </div>

       <div className="bg-white p-8 rounded-2xl border-l-8 border-blue-500 shadow-md hover:-translate-y-1 transition-transform">
          <div className="flex items-center mb-5">
            <Shield className="text-blue-600 mr-4" size={32} />
            <h4 className="font-bold text-gray-900 text-2xl">Technical Uncertainty</h4>
          </div>
          <ul className="text-lg text-gray-700 space-y-4">
            <li className="flex items-start">
               <span className="font-bold mr-3 text-blue-700 min-w-[3rem]">Risk:</span> Integration complexity.
            </li>
            <li className="flex items-start">
               <span className="font-bold mr-3 text-green-600 min-w-[3rem]">Fix:</span> Hybrid prototyping (Dashboard First).
            </li>
          </ul>
       </div>

       <div className="bg-white p-8 rounded-2xl border-l-8 border-purple-500 shadow-md hover:-translate-y-1 transition-transform">
          <div className="flex items-center mb-5">
            <TrendingUp className="text-purple-600 mr-4" size={32} />
            <h4 className="font-bold text-gray-900 text-2xl">Operational Uncertainty</h4>
          </div>
          <ul className="text-lg text-gray-700 space-y-4">
            <li className="flex items-start">
               <span className="font-bold mr-3 text-purple-700 min-w-[3rem]">Risk:</span> Workflow disruption.
            </li>
            <li className="flex items-start">
               <span className="font-bold mr-3 text-green-600 min-w-[3rem]">Fix:</span> Hub-and-Spoke (MV Canada Anchor).
            </li>
          </ul>
       </div>

       <div className="bg-white p-8 rounded-2xl border-l-8 border-yellow-500 shadow-md hover:-translate-y-1 transition-transform">
          <div className="flex items-center mb-5">
            <AlertTriangle className="text-yellow-600 mr-4" size={32} />
            <h4 className="font-bold text-gray-900 text-2xl">Ecosystem Uncertainty</h4>
          </div>
          <ul className="text-lg text-gray-700 space-y-4">
            <li className="flex items-start">
               <span className="font-bold mr-3 text-yellow-700 min-w-[3rem]">Risk:</span> Supplier resistance.
            </li>
            <li className="flex items-start">
               <span className="font-bold mr-3 text-green-600 min-w-[3rem]">Fix:</span> Adopt "Capacity Stabilizer" role.
            </li>
          </ul>
       </div>
    </div>
  );
};