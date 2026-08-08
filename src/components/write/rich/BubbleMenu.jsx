import { BubbleMenu } from '@tiptap/react/menus';
import { Bold, Code2, Heading2, Heading3, Highlighter, Italic, Link, Strikethrough } from 'lucide-react';

const active = (editor, el) => {
  const cls = ['inline-flex items-center justify-center w-8 h-8 rounded text-ink-2 transition-colors duration-150 hover:bg-border-soft hover:text-ink'];
  if (el?.active?.(editor)) cls.push('bg-border-soft text-ink');
  return cls.join(' ');
};

export default function TextEditorBubbleMenu({ editor }) {
  if (!editor) return null;

  const Tool = ({ label, onClick, active: isActive, children }) => (
    <button className={active(editor, { active: isActive })} onMouseDown={(e) => e.preventDefault()} onClick={onClick} aria-label={label}>
      {children || label}
    </button>
  );

  const setLink = () => {
    const prev = editor.getAttributes('link').href;
    const url = window.prompt('Link URL', prev || 'https://');
    if (url === null) return;
    if (url === '') return editor.chain().focus().unsetLink().run();
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  };

  return (
    <BubbleMenu editor={editor} tippyOptions={{ duration: 120, maxWidth: 460 }}>
      <div className="flex items-center gap-0.5 p-1.5 rounded-l bg-surface border border-border shadow-l">
        <Tool label="Bold" active={() => editor.isActive('bold')} onClick={() => editor.chain().focus().toggleBold().run()}>
          <Bold size="15" />
        </Tool>
        <Tool label="Italic" active={() => editor.isActive('italic')} onClick={() => editor.chain().focus().toggleItalic().run()}>
          <Italic size="15" />
        </Tool>
        <Tool label="Inline code" active={() => editor.isActive('code')} onClick={() => editor.chain().focus().toggleCode().run()}>
          <Code2 size="15" />
        </Tool>
        <Tool label="Strikethrough" active={() => editor.isActive('strike')} onClick={() => editor.chain().focus().toggleStrike().run()}>
          <Strikethrough size="15" />
        </Tool>
        <Tool label="Highlight" active={() => editor.isActive('highlight')} onClick={() => editor.chain().focus().toggleHighlight().run()}>
          <Highlighter size="15" />
        </Tool>
        <Tool label="Link" active={() => editor.isActive('link')} onClick={setLink}>
          <Link size="15" />
        </Tool>
        <span className="w-px h-5 bg-border mx-1" />
        <Tool label="Heading 2" active={() => editor.isActive('heading', { level: 2 })} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>
          <Heading2 size="15" />
        </Tool>
        <Tool label="Heading 3" active={() => editor.isActive('heading', { level: 3 })} onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}>
          <Heading3 size="15" />
        </Tool>
      </div>
    </BubbleMenu>
  );
}