import React from 'react';
import MarqueeModule from 'react-fast-marquee';

// Extract .default if Vite wrapped the component in an object
const Marquee = MarqueeModule.default || MarqueeModule;

const LatestNews = () => {
    return (
        <div className='flex items-center rounded-lg border border-base-300 bg-base-100 p-2 shadow-sm'>
            <p className='shrink-0 rounded-md bg-secondary px-3 py-2 text-sm font-bold text-white'>Latest</p>
            <Marquee className="flex gap-10" pauseOnHover={true} speed={60}>
                <p className='font-semibold'>
                    Bangladesh records strong export growth in the first quarter of 2025
                </p>
                <p className='font-semibold'>
                    Central bank announces new measures to control inflation
                </p>
                <p className='font-semibold'>
                    Technology and sports highlights from around the country
                </p>
            </Marquee>
        </div>
    );
};

export default LatestNews;
