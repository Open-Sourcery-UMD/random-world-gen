import { Link } from "react-router-dom";
import generationSettingsImage from "@/assets/generation_settings.png";
import randomGenerationImage from "@/assets/random_generation.png";

export function Home() {
    return (
        <div className="flex flex-col items-center w-full">
            <div className="flex flex-col justify-center items-center py-25 px-4 w-full bg-gray-700">
                <h1 className="text-6xl text-white font-semibold leading-snug">Random Worlds</h1>
                <p className="text-4xl text-white my-1">The Generation of Worlds</p>
                <div className="flex gap-2 mt-3 w-full justify-center">
                    <Link className="text-lg font-semibold bg-gray-300 outline-solid outline-1 px-4 py-2 rounded-full" to="/dashboard">Get Started</Link>
                    <a className="text-lg font-semibold text-white outline-solid outline-1 px-4 py-2 rounded-full" href="#learn-more">Learn More</a>
                </div>
            </div>
            <div className="flex flex-col justify-center items-center w-full py-25 px-15 bg-gray-800">
                <div className="flex flex-col justify-center items-center mb-10 gap-5">
                    <h2 id="learn-more" className="text-5xl text-white text-center max-w-xl font-semibold leading-snug">Create dungeon layouts using an algorithm</h2>
                    <p className="text-2xl text-white text-center max-w-3xl">Random Worlds lets you generate different dungeons using algorithms. Plug in your settings and run it in the browser to get a result instantly. Continue to adjust and test until it looks right.</p>

                </div>
                <div className="flex flex-row gap-8 items-center justify-center">
                    <img 
                        src={generationSettingsImage} 
                        alt="Generation settings" 
                        className="w-auto h-[400px] transition-transform duration-200 ease-in-out hover:scale-102"
                    />
                    <img 
                        src={randomGenerationImage} 
                        alt="Random Generation Output Example" 
                        className="w-[500px] h-[500px] transition-transform duration-200 ease-in-out hover:scale-102"
                    />
                </div>
            </div>
        </div>
    )
}