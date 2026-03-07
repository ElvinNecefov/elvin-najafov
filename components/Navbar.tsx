"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AiOutlineUser } from "react-icons/ai";
import { HiOutlineBriefcase } from "react-icons/hi";
import { RiGraduationCapLine , RiArticleLine , RiHome5Line } from "react-icons/ri";
import { IoCodeSlashOutline , IoMailOutline } from "react-icons/io5";
import { MdOutlineFolder } from "react-icons/md";


export default function Navbar() {

    const links = [
        { id : 1, href : "/", label : "Əsas səhifə", icon : <RiHome5Line /> },
        { id : 2, href : "/about", label : "Haqqımızda", icon : <AiOutlineUser /> },
        { id : 3, href : "/experience", label : "Təcrübə", icon : <HiOutlineBriefcase /> },
        { id : 4, href : "/education", label : "Təhsil", icon : <RiGraduationCapLine /> },
        { id : 5, href : "/skills", label : "Bacarıqlar", icon : <IoCodeSlashOutline /> },
        { id : 6, href : "/portfolio", label : "Portfolio", icon : <MdOutlineFolder /> },
        { id : 7, href : "/blog", label : "Bloq", icon : <RiArticleLine /> },
        { id : 8, href : "/contact", label : "Əlaqə", icon : <IoMailOutline /> },
    ]
    
    const pathname = usePathname();

  return (
    <nav className="flex-1 overflow-y-auto py-6 px-4">
        <ul className="space-y-2">
            {
                links.map( (item) => {
                    const isActive = pathname === item.href;
                    return (
                        <li key={item.id}>
                            <Link 
                                href={item.href} 
                                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 whitespace-nowrap cursor-pointer ${isActive ? "bg-emerald-500 text-white shadow-md" : "text-gray-700 hover:bg-gray-100"}`}>
                                <i className="text-xl w-6 h-6 flex items-center justify-center">{item.icon}</i>
                                <span className="font-medium text-sm">{item.label}</span>
                            </Link>
                        </li>
                    )
                })
            }
        </ul>
    </nav>
  );
}


