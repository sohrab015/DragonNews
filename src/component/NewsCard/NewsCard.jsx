import React from 'react';
import { FaEye, FaShareNodes, FaStar, FaRegBookmark } from 'react-icons/fa6';
import { Link } from 'react-router';

const NewsCard = ({ news }) => {
    const publishedDate = new Date(news.author.published_date).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    });

    const stars = Array.from({ length: 5 }, (_, index) => index < news.rating.number);

    return (
        <article className='news-card overflow-hidden rounded-xl border border-base-300 bg-base-100 shadow-sm'>
                <header className='flex items-center justify-between px-5 py-4'>
                    <div className='flex items-center gap-3'>
                        <img
                            className='h-11 w-11 rounded-full object-cover'
                            src={news.author.img}
                            alt={news.author.name}
                        />
                        <div>
                            <h3 className='font-semibold text-primary'>{news.author.name}</h3>
                            <p className='text-sm text-accent'>{publishedDate}</p>
                        </div>
                    </div>

                    <div className='flex items-center gap-4 text-accent'>
                        <button
                            type='button'
                            onClick={(e) => e.preventDefault()}
                            aria-label='Save news'
                            className='btn btn-ghost btn-sm px-2'
                        >
                            <FaRegBookmark size={18} />
                        </button>
                        <button
                            type='button'
                            onClick={(e) => e.preventDefault()}
                            aria-label='Share news'
                            className='btn btn-ghost btn-sm px-2'
                        >
                            <FaShareNodes size={18} />
                        </button>
                    </div>
                </header>

                <div className='px-5'>
                    <div className='mb-3 flex flex-wrap gap-2'>
                        {news.others.is_trending && (
                            <span className='badge badge-secondary badge-sm text-white'>Trending</span>
                        )}
                        {news.others.is_today_pick && (
                            <span className='badge badge-primary badge-outline badge-sm'>Today's Pick</span>
                        )}
                    </div>

                    <Link to={`/news-details/${news.id}`} className='group'>
                        <h2 className='text-xl font-bold leading-7 text-primary transition group-hover:text-secondary'>
                            {news.title}
                        </h2>
                    </Link>
                </div>

                <figure className='mt-5 px-5'>
                    <img
                        className='aspect-[16/9] w-full rounded-sm object-cover'
                        src={news.thumbnail_url}
                        alt={news.title}
                    />
                </figure>

                <div className='px-5 py-5'>
                    <p className='line-clamp-3 text-sm leading-6 text-accent'>
                        {news.details}
                    </p>
                    <Link to={`/news-details/${news.id}`} className='link link-secondary mt-3 inline-block text-sm font-semibold'>
                        Read full story
                    </Link>

                    <div className='mt-4 flex flex-wrap gap-2'>
                        {news.tags.map((tag) => (
                            <span key={tag} className='badge badge-ghost px-3 py-3 text-xs capitalize'>
                                #{tag}
                            </span>
                        ))}
                    </div>

                    <footer className='mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-base-300 pt-4'>
                        <div className='flex items-center gap-3'>
                            <div className='flex items-center gap-0.5' aria-label={`${news.rating.number} out of 5 stars`}>
                                {stars.map((active, index) => (
                                    <FaStar
                                        key={index}
                                        size={16}
                                        className={active ? 'text-warning' : 'text-base-300'}
                                    />
                                ))}
                            </div>
                            <span className='font-semibold text-primary'>{news.rating.number}</span>
                            <span className='badge badge-outline badge-sm capitalize'>{news.rating.badge}</span>
                        </div>

                        <div className='flex items-center gap-2 text-accent'>
                            <FaEye size={18} />
                            <span className='font-medium'>{news.total_view.toLocaleString()}</span>
                        </div>
                    </footer>

                    <div className='mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-accent'>
                        <div className='flex gap-3'>
                            <span>ID: {news.id}</span>
                            <span>Category: {news.category_id}</span>
                            <span>Production: {news.production ? 'Yes' : 'No'}</span>
                        </div>
                        <a
                            href={news.image_url}
                            target='_blank'
                            rel='noreferrer'
                            onClick={(e) => e.stopPropagation()}
                            className='link link-primary'
                        >
                            Full image
                        </a>
                    </div>
                </div>
            </article>
    );
};

export default NewsCard;
