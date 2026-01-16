import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

const Footer = () => {
  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/Arvind171219',
      icon: <FaGithub size={24} />,
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/arvind-kumar-239a741a0/',
      icon: <FaLinkedin size={24} />,
    },
    {
      name: 'LeetCode',
      url: 'https://leetcode.com/arvindkr',
      icon: <SiLeetcode size={24} />,
    },
    {
      name: 'Email',
      url: 'mailto:arvindkr40882@gmail.com',
      icon: <FaEnvelope size={24} />,
    },
  ];

  return (
    <footer className="bg-dark-200 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center space-y-4">
          <div className="flex space-x-6">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors transform hover:scale-110"
                aria-label={link.name}
              >
                {link.icon}
              </a>
            ))}
          </div>
          <div className="text-gray-400 text-sm text-center">
            <p>&copy; {new Date().getFullYear()} Arvind Kumar. All rights reserved.</p>
            <p className="mt-1">Built with React, Tailwind CSS & Framer Motion</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
