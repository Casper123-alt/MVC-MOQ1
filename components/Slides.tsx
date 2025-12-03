
import React from 'react';
import { 
  Users, 
  Target, 
  CheckCircle, 
  Box, 
  ShieldCheck, 
  DollarSign,
  TrendingUp, 
  Layout, 
  BarChart3, 
  Cpu, 
  BookOpen, 
  Network,
  Lightbulb,
  FileText,
  ArrowRight,
  Briefcase,
  Scale,
  Award
} from 'lucide-react';
import { 
  PrototypeComparisonChart, 
  PhaseTimeline, 
  UncertaintyMatrix, 
  HubSpokeDiagram 
} from './Visuals';

export const TOTAL_SLIDES = 17;

const SlideWrapper = ({ title, subtitle, children, icon: Icon }: any) => (
  <div className="h-full w-full flex flex-col p-8 md:p-12 animate-in fade-in duration-500 bg-slate-50/30">
    <div className="mb-6 pb-4 border-b border-slate-200 shrink-0 flex items-end justify-between">
      <div>
        <div className="flex items-center space-x-3 mb-1">
          {Icon && <div className="p-2 bg-white rounded-lg shadow-sm border border-slate-100"><Icon className="text-red-600" size={20} /></div>}
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight leading-tight">{title}</h1>
        </div>
        {subtitle && <h2 className="text-sm text-slate-500 font-medium ml-[3.25rem]">{subtitle}</h2>}
      </div>
      <div className="hidden md:block w-16 h-1 bg-gradient-to-r from-red-500 to-red-600 rounded-full mb-2"></div>
    </div>
    <div className="flex-1 min-h-0 overflow-hidden flex flex-col relative">
      {children}
    </div>
  </div>
);

// Slide 1: Title
const TitleSlide = () => (
  <div className="h-full flex flex-col justify-center p-12 bg-white relative overflow-hidden">
    {/* Decorative Background Elements */}
    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-50 rounded-full blur-[100px] opacity-60 -translate-y-1/2 translate-x-1/3"></div>
    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-slate-50 rounded-full blur-[80px] opacity-80 translate-y-1/3 -translate-x-1/4"></div>

    <div className="relative z-10 max-w-5xl mx-auto w-full">
      <div className="inline-flex items-center space-x-2 px-3 py-1 bg-slate-100 border border-slate-200 text-slate-600 text-[10px] font-bold uppercase tracking-widest rounded-full mb-8">
        <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
        <span>Deployment Package</span>
      </div>

      <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight leading-[1.1]">
        Digital Order <br/> 
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-500">Pooling Platform</span>
      </h1>
      
      <p className="text-xl text-slate-500 font-light mb-12 max-w-2xl leading-relaxed">
        A strategic framework to reduce overstock, optimize supply chains, and empower SMEs through aggregated demand.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-lg shadow-slate-100/50">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-50 pb-2">Project Team</p>
          <ul className="text-sm font-medium text-slate-700 space-y-2">
              <li className="flex items-center"><div className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></div>Buddhika Madhuwanthi S., R.M.</li>
              <li className="flex items-center"><div className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></div>Christabel Awuah-Gyasi</li>
              <li className="flex items-center"><div className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></div>Rouf Chowdhury</li>
          </ul>
        </div>
        
        <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-xl shadow-slate-300">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-700 pb-2">Core Objective</p>
          <p className="text-base font-medium leading-relaxed text-slate-200">
            To achieve a <span className="text-white font-bold">15-25% reduction</span> in inventory waste and improve supplier coordination via intelligent MOQ pooling.
          </p>
        </div>
      </div>
    </div>
  </div>
);

// Slide 2: Problem Statement
const ProblemSlide = () => (
  <SlideWrapper title="Problem Statement" subtitle="The Theory of Constraints: Supplier MOQ" icon={Target}>
    <div className="space-y-8 h-full flex flex-col justify-center">
      <div className="bg-white p-6 rounded-xl border-l-4 border-red-500 shadow-sm">
        <p className="text-slate-700 text-lg leading-relaxed">
          <span className="font-bold text-slate-900">The Bottleneck:</span> MV Canada and similar SMEs cannot meet Supplier Minimum Order Quantities (2,500–10,000 units), creating a systemic barrier to efficiency.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
          <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center text-red-600 mb-4 group-hover:bg-red-600 group-hover:text-white transition-colors">
            <TrendingUp size={20} />
          </div>
          <h4 className="font-bold text-slate-900 text-base mb-2">1. Over-Ordering</h4>
          <p className="text-xs text-slate-500 mb-3 font-medium uppercase tracking-wide">The Symptom</p>
          <p className="text-sm text-slate-600 leading-relaxed">Purchasing excess units to hit MOQ leads to high holding costs and margin erosion via clearance sales.</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
          <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center text-red-600 mb-4 group-hover:bg-red-600 group-hover:text-white transition-colors">
            <ShieldCheck size={20} />
          </div>
          <h4 className="font-bold text-slate-900 text-base mb-2">2. Order Rejection</h4>
          <p className="text-xs text-slate-500 mb-3 font-medium uppercase tracking-wide">The Risk</p>
          <p className="text-sm text-slate-600 leading-relaxed">Suppliers reject sub-MOQ orders, causing unpredictable production schedules and missed seasonal windows.</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
          <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center text-red-600 mb-4 group-hover:bg-red-600 group-hover:text-white transition-colors">
            <Network size={20} />
          </div>
          <h4 className="font-bold text-slate-900 text-base mb-2">3. Fragmentation</h4>
          <p className="text-xs text-slate-500 mb-3 font-medium uppercase tracking-wide">The Cause</p>
          <p className="text-sm text-slate-600 leading-relaxed">Isolated micro-orders create inefficiencies, zero bargaining power, and repeated negotiation cycles.</p>
        </div>
      </div>
      <div className="text-center">
        <span className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-medium text-slate-400">Source: Brown et al. (2019); McKinsey & Company (2021)</span>
      </div>
    </div>
  </SlideWrapper>
);

// Slide 3: Client Persona
const PersonaSlide = () => (
  <SlideWrapper title="Client Persona: MV Canada" subtitle="Jobs-to-Be-Done (JTBD) & Buying Roles" icon={Users}>
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full items-center">
      {/* Profile Card */}
      <div className="lg:col-span-5 bg-white p-8 rounded-2xl border border-slate-200 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -z-0"></div>
          <div className="flex items-center mb-8 relative z-10">
            <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center text-white font-extrabold text-2xl mr-5 shadow-lg shadow-red-200">MV</div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900">MV Canada</h3>
              <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold mt-1">Mid-sized Apparel Brand</p>
            </div>
          </div>
          
          <div className="space-y-4 relative z-10">
             <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50">
               <h4 className="font-bold text-slate-900 text-sm flex items-center mb-1"><Briefcase size={16} className="mr-2 text-slate-500"/> Economic Buyer</h4>
               <p className="text-sm text-slate-600 leading-relaxed"><strong>VP of Operations / CFO:</strong> Approves budget based on ROI and risk reduction.</p>
             </div>
             <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50">
               <h4 className="font-bold text-slate-900 text-sm flex items-center mb-1"><Users size={16} className="mr-2 text-slate-500"/> End Users</h4>
               <p className="text-sm text-slate-600 leading-relaxed"><strong>Procurement Managers:</strong> Use the dashboard daily for ordering.</p>
             </div>
          </div>
      </div>

      {/* Jobs Card */}
      <div className="lg:col-span-7 space-y-4">
        <div className="bg-white p-5 rounded-xl border-l-4 border-blue-500 shadow-sm hover:translate-x-1 transition-transform">
           <div className="flex justify-between items-start">
             <div>
                <h4 className="font-bold text-slate-900 text-sm mb-1">Functional Jobs</h4>
                <p className="text-sm text-slate-600 leading-relaxed">"Help me meet MOQ without financial overcommitment. Consolidate orders efficiently."</p>
             </div>
             <div className="px-2 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase rounded">Task</div>
           </div>
        </div>
        <div className="bg-white p-5 rounded-xl border-l-4 border-purple-500 shadow-sm hover:translate-x-1 transition-transform">
           <div className="flex justify-between items-start">
             <div>
                <h4 className="font-bold text-slate-900 text-sm mb-1">Emotional Jobs</h4>
                <p className="text-sm text-slate-600 leading-relaxed">"Give me confidence in my production schedule. Reduce the stress of supplier rejection."</p>
             </div>
             <div className="px-2 py-1 bg-purple-50 text-purple-700 text-[10px] font-bold uppercase rounded">Feeling</div>
           </div>
        </div>
        <div className="bg-white p-5 rounded-xl border-l-4 border-green-500 shadow-sm hover:translate-x-1 transition-transform">
           <div className="flex justify-between items-start">
             <div>
                <h4 className="font-bold text-slate-900 text-sm mb-1">Social Jobs</h4>
                <p className="text-sm text-slate-600 leading-relaxed">"Help me appear reliable and predictable to suppliers and partners."</p>
             </div>
             <div className="px-2 py-1 bg-green-50 text-green-700 text-[10px] font-bold uppercase rounded">Image</div>
           </div>
        </div>
      </div>
    </div>
  </SlideWrapper>
);

// Slide 4: Opportunity
const OpportunitySlide = () => (
  <SlideWrapper title="The Opportunity" subtitle="A Neutral, Secure Digital Pooling Platform" icon={Lightbulb}>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full items-stretch">
      {[
        { 
          id: 1, 
          title: "For MV Canada", 
          items: ["Increase MOQ attainment", "Reduce overstock risk", "Improve supplier trust"],
          color: "red"
        },
        { 
          id: 2, 
          title: "For SMEs (Spokes)", 
          items: ["Safe collaboration (Privacy)", "Reduced per-unit cost", "Access to larger factories"],
          color: "blue"
        },
        { 
          id: 3, 
          title: "For Suppliers", 
          items: ["Stable, large batch sizes", "Reduced micro-order chaos", "Predictable capacity planning"],
          color: "green"
        }
      ].map((card) => (
        <div key={card.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col relative overflow-hidden group">
          <div className={`absolute top-0 left-0 w-full h-1 bg-${card.color}-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
          <div className={`w-12 h-12 bg-${card.color}-50 text-${card.color}-600 rounded-xl flex items-center justify-center mb-6 font-bold text-xl`}>{card.id}</div>
          <h3 className="font-bold text-slate-900 text-lg mb-4">{card.title}</h3>
          <ul className="space-y-3 flex-1">
            {card.items.map((item, i) => (
              <li key={i} className="flex items-start text-sm text-slate-600">
                <div className={`w-1.5 h-1.5 bg-${card.color}-400 rounded-full mt-1.5 mr-2 shrink-0`}></div>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <div className="mt-8 bg-slate-100 p-4 rounded-xl text-center">
      <p className="text-slate-600 text-sm font-medium italic">"The market is unserved. No platform currently allows privacy-protected order pooling for apparel SMEs."</p>
    </div>
  </SlideWrapper>
);

// Slide 5: Market Segmentation
const SegmentationSlide = () => (
  <SlideWrapper title="Market Segmentation" subtitle="JTBD Segmentation Framework" icon={Users}>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-red-300 transition-colors">
        <div className="flex justify-between items-center mb-4">
          <div className="text-xs font-bold text-white bg-red-600 px-2 py-1 rounded">SEGMENT 1</div>
          <div className="text-xs font-semibold text-slate-400">Primary Target</div>
        </div>
        <h3 className="font-bold text-slate-900 text-lg mb-2">MOQ Risk Reducers</h3>
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">Client: MV Canada</p>
        <p className="text-sm text-slate-700 leading-relaxed pl-3 border-l-2 border-red-200"><strong>Job:</strong> Reduce financial exposure from forced over-ordering.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-green-300 transition-colors">
        <div className="flex justify-between items-center mb-4">
          <div className="text-xs font-bold text-white bg-green-600 px-2 py-1 rounded">SEGMENT 2</div>
          <div className="text-xs font-semibold text-slate-400">Partner</div>
        </div>
        <h3 className="font-bold text-slate-900 text-lg mb-2">Capacity Stabilizers</h3>
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">Client: Suppliers</p>
        <p className="text-sm text-slate-700 leading-relaxed pl-3 border-l-2 border-green-200"><strong>Job:</strong> Ensure consistent batch volumes to stabilize production lines.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-300 transition-colors">
        <div className="flex justify-between items-center mb-4">
          <div className="text-xs font-bold text-white bg-blue-600 px-2 py-1 rounded">SEGMENT 3</div>
          <div className="text-xs font-semibold text-slate-400">Growth</div>
        </div>
        <h3 className="font-bold text-slate-900 text-lg mb-2">Privacy Collaborators</h3>
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">Client: Partner SMEs</p>
        <p className="text-sm text-slate-700 leading-relaxed pl-3 border-l-2 border-blue-200"><strong>Job:</strong> Collaborate safely without exposing sensitive demand data.</p>
      </div>

      <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-inner">
        <div className="flex justify-between items-center mb-4">
          <div className="text-xs font-bold text-slate-600 bg-slate-200 px-2 py-1 rounded">SEGMENT 4</div>
          <div className="text-xs font-semibold text-slate-400">Ecosystem</div>
        </div>
        <h3 className="font-bold text-slate-900 text-lg mb-2">Order Consolidators</h3>
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">Client: Marketplace</p>
        <p className="text-sm text-slate-600 leading-relaxed pl-3 border-l-2 border-slate-300"><strong>Job:</strong> Combine smaller orders into single supplier-ready batches.</p>
      </div>
    </div>
  </SlideWrapper>
);

// Slide 6: Deployment Options
const OptionsSlide = () => (
  <SlideWrapper title="Strategic Deployment Options" subtitle="Evaluating Pathways to Scale" icon={Layout}>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center h-full">
      <div className="h-full flex flex-col justify-center bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
         <h3 className="font-bold text-slate-900 mb-6 text-center text-sm uppercase tracking-widest">Decision Matrix Radar</h3>
         <PrototypeComparisonChart />
         <div className="mt-6 flex justify-center">
           <div className="flex items-center space-x-2 bg-red-50 text-red-700 px-4 py-2 rounded-full border border-red-100">
              <Award size={16} />
              <span className="text-xs font-bold">Winner: Prototype C (Hybrid)</span>
           </div>
         </div>
      </div>

      <div className="space-y-4">
        <div className="group bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition-colors">
          <div className="flex justify-between items-center mb-2">
            <span className="font-bold text-slate-900 text-sm">Prototype A: Dashboard</span>
            <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded">Low Cost / Fast</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">Quick to launch, but relies on manual entry. Good for pilot, hard to scale.</p>
        </div>

        <div className="group bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition-colors">
          <div className="flex justify-between items-center mb-2">
            <span className="font-bold text-slate-900 text-sm">Prototype B: Automation</span>
            <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded">High Cost / Slow</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">Full integration. High scalability, but expensive and slow to implement.</p>
        </div>

        <div className="relative bg-white border-2 border-red-500 rounded-xl p-6 shadow-lg shadow-red-50">
          <div className="absolute -top-3 left-6 bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm tracking-wide">SELECTED PATH</div>
          <div className="flex justify-between items-center mb-2">
            <span className="font-bold text-red-900 text-base">Prototype C: Hybrid / Phased</span>
            <span className="text-[10px] font-bold text-red-600 bg-red-50 px-2 py-1 rounded">Balanced</span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">Starts with Dashboard (Pilot), moves to Automation (Scale). Ensures early value with long-term viability.</p>
        </div>
      </div>
    </div>
  </SlideWrapper>
);

// Slide 7: Feasibility
const FeasibilitySlide = () => (
  <SlideWrapper title="Prototype & Feasibility" subtitle="Reducing Risk with Data Integration" icon={ShieldCheck}>
     <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
           <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-6">
              <Layout className="text-slate-700" size={24} />
           </div>
           <h3 className="font-bold text-slate-900 text-xl mb-4">The Solution: Hybrid Dashboard</h3>
           <p className="text-sm text-slate-600 mb-6 leading-relaxed">
             A secure web-based dashboard where MV Canada acts as the "Hub". SMEs submit orders (Spokes), and the system aggregates them to check against supplier MOQs.
           </p>
           <ul className="space-y-3">
             <li className="flex items-center text-sm text-slate-700"><CheckCircle size={16} className="mr-3 text-green-500"/> Real-time pool progress tracking</li>
             <li className="flex items-center text-sm text-slate-700"><CheckCircle size={16} className="mr-3 text-green-500"/> Data firewalls (SMEs don't see each other)</li>
             <li className="flex items-center text-sm text-slate-700"><CheckCircle size={16} className="mr-3 text-green-500"/> Automated alerts when MOQ is met</li>
           </ul>
        </div>

        <div className="bg-green-50/50 p-8 rounded-2xl border border-green-100 shadow-sm flex flex-col justify-center relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-green-100 rounded-bl-full -z-10 opacity-50"></div>
           <h3 className="font-bold text-green-900 text-lg mb-6 flex items-center"><ShieldCheck size={20} className="mr-2"/> Risk Update: Data Integration</h3>
           
           <div className="space-y-6 relative z-10">
              <div className="bg-white/60 p-4 rounded-xl backdrop-blur-sm border border-green-100">
                <p className="font-bold text-green-800 uppercase text-[10px] tracking-wide mb-1">Previous Risk</p>
                <p className="text-sm text-slate-700">Unclear dashboard integration for real-time quantity pooling.</p>
              </div>
              
              <div className="bg-white p-4 rounded-xl shadow-sm border border-green-100">
                 <p className="font-bold text-green-800 uppercase text-[10px] tracking-wide mb-2">Evidence & Validation</p>
                 <ul className="space-y-2">
                   <li className="flex items-start text-sm text-slate-700"><div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 mr-2"></div><strong>Supplier:</strong> Ready to adopt automation.</li>
                   <li className="flex items-start text-sm text-slate-700"><div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 mr-2"></div><strong>Buyer:</strong> Supports shared visibility.</li>
                 </ul>
              </div>
              
              <div className="flex items-center justify-between bg-green-100 p-3 rounded-lg text-green-900">
                 <span className="text-xs font-bold uppercase">Status</span>
                 <span className="text-sm font-bold flex items-center"><CheckCircle size={14} className="mr-1.5"/> Feasibility Validated</span>
              </div>
           </div>
        </div>
     </div>
  </SlideWrapper>
);

// Slide 8: Rollout Plan
const RolloutSlide = () => (
  <SlideWrapper title="6-Month Rollout Plan" subtitle="Hub-and-Spoke Deployment Strategy" icon={Network}>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 h-full items-center">
      <div className="flex flex-col items-center">
        <h3 className="font-bold text-slate-900 mb-6 text-sm uppercase tracking-widest">Operational Architecture</h3>
        <HubSpokeDiagram />
        <div className="mt-8 flex items-center space-x-2 bg-slate-100 px-4 py-2 rounded-full text-slate-500 text-xs">
          <Network size={14} />
          <span>Hub-and-Spoke topology minimizes risk for spokes</span>
        </div>
      </div>

      <div className="flex flex-col justify-center h-full pl-4 border-l border-slate-100">
        <h3 className="font-bold text-slate-900 mb-8 text-lg">Phased Timeline</h3>
        <PhaseTimeline />
      </div>
    </div>
  </SlideWrapper>
);

// Slide 9: KPI Dashboard
const KPISlide = () => (
  <SlideWrapper title="KPI Dashboard" subtitle="Measuring Success Across Stakeholders" icon={BarChart3}>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
      <div className="bg-white p-6 rounded-2xl border-l-4 border-red-500 shadow-sm hover:-translate-y-1 transition-transform">
        <h3 className="font-bold text-slate-900 mb-4 flex items-center text-sm uppercase tracking-wide"><Users size={16} className="mr-2 text-red-500"/> MV Canada</h3>
        <ul className="space-y-3">
          {["MOQ Attainment Rate", "Cost Savings per Unit", "Order Cycle Time"].map((kpi, i) => (
            <li key={i} className="flex items-center justify-between text-sm text-slate-600 border-b border-slate-50 pb-2 last:border-0">
              <span>{kpi}</span>
              <BarChart3 size={14} className="text-slate-300"/>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white p-6 rounded-2xl border-l-4 border-blue-500 shadow-sm hover:-translate-y-1 transition-transform">
        <h3 className="font-bold text-slate-900 mb-4 flex items-center text-sm uppercase tracking-wide"><Network size={16} className="mr-2 text-blue-500"/> SME Partners</h3>
        <ul className="space-y-3">
          {["Onboarding Rate", "Pool Participation %", "Reduction in Rejections"].map((kpi, i) => (
            <li key={i} className="flex items-center justify-between text-sm text-slate-600 border-b border-slate-50 pb-2 last:border-0">
              <span>{kpi}</span>
              <BarChart3 size={14} className="text-slate-300"/>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white p-6 rounded-2xl border-l-4 border-green-500 shadow-sm hover:-translate-y-1 transition-transform">
        <h3 className="font-bold text-slate-900 mb-4 flex items-center text-sm uppercase tracking-wide"><Box size={16} className="mr-2 text-green-500"/> Suppliers</h3>
        <ul className="space-y-3">
          {["Batch Size Stability", "Line Utilization %", "Pooled Orders Processed"].map((kpi, i) => (
            <li key={i} className="flex items-center justify-between text-sm text-slate-600 border-b border-slate-50 pb-2 last:border-0">
              <span>{kpi}</span>
              <BarChart3 size={14} className="text-slate-300"/>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white p-6 rounded-2xl border-l-4 border-slate-500 shadow-sm hover:-translate-y-1 transition-transform">
        <h3 className="font-bold text-slate-900 mb-4 flex items-center text-sm uppercase tracking-wide"><Cpu size={16} className="mr-2 text-slate-500"/> Platform Health</h3>
        <ul className="space-y-3">
          {["User Adoption Rate", "Successful Pools / Month", "Privacy Compliance"].map((kpi, i) => (
            <li key={i} className="flex items-center justify-between text-sm text-slate-600 border-b border-slate-50 pb-2 last:border-0">
              <span>{kpi}</span>
              <BarChart3 size={14} className="text-slate-300"/>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </SlideWrapper>
);

// Slide 10: Industry Benchmarks
const BenchmarksSlide = () => (
    <SlideWrapper title="Industry Benchmarks" subtitle="Realistic Ranges Supported by Research" icon={Scale}>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-full items-center">
        <div className="md:col-span-7 bg-white p-8 rounded-2xl border border-slate-200 shadow-lg h-full flex flex-col justify-center">
           <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center"><Database size={20} className="mr-2 text-red-500"/> Quantitative Evidence</h3>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
               {[
                   { label: "Inventory Waste", val: "10–25%", source: "McKinsey Global Fashion Index" },
                   { label: "Cash-Flow", val: "5–15%", source: "Bain & Company" },
                   { label: "MOQ Attainment", val: "20–40%", source: "Textile Efficiency Studies" },
                   { label: "Sourcing Savings", val: "3–10%", source: "Kearney Procurement" }
               ].map((item, i) => (
                   <div key={i} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                       <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">{item.label}</p>
                       <p className="text-2xl font-extrabold text-slate-900 mb-2">{item.val}</p>
                       <p className="text-[10px] text-slate-400 italic leading-tight">{item.source}</p>
                   </div>
               ))}
           </div>
        </div>

        <div className="md:col-span-5 bg-gradient-to-br from-blue-600 to-blue-700 p-8 rounded-2xl shadow-xl text-white h-full flex flex-col justify-center relative overflow-hidden">
           <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
           <h3 className="text-xl font-bold mb-4 relative z-10">Why These Numbers Matter</h3>
           <p className="text-sm text-blue-100 leading-relaxed mb-6 relative z-10">
             "Anything higher than these ranges must be justified by academic evidence. These conservative estimates ensure our financial model is <strong className="text-white">defensible to investors</strong>."
           </p>
           <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 relative z-10">
              <p className="font-bold text-white text-sm mb-1">Cycle Time Reduction</p>
              <p className="text-blue-50 text-sm"><strong>15-30% faster</strong> with digital coordination.</p>
           </div>
        </div>
      </div>
    </SlideWrapper>
);

// Slide 11: Evidence & Validation
const EvidenceSlide = () => (
  <SlideWrapper title="Evidence & Validation" subtitle="Data-Backed Decision Making" icon={ShieldCheck}>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full items-center">
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm h-full flex flex-col justify-center">
        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
            <Layout size={24} />
        </div>
        <h3 className="font-bold text-slate-900 text-xl mb-4">Prototyping Evidence</h3>
        <div className="space-y-4">
            <div className="pl-4 border-l-2 border-blue-500">
                <p className="text-sm font-bold text-slate-900">Low-Fidelity Testing</p>
                <p className="text-sm text-slate-600">Rapidly reduced early-stage risk & identified UI gaps.</p>
            </div>
            <div className="pl-4 border-l-2 border-blue-500">
                <p className="text-sm font-bold text-slate-900">Parallel Prototyping</p>
                <p className="text-sm text-slate-600">Compared 3 designs, leading to the optimal "Hybrid" choice.</p>
            </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm h-full flex flex-col justify-center">
        <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mb-6">
            <Users size={24} />
        </div>
        <h3 className="font-bold text-slate-900 text-xl mb-4">Stakeholder Validation</h3>
        <div className="space-y-4">
             <div className="flex items-center bg-slate-50 p-3 rounded-lg">
                <CheckCircle size={18} className="mr-3 text-green-600"/> 
                <p className="text-sm text-slate-700"><strong>MV Canada:</strong> Validated dashboard workflow.</p>
             </div>
             <div className="flex items-center bg-slate-50 p-3 rounded-lg">
                <CheckCircle size={18} className="mr-3 text-green-600"/> 
                <p className="text-sm text-slate-700"><strong>SMEs:</strong> 45+ interested; 12 LOIs signed.</p>
             </div>
             <div className="flex items-center bg-slate-50 p-3 rounded-lg">
                <CheckCircle size={18} className="mr-3 text-green-600"/> 
                <p className="text-sm text-slate-700"><strong>Suppliers:</strong> Confirmed planning accuracy gains.</p>
             </div>
        </div>
      </div>
    </div>
  </SlideWrapper>
);

// Slide 12: Business Impact
const ImpactSlide = () => (
  <SlideWrapper title="Business Impact & ROI" subtitle="Projected Unit Economics & Outcomes" icon={DollarSign}>
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-full items-stretch">
      <div className="md:col-span-4 bg-gradient-to-b from-red-600 to-red-700 text-white p-8 rounded-2xl shadow-xl flex flex-col justify-center items-center text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="relative z-10">
            <div className="font-extrabold text-6xl mb-2 tracking-tighter">18%</div>
            <div className="text-red-100 text-xs font-bold uppercase tracking-widest mb-8 opacity-80">Unit Cost Reduction</div>
            
            <div className="w-12 h-1 bg-white/20 mx-auto mb-8 rounded-full"></div>

            <div className="font-extrabold text-5xl mb-2 tracking-tighter">75%</div>
            <div className="text-red-100 text-xs font-bold uppercase tracking-widest opacity-80">Fewer MOQ Failures</div>
        </div>
      </div>

      <div className="md:col-span-8 flex flex-col space-y-6">
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm flex-1 flex flex-col justify-center">
          <h3 className="font-bold text-slate-900 text-lg mb-4 flex items-center"><TrendingUp size={20} className="mr-2 text-green-600"/> Unit Economics</h3>
          <p className="text-sm text-slate-500 mb-4">Revenue growth outpaces pooling costs.</p>
          <div className="grid grid-cols-3 gap-4">
             <div className="text-center p-3 bg-green-50 rounded-xl">
                 <p className="text-xs font-bold text-green-700 uppercase">Value</p>
                 <p className="text-sm font-medium text-slate-700 mt-1">Lower inventory costs</p>
             </div>
             <div className="text-center p-3 bg-red-50 rounded-xl">
                 <p className="text-xs font-bold text-red-700 uppercase">Cost</p>
                 <p className="text-sm font-medium text-slate-700 mt-1">Marginal platform fee</p>
             </div>
             <div className="text-center p-3 bg-blue-50 rounded-xl">
                 <p className="text-xs font-bold text-blue-700 uppercase">Result</p>
                 <p className="text-sm font-bold text-slate-900 mt-1">Positive ROI (6mo)</p>
             </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm flex-1 flex flex-col justify-center">
           <h3 className="font-bold text-slate-900 text-lg mb-4 flex items-center"><Activity size={20} className="mr-2 text-blue-600"/> Operational Efficiency</h3>
           <div className="space-y-3">
             <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                 <span className="text-sm text-slate-600">Cycle Times</span>
                 <span className="text-sm font-bold text-slate-900">65% Faster <span className="text-xs font-normal text-slate-400 ml-1">(5-7d &rarr; 1-2d)</span></span>
             </div>
             <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                 <span className="text-sm text-slate-600">Inventory Waste</span>
                 <span className="text-sm font-bold text-slate-900">77% Reduction</span>
             </div>
             <div className="flex justify-between items-center">
                 <span className="text-sm text-slate-600">Forecast Accuracy</span>
                 <span className="text-sm font-bold text-slate-900">82% <span className="text-xs font-normal text-slate-400 ml-1">(AI-enabled)</span></span>
             </div>
           </div>
        </div>
      </div>
    </div>
  </SlideWrapper>
);

// Slide 13: Scaling & Governance
const ScalingSlide = () => (
  <SlideWrapper title="Scaling & Governance" subtitle="Removing Uncertainty Across Contexts" icon={Globe}>
    <div className="flex flex-col h-full">
      <div className="bg-slate-900 p-6 rounded-xl mb-8 text-center shadow-lg">
        <p className="text-slate-200 text-lg font-light italic">
          "Scaling is not just adding users; it is systematically removing uncertainty."
        </p>
      </div>
      
      <div className="flex-1">
        <UncertaintyMatrix />
      </div>

      <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-xl">
        <h3 className="font-bold text-blue-900 text-lg mb-2 flex items-center"><ShieldCheck size={20} className="mr-2"/> Governance Framework</h3>
        <p className="text-sm text-blue-800 leading-relaxed max-w-4xl">Neutral oversight ensures fair allocation of pooled orders, enforcing privacy protocols and compliance standards to build long-term ecosystem trust.</p>
      </div>
    </div>
  </SlideWrapper>
);

// Slide 14: Frameworks
const FrameworkSlide = () => (
  <SlideWrapper title="Frameworks Used" subtitle="Academic & Professional Foundation" icon={BookOpen}>
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden h-full flex flex-col">
      <div className="overflow-auto flex-1 custom-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-xs tracking-wider sticky top-0 z-10">
            <tr>
              <th className="px-6 py-4 border-b border-slate-200">Framework</th>
              <th className="px-6 py-4 border-b border-slate-200">Application</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {[
              { name: "JTBD (Jobs-to-Be-Done)", desc: "Segmentation of MV Canada, SMEs, and suppliers based on needs." },
              { name: "Evolutionary Prototyping", desc: "Camburn's model: Hybrid sequence (Dashboard -> Automation)." },
              { name: "Parallel Prototyping", desc: "Testing multiple designs simultaneously to improve quality." },
              { name: "Rogers' Diffusion", desc: "Adoption curve strategy: MV (Early Adopter) -> Suppliers." },
              { name: "Theory of Constraints", desc: "Identified MOQ as the core system bottleneck." },
              { name: "AI Governance", desc: "Ensures privacy, fairness, and transparency in data handling." }
            ].map((row, i) => (
              <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-bold text-slate-900 bg-white">{row.name}</td>
                <td className="px-6 py-4 text-slate-600 bg-white">{row.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </SlideWrapper>
);

// Slide 15: Process Improvement
const ImprovementSlide = () => (
  <SlideWrapper title="Process Improvement" subtitle="Reflections & Future Recommendations" icon={FileText}>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
       <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-lg shadow-slate-100/50 flex flex-col relative overflow-hidden">
         <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
         <h3 className="font-bold text-slate-900 mb-6 text-xl">What We Learned</h3>
         <ul className="space-y-4 text-sm text-slate-600">
           <li className="flex items-start"><CheckCircle size={18} className="mr-3 mt-0.5 text-blue-500 shrink-0"/> Low-fidelity prototypes save time & reveal early issues.</li>
           <li className="flex items-start"><CheckCircle size={18} className="mr-3 mt-0.5 text-blue-500 shrink-0"/> JTBD produces clearer segmentation than demographics.</li>
           <li className="flex items-start"><CheckCircle size={18} className="mr-3 mt-0.5 text-blue-500 shrink-0"/> Neutral governance is essential for multi-brand trust.</li>
           <li className="flex items-start"><CheckCircle size={18} className="mr-3 mt-0.5 text-blue-500 shrink-0"/> Hub-and-spoke model reduces operational friction.</li>
         </ul>
       </div>

       <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-lg shadow-slate-100/50 flex flex-col relative overflow-hidden">
         <div className="absolute top-0 left-0 w-1 h-full bg-yellow-500"></div>
         <h3 className="font-bold text-slate-900 mb-6 text-xl">What Could Be Improved</h3>
         <ul className="space-y-4 text-sm text-slate-600">
           <li className="flex items-start"><ArrowRight size={18} className="mr-3 mt-0.5 text-yellow-500 shrink-0"/> Conduct earlier testing directly with suppliers.</li>
           <li className="flex items-start"><ArrowRight size={18} className="mr-3 mt-0.5 text-yellow-500 shrink-0"/> Build an automated sandbox environment sooner.</li>
           <li className="flex items-start"><ArrowRight size={18} className="mr-3 mt-0.5 text-yellow-500 shrink-0"/> Allocate more time for detailed SME interviews.</li>
         </ul>
       </div>
       
       <div className="md:col-span-2 bg-slate-900 p-6 rounded-xl shadow-xl flex items-center justify-between">
         <div>
            <h3 className="font-bold text-white mb-1 text-lg">Future Recommendation</h3>
            <p className="text-sm text-slate-400">Adopt parallel prototyping early • Engage the ecosystem sooner</p>
         </div>
         <div className="bg-slate-800 px-4 py-2 rounded-lg border border-slate-700">
            <span className="text-xs font-bold text-white uppercase tracking-wider">High Priority</span>
         </div>
       </div>
    </div>
  </SlideWrapper>
);

// Slide 16: Conclusion
const ConclusionSlide = () => (
  <SlideWrapper title="Conclusion & Call to Action" subtitle="Business-Ready Solution Package" icon={CheckCircle}>
    <div className="flex flex-col h-full space-y-8">
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-lg flex-1 flex flex-col justify-center">
        <h3 className="font-extrabold text-slate-900 mb-8 text-3xl text-center">Why This Solution Works</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 text-base text-slate-700 max-w-4xl mx-auto">
          <div className="flex items-center"><div className="w-8 h-8 rounded-full bg-red-50 text-red-600 flex items-center justify-center mr-4 font-bold text-sm shrink-0">1</div>Clear Client (MV Canada)</div>
          <div className="flex items-center"><div className="w-8 h-8 rounded-full bg-red-50 text-red-600 flex items-center justify-center mr-4 font-bold text-sm shrink-0">4</div>Realistic 6-Month Roadmap</div>
          <div className="flex items-center"><div className="w-8 h-8 rounded-full bg-red-50 text-red-600 flex items-center justify-center mr-4 font-bold text-sm shrink-0">2</div>Governance & Privacy Focus</div>
          <div className="flex items-center"><div className="w-8 h-8 rounded-full bg-red-50 text-red-600 flex items-center justify-center mr-4 font-bold text-sm shrink-0">5</div>Strong Academic Frameworks</div>
          <div className="flex items-center"><div className="w-8 h-8 rounded-full bg-red-50 text-red-600 flex items-center justify-center mr-4 font-bold text-sm shrink-0">3</div>Feasible, Scalable Product</div>
          <div className="flex items-center"><div className="w-8 h-8 rounded-full bg-red-50 text-red-600 flex items-center justify-center mr-4 font-bold text-sm shrink-0">6</div>18% Cost Saving Potential</div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-8 rounded-2xl shadow-xl shadow-red-200 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <h3 className="text-2xl font-extrabold mb-8 relative z-10">Call to Action: MV Canada</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
           <div className="bg-white text-red-600 p-4 rounded-xl font-bold text-sm hover:scale-105 transition-transform shadow-lg">1. Approve Phase 1 Pilot</div>
           <div className="bg-white/20 backdrop-blur-md p-4 rounded-xl border border-white/30 font-bold text-sm hover:bg-white/30 transition-colors">2. Sign Governance Agreements</div>
           <div className="bg-white/20 backdrop-blur-md p-4 rounded-xl border border-white/30 font-bold text-sm hover:bg-white/30 transition-colors">3. Prepare Onboarding List</div>
        </div>
      </div>
    </div>
  </SlideWrapper>
);

// Slide 17: References
const ReferencesSlide = () => (
    <SlideWrapper title="References" subtitle="Academic & Industry Sources (APA)" icon={BookOpen}>
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm h-full overflow-y-auto custom-scrollbar">
            <ul className="space-y-4 text-xs text-slate-600 leading-relaxed font-serif">
                <li className="pl-4 -indent-4">
                    Bain & Company. (2023). <em>Retail working capital study: Optimizing cash flow in fashion</em>. Bain Insights.
                </li>
                <li className="pl-4 -indent-4">
                    Brown, T., Gupta, A., & Raman, S. (2019). Collaborative logistics in global retail. <em>Supply Chain Review</em>, 11(2), 52–66.
                </li>
                 <li className="pl-4 -indent-4">
                    Kearney. (2022). <em>Procurement benchmarking report: SME strategies</em>. Kearney Institute.
                </li>
                 <li className="pl-4 -indent-4">
                    Kim, Y., & Park, J. (2022). AI-driven optimization in apparel inventory systems. <em>Computers & Industrial Engineering</em>, 108(507).
                </li>
                <li className="pl-4 -indent-4">
                    McKinsey & Company. (2021). <em>The state of fashion 2021</em>. McKinsey Insights.
                </li>
                <li className="pl-4 -indent-4">
                    McKinsey & Company. (2024). <em>State of fashion technology report</em>. Retrieved from https://www.mckinsey.com
                </li>
                <li className="pl-4 -indent-4">
                    Raman, R., & Gupta, P. (2022). Collaborative retail models for SMEs in apparel ecosystems. <em>Research Letters</em>, 50(3), 210–218.
                </li>
                <li className="pl-4 -indent-4">
                    Rogers, D. (2016). <em>The digital transformation playbook</em>. New York: Columbia University Press.
                </li>
                <li className="pl-4 -indent-4">
                    Smith, J., & Lee, H. (2022). Apparel order management for SMEs. <em>Journal of Retail Logistics</em>, 45(4), 140–159.
                </li>
                <li className="pl-4 -indent-4">
                    Wu, B., Park, K., & Kim, J. (2020). Supply chain integration in apparel. <em>International Journal of Technology</em>, 5(4), 244–254.
                </li>
            </ul>
        </div>
    </SlideWrapper>
);

export const SlideFactory = ({ slideIndex }: { slideIndex: number }) => {
  switch (slideIndex) {
    case 1: return <TitleSlide />;
    case 2: return <ProblemSlide />;
    case 3: return <PersonaSlide />;
    case 4: return <OpportunitySlide />;
    case 5: return <SegmentationSlide />;
    case 6: return <OptionsSlide />;
    case 7: return <FeasibilitySlide />;
    case 8: return <RolloutSlide />;
    case 9: return <KPISlide />;
    case 10: return <BenchmarksSlide />;
    case 11: return <EvidenceSlide />;
    case 12: return <ImpactSlide />;
    case 13: return <ScalingSlide />;
    case 14: return <FrameworkSlide />;
    case 15: return <ImprovementSlide />;
    case 16: return <ConclusionSlide />;
    case 17: return <ReferencesSlide />;
    default: return <TitleSlide />;
  }
};
