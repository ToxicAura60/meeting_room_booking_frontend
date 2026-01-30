export default function Digit({value}: {value: number}) {

   const H  = "before:rotate-0 after:rotate-180" ,
    V  = "before:rotate-270 after:rotate-90",
    TL = "before:rotate-180 after:rotate-270",
    TR = "before:rotate-0 after:rotate-270",
    BL = "before:rotate-180 after:rotate-90",
    BR = "before:rotate-0 after:rotate-90",
    E  = "before:rotate-135 after:rotate-135"

  const digits = [
    [
      BR, H,  H,  BL,
      V,  BR, BL, V,
      V,  V,  V,  V,
      V,  V,  V,  V,
      V,  TR, TL, V,
      TR, H,  H,  TL,
    ],
    [
      BR, H,  BL, E,
      TR, BL, V,  E,
      E,  V,  V,  E,
      E,  V,  V,  E,
      BR, TL, TR, BL,
      TR, H,  H,  TL,
    ],
    [
      BR, H,  H,  BL,
      TR, H,  BL, V,
      BR, H,  TL, V,
      V,  BR, H,  TL,
      V,  TR, H,  BL,
      TR, H,  H,  TL,
    ],
    [
      BR, H,  H,  BL,
      TR, H,  BL, V,
      E,  BR, TL, V,
      E,  TR, BL, V,
      BR, H,  TL, V,
      TR, H,  H,  TL,
    ],
    [
      BR, BL, BR, BL,
      V,  V,  V,  V,
      V,  TR, TL, V,
      TR, H,  BL, V,
      E,  E,  V,  V,
      E,  E,  TR, TL,
    ],
    [
      BR, H,  H,  BL,
      V,  BR, H,  TL,
      V,  TR, H,  BL,
      TR, H,  BL, V,
      BR, H,  TL, V,
      TR, H,  H,  TL,
    ],
    [
      BR, H,  H,  BL,
      V,  BR, H,  TL,
      V,  TR, H,  BL,
      V,  BR, BL, V,
      V,  TR, TL, V,
      TR, H,  H,  TL,
    ],
    [
      BR, H,  H,  BL,
      TR, H,  BL, V,
      E,  E,  V,  V,
      E,  E,  V,  V,
      E,  E,  V,  V,
      E,  E,  TR, TL,
    ],
    [
      BR, H,  H,  BL,
      V,  BR, BL, V,
      V,  TR, TL, V,
      V,  BR, BL, V,
      V,  TR, TL, V,
      TR, H,  H,  TL,
    ],
    [
      BR, H,  H,  BL,
      V,  BR, BL, V,
      V,  TR, TL, V,
      TR, H,  BL, V,
      BR, H,  TL, V,
      TR, H,  H,  TL,
    ],
  ]

  return (
    <div className="grid grid-cols-4 gap-px">
      {Array.from({ length: 24 }, (_, i) => (
        <div key={i} className={`
          before:absolute before:content-[''] before:-translate-y-1/2 before:top-1/2 before:origin-left before:w-1/2 before:left-1/2 before:h-[2px] before:transition-transform before:duration-400 before:bg-white dark:before:bg-gray-400
          after:absolute after:content-[''] after:-translate-y-1/2 after:top-1/2 after:origin-left after:w-1/2 after:left-1/2 after:h-[2px] after:transition-transform after:duration-400 after:bg-white dark:after:bg-gray-400 ${digits[value][i]}
          w-7 h-7 border-1 border-blue-700 dark:border-blue-950 xl:w-6 xl:h-6 rounded-full bg-gradient-to-bl from-blue-600 to-blue-700 dark:from-blue-900 dark:to-blue-950 shadow-md relative`}></div>
      ))}
    </div>
  )
}