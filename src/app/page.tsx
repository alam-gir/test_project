
export default function Home() {
  return <div className="h-[96vh] w-full bg-amber-300 flex flex-row">
    <div className="h-full flex flex-1 bg-amber-400">Left sidebar</div>
    <div className="h-full flex flex-5 bg-amber-300">main page</div>
    <div className="h-full flex flex-1 bg-amber-400">Right sidebar</div>
  </div>
}
