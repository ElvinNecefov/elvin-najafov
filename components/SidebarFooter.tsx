import Link from "next/link";
import { FaGithub , FaLinkedinIn } from "react-icons/fa";

export default function SidebarFooter() {
    const allSocial = [
        { id : 1, href : "https://github.com/ElvinNecefov", icon : <FaGithub /> },
        { id : 2, href : "https://az.linkedin.com/", icon : <FaLinkedinIn /> }
    ]
  return (
    <div className="flex-shrink-0 p-6 border-t border-gray-200">
        <div className="flex justify-center space-x-3">
            {
                allSocial.map( (item) => (
                    <Link key={item.id} href={item.href} className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-lg text-gray-600 hover:text-white hover:bg-primary transition-all duration-300 cursor-pointer">
                        <i className="text-lg">{item.icon}</i>
                    </Link>
                ))
            }
        </div>
    </div>
  );
}
