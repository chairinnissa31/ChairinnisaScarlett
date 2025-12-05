export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-md px-10 py-4 flex justify-between items-center">
      <h1 className="text-pink-500 font-bold text-2xl">Scarlett</h1>

      <ul className="flex gap-8 text-sm font-medium">
        <li className="hover:text-pink-500 cursor-pointer">Home</li>
        <li className="hover:text-pink-500 cursor-pointer">Products</li>
        <li className="hover:text-pink-500 cursor-pointer">About</li>
        <li className="hover:text-pink-500 cursor-pointer">Contact</li>
      </ul>
    </nav>
  );
}
