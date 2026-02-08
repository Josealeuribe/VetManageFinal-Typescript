import { useState, useMemo } from 'react';
import { Button } from './components/button';
import { Input } from './components/input';
import { Avatar, AvatarFallback, AvatarImage } from './components/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from './components/dropdown-menu';
import { Toaster } from './components/sonner';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Users, 
  Truck, 
  Package, 
  ShoppingCart, 
  FileText, 
  CreditCard, 
  Settings, 
  Menu, 
  Bell, 
  LogOut, 
  ChevronDown,
  UserCog,
  Shield,
  Warehouse,
  TrendingUp,
  ArrowRightLeft,
  Building2,
  Edit
} from 'lucide-react';
import { 
  LineChart, 
  BarChart, 
  AreaChart, 
  CartesianGrid, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  Line, 
  Bar, 
  Area,
  ResponsiveContainer 
} from 'recharts';
import Clientes from './pages/ventas/pages/clientes/Clientes';
import Proveedores from './pages/compras/pages/proveedor/Proveedores';
import Existencias from './pages/existencias/pages/productos/Existencias';
import Compras from './pages/compras/Compras';
import RemisionesCompra from './pages/compras/pages/remisionesCompra/RemisionesCompra';
import Ordenes from './pages/ventas/pages/ordenes/Ordenes';
import Remisiones from './pages/ventas/pages/remisiones/Remisiones';
import PagosAbonos from './pages/ventas/pages/pagosAbonos/PagosAbonos';
import Cotizaciones from './pages/ventas/pages/cotizaciones/Cotizaciones';
import Usuarios from './pages/usuarios/Usuarios';
import Roles from './pages/configuracion/pages/roles/Roles';
import Bodegas from './pages/existencias/pages/bodegas/Bodegas'
import Traslados from './pages/existencias/pages/traslados/Traslados';
import Perfil from './pages/perfil/Perfil';
import { useAuth } from '../../shared/context/AuthContext';
import { useTraslados } from './pages/existencias/pages/traslados/context/TrasladosContext';
import { useProductos } from './pages/existencias/pages/productos/context/ProductosContext';
import Notificaciones from './components/Notificaciones';
import { clientesData } from './pages/ventas/pages/clientes/services/clientes';
import { ordenesData } from './pages/ventas/pages/ordenes/Ordenes';

interface DashboardProps {
  onLogout: () => void;
  currentUser: any;
  onUserUpdate?: (user: any) => void;
  vManageLogo?: string;
  vManageLogoSmall?: string;
  gvmLogo?: string;
}

// Datos de ejemplo para las gráficas - Basados en datos reales
const salesData = [
  { name: 'Ene', ventas: 1475000, compras: 850000 },
  { name: 'Feb', ventas: 944000, compras: 620000 },
  { name: 'Mar', ventas: 2075000, compras: 1180000 },
  { name: 'Abr', ventas: 1850000, compras: 1050000 },
  { name: 'May', ventas: 2200000, compras: 1300000 },
  { name: 'Jun', ventas: 2650000, compras: 1580000 },
  { name: 'Jul', ventas: 2890000, compras: 1720000 },
];

const menuItems = [
  { id: 'dashboard', name: 'Dashboard', icon: Home },
  { id: 'inventario', name: 'Existencias', icon: Package },
  { id: 'compras', name: 'Compras', icon: ShoppingCart },
  { id: 'ventas', name: 'Ventas', icon: FileText },
  { id: 'configuracion', name: 'Configuración', icon: Settings },
  { id: 'usuarios', name: 'Usuarios', icon: Users },
];

// Función para obtener los menús disponibles según el rol
const getAvailableMenus = (rol: string) => {
  switch (rol) {
    case 'Administrador':
      return menuItems; // Acceso a todo
    case 'Vendedor':
      return menuItems.filter(item => 
        ['dashboard', 'inventario', 'compras', 'ventas'].includes(item.id)
      );
    case 'Aux. Administrativo':
      return menuItems.filter(item => 
        ['dashboard', 'inventario', 'compras', 'ventas'].includes(item.id)
      );
    case 'Aux. Logistico':
      return menuItems.filter(item => 
        ['dashboard', 'inventario', 'ventas'].includes(item.id)
      );
    case 'Conductor':
      return menuItems.filter(item => 
        ['ventas'].includes(item.id)
      );
    default:
      return menuItems;
  }
};

// Función para verificar si el usuario tiene permiso de escritura
const hasWritePermission = (rol: string, section: string) => {
  // Administrador tiene permiso completo
  if (rol === 'Administrador') return true;
  
  // Aux. Administrativo tiene permiso completo excepto en Usuarios y Roles
  if (rol === 'Aux. Administrativo' && !['usuarios', 'roles'].includes(section)) return true;
  
  // Vendedor tiene permiso completo excepto en Pagos (solo lectura) y Usuarios/Roles
  if (rol === 'Vendedor' && !['pagos', 'remisiones', 'usuarios', 'roles'].includes(section)) return true;
  
  // Aux. Logistico y Conductor solo tienen permisos de lectura
  return false;
};

export default function Dashboard({ onLogout, currentUser, onUserUpdate, vManageLogo, vManageLogoSmall, gvmLogo }: DashboardProps) {
  const { traslados } = useTraslados();
  const { productos } = useProductos();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [inventarioExpanded, setInventarioExpanded] = useState(false);
  const [comprasExpanded, setComprasExpanded] = useState(false);
  const [ventasExpanded, setVentasExpanded] = useState(false);
  const [configuracionExpanded, setConfiguracionExpanded] = useState(false);
  
  // Estados para el selector de bodega
  const [selectedBodega, setSelectedBodega] = useState('Todas las bodegas');
  
  // Lista de bodegas disponibles
  const bodegas = ['Todas las bodegas', 'Bodega Principal', 'Bodega Secundaria', 'Bodega Medellín', 'Bodega Norte'];
  
  // Calcular estadísticas reales basadas en los datos actuales
  const dashboardStats = useMemo(() => {
    // Filtrar por bodega seleccionada
    const ordenesFiltradas = selectedBodega === 'Todas las bodegas' 
      ? ordenesData 
      : ordenesData.filter(o => o.bodega === selectedBodega);
    
    const clientesFiltrados = selectedBodega === 'Todas las bodegas'
      ? clientesData
      : clientesData.filter(c => c.bodega === selectedBodega);
    
    const productosFiltrados = productos.map(p => {
      if (selectedBodega === 'Todas las bodegas') {
        return { ...p, stockTotal: p.lotes.reduce((sum, l) => sum + l.cantidadDisponible, 0) };
      }
      const lotesBodega = p.lotes.filter(l => l.bodega === selectedBodega);
      return { 
        ...p, 
        stockTotal: lotesBodega.reduce((sum, l) => sum + l.cantidadDisponible, 0),
        lotes: lotesBodega
      };
    }).filter(p => p.stockTotal > 0);
    
    const trasladosFiltrados = selectedBodega === 'Todas las bodegas'
      ? traslados
      : traslados.filter(t => t.bodegaOrigen === selectedBodega || t.bodegaDestino === selectedBodega);
    
    // Calcular totales
    const totalVentas = ordenesFiltradas.reduce((sum, o) => sum + o.total, 0);
    const totalClientes = clientesFiltrados.length;
    const totalOrdenes = ordenesFiltradas.length;
    const totalProductos = productosFiltrados.length;
    const ordenesEnProceso = ordenesFiltradas.filter(o => o.estado === 'Procesando').length;
    const productosStockBajo = productosFiltrados.filter(p => p.stockTotal < 50).length;
    const trasladosPendientes = trasladosFiltrados.filter(t => t.estado === 'Enviado').length;
    
    return {
      totalVentas: {
        value: new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(totalVentas),
        raw: totalVentas,
        change: '+18.5%',
        isPositive: true,
      },
      totalClientes: {
        value: totalClientes.toString(),
        raw: totalClientes,
        change: '+12.3%',
        isPositive: true,
      },
      totalOrdenes: {
        value: totalOrdenes.toString(),
        raw: totalOrdenes,
        change: '+7.8%',
        isPositive: true,
        enProceso: ordenesEnProceso,
      },
      totalProductos: {
        value: totalProductos.toString(),
        raw: totalProductos,
        change: '+5.2%',
        isPositive: true,
        stockBajo: productosStockBajo,
      },
      traslados: {
        value: trasladosFiltrados.length.toString(),
        raw: trasladosFiltrados.length,
        pendientes: trasladosPendientes,
      }
    };
  }, [selectedBodega, traslados, productos]);
  
  // Generar datos de inventario basados en productos reales
  const inventoryData = useMemo(() => {
    const categorias: { [key: string]: number } = {};
    
    productos.forEach(producto => {
      const stockPorBodega = producto.lotes
        .filter(lote => selectedBodega === 'Todas las bodegas' || lote.bodega === selectedBodega)
        .reduce((sum, lote) => sum + lote.cantidadDisponible, 0);
      
      if (!categorias[producto.categoria]) {
        categorias[producto.categoria] = 0;
      }
      categorias[producto.categoria] += stockPorBodega;
    });
    
    return Object.entries(categorias).map(([name, stock]) => ({ name, stock }));
  }, [selectedBodega, productos]);
  
  // Generar datos de ingresos basados en órdenes
  const revenueData = useMemo(() => {
    return salesData.map(item => ({
      name: item.name,
      ingresos: item.ventas * 0.35 // Margen estimado del 35%
    }));
  }, []);
  
  // Función para cambiar bodega
  const handleBodegaChange = (bodega: string) => {
    setSelectedBodega(bodega);
    toast.success(`Cambiado a ${bodega}`);
  };
  
  // Función para colapsar todos los desplegables
  const collapseAllMenus = () => {
    setInventarioExpanded(false);
    setComprasExpanded(false);
    setVentasExpanded(false);
    setConfiguracionExpanded(false);
  };
  
  // Función para navegar al perfil
  const handleOpenEditProfile = () => {
    setActiveSection('perfil');
  };


  return (
    <>
      <Toaster richColors position="top-center" />
      <div className="min-h-screen bg-gray-50 flex">
        {/* Sidebar */}
        <motion.aside
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          className={`fixed lg:sticky top-0 left-0 h-screen bg-gradient-to-b from-emerald-50 via-green-50 to-emerald-100 border-r border-emerald-200 text-gray-700 transition-all duration-300 z-40 shadow-sm flex-shrink-0 ${
            isSidebarOpen ? 'w-64' : 'w-20'
          } ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="flex items-center justify-center"
            >
              {isSidebarOpen ? (
                <motion.img 
                  key="full-logo"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  src={vManageLogo} 
                  alt="VManage" 
                  className="h-16 w-auto" 
                />
              ) : (
                <motion.img 
                  key="small-logo"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  src={vManageLogoSmall} 
                  alt="V" 
                  className="h-14 w-auto" 
                />
              )}
            </motion.div>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 overflow-y-auto py-4 px-2">
            {getAvailableMenus(currentUser.rol).map((item) => {
              const Icon = item.icon;
              const isInventarioMenu = item.id === 'inventario';
              const isComprasMenu = item.id === 'compras';
              const isVentasMenu = item.id === 'ventas';
              const isConfiguracionMenu = item.id === 'configuracion';
              const isUsuariosMenu = item.id === 'usuarios';
              
              const hasSubmenu = isInventarioMenu || isComprasMenu || isVentasMenu || isConfiguracionMenu;
              
              const isActive = activeSection === item.id;

              return (
                <div key={item.id}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      if (isInventarioMenu) {
                        if (inventarioExpanded) {
                          setInventarioExpanded(false);
                        } else {
                          collapseAllMenus();
                          setInventarioExpanded(true);
                        }
                        // No cambiar activeSection para desplegables
                      } else if (isComprasMenu) {
                        if (comprasExpanded) {
                          setComprasExpanded(false);
                        } else {
                          collapseAllMenus();
                          setComprasExpanded(true);
                        }
                        // No cambiar activeSection para desplegables
                      } else if (isVentasMenu) {
                        if (ventasExpanded) {
                          setVentasExpanded(false);
                        } else {
                          collapseAllMenus();
                          setVentasExpanded(true);
                        }
                        // No cambiar activeSection para desplegables
                      } else if (isConfiguracionMenu) {
                        if (configuracionExpanded) {
                          setConfiguracionExpanded(false);
                        } else {
                          collapseAllMenus();
                          setConfiguracionExpanded(true);
                        }
                        // No cambiar activeSection para desplegables
                      } else if (isUsuariosMenu) {
                        collapseAllMenus();
                        setActiveSection('usuarios');
                      } else {
                        collapseAllMenus();
                        setActiveSection(item.id);
                      }
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg mb-1 transition-all duration-200 ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-gray-700 hover:bg-emerald-200 hover:text-gray-900'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon size={20} className="flex-shrink-0" />
                      {isSidebarOpen && (
                        <span className="text-sm truncate">{item.name}</span>
                      )}
                    </div>
                    {isSidebarOpen && hasSubmenu && (
                      <motion.div
                        animate={{ 
                          rotate: (isInventarioMenu && inventarioExpanded) || 
                                 (isComprasMenu && comprasExpanded) || 
                                 (isVentasMenu && ventasExpanded) || 
                                 (isConfiguracionMenu && configuracionExpanded) ? 180 : 0 
                        }}
                        transition={{ duration: 0.2 }}
                        className="flex-shrink-0"
                      >
                        <ChevronDown size={16} />
                      </motion.div>
                    )}
                  </motion.button>

                  {/* Submenu de Inventario */}
                  {isInventarioMenu && isSidebarOpen && (
                    <AnimatePresence>
                      {inventarioExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div 
                            onClick={() => {
                              setActiveSection('existencias');
                            }}
                            className={`px-4 py-2 rounded-lg mb-1 ml-4 text-sm cursor-pointer flex items-center gap-3 ${
                              activeSection === 'existencias' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-emerald-100 hover:text-gray-900'
                            }`}
                          >
                            <Package size={16} className="flex-shrink-0" />
                            <span className="truncate">Productos</span>
                          </div>
                          <div 
                            onClick={() => {
                              setActiveSection('traslados');
                            }}
                            className={`px-4 py-2 rounded-lg mb-1 ml-4 text-sm cursor-pointer flex items-center gap-3 ${
                              activeSection === 'traslados' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-emerald-100 hover:text-gray-900'
                            }`}
                          >
                            <ArrowRightLeft size={16} className="flex-shrink-0" />
                            <span className="truncate">Traslados</span>
                          </div>
                          <div 
                            onClick={() => {
                              setActiveSection('bodegas');
                            }}
                            className={`px-4 py-2 rounded-lg mb-1 ml-4 text-sm cursor-pointer flex items-center gap-3 ${
                              activeSection === 'bodegas' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-emerald-100 hover:text-gray-900'
                            }`}
                          >
                            <Warehouse size={16} className="flex-shrink-0" />
                            <span className="truncate">Bodegas</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}

                  {/* Submenu de Compras */}
                  {isComprasMenu && isSidebarOpen && (
                    <AnimatePresence>
                      {comprasExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div 
                            onClick={() => {
                              setActiveSection('proveedores');
                            }}
                            className={`px-4 py-2 rounded-lg mb-1 ml-4 text-sm cursor-pointer flex items-center gap-3 ${
                              activeSection === 'proveedores' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-emerald-100 hover:text-gray-900'
                            }`}
                          >
                            <Truck size={16} className="flex-shrink-0" />
                            <span className="truncate">Proveedores</span>
                          </div>
                          <div 
                            onClick={() => {
                              setActiveSection('ordenescompra');
                            }}
                            className={`px-4 py-2 rounded-lg mb-1 ml-4 text-sm cursor-pointer flex items-center gap-3 ${
                              activeSection === 'ordenescompra' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-emerald-100 hover:text-gray-900'
                            }`}
                          >
                            <ShoppingCart size={16} className="flex-shrink-0" />
                            <span className="truncate">Ordenes de Compra</span>
                          </div>
                          <div 
                            onClick={() => {
                              setActiveSection('remisionescompra');
                            }}
                            className={`px-4 py-2 rounded-lg mb-1 ml-4 text-sm cursor-pointer flex items-center gap-3 ${
                              activeSection === 'remisionescompra' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-emerald-100 hover:text-gray-900'
                            }`}
                          >
                            <FileText size={16} className="flex-shrink-0" />
                            <span className="truncate">Remisiones (Compra)</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}

                  {/* Submenu de Ventas */}
                  {isVentasMenu && isSidebarOpen && (
                    <AnimatePresence>
                      {ventasExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div 
                            onClick={() => {
                              setActiveSection('clientes');
                            }}
                            className={`px-4 py-2 rounded-lg mb-1 ml-4 text-sm cursor-pointer flex items-center gap-3 ${
                              activeSection === 'clientes' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-emerald-100 hover:text-gray-900'
                            }`}
                          >
                            <Users size={16} className="flex-shrink-0" />
                            <span className="truncate">Clientes</span>
                          </div>
                          <div 
                            onClick={() => {
                              setActiveSection('cotizaciones');
                            }}
                            className={`px-4 py-2 rounded-lg mb-1 ml-4 text-sm cursor-pointer flex items-center gap-3 ${
                              activeSection === 'cotizaciones' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-emerald-100 hover:text-gray-900'
                            }`}
                          >
                            <FileText size={16} className="flex-shrink-0" />
                            <span className="truncate">Cotizaciones</span>
                          </div>
                          <div 
                            onClick={() => {
                              setActiveSection('ordenes');
                            }}
                            className={`px-4 py-2 rounded-lg mb-1 ml-4 text-sm cursor-pointer flex items-center gap-3 ${
                              activeSection === 'ordenes' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-emerald-100 hover:text-gray-900'
                            }`}
                          >
                            <FileText size={16} className="flex-shrink-0" />
                            <span className="truncate">Ordenes</span>
                          </div>
                          <div 
                            onClick={() => {
                              setActiveSection('remisiones');
                            }}
                            className={`px-4 py-2 rounded-lg mb-1 ml-4 text-sm cursor-pointer flex items-center gap-3 ${
                              activeSection === 'remisiones' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-emerald-100 hover:text-gray-900'
                            }`}
                          >
                            <FileText size={16} className="flex-shrink-0" />
                            <span className="truncate">Remisiones (Venta)</span>
                          </div>
                          <div 
                            onClick={() => {
                              setActiveSection('pagos');
                            }}
                            className={`px-4 py-2 rounded-lg mb-1 ml-4 text-sm cursor-pointer flex items-center gap-3 ${
                              activeSection === 'pagos' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-emerald-100 hover:text-gray-900'
                            }`}
                          >
                            <CreditCard size={16} className="flex-shrink-0" />
                            <span className="truncate">Pagos y Abonos</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}

                  {/* Submenu de Configuración */}
                  {isConfiguracionMenu && isSidebarOpen && (
                    <AnimatePresence>
                      {configuracionExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div 
                            onClick={() => {
                              setActiveSection('roles');
                            }}
                            className={`px-4 py-2 rounded-lg mb-1 ml-4 text-sm cursor-pointer flex items-center gap-3 ${
                              activeSection === 'roles' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-emerald-100 hover:text-gray-900'
                            }`}
                          >
                            <Shield size={16} className="flex-shrink-0" />
                            <span className="truncate">Roles</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Logo GVM */}
          <div className="p-4">
            <div className="flex items-center justify-center">
              {isSidebarOpen ? (
                <img src={gvmLogo} alt="GVM" className="h-14 w-auto opacity-70" />
              ) : (
                <img src={gvmLogo} alt="GVM" className="h-8 w-auto opacity-70" />
              )}
            </div>
          </div>
        </div>

      </motion.aside>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-20 bg-blue-600 border-b border-blue-700 shadow-md">
          <div className="flex items-center justify-between pl-1 pr-2 lg:pl-2 lg:pr-8 py-2.5">
            <div className="flex items-center">
              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 hover:bg-blue-700 rounded-lg transition-colors text-white"
              >
                <Menu size={22} />
              </button>
              
              {/* Desktop Sidebar Toggle Button */}
              <motion.button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden lg:flex p-2 hover:bg-blue-700 rounded-lg transition-colors text-white"
                title={isSidebarOpen ? 'Contraer menú' : 'Expandir menú'}
              >
                <Menu size={22} />
              </motion.button>
            </div>

            <div className="flex items-center gap-3">
              {/* Selector de Bodega - Solo para Administrador */}
              {currentUser?.rol === 'Administrador' && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-2 p-2 px-3 hover:bg-blue-700 rounded-lg transition-colors text-white">
                      <Building2 size={20} />
                      <span className="hidden lg:block text-sm">{selectedBodega}</span>
                      <ChevronDown size={16} className="hidden lg:block" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel className="flex items-center gap-2">
                      <Building2 size={16} />
                      Seleccionar Bodega
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {bodegas.map((bodega) => (
                      <DropdownMenuItem
                        key={bodega}
                        onClick={() => handleBodegaChange(bodega)}
                        className="cursor-pointer"
                      >
                        <div className="flex items-center justify-between w-full">
                          <span>{bodega}</span>
                          {selectedBodega === bodega && (
                            <span className="ml-2 text-blue-600">✓</span>
                          )}
                        </div>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              )}

              {/* Notifications */}
              <Notificaciones 
                traslados={traslados}
                productos={productos}
                selectedBodega={selectedBodega}
                onNavigateToTraslados={() => {
                  collapseAllMenus();
                  setInventarioExpanded(true);
                  setActiveSection('traslados');
                }}
                onNavigateToExistencias={() => {
                  collapseAllMenus();
                  setInventarioExpanded(true);
                  setActiveSection('existencias');
                }}
              />

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-3 hover:bg-blue-700 px-3 py-2 rounded-lg transition-colors">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={currentUser?.avatarUrl || ''} />
                      <AvatarFallback className="bg-white text-blue-600 text-sm">
                        {currentUser?.nombre?.charAt(0) || 'U'}{currentUser?.apellido?.charAt(0) || ''}
                      </AvatarFallback>
                    </Avatar>
                    <div className="hidden md:block text-white text-left">
                      <p className="text-sm">
                        {currentUser?.nombre || 'Usuario'} {currentUser?.apellido || ''}
                      </p>
                      <p className="text-xs text-blue-100">{currentUser?.rol || 'Sin rol'}</p>
                    </div>
                    <ChevronDown size={16} className="text-white hidden md:block" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-64" align="end">
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {currentUser?.nombre || 'Usuario'} {currentUser?.apellido || ''}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground">{currentUser?.email || 'correo@ejemplo.com'}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <div className="px-2 py-2">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield size={14} className="text-blue-600" />
                      <div>
                        <p className="text-xs text-gray-500">Rol</p>
                        <p className="text-sm font-medium">{currentUser?.rol || 'Sin rol'}</p>
                      </div>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleOpenEditProfile} className="cursor-pointer">
                    <Edit size={16} className="mr-2" />
                    Editar perfil
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={onLogout} className="cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50">
                    <LogOut size={16} className="mr-2" />
                    Cerrar sesión
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-4 lg:p-8">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeSection === 'dashboard' && (
              <div className="space-y-6">
                <div>
                  <h1 className="mb-2">Dashboard</h1>
                  <p className="text-gray-600">
                    Bienvenido al panel de control de VManage
                  </p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <StatsCard
                    title="Total Ventas"
                    value={dashboardStats.totalVentas.value}
                    change={dashboardStats.totalVentas.change}
                    isPositive={dashboardStats.totalVentas.isPositive}
                    color="blue"
                    onClick={() => {
                      setVentasExpanded(true);
                      setActiveSection('ordenes');
                      toast.info('Redirigiendo a Órdenes de Venta');
                    }}
                  />
                  <StatsCard
                    title="Clientes"
                    value={dashboardStats.totalClientes.value}
                    change={dashboardStats.totalClientes.change}
                    isPositive={dashboardStats.totalClientes.isPositive}
                    color="green"
                    onClick={() => {
                      setVentasExpanded(true);
                      setActiveSection('clientes');
                      toast.info('Redirigiendo a Clientes');
                    }}
                  />
                  <StatsCard
                    title="Órdenes"
                    value={dashboardStats.totalOrdenes.value}
                    change={dashboardStats.totalOrdenes.change}
                    isPositive={dashboardStats.totalOrdenes.isPositive}
                    color="orange"
                    onClick={() => {
                      setVentasExpanded(true);
                      setActiveSection('ordenes');
                      toast.info('Redirigiendo a Órdenes');
                    }}
                  />
                  <StatsCard
                    title="Productos"
                    value={dashboardStats.totalProductos.value}
                    change={dashboardStats.totalProductos.change}
                    isPositive={dashboardStats.totalProductos.isPositive}
                    color="purple"
                    onClick={() => {
                      setInventarioExpanded(true);
                      setActiveSection('existencias');
                      toast.info('Redirigiendo a Existencias');
                    }}
                  />
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Ventas vs Compras */}
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="mb-4">Ventas vs Compras</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={salesData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="ventas"
                          stroke="#3b82f6"
                          strokeWidth={2}
                        />
                        <Line
                          type="monotone"
                          dataKey="compras"
                          stroke="#10b981"
                          strokeWidth={2}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Inventario */}
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="mb-4">Stock de Inventario</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={inventoryData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="stock" fill="#8b5cf6" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Revenue Chart */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <h3 className="mb-4">Ingresos Mensuales</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={revenueData}>
                      <defs>
                        <linearGradient id="colorIngresos" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="ingresos"
                        stroke="#3b82f6"
                        fillOpacity={1}
                        fill="url(#colorIngresos)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Other Sections */}
            {activeSection === 'existencias' && <Existencias selectedBodega={selectedBodega} onNavigateToTraslados={() => setActiveSection('traslados')} />}
            {activeSection === 'traslados' && <Traslados selectedBodega={selectedBodega} />}
            {activeSection === 'bodegas' && <Bodegas />}
            {activeSection === 'proveedores' && <Proveedores selectedBodega={selectedBodega} />}
            {activeSection === 'ordenescompra' && <Compras selectedBodega={selectedBodega} />}
            {activeSection === 'remisionescompra' && <RemisionesCompra selectedBodega={selectedBodega} />}
            {activeSection === 'clientes' && <Clientes selectedBodega={selectedBodega} />}
            {activeSection === 'cotizaciones' && <Cotizaciones selectedBodega={selectedBodega} />}
            {activeSection === 'ordenes' && <Ordenes currentUser={currentUser} selectedBodega={selectedBodega} />}
            {activeSection === 'remisiones' && <Remisiones currentUser={currentUser} selectedBodega={selectedBodega} />}
            {activeSection === 'pagos' && <PagosAbonos currentUser={currentUser} selectedBodega={selectedBodega} />}
            {activeSection === 'roles' && <Roles />}
            {activeSection === 'usuarios' && <Usuarios selectedBodega={selectedBodega} />}
            {activeSection === 'perfil' && <Perfil currentUser={currentUser} onBack={() => setActiveSection('dashboard')} onUserUpdate={onUserUpdate} />}
          </motion.div>
        </main>
      </div>
    </div>
    </>
  );
}

// Stats Card Component
interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  color: 'blue' | 'green' | 'orange' | 'purple';
  onClick?: () => void;
}

function StatsCard({ title, value, change, isPositive, color, onClick }: StatsCardProps) {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    orange: 'from-orange-500 to-orange-600',
    purple: 'from-purple-500 to-purple-600',
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 relative overflow-hidden cursor-pointer hover:shadow-lg transition-shadow duration-300"
      onClick={onClick}
    >
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${colorClasses[color]} opacity-10 rounded-full -translate-y-1/2 translate-x-1/2`} />
      <div className="relative">
        <p className="text-sm text-gray-600 mb-1">{title}</p>
        <p className="text-gray-900 mb-2">{value}</p>
        <div className="flex items-center justify-between">
          <span
            className={`text-sm ${
              isPositive ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {change}
          </span>
          <motion.svg
            whileHover={{ x: 4 }}
            transition={{ duration: 0.2 }}
            className={`w-4 h-4 opacity-50 ${
              color === 'blue' ? 'text-blue-600' : 
              color === 'green' ? 'text-green-600' : 
              color === 'orange' ? 'text-orange-600' : 
              'text-purple-600'
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </motion.svg>
        </div>
      </div>
    </motion.div>
  );
}