import PortofolioCard from "./PortofolioCard";

const projectList = [
    { 
        id: 1, 
        title: "Web Design #1", 
        imageUrl: "" 
    },
    { 
        id: 2, 
        title: "Web Design #2", 
        imageUrl: "" 
    },
    { 
        id: 3, 
        title: "Web Design #3", 
        imageUrl: "" 
    }
]

function Portofolio() {
    return (
        <div className="h-[100vh] bg-brand-dark">
            <h1 className="mb-7 pt-5 text-right text-[4rem] text-white">My Project</h1>
            <div className="grid grid-rows-2 grid-cols-3 gap-28">
            {projectList.map((project) => (
                    <PortofolioCard 
                        key={project.id}
                        title={project.title}
                        imG={project.imageUrl}
                    />
            ))}
            </div>
        </div>
    )
}


export default Portofolio;
