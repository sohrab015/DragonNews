import React, { useEffect, useState } from 'react';
import Header from '../component/Header/Header';
import RightAside from '../component/HomeLayout/RightAside';
import NewsDetailsCard from '../component/NewsDetails/NewsDetailsCard';
import { useLoaderData, useParams } from 'react-router';

const NewsDetails = () => {

    const data = useLoaderData()
    const {id} = useParams()

    const [news, setNews] = useState({})

    useEffect(() => {
        const newsDetails = data.find(singleNews => singleNews.id == id)
        setNews(newsDetails)
    }, [data, id])

    return (
        <div>
            <header className='py-3'>
                <Header></Header>
            </header>

            <main className='w-11/12 mx-auto grid grid-cols-12 gap-3'>

                <section className='col-span-9'>
                    <h2 className='font-bold mb-5'>News Details</h2>

                    <NewsDetailsCard news={news}></NewsDetailsCard>

                </section>

                <aside className='col-span-3 sticky top-2 h-fit'>
                    <RightAside></RightAside>
                </aside>

            </main>
        </div>
    );
};

export default NewsDetails;