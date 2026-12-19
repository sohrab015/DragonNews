import React from 'react';
import { Outlet } from 'react-router';
import Header from '../component/Header/Header';

const Home = () => {
    return (
        <div>
            <header>
                <Header></Header>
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