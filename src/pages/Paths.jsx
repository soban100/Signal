import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { pathCollections } from '../data';
import { CollectionView, LessonDetail, ModuleDetail, PathCollectionGrid } from '../components';

const hiddenPaths = () => {
  try {
    return JSON.parse(localStorage.getItem('signal-admin-hidden-paths')) || [];
  } catch {
    return [];
  }
};

const visibleCollections = () => pathCollections.filter((c) => !hiddenPaths().includes(c.id));

export default function Paths() {
  const { collectionId, moduleTitle, lessonIdx } = useParams();
  const navigate = useNavigate();

  const collection = collectionId
    ? pathCollections.find((c) => c.id === decodeURIComponent(collectionId))
    : undefined;

  if (collectionId && !collection) return <Navigate to="/paths" replace />;
  if (collection && hiddenPaths().includes(collection.id)) return <Navigate to="/paths" replace />;

  const openModule = (title) =>
    navigate(`/paths/${encodeURIComponent(collection.id)}/${encodeURIComponent(title)}`);

  const openLesson = (title, idx) =>
    navigate(`/paths/${encodeURIComponent(collection.id)}/${encodeURIComponent(title)}/${idx}`);

  if (collection && moduleTitle) {
    const idx = collection.modules.findIndex((m) => m.t === decodeURIComponent(moduleTitle));
    const module = collection.modules[idx] ?? collection.modules[0];
    const i = Math.max(idx, 0);

    if (lessonIdx !== undefined) {
      const li = parseInt(lessonIdx, 10);
      const lesson = module.lessons[li];
      if (!lesson) return <Navigate to={`/paths/${encodeURIComponent(collection.id)}/${encodeURIComponent(module.t)}`} replace />;
      const prevLesson = li > 0 ? module.lessons[li - 1] : null;
      const prevModule = li === 0 ? collection.modules[i - 1] : null;
      const nextLesson = li < module.lessons.length - 1 ? module.lessons[li + 1] : null;
      const nextModule = li === module.lessons.length - 1 ? collection.modules[i + 1] : null;
      return (
        <LessonDetail
          module={module}
          index={i}
          lessonIndex={li}
          onBack={() => openModule(module.t)}
          onPrev={
            prevLesson
              ? () => openLesson(module.t, li - 1)
              : prevModule
                ? () => openLesson(prevModule.t, prevModule.lessons.length - 1)
                : undefined
          }
          onNext={
            nextLesson
              ? () => openLesson(module.t, li + 1)
              : nextModule
                ? () => openLesson(nextModule.t, 0)
                : undefined
          }
          onFinish={() => openModule(module.t)}
        />
      );
    }

    const prev = collection.modules[i - 1];
    const next = collection.modules[i + 1];
    return (
      <ModuleDetail
        collection={collection}
        module={module}
        index={i}
        onBack={() => navigate(`/paths/${encodeURIComponent(collection.id)}`)}
        onOpenLesson={(li) => openLesson(module.t, li)}
        onPrev={prev ? () => openModule(prev.t) : undefined}
        onNext={next ? () => openModule(next.t) : undefined}
      />
    );
  }

  if (collection) {
    return (
      <CollectionView
        collection={collection}
        selectedModule={moduleTitle ? decodeURIComponent(moduleTitle) : null}
        onSelectModule={(t) => openModule(t)}
        onBack={() => navigate('/paths')}
      />
    );
  }

  return (
    <PathCollectionGrid
      collections={visibleCollections()}
      onOpen={(id) => navigate(`/paths/${encodeURIComponent(id)}`)}
    />
  );
}
