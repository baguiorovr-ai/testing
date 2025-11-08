import { useState } from 'react';
import { Home } from './components/Home';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Menu } from 'lucide-react';
import { Button } from './components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from './components/ui/sheet';

type Page = 'home' | 'about' | 'contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavigation = (page: Page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xl">G</span>
              </div>
              <h1 className="text-pink-600">Grace's DIY Crafts</h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-6">
              <button
                onClick={() => handleNavigation('home')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  currentPage === 'home'
                    ? 'bg-pink-500 text-white'
                    : 'text-gray-700 hover:bg-pink-100'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => handleNavigation('about')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  currentPage === 'about'
                    ? 'bg-pink-500 text-white'
                    : 'text-gray-700 hover:bg-pink-100'
                }`}
              >
                About
              </button>
              <button
                onClick={() => handleNavigation('contact')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  currentPage === 'contact'
                    ? 'bg-pink-500 text-white'
                    : 'text-gray-700 hover:bg-pink-100'
                }`}
              >
                Contact
              </button>
            </nav>

            {/* Mobile Menu */}
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="outline" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <nav className="flex flex-col space-y-4 mt-8">
                  <button
                    onClick={() => handleNavigation('home')}
                    className={`px-4 py-3 rounded-lg transition-colors text-left ${
                      currentPage === 'home'
                        ? 'bg-pink-500 text-white'
                        : 'text-gray-700 hover:bg-pink-100'
                    }`}
                  >
                    Home
                  </button>
                  <button
                    onClick={() => handleNavigation('about')}
                    className={`px-4 py-3 rounded-lg transition-colors text-left ${
                      currentPage === 'about'
                        ? 'bg-pink-500 text-white'
                        : 'text-gray-700 hover:bg-pink-100'
                    }`}
                  >
                    About
                  </button>
                  <button
                    onClick={() => handleNavigation('contact')}
                    className={`px-4 py-3 rounded-lg transition-colors text-left ${
                      currentPage === 'contact'
                        ? 'bg-pink-500 text-white'
                        : 'text-gray-700 hover:bg-pink-100'
                    }`}
                  >
                    Contact
                  </button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {currentPage === 'home' && <Home />}
        {currentPage === 'about' && <About />}
        {currentPage === 'contact' && <Contact />}
      </main>

      {/* Footer */}
      <footer className="bg-white mt-16 py-8 border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-600">
          <p>© 2025 Grace's DIY Crafts. Made with love and creativity.</p>
        </div>
      </footer>
    </div>
  );
}
