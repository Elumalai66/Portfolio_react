import AboutImg from '../assets/about.png';


export default function About() {
    const config = {
        line1: 'Hi, My name is Elumalai .I am a Full stack web developer. I built beautiful Websites with React.js and Tailwind CSS',
        line2: 'I am proficient in Frontend skills like HTML,CSS,Javascript,React.js and Tailwind CSS.',
        line3: 'In backend I know Node.js, Express.js and MongoDB'
    }

    return (


        <section className='flex flex-col md:flex-row bg-#1a73b7 px-5 py-32' id='about'>
            <div className='md:w-1/3 transition-all duration-300 hover:scale-110'>
                <img alt="about" src={AboutImg} />

            </div>
            <div className='md:w-1/2 flex justify-center'>
                <div className='flex flex-col justify-center text-black'>
                    <section className="py-4">
                        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                            <h1 className="text-black text-2xl sm:text-3xl md:text-4xl font-bold font-hero-font relative w-max mb-5 transition-all group text-center lg:text-left">
                                <span>About Me</span>
                                <span className="absolute -bottom-1 left-1/2 lg:left-0 w-0 transition-all duration-300 h-0.5 bg-indigo-600 group-hover:w-1/2 lg:group-hover:w-full"></span>
                                <span className="absolute -bottom-1 right-1/2 lg:right-0 w-0 transition-all duration-300 h-0.5 bg-indigo-600 group-hover:w-1/2 lg:group-hover:w-full"></span>
                            </h1>
                        </div>
                    </section>
                    <p className='pb-5 text-black text-1xl font-hero-font'>{config.line1}</p>
                    <p className='pb-5 text-black text-1xl font-hero-font'>{config.line2}</p>
                    <p className='pb-5 text-black text-1xl font-hero-font'>{config.line3}</p>
                </div>
            </div>


        </section>
    )
}