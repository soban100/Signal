import { useEffect, useRef, useState } from 'react';
import {
  Heading1,
  Heading2,
  Heading3,
  Bold,
  Italic,
  Strikethrough,
  Code2,
  Highlighter,
  List,
  ListOrdered,
  TextQuote,
  Minus,
  ImagePlus,
  MessageSquareQuote,
} from 'lucide-react';

/* eslint-disable react/prop-types */
export const commandOf = (id) => COMMANDS.find((c) => c.id === id);

export default function SlashMenu({ editor, insert }) {
  const [state, setState] = useState(null); // { top, left, filter }
  const stateRef = useRef(state);
  stateRef.current = state;

  const [index, setIndex] = useState(0);
  const listRef = useRef(null);
  const blurTimer = useRef(null);

  const COMMANDS = [
    { id: 'h1', label: 'Heading 1', desc: 'Big section heading', icon: Heading1, run: () => insert((c) => c.setHeading({ level: 1 })) },
    { id: 'h2', label: 'Heading 2', desc: 'Section heading', icon: Heading2, run: () => insert((c) => c.setHeading({ level: 2 })) },
    { id: 'h3', label: 'Heading 3', desc: 'Subheading', icon: Heading3, run: () => insert((c) => c.setHeading({ level: 3 })) },
    { id: 'bold', label: 'Bold', desc: 'Make text bold', icon: Bold, run: () => insert((c) => c.toggleBold()) },
    { id: 'italic', label: 'Italic', desc: 'Slanted emphasis', icon: Italic, run: () => insert((c) => c.toggleItalic()) },
    { id: 'strike', label: 'Strikethrough', desc: 'Cross out text', icon: Strikethrough, run: () => insert((c) => c.toggleStrike()) },
    { id: 'code-inline', label: 'Inline code', desc: 'Format as code', icon: Code2, run: () => insert((c) => c.toggleCode()) },
    { id: 'highlight', label: 'Highlight', desc: 'Mark your text', icon: Highlighter, run: () => insert((c) => c.toggleHighlight()) },
    { id: 'bullet', label: 'Bullet list', desc: 'Unordered bullets', icon: List, run: () => insert((c) => c.toggleBulletList()) },
    { id: 'ordered', label: 'Numbered list', desc: '1. 2. 3.', icon: ListOrdered, run: () => insert((c) => c.toggleOrderedList()) },
    { id: 'code', label: 'Code block', desc: 'Syntax-highlighted code', icon: Code2, run: () => insert((c) => c.setCodeBlock()) },
    { id: 'quote', label: 'Blockquote', desc: 'Pull a quote', icon: TextQuote, run: () => insert((c) => c.toggleBlockquote()) },
    { id: 'callout', label: 'Callout', desc: 'Attention box', icon: MessageSquareQuote, run: () => insert((c) => c.setCallout()) },
    { id: 'image', label: 'Image', desc: 'Upload an image', icon: ImagePlus, run: () => insert('__image') },
    { id: 'divider', label: 'Divider', desc: 'Horizontal rule', icon: Minus, run: () => insert((c) => c.setHorizontalRule()) },
  ];

  const visible = () =>
    stateRef.current
      ? new Set(COMMANDS.filter((c) => c.label.toLowerCase().includes(stateRef.current.filter)).map((c) => c.id))
      : new Set();

  // Open / close detection + keyboard interception on the editor.
  useEffect(() => {
    if (!editor) return;

    const check = () => {
      const { from } = editor.state.selection;
      const text = editor.state.doc.textBetween(Math.max(0, from - 60), from, '\n');
      const word = text.match(/(\S*)$/)?.[1] || '';
      // Position menu relative to the nearest positioned ancestor (the workspace div is `relative`).
      const ref = editor.view.dom.offsetParent || editor.view.dom;
      const rect = ref.getBoundingClientRect();
      const place = (filter) => {
        const coords = editor.view.coordsAtPos(from);
        setState({ filter, top: coords.bottom - rect.top + 8, left: coords.left - rect.left });
      };
      if (word.startsWith('/') && word !== '/') {
        place(word.slice(1).toLowerCase());
      } else if (word === '/') {
        place('');
      } else {
        setState(null);
      }
    };

    const onKey = (e) => {
      if (!stateRef.current) return;
      const visibleList = () => COMMANDS.filter((c) => visible().has(c.id));
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        e.stopImmediatePropagation();
        setIndex((i) => {
          const vis = visibleList();
          const step = e.key === 'ArrowDown' ? 1 : -1;
          return (i + step + vis.length) % vis.length;
        });
      } else if (e.key === 'Enter' || e.key === 'Tab') {
        const item = visibleList()[index];
        if (item) {
          e.preventDefault();
          e.stopImmediatePropagation();
          setState(null);
          item.run();
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        setState(null);
      }
    };

    const close = () => {
      blurTimer.current = setTimeout(() => setState(null), 150);
    };

    // Tiptap v3 never emits a 'keydown' event, so listen on the DOM node directly.
    // Capture phase runs before ProseMirror's own keydown handling.
    editor.view.dom.addEventListener('keydown', onKey, true);
    editor.on('update', check);
    editor.on('selectionUpdate', check);
    editor.on('blur', close);
    return () => {
      editor.view.dom.removeEventListener('keydown', onKey, true);
      editor.off('update', check);
      editor.off('selectionUpdate', check);
      editor.off('blur', close);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editor]);

  useEffect(() => setIndex(0), [state?.filter]);
  useEffect(() => {
    listRef.current?.scrollIntoView({ block: 'nearest' });
  }, [index]);

  if (!state || !editor) return null;

  const filtered = COMMANDS.filter((c) => visible().has(c.id));

  return (
    <div className="absolute z-50 w-[290px] bg-surface border border-border rounded-l shadow-l overflow-hidden" style={{ top: state.top, left: state.left }}>
      <div className="flex flex-col p-1.5 max-h-[320px] overflow-y-auto">
        {filtered.map((c, i) => {
          const Icon = c.icon;
          return (
            <button
              key={c.id}
              ref={i === index ? listRef : undefined}
              className={`flex items-center gap-2.5 w-full px-3 py-2 rounded-s text-left transition-colors duration-150 [&_span+span]:flex [&_span+span]:flex-col [&_span+span]:gap-0.5 [&_b]:block [&_b]:text-[13px] [&_small]:text-[11.5px] [&_small]:text-ink-3${i === index ? ' bg-blue-50' : ''}`}
              onMouseEnter={() => setIndex(i)}
              onClick={() => {
                setState(null);
                c.run();
              }}
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-s bg-border-soft text-ink-2 shrink-0">
                <Icon size="15" />
              </span>
              <span>
                <b>{c.label}</b>
                <small>{c.desc}</small>
              </span>
            </button>
          );
        })}
        {filtered.length === 0 && <div className="px-3 py-6 text-center text-[12.5px] text-ink-3">No matching blocks</div>}
      </div>
    </div>
  );
}