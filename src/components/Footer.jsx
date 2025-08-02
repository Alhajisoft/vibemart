import React from 'react'
import Logo from '../assets/Logo.jpeg';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
function Footer() {
    return (
        <footer className='bg-slate-900 shadow-md'>
            <div className='container mx-auto px-4'>
                <div className='min-h-16'>
                    <div className='flex justify-between items-centerflex-col md:flex-row py-10'>
                        <h2 className='text-4xl font-bold text-white'>Subscribe Our Newsletter</h2>
                        <form className='md:w-1/3 w-full mt-8 md:mt-0 relative'>
                            <input type='text' placeholder='Enter Your Email' className='py-4 px-4 rounded shadow-md w-full' />
                            <button className='bg-gray-200 py-3 px-4 rounded-full absolute right-3 top-1'>submit</button>
                        </form>
                    </div>

                </div>

            </div>
            <div className='bg-slate-800 text-white py-8'>
                <div className='container mx-auto px-4'>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
                        <div>
                            <img src={Logo} className='my-4' />
                            <p>
                                Lorem ipsue, dolor sit amet consectetur adipisicing elit.
                                pariatur ex laborissinos iusto ut man!
                            </p>
                            <div className='flex items-center gap-8 mt-5'>
                                <Facebook
                                    size={40}
                                    className='bg-white text-black rounded-md p-2' />
                                < Twitter
                                    size={40}
                                    className='bg-white text-black rounded-md p-2' />
                                < Youtube
                                    size={40}
                                    className='bg-white text-black rounded-md p-2' />
                                < Instagram
                                    size={40}
                                    className='bg-white text-black rounded-md p-2' />
                            </div>
                        </div>
                        <div>
                            <h2 className='text-2xl font-semibold my-4'>pages</h2>
                            <ul>
                                <li>
                                    <Link to='/'>Home</Link>
                                </li>
                                <li>
                                    <Link to='/'>About</Link>
                                </li>
                                <li>
                                    <Link to='/'>FAQs</Link>
                                </li>
                                <li>
                                    <Link to='/'>Contact</Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h2 className='text-2xl font-semibold my-4'>Category</h2>
                            <ul>
                                <li>
                                    <Link to='/'>Electronic</Link>
                                </li>
                                <li>
                                    <Link to='/'>Footwear</Link>
                                </li>
                                <li>
                                    <Link to='/'>Accessories</Link>
                                </li>
                                <li>
                                    <Link to='/'>Audio</Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h2 className='text-2xl font-semibold my-4'>Contact</h2>
                            <p>70 Washington Square South, New York, Ny 10012, United State</p>
                            <p>+12345 678 910</p>
                            <p>+12345 678 109</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className='container mx-auto text-center py-4 text-white'>
                <p>Copyright 2025 Softtouch </p>
            </div>
        </footer >
    )
}

export default Footer