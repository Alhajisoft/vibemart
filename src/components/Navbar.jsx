import React, { useState } from 'react';
import { ShoppingCart, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from "../assets/Logo.jpeg"
import { useDispatch, useSelector } from 'react-redux';
import { setSearchTerm } from '../features/product/productSlice';
function Navbar() {

    const [isOpen, setIsOpen] = useState(false);
    const dispatch = useDispatch();
    const searchTerm = useSelector((state) => state.product.searchTerm);
    const cartItems = useSelector((state) => state.cart.items);
    const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

    //user toggle
    const handleUser = () => {
        setIsOpen(!isOpen);
    };

    return (
        <header className="bg-white shadow-md">
            <>
                <div className="py-4 shadow-md">
                    <div className="container mx-auto px-4 py-4 flex justify-between md:flex-row px-4 md:px-2 items-center">

                        <ul className="flex gap-4">
                            <li>
                                <Link to="/" >Home</Link>
                            </li>
                            <li>
                                <Link to="/">About</Link>
                            </li>
                            <li>
                                <Link to="/">FAQs</Link>
                            </li>
                            <li>
                                <Link to="/">Contact</Link>
                            </li>
                        </ul>

                        <div className="relative bg-yellow-500">

                            <ul className={`${isOpen ? 'flex flex-col absolute right-0 top-12 z-10 bg-zinc-50 p-4 gap-4' : "hidden"} `}>
                                <li>
                                    <Link to="/">Sign In</Link>
                                </li>
                                <li>
                                    <Link to="/">My Account</Link>
                                </li>


                            </ul>
                            <User size={40} className='bg-gray-200 p-2 text-black rounded cursor-pointer'
                                onClick={handleUser} />
                        </div>
                    </div>
                </div>
                <nav className='flex justify-between items-center container mx-auto md:py-6 py-8 px-2'>
                    <div className='flex items-center'>
                        <Link to="/" className=' py-2 px-4 h-20 w-20 rounded'>
                            {<img src={Logo} className='h-full w-full object-contain' alt='' />}
                        </Link>
                    </div>
                    <form className='w-1/2 sm:block hidden'>
                        <input type='text'
                            placeholder='Search Product'
                            className='bg-zinc-100100 rounded-md border border-zinc-200 focus:outline-none py-3 px-3 w-full'
                            value={searchTerm}
                            onChange={(e) => dispatch(setSearchTerm(e.target.value))}
                        />
                    </form>
                    <div className='relative'>
                        <Link to={'/cart'}>
                            <ShoppingCart size={54} className='cursor-pointer bg-gray-100 px-3 py-2 rounded-full' />
                            {itemCount > 0 && <span className='absolute -top-2 -right-1 bg-blue-600 text-white text-xs rounded-full w-5
                         h-5 flex items-center justify-center'>{itemCount}</span>}
                        </Link>
                    </div>



                </nav>
            </>

        </header>
    );
}

export default Navbar;