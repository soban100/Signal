import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { blogPosts } from '../data';
import { BlogDetail } from '../components';
import { recordHistory } from '../utils/history';

const hiddenPosts = () => {
  try {
    return JSON.parse(localStorage.getItem('signal-admin-hidden-posts')) || [];
  } catch {
    return [];
  }
};

export default function Blog() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const post = blogPosts.find((p) => p.id === postId) || blogPosts[0];

  useEffect(() => {
    recordHistory({ id: post.id, type: 'blog', title: post.title });
  }, [post]);

  if (hiddenPosts().includes(post.id)) {
    return (
      <p className="py-9 text-center text-ink-3 text-[13.5px] border border-dashed border-border rounded-[14px] mt-[18px]">
        This post is no longer available.
      </p>
    );
  }

  return (
    <BlogDetail
      post={post}
      onBack={() => {
        if (window.history.length > 1) navigate(-1);
        else navigate('/explore');
      }}
    />
  );
}
