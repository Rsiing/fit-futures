//import Image from "next/image";

export default function Home() {
  return (
    <div>
    <div className="flex flex-col items-center justify-center min-h-screen font-[family-name:var(--font-geist-sans)]">
      <h1 className="text-[54px] font-bold flex text-[#fff]"><span className="text-[#00FF40] tracking-wide">Fit</span>Futures</h1>
      <h2 className="text-[20px] font-semibold text-[#fff]">The future of fitness today</h2>
      <a>
        <button className="relative top-20 text-[28px] font-semibold text-[#00FF40] border-4 border-[#fff] p-4 rounded-2xl">Join Today!</button>
      </a>
    </div>
    </div>
  );
}
