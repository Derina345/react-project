import {
    FaApple, FaSearch, FaShoppingBag

} from "react-icons/fa";

const navLink = [
    {
        icon: <FaApple />,
        href: "#"
    },
    {
        name: "Store",
        href: "#"
    },
    {
        name: "Mac",
        href: "#"
    },
    {
        name: "iPad",
        href: "#"
    },
    {
        name: "iPhone",
        href: "#"
    },
    {
        name: "Watch",
        href: "#"
    },
    {
        name: "Airpods",
        href: "#"
    },
    
    {
        icon: <FaSearch />,
        href: "#"
    },
    {
        icon: <FaShoppingBag />,
        href: "#",

    },
]
function Navbar() {
    return (
        <nav className="bg-gray-200 p-1" >
            <div className="container mx-auto flex items-center justify-around ">

                <ul className="flex space-x-6 items-center">
                    {/* <li>
                        <a className="text-3xl" href=""><FaApple/></a>
                    </li>
                    <li>
                        <a className="hover:text-gray-500" href="">Store</a>
                    </li>
                    <li>
                        <a className="hover:text-gray-500" href="">Mac</a>
                    </li>
                    <li>
                        <a className="hover:text-gray-500" href="">iPad</a>
                    </li>
                    <li>
                        <a className="hover:text-gray-500" href="">iPhone</a>
                    </li>
                    <li>
                        <a className="hover:text-gray-500" href="">Watch</a>
                    </li>
                    <li>
                        <a className="hover:text-gray-500" href="">Airpods</a>
                    </li>
                    <li>
                        <a className="hover:text-gray-500" href="">Entertainment</a>
                    </li>
                    <li>
                        <a className="hover:text-gray-500" href="">Accessories</a>
                    </li>
                    <li>
                        <a className="hover:text-gray-500 gap-4" href="">Support</a>
                    </li>
                    <li>
                        <a className="text-base" href=""><FaSearch/></a>
                    </li>
                    <li>
                        <a className="text-base" href=""><FaShoppingBag/></a>
                    </li> */}
                    {navLink.map((link,index) => (
                        <li key={index}>
                            <a className="hover:text-gray-500  " href={link.href}>
                                {link.name}
                            </a>
                            <a href={link.href}>
                                {link.icon}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}
export default Navbar;