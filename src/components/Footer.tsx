import { Contact } from 'lucide-react';
import React from 'react'

function Footer() {

    const FooterMenu = {
        shop: [
            "Smartphones",
            "PC & Laptops",
            "Washing Machines",
            "Cameras",
            "Sound Systems",
            "Air Conditioners",
            "Bedroom Furniture",
            "Smart Watches",
        ],
        Needhelp: [
            "Order Status",
            "Delivery",
            "Returns",
            "Payment Options",
            "Contact Us",
        ],
        ContactUs: [
            {
                address: "123 Electronic Ave, Tech City, TX 75001",
                email: "electronicstore@gmail.com",
                contact: "(123) 456-7890",
            },
        ],
        
    };
       

  return (
    <div style={{backgroundColor: "#27323f"}} className=" text-white p-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="footer-logo">
            <h2 className='text-2xl font-bold mb-4'>Electronic Store</h2>
            <p className="text-xl">Your one-stop shop for the latest electronics and gadgets.</p>
        </div>
        <div className="footer-menu">
            <h3 className="text-lg font-semibold mb-4">Shop</h3>
            <ul>
                {FooterMenu.shop.map((item) => (
                    <li key={item} className="mb-2 hover:underline cursor-pointer">{item}</li>
                ))}
            </ul>
        </div>
        <div className="footer-menu">
            <h3 className="text-lg font-semibold mb-4">Need Help?</h3>
            <ul>
                {FooterMenu.Needhelp.map((item) => (
                    <li key={item} className="mb-2 hover:underline cursor-pointer">{item}</li>  
                ))}
            </ul>
        </div>
        <div className="footer-contact">
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul>
                {FooterMenu.ContactUs.map((info, index) => (
                    <li key={index} className="mb-2">
                        <p>{info.address}</p>
                        <p>Email: {info.email}</p>
                        <p>Phone: {info.contact}</p>
                    </li>
                ))}
            </ul>
        </div>
    </div>
  )
}

export default Footer