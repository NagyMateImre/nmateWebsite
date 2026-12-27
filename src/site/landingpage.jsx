import SnowFlake from "@/components/snowFlake";
//import TargetCursor from "@/components/TargetCursor";
import AnimatedContent from "@/components/AnimatedContent";
import TextType from "@/components/TextType";
import "@/responsive.css";
import DiscordStatus from "@/components/discordMystatus"

const TypeT = {
  deletingSpeed: 50,
  typeEffect: "none",
  cursorStyle: "underscore",
  cursorGlide: true,
  showCursor: true,
  cursorColor: "currentColor",
  prefixColor: "currentColor",
  cursorBlinkDuration: 0.5,
  cursorCharacter: "_",
  prefix: "",
}

function Landingpage() {
  return (
    <div className="relative h-full overflow-hidden bg-black">
      <SnowFlake />
      <div className="absolute inset-0 flex flex-col gap-4 pointer-events-none">
        <AnimatedContent
          distance={100}
          direction="vertical"
          duration={0.8}
          ease="power3.out"
          blur={0}
          stagger={0.08}
          threshold={0.1}
        >
          <div className="flex w-full gap-8 px-8 text-white mt-20">
            <section className="flex flex-1 min-w-0 flex-col gap-4">
              <p className="text-[var(--color-purple)] font-bold text-start font">// szia, a nevem</p>
              <TextType
                {...TypeT}
                className="text-5xl font-bold text-start"
                text={["Mate"]}
                typingSpeed={200}
                pauseDuration={5000}
                deleteMode="backspace"
                mistakes={0}
              />
              <TextType
                {...TypeT}
                className=""
                text={['printf("Szia, Máté vagyok.")', "Kódolok. Alkotok.", "Mate.exe is running..."]}
                typingSpeed={75}
                pauseDuration={300}
                deleteMode="select"
                mistakes={0}
              />
              <h1>[Mivel Foglalkozok? <br />Egyenlőre semmivel csak kódolok]</h1>
            </section>

            <section className="flex flex-1 min-w-0 flex-col gap-4">
              <div className="flex w-100 max-w-full h-65 flex-col bg-black border border-(--color-purple) shadow-[10px_10px_var(--color-purple)]">
                <div className="flex h-10 shrink-0 items-center bg-(--color-purple) px-4">
                  <h3>mate@portfolio</h3>
                </div>
                <div className="flex flex-col gap-1 p-4 text-left font-mono">
                  <p className="text-(--color-purple)">$ whoami</p>
                  <p>N.Máté</p>

                  <p className="mt-2 text-(--color-purple)">$ cat skills.txt</p>
                  <p>Click to open....</p>

                  <p className="mt-2 text-(--color-purple)">$ echo $STATUS</p>
                  {/*<DiscordStatus/>*/}
                  <p>Kódolok. Alkotok.</p>
                </div>
              </div>
            </section>
          </div>
        </AnimatedContent>
      </div>
    </div>
  );
}

export default Landingpage;