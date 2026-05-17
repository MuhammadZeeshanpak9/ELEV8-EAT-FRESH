"use client";

export function Footer({ brandName }: { brandName: string }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-6 text-center border-t border-gray-100 z-10 relative bg-white/50 backdrop-blur-md mt-20">
      <p className="text-sm text-gray-400">
        &copy; {currentYear} {brandName}. All rights reserved.
      </p>
      <div className="mt-2 flex justify-center gap-4 text-xs text-gray-400">
        <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
      </div>
    </footer>
  );
}
