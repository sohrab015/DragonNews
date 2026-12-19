import React from 'react';
import { Outlet } from 'react-router';
import Header from '../component/Header/Header';
import LatestNews from '../component/LatestNews/LatestNews';
import NavBar from '../component/NavBar/NavBar';

const Home = () => {
    return (
        <div>
            <header>
                <Header></Header>

                <section className='w-11/12 mx-auto my-3'>
                    <LatestNews></LatestNews>
                </section>
                
                <nav className='w-11/12 mx-auto my-3'>
                    <NavBar></NavBar>
                </nav>
            </header>

            <main>
                <section className="leftNav">

                </section>

                <section className="main">
                    <Outlet></Outlet>
                </section>

                <section className="rightNav">

                </section>
            </main>
        </div>
    );
};

export default Home;