import { useEffect, useState } from "react";

const ID = "467991050011672598";

export default function DiscordStatus() {
  const [status, setStatus] = useState("betöltés...");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`https://api.lanyard.rest/v1/users/${ID}`);
        const json = await res.json();
        setStatus(json.success ? json.data.discord_status : "ismeretlen");
        console.log(json)
      } catch {
        setStatus("ismeretlen");
      }
    };

    load();
    const timer = setInterval(load, 15000);
    return () => clearInterval(timer);
  }, []);

  return <p>$ discord --status: {status}</p>;
}