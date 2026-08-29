import collectionimage1 from '../assets/collectionImage1.jpg'
import collectionimage2 from '../assets/collectionImage2.jpg'
import collectionimage3 from '../assets/collectionImage3.jpg'
import collectionimage4 from '../assets/collectionImage4.jpg'
import collectionimage5 from '../assets/collectionImage5.jpg'
import collectionimage6 from '../assets/collectionImage6.jpg'

const Items = () => {
    return (
        <div>

            <div className='flex gap-3'>

                <div className='mt-4 bg-center bg-no-repeat bg-cover h-screen w-full'
                    style={{ backgroundImage: `url(${collectionimage1})` }}>
                    <p className='text-center font-bold text-3xl mt-8'>MacBook Air</p>
                    <p className='text-center text-xl'>Now supercharged by M5.</p>

                    <div className='flex justify-center gap-5'>
                        <p className=' cursor-pointer bg-blue-600 p-3 mt-4 text-white rounded-3xl'>Learn More</p>
                        <p className=' cursor-pointer text-blue-600 border border-blue-600 p-3 rounded-3xl mt-4  hover:bg-blue-600 hover:text-white'>Buy now</p>
                    </div>
                </div>

                <div className='mt-4 bg-center h-screen bg-no-repeat bg-cover w-full'
                    style={{ backgroundImage: `url(${collectionimage2})` }}>
                    <p className='text-center font-bold text-3xl mt-8'>iPad air</p>
                    <p className='text-center text-xl'>Now supercharged by M4.</p>

                    <div className='flex justify-center gap-5'>
                        <p className=' cursor-pointer bg-blue-600 p-3 mt-4 text-white rounded-3xl'>Learn More</p>
                        <p className=' cursor-pointer text-blue-600 border border-blue-600 p-3 rounded-3xl mt-4 hover:bg-blue-600 hover:text-white'>Buy now</p>
                    </div>

                </div>
            </div>

            <div className='flex gap-3'>

                <div className='mt-4 bg-center bg-no-repeat bg-cover h-screen w-full'
                    style={{ backgroundImage: `url(${collectionimage3})` }}>
                    <p className='text-center font-bold text-3xl mt-8 text-white'>MacBook Pro</p>
                    <p className='text-center text-xl text-white'>Now with M5, M5 Pro and M5 Max</p>

                    <div className='flex justify-center gap-5'>
                        <p className=' cursor-pointer bg-blue-600 p-3 mt-4 text-white rounded-3xl'>Learn More</p>
                        <p className=' cursor-pointer text-blue-600 border border-blue-600 p-3 rounded-3xl mt-4  hover:bg-blue-600 hover:text-white'>Buy now</p>
                    </div>
                </div>

                <div className='mt-4 bg-center h-screen bg-no-repeat bg-cover w-full'
                    style={{ backgroundImage: `url(${collectionimage4})` }}>
                    <p className='text-center font-bold text-3xl mt-8 text-white'>iPad Pro</p>
                    <p className='text-center text-xl text-white'>Adavanced AI performance</p>
                    <p className='text-center text-xl text-white'>and game-changing capabilities</p>


                    <div className='flex justify-center gap-5'>
                        <p className=' cursor-pointer bg-blue-600 p-3 mt-4 text-white rounded-3xl'>Learn More</p>
                        <p className=' cursor-pointer text-blue-600 border border-blue-600 p-3 rounded-3xl mt-4 hover:bg-blue-600 hover:text-white'>Buy now</p>
                    </div>

                </div>
            </div>

            <div className='flex gap-3'>

                <div className='mt-4 bg-center bg-no-repeat bg-cover h-screen w-full'
                    style={{ backgroundImage: `url(${collectionimage5})` }}>
                    <p className='text-center font-bold text-3xl mt-8'>AirPods Pro 3</p>
                    <p className='text-center text-xl'>The world's best in-ear</p>
                    <p className='text-center text-xl'>Active Noise Cancellation.</p>


                    <div className='flex justify-center gap-5'>
                        <p className=' cursor-pointer bg-blue-600 p-3 mt-4 text-white rounded-3xl'>Learn More</p>
                        <p className=' cursor-pointer text-blue-600 border border-blue-600 p-3 rounded-3xl mt-4  hover:bg-blue-600 hover:text-white'>Buy now</p>
                    </div>
                </div>

                <div className='mt-4 bg-center h-screen bg-no-repeat bg-cover w-full'
                    style={{ backgroundImage: `url(${collectionimage6})` }}>
                    <p className='text-center font-bold text-3xl mt-8'>Trade In</p>
                    <p className='text-center text-xl'>Upgrade and save.</p>
                    <p className='text-center text-xl'>It's that easy.</p>

                    <div className='flex justify-center gap-5'>
                        <p className=' cursor-pointer bg-blue-600 p-3 mt-4 text-white rounded-3xl'>Get your estimate</p>
                    </div>

                </div>
            </div>

        </div>


    )
}

export default Items