import React from 'react';
import { Outlet } from 'react-router';
import Header from '../component/Header/Header';
import LatestNews from '../component/LatestNews/LatestNews';
import NavBar from '../component/NavBar/NavBar';
import LeftAside from '../component/HomeLayout/LeftAside';
import RightAside from '../component/HomeLayout/RightAside';

const Home = () => {
    return (
        <div className='min-h-screen bg-base-200/40'>
            <header>
                <Header></Header>
                <section className='mx-auto my-3 w-[94%] max-w-[1440px]'>
                    <LatestNews></LatestNews>
                </section>
                
                <nav className='mx-auto my-3 w-[94%] max-w-[1440px]'>
                    <NavBar></NavBar>
                </nav>
            </header>

            <main className='mx-auto grid w-[94%] max-w-[1440px] grid-cols-12 gap-5 pb-10 lg:gap-6'>
                <aside className='hidden h-fit lg:col-span-3 lg:block lg:sticky lg:top-4'>
                    <LeftAside></LeftAside>
                </aside>

                <section className="col-span-12 lg:col-span-9 xl:col-span-6">
                    <Outlet></Outlet>
                </section>

                <aside className='hidden h-fit xl:col-span-3 xl:block xl:sticky xl:top-4'>
                    <RightAside></RightAside>
                </aside>
            </main>
        </div>
    );
};

export default Home;