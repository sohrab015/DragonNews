import React from 'react';
import MarqueeModule from 'react-fast-marquee';

// Extract .default if Vite wrapped the component in an object
const Marquee = MarqueeModule.default || MarqueeModule;

const LatestNews = () => {
    return (
        <div className='flex items-center gap-5 bg-base-200 p-3'>
            <p className='text-base-100 bg-secondary px-3 py-2'>Latest</p>
            <Marquee className="flex gap-10" pauseOnHover={true} speed={60}>
                <p className='font-semibold'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat asperiores quibusdam dolorum qui quos laudantium neque a magnam molestias aspernatur.
                </p>
                <p className='font-semibold'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat asperiores quibusdam dolorum qui quos laudantium neque a magnam molestias aspernatur.
                </p>
                <p className='font-semibold'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat asperiores quibusdam dolorum qui quos laudantium neque a magnam molestias aspernatur.
                </p>
            </Marquee>
        </div>
    );
};

export default LatestNews;
