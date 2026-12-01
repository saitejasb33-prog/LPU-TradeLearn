import React, { useEffect } from 'react';
import { FileQuestion, ArrowLeft, BookOpen, Compass } from 'lucide-react';
import { updateBlogMetaTags } from '../../utils/blogSeo';

interface BlogNotFoundProps {
  slug?: string;
  onNavigate: (route: string) => void;
}

export const BlogNotFound: React.FC<BlogNotFoundProps> = ({ slug, onNavigate }) => {
  useEffect(() => {
    // Set noindex on 404 page
    const cleanup = updateBlogMetaTags({
      title: 'Article Not Found | LPU TradeLearn Blog',
      description: 'The requested educational trading article could not be found.',
      canonicalUrl: `https://lputradelearn.vercel.app/blog/${slug || 'not-found'}`,
      noindex: true
    });
    return cleanup;
  }, [slug]);

  return (
    <div className="py-16 sm:py-24 text-center max-w-xl mx-auto px-4 animate-fadeIn">
      <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 text-slate-400 flex items-center justify-center mx-auto mb-5 shadow-xl">
        <FileQuestion className="w-8 h-8 text-trade-accent" />
      </div>

      <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-400 font-mono text-xs uppercase tracking-wider">
        404 — Article Not Found
      </span>

      <h1 className="text-2xl sm:text-3xl font-black text-white mt-4 mb-3 tracking-tight">
        We Couldn't Find That Article
      </h1>

      <p className="text-sm text-slate-400 leading-relaxed mb-8">
        The article {slug ? <code className="text-slate-300 font-mono bg-slate-900 px-1.5 py-0.5 rounded">/{slug}</code> : 'you requested'} does not exist or may have been updated. Explore our published educational guides below.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => onNavigate('/blog')}
          className="px-5 py-2.5 rounded-xl bg-trade-accent hover:bg-blue-600 text-white font-bold text-xs flex items-center space-x-2 transition shadow-md"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Blog Home</span>
        </button>

        <button
          onClick={() => onNavigate('/learn')}
          className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-medium text-xs flex items-center space-x-2 transition"
        >
          <BookOpen className="w-4 h-4 text-trade-green" />
          <span>Academy Curriculum</span>
        </button>
      </div>
    </div>
  );
};
