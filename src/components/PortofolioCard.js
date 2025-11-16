function PortofolioCard({title, img}) {
    return(
        <div className="relative h-[30rem] bg-white w-[29.453rem] rounded-3xl">
            <img className="" src={img} alt="" />
            <div className=" flex flex-row justify-center items-center bottom-0 translate-y-1/2 left-1/2 -translate-x-1/2 absolute h-[10.633rem] bg-brand-accent w-[27.288rem] rounded-xl">
                <h2 className="text-center text-white font-semibold text-[2rem]">{title}</h2>
            </div>
        </div>
    )
}

export default PortofolioCard;