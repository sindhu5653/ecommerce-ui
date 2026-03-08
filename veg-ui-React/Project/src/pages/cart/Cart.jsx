import React, { useEffect, useState } from 'react';
import { HiOutlineShoppingCart } from "react-icons/hi2";
import { CiLocationOn } from "react-icons/ci";
import { MdOutlinePayment } from "react-icons/md";
import { TiTick } from "react-icons/ti";
import { RiDeleteBinLine } from "react-icons/ri";

import Shipping from '../../components/shipping/Shipping';
import Payment from '../../components/payment/Payment';
import Success from '../../components/success/Success';

const Cart = () => {
    const [cartData, setCartData] = useState([]);
    const [showAll, setShowAll] = useState('cart');

    useEffect(() => {
        const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
        setCartData(storedCart);
    }, []);

    const handleIncrement = (index) => {
        const updatedCart = [...cartData];
        updatedCart[index].quantity += 1;
        setCartData(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
    };

    const handleDecrement = (index) => {
        const updatedCart = [...cartData];
        if (updatedCart[index].quantity > 1) {
            updatedCart[index].quantity -= 1;
            setCartData(updatedCart);
            localStorage.setItem('cart', JSON.stringify(updatedCart));
        }
    };

    const handleRemove = (indexToRemove) => {
        const updatedCart = cartData.filter((_, index) => index !== indexToRemove);
        setCartData(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
    };

    return (
        <div>

            <div className='relative'>
                <img
                    className='w-full h-[350px] object-cover'
                    src="https://images.unsplash.com/photo-1711211315741-f930efda5f74?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fGNhcnQlMjBmcnVpdHMlMkN2ZWdpdGFibGVzJTIwbWl4ZWR8ZW58MHx8MHx8fDA%3D"
                    alt="cart"
                />
                <h1 className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-6xl text-white font-semibold'>
                    My Cart
                </h1>
            </div>


            <div className='flex gap-30 items-center bg-white border border-gray-400 rounded-md mt-3 mx-auto w-fit px-2 py-4 shadow'>
                <div onClick={() => setShowAll('cart')} className='cursor-pointer ml-10'>
                    <HiOutlineShoppingCart className='size-6 mx-auto hover:text-green-500' />
                    <h1 className='text-sm'>My Cart</h1>
                </div>
                <div onClick={() => setShowAll('shipping')} className='cursor-pointer'>
                    <CiLocationOn className='size-6 mx-auto hover:text-green-500' />
                    <h1 className='text-sm'>Shipping</h1>
                </div>
                <div onClick={() => setShowAll('payment')} className='cursor-pointer'>
                    <MdOutlinePayment className='size-6 mx-auto hover:text-green-500' />
                    <h1 className='text-sm'>Payment</h1>
                </div>
                <div onClick={() => setShowAll('success')} className='cursor-pointer mr-10'>
                    <TiTick className='size-6 mx-auto hover:text-green-500' />
                    <h1 className='text-sm'>Success</h1>
                </div>
            </div>


            {showAll === 'cart' && (
                <div className='mt-8 mx-auto w-fit border'>
                    <div className='flex gap-10 p-4 border-b font-bold text-gray-700'>
                        <div className='w-[500px]'>Product</div>
                        <div className='w-[150px]'>Quantity</div>
                        <div className='w-[80px]'>Price</div>
                        <div className='w-[100px]'>Total Price</div>
                        <div>Delete</div>
                    </div>

                    {cartData.length === 0 && (
                        <div className='p-4 text-gray-500'>Your cart is empty.</div>
                    )}

                    {cartData?.map((item, index) => (
                        <div key={item.product?.id || index} className='flex gap-10 p-4 border-b items-center'>
                            <div className='flex items-center w-[500px]'>
                                <img
                                    className='w-[80px] h-[80px] object-cover'
                                    src={item.product?.images?.[0]}
                                    alt="product"
                                />
                                <h1 className='font-semibold ml-4'>{item.product?.title}</h1>
                            </div>

                            <div className='flex items-center justify-center gap-2 border border-green-400 rounded-md w-fit h-fit mt-5'>
                                <button
                                    onClick={() => handleDecrement(index)}
                                    className='px-2 py-1 border rounded-md bg-[#2de089] text-white hover:bg-black hover:text-[#2de089]'
                                >
                                    -
                                </button>
                                <span className='w-8 text-center'>{item.quantity}</span>
                                <button
                                    onClick={() => handleIncrement(index)}
                                    className='px-2 py-1 border rounded-md bg-[#2de089] text-white hover:bg-black hover:text-[#2de089]'
                                >
                                    +
                                </button>
                            </div>

                            <div className='w-[150px] text-center'>${item.product?.price}</div>
                            <div className='text-center w-[80px]'>
                                ${(item.product?.price * item.quantity).toFixed(2)}
                            </div>

                            <div>
                                <button
                                    onClick={() => handleRemove(index)}
                                    className='px-3 py-1 text-2xl text-green-500 rounded-md'
                                >
                                    <RiDeleteBinLine />
                                </button>
                            </div>
                        </div>
                    ))}

                    <div className='p-4 text-right font-bold text-lg'>
                        Total Amount: $
                        {cartData.reduce((total, item) => total + item.product.price * item.quantity, 0).toFixed(2)}
                    </div>
                </div>
            )}


            {showAll === 'shipping' && <Shipping setShowAll={setShowAll} />}
            {showAll === 'payment' && <Payment setShowAll={setShowAll} />}
            {showAll === 'success' && <Success setShowAll={setShowAll} />}


            {showAll === 'cart' && (
                <div className='flex justify-center gap-5 mt-8 mb-5 mx-auto'>
                    <button
                        className='border text-center rounded px-4 py-2 w-[100px] bg-[#2de089] text-white hover:bg-black hover:text-[#2de089]'
                        onClick={() => setShowAll('shipping')}>
                        Next
                    </button>
                </div>
            )}
        </div>
    );
};

export default Cart;
