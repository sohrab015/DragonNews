import React, { use } from 'react';
import { NavLink } from 'react-router';

const categoryPromise = fetch('/categories.json').then(res => res.json())

const Categories = () => {
    const categories = use(categoryPromise)
    return (
        <div className='rounded-xl border border-base-300 bg-base-100 p-4 shadow-sm'>
            <div className='mb-4 flex items-center justify-between'>
                <h2 className='font-bold text-primary'>All Categories</h2>
                <span className='badge badge-ghost badge-sm'>{categories.length}</span>
            </div>

            <div className='grid grid-cols-1 gap-1'>
                {
                    categories.map((category) => <NavLink 
                    className='category-link'
                    key={category.id}
                    to={`/category/${category.id}`}>
                        {category.name}
                        </NavLink>)
                }
            </div>
        </div>
    );
};

export default Categories;