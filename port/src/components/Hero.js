import HeroImg from '../assets/hero.png';
import Header from './Header';
import { AiOutlineFacebook, AiOutlineLinkedin, AiOutlineInstagram, AiOutlineGithub } from "react-icons/ai";

export default function Hero() {
    const config = {
        subtitle: `I'm a Front-End developer and Designer`,
        social: {
            linkedin: 'https://www.linkedin.com/in/elumalai-natarajan-b029161aa?',
            GitHub: 'https://github.com/Elumalai66',
            Insta: 'https://www.instagram.com/elumalai_raina_?igsh=eWVtZXEyNWNhNXZy',
            facebook: 'https://facebook.com/elumalai_raina_'
        }
    }
    return (
        <>
            <Header />
            <section className='flex flex-col md:flex-row px-5 py-32 bg-white justify-center'>
                <div className='md:w-1/2 flex flex-col'>
                    <h1 className="text-6xl font-hero-font bg-gradient-to-r from-red-400 via-purple-500 to-green-400 bg-clip-text text-transparent transition-all duration-300 hover:from-pink-400 hover:via-gray-500 hover:to-yellow-400">
                        Hi,<br />
                        I'm Elumalai N

                        <p className='text-2xl'>{config.subtitle}</p>
                    </h1>
                    <div className='flex py-10'>
                   
                        <a href={config.social.linkedin} className='pr-5 hover:text-blue-600 '><AiOutlineLinkedin size={40} /></a>
                        <a href={config.social.GitHub} className='pr-5 hover:text-fuchsia-200 '><AiOutlineGithub size={40} /></a>
                        <a href={config.social.Insta} className='pr-5 hover:text-red-500 '><AiOutlineInstagram size={40} /></a>
                        <a href={config.social.facebook} className='pr-5 hover:text-blue-600 '><AiOutlineFacebook size={40} /></a>

                    </div>
                </div>
                <img className='md:w-1/3 transition-all duration-300 hover:scale-110' src={HeroImg} />
            </section>
        </>
    )
}
