import { HeroSection } from '../src/components/home/HeroSection';
import { ValueSection } from '../src/components/home/ValueSection';
import { HowItWorks } from '../src/components/home/HowItWorks';
import { DepartmentCatalog } from '../src/components/departments/DepartmentCatalog';

// Static prerendering inserts metadata before the GTM verification iframe.
export const dynamic = 'force-dynamic';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ValueSection />
      <HowItWorks />
      <DepartmentCatalog />
    </>
  );
}
