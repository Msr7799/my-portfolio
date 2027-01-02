import type { Metadata } from "next";
import { entries, origin } from "@/directory";
import { projectPath, projects } from "@/lib/projects";
import HomeContent from "./HomeContent";

const person = origin + "/#person";
const name = (ar: boolean) => ar ? "محمد الرميحي" : "Mohamed Alromaihi";
const home = (ar: boolean) => ar ? "/ar" : "/";
const pathFor = (i: number, ar: boolean) => i < 0 ? home(ar) : (ar ? "/ar/" : "/") + entries[i][0];
function Json({value}: {value: object}) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(value).replace(/</g,"\\u003c")}} />;
}
export function Identity() {
  return <Json value={{"@context":"https://schema.org","@type":"Person","@id":person,
    name:name(false),alternateName:[name(true),"محمد سعود الرميحي","Mohamed Saud Alromaihi","Msr7799"],
    url:origin+"/",image:origin+"/assets/My-pics/1.png",sameAs:["https://github.com/Msr7799"],
    jobTitle:"Software Developer",address:{"@type":"PostalAddress",addressCountry:"BH"},
    knowsAbout:["Web development","Android","Game development","Cybersecurity","AI","Kotlin","Next.js","Flutter"]}} />;
}
export function pageMeta(i: number, ar: boolean): Metadata {
  const title = i < 0 ? (ar ? "محمد الرميحي | مبرمج مواقع وتطبيقات وألعاب في البحرين" : "Mohamed Alromaihi | Web, App & Game Developer in Bahrain")
    : entries[i][ar ? 2 : 1] + " | " + name(ar);
  const description = i < 0 ? (ar ? "موقعي الشخصي لعرض خدمات تطوير المواقع وتطبيقات أندرويد والألعاب في البحرين. تصفح أعمالي المنشورة وتواصل معي لمناقشة مشروعك." : "Explore my bilingual websites, Android apps and mobile games built in Bahrain. Try Scanner Plus X and Brick Breaker Ball or get in touch about your project.") : entries[i][ar ? 4 : 3];
  const url = origin + pathFor(i,ar);
  const images = [origin+"/assets/My-pics/1.png"];
  return {title,description,authors:[{name:name(ar)}],alternates:{canonical:url,languages:{
    en:origin+pathFor(i,false),ar:origin+pathFor(i,true),"x-default":origin+pathFor(i,false)}},
    openGraph:{title,description,url,locale:ar?"ar_BH":"en_BH",type:i<0?"profile":"website",images},
    twitter:{card:"summary_large_image",title,description,images}};
}
function Directory({ar,skip=-1}:{ar:boolean;skip?:number}) {
  const cards = [
    ...entries.flatMap((row, i) => i === skip ? [] : [{ href: pathFor(i, ar), title: row[ar ? 2 : 1], description: row[ar ? 4 : 3], service: true }]),
    ...projects.filter(project => ["brick-breaker-ball", "scanner-plus-x"].includes(project.slug)).map(project => ({
      href: projectPath(project.slug, ar), title: ar ? project.titleAr : project.title,
      description: ar ? project.descriptionAr : project.description, service: false,
    })),
  ];
  return <section className="relative z-10 mx-auto max-w-6xl px-6 py-14">
    <h2 className="mb-7 text-3xl font-bold">{ar?"خدماتي ومشاريعي في البحرين":"Services and projects in Bahrain"}</h2>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
      {cards.map(card => <a key={card.href} href={card.href}
        className={"rounded-2xl border border-[var(--border-color)] bg-[var(--background-card)] p-6 transition-colors hover:border-[var(--accent)] "+(skip<0&&card.service?"lg:col-span-2":"lg:col-span-3")}>
        <h3 className="text-xl font-semibold text-[var(--accent)]">{card.title} {ar?"←":"→"}</h3>
        <p className="mt-3 leading-7 text-[var(--foreground-muted)]">{card.description}</p>
      </a>)}
    </div>
  </section>;
}
export function Landing({ar}:{ar:boolean}) {
  return <HomeContent><Json value={{"@context":"https://schema.org","@type":"ProfilePage",url:origin+home(ar),inLanguage:ar?"ar":"en",mainEntity:{"@id":person}}}/><Directory ar={ar}/></HomeContent>;
}
export function Detail({i,ar}:{i:number;ar:boolean}) {
  const row=entries[i], label=row[ar?2:1], url=origin+pathFor(i,ar);
  const link=row[9].startsWith("/") && ar ? "/ar"+row[9] : row[9];
  const schema = {"@type":"Service",provider:{"@id":person},areaServed:"Bahrain",serviceType:label};
  return <main className="relative z-10 mx-auto max-w-5xl px-2 pb-16">
    <Json value={{"@context":"https://schema.org","@graph":[{...schema,name:label,url,description:row[ar?4:3]},
      {"@type":"BreadcrumbList",itemListElement:[name(ar),label].map((n,j)=>({"@type":"ListItem",position:j+1,name:n,item:j?url:origin+home(ar)}))}]}}/>
    <nav className="flex justify-between px-6 py-8 font-medium text-[var(--accent)]">
      <a href={home(ar)}>{name(ar)}</a><a href={pathFor(i,!ar)} lang={ar?"en":"ar"}>{ar?"English":"العربية"}</a>
    </nav>
    <article className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-8 text-4xl font-bold leading-tight sm:text-5xl">{label}</h1>
      {[3,5,7].map(k=><p className="mb-6 text-lg leading-9" key={k}>{row[k+Number(ar)]}</p>)}
      <div className="flex flex-wrap items-center gap-6 pt-4 font-semibold text-[var(--accent)]">
        <a className="rounded-xl border border-current px-5 py-3" href={home(ar)+"#contact"}>{ar?"تواصل معي":"Contact me"}</a>
        <a href={link}>{row[10]} {ar?"←":"→"}</a>
      </div>
    </article>
    <Directory ar={ar} skip={i}/>
  </main>;
}
