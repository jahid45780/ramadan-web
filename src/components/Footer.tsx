export default function Footer() {
  return (
    <footer className="bg-[#031c0d] text-white py-6 mt-12">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-gray-300 mb-2">🌙 Ramadan Mubarak</p>
        <p className="text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} Developed by Jahid. All rights reserved.
        </p>
      </div>
    </footer>
  );
}