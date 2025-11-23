import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Calculator, 
  History, 
  Settings, 
  Bell, 
  Search, 
  Menu,
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  Briefcase,
  UserCircle,
  X,
  Plus,
  Save,
  FileSpreadsheet,
  Download
} from 'lucide-react';

// --- MAIN APP COMPONENT ---
export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [userRole, setUserRole] = useState('student'); // 'student' | 'professor'
  const [isSimulatorOpen, setSimulatorOpen] = useState(false);

  // Background dinámico
  return (
    <div className="min-h-screen bg-[#090514] text-slate-200 font-sans selection:bg-purple-500 selection:text-white overflow-hidden flex flex-col relative">
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute top-[20%] right-[20%] w-[20%] h-[20%] bg-fuchsia-900/10 rounded-full blur-[80px]"></div>
      </div>

      {/* Top Navigation Bar (ERP Style) */}
      <Navbar 
        role={userRole} 
        switchRole={() => setUserRole(r => r === 'student' ? 'professor' : 'student')} 
        onNavigate={setCurrentView}
        currentView={currentView}
      />

      {/* Main Workspace */}
      <div className="flex-1 relative z-10 p-6 overflow-hidden flex flex-col">
        {isSimulatorOpen ? (
          <SimulatorWorkspace onClose={() => setSimulatorOpen(false)} />
        ) : (
          <MainDashboard 
            role={userRole} 
            onOpenSimulator={() => setSimulatorOpen(true)}
          />
        )}
      </div>

      {/* Status Bar (Footer) */}
      <div className="h-8 bg-[#130b24] border-t border-purple-500/20 flex items-center justify-between px-4 text-xs text-purple-300/60 z-20">
        <div className="flex gap-4">
          <span>Servidor: <span className="text-emerald-500">Conectado</span></span>
          <span>Versión: Beta (Build 2025)</span>
        </div>
        <div>
          <span>Licencia Educativa: Institución Universitaria Politécnico Grancolombiano</span>
        </div>
      </div>
    </div>
  );
}

// --- COMPONENTS ---

function Navbar({ role, switchRole, onNavigate, currentView }) {
  const navItems = [
    { id: 'dashboard', label: 'Panel Principal', icon: LayoutDashboard },
    { id: 'courses', label: role === 'professor' ? 'Gestión Académica' : 'Mis Materias', icon: BookOpen },
    { id: 'reports', label: 'Reportes Financieros', icon: FileSpreadsheet },
    { id: 'history', label: 'Historial', icon: History },
  ];

  return (
    <nav className="h-16 bg-[#130b24]/90 backdrop-blur-md border-b border-purple-500/20 px-6 flex items-center justify-between z-50 shadow-lg shadow-black/20">
      <div className="flex items-center gap-8">
        {/* Brand */}
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => onNavigate('dashboard')}>
          <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-purple-900/50 group-hover:scale-105 transition-transform">
            <span className="text-white font-bold text-xl">Ce.</span>
          </div>
          <div className="flex flex-col">
            <span className="text-white font-bold tracking-wide text-lg leading-none">ContaEdu</span>
            <span className="text-[10px] text-purple-400 uppercase tracking-widest font-semibold">Beta edition</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center bg-[#1e1235] rounded-lg p-1 border border-purple-500/10">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                currentView === item.id 
                  ? 'bg-purple-600/20 text-purple-200 shadow-sm' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon size={16} />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        <button className="p-2 text-gray-400 hover:text-white transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-pink-500 rounded-full animate-pulse"></span>
        </button>
        
        <div className="h-8 w-px bg-purple-500/20 mx-2"></div>

        <button 
          onClick={switchRole}
          className="flex items-center gap-3 pl-3 pr-4 py-1.5 bg-[#1e1235] hover:bg-[#251640] border border-purple-500/20 rounded-full transition-all group"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-fuchsia-500 p-[2px]">
            <div className="w-full h-full rounded-full bg-[#130b24] flex items-center justify-center">
               <UserCircle size={20} className="text-purple-300" />
            </div>
          </div>
          <div className="text-left">
            <p className="text-xs text-purple-200 font-semibold group-hover:text-white transition-colors">
              {role === 'professor' ? 'Prof. Alejandro' : 'Est. Camila'}
            </p>
            <p className="text-[10px] text-purple-400/80 uppercase">{role}</p>
          </div>
          <ChevronDown size={14} className="text-purple-400" />
        </button>
      </div>
    </nav>
  );
}

function MainDashboard({ role, onOpenSimulator }) {
  return (
    <div className="h-full flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar">
      {/* Welcome & Stats Row */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Welcome Card */}
        <div className="lg:col-span-3 bg-gradient-to-r from-[#1e1235] to-[#130b24] rounded-2xl p-8 border border-purple-500/20 relative overflow-hidden group">
          <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-purple-900/10 to-transparent"></div>
          <div className="relative z-10">
            <h1 className="text-3xl font-bold text-white mb-2">
              {role === 'professor' ? 'Panel de Control Docente' : 'Balance General de Aprendizaje'}
            </h1>
            <p className="text-purple-300/80 text-lg max-w-2xl">
              {role === 'professor' 
                ? 'Resumen de actividad: 3 grupos activos con un rendimiento promedio del 85%.' 
                : 'Tu "Capital de Conocimiento" ha aumentado un 12% esta semana. Tienes 2 auditorías pendientes.'}
            </p>
            
            <div className="flex gap-4 mt-8">
              <button 
                onClick={onOpenSimulator}
                className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-semibold shadow-lg shadow-purple-900/40 flex items-center gap-2 transition-all transform hover:translate-y-[-2px]"
              >
                <Calculator size={20} />
                {role === 'professor' ? 'Crear Nuevo Escenario' : 'Iniciar Simulación Contable'}
              </button>
              <button className="px-6 py-3 bg-white/5 hover:bg-white/10 text-purple-200 border border-purple-500/30 rounded-lg font-medium transition-all flex items-center gap-2">
                <BookOpen size={20} />
                {role === 'professor' ? 'Revisar Entregas' : 'Ver Plan de Cuentas'}
              </button>
            </div>
          </div>
        </div>

        {/* Quick Stats Column */}
        <div className="space-y-4">
           <KPICard 
             label="Patrimonio (Nota)" 
             value="4.5/5.0" 
             trend="+0.3" 
             icon={Wallet} 
             color="text-emerald-400" 
             trendColor="text-emerald-400" 
           />
           <KPICard 
             label="Pasivos (Pendientes)" 
             value="3 Tareas" 
             trend="-1" 
             icon={Briefcase} 
             color="text-pink-400" 
             trendColor="text-emerald-400" 
             reverseTrend
           />
        </div>
      </div>

      {/* Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ModuleCard 
          title="Contabilidad Financiera I"
          subtitle="Ciclo Contable Completo"
          progress={75}
          status="En Progreso"
          imageColor="from-blue-600 to-cyan-600"
          onAction={onOpenSimulator}
        />
        <ModuleCard 
          title="Costos y Presupuestos"
          subtitle="Análisis de Punto de Equilibrio"
          progress={30}
          status="Pendiente"
          imageColor="from-fuchsia-600 to-pink-600"
          onAction={onOpenSimulator}
        />
        <ModuleCard 
          title="Tributaria Básica"
          subtitle="Retención en la Fuente"
          progress={0}
          status="Bloqueado"
          imageColor="from-slate-600 to-slate-800"
          locked
          onAction={() => {}}
        />
      </div>

      {/* Data Table Preview */}
      <div className="bg-[#130b24]/80 backdrop-blur border border-purple-500/10 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-purple-500/10 flex justify-between items-center bg-[#1e1235]/50">
          <h3 className="font-semibold text-purple-100 flex items-center gap-2">
            <History size={18} className="text-purple-400" />
            Últimos Movimientos Registrados
          </h3>
          <button className="text-xs text-purple-400 hover:text-white transition-colors">Ver todo</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-purple-400 uppercase bg-[#1e1235]/30">
              <tr>
                <th className="px-6 py-3">Fecha</th>
                <th className="px-6 py-3">Concepto</th>
                <th className="px-6 py-3">Módulo</th>
                <th className="px-6 py-3 text-right">Calificación</th>
                <th className="px-6 py-3 text-center">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-500/10">
              <TableRow date="23 Nov 2025" concept="Asiento de Apertura" module="Contabilidad I" grade="5.0" status="Aprobado" />
              <TableRow date="22 Nov 2025" concept="Venta de Mercancía" module="Contabilidad I" grade="4.2" status="Aprobado" />
              <TableRow date="20 Nov 2025" concept="Nómina Administrativa" module="Costos" grade="-" status="En Revisión" />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function KPICard({ label, value, trend, icon: Icon, color, trendColor, reverseTrend }) {
  return (
    <div className="bg-[#1e1235]/60 backdrop-blur border border-purple-500/10 p-4 rounded-xl flex items-center justify-between hover:bg-[#1e1235] transition-colors group">
      <div>
        <p className="text-purple-300/60 text-xs font-medium uppercase tracking-wider mb-1">{label}</p>
        <p className={`text-2xl font-bold ${color}`}>{value}</p>
      </div>
      <div className="flex flex-col items-end gap-2">
        <div className="p-2 bg-white/5 rounded-lg group-hover:bg-purple-500/20 transition-colors">
          <Icon size={20} className="text-purple-200" />
        </div>
        <div className={`text-xs font-medium flex items-center gap-1 ${trendColor}`}>
          {trend}
          {reverseTrend ? <ArrowDownRight size={12} /> : <ArrowUpRight size={12} />}
        </div>
      </div>
    </div>
  );
}

function ModuleCard({ title, subtitle, progress, status, imageColor, locked, onAction }) {
  return (
    <div className={`bg-[#1e1235] border border-purple-500/10 rounded-xl overflow-hidden group hover:border-purple-500/40 transition-all duration-300 flex flex-col ${locked ? 'opacity-60' : ''}`}>
      <div className={`h-24 bg-gradient-to-r ${imageColor} relative p-4 flex flex-col justify-between`}>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 flex justify-between items-start">
          <span className="bg-black/30 backdrop-blur text-xs px-2 py-1 rounded text-white font-medium border border-white/10">
            {status}
          </span>
          {locked && <Settings size={16} className="text-white/50" />}
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-white mb-1">{title}</h3>
        <p className="text-sm text-gray-400 mb-4">{subtitle}</p>
        
        <div className="mt-auto space-y-3">
          <div className="flex justify-between text-xs text-gray-500">
            <span>Progreso</span>
            <span>{progress}%</span>
          </div>
          <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden">
            <div className="h-full bg-purple-500 rounded-full" style={{ width: `${progress}%` }}></div>
          </div>
          
          <button 
            disabled={locked}
            onClick={onAction}
            className={`w-full py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
              locked 
              ? 'bg-white/5 text-gray-500 cursor-not-allowed' 
              : 'bg-white/5 hover:bg-purple-600 hover:text-white text-purple-300 border border-purple-500/20 hover:border-transparent'
            }`}
          >
            {locked ? 'Bloqueado' : 'Continuar Módulo'}
            {!locked && <ArrowUpRight size={14} />}
          </button>
        </div>
      </div>
    </div>
  );
}

function TableRow({ date, concept, module, grade, status }) {
  return (
    <tr className="hover:bg-white/5 transition-colors border-b border-purple-500/5 last:border-0 text-gray-300">
      <td className="px-6 py-4 font-mono text-xs text-purple-300">{date}</td>
      <td className="px-6 py-4 font-medium text-white">{concept}</td>
      <td className="px-6 py-4 text-xs">{module}</td>
      <td className="px-6 py-4 text-right font-mono font-bold">{grade}</td>
      <td className="px-6 py-4 text-center">
        <span className={`text-[10px] px-2 py-1 rounded-full uppercase font-bold tracking-wide ${
          status === 'Aprobado' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
          'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
        }`}>
          {status}
        </span>
      </td>
    </tr>
  );
}

// --- SIMULATOR COMPONENT (OVERLAY STYLE) ---

function SimulatorWorkspace({ onClose }) {
  const [rows, setRows] = useState([
    { code: '1105', account: 'CAJA', debit: '10,000,000', credit: '' },
    { code: '3115', account: 'APORTES SOCIALES', debit: '', credit: '10,000,000' },
    { code: '', account: '', debit: '', credit: '' },
    { code: '', account: '', debit: '', credit: '' },
  ]);

  return (
    <div className="absolute inset-0 z-50 bg-[#090514] flex flex-col animate-in slide-in-from-bottom-5 duration-300">
      {/* Simulator Header */}
      <div className="h-14 border-b border-purple-500/20 bg-[#130b24] flex items-center justify-between px-6 shadow-md">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
          <div className="h-6 w-px bg-purple-500/20"></div>
          <div>
            <h2 className="text-white font-bold text-sm">Escenario 01: Constitución S.A.S</h2>
            <p className="text-xs text-purple-400">Modo Edición • Guardado hace 5m</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="px-4 py-1.5 bg-white/5 hover:bg-white/10 text-purple-200 text-xs font-medium rounded border border-purple-500/20 flex items-center gap-2">
            <Download size={14} /> Exportar
          </button>
          <button className="px-4 py-1.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-medium rounded shadow-lg shadow-purple-900/40 flex items-center gap-2">
            <Save size={14} /> Contabilizar
          </button>
        </div>
      </div>

      {/* Workspace Split */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Document/Context Panel */}
        <div className="w-1/3 border-r border-purple-500/20 bg-[#0f091a] p-6 overflow-y-auto">
          <div className="bg-yellow-100/5 border border-yellow-500/20 p-4 rounded-lg mb-6">
            <h3 className="text-yellow-200 font-bold text-sm mb-2 flex items-center gap-2">
              <Bell size={14} /> Instrucción
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              La sociedad "TecnoGlobal S.A.S" se constituye con un capital de $10.000.000 aportados en efectivo por el socio A. Realice el asiento de apertura.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-purple-300 text-xs font-bold uppercase tracking-wider">Herramientas Auxiliares</h4>
            <div className="grid grid-cols-2 gap-3">
              <ToolButton icon={Search} label="Buscar Cuenta" />
              <ToolButton icon={Calculator} label="Calculadora" />
              <ToolButton icon={FileSpreadsheet} label="Ver PUC" />
              <ToolButton icon={Settings} label="Ajustes IVA" />
            </div>
          </div>
          
          <div className="mt-8">
             <h4 className="text-purple-300 text-xs font-bold uppercase tracking-wider mb-3">Progreso de la Simulación</h4>
             <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
               <div className="h-full bg-purple-500 w-1/3"></div>
             </div>
             <p className="text-right text-xs text-gray-500 mt-1">Paso 1 de 3</p>
          </div>
        </div>

        {/* Right: The High-Tech Spreadsheet */}
        <div className="flex-1 bg-[#130b24] flex flex-col relative">
          {/* Grid Header */}
          <div className="grid grid-cols-12 gap-px bg-purple-900/20 border-b border-purple-500/20 text-xs font-semibold text-purple-300 uppercase tracking-wide">
            <div className="col-span-2 p-3 border-r border-purple-500/10">Código</div>
            <div className="col-span-6 p-3 border-r border-purple-500/10">Cuenta / Descripción</div>
            <div className="col-span-2 p-3 border-r border-purple-500/10 text-right">Debe</div>
            <div className="col-span-2 p-3 text-right">Haber</div>
          </div>

          {/* Grid Body */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="bg-[#090514] border border-purple-500/20 rounded-lg overflow-hidden shadow-2xl">
              {rows.map((row, i) => (
                <div key={i} className="grid grid-cols-12 gap-px border-b border-purple-500/10 group bg-[#090514] hover:bg-[#1e1235] transition-colors">
                  <div className="col-span-2 p-0 border-r border-purple-500/10">
                    <input 
                      type="text" 
                      value={row.code} 
                      className="w-full h-full bg-transparent px-3 py-3 text-sm font-mono text-purple-300 outline-none focus:bg-purple-500/10 transition-colors placeholder-gray-700"
                      placeholder="Cod." 
                    />
                  </div>
                  <div className="col-span-6 p-0 border-r border-purple-500/10">
                    <input 
                      type="text" 
                      value={row.account} 
                      className="w-full h-full bg-transparent px-3 py-3 text-sm text-gray-300 outline-none focus:bg-purple-500/10 transition-colors uppercase placeholder-gray-700" 
                      placeholder="Seleccionar cuenta..."
                    />
                  </div>
                  <div className="col-span-2 p-0 border-r border-purple-500/10">
                    <input 
                      type="text" 
                      value={row.debit} 
                      className="w-full h-full bg-transparent px-3 py-3 text-sm font-mono text-emerald-400 text-right outline-none focus:bg-purple-500/10 transition-colors placeholder-gray-700" 
                      placeholder="0"
                    />
                  </div>
                  <div className="col-span-2 p-0">
                    <input 
                      type="text" 
                      value={row.credit} 
                      className="w-full h-full bg-transparent px-3 py-3 text-sm font-mono text-emerald-400 text-right outline-none focus:bg-purple-500/10 transition-colors placeholder-gray-700" 
                      placeholder="0"
                    />
                  </div>
                </div>
              ))}
              <button className="w-full py-2 bg-white/5 hover:bg-white/10 text-xs text-purple-400 font-medium transition-colors flex items-center justify-center gap-2">
                <Plus size={14} /> Agregar Línea
              </button>
            </div>
          </div>

          {/* Totals Bar */}
          <div className="h-16 bg-[#0f091a] border-t border-purple-500/20 px-8 flex items-center justify-between">
            <div className="text-xs text-gray-500 flex items-center gap-2">
               <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
               Partida Doble: Balanceada
            </div>
            <div className="flex gap-12">
               <div className="text-right">
                 <p className="text-[10px] text-gray-500 uppercase tracking-widest">Total Debe</p>
                 <p className="text-xl font-mono font-bold text-white">$ 10,000,000</p>
               </div>
               <div className="text-right">
                 <p className="text-[10px] text-gray-500 uppercase tracking-widest">Total Haber</p>
                 <p className="text-xl font-mono font-bold text-white">$ 10,000,000</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ToolButton({ icon: Icon, label }) {
  return (
    <button className="flex flex-col items-center justify-center gap-2 p-3 bg-white/5 hover:bg-purple-600/20 border border-purple-500/10 hover:border-purple-500/40 rounded-lg transition-all group">
      <Icon size={20} className="text-gray-400 group-hover:text-purple-300" />
      <span className="text-[10px] text-gray-400 group-hover:text-white font-medium">{label}</span>
    </button>
  );
}