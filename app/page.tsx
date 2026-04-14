export default function Home() {
  const services = [
    {
      title: "Waschen und pflegen von Stoff-Servietten",
      image: "/images/bischofsmuetze.png",
      description:
        "Ihre Stoffservietten werden professionell gewaschen, hygienisch aufbereitet und sorgfältig gepflegt – für einen stets einwandfreien Eindruck bei Ihren Gästen.",
    },
    {
      title: "Professionelles Falten von verschiedenen Designs",
      image: "/images/bestecktasche.png",
      description:
        "Individuelle Falttechniken verleihen jedem Tisch eine besondere Note und sorgen für ein hochwertiges Gesamtbild – passend zu Ihrem Konzept oder Anlass.",
    },
    {
      title: "Abholung und Lieferung",
      image: "/images/servietten-gefaltet.png",
      description:
        "Bequeme Abholung und zuverlässige Lieferung direkt zu Ihnen – damit Sie sich voll und ganz auf Ihre Gäste konzentrieren können.",
    },
    {
      title: "Bereitstellung und Falten von Papierservietten",
      image: "/images/dreischlitz.png",
      description:
        "Auch Papierservietten werden stilvoll vorbereitet und gefaltet – ideal für Events oder Betriebe mit hohem Durchsatz.",
    },
  ];

  const targets = [
    {
      title: "Gastronomie",
      text: "Für Restaurants, die ihren Gästen bereits beim ersten Blick auf den Tisch Qualität und Sorgfalt vermitteln möchten.",
    },
    {
      title: "Caterings",
      text: "Für Caterer, die bei Events und Anlässen einen sauberen, stilvollen und professionellen Gesamteindruck schaffen wollen.",
    },
    {
      title: "Events & Hochzeiten",
      text: "Für besondere Anlässe, bei denen jedes Detail zur Atmosphäre beiträgt und einen bleibenden Eindruck hinterlassen soll.",
    },
    {
      title: "Privatpersonen",
      text: "Für Gastgeberinnen und Gastgeber, die ihre Gäste mit einem schön gedeckten Tisch und stilvollen Details begeistern möchten.",
    },
  ];

  return (
    <div
      className="min-h-screen bg-transparent text-slate-900"
      style={{ fontFamily: 'Aptos, "Segoe UI", sans-serif' }}
    >
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/stoff.png')" }}
      />
      <div className="fixed inset-0 -z-10 bg-[linear-gradient(180deg,rgba(255,255,255,0.55),rgba(245,249,255,0.72))]" />
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(11,60,140,0.16),transparent_45%)]" />

      <main>
        <section className="relative overflow-hidden">
          <div className="relative mx-auto flex max-w-6xl flex-col items-center px-6 py-16 text-center md:px-10 md:py-20">
            <img
              src="/images/logo.png"
              alt="Serviu Logo"
              className="mb-10 h-64 w-auto object-contain md:h-80"
            />

            <h1 className="mx-auto max-w-5xl text-5xl font-light leading-[1.02] tracking-[-0.05em] text-slate-950 md:text-7xl">
              Die Kunst des Serviettenfalten – Stilvolle Details für besondere Tische
            </h1>
            <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-[#0B3C8C] md:text-xl">
              Waschen, falten, und bereitstellen – professionell, zuverlässig und hochwertig
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          <div className="mb-12 flex flex-col gap-5 rounded-[2rem] border border-[#1A4FBF]/10 bg-white/84 p-8 shadow-[0_25px_60px_-35px_rgba(15,23,42,0.25)] backdrop-blur-md md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-[#1A4FBF]">Leistungen</p>
              <h2 className="mt-3 text-4xl font-light tracking-[-0.03em] text-slate-950 md:text-5xl">
                Sorgfalt, die man sieht
              </h2>
            </div>
            <p className="max-w-xl text-[#0B3C8C]">
              Ein klarer, hochwertiger Auftritt beginnt bei den Details am Tisch
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => {
              const blueBg = index === 0 || index === 2;
              return (
                <details
                  key={service.title}
                  className="overflow-hidden rounded-[1.75rem] border border-[#1A4FBF]/10 bg-white/88 shadow-sm backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[#1A4FBF]/20 hover:shadow-xl self-start"
                >
                  <summary className="cursor-pointer list-none">
                    <div className={`${blueBg ? "bg-[#0B3C8C]" : "bg-white"} p-0 overflow-hidden rounded-t-[1.75rem]`}>
                      <img
                        src={service.image}
                        alt={service.title}
                        className="block w-full h-auto scale-[1.01] object-contain transition duration-500 hover:scale-105"
                        style={blueBg ? { backgroundColor: "#0B3C8C" } : undefined}
                      />
                    </div>
                    <div className="border-t border-[#1A4FBF]/10 p-6">
                      <p className="text-lg leading-7 text-slate-900">{service.title}</p>
                    </div>
                  </summary>

                  <div className="px-6 pb-6 text-sm leading-6 text-slate-600">
                    {service.description}
                  </div>
                </details>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          <div className="rounded-[2rem] bg-gradient-to-br from-slate-950 via-[#0B3C8C] to-[#1A4FBF] px-8 py-12 text-white shadow-[0_30px_80px_-40px_rgba(11,60,140,0.55)] backdrop-blur-md md:px-12 md:py-16">
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-[0.24em] text-blue-100/70">Individuelle Lösungen für</p>
              <h2 className="mt-3 text-4xl font-light tracking-[-0.03em] md:text-5xl">
                Gastronomie, Events und private Gastgeber
              </h2>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {targets.map((target) => (
                <div
                  key={target.title}
                  className="rounded-[1.5rem] border border-white/15 bg-white/10 px-6 py-8 backdrop-blur-sm transition hover:bg-white/15"
                >
                  <p className="text-lg font-medium">{target.title}</p>
                  <p className="mt-3 text-sm leading-6 text-blue-50/85">{target.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <a
                href="#kontakt"
                className="rounded-full bg-white px-7 py-3 text-sm font-medium text-[#0B3C8C] shadow-lg transition hover:-translate-y-0.5"
              >
                Kontakt aufnehmen
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm uppercase tracking-[0.24em] text-[#1A4FBF]">Über mich</p>
            <h2 className="mt-3 text-4xl font-light tracking-[-0.03em] text-slate-950 md:text-5xl">
              Persönlicher Service mit Blick für Details
            </h2>
          </div>

          <div className="mx-auto mt-10 max-w-4xl space-y-6 rounded-[2rem] border border-[#1A4FBF]/10 bg-white/84 p-8 text-center text-lg leading-8 text-slate-600 shadow-[0_25px_60px_-35px_rgba(15,23,42,0.2)] backdrop-blur-md md:p-12">
            <p>
              Mein Name ist Elia Heinis, Inhaber von Serviu. Geboren und aufgewachsen in Basel. Ich habe eine Liebe für gutes Essen und vor allem bleibende Esserlebnisse. Das Ambiente, die Details und das vermittelte Gefühl ist mindestens so wichtig wie das Essen selber.
            </p>
            <p>
              Daher habe ich es mir zum Ziel gemacht, Gastronomen, Caterer sowie auch Privatpersonen zu unterstützen, Ihre Besucher vom ersten Eindruck an zu verzaubern. Das Falten von Servietten nimmt viel Zeit in Anspruch und ist eine simple, aber anspruchsvolle Kunst. Durch meine Dienstleistung spare ich meinen Kunden Zeit, damit Sie mehr Zeit haben für Ihre Kunden haben.
            </p>
            <p>
              Ich lege grossen Wert auf Details, Präzision und Sauberkeit. Der persönliche Kontakt, die Erreichbarkeit für meine Kunden und meine Zuverlässigkeit ist mir genauso wichtig, wie der Respekt und die Liebe für den Menschen.
            </p>
            <p className="pt-2 text-lg font-medium text-slate-900">Serviu, I serve you!</p>
          </div>
        </section>

        <section id="kontakt" className="mx-auto max-w-5xl px-6 py-24 md:px-10">
          <div className="overflow-hidden rounded-[2rem] border border-[#1A4FBF]/10 bg-white/88 shadow-[0_25px_80px_-40px_rgba(15,23,42,0.3)] backdrop-blur-md">
            <div className="px-8 py-12 text-center md:px-12 md:py-14">
              <p className="text-sm uppercase tracking-[0.24em] text-[#1A4FBF]">Kontakt</p>
              <h2 className="mt-3 text-4xl font-light tracking-[-0.03em] text-slate-950 md:text-5xl">
                Gerne komme ich persönlich vorbei
              </h2>
              <div className="mt-8 space-y-3 text-lg text-slate-700">
                <p>
                  Tel. & WhatsApp:{" "}
                  <a href="tel:+41762570545" className="underline underline-offset-4">
                    +41 76 257 05 45
                  </a>
                </p>
                <p>
                  Email:{" "}
                  <a href="mailto:info@serviu.ch" className="underline underline-offset-4">
                    info@serviu.ch
                  </a>
                </p>
                <p>
                  Instagram:{" "}
                  <a
                    href="https://instagram.com/serviu.ch"
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4"
                  >
                    serviu.ch
                  </a>
                </p>
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <a
                  href="https://wa.me/41762570545"
                  className="rounded-full px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5"
                  style={{ background: "linear-gradient(90deg, #0B3C8C 0%, #1F6FE5 55%, #58B8FF 100%)" }}
                >
                  WhatsApp Anfrage
                </a>
                <a
                  href="mailto:info@serviu.ch"
                  className="rounded-full px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5"
                  style={{ background: "linear-gradient(90deg, #0B3C8C 0%, #1F6FE5 55%, #58B8FF 100%)" }}
                >
                  E-Mail schreiben
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#1A4FBF]/10 px-6 py-8 text-center text-sm text-slate-500 md:px-10">
        © 2026 Serviu
      </footer>
    </div>
  );
}
