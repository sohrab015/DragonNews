import React, { useState } from 'react';
import logo from '../../assets/logo.png';
import { format } from 'date-fns';

const Header = () => {
    const [today] = useState(() => new Date());
    return (
        <div className='flex flex-col items-center gap-2 px-4 py-6 text-center'>
            <img className='w-[260px] sm:w-[320px]' src={logo} alt="Dragon News" />
            <p className='text-sm font-medium text-accent sm:text-base'>Journalism Without Fear or Favour</p>
            <p className='text-xs font-semibold text-accent sm:text-sm'>{format(today, 'EEEE, MMMM dd, yyyy')}</p>
        </div>
    );
};

export default Header;