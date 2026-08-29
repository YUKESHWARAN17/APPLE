import appleimage from '../assets/apple-web-img.jpg'

const Header = () => {
  return (
    <header className='bg-cover bg-center bg-no-repeat h-screen w-full mt-4'
      style={{ backgroundImage: `url(${appleimage})` }}>
      <h1 className='text-center pt-96 text-5xl text-white font-bold'>Surprise and shine.
      </h1>
      <p className='text-center text-white text-3xl pt-3'>Watch a special Apple Event online on 9 September at 10:30 PM IST.</p>
      <div className='flex justify-center '> 
        <p className='bg-white rounded-3xl mt-5 p-3 cursor-pointer '>Add to calender</p>
      </div>
    </header>

  )
}

export default Header