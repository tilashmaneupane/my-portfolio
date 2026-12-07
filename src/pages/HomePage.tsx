import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { AchievementsSection } from '../components/AchievementsSection';
import { BlogPreviewSection } from '../components/BlogPreviewSection';
import { AlbumPreviewSection } from '../components/AlbumPreviewSection';
import { EducationSection } from '../components/EducationSection';
import { Footer } from '../components/Footer';
import { useRouteSeo } from '../hooks/useRouteSeo';

export function HomePage() {
  useRouteSeo({
    title: 'Tilashma Neupane | Developer Portfolio & Projects',
    canonicalUrl: 'https://tilashmaneupane.com.np/',
    description:
      'Tilashma Neupane — BSc. CSIT student, web developer, and cybersecurity enthusiast in Nepal. Explore projects, achievements, event albums, and tech blogs.',
  });

  return (
    <>
      <Navbar />
      <main id="top">
        <HeroSection />
        <ProjectsSection />
        <AchievementsSection />
        <BlogPreviewSection />
        <AlbumPreviewSection />
        <EducationSection />
      </main>
      <Footer variant="full" />
    </>
  );
}
