import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { collections } from '../data';
import { Button, CollectionArticles, PageHeader, TopicCard } from '../components';

export default function Collections({ onOpenPost }) {
  const { collectionId } = useParams();
  const navigate = useNavigate();
  const collection = collections.find((c) => c.id === collectionId);

  if (collectionId && !collection) return <Navigate to="/collections" replace />;

  if (collection) {
    return (
      <CollectionArticles
        collection={collection}
        onBack={() => navigate('/collections')}
        onOpenPost={onOpenPost}
      />
    );
  }

  return (
    <>
      <PageHeader
        title="Collections"
        desc="Organize the solutions worth keeping"
        action={<Button variant="grad">+ New collection</Button>}
      />
      <div className="grid grid-cols-4 gap-[14px] lg:grid-cols-2 md:grid-cols-1">
        {collections.map((c) => (
          <TopicCard key={c.id} topic={c} onClick={() => navigate(`/collections/${c.id}`)} />
        ))}
      </div>
    </>
  );
}
