import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center gap-6 mb-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-brand-orange flex items-center justify-center">
              <span className="text-xl">🐾</span>
            </div>
            <span className="font-heading font-bold text-2xl text-white">
              Canovet
            </span>
          </Link>
          
          <p className="text-gray-400 max-w-sm">
            Connecting pet parents with trusted pet care professionals across India. 
            Your pet&apos;s care, all in one place.
          </p>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-center items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Canovet. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;