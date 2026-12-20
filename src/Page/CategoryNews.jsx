import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import NewsCard from '../component/NewsCard/NewsCard';

const CategoryNews = () => {

    const { id } = useParams()
    const data = useLoaderData()

    const [categoryNews, setCategoryNews] = useState([])

    useEffect(() => {
        if (id == 0) {
            setCategoryNews(data)
            return
        } else if (id == 1) {
            const filteredDNews = data.filter(news => news.others.is_today_pick == true)
            setCategoryNews(filteredDNews)
        } else {
            const filteredDNews = data.filter(news => news.category_id == id)
            setCategoryNews(filteredDNews)
        }
    }, [data, id])

    return (
        <div>
            <h1 className='font-bold text-center mb-5'>Total <span className='text-secondary'>{categoryNews.length}</span> News</h1>

            <div className='grid grid-cols-1 space-y-3'>
                {
                    categoryNews.map(news => <NewsCard key={news.id} news={news}></NewsCard>)
                }
            </div>
        </div>
    );
};

export default CategoryNews;