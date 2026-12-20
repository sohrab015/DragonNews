import React from 'react';
import { FaFacebook, FaGithub, FaGoogle, FaInstagram, FaTwitter } from 'react-icons/fa';

const FindUs = () => {
    return (
        <div className='mb-5 rounded-xl border border-base-300 bg-base-100 p-4 shadow-sm'>
            <h2 className='mb-4 font-bold text-primary'>Find Us On</h2>

            <div>
                <div className="join join-vertical w-full">
                    <a href="https://www.google.com" target="_blank" rel="noreferrer" className="btn bg-base-200 join-item"><FaGoogle /> Google</a>
                    <a href="https://github.com" target="_blank" rel="noreferrer" className="btn bg-base-200 join-item"><FaGithub /> GitHub</a>
                    <a href="https://facebook.com" target="_blank" rel="noreferrer" className="btn bg-base-200 join-item"><FaFacebook /> Facebook</a>
                    <a href="https://instagram.com" target="_blank" rel="noreferrer" className="btn bg-base-200 join-item"><FaInstagram /> Instagram</a>
                    <a href="https://twitter.com" target="_blank" rel="noreferrer" className="btn bg-base-200 join-item"><FaTwitter /> Twitter</a>
                </div>
            </div>
        </div>
    );
};

export default FindUs;