import React from 'react';
import { FaArrowLeft, FaEye, FaRegBookmark, FaShareNodes, FaStar } from 'react-icons/fa6';
import { Link } from 'react-router';

const NewsDetailsCard = ({ news }) => {
    if (!news?.id) {
        return (
            <div className='rounded-sm border border-base-300 bg-base-100 p-10 text-center'>
                <span className='loading loading-spinner loading-lg text-primary'></span>
                <p className='mt-3 text-accent'>Loading news details...</p>
            </div>
        );
    }

    const publishedDate = news.author?.published_date
        ? new Date(news.author.published_date).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        })
        : 'Unknown date';

    const publishedTime = news.author?.published_date
        ? new Date(news.author.published_date).toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit'
        })
        : '';

    const rating = Math.max(0, Math.min(5, Number(news.rating?.number) || 0));
    const stars = Array.from({ length: 5 }, (_, index) => index < rating);

    return (
        <article className='overflow-hidden rounded-sm border border-base-300 bg-base-100 shadow-sm'>
            <figure>
                <img
                    className='aspect-video w-full object-cover'
                    src={news.image_url || news.thumbnail_url}
                    alt={news.title}
                />
            </figure>

            <div className='px-5 py-6 sm:px-8 sm:py-8'>
                <div className='mb-4 flex flex-wrap items-center gap-2'>
                    {news.others?.is_trending && (
                        <span className='badge badge-secondary badge-sm text-white'>Trending</span>
                    )}
                    {news.others?.is_today_pick && (
                        <span className='badge badge-primary badge-outline badge-sm'>Today's Pick</span>
                    )}
                    {news.production && (
                        <span className='badge badge-ghost badge-sm'>Production</span>
                    )}
                </div>

                <h1 className='text-2xl font-bold leading-tight text-primary sm:text-3xl'>
                    {news.title}
                </h1>

                <header className='mt-5 flex flex-wrap items-center justify-between gap-4 border-y border-base-300 py-4'>
                    <div className='flex items-center gap-3'>
                        <img
                            className='h-12 w-12 rounded-full object-cover'
                            src={news.author?.img}
                            alt={news.author?.name || 'Author'}
                        />
                        <div>
                            <h2 className='font-semibold text-primary'>
                                {news.author?.name || 'Unknown author'}
                            </h2>
                            <p className='text-sm text-accent'>
                                {publishedDate}{publishedTime ? ` at ${publishedTime}` : ''}
                            </p>
                        </div>
                    </div>

                    <div className='flex items-center gap-2 text-accent'>
                        <button type='button' aria-label='Save news' className='btn btn-ghost btn-sm'>
                            <FaRegBookmark size={18} />
                        </button>
                        <button type='button' aria-label='Share news' className='btn btn-ghost btn-sm'>
                            <FaShareNodes size={18} />
                        </button>
                    </div>
                </header>

                <p className='mt-6 text-base leading-8 text-accent sm:text-lg'>
                    {news.details}
                </p>

                {Array.isArray(news.tags) && news.tags.length > 0 && (
                    <div className='mt-6 flex flex-wrap gap-2'>
                        {news.tags.map((tag) => (
                            <span key={tag} className='badge badge-ghost px-3 py-3 text-sm capitalize'>
                                #{tag}
                            </span>
                        ))}
                    </div>
                )}

                <footer className='mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-base-300 pt-5'>
                    <div className='flex flex-wrap items-center gap-3'>
                        <div className='flex items-center gap-0.5' aria-label={`${rating} out of 5 stars`}>
                            {stars.map((active, index) => (
                                <FaStar
                                    key={index}
                                    size={16}
                                    className={active ? 'text-warning' : 'text-base-300'}
                                />
                            ))}
                        </div>
                        <span className='font-semibold text-primary'>{rating}</span>
                        {news.rating?.badge && (
                            <span className='badge badge-outline badge-sm capitalize'>
                                {news.rating.badge}
                            </span>
                        )}
                    </div>

                    <div className='flex items-center gap-2 text-accent'>
                        <FaEye size={18} />
                        <span className='font-medium'>
                            {Number(news.total_view || 0).toLocaleString()} views
                        </span>
                    </div>
                </footer>

                <div className='mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-accent'>
                    <div className='flex flex-wrap gap-3'>
                        <span>ID: {news.id}</span>
                        <span>Category: {news.category_id}</span>
                        <span>Production: {news.production ? 'Yes' : 'No'}</span>
                    </div>
                    <a
                        href={news.image_url || news.thumbnail_url}
                        target='_blank'
                        rel='noreferrer'
                        className='link link-primary'
                    >
                        View full image
                    </a>
                </div>

                <Link
                    to={`/category/${news.category_id}`}
                    className='btn btn-primary mt-7 text-white'
                >
                    <FaArrowLeft />
                    All News in this Category
                </Link>
            </div>
        </article>
    );
};

export default NewsDetailsCard;