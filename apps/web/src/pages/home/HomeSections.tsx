import { SceneRunway } from '@/components/scene/relay/SceneRunway';
import { About } from '@/sections/about/About';
import { Certificates } from '@/sections/certificates/Certificates';
import { Contact } from '@/sections/contact/Contact';
import { Projects } from '@/sections/projects/Projects';
import { Stack } from '@/sections/stack/Stack';

export function HomeSections() {
  return (
    <>
      <SceneRunway />
      <About />
      <SceneRunway />
      <Stack />
      <SceneRunway />
      <Projects />
      <SceneRunway />
      <Certificates />
      <SceneRunway />
      <Contact />
    </>
  );
}
