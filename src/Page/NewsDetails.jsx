import React from 'react';
import Header from '../component/Header/Header';
import RightAside from '../component/HomeLayout/RightAside';
import NewsDetailsCard from '../component/NewsDetails/NewsDetailsCard';
import { useLoaderData, useParams } from 'react-router';

const NewsDetails = () => {

    const data = useLoaderData()
    const {id} = useParams()

    const news = data.find(singleNews => String(singleNews.id) === String(id))

    return (
        <div>
            <header className='py-3'>
                <Header></Header>
            </header>

            <main className='mx-auto grid w-[94%] max-w-[1440px] grid-cols-12 gap-5 pb-10'>

                <section className='col-span-12 xl:col-span-9'>
                    <h2 className='font-bold mb-5'>News Details</h2>
                    {news
                        ? <NewsDetailsCard news={news}></NewsDetailsCard>
                        : <div className='rounded-xl border border-base-300 bg-base-100 p-10 text-center'>
                            <h1 className='text-2xl font-bold'>News not found</h1>
                            <a href="/" className='btn btn-primary mt-5 text-white'>Back to home</a>
                        </div>
                    }

                </section>

                <aside className='hidden h-fit xl:col-span-3 xl:block xl:sticky xl:top-4'>
                    <RightAside></RightAside>
                </aside>

            </main>
        </div>
    );
};

export default NewsDetails;