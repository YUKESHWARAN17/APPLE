import iphone2 from '../assets/iphone-2.jpg'

const Hero = () => {
    return (
        <div className='bg-cover bg-center bg-no-repeat h-screen w-full mt-4'
            style={{ backgroundImage: `url(${iphone2})` }}>

            <h1 className='text-center text-5xl font-bold pt-10' >iPhone</h1>

            <p className='text-center text-xl pt-1'>Meet the Latest iPhone line-up.</p>
            <div className='flex justify-center gap-5'>
                <p className=' cursor-pointer bg-blue-600 p-3 mt-4 text-white rounded-3xl'>Learn More</p>
                <p className=' cursor-pointer text-blue-500 border border-blue-600 p-3 rounded-3xl mt-4  hover:bg-blue-600 hover:text-white '>Shop iPhone</p>
            </div>
        </div>

    )
}

export default Hero