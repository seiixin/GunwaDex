import NavigationBar from "@/Components/NavigationBar";

export default function GuestLayout({ children }) {
  return (
    <>
      <NavigationBar />
      <main className="page-container">{children}</main>
    </>
  );
}
