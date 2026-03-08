import Image from "next/image";


export default function About() {

  const allAboutInfo = [
    {
      label : "5+",
      title : "İl Təcrübə"
    },
    {
      label : "50+",
      title : "Tamamlanmış Layihə"
    },
    {
      label : "30+",
      title : "Məmnun Müştəri"
    },
    {
      label : "100%",
      title : "Keyfiyyət"
    },
  ]



  return (
    <>
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16" style={ {opacity: 1,  transform: "none"}}>
            <h1 className="text-5xl md:text-6xl font-bold text-dark text-slate-900 mb-6">Haqqımda</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">Müasir veb texnologiyaları ilə gözəl və funksional tətbiqlər yaradıram</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">

            <div style={ {opacity: 1,  transform: "none"}}>

              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 via-cyan-500 to-amber-500 from-primary via-secondary to-accent rounded-3xl opacity-20 blur-3xl"></div>
                <div className="relative bg-gradient-to-br from-emerald-500/10 via-cyan-500/10 to-amber-500/10 from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-8 border border-gray-200">
                  <Image
                    className="w-full h-auto object-contain rounded-2xl"
                    src="/foto.png"
                    alt="my_logo"
                    width={1200}
                    height={800}
                    priority
                  />
                </div>
              </div>

            </div>


            <div className="space-y-6" style={ {opacity: 1,  transform: "none"}}>

              <h2 className="text-3xl md:text-4xl font-bold text-dark text-slate-900">Mənim Hekayəm</h2>

              <p className="text-gray-600 leading-relaxed">
                5 ildən çox təcrübəyə malik front-end developer olaraq, müasir veb texnologiyaları ilə istifadəçi dostu və vizual cəhətdən cəlbedici tətbiqlər yaratmağa ixtisaslaşmışam.
              </p>

              <p className="text-gray-600 leading-relaxed">
                React, TypeScript, və Tailwind CSS kimi müasir texnologiyalardan istifadə edərək, hər bir layihəyə yaradıcı yanaşma və texniki mükəmməllik gətirirəm. Mənim məqsədim sadəcə kod yazmaq deyil, həm də istifadəçilər üçün unudulmaz təcrübələr yaratmaqdır.
              </p>

              <p className="text-gray-600 leading-relaxed">
                Komanda işində güclü, problem həll etmə bacarıqlarına malik və daim öyrənməyə açıq bir developerəm. Hər bir layihə mənim üçün yeni bir öyrənmə və inkişaf imkanıdır.
              </p>

              <div className="flex flex-wrap gap-3 pt-4">
                <span className="px-4 py-2 bg-[#10b9811a] text-primary text-emerald-500 rounded-lg text-sm font-medium">Yaradıcı</span>
                <span className="px-4 py-2 bg-[#06b6d41a] text-secondary text-cyan-500 rounded-lg text-sm font-medium">Detallara Diqqət</span>
                <span className="px-4 py-2 bg-[#f59e0b1a] text-accent text-amber-500 rounded-lg text-sm font-medium">Problem Həlledici</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6" style={ {opacity: 1,  transform: "none"}}>
            {
              allAboutInfo.map( (item, index) => (
                <div key={index} className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-200 text-center hover:shadow-xl transition-all duration-300">
                  <div className="text-4xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-cyan-500 to-amber-500 from-primary via-secondary to-accent mb-2">{item.label}</div>
                  <div className="text-gray-600 font-medium">{item.title}</div>
                </div>
              ))
            }
          </div>

        </div>
      </section>
    </>
  );
}
