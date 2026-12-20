import React, { useEffect, useState } from 'react';
import NewsCard from '../component/NewsCard/NewsCard';

const Home2 = () => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/news.json')
            .then((res) => res.json())
            .then((data) => setNews(data))
            .catch(() => setNews([]))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div className='flex min-h-72 items-center justify-center'>
                <span className='loading loading-spinner loading-lg text-secondary'></span>
            </div>
        );
    }

    return (
        <div>
            <div className='mb-5 flex items-end justify-between'>
                <div>
                    <p className='text-sm font-semibold uppercase tracking-[0.2em] text-secondary'>Top Stories</p>
                    <h1 className='mt-1 text-2xl font-bold text-primary'>Latest News</h1>
                </div>
                <span className='text-sm text-accent'>{news.length} articles</span>
            </div>
            <div className='space-y-5'>
                {news.map((item) => <NewsCard key={item.id} news={item} />)}
            </div>
        </div>
    );
};

export default Home2;