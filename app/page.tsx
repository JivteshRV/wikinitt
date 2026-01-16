import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: "24px" }}>
      <h1>WikiNITT</h1>
      <p>Wikipedia for NIT Trichy</p>

      <hr style={{ margin: "20px 0" }} />

      <h2>Categories</h2>
      <ul style={{ listStyleType: "disc", paddingLeft: "20px" }}>
        <li>
          <Link href="/articles/pragyan">Pragyan</Link>
        </li>
        <li>
          <Link href="/articles/departments">Departments</Link>
        </li>
        <li>
          <Link href="/articles/hostels">Hostels</Link>
        </li>
        <li>
          <Link href="/articles/student-life">Student Life</Link>
        </li>
      </ul>
    </main>
  );
}
