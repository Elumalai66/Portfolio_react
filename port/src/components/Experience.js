import React from "react";

const experiences = [
    {
        company: "Anur Cloud Tech",
        role: "Software Engineer",
        duration: "June 2023 - Present",
        contributions: [
            "Enhanced customer verification experience in SBI PIVC project.",
            "Developed advanced identity verification mechanisms for Hinduja Housing Finance and FGLI projects.",
            "Integrated APIs for seamless frontend-backend communication.",
        ],
    },
    {
        company: "Hawk Monk Tech",
        role: "Front-End Developer",
        duration: "Aug 2023 - Oct 2023",
        contributions: [
            "Developed visually appealing and user-friendly websites using SvelteKit.",
            "Worked on a stock market-related project.",
            "Improved communication and technical skills.",
        ],
    },
    {
        company: "FossFreaks",
        role: "Front-End Developer Intern",
        duration: "Jan 2023 - Jun 2023",
        contributions: [
            "Built responsive and dynamic web applications with React.",
            "Collaborated with the team to design and implement user-friendly features.",
            "Utilized HTML, CSS, and JavaScript for front-end development.",
        ],
    },
];

const Experience = () => {
    return (
        <div className="max-w-6xl mx-auto px-8 py-16" id="experience">
            <h1 className="text-black text-xl text-center sm:text-2xl md:text-3xl font-bold relative w-max mb-4 transition-all group">
                <span>Experience</span>
                <span className="absolute -bottom-1 left-1/2 w-0 transition-all duration-300 h-0.5 bg-cyan-800 group-hover:w-1/2 lg:group-hover:w-full transform -translate-x-1/2"></span>
                <span className="absolute -bottom-1 right-1/2 w-0 transition-all duration-300 h-0.5 bg-cyan-800 group-hover:w-1/2 lg:group-hover:w-full transform translate-x-1/2"></span>
            </h1>
            <div className="flex flex-wrap -mx-2">
                {experiences.map((experience, index) => (
                    <div
                        key={index}
                        className="w-full sm:w-1/2 lg:w-1/3 px-2 mb-6" >  
                        <div className="border-2 border-solid border-blue-100 bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow flex flex-col h-full min-h-[250px]">
                            <h2 className="text-lg font-semibold text-blue-900">{experience.role}</h2>
                            <div className="flex justify-between items-center">
                                <p className="text-sm text-blue-900">{experience.company}</p>
                                <p className="text-sm text-blue-900 font-mono">{experience.duration}</p>
                            </div>
                            <ul className="mt-3 list-disc font-hero-font list-inside text-black text-sm flex-grow">
                                {experience.contributions.map((item, idx) => (
                                    <li key={idx} className="mb-1">
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Experience;
