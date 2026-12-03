import { useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { AchievementsSection } from '../components/AchievementsSection';
import { BlogPreviewSection } from '../components/BlogPreviewSection';
import { AlbumPreviewSection } from '../components/AlbumPreviewSection';
import { EducationSection } from '../components/EducationSection';
import { Footer } from '../components/Footer';

export function HomePage() {
  useEffect(() => {
    document.title = 'Tilashma Neupane — Cybersecurity Practitioner & Developer';
  }, []);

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
