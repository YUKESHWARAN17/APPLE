import applelogo from '../assets/apple.png'

const navLinks = [
    {
        name: "Store",
        href: "##",
    },
    {
        name: "Mac",
        href: "##",
    },
    {
        name: "iPad",
        href: "##",
    },
    {
        name: "iPhone",
        href: "##",
    },
    {
        name: "Watch",
        href: "##",
    },
    {
        name: "AirPods",
        href: "##",
    },
]

function Navbar() {
    return (
        <nav className=" sticky top-0 bg-gray-100">
            <div className="container flex items-center justify-between p-5 mx-auto">
                <h1 className="text-3xl font-bold flex items-center gap-3 cursor-pointer "> <img src={applelogo} alt="appleLogo" className='w-10' /> Apple</h1>
                <ul className="flex space-x-8">

                    {
                        navLinks.map((links,index) => {
                            return (
                                <li key={index}>
                                    <a href={links.href} className='hover:text-blue-500'>{links.name}</a>
                                </li>
                            )

                        })
                    }


                </ul>
            </div>
        </nav>
    )
}

export default Navbar;