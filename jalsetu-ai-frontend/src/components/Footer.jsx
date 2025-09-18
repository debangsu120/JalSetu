export default function Footer() {
    return (
      <footer className="bg-black border-t border-gray-800 py-6 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-6 text-gray-400 text-sm">
          
          {/* Left - Logo */}
          <div className="mb-4 md:mb-0">
            <span className="font-bold text-white">JalSetu AI</span> © {new Date().getFullYear()}
          </div>
  
          {/* Right - Links */}
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition">About</a>
            <a href="#" className="hover:text-white transition">Docs</a>
            <a href="#" className="hover:text-white transition">Contact</a>
          </div>
        </div>
      </footer>
    );
  }
  