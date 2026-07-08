import { FiBell, FiHelpCircle, FiSearch, FiMail, FiUser } from 'react-icons/fi';

function Navbar() {
  return (
    <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-4 py-4 shadow-soft sm:px-6">
      <div className="flex items-center gap-3">
        <button className="inline-flex items-center gap-2 rounded-2xl border border-slate-800 bg-slate-900 px-3 py-2 text-slate-300 transition hover:border-slate-700 hover:text-white">
          <FiSearch />
          Search
        </button>
      </div>
      <div className="flex items-center gap-3 text-slate-300">
        <button className="rounded-2xl p-2 hover:bg-slate-900 hover:text-white"><FiBell /></button>
        <button className="rounded-2xl p-2 hover:bg-slate-900 hover:text-white"><FiHelpCircle /></button>
        <button className="rounded-2xl p-2 hover:bg-slate-900 hover:text-white"><FiMail /></button>
        <button className="inline-flex items-center gap-2 rounded-3xl bg-slate-900 px-3 py-2 text-sm hover:bg-slate-800">
          <FiUser />
          <span>John Doe</span>
        </button>
      </div>
    </div>
  );
}

export default Navbar;
