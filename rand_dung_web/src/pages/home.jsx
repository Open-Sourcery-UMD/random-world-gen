import { Link } from "react-router-dom";

export function Home() {
    return (
        <div className="flex flex-col items-center w-full">
            <div className="flex flex-col justify-center items-center py-25 px-4 w-full bg-gray-700">
                <h1 className="text-6xl text-white font-semibold leading-snug">Random Worlds</h1>
                <p className="text-4xl text-white my-1">The Generation of Worlds</p>
                <div className="flex gap-2 mt-3 w-full justify-center">
                    <Link className="text-lg font-semibold bg-gray-300 outline-solid outline-1 px-4 py-2 rounded-full" to="/dashboard">Get Started</Link>
                    <a className="text-lg font-semibold text-white outline-solid outline-1 px-4 py-2 rounded-full">Learn More</a>
                </div>
            </div>
            
        </div>
    )
}