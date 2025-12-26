
import React from 'react';
import { BLOG_POSTS } from '../constants';
import { Language } from '../types';

const Blog: React.FC<{ lang: Language }> = ({ lang }) => {
  return (
    <div className="animate-in fade-in duration-700">
      <section className="bg-navy py-20 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Insights & Authority</h1>
          <p className="text-xl text-gray-400">Technical deep dives and updates from the engineering frontlines.</p>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.map(post => (
              <article key={post.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col h-full">
                <img src={post.imageUrl} alt={post.title} className="w-full h-48 object-cover" />
                <div className="p-8 flex flex-col flex-grow">
                  <span className="text-olive text-xs font-bold uppercase tracking-widest mb-2">{post.date}</span>
                  <h3 className="text-xl font-bold text-navy mb-4 leading-tight">{post.title}</h3>
                  <p className="text-gray-600 mb-6 flex-grow">
                    {post.excerpt}
                  </p>
                  <a href="#" className="text-navy font-bold hover:text-olive transition-colors inline-flex items-center gap-2">
                    Read Article <span>→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-gray-100 p-12 rounded-3xl flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-md">
              <h3 className="text-2xl font-bold text-navy mb-2">Get the latest engineering insights.</h3>
              <p className="text-gray-600">Join our monthly newsletter for technical updates and industry news in Nepal.</p>
            </div>
            <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white border border-gray-300 px-6 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive w-full sm:w-80"
              />
              <button className="bg-navy text-white px-8 py-4 rounded-lg font-bold hover:bg-olive transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
