'use client';

import Image from 'next/image';
import { FiHome, FiPackage, FiShoppingCart, FiSettings, FiBell, FiChevronDown } from 'react-icons/fi';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Mock Data for user
const user = {
  name: 'Chín Hổ Mang',
  avatar: 'https://img.freepik.com/free-vector/hand-drawn-cobra-illustration_23-2149221189.jpg',
};

// Sidebar navigation items
const navItems = [
  { href: '/dashboard', icon: FiHome, label: 'Tổng quan' },
  { href: '/dashboard/products', icon: FiPackage, label: 'Sản phẩm' },
  { href: '/dashboard/orders', icon: FiShoppingCart, label: 'Đơn hàng' },
  { href: '/dashboard/settings', icon: FiSettings, label: 'Cài đặt' },
];

const NavLink = ({ href, icon: Icon, label }: { href: string, icon: React.ElementType, label: string }) => {
  const pathname = usePathname();

  // A more precise check to avoid highlighting dashboard when other items are active
  const isStrictlyActive = pathname === href;
  const isDashboardActive = pathname === '/dashboard' && href === '/dashboard';
  const isProductsActive = pathname.startsWith('/dashboard/products') && href === '/dashboard/products';
  const isOrdersActive = pathname.startsWith('/dashboard/orders') && href === '/dashboard/orders';
  const isSettingsActive = pathname.startsWith('/dashboard/settings') && href === '/dashboard/settings';

  const finalIsActive = isStrictlyActive || isDashboardActive || isProductsActive || isOrdersActive || isSettingsActive;


  return (
    <Link 
      href={href} 
      className={`flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100 transition-colors duration-150 ${finalIsActive ? 'bg-pink-50 text-pink-600 font-bold border-r-4 border-pink-500' : 'font-medium'}`}>
      <Icon className="mr-3" /> {label}
    </Link>
  );
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  let pageTitle = "Tổng quan";
  if(pathname.includes('/products')) pageTitle = "Sản phẩm";
  if(pathname.includes('/orders')) pageTitle = "Đơn hàng";
  if(pathname.includes('/settings')) pageTitle = "Cài đặt";

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg flex-shrink-0 hidden md:flex md:flex-col">
        <div className="p-6 text-center border-b">
          <Link href="/" className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">S17</Link>
        </div>
        <nav className="mt-6 flex-1">
          {navItems.map(item => <NavLink key={item.label} {...item} />)}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="bg-white shadow-sm p-4 flex justify-between items-center border-b">
          <h2 className="text-2xl font-bold text-gray-800">{pageTitle}</h2>
          <div className="flex items-center space-x-6">
            <FiBell className="text-gray-500 h-6 w-6 cursor-pointer hover:text-pink-500" />
            <div className="flex items-center space-x-3 cursor-pointer">
              <Image src={user.avatar} alt="Avatar" width={40} height={40} className="rounded-full object-cover border-2 border-gray-200" />
              <span className='font-semibold text-gray-700'>{user.name}</span>
              <FiChevronDown className="text-gray-500" />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6 md:p-10 flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
