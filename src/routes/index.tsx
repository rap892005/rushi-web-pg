import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/portfolio/About";
import { Background } from "@/components/portfolio/Background";
import { Contact, Footer } from "@/components/portfolio/Contact";
import { Experience } from "@/components/portfolio/Experience";
import { Hero } from "@/components/portfolio/Hero";
import { Navbar } from "@/components/portfolio/Navbar";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";
import { toProjectFilter, type ProjectFilter } from "@/lib/portfolio-data";

const TITLE = "Rushi Patel · Cloud Support & Infrastructure Portfolio";
const DESCRIPTION =
  "Rushi Patel, final-year B.Tech Computer Engineering student. AWS cloud infrastructure, Linux and Docker administration, networking, internships, projects and certifications.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { filter?: string } => {
    const filter = search["filter"];
    return typeof filter === "string" ? { filter } : {};
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { filter } = Route.useSearch();
  const navigate = Route.useNavigate();

  const setFilter = (next: ProjectFilter) => {
    void navigate({
      to: ".",
      search: next === "all" ? {} : { filter: next },
      replace: true,
      resetScroll: false,
    });
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <Background />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects filter={toProjectFilter(filter)} onFilterChange={setFilter} />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
