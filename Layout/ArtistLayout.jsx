import NavigationBar from "@/Components/NavigationBar";

export default function ArtistLayout({ children }) {
  // Placeholder layout specific for artists/creators
  return (
    <>
      <NavigationBar />
      <main className="page-container">{children}</main>
    </>
  );
}
