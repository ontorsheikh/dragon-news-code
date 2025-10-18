import React from 'react';
import swimmingImage from "../../assets/swimming.png";
import classImg from "../../assets/class.png";

import playImg from "../../assets/playground.png";

const Qzone = () => {
    return (
        <div className='bg-base-200 p-3'>
            <h2 className='font-bold mb-5'>Q-Zone</h2>
            <div className='space-y-5'>
             
                <img className='' src={swimmingImage} alt="swimming" />
                <img className='' src={classImg} alt="class" />
                <img className='' src={playImg} alt="playground" />
            </div>
        </div>
    );
};

export default Qzone;