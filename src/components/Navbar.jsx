import useReadingProgress from "../hooks/useReadingProgress"


const Navbar = () => {
  const completion = useReadingProgress();

  return (
    <nav className="bg-gray-700 text-white py-6 sticky top-0">
        <div className="flex items-center justify-between mx-auto text-xl container px-2">
            <a href="/">Cand Dev</a>
            <div className="flex gap-8">
                <ul><li>Home</li></ul>
                <ul><li>About</li></ul>
                <ul><li>Services</li></ul>
                <ul><li>Contact</li></ul>
            </div>
        </div>
        <span
            style={{transform: `translateX(${completion -100}%)`}}
            className="absolute bg-yellow-400 h-1 w-full bottom-0"/>
    </nav>
  )
}

export default Navbar