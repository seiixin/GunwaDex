import NavigationBar from "@/Components/NavigationBar";

export default function AuthenticatedLayout({ children }) {
  // Placeholder for future authenticated-only layout (e.g., dashboard)
  return (
    <>
      <NavigationBar />
      <main className="page-container">{children}</main>
    </>
  );
}
