import websiteImg1 from '../assets/ecommerce-websites.png';
import websiteImg2 from '../assets/hinduja.jpg';
import websiteImg3 from '../assets/website-blog.jpg';

export default function Projects() {

    const config = {
        projects: [
            {
                image: websiteImg1,
                heading:'Cybercrime Detection Using Data Mining:',
                description: 'Designed solution to detect Denial-of-Service (DoS) attacks through network traffic pattern analysis.',
                link: 'https://github.com/jvlcode/jvlcart'
            },
            {
                image: websiteImg2,
                heading:'Hinduja Housing Finance Welcome Call:',
                description: 'Developed visually compelling, responsive frontend interface for customer onboarding.',
                link: 'https://github.com/jvlcode/food'
            },
            // {
            //     image: websiteImg3,
            //     description: 'Basic Blog Website.Built with Next JS and MongoDB',
            //     link: 'https://github.com/jvlcode/blog'
            // }
        ]
    }

    return (

        <section id='projects' className="flex flex-col py-20 px-5 justify-center text-black">
            <div className="w-full">
                <div className="flex flex-col px-10 py-5">
                    <h1 className="text-black text-2xl sm:text-3xl md:text-4xl font-bold font-hero-font relative w-max mb-5 transition-all group text-center lg:text-left">
                        <span>Projects</span>
                        <span className="absolute -bottom-1 left-1/2 lg:left-0 w-0 transition-all duration-300 h-0.5 bg-cyan-200 group-hover:w-1/2 lg:group-hover:w-full"></span>
                        <span className="absolute -bottom-1 right-1/2 lg:right-0 w-0 transition-all duration-300 h-0.5 bg-cyan-200 group-hover:w-1/2 lg:group-hover:w-full"></span>
                    </h1>
                    <p>These are some of my best projects.I have built.</p>
                </div>
            </div>
            <div className="w-full">
                <div className='flex flex-col md:flex-row px-10 gap-5 '>
                    {config.projects.map((project) => (
                        <div className='relative'>
                            <img className='h-[200px] w-[500px]' src={project.image} />
                            <div className='project-desc'>
                                <p className='text-white text-center px-5 py-5'>{project.heading}</p>
                                <p className='text-white text-center px-5 py-5'>{project.description}</p> 
                            </div>
                        </div>
                    ))}


                </div>
            </div>
        </section>
    )
}