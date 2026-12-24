import { Search, Bell, UserRound } from "lucide-react";

function Topbar() {
  return (
    <header>
        <div className="flex items-center gap-2">
            <Search />
            <input className="w-full h-10"
                type="text"
                placeholder="ค้นหา..."
            />
        </div>
    </header>
  );
}

export default Topbar;