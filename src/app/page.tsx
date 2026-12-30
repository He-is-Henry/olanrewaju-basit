import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Stack } from "@/components/Stack";
import { Projects } from "@/components/Projects";
import { LatestPosts } from "@/components/LatestPosts";
import { Achievements } from "@/components/Achievements";
import { Connect } from "@/components/Connect";

const Divider = () => <div className="divider"><hr /></div>;

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Divider />
        <About />
        <Divider />
        <Stack />
        <Divider />
        <Projects />
        <Divider />
        <LatestPosts />
        <Achievements />
        <Divider />
        <Connect />
      </main>
    </>
  );
}