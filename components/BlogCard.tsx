
import React from 'react';
import { BlogPost } from '../types';
import { ArrowRightIcon } from './icons';

interface BlogCardProps {
  post: BlogPost;
}

const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  return (
    <article className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col">
      <img src={post.imageUrl} alt={post.title} className="w-full h-56 object-cover" />
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-2">
            <p className="text-sm text-gray-500">{post.date} &bull; {post.author}</p>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors duration-200">
          <a href="#">{post.title}</a>
        </h3>
        <p className="mt-4 text-gray-600 flex-grow">{post.summary}</p>
        <div className="mt-6">
            <a href="#" className="inline-flex items-center font-semibold text-indigo-600 hover:text-indigo-500">
                Read More
                <ArrowRightIcon className="w-4 h-4 ml-2"/>
            </a>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
