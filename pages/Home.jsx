import FeaturedStories from "@/Components/Homepage/FeaturedStories";
import NewEpisodes from "@/Components/Homepage/NewEpisodes";
import ForYou from "@/Components/Homepage/ForYou";
import AllStories from "@/Components/Homepage/AllStories";

export default function Home() {
  return (
    <>
      <FeaturedStories />
      <NewEpisodes />
      <ForYou />
      <AllStories />
    </>
  );
}
