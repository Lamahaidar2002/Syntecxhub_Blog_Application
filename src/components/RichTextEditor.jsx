import { useEffect } from 'react';
import { useEditor, EditorContent, useEditorState } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

function RichTextEditor({ content, onChange }) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: content || '',
    editorProps: {
      attributes: {
        role: 'textbox',
        'aria-labelledby': 'post-content-label',
        'aria-multiline': 'true',
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.isEmpty ? '' : editor.getHTML());
    },
  });

  const editorState = useEditorState({
    editor,
    selector: ({ editor }) => ({
      bold: editor?.isActive('bold') || false,
      italic: editor?.isActive('italic') || false,
      strike: editor?.isActive('strike') || false,
      heading1: editor?.isActive('heading', { level: 1 }) || false,
      heading2: editor?.isActive('heading', { level: 2 }) || false,
      bulletList: editor?.isActive('bulletList') || false,
      orderedList: editor?.isActive('orderedList') || false,
      blockquote: editor?.isActive('blockquote') || false,
    }),
  });

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      if (!(content === '' && editor.isEmpty)) {
        editor.commands.setContent(content || '', {
          emitUpdate: false,
        });
      }
    }
  }, [editor, content]);

  if (!editor) return null;

  return (
    <div className="rich-text-editor">
      <div className="editor-toolbar">
        <button
          type="button"
          className={editorState?.bold ? 'active' : ''}
          onClick={() => editor.chain().focus().toggleBold().run()}
          title="Bold"
        >
          <strong>B</strong>
        </button>

        <button
          type="button"
          className={editorState?.italic ? 'active' : ''}
          onClick={() => editor.chain().focus().toggleItalic().run()}
          title="Italic"
        >
          <em>I</em>
        </button>

        <button
          type="button"
          className={editorState?.strike ? 'active' : ''}
          onClick={() => editor.chain().focus().toggleStrike().run()}
          title="Strikethrough"
        >
          <s>S</s>
        </button>

        <button
          type="button"
          className={editorState?.heading1 ? 'active' : ''}
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 1 }).run()
          }
          title="Heading 1"
        >
          H1
        </button>

        <button
          type="button"
          className={editorState?.heading2 ? 'active' : ''}
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
          title="Heading 2"
        >
          H2
        </button>

        <button
          type="button"
          className={editorState?.bulletList ? 'active' : ''}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          title="Bullet list"
        >
          • List
        </button>

        <button
          type="button"
          className={editorState?.orderedList ? 'active' : ''}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          title="Numbered list"
        >
          1. List
        </button>

        <button
          type="button"
          className={editorState?.blockquote ? 'active' : ''}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          title="Quote"
        >
          Quote
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().undo().run()}
          title="Undo"
        >
          Undo
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().redo().run()}
          title="Redo"
        >
          Redo
        </button>
      </div>

      <EditorContent editor={editor} />
    </div>
  );
}

export default RichTextEditor;
