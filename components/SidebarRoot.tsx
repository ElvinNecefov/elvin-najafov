import Hero from "./Hero";
import Navbar from "./Navbar";
import SidebarFooter from "./SidebarFooter";


export default function SidebarRoot() {
  return (
    <aside className="hidden lg:block fixed left-0 top-0 bottom-0 w-80 bg-white border-r border-gray-200 z-40">
        <div className="flex flex-col h-full">
            <Hero />
            <Navbar />
            <SidebarFooter />
        </div>
    </aside>
  );
}
