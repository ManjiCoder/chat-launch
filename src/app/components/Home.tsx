'use client';

import { useState } from 'react';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';

export default function ChatLaunchGenerator() {
  const [phone, setPhone] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [generatedLink, setGeneratedLink] = useState<string>('');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const generateLink = () => {
    if (!phone) return alert('Please enter a valid phone number');
    const encodedMessage = encodeURIComponent(message);
    const link = `https://wa.me/${phone.replace(/\D/g, '')}${
      message ? `?text=${encodedMessage}` : ''
    }`;
    setGeneratedLink(link);
  };

  const copyToClipboard = () => {
    if (!generatedLink) return;
    navigator.clipboard.writeText(generatedLink);
    alert('Link copied to clipboard!');
  };

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <div
      className={`max-w-xl mx-auto p-6 rounded-xl mt-10 ${
        theme === 'light'
          ? 'bg-white text-gray-800'
          : 'bg-gray-900 text-gray-100'
      }`}
    >
      {/* Theme Toggle */}
      <div className='flex justify-end mb-4'>
        <button
          onClick={toggleTheme}
          className='px-3 py-1 rounded-full border hover:bg-gray-200 dark:hover:bg-gray-700 transition'
        >
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </button>
      </div>

      <h2 className='text-2xl font-bold mb-4 text-center'>
        WhatsApp Link Generator
      </h2>

      {/* Phone Input */}
      <div className='mb-4'>
        <label className='block mb-2 font-medium'>Phone Number</label>
        <PhoneInput
          placeholder='Enter phone number'
          value={phone}
          onChange={setPhone}
          defaultCountry='IN'
          international
          countryCallingCodeEditable
          className='w-full border rounded px-3 py-2 text-gray-800 dark:text-gray-100 bg-gray-50 dark:bg-gray-800'
        />
      </div>

      {/* Message Input */}
      <div className='mb-4'>
        <label className='block mb-2 font-medium'>
          Prefilled Message (Optional)
        </label>
        <input
          type='text'
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder='Hi, I’d like to chat!'
          className='w-full border rounded px-3 py-2 text-gray-800 dark:text-gray-100 bg-gray-50 dark:bg-gray-800'
        />
      </div>

      {/* Generate Button */}
      <button
        onClick={generateLink}
        className='w-full bg-green-600 text-white py-2 rounded font-medium hover:bg-green-700 transition'
      >
        Generate Link
      </button>

      {/* Generated Link & Actions */}
      {generatedLink && (
        <div className='mt-6 text-center'>
          <p className='mb-2 break-words'>
            <a
              href={generatedLink}
              target='_blank'
              rel='noopener'
              className='text-green-600 underline'
            >
              {generatedLink}
            </a>
          </p>
          <div className='flex justify-center gap-4 mb-4 flex-wrap'>
            <button
              onClick={copyToClipboard}
              className='bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition'
            >
              Copy Link
            </button>
            <a
              href={generatedLink}
              target='_blank'
              rel='noopener'
              className='bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition'
            >
              Open Link
            </a>
          </div>
          {/* <QRCode value={generatedLink} size={160} includeMargin={true} /> */}
        </div>
      )}
    </div>
  );
}
