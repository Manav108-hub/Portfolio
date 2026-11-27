import MobileAbout from "./MobileAbout";
import MobileBlogs from "./MobileBlogs";
import MobileContact from "./MobileContact";
import MobileHero from "./MobileHero";
import MobileJourney from "./MobileJourney";
import MobileNav from "./MobileNav";
import MobileProjects from "./MobileProjects";
import MobileSkills from "./MobileSkills";

/* Phone layout. Section order matches desktop. */
export default function MobileLanding() {
  return (
    <div className="m-root">
      <main>
        <MobileHero />
        <MobileAbout />
        <MobileSkills />
        <MobileProjects />
        <MobileJourney />
        <MobileBlogs />
        <MobileContact />
      </main>
      <MobileNav />
    </div>
  );
}
