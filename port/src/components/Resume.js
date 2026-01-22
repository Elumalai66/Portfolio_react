import ResumeImg from '../assets/resume.jpg';

export default function Resume() {
    const config = {
        link: 'https://docs.google.com/document/d/1AQci2c7SHO44EsU4Mux9VdkSpu8fPD_KKDY7ORyY7Qc/edit?usp=drivesdk'
    };

    return (
        <section id="resume" className="flex flex-col items-center bg-#ffcff6 py-20 px-4">
            <div className="text-center mb-10">
                <h1 className="text-black text-2xl sm:text-3xl md:text-4xl font-bold relative w-max mx-auto mb-5 transition-all group">
                    <span>Resume</span>
                    <span className="absolute -bottom-1 left-1/2 lg:left-0 w-0 transition-all duration-300 h-0.5 bg-cyan-900 group-hover:w-1/2 lg:group-hover:w-full"></span>
                    <span className="absolute -bottom-1 right-1/2 lg:right-0 w-0 transition-all duration-300 h-0.5 bg-cyan-900 group-hover:w-1/2 lg:group-hover:w-full"></span>
                </h1>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center w-full">

                <div className="w-full relative mb-10 md:mb-0">
                    <div className="group h-60 w-80 mx-auto flex justify-center text-center relative overflow-hidden rounded-md cursor-pointer">
                        <img
                            src={ResumeImg}
                            alt="resume_img"
                            className="w-full h-auto relative z-0 rounded-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-6"
                        />
                        <div className="absolute h-full w-full top-0 left-0"></div>
                    </div>
                </div>


                <div className="md:w-1/2 flex justify-start">
                    <div className="flex flex-col justify-center text-black text-left w-full pl-7">
                        <p className="pb-3 text-lg">You can view my resume</p>
                        <div>
                            <a href={config.link} target="_blank" rel="noopener noreferrer">
                                <button
                                    type="button"
                                    className="py-2.5 px-6 text-sm rounded-lg border border-solid border-blue-200 text-blue-600 cursor-pointer font-semibold text-center shadow-xs transition-all duration-500 hover:bg-blue-100 hover:text-black"
                                >
                                    Download
                                </button>
                            </a>
                        </div>
                    </div>
                </div>


            </div>
        </section>
    );
}
