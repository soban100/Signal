import { useEffect, useRef, useState } from 'react';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight';
import Placeholder from '@tiptap/extension-placeholder';
import Highlight from '@tiptap/extension-highlight';
import Typography from '@tiptap/extension-typography';
import { common, createLowlight } from 'lowlight';
import { LoaderCircle } from 'lucide-react';
import Callout from '../extensions/Callout';
import { useImageUpload } from '../hooks/useImageUpload';
import SlashMenu from './SlashMenu';
import TextEditorBubbleMenu from './BubbleMenu';

const lowlight = createLowlight(common);

const getDraftDoc = () => {
  try {
    const raw = localStorage.getItem('signal-editor-draft');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export default function RichTextEditor({ onDocChange, onUploadImage, initialDoc, placeholder }) {
  const [initial] = useState(() => initialDoc ?? getDraftDoc());
  const { upload, uploading } = useImageUpload();
  const fileRef = useRef(null);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({ codeBlock: false }),
      CodeBlockLowlight.configure({ lowlight }),
      Image.configure({ inline: false }),
      Link.configure({ openOnClick: false, autolink: true }),
      Placeholder.configure({ placeholder: placeholder || "Press '/' for commands…" }),
      Highlight,
      Typography,
      Callout,
    ],
    content: initial?.json || initial?.html || '',
    editorProps: {
      attributes: { class: 'tiptap' },
      handleDrop: (view, event) => {
        const files = event.dataTransfer?.files;
        if (files?.length) {
          event.preventDefault();
          insertFile(files[0]);
          return true;
        }
        return false;
      },
      handlePaste: (view, event) => {
        const files = event.clipboardData?.files;
        if (files?.length) {
          event.preventDefault();
          insertFile(files[0]);
          return true;
        }
        return false;
      },
    },
    onUpdate: ({ editor: e }) => {
      onDocChange?.({
        json: e.getJSON(),
        html: e.getHTML(),
        text: e.getText(),
      });
    },
  });

  // Keep tiptap editor instance available to slash commands + image picker.
  const insert = (apply) => {
    if (!editor) return;
    if (apply === '__image') {
      stripSlash();
      fileRef.current?.click();
      return;
    }
    apply(editor.chain().focus().deleteRange(slashRange())).run();
  };

  const slashRange = () => {
    const pos = editor.state.selection.from;
    const text = editor.state.doc.textBetween(Math.max(0, pos - 60), pos, '\n');
    const word = text.match(/(\S*)$/)?.[1] || '';
    return { from: pos - word.length, to: pos };
  };

  const stripSlash = () => {
    editor.chain().focus().deleteRange(slashRange()).run();
  };

  const insertFile = async (file) => {
    if (!file?.type?.startsWith('image/')) return;
    // Optimistic: blob URL immediately, swap to CDN URL on completion.
    const result = (await onUploadImage?.(file)) || (await upload(file));
    if (!result) return;
    if (!editor) return;
    editor
      .chain()
      .focus()
      .setImage({ src: result.localUrl, alt: file.name || 'image' })
      .run();

    if (result.url && result.url !== result.localUrl) {
      const finalUrl = result.url;
      setTimeout(() => {
        if (!editor) return;
        const { state, dispatch } = editor.view;
        let done = false;
        state.doc.descendants((node, pos) => {
          if (!done && node.type.name === 'image' && node.attrs.src === result.localUrl) {
            dispatch(state.tr.setNodeMarkup(pos, undefined, { ...node.attrs, src: finalUrl }));
            done = true;
            return false;
          }
          return true;
        });
      }, 0);
    }
  };

  useEffect(() => {
    if (editor) editor.commands.focus('end');
  }, [editor]);

  return (
    <>
      <div className="flex items-center gap-1.5 px-1 pb-2 text-[12.5px] text-ink-3">
        <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-border-soft text-ink-2 font-semibold">/</span> Type <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-border-soft text-ink-2 font-semibold">/</span> to insert headings, lists, code, images &amp; more
      </div>
      <EditorContent editor={editor} />
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          insertFile(e.target.files?.[0]);
          e.target.value = '';
        }}
      />
      {uploading && (
        <div className="flex items-center gap-2 mt-3 px-1 text-[12.5px] text-ink-3">
          <LoaderCircle size="15" className="animate-[spin_1s_linear_infinite]" /> Uploading image…
        </div>
      )}
      {editor && <TextEditorBubbleMenu editor={editor} />}
      {editor && <SlashMenu editor={editor} insert={insert} />}
    </>
  );
}