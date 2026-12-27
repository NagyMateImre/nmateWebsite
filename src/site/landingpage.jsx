import SnowFlake from "@/components/snowFlake";
//import TargetCursor from "@/components/TargetCursor";
function Landingpage() {
  return (
    <>
    {/*<div>
        <TargetCursor
            targetSelector=".cursor-target, button, a, [role='button']"
            spinDuration={2}
            hoverDuration={0.2}
            size={36}
            cornerSize={12}
            thickness={3}
            padding={6}
            dotSize={4}
            cursorColor="#ffffff"
            cursorColorOnTarget="#ffffff"
            blendMode="difference"
            parallaxOn
            matchRadius
            showLabel
            clickEffect
            hideDefaultCursor
          />
          <div/>*/}

        <div className="fixed inset-0 z-0 bg-black">
        <SnowFlake/>
        <div className="absolute inset-0 grid place-items-center">
            <h1 className="text-5xl font-bold text-white">Mate</h1>
        </div>
        </div>
    </>  
    );
}

export default Landingpage;