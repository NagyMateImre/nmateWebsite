import SnowFlake from "@/components/snowFlake";
//import TargetCursor from "@/components/TargetCursor";
import AnimatedContent from "@/components/AnimatedContent";
import TextType from "@/components/TextType";

function Landingpage() {
  return (
    <div className="fixed inset-0 z-0 bg-black">
      <SnowFlake />

      {/* szövegréteg a hó fölött */}
      <div className="absolute inset-0 z-50 grid place-items-center pointer-events-none">
        <AnimatedContent
          distance={100}
          direction="vertical"
          duration={0.8}
          ease="power3.out"
          blur={0}
          stagger={0.08}
          threshold={0.1}
        >
          <div className="flex flex-col items-center gap-4 text-white">
            <TextType
              text={["Szia, Máté vagyok.", "Kódolok. Alkotok.", "Máté.exe fut..."]}
              typingSpeed={75}
              pauseDuration={1500}
              deletingSpeed={50}
              deleteMode="backspace"
              typeEffect="none"
              mistakes={0}
              cursorStyle="underscore"
              cursorGlide
              showCursor
              cursorColor="currentColor"
              prefixColor="currentColor"
              cursorBlinkDuration={0.5}
              cursorCharacter="_"
              prefix=""
            />
            <h1 className="text-5xl font-bold">Mate</h1>
          </div>
        </AnimatedContent>
      </div>
    </div>
  );
}

export default Landingpage;