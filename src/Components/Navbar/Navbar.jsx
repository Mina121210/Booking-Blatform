export default function Navbar({ onLogoClick }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="flex h-17 items-center justify-between px-8 lg:px-15">
        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={onLogoClick}
        >
          <span className="flex items-center justify-between rounded-xl text-2xl shadow-sm">
            ✈️
          </span>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Travel<span className="text-blue-800">Go</span>
          </h1>
        </div>
      </div>
    </header>
  );
}