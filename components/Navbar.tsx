export default function Navbar() {
  return (
    <nav
      style={{
        padding: "12px 24px",
        borderBottom: "1px solid #ccc",
        display: "flex",
        gap: "20px",
      }}
    >
      <strong>WikiNITT</strong>
      <span>Home</span>
      <span>Departments</span>
      <span>Hostels</span>
      <span>Student Life</span>
    </nav>
  );
}
