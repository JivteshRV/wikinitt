import Link from "next/link";
import { autoLink } from "@/utils/autoLink";

export default function PragyanPage() {
  return (
    <main style={{ padding: "24px" }}>
      <h1>Pragyan</h1>

      <p>
        {autoLink(
          "Pragyan is the annual technical festival of National Institute of Technology, Tiruchirappalli."
        )}
      </p>

      <h2>About</h2>
      <p>
        {autoLink(
          "Pragyan features workshops, competitions, lectures, and exhibitions that attract students from across India."
        )}
      </p>

      <h2>Significance</h2>
      <p>
        {autoLink(
          "The festival promotes innovation, creativity, and technical excellence among students."
        )}
      </p>
    </main>
  );
}
