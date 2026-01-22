
export default function Contact () {

    const config = {
        email : 'elumalain86@gmail.com',
        phone: '+91 9629189345'
    }

    return <section id='contact' className='flex flex-col bg-#ffcff6 px-5 py-28 text-black'>
        <div className='flex flex-col items-center'>
        <h1 className="text-black text-xl text-center sm:text-2xl md:text-3xl font-bold relative w-max mb-4 transition-all group">
                <span>Contact</span>
                <span className="absolute -bottom-1 left-1/2 w-0 transition-all duration-300 h-0.5 bg-indigo-900 group-hover:w-1/2 lg:group-hover:w-full transform -translate-x-1/2"></span>
                <span className="absolute -bottom-1 right-1/2 w-0 transition-all duration-300 h-0.5 bg-indigo-900 group-hover:w-1/2 lg:group-hover:w-full transform translate-x-1/2"></span>
            </h1>
            <p className='pb-5'>If you want to discuss more in details, please contact me</p>
            <p className='py-2'><span className='font-bold'>Email :</span> {config.email}</p>
            <p className='py-2'><span className='font-bold'>Phone :</span> {config.phone}</p>
        </div>
    </section>
}