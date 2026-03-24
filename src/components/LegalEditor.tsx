import React, { useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import TextAlign from '@tiptap/extension-text-align';
import Underline from '@tiptap/extension-underline';
import { FontFamily } from '@tiptap/extension-font-family';
import { TextStyle } from '@tiptap/extension-text-style';
import { PleadingPaper } from './PleadingPaper';

interface LegalEditorProps {
  content: string;
  onChange: (html: string) => void;
  fontFamily?: string;
  fontSize?: number;
  hidePleadingPaper?: boolean;
  footerText?: string;
}

export function LegalEditor({ content, onChange, fontFamily, fontSize, hidePleadingPaper = false, footerText }: LegalEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3, 4],
        },
      }),
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Underline,
      TextStyle,
      FontFamily,
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose-base lg:prose-lg xl:prose-2xl focus:outline-none max-w-none min-h-[9in]',
        style: `font-family: ${fontFamily || 'Times New Roman'}; font-size: ${fontSize || 12}pt; line-height: 24pt;`,
      },
    },
  });

  useEffect(() => {
    if (editor) {
      editor.setOptions({
        editorProps: {
          attributes: {
            class: 'prose prose-sm sm:prose-base lg:prose-lg xl:prose-2xl focus:outline-none max-w-none min-h-[9in]',
            style: `font-family: ${fontFamily || 'Times New Roman'}; font-size: ${fontSize || 12}pt; line-height: 24pt;`,
          },
        },
      });
    }
  }, [editor, fontFamily, fontSize]);

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  if (!editor) {
    return null;
  }

  return (
    <div className="flex flex-col h-full bg-slate-100 overflow-hidden w-full">
      {/* Toolbar */}
      <div className="sticky top-0 z-50 bg-white border-b border-slate-200 p-2 flex gap-1 shadow-sm shrink-0 items-center justify-center">
        <div className="flex bg-slate-50 p-1 rounded-md border border-slate-200">
          <button
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={`px-3 py-1.5 rounded text-sm font-bold transition-colors ${editor.isActive('bold') ? 'bg-white shadow-sm text-slate-900' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
          >
            B
          </button>
          <button
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className={`px-3 py-1.5 rounded text-sm italic transition-colors ${editor.isActive('italic') ? 'bg-white shadow-sm text-slate-900' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
          >
            I
          </button>
          <button
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            className={`px-3 py-1.5 rounded text-sm underline transition-colors ${editor.isActive('underline') ? 'bg-white shadow-sm text-slate-900' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
          >
            U
          </button>
        </div>
        
        <div className="w-px h-6 bg-slate-300 mx-2" />
        
        <div className="flex bg-slate-50 p-1 rounded-md border border-slate-200">
          <button
            onClick={() => editor.chain().focus().setTextAlign('left').run()}
            className={`px-3 py-1.5 rounded text-sm transition-colors ${editor.isActive({ textAlign: 'left' }) ? 'bg-white shadow-sm text-slate-900' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
          >
            Left
          </button>
          <button
            onClick={() => editor.chain().focus().setTextAlign('center').run()}
            className={`px-3 py-1.5 rounded text-sm transition-colors ${editor.isActive({ textAlign: 'center' }) ? 'bg-white shadow-sm text-slate-900' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
          >
            Center
          </button>
          <button
            onClick={() => editor.chain().focus().setTextAlign('right').run()}
            className={`px-3 py-1.5 rounded text-sm transition-colors ${editor.isActive({ textAlign: 'right' }) ? 'bg-white shadow-sm text-slate-900' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
          >
            Right
          </button>
          <button
            onClick={() => editor.chain().focus().setTextAlign('justify').run()}
            className={`px-3 py-1.5 rounded text-sm transition-colors ${editor.isActive({ textAlign: 'justify' }) ? 'bg-white shadow-sm text-slate-900' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
          >
            Justify
          </button>
        </div>
      </div>

      {/* Editor Canvas */}
      <div className="flex-1 overflow-y-auto p-4 lg:p-8">
        <div className="flex justify-center min-h-full">
          {hidePleadingPaper ? (
            <div className="w-full max-w-4xl bg-white p-8 shadow-sm border border-slate-200 rounded-lg min-h-[11in] shrink-0">
              <EditorContent editor={editor} />
            </div>
          ) : (
            <div className="shrink-0">
              <PleadingPaper fontFamily={fontFamily} fontSize={fontSize} footerText={footerText}>
                <EditorContent editor={editor} />
              </PleadingPaper>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
