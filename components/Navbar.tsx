import React, { useState } from 'react';
import { Bot, Menu, X, Rocket } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { label: '工具导航', href: '#featured' },
    { label: '稳定机场推荐', href: '#network', isSpecial: true },
    { label: '深度对比', href: '#comparison' },
    { label: '保姆级教程', href: '#tutorials' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Bot className="text-blue-600 w-8 h-8 mr-2" />
            <span className="font-bold text-xl tracking-tight text-slate-900">AI 探索站</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`transition font-medium text-sm ${
                  link.isSpecial
                    ? 'text-indigo-600 font-bold hover:text-indigo-800 flex items-center'
                    : 'text-slate-600 hover:text-blue-600'
                }`}
              >
                {link.isSpecial && <Rocket className="w-4 h-4 mr-1" />}
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-slate-600 hover:text-slate-900 p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 shadow-lg absolute w-full">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-3 rounded-md text-base font-medium ${
                  link.isSpecial
                    ? 'text-indigo-600 bg-indigo-50'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600'
                }`}
              >
                {link.isSpecial && <span className="mr-2">🚀</span>}
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};