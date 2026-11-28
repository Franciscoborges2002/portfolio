import { Routes, Route } from "react-router";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/HeaderComponent";
import { Footer } from "@/components/FooterComponent";
import InfoAside from "@/components/InfoAsideComponent";
import PortfolioPage from "@/pages/PortfolioPage";
import ProjectsPage from "@/pages/ProjectsPage";
import ArticlesPage from "@/pages/ArticlesPage";
import ArticleDetailPage from "@/pages/ArticleDetailPage";
import BooksPage from "@/pages/BooksPage";
import NotFound from "@/pages/NotFoundPage";

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <Header />
      {/* pt-20 clears the fixed header; it's the only top spacing, so every page starts at the same height */}
      <main className="pt-20 pb-20 grid lg:grid-cols-[20rem_1fr] xl:grid-cols-[22rem_1fr] lg:gap-6 lg:px-10 xl:px-16">
        <div className="w-full">
          <InfoAside />
        </div>
        <div className="min-w-0">
          <Routes>
            <Route path="/" element={<PortfolioPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/articles" element={<ArticlesPage />} />
            <Route path="/articles/:slug" element={<ArticleDetailPage />} />
            <Route path="/books" element={<BooksPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </ThemeProvider>
  );
}
