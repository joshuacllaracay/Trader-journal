// "use client";

// import { useEffect, useState } from "react";
// import clsx from "clsx";

// const BUTTONS = [
//   ["AC", "←", "%", "/"],
//   ["7", "8", "9", "*"],
//   ["4", "5", "6", "-"],
//   ["1", "2", "3", "+"],
//   ["0", ".", "="],
// ];

// export function Calculator() {
//   const [input, setInput] = useState("");
//   const [result, setResult] = useState("");

//   useEffect(() => {
//     const handleKey = (e: KeyboardEvent) => {
//       const key = e.key;
//       if (/[\d.+\-*/%]/.test(key)) {
//         setInput((prev) => prev + key);
//       } else if (key === "Enter") {
//         e.preventDefault();
//         calculate();
//       } else if (key === "Backspace") {
//         setInput((prev) => prev.slice(0, -1));
//       } else if (key === "Escape") {
//         clear();
//       }
//     };
//     window.addEventListener("keydown", handleKey);
//     return () => window.removeEventListener("keydown", handleKey);
//   }, []);

//   const clear = () => {
//     setInput("");
//     setResult("");
//   };

//   const calculate = () => {
//     try {
//       const res = Function(`"use strict"; return (${input})`)();
//       setResult(res.toString());
//     } catch {
//       setResult("Error");
//     }
//   };

//   const handleClick = (val: string) => {
//     switch (val) {
//       case "AC":
//         clear();
//         break;
//       case "←":
//         setInput((prev) => prev.slice(0, -1));
//         break;
//       case "=":
//         calculate();
//         break;
//       default:
//         setInput((prev) => prev + val);
//         break;
//     }
//   };

//   return (
//     <div className="w-full space-y-4">
//       {/* Display */}
//       <div className="bg-gray-100 text-right px-4 py-3 rounded-md font-mono text-xl min-h-[48px] border">
//         {input || "0"}
//       </div>
//       <div className="text-right text-green-600 px-4 font-semibold min-h-[24px]">
//         {result}
//       </div>

//       {/* Button Grid */}
//       <div className="grid grid-cols-4 gap-2 w-full">
//         {BUTTONS.flat().map((btn, idx) => (
//           <button
//             key={idx}
//             onClick={() => handleClick(btn)}
//             className={clsx(
//               "bg-gray-200 hover:bg-gray-300 text-black text-lg font-medium rounded-md aspect-square w-full flex items-center justify-center transition",
//               btn === "=" && "col-span-2 bg-green-500 hover:bg-green-600 text-white",
//               btn === "0" && "col-span-2"
//             )}
//           >
//             {btn}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }
