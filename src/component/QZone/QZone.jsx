import React from 'react';
import swimmingImg from '../../assets/swimming.png';
import classImg from '../../assets/class.png';
import playImg from '../../assets/playground.png';

const QZone = () => {
    return (
        <div className='space-y-5'>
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