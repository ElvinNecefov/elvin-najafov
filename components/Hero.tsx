import Image from "next/image";

export default function Hero() {
  return (
    <div className="flex-shrink-0 p-8 text-center border-b border-gray-200">
        <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-4 border-primary/20 border-emerald-500/20">
            <Image
                className="w-full h-full object-cover object-top"
                src="/profil.jpeg"
                alt="my_logo"
                width={100}
                height={20}
                priority
            />
        </div>

        <h2 className="text-xl font-display font-bold text-dark text-gray-900 mb-1" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>Elvin Necefov</h2>
        <p className="text-sm text-gray-600">Front-End Developer</p>
    </div>
  );
}


