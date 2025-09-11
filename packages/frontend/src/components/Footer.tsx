import React from 'react';
import authModal from './AuthModal.tsx';

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4 pl-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-xl font-bold mb-4 flex items-center">About Us</h3>
          <p className="text-gray-300 mb-4">An application dedicated to simplifying personal finance management through intuitive design and smart expense tracking tools</p>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-4 flex items-center">
            <i data-feather="link" className="mr-2"></i> Quick Links
          </h3>
          <ul className="space-y-2">
            <li>
              <a
                href="#home"
                className="footer-link text-gray-400 hover:text-white flex items-center"
              >
                Home
              </a>
            </li>
            <li>
              <a href="#features" className="footer-link text-gray-400 hover:text-white flex items-center">
                Feature
              </a>
            </li>
            <li>
              <a href="#" className="footer-link text-gray-400 hover:text-white flex items-center">
                Login
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-4 flex items-center">
            <i data-feather="mail" className="mr-2"></i> Contact Us
          </h3>
          <div className="flex space-x-4">
            <a href="#" className="text-2xl text-gray-400 hover:text-blue-400">
              <i className="fa-brands fa-facebook"></i>
            </a>
            <a href="#" className="text-2xl text-gray-400 hover:text-blue-400">
              <i className="fa-brands fa-twitter"></i>
            </a>
            <a href="#" className="text-2xl text-gray-400 hover:text-red-500">
              <i className="fa-brands fa-youtube"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;