import React from "react";
import { useUser, useClerk } from "@clerk/clerk-react";
import { Link, NavLink } from "react-router-dom";
import { Eraser, FileText, Hash, House, Image, LogOut, Scissors, SquarePen, Users } from "lucide-react";

const navItems = [
    {to: '/ai', label: 'Dashboard', Icon: House },
    {to: '/ai/write-article', label: 'Write Article', Icon: SquarePen },
    {to: '/ai/blog-titles', label: 'Blog Titles', Icon: Hash },
    {to: '/ai/generate-images', label: 'Generate Images', Icon: Image },
    {to: '/ai/remove-background', label: 'Remove Background', Icon: Eraser },
    {to: '/ai/remove-object', label: 'Remove Object', Icon: Scissors },
    {to: '/ai/review-resume', label: 'Review Resume', Icon: FileText },
    {to: '/ai/community', label: 'Community', Icon: Users },
]


const Sidebar = ({ sidebar, setSidebar }) => {
  const { user } = useUser();
  const { signOut, openUserProfile } = useClerk();

  return (
    <div
      className={`w-60 bg-white border-r border-gray-200 flex flex-col justify-between items-center transition-all duration-300 ease-in-out
      absolute top-16 bottom-0 z-40 ${sidebar ? 'translate-x-0' : '-translate-x-full'} sm:static sm:translate-x-0 sm:top-auto sm:bottom-auto`}
    >
      <div className="my-7 w-full">
        <img src={user.imageUrl} alt="User avatar" className="w-12 h-12 rounded-full mx-auto" />
        <h1 className="mt-1 text-center font-medium">{user.fullName}</h1>
        <div className="px-6 mt-5 text-sm text-gray-600 font-medium">
            {navItems.map(({ to, label, Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/ai'}
                onClick={() => setSidebar(false)}
                className={({ isActive }) =>
                  `px-3.5 py-2.5 flex items-center gap-3 rounded ${
                    isActive ? 'bg-gradient-to-r from-[#3C81F6] to-[#9234EA] text-white' : 'hover:bg-gray-100'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-600'}`} />
                    <span>{label}</span>
                  </>
                )}
              </NavLink>
            ))}
        </div>
      </div>
        <div className="w-full border-t border-gray-200 p-4 px-7 flex items-center justify-between">
            <div onClick={openUserProfile} className="flex gap-2 items-center cursor-pointer">
                <img src={user.imageUrl} alt="" className="w-8 rounded-full " />
                <div>
                    <h1 className="text-sm font-medium">{user.fullName}</h1>
                    <p className="text-xs text-gray-500">Premium</p>
                </div>
            </div>
            <button onClick={signOut} aria-label="Sign out" className="p-1">
              <LogOut className="w-5 h-5 text-gray-400 hover:text-gray-700 transition-colors cursor-pointer" />
            </button>
        </div>
    </div>
  )
};

export default Sidebar;
