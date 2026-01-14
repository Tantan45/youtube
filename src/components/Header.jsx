import bar from "../assets/bar.svg";
import yt from "../assets/yt.svg";
import search from "../assets/search.svg";
import mic from "../assets/mic.svg";
import plus from "../assets/plus.svg";
import bell from "../assets/bell.svg";
import Picture1 from "../assets/Picture1.jpg";

function Header({ searchTerm, setSearchTerm }) {
  return (
    <header className="h-16 flex items-center px-4 sticky top-0 z-50 bg-[#090f1f]/95 backdrop-blur-sm">
      <div className="flex items-center gap-4 w-1/4">
        <img className="h-6 cursor-pointer" src={bar} alt="menu" />
        <img className="h-6 cursor-pointer" src={yt} alt="youtube logo" />
      </div>

      <div className="flex items-center justify-center gap-4 w-2/4">
        <div className="flex w-full max-w-xl">
          <input
            className="border border-gray-300 rounded-l-full py-2 px-4 w-full focus:outline-none focus:border-blue-500 text-gray-900"
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="bg-[#090f1f] border border-l-0 border-gray-300 rounded-r-full px-5 hover:bg-[#1a202c]">
            <img className="h-5" src={search} alt="search" />
          </button>
        </div>
        <div className="bg-[#090f1f] p-2 rounded-full hover:bg-[#1a202c] cursor-pointer">
          <img className="h-5" src={mic} alt="mic" />
        </div>
      </div>

      <div className="flex items-center justify-end gap-5 w-1/4">
        <div className="flex items-center gap-1 cursor-pointer hover:bg-[#1a202c] px-3 py-2 rounded-full text-white">
          <img className="h-6" src={plus} alt="create" />
          <span className="text-sm font-medium">Create</span>
        </div>
        <img className="h-6 cursor-pointer" src={bell} alt="notifications" />
        <div className="h-8 w-8 rounded-full overflow-hidden">
          <img
            src={Picture1}
            alt="profile"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </header>
  );
}

export default Header;
