import React from 'react';
import { FaFacebook, FaGithub, FaGoogle, FaInstagram, FaTwitter } from 'react-icons/fa';

const FindUs = () => {
    return (
        <div>
            <h2 className='font-bold mb-5'>Find Us On:</h2>

            <div>
                <div className="join join-vertical w-full">
                    <button className="btn bg-base-200 join-item"><FaGoogle></FaGoogle> Google</button>
                    <button className="btn bg-base-200 join-item"><FaGithub></FaGithub> GitHub</button>
                    <button className="btn bg-base-200 join-item"><FaFacebook></FaFacebook> FaceBook</button>
                    <button className="btn bg-base-200 join-item"><FaInstagram></FaInstagram> Instagram</button>
                    <button className="btn bg-base-200 join-item"><FaTwitter></FaTwitter> Twitter</button>
                </div>
            </div>
        </div>
    );
};

export default FindUs;