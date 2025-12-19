import BlurText from "@/components/BlurText";
import MagnetLines from "@/components/MagnetLines";

export default function HomePage() {
  return (
    <main style={{ padding: "40px" }}>
      <h1>
        <BlurText text="Welcome to the Assignment" />
      </h1>

      <p>
        <BlurText
          text="Hover over this text to reveal it"
          blurAmount={8}
        />
      </p>

      <section style={{ marginTop: "60px" }}>
        <h3>Magnetic Lines</h3>
        <MagnetLines lines={6} />
      </section>
    </main>
  );
}
