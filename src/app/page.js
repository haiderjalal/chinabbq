import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Story from '../components/Story';
import Signature from '../components/Signature';
import Menu from '../components/Menu';
import Drinks from '../components/Drinks';
import ArTeaser from '../components/ArTeaser';
import Visit from '../components/Visit';

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <Story />
      <Signature />
      <Menu />
      <Drinks />
      <ArTeaser />
      <Visit />
    </main>
  );
}
