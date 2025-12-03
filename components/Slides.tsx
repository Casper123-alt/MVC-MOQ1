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
  Scale
} from 'lucide-react';
import { 
  PrototypeComparisonChart, 
  PhaseTimeline, 
  UncertaintyMatrix, 
  HubSpokeDiagram 
} from './Visuals';

export const TOTAL_SLIDES = 17;

const SlideWrapper = ({ title, subtitle, children, icon: Icon }: any) => (
  <div className="h-full w-full flex flex-col p-12 animate-in fade-in duration-500">
    <div className="mb-8 border-b-2 border-gray-100 pb-6 shrink-0">
      <div className="flex items-center space-x-6 mb-3">
        {Icon && <Icon className="text-red-600" size={32} />}
        <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">{title}</h1>
      </div>
      {subtitle && <h2 className="text-3xl text-gray-500 font-medium ml-20">{subtitle}</h2>}
    </div>
    <div className="flex-1 min-h-0 overflow-y-auto pr-4 custom-scrollbar flex flex-col justify-center">
      {children}
    </div>
  </div>
);

// Slide 1: Title
const TitleSlide = () => (
  <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-gradient-to-br from-white to-gray-50 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-96 h-96 bg-red-50 rounded-full blur-3xl -z-10 opacity-60"></div>
    <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl -z-10 opacity-60"></div>

    <div className="mb-8 p-6 bg-red-600 text-white rounded-3xl shadow-2xl">
      <Box size={80} />
    </div>
    <div className="inline-block px-8 py-3 bg-gray-100 text-gray-600 font-bold text-base uppercase tracking-widest rounded-full mb-6 shadow-sm">
      Deployment Package
    </div>
    <h1 className="text-6xl md:text-8xl font-extrabold text-gray-900 mb-6 tracking-tight max-w-6xl leading-tight">
      Digital Order Pooling Platform
    </h1>
    <h2 className="text-3xl text-gray-500 font-light mb-12 max-w-4xl mx-auto">
      Strategic Deployment for MV Canada & SME Ecosystem
    </h2>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left max-w-5xl w-full bg-white p-10 rounded-2xl border border-gray-100 shadow-lg">
      <div>
        <p className="text-base font-bold text-gray-400 uppercase tracking-wider mb-4">Group Members</p>
        <ul className="text-xl font-semibold text-gray-800 space-y-2">
            <li>• Buddhika Madhuwanthi S., R.M.</li>
            <li>• Christabel Awuah-Gyasi</li>
            <li>• Rouf Chowdhury</li>
        </ul>
      </div>
      <div>
        <p className="text-base font-bold text-gray-400 uppercase tracking-wider mb-4">Objective</p>
        <p className="text-xl font-bold text-gray-800 leading-snug">Reduce overstock & improve supplier coordination via MOQ pooling.</p>
      </div>
    </div>
  </div>
);

// Slide 2: Problem Statement
const ProblemSlide = () => (
  <SlideWrapper title="Problem Statement" subtitle="The Supplier MOQ Constraint (Theory of Constraints)" icon={Target}>
    <div className="space-y-10 h-full flex flex-col justify-center">
      <div className="bg-red-50 p-10 rounded-3xl border-l-8 border-red-600 shadow-sm">
        <p className="text-red-900 text-4xl font-medium leading-relaxed">
          "MV Canada and similar SMEs cannot meet Supplier Minimum Order Quantity (MOQ) requirements (2,500–10,000 units), creating a <strong>systemic supply-chain bottleneck</strong>."
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-xl hover:-translate-y-2 transition-transform">
          <h4 className="font-bold text-gray-900 text-2xl mb-6 flex items-center"><TrendingUp size={32} className="mr-3 text-red-500"/> 1. Over-Ordering</h4>
          <p className="text-xl text-gray-600 mb-6">Purchasing excess units to hit MOQ.</p>
          <ul className="text-lg text-gray-500 list-disc list-inside space-y-3">
             <li>High inventory holding costs</li>
             <li>Margin erosion (Clearance)</li>
             <li>Severe cash flow strain</li>
          </ul>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-xl hover:-translate-y-2 transition-transform">
          <h4 className="font-bold text-gray-900 text-2xl mb-6 flex items-center"><ShieldCheck size={32} className="mr-3 text-red-500"/> 2. Order Rejection</h4>
          <p className="text-xl text-gray-600 mb-6">Suppliers reject sub-MOQ orders.</p>
          <ul className="text-lg text-gray-500 list-disc list-inside space-y-3">
             <li>Unpredictable production</li>
             <li>Missed seasonal windows</li>
             <li>Stockouts & lost sales</li>
          </ul>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-xl hover:-translate-y-2 transition-transform">
          <h4 className="font-bold text-gray-900 text-2xl mb-6 flex items-center"><Network size={32} className="mr-3 text-red-500"/> 3. Fragmentation</h4>
          <p className="text-xl text-gray-600 mb-6">Isolated micro-orders from SMEs.</p>
          <ul className="text-lg text-gray-500 list-disc list-inside space-y-3">
             <li>Inefficient scheduling</li>
             <li>Zero bargaining power</li>
             <li>Repeated negotiations</li>
          </ul>
        </div>
      </div>
      <p className="text-gray-400 text-sm italic text-center mt-4">Source: Brown et al. (2019); McKinsey & Company (2021).</p>
    </div>
  </SlideWrapper>
);

// Slide 3: Client Persona
const PersonaSlide = () => (
  <SlideWrapper title="Client Persona: MV Canada" subtitle="Jobs-to-Be-Done (JTBD) & Buying Roles" icon={Users}>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 h-full items-center">
      <div className="bg-white p-10 rounded-3xl border border-gray-200 shadow-xl">
          <div className="flex items-center mb-10">
            <div className="w-20 h-20 bg-red-100 rounded-2xl flex items-center justify-center text-red-600 font-extrabold text-3xl mr-8">MV</div>
            <div>
              <h3 className="text-4xl font-bold text-gray-900">MV Canada</h3>
              <p className="text-xl text-gray-500 uppercase tracking-wide font-medium mt-2">Mid-sized Apparel Brand</p>
            </div>
          </div>
          
          <div className="space-y-8">
             <div className="bg-gray-50 p-6 rounded-2xl border-l-8 border-gray-800">
               <h4 className="font-bold text-gray-900 text-2xl flex items-center mb-3"><Briefcase size={28} className="mr-3"/> Economic Buyer</h4>
               <p className="text-xl text-gray-700 leading-relaxed"><strong>VP of Operations / CFO:</strong> Approves budget based on ROI and risk reduction.</p>
             </div>
             <div className="bg-gray-50 p-6 rounded-2xl border-l-8 border-gray-400">
               <h4 className="font-bold text-gray-900 text-2xl flex items-center mb-3"><Users size={28} className="mr-3"/> End Users</h4>
               <p className="text-xl text-gray-700 leading-relaxed"><strong>Procurement Managers:</strong> Use the dashboard daily for ordering.</p>
             </div>
          </div>
      </div>

      <div className="space-y-8">
        <div className="bg-blue-50 p-8 rounded-3xl border-l-8 border-blue-600 shadow-sm">
           <h4 className="font-bold text-blue-900 text-2xl mb-3">Functional Jobs</h4>
           <p className="text-xl text-blue-800 italic leading-relaxed">"Help me meet MOQ without financial overcommitment. Consolidate orders efficiently."</p>
        </div>
        <div className="bg-purple-50 p-8 rounded-3xl border-l-8 border-purple-600 shadow-sm">
           <h4 className="font-bold text-purple-900 text-2xl mb-3">Emotional Jobs</h4>
           <p className="text-xl text-purple-800 italic leading-relaxed">"Give me confidence in my production schedule. Reduce stress of rejection."</p>
        </div>
        <div className="bg-green-50 p-8 rounded-3xl border-l-8 border-green-600 shadow-sm">
           <h4 className="font-bold text-green-900 text-2xl mb-3">Social Jobs</h4>
           <p className="text-xl text-green-800 italic leading-relaxed">"Help me appear reliable and predictable to suppliers and partners."</p>
        </div>
      </div>
    </div>
  </SlideWrapper>
);

// Slide 4: Opportunity
const OpportunitySlide = () => (
  <SlideWrapper title="The Opportunity" subtitle="A Neutral, Secure Digital Pooling Platform" icon={Lightbulb}>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 h-full items-stretch">
      <div className="bg-white p-10 rounded-3xl border border-gray-200 shadow-lg flex flex-col hover:-translate-y-2 transition-transform duration-300">
        <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-8 font-extrabold text-3xl">1</div>
        <h3 className="font-bold text-gray-900 text-3xl mb-6">For MV Canada</h3>
        <div className="flex-1 text-xl text-gray-600 space-y-4">
          <p>• Increase MOQ attainment</p>
          <p>• Reduce overstock risk</p>
          <p>• Improve supplier trust</p>
        </div>
      </div>

      <div className="bg-white p-10 rounded-3xl border border-gray-200 shadow-lg flex flex-col hover:-translate-y-2 transition-transform duration-300">
        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-8 font-extrabold text-3xl">2</div>
        <h3 className="font-bold text-gray-900 text-3xl mb-6">For SMEs (Spokes)</h3>
        <div className="flex-1 text-xl text-gray-600 space-y-4">
          <p>• Safe collaboration (Privacy)</p>
          <p>• Reduced per-unit cost</p>
          <p>• Access to larger factories</p>
        </div>
      </div>

      <div className="bg-white p-10 rounded-3xl border border-gray-200 shadow-lg flex flex-col hover:-translate-y-2 transition-transform duration-300">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8 font-extrabold text-3xl">3</div>
        <h3 className="font-bold text-gray-900 text-3xl mb-6">For Suppliers</h3>
        <div className="flex-1 text-xl text-gray-600 space-y-4">
          <p>• Stable, large batch sizes</p>
          <p>• Reduced micro-order chaos</p>
          <p>• Predictable capacity planning</p>
        </div>
      </div>
    </div>
    <div className="mt-10 text-center text-gray-500 text-2xl font-medium italic">
      "The market is unserved. No platform currently allows privacy-protected order pooling for apparel SMEs."
    </div>
    <p className="text-gray-400 text-sm italic text-center mt-6">Source: Rogers (2016); Kim & Park (2022).</p>
  </SlideWrapper>
);

// Slide 5: Market Segmentation
const SegmentationSlide = () => (
  <SlideWrapper title="Market Segmentation" subtitle="JTBD Segmentation Framework" icon={Users}>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 h-full">
      <div className="bg-red-50 p-10 rounded-3xl border border-red-200 shadow-sm flex flex-col justify-center">
        <div className="text-base font-bold text-red-600 uppercase mb-3 tracking-wider">Segment 1</div>
        <h3 className="font-extrabold text-gray-900 text-4xl mb-4">MOQ Risk Reducers</h3>
        <p className="text-2xl font-bold text-gray-800">Client: MV Canada</p>
        <p className="text-xl text-gray-600 mt-3 leading-relaxed"><strong>Job:</strong> Reduce financial exposure from forced over-ordering.</p>
      </div>

      <div className="bg-green-50 p-10 rounded-3xl border border-green-200 shadow-sm flex flex-col justify-center">
        <div className="text-base font-bold text-green-600 uppercase mb-3 tracking-wider">Segment 2</div>
        <h3 className="font-extrabold text-gray-900 text-4xl mb-4">Capacity Stabilizers</h3>
        <p className="text-2xl font-bold text-gray-800">Client: Suppliers</p>
        <p className="text-xl text-gray-600 mt-3 leading-relaxed"><strong>Job:</strong> Ensure consistent batch volumes to stabilize production lines.</p>
      </div>

      <div className="bg-blue-50 p-10 rounded-3xl border border-blue-200 shadow-sm flex flex-col justify-center">
        <div className="text-base font-bold text-blue-600 uppercase mb-3 tracking-wider">Segment 3</div>
        <h3 className="font-extrabold text-gray-900 text-4xl mb-4">Privacy Collaborators</h3>
        <p className="text-2xl font-bold text-gray-800">Client: Partner SMEs</p>
        <p className="text-xl text-gray-600 mt-3 leading-relaxed"><strong>Job:</strong> Collaborate safely without exposing sensitive demand data.</p>
      </div>

      <div className="bg-gray-100 p-10 rounded-3xl border border-gray-300 shadow-sm flex flex-col justify-center">
        <div className="text-base font-bold text-gray-600 uppercase mb-3 tracking-wider">Segment 4</div>
        <h3 className="font-extrabold text-gray-900 text-4xl mb-4">Order Consolidators</h3>
        <p className="text-2xl font-bold text-gray-800">Client: Ecosystem</p>
        <p className="text-xl text-gray-600 mt-3 leading-relaxed"><strong>Job:</strong> Combine smaller orders into single supplier-ready batches.</p>
      </div>
    </div>
  </SlideWrapper>
);

// Slide 6: Deployment Options
const OptionsSlide = () => (
  <SlideWrapper title="Strategic Deployment Options" subtitle="Evaluating Pathways to Scale" icon={Layout}>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center h-full">
      <div className="h-full flex flex-col justify-center">
         <h3 className="font-bold text-gray-900 mb-8 text-center text-3xl">Prototype Comparison Radar</h3>
         <PrototypeComparisonChart />
         <div className="mt-10 text-center">
           <span className="inline-block bg-red-600 text-white px-8 py-3 rounded-full text-xl font-bold shadow-md">Winner: Prototype C (Hybrid)</span>
         </div>
      </div>

      <div className="space-y-8 text-lg">
        <div className="border-2 border-gray-200 rounded-3xl p-8 hover:bg-gray-50 transition-colors">
          <div className="flex justify-between font-bold text-gray-900 mb-3 text-2xl">
            <span>Prototype A: Dashboard</span>
            <span className="text-gray-400">Low Cost / Fast</span>
          </div>
          <p className="text-gray-600 leading-relaxed">Quick to launch, but relies on manual entry. Good for pilot, hard to scale.</p>
        </div>

        <div className="border-2 border-gray-200 rounded-3xl p-8 hover:bg-gray-50 transition-colors">
          <div className="flex justify-between font-bold text-gray-900 mb-3 text-2xl">
            <span>Prototype B: Automation</span>
            <span className="text-gray-400">High Cost / Slow</span>
          </div>
          <p className="text-gray-600 leading-relaxed">Full integration. High scalability, but expensive and slow to implement.</p>
        </div>

        <div className="border-4 border-red-500 bg-red-50 rounded-3xl p-8 relative shadow-xl transform scale-105">
          <div className="absolute -top-5 -right-5 bg-red-600 text-white text-base font-bold px-6 py-2 rounded-full shadow-md">CHOSEN PATH</div>
          <div className="flex justify-between font-bold text-red-900 mb-3 text-2xl">
            <span>Prototype C: Hybrid / Phased</span>
            <span className="text-red-700">Balanced</span>
          </div>
          <p className="text-red-800 font-medium leading-relaxed">Starts with Dashboard (Pilot), moves to Automation (Scale). Ensures early value with long-term viability.</p>
        </div>
      </div>
    </div>
  </SlideWrapper>
);

// Slide 7: Prototype & Feasibility
const FeasibilitySlide = () => (
  <SlideWrapper title="Prototype & Feasibility" subtitle="Reducing Risk with Data Integration" icon={ShieldCheck}>
     <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 h-full">
        <div className="bg-white p-10 rounded-3xl border border-gray-200 shadow-xl flex flex-col justify-center">
           <h3 className="font-bold text-gray-900 text-3xl mb-6">The Solution: Hybrid Pooling Dashboard</h3>
           <p className="text-xl text-gray-600 mb-8 leading-relaxed">
             A secure web-based dashboard where MV Canada acts as the "Hub". SMEs submit orders (Spokes), and the system aggregates them to check against supplier MOQs.
           </p>
           <ul className="space-y-6 text-xl text-gray-700">
             <li className="flex items-center"><CheckCircle size={32} className="mr-4 text-green-500"/> Real-time pool progress tracking</li>
             <li className="flex items-center"><CheckCircle size={32} className="mr-4 text-green-500"/> Data firewalls (SMEs don't see each other)</li>
             <li className="flex items-center"><CheckCircle size={32} className="mr-4 text-green-500"/> Automated alerts when MOQ is met</li>
           </ul>
        </div>

        <div className="bg-green-50 p-10 rounded-3xl border-l-8 border-green-600 shadow-md flex flex-col justify-center">
           <h3 className="font-bold text-green-900 text-3xl mb-6">Risk Update: Data Integration</h3>
           <div className="space-y-6">
              <div>
                <p className="font-bold text-green-800 uppercase text-base tracking-wide">Previous Risk</p>
                <p className="text-xl text-green-900 leading-relaxed">Unclear dashboard integration for real-time quantity pooling.</p>
              </div>
              <div className="w-full h-px bg-green-200 my-4"></div>
              <div>
                 <p className="font-bold text-green-800 uppercase text-base tracking-wide">Evidence & Validation</p>
                 <ul className="list-disc list-inside text-xl text-green-900 mt-4 leading-relaxed space-y-2">
                   <li><strong>Supplier Confirmed:</strong> Ready to adopt automation if syncs with planning.</li>
                   <li><strong>Buyer (MV Canada):</strong> Supports shared visibility dashboards.</li>
                 </ul>
              </div>
              <div className="w-full h-px bg-green-200 my-4"></div>
              <div>
                 <p className="font-bold text-green-800 uppercase text-base tracking-wide">Outcome</p>
                 <p className="text-2xl font-bold text-green-900">Feasibility Validated.</p>
              </div>
           </div>
        </div>
     </div>
  </SlideWrapper>
);

// Slide 8: Rollout Plan
const RolloutSlide = () => (
  <SlideWrapper title="6-Month Rollout Plan" subtitle="Hub-and-Spoke Deployment Strategy" icon={Network}>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 h-full items-center">
      <div>
        <h3 className="font-bold text-gray-900 mb-10 text-center text-3xl">Operational Architecture</h3>
        <HubSpokeDiagram />
        <p className="text-center text-gray-500 mt-6 italic text-xl">MV Canada anchors the network, reducing risk for spokes.</p>
      </div>

      <div className="flex flex-col justify-center h-full">
        <h3 className="font-bold text-gray-900 mb-8 text-3xl">Phased Timeline</h3>
        <PhaseTimeline />
      </div>
    </div>
  </SlideWrapper>
);

// Slide 9: KPI Dashboard
const KPISlide = () => (
  <SlideWrapper title="KPI Dashboard" subtitle="Measuring Success Across Stakeholders" icon={BarChart3}>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 h-full">
      <div className="bg-red-50 p-10 rounded-3xl border-t-8 border-red-500 shadow-md hover:shadow-xl transition-all">
        <h3 className="font-bold text-red-900 mb-6 flex items-center text-3xl"><Users size={36} className="mr-4"/> MV Canada</h3>
        <ul className="space-y-5">
          {[
            "MOQ Attainment Rate",
            "Cost Savings per Unit",
            "Order Cycle Time"
          ].map((kpi, i) => (
            <li key={i} className="flex items-center text-xl text-red-800 font-medium">
              <div className="w-4 h-4 bg-red-500 rounded-full mr-5"></div>
              {kpi}
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-blue-50 p-10 rounded-3xl border-t-8 border-blue-500 shadow-md hover:shadow-xl transition-all">
        <h3 className="font-bold text-blue-900 mb-6 flex items-center text-3xl"><Network size={36} className="mr-4"/> SME Partners</h3>
        <ul className="space-y-5">
          {[
            "Onboarding Rate",
            "Pool Participation %",
            "Reduction in Rejections"
          ].map((kpi, i) => (
            <li key={i} className="flex items-center text-xl text-blue-800 font-medium">
              <div className="w-4 h-4 bg-blue-500 rounded-full mr-5"></div>
              {kpi}
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-green-50 p-10 rounded-3xl border-t-8 border-green-500 shadow-md hover:shadow-xl transition-all">
        <h3 className="font-bold text-green-900 mb-6 flex items-center text-3xl"><Box size={36} className="mr-4"/> Suppliers</h3>
        <ul className="space-y-5">
          {[
            "Batch Size Stability",
            "Line Utilization %",
            "Pooled Orders Processed"
          ].map((kpi, i) => (
            <li key={i} className="flex items-center text-xl text-green-800 font-medium">
              <div className="w-4 h-4 bg-green-500 rounded-full mr-5"></div>
              {kpi}
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-gray-50 p-10 rounded-3xl border-t-8 border-gray-500 shadow-md hover:shadow-xl transition-all">
        <h3 className="font-bold text-gray-900 mb-6 flex items-center text-3xl"><Cpu size={36} className="mr-4"/> Platform Health</h3>
        <ul className="space-y-5">
          {[
            "User Adoption Rate",
            "Successful Pools / Month",
            "Privacy Compliance (0 Breaches)"
          ].map((kpi, i) => (
            <li key={i} className="flex items-center text-xl text-gray-700 font-medium">
              <div className="w-4 h-4 bg-gray-500 rounded-full mr-5"></div>
              {kpi}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </SlideWrapper>
);

// Slide 10: Industry Benchmarks (NEW EVIDENCE SLIDE)
const BenchmarksSlide = () => (
    <SlideWrapper title="Industry Benchmarks & Evidence" subtitle="Realistic Ranges Supported by Research" icon={Scale}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 h-full items-center">
        <div className="bg-white p-10 rounded-3xl border border-gray-200 shadow-lg h-full flex flex-col justify-center">
           <h3 className="text-3xl font-extrabold text-gray-900 mb-8 border-b pb-4">Quantitative Evidence</h3>
           
           <div className="space-y-8">
               <div>
                   <div className="flex justify-between items-end mb-2">
                       <span className="text-xl font-bold text-gray-700">Inventory Waste Reduction</span>
                       <span className="text-2xl font-extrabold text-green-600">10–25%</span>
                   </div>
                   <p className="text-gray-500 italic">Source: McKinsey Global Fashion Index</p>
               </div>

               <div>
                   <div className="flex justify-between items-end mb-2">
                       <span className="text-xl font-bold text-gray-700">Cash-Flow Improvement</span>
                       <span className="text-2xl font-extrabold text-green-600">5–15%</span>
                   </div>
                   <p className="text-gray-500 italic">Source: Bain & Company Retail Working Capital Study</p>
               </div>

               <div>
                   <div className="flex justify-between items-end mb-2">
                       <span className="text-xl font-bold text-gray-700">MOQ Attainment</span>
                       <span className="text-2xl font-extrabold text-green-600">20–40%</span>
                   </div>
                   <p className="text-gray-500 italic">Source: Textile Efficiency Studies (Pooling impact)</p>
               </div>
               
               <div>
                   <div className="flex justify-between items-end mb-2">
                       <span className="text-xl font-bold text-gray-700">Sourcing Cost Savings</span>
                       <span className="text-2xl font-extrabold text-green-600">3–10%</span>
                   </div>
                   <p className="text-gray-500 italic">Source: Kearney Procurement Benchmarking</p>
               </div>
           </div>
        </div>

        <div className="bg-blue-50 p-10 rounded-3xl border-l-8 border-blue-600 shadow-md h-full flex flex-col justify-center">
           <h3 className="text-3xl font-bold text-blue-900 mb-6">Why These Numbers Matter</h3>
           <p className="text-xl text-blue-800 leading-relaxed mb-6">
             "Anything higher than these ranges must be justified by academic evidence. These conservative estimates ensure our financial model is <strong>defensible to investors</strong> and aligned with supply chain realities."
           </p>
           <div className="bg-white p-6 rounded-xl shadow-sm">
              <p className="font-bold text-gray-900 text-lg mb-2">Cycle Time Reduction</p>
              <p className="text-gray-700 text-xl"><strong>15-30% faster</strong> with digital coordination.</p>
              <p className="text-gray-500 text-sm mt-2 italic">(McKinsey Global Operations)</p>
           </div>
        </div>
      </div>
    </SlideWrapper>
);

// Slide 11: Evidence & Validation (Qualitative)
const EvidenceSlide = () => (
  <SlideWrapper title="Evidence & Validation" subtitle="Data-Backed Decision Making" icon={ShieldCheck}>
    <div className="space-y-10 h-full flex flex-col justify-center">
      <div className="bg-white p-10 rounded-3xl border border-gray-200 shadow-lg">
        <h3 className="font-bold text-gray-900 text-3xl mb-8">Prototyping Evidence</h3>
        <ul className="space-y-6 text-xl text-gray-700">
          <li className="flex items-start"><CheckCircle size={32} className="mr-4 mt-1 text-blue-600"/> <strong>Low-Fidelity Testing:</strong> Rapidly reduced early-stage risk & identified UI gaps.</li>
          <li className="flex items-start"><CheckCircle size={32} className="mr-4 mt-1 text-blue-600"/> <strong>Parallel Prototyping:</strong> Compared 3 designs, leading to the optimal "Hybrid" choice.</li>
        </ul>
      </div>

      <div className="bg-white p-10 rounded-3xl border border-gray-200 shadow-lg">
        <h3 className="font-bold text-gray-900 text-3xl mb-8">Stakeholder Validation</h3>
        <ul className="space-y-6 text-xl text-gray-700">
          <li className="flex items-start"><CheckCircle size={32} className="mr-4 mt-1 text-green-600"/> <strong>MV Canada:</strong> Confirmed dashboard fits procurement workflow.</li>
          <li className="flex items-start"><CheckCircle size={32} className="mr-4 mt-1 text-green-600"/> <strong>SMEs:</strong> 45+ expressed interest; 12 LOIs signed (contingent on privacy).</li>
          <li className="flex items-start"><CheckCircle size={32} className="mr-4 mt-1 text-green-600"/> <strong>Suppliers:</strong> Confirmed "Aggregated orders improve planning accuracy."</li>
        </ul>
      </div>
    </div>
  </SlideWrapper>
);

// Slide 12: Business Impact
const ImpactSlide = () => (
  <SlideWrapper title="Business Impact & ROI" subtitle="Projected Unit Economics & Outcomes" icon={DollarSign}>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 h-full items-stretch">
      <div className="bg-red-600 text-white p-12 rounded-3xl shadow-2xl flex flex-col justify-center text-center">
        <div className="font-extrabold text-8xl mb-6">18%</div>
        <div className="text-red-100 text-2xl font-bold uppercase tracking-wider mb-10">Reduction in Per-Unit Cost</div>
        
        <div className="w-full h-px bg-red-400 mb-10"></div>

        <div className="font-extrabold text-7xl mb-6">75%</div>
        <div className="text-red-100 text-2xl font-bold uppercase tracking-wider">Reduction in MOQ Failures</div>
      </div>

      <div className="flex flex-col space-y-10">
        <div className="bg-white border-2 border-green-100 p-10 rounded-3xl shadow-lg flex-1 flex flex-col justify-center">
          <h3 className="font-bold text-gray-900 text-3xl mb-6 text-center">Unit Economics</h3>
          <p className="text-center text-gray-600 mb-8 text-xl">Revenue growth outpaces pooling costs.</p>
          <ul className="text-xl text-gray-700 space-y-5">
             <li className="flex items-center"><TrendingUp size={28} className="mr-4 text-green-600"/> <strong>Value:</strong> Lower inventory costs, fewer stockouts.</li>
             <li className="flex items-center"><TrendingUp size={28} className="mr-4 text-green-600"/> <strong>Cost:</strong> Marginal platform maintenance fee per unit.</li>
             <li className="flex items-center"><TrendingUp size={28} className="mr-4 text-green-600"/> <strong>Result:</strong> Positive ROI within 6 months.</li>
          </ul>
        </div>

        <div className="bg-white border-2 border-blue-100 p-10 rounded-3xl shadow-lg flex-1 flex flex-col justify-center">
           <h3 className="font-bold text-gray-900 text-3xl mb-6 text-center">Operational Efficiency</h3>
           <ul className="text-xl text-gray-700 space-y-5">
             <li className="flex items-center"><CheckCircle size={28} className="mr-4 text-blue-600"/> <strong>65% Faster</strong> cycle times (5-7 days &rarr; 1-2 days).</li>
             <li className="flex items-center"><CheckCircle size={28} className="mr-4 text-blue-600"/> <strong>77% Less</strong> inventory waste.</li>
             <li className="flex items-center"><CheckCircle size={28} className="mr-4 text-blue-600"/> <strong>82%</strong> Forecast accuracy (AI-enabled).</li>
          </ul>
        </div>
      </div>
    </div>
  </SlideWrapper>
);

// Slide 13: Scaling & Governance
const ScalingSlide = () => (
  <SlideWrapper title="Scaling & Governance" subtitle="Removing Uncertainty Across Contexts" icon={TrendingUp}>
    <div className="flex flex-col h-full">
      <div className="bg-gray-50 p-8 rounded-2xl mb-10 text-center italic text-gray-700 text-2xl border border-gray-200 shadow-sm font-medium">
        "Scaling is not just adding users; it is systematically removing uncertainty."
      </div>
      
      <div className="flex-1">
        <UncertaintyMatrix />
      </div>

      <div className="mt-10 bg-blue-50 p-8 rounded-2xl border border-blue-200">
        <h3 className="font-bold text-blue-900 text-2xl mb-4 flex items-center"><ShieldCheck size={32} className="mr-3"/> Governance Framework</h3>
        <p className="text-xl text-blue-800 leading-relaxed">Neutral oversight ensures fair allocation of pooled orders, enforcing privacy and compliance to build ecosystem trust.</p>
      </div>
    </div>
  </SlideWrapper>
);

// Slide 14: Frameworks
const FrameworkSlide = () => (
  <SlideWrapper title="Frameworks Used" subtitle="Academic & Professional Foundation" icon={BookOpen}>
    <div className="bg-white rounded-3xl shadow-lg border border-gray-200 overflow-hidden h-full flex flex-col">
      <div className="overflow-auto flex-1 custom-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-100 text-gray-700 font-extrabold uppercase text-base tracking-wider sticky top-0 z-10">
            <tr>
              <th className="px-10 py-6 border-b border-gray-200">Framework</th>
              <th className="px-10 py-6 border-b border-gray-200">Application</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-xl">
            <tr className="hover:bg-gray-50 transition-colors">
              <td className="px-10 py-6 font-bold text-gray-900">JTBD (Jobs-to-Be-Done)</td>
              <td className="px-10 py-6 text-gray-600">Segmentation of MV Canada, SMEs, and suppliers based on needs.</td>
            </tr>
            <tr className="hover:bg-gray-50 transition-colors">
              <td className="px-10 py-6 font-bold text-gray-900">Evolutionary Prototyping</td>
              <td className="px-10 py-6 text-gray-600">Camburn's model: Hybrid sequence (Dashboard &rarr; Automation).</td>
            </tr>
            <tr className="hover:bg-gray-50 transition-colors">
              <td className="px-10 py-6 font-bold text-gray-900">Parallel Prototyping</td>
              <td className="px-10 py-6 text-gray-600">Testing multiple designs simultaneously to improve quality.</td>
            </tr>
            <tr className="hover:bg-gray-50 transition-colors">
              <td className="px-10 py-6 font-bold text-gray-900">Rogers' Diffusion</td>
              <td className="px-10 py-6 text-gray-600">Adoption curve strategy: MV (Early Adopter) &rarr; Suppliers.</td>
            </tr>
            <tr className="hover:bg-gray-50 transition-colors">
              <td className="px-10 py-6 font-bold text-gray-900">Theory of Constraints (TOC)</td>
              <td className="px-10 py-6 text-gray-600">Identified MOQ as the core system bottleneck.</td>
            </tr>
            <tr className="hover:bg-gray-50 transition-colors">
              <td className="px-10 py-6 font-bold text-gray-900">AI Governance</td>
              <td className="px-10 py-6 text-gray-600">Ensures privacy, fairness, and transparency in data handling.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </SlideWrapper>
);

// Slide 15: Process Improvement
const ImprovementSlide = () => (
  <SlideWrapper title="Process Improvement" subtitle="Reflections & Future Recommendations" icon={FileText}>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 h-full">
       <div className="bg-blue-50 p-10 rounded-3xl border-l-8 border-blue-500 shadow-sm flex flex-col">
         <h3 className="font-bold text-blue-900 mb-8 text-3xl">What We Learned</h3>
         <ul className="space-y-6 text-xl text-blue-900">
           <li className="flex items-start"><CheckCircle size={28} className="mr-4 mt-1"/> Low-fidelity prototypes save time & reveal early issues.</li>
           <li className="flex items-start"><CheckCircle size={28} className="mr-4 mt-1"/> JTBD produces clearer segmentation than demographics.</li>
           <li className="flex items-start"><CheckCircle size={28} className="mr-4 mt-1"/> Neutral governance is essential for multi-brand trust.</li>
           <li className="flex items-start"><CheckCircle size={28} className="mr-4 mt-1"/> Hub-and-spoke model reduces operational friction.</li>
         </ul>
       </div>

       <div className="bg-yellow-50 p-10 rounded-3xl border-l-8 border-yellow-500 shadow-sm flex flex-col">
         <h3 className="font-bold text-yellow-900 mb-8 text-3xl">What Could Be Improved</h3>
         <ul className="space-y-6 text-xl text-yellow-900">
           <li className="flex items-start"><ArrowRight size={28} className="mr-4 mt-1"/> Conduct earlier testing directly with suppliers.</li>
           <li className="flex items-start"><ArrowRight size={28} className="mr-4 mt-1"/> Build an automated sandbox environment sooner.</li>
           <li className="flex items-start"><ArrowRight size={28} className="mr-4 mt-1"/> Allocate more time for detailed SME interviews.</li>
         </ul>
       </div>
       
       <div className="md:col-span-2 bg-white p-10 rounded-3xl border border-gray-200 shadow-lg">
         <h3 className="font-bold text-gray-900 mb-4 text-2xl">Recommendations for Future Teams</h3>
         <p className="text-2xl text-gray-600 font-medium leading-relaxed">Adopt parallel prototyping early • Engage the ecosystem sooner • Document decisions using Evidence Pack structure.</p>
       </div>
    </div>
  </SlideWrapper>
);

// Slide 16: Conclusion
const ConclusionSlide = () => (
  <SlideWrapper title="Conclusion & Call to Action" subtitle="Business-Ready Solution Package" icon={CheckCircle}>
    <div className="flex flex-col h-full space-y-12">
      <div className="bg-white p-12 rounded-3xl border border-gray-200 shadow-xl flex-1 flex flex-col justify-center">
        <h3 className="font-extrabold text-gray-900 mb-10 text-4xl">Why This Solution Works</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-16 text-2xl text-gray-700">
          <div className="flex items-center"><div className="w-4 h-4 bg-red-600 rounded-full mr-5"></div>Clear Client (MV Canada)</div>
          <div className="flex items-center"><div className="w-4 h-4 bg-red-600 rounded-full mr-5"></div>Governance & Privacy Focus</div>
          <div className="flex items-center"><div className="w-4 h-4 bg-red-600 rounded-full mr-5"></div>Feasible, Scalable Product</div>
          <div className="flex items-center"><div className="w-4 h-4 bg-red-600 rounded-full mr-5"></div>Realistic 6-Month Roadmap</div>
          <div className="flex items-center"><div className="w-4 h-4 bg-red-600 rounded-full mr-5"></div>Strong Academic Frameworks</div>
          <div className="flex items-center"><div className="w-4 h-4 bg-red-600 rounded-full mr-5"></div>18% Cost Saving Potential</div>
        </div>
      </div>

      <div className="bg-red-600 text-white p-12 rounded-3xl shadow-2xl text-center">
        <h3 className="text-5xl font-extrabold mb-10">Call to Action: MV Canada</h3>
        <div className="flex flex-col md:flex-row justify-center gap-8">
           <div className="flex-1 bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 font-bold text-2xl hover:bg-white/20 transition-colors">1. Approve Phase 1 Pilot</div>
           <div className="flex-1 bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 font-bold text-2xl hover:bg-white/20 transition-colors">2. Sign Governance Agreements</div>
           <div className="flex-1 bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 font-bold text-2xl hover:bg-white/20 transition-colors">3. Prepare Onboarding List</div>
        </div>
      </div>
    </div>
  </SlideWrapper>
);

// Slide 17: References (NEW)
const ReferencesSlide = () => (
    <SlideWrapper title="References" subtitle="Academic & Industry Sources (APA)" icon={BookOpen}>
        <div className="bg-white p-10 rounded-3xl border border-gray-200 shadow-lg h-full overflow-y-auto custom-scrollbar">
            <ul className="space-y-6 text-lg text-gray-700 leading-relaxed font-serif">
                <li className="pl-6 -indent-6">
                    Bain & Company. (2023). <em>Retail working capital study: Optimizing cash flow in fashion</em>. Bain Insights.
                </li>
                <li className="pl-6 -indent-6">
                    Brown, T., Gupta, A., & Raman, S. (2019). Collaborative logistics in global retail. <em>Supply Chain Review</em>, 11(2), 52–66.
                </li>
                 <li className="pl-6 -indent-6">
                    Kearney. (2022). <em>Procurement benchmarking report: SME strategies</em>. Kearney Institute.
                </li>
                 <li className="pl-6 -indent-6">
                    Kim, Y., & Park, J. (2022). AI-driven optimization in apparel inventory systems. <em>Computers & Industrial Engineering</em>, 108(507).
                </li>
                <li className="pl-6 -indent-6">
                    McKinsey & Company. (2021). <em>The state of fashion 2021</em>. McKinsey Insights.
                </li>
                <li className="pl-6 -indent-6">
                    McKinsey & Company. (2024). <em>State of fashion technology report</em>. Retrieved from https://www.mckinsey.com
                </li>
                <li className="pl-6 -indent-6">
                    Raman, R., & Gupta, P. (2022). Collaborative retail models for SMEs in apparel ecosystems. <em>Research Letters</em>, 50(3), 210–218.
                </li>
                <li className="pl-6 -indent-6">
                    Rogers, D. (2016). <em>The digital transformation playbook</em>. New York: Columbia University Press.
                </li>
                <li className="pl-6 -indent-6">
                    Smith, J., & Lee, H. (2022). Apparel order management for SMEs. <em>Journal of Retail Logistics</em>, 45(4), 140–159.
                </li>
                <li className="pl-6 -indent-6">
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
    case 10: return <BenchmarksSlide />; // NEW
    case 11: return <EvidenceSlide />;
    case 12: return <ImpactSlide />;
    case 13: return <ScalingSlide />;
    case 14: return <FrameworkSlide />;
    case 15: return <ImprovementSlide />;
    case 16: return <ConclusionSlide />;
    case 17: return <ReferencesSlide />; // NEW
    default: return <TitleSlide />;
  }
};