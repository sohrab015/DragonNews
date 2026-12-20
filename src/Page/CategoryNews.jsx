import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import NewsCard from '../component/NewsCard/NewsCard';

const CategoryNews = () => {

    const { id } = useParams()
    const data = useLoaderData()

    const categoryNews = id == 0
        ? data
        : id == 1
            ? data.filter(news => news.others?.is_trending)
            : data.filter(news => String(news.category_id) === String(id))

    return (
        <div>
            <div className='mb-5 flex items-end justify-between'>
                <div>
                    <p className='text-sm font-semibold uppercase tracking-[0.2em] text-secondary'>Category</p>
                    <h1 className='mt-1 text-2xl font-bold text-primary'>News Articles</h1>
                </div>
                <span className='text-sm text-accent'>{categoryNews.length} articles</span>
            </div>

            <div className='grid grid-cols-1 space-y-5'>
                {
                    categoryNews.map(news => <NewsCard key={news.id} news={news}></NewsCard>)
                }
            </div>
        </div>
    );
};

export default CategoryNews;