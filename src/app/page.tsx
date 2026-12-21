import { Book } from "@/components/blog/Book";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/hero/Hero";
import { Stage } from "@/components/stage/Stage";
import { Story } from "@/components/story/Story";
import { getPostSummaries } from "@/lib/posts";

/** The year in the footer, read once when the page is built. */
const YEAR = new Date().getFullYear();

export default function Home() {
  return (
    <>
      <main>
        <Stage>
          <Hero />
          <Story />
        </Stage>
        <Book posts={getPostSummaries()} />
      </main>
      <Footer year={YEAR} />
    </>
  );
}
