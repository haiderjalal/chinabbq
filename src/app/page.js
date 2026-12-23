import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Story from '../components/Story';
import Menu from '../components/Menu';
import Gallery from '../components/Gallery';
import ArTeaser from '../components/ArTeaser';
import Drinks from '../components/Drinks';
import Reservation from '../components/Reservation';
import LocationHours from '../components/LocationHours';

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <Story />
      <Menu />
      <Gallery />
      <ArTeaser />
      <Drinks />
      <Reservation />
      <LocationHours />
    </main>
  );
}
