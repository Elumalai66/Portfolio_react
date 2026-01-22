import { Bars3Icon } from '@heroicons/react/24/solid';
import { useState } from 'react';

export default function Header() {
    const [toggleMenu, setToggleMenu] = useState(false);

    return (
        <header className="sticky top-0 z-50 shadow-md rounded-b-lg bg-gray-100">
            <div className="flex justify-between items-center px-5 py-2 max-w-screen-lg mx-auto">
            <a className="text-black text-3xl font-hero-font" href="#">Elumalai N</a>

                <nav className="hidden md:block">
                    <ul className="flex space-x-6 text-black">
                        <li>
                            <a
                                href="/"
                                className="text-1xl font-hero-font hover:text-blue-800 transition duration-300"
                            >
                                Home
                            </a>
                        </li>
                        <li>
                            <a
                                href="/#about"
                                className="text-1xl font-hero-font hover:text-blue-800  transition duration-300"
                            >
                                About
                            </a>
                        </li>
                        <li>
                            <a
                                href="/#experience"
                                className="text-1xl font-hero-font hover:text-blue-800 transition duration-300"
                            >
                                Experience
                            </a>
                        </li>
                        <li>
                            <a
                                href="/#projects"
                                className="text-1xl font-hero-font hover:text-blue-800 transition duration-300"
                            >
                                Projects
                            </a>
                        </li>

                        <li>
                            <a
                                href="/#resume"
                                className="text-1xl font-hero-font hover:text-blue-800  transition duration-300"
                            >
                                Resume
                            </a>
                        </li>
                        <li>
                            <a
                                href="/#contact"
                                className="text-1xl font-hero-font hover:text-blue-800  transition duration-300"
                            >
                                Contact
                            </a>
                        </li>
                    </ul>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setToggleMenu(!toggleMenu)} 
                    className="block bg-slate-800 md:hidden"
                >
                    <Bars3Icon className="text-white h-6 w-6 hover:text-gray-300 transition duration-300" />
                </button>
            </div>

            {/* Mobile Navigation */}
            {toggleMenu && (
                <nav className="md:hidden">
                    <ul
                        onClick={() => setToggleMenu(false)}
                        className="flex flex-col items-center text-white space-y-3 py-4"
                    >
                        <li>
                            <a
                                href="/"
                                className="hover:text-blue-800  transition duration-300"
                            >
                                Home
                            </a>
                        </li>
                        <li>
                            <a
                                href="/#about"
                                className="hover:text-blue-800  transition duration-300"
                            >
                                About
                            </a>
                        </li>
                        <li>
                            <a
                                href="/#experience"
                                className="hover:text-blue-800  transition duration-300"
                            >
                                Experience
                            </a>
                        </li>
                        <li>
                            <a
                                href="/#projects"
                                className="hover:text-blue-800  transition duration-300"
                            >
                                Projects
                            </a>
                        </li>

                        <li>
                            <a
                                href="/#resume"
                                className="hover:text-blue-800  transition duration-300"
                            >
                                Resume
                            </a>
                        </li>
                        <li>
                            <a
                                href="/#contact"
                                className="hover:text-blue-800  transition duration-300"
                            >
                                Contact
                            </a>
                        </li>
                    </ul>
                </nav>
            )}
        </header>
    );
}
