import React from 'react'
import Logo from "../assets/as-logo.webp";
import "./AppLoader.css";

const AppLoader = () => {
    return (
        <section>
            <div className="w-full h-screen flex flex-col items-center justify-center bg-[#0B0D19] text-white">

                {/* Pulse Loader */}
                <div className="relative flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full border-4 border-[#d68c45] flex items-center justify-center circlePulse">
                        <div className="w-20 h-20 rounded-full bg-[#d68c45]">
                            <div className="spinLogo w-full h-full rounded-full">
                                <img
                                    src={Logo}
                                    alt="Logo"
                                    className="w-full h-full object-cover rounded-full"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Glow Ring */}
                    <div className="absolute w-32 h-32 rounded-full ringGlow bg-[#d68c45]/60"></div>
                </div>

                {/* Animated Name */}
                <h2 className="mt-14 text-2xl font-semibold tracking-wider text-[#d68c45]">
                    {"ADEEL SULEMAN".split("").map((char, index) => (
                        <span
                            key={index}
                            className="letter"
                            style={{ animationDelay: `${index * 0.12}s` }}
                        >
                            {char === " " ? "\u00A0" : char}
                        </span>
                    ))}
                </h2>
            </div>
        </section>
    )
}

export default AppLoader