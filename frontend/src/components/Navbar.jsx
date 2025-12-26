import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const Navbar = () => {
    return (
        <nav className="w-full bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* Logo */}
                <div className="flex items-center gap-2">
                    <img
                        src={assets.logo}
                        alt="APS Store"
                        className="w-10 h-10 object-contain"
                    />
                    <p className="text-xl font-semibold">APS <span className="text-xl font-semibold text-[#9F051C]">
                        Store
                    </span></p>
                </div>

                {/* Menu */}
                <ul className="flex gap-20 text-gray-700 font-medium list-none">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/shop">Shop</Link></li>
                    <li><Link to="/app">App</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                </ul>

                {/* Login */}
                <Link to="/login">
                    <button className="bg-[#9F051C] text-white px-6 pt-2 pb-3 rounded-md hover:bg-red-700 transition">
                        Login
                    </button>
                </Link>

            </div>
        </nav>
    );
};

export default Navbar;