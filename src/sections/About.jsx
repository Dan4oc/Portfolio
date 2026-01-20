import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Sauberer Code",
    description:
      "Übersichtliche Struktur und gute Lesbarkeit als Grundlage für lernbare und wartbare Anwendungen.",
  },
  {
    icon: Rocket,
    title: "Einfache Lösungen",
    description:
      "Fokus auf grundlegende Performance, saubere Umsetzung und benutzerfreundliche Anwendungen.",
  },
  {
    icon: Users,
    title: "Zusammenarbeit",
    description: "Gemeinsame Arbeit im Team zur Umsetzung von Ideen.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Interesse an neuen Technologien und modernen Entwicklungsansätzen.",
  },
];


export const About = () => {
    return ( 
    <section id="about" className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Left Column */}
                <div className="space-y-8">
                    <div className="animate-fade-in">
                    <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">Über mich</span>
                </div>

                <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
                    Die Zukunft bauen, 
                    <span className="font-serif italic font-normal text-white">
                        {" "}
                         Komponente für Komponente.</span>
                </h2>
                <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
                    <p>
                        Ich bin ein angehender Entwickler und befinde mich derzeit auf der Suche 
                        nach einem Ausbildungsplatz im Bereich der Anwendungsentwicklung. Ich habe einen 
                        Masterabschluss in Rechtswissenschaften. Nach meinem Umzug nach Deutschland 
                        konnte mein Abschluss jedoch nicht anerkannt werden. Für mich stellte dies 
                        kein Hindernis dar, sondern eine Chance für eine berufliche Weiterentwicklung in einem 
                        Bereich, für den ich mich schon lange interessiere.
                    </p>
                    <p>
                        Bereits vor meinem Umzug begann ich, Programmieren zu lernen, und betrachtete 
                        die IT als zukünftiges Berufsfeld. In Deutschland habe ich diesen Weg konsequent 
                        weiterverfolgt: Innerhalb kurzer Zeit erwarb ich ein Sprachzertifikat auf dem Niveau 
                        B2 und arbeite weiterhin aktiv an der Verbesserung meiner sprachlichen sowie 
                        technischen Fähigkeiten.
                    </p>
                    <p>
                        Derzeit beschäftige ich mich intensiv mit Webentwicklung, modernen Technologien 
                        und Programmiersprachen, um eine solide praktische Grundlage für eine Karriere in 
                        der IT aufzubauen. Ich bin motiviert, diszipliniert und daran interessiert, in einer 
                        realen Arbeitsumgebung zu lernen, in der ich mich fachlich weiterentwickeln und 
                        einen Mehrwert für das Team schaffen kann.
                    </p>
                </div>

                <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
                    <p className="text-lg font-medium italic text-foreground">
                        "Meine Mission ist es, digitale Erlebnisse zu schaffen, die nicht nur funktional sind, 
                        sondern wirklich begeistern – Produkte, die Nutzer gerne verwenden und Entwickler 
                        gerne pflegen."
                    </p>
                </div>
            </div>
                {/* Right Column - Hilights */}
                <div className="grid sm:grid-cols-2 gap-6">
                    {highlights.map((item, idx) => (
                        <div 
                        key={idx} 
                        className="glass p-6 rounded-2xl animate-fade-in" 
                        style={{ animationDelay: `${(idx + 1) * 100}ms` }}
                        >
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                                <item.icon className="w-6 h-6 text-primary"/>
                            </div>
                            <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                            <p className="text-sm text-muted-foreground">
                                {item.description}
                                </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
    );
};