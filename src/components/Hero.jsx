import React from "react";
import herobg from "../assets/whitee.jpg";

function Hero() {
    return (
        <>
            <div
                className="hero min-h-screen"
                style={{
                    backgroundImage: `url(${herobg})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <div className="hero-overlay bg-white bg-opacity-50"></div>
                <div className="hero-content text-neutral-content text-center">
                    <div className="max-w-md">
                        <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
                        <p className="mb-5">
                            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                            quasi. In deleniti eaque aut repudiandae et a id nisi.
                        </p>
                        <button className="btn btn-warning">Find Skills</button>
                        <button className="btn btn-primary">Offer Skills</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Hero