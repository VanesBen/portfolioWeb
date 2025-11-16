function Hero() {
    return (
        <div className="relative z-1 bg-brand-dark rounded-b-[10%] pt-28 pb-24 min-h-[85vh]">
            <div className="absolute top-28 bottom-24 left-1/2 -translate-x-1/2 bg-gradient-to-b from-[#495A9A] to-[#1E1E1E] min-h-full w-11/12 px-8 text-white grid md:grid-cols-2 items-center">
                <div className="relative flex-col place-content-evenly">
                    <img className="absolute top-[-24rem] left-[-6rem] w-full max-w-60" src="/arrow.png" alt=""/>
                    <h3 className="text-brand-secondary text-xl">Hello I'm</h3>
                    <h1 className="text-5xl font-bold my-2 text-brand-primary">Benedictus Julius Vanesa</h1>
                    <p className="text-2xl">Aspiring Digital Transformation <br/> Consultant</p>
                    <button className="bg-brand-accent rounded-[5px] p-2 mt-2 font-semibold text-brand-dark">Contact Me</button>
                    <div className="flex w-14 justify-between">
                        <button className="bg-white rounded-lg p-2 mt-2">0</button>
                        <button className="bg-white rounded-lg p-2 mt-2">0</button>
                    </div>
                </div>
                <div className="flex justify-center">
                    <img className="w-full max-w-[35rem]" src="/vanes_hero.png" alt="" />
                </div>
            </div>
        </div>
    )
}


export default Hero;