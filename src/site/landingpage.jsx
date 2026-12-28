import SnowFlake from "@/components/snowFlake";
//import TargetCursor from "@/components/TargetCursor";
import AnimatedContent from "@/components/AnimatedContent";
import TextType from "@/components/TextType";
import "@/responsive.css";
//import DiscordStatus from "@/components/discordMystatus";
import { useState } from "react";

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
};

function Landingpage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-black">
      <SnowFlake />

      <div className="relative z-10">
        <AnimatedContent
          distance={100}
          direction="vertical"
          duration={0.8}
          ease="power3.out"
          blur={0}
          stagger={0.08}
          threshold={0.1}
        >
          <div className="mt-10 flex w-full flex-col gap-8 px-4 text-white sm:mt-20 sm:px-8 lg:flex-row">
            <section className="flex min-w-0 flex-1 flex-col items-start gap-4 text-left text-lg sm:text-2xl">
              <p className="font-bold text-(--color-purple)">// szia, a nevem</p>
              <TextType
                {...TypeT}
                className="text-5xl font-bold"
                text={["Mate"]}
                typingSpeed={200}
                pauseDuration={5000}
                deleteMode="backspace"
                mistakes={0}
              />
              <TextType
                {...TypeT}
                text={['printf("Szia, Máté vagyok.")', "Kódolok. Alkotok.", "Mate.exe is running..."]}
                typingSpeed={75}
                pauseDuration={300}
                deleteMode="select"
                mistakes={1}
              />
              <p>
                Mivel foglalkozom?
                <br />
                Egyelőre semmivel, csak kódolok.
              </p>
            </section>

            <section className="flex min-w-0 flex-1 flex-col">
              <div className="flex min-h-65 w-full max-w-100 flex-col border border-[#3C0061] bg-black shadow-[10px_10px_#3C0061]">
                <div className="flex h-10 shrink-0 items-center bg-(--color-purple) px-4">
                  <h3>
                    <strong className="pr-2">•••</strong>mate@portfolio
                  </h3>
                </div>
                <div className="flex flex-col gap-1 p-4 text-left font-mono">
                  <p className="text-(--color-purple)">$ whoami</p>
                  <p>N.Máté</p>

                  <p className="mt-2 text-(--color-purple)">$ cat skills.txt</p>
                  <p>Click to open....</p>

                  <p className="mt-2 text-(--color-purple)">$ echo $STATUS</p>
                  {/* <DiscordStatus /> */}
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