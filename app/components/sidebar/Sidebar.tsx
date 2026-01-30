import Image from 'next/image';
import { IoBrowsersOutline, IoCalculator, IoFootball, IoHeartOutline, IoLogoReact } from 'react-icons/io5';
import { SidebarMenuItem } from './SidebarMenuItem';

const menuItems = [
  {
    path: '/dashboard/main',
    icon: <IoBrowsersOutline size={32} />,
    title: 'Dashboard',
    subTitle: 'Visualization'
  },
  {
    path: '/dashboard/counter',
    icon: <IoCalculator size={32} />,
    title: 'Counter',
    subTitle: 'Client Side Counter'
  },
  {
    path: '/dashboard/pokemons',
    icon: <IoFootball size={32} />,
    title: 'Pokemons',
    subTitle: 'Generation Static'
  },
  {
    path: '/dashboard/favorites',
    icon: <IoHeartOutline size={32} />,
    title: 'Favorites',
    subTitle: 'Global State'
  }
];

export const Sidebar = () => {
  return (
    <div id="menu" className="flex flex-col bg-gray-900 h-screen z-10 text-slate-300 w-64 fixed left-0 top-0">
      <div id="logo" className="py-4">
        <h1 className="flex flex-row items-center justify-center text-xl font-bold text-white gap-2">
          <IoLogoReact className="text-blue-500" size={32} />

          <span>Dashboard App</span>
        </h1>
      </div>

      <div id="profile" className="flex flex-col items-center gap-1 pb-3">
        <p className="text-slate-500 text-center text-lg">Welcome</p>

        <a href="#" className="inline-flex space-x-2 items-center">
          <span>
            <Image className="rounded-full w-10 h-10" src="https://images.unsplash.com/photo-1542909168-82c3e7fdca5c" alt="User avatar" width={50} height={50} priority />
          </span>

          <span className="text-base font-bold">JMD Solutions Code</span>
        </a>
      </div>

      <div id="nav" className="w-full px-6 flex-1 overflow-y-auto">
        {menuItems.map(item => (
          <SidebarMenuItem key={item.path} {...item} />
        ))}
      </div>
    </div>
  );
};
