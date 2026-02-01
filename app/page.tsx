import VideoHero from './components/sections/VideoHero';
import UpcomingEvents from './components/sections/UpcomingEvents';
import EventMap from './components/sections/EventMap';
import PartnerCarousel from './components/sections/PartnerCarousel';
// import Hero from './components/sections/Hero'; // Original hero (kept for reference)

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-black gap-y-20">
      <VideoHero />
      <UpcomingEvents />
      <PartnerCarousel />
      <EventMap />
      {/* Additional sections can be added here */}
    </main>
  );
}
