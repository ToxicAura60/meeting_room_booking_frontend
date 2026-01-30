import { useEffect, useState } from "react";
import Digit from "./digit";

export default function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);



  const h = time.getHours().toString().padStart(2, "0");
  const m = time.getMinutes().toString().padStart(2, "0");
  const s = time.getSeconds().toString().padStart(2, "0");

  const [h1, h2, m1, m2, s1, s2] = [...h, ...m, ...s].map(Number);

  return (
    <div className="flex gap-x-3 animate-in fade-in slide-in-from-bottom-50 duration-1000">
      <div className="flex gap-x-1">
          <Digit value={h1}/>
          <Digit value={h2}/>
      </div>
    
      <div className="flex gap-x-1">
        <div className="flex gap-x-1">
          <Digit value={m1}/>
          <Digit value={m2}/>
        </div>
      </div>

      <div className="gap-x-1 hidden xl:flex">
        <div className="flex gap-x-1">
          <Digit value={s1}/>
          <Digit value={s2}/>
        </div>
      </div>
    </div>
  )
}