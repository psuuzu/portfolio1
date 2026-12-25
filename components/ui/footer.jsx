import { useState } from "react";

export default function Footer({ project }) {
    const [hovered, setHovered] = useState(null);

    const colours = {
        ux: "#3a3f58",
        create: "#4c3a58",
    };
    const colour = "#222222"
    function highlightcolour(id) {
        if (id === hovered) {
            return colours[project];
        }
        return colour;
    }

    return (
        <section className="">
        <div className="flex justify-center relative">
            <h2 className="absolute translate-x-2 top-7 sm:top-7.5 text-[20px] md:text-[22px]">Coming Soon</h2>
            <img src="/images/signbus.png" className="w-[200px] sm:w-[220px] select-none pointer-events-none"></img>
        </div>
        <div className="h-[34vh] flex space-x-[2%] items-center justify-center">
            {/* <div className=" w-[20%] h-[90%] sm:w-[32%]  @container flex items-end"  
            onPointerEnter={() => setHovered("1")} 
            onPointerLeave={() => setHovered(null)}
            style={{ backgroundColor: highlightcolour("1")}}>
  
            </div>
            <div className=" w-[56%] h-[90%] sm:w-[28%]  @container flex items-end"
            onPointerEnter={() => setHovered("2")}
            onPointerLeave={() => setHovered(null)}
            style={{ backgroundColor: highlightcolour("2") }}>
                
            </div>
            <div className=" w-[20%] h-[90%] sm:w-[20%] @container flex items-end"
            onPointerEnter={() => setHovered("3")}
            onPointerLeave={() => setHovered(null)}
            style={{ backgroundColor: highlightcolour("3") }}>
            
            </div> */}
        </div>
        <div className="flex justify-end relative">
            <img src="/images/chair.gif" className='w-[300px] sm:w-[330px] sm:mt-[10px] opacity-80 z-0 contrast-110 select-none pointer-events-none'/>
        </div>
        </section>
    );
}