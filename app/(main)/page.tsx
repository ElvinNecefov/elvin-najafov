import Image from "next/image";
import Link from "next/link";
import { IoCodeSlashOutline } from "react-icons/io5";
import { FiSmartphone } from "react-icons/fi";
import { IoMdRocket } from "react-icons/io";




export default function Home() {

  const allTechnology = [
    {
      label : "React"
    },
    {
      label : "TypeScript"
    },
    {
      label : "Tailwind CSS"
    },
    {
      label : "Next.js"
    },
    {
      label : "JavaScript"
    },
    {
      label : "HTML/CSS"
    }
  ]

  const allHomeInfo = [
    {
      icon : <IoCodeSlashOutline />,
      title : "Təmiz Kod",
      desc : "Oxunaqlı, təmiz və genişlənə bilən kod yazıram. Hər bir sətir diqqətlə düşünülür."
    },
    {
      icon : <FiSmartphone />,
      title : "Responsive Dizayn",
      desc : "Bütün cihazlarda mükəmməl görünən və işləyən veb tətbiqlər yaradıram."
    },
    {
      icon : <IoMdRocket />,
      title : "Sürətli Performans",
      desc : "Optimallaşdırılmış və sürətli yüklənən tətbiqlər üçün ən yaxşı təcrübələri tətbiq edirəm."
    }
  ]

  return (
   <>
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20"></div> */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 via-cyan-500/20 to-amber-500/20"></div>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-40"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <div style={ {opacity: 1,  transform: "none"}}>

            <div className="inline-block px-4 py-2 bg-primary/10 bg-[#10b9811a] rounded-full mb-6">
              <span className="text-primary text-emerald-500 font-medium text-sm">Front-End Developer</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 text-dark mb-6 leading-tight">
              Yaradıcı Veb
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-cyan-500 to-amber-500 from-primary via-secondary to-accent">Həllər</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">Müasir texnologiyalardan istifadə edərək gözəl və funksional veb tətbiqlər yaradıram. Hər bir layihə unikal və istifadəçi dostu olmalıdır.</p>

            <div className="flex flex-wrap gap-4 mb-8">
              {
                allTechnology.map( (item, index) => (
                  <span key={index} style={ {opacity: 1,  transform: "none"}} className="px-4 py-2 bg-white rounded-lg text-sm font-medium text-gray-700 shadow-sm border border-gray-200">{item.label}</span>
                ))
              }
            </div>

            <div className="flex flex-wrap gap-4">
              <Link href="/portfolio" className="px-8 py-4 bg-primary bg-emerald-500 text-white rounded-lg font-medium hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer">Portfolio-ya Bax</Link>
              <Link href="/contact" className="px-8 py-4 bg-white text-dark text-slate-900 rounded-lg font-medium hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl border border-gray-200 whitespace-nowrap cursor-pointer">Əlaqə Saxla</Link>
            </div>

          </div>

          {/* <div className="relative" style={ {opacity: 1,  transform: "none"}}>
            <Image
              className="w-full h-full object-cover object-top"
              src="/profil.jpeg"
              alt="my_logo"
              width={100}
              height={20}
              priority
            />
          </div> */}

        </div>
      </div>

    </section>

    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16" style={ {opacity: 1,  transform: "none"}}>
          <h2 className="text-4xl md:text-5xl font-bold text-dark text-slate-900 mb-4">Niyə Mənimlə İşləməlisiniz?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Müasir texnologiyalar və ən yaxşı təcrübələrlə layihələrinizi həyata keçirirəm</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {
              allHomeInfo.map( (item, index) => (
                <div key={index} style={ {opacity: 1,  transform: "none"}} className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-200 hover:shadow-xl transition-all duration-300 group">
                  <div className="w-14 h-14 flex items-center justify-center bg-gradient-to-br from-emerald-500 to-cyan-500  from-primary to-secondary rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
                    <i className="text-2xl text-white">{item.icon}</i>
                  </div>

                  <h3 className="text-xl font-semibold text-dark text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              ))
            }
        </div>

      </div>
    </section>
   </>
  );
}
