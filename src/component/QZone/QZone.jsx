import React from 'react';
import swimmingImg from '../../assets/swimming.png';
import classImg from '../../assets/class.png';
import playImg from '../../assets/playground.png';

const QZone = () => {
    return (
        <div className='space-y-3 rounded-xl border border-base-300 bg-base-100 p-4 shadow-sm'>
            <h2 className='mb-3 font-bold text-primary'>Q-Zone</h2>
            <div>
                <img src={swimmingImg} alt="" />
            </div>
            <div>
                <img src={classImg} alt="" />
            </div>
            <div>
                <img src={playImg} alt="" />
            </div>
        </div>
    );
};

export default QZone;