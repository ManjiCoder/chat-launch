'use client';

import Whatsapp from '@/utils/whatsapp';
import { PhoneNumberUtil } from 'google-libphonenumber';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { FaWhatsapp } from 'react-icons/fa';
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';

const phoneUtil = PhoneNumberUtil.getInstance();
const isPhoneValid = (phone: string) => {
  try {
    return phoneUtil.isValidNumber(phoneUtil.parseAndKeepRawInput(phone));
  } catch {
    return false;
  }
};

interface FormValues {
  phoneNumber: string;
  message: string;
}

export default function FullPageChatLaunch() {
  const [generatedURL, setGeneratedURL] = useState<string>('');
  const {
    control,
    handleSubmit,
    register,
    formState: { isSubmitting, errors },
  } = useForm<FormValues>({
    defaultValues: {
      phoneNumber: '918369350353',
      message: '',
    },
  });

  const onSubmit = (data: FormValues) => {
    const whatsapp = new Whatsapp(data.phoneNumber, data.message || 'Hello!');
    const url = whatsapp.getURL();
    setGeneratedURL(url);
    window.open(url, '_blank');
  };

  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-400 to-blue-500 p-6'>
      {/* Hero */}
      <div className='text-center mb-12'>
        <h1 className='text-5xl sm:text-6xl font-extrabold text-white mb-4 drop-shadow-lg'>
          ChatLaunch
        </h1>
        <p className='text-lg sm:text-xl text-white/90 drop-shadow-md'>
          Create your WhatsApp link instantly. Share. Chat. Connect.
        </p>
      </div>

      {/* Form Card */}
      <div className='w-full max-w-lg bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-8'>
        <form className='flex flex-col gap-5' onSubmit={handleSubmit(onSubmit)}>
          {/* Phone Input */}
          <Controller
            name='phoneNumber'
            control={control}
            rules={{
              required: 'Phone number is required',
              validate: (value) =>
                isPhoneValid(value) || 'Invalid phone number',
            }}
            render={({ field }) => (
              <div className='flex flex-col w-full'>
                <PhoneInput
                  defaultCountry='in'
                  value={field.value}
                  onChange={field.onChange}
                  inputClassName='w-full border rounded-xl px-4 py-3 text-gray-800 dark:text-gray-100 bg-gray-100 dark:bg-gray-800 focus:ring-2 focus:ring-green-400 transition focus:outline-none'
                />
                {errors.phoneNumber && (
                  <span className='text-red-500 text-sm mt-1'>
                    {errors.phoneNumber.message}
                  </span>
                )}
              </div>
            )}
          />

          {/* Message Input */}
          <input
            type='text'
            placeholder='Enter a message (optional)'
            {...register('message')}
            className='w-full border rounded-xl px-4 py-3 text-gray-800 dark:text-gray-100 bg-gray-100 dark:bg-gray-800 focus:ring-2 focus:ring-green-400 transition focus:outline-none'
          />

          {/* Submit Button */}
          <button
            disabled={isSubmitting}
            type='submit'
            className='flex items-center justify-center gap-3 bg-gradient-to-r from-green-500 to-green-700 text-white font-bold rounded-xl h-12 px-6 text-lg hover:from-green-600 hover:to-green-800 transform hover:scale-105 transition-all shadow-lg disabled:cursor-not-allowed cursor-pointer'
          >
            <FaWhatsapp className='w-6 h-6' />
            Open WhatsApp
          </button>
        </form>

        {/* Generated URL */}
        {generatedURL && (
          <div className='mt-6 p-5 border rounded-xl bg-gray-50 dark:bg-gray-800 text-center text-gray-700 dark:text-gray-200 break-words shadow-inner'>
            <p className='mb-2 font-medium'>Your WhatsApp link:</p>
            <a
              href={generatedURL}
              target='_blank'
              rel='noopener noreferrer'
              className='text-green-600 underline break-all'
            >
              {generatedURL}
            </a>
          </div>
        )}
      </div>

      {/* Footer */}
      <p className='mt-12 text-white/80 text-sm sm:text-base'>
        Powered by ChatLaunch 🚀
      </p>
    </div>
  );
}
