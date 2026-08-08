import { useState } from 'react';
import TypeChooser from './TypeChooser';
import BlogPostEditor, { loadDraft } from './BlogPostEditor';
import ArticleBuilder from './ArticleBuilder';

const MODE_KEY = 'signal-write-mode';
const BLOG_KEY = 'signal-editor-draft';
const ARTICLE_KEY = 'signal-article-draft';

const toPost = (d) => ({
  id: `p${Date.now()}`,
  title: d?.title || '',
  cover: d?.cover || '',
  json: d?.json || null,
  html: d?.html || '',
  text: d?.text || '',
});

export default function CreateBlogRoute() {
  const [mode, setMode] = useState(() => sessionStorage.getItem(MODE_KEY) || null);
  const [articleSeed, setArticleSeed] = useState(null);

  const pick = (m) => {
    sessionStorage.setItem(MODE_KEY, m);
    setMode(m);
    setArticleSeed(null);
  };

  const backToChooser = () => {
    sessionStorage.removeItem(MODE_KEY);
    setMode(null);
    setArticleSeed(null);
  };

  /* blog (single post) -> article (collection) */
  const convertToArticle = () => {
    setArticleSeed(toPost(loadDraft()));
    pick('article');
  };

  /* article (single post) -> blog (single post) */
  const convertToBlog = (post) => {
    localStorage.setItem(
      BLOG_KEY,
      JSON.stringify({ title: post.title, cover: post.cover, json: post.json, html: post.html, text: post.text })
    );
    localStorage.removeItem(ARTICLE_KEY);
    pick('blog');
  };

  if (mode === 'blog') {
    return <BlogPostEditor onBack={backToChooser} onConvertToArticle={convertToArticle} />;
  }

  if (mode === 'article') {
    return (
      <ArticleBuilder seed={articleSeed} onBack={backToChooser} onConvertToBlog={convertToBlog} />
    );
  }

  return <TypeChooser onPick={pick} />;
}
