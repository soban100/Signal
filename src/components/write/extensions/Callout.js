import { Node, mergeAttributes, nodeInputRule } from '@tiptap/core';

export const Callout = Node.create({
  name: 'callout',
  group: 'block',
  content: 'paragraph+',
  defining: true,

  addAttributes() {
    return {
      kind: { default: 'info' },
    };
  },

  parseHTML() {
    return [{ tag: 'div.callout' }];
  },

  renderHTML({ node, HTMLAttributes }) {
    return [
      'div',
      mergeAttributes(HTMLAttributes, { 'data-callout': node.attrs.kind, class: `callout ${node.attrs.kind}` }),
      0,
    ];
  },

  addCommands() {
    return {
      setCallout:
        (attrs) =>
        ({ commands }) =>
          commands.wrapIn(this.name, attrs),
    };
  },

  addKeyboardShortcuts() {
    return {
      'Mod-Alt-c': () => this.editor.commands.setCallout(),
    };
  },

  addInputRules() {
    return [
      nodeInputRule({
        find: /^!([^!]+!?)\s$/,
        type: this.type,
        getAttributes: (match) => ({ kind: match[1].replace(/!/g, '').trim() || 'info' }),
      }),
    ];
  },
});

export default Callout;