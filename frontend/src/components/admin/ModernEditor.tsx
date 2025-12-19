import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import Underline from '@tiptap/extension-underline';
import { Table } from '@tiptap/extension-table';
import { TableRow } from '@tiptap/extension-table-row';
import { TableCell } from '@tiptap/extension-table-cell';
import { TableHeader } from '@tiptap/extension-table-header';
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight';
import { common, createLowlight } from 'lowlight';
import { useState, useCallback, useEffect } from 'react';
import { 
  Bold, 
  Italic, 
  Underline as UnderlineIcon,
  Strikethrough,
  Code,
  Link as LinkIcon,
  Image as ImageIcon,
  Plus,
  Type,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Code2 as CodeSquare,
  Table as TableIcon,
  Minus,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { imageAPI } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

const lowlight = createLowlight(common);

interface ModernEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
}

const ModernEditor = ({ content, onChange, placeholder = "Press '/' for commands..." }: ModernEditorProps) => {
  const { toast } = useToast();
  const [isUploading, setIsUploading] = useState(false);
  const [showSlashMenu, setShowSlashMenu] = useState(false);
  const [slashMenuPosition, setSlashMenuPosition] = useState({ top: 0, left: 0 });
  const [searchQuery, setSearchQuery] = useState('');

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        codeBlock: false,
      }),
      Image.configure({
        HTMLAttributes: {
          class: 'rounded-lg max-w-full h-auto my-6 cursor-pointer hover:opacity-90 transition-opacity',
        },
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-primary underline decoration-primary/30 hover:decoration-primary transition-colors cursor-pointer',
        },
      }),
      Placeholder.configure({
        placeholder,
        showOnlyWhenEditable: true,
      }),
      Underline,
      Table.configure({
        resizable: true,
        HTMLAttributes: {
          class: 'border-collapse table-auto w-full my-6',
        },
      }),
      TableRow,
      TableHeader.configure({
        HTMLAttributes: {
          class: 'border border-border bg-secondary/50 p-3 text-left font-semibold',
        },
      }),
      TableCell.configure({
        HTMLAttributes: {
          class: 'border border-border p-3',
        },
      }),
      CodeBlockLowlight.configure({
        lowlight,
        HTMLAttributes: {
          class: 'bg-secondary/50 rounded-lg p-4 my-6 overflow-x-auto',
        },
      }),
    ],
    content,
    editorProps: {
      attributes: {
        class: 'prose prose-lg dark:prose-invert max-w-none focus:outline-none min-h-[500px] py-4',
      },
      handleKeyDown: (view, event) => {
        if (event.key === '/') {
          const { from } = view.state.selection;
          const coords = view.coordsAtPos(from);
          setSlashMenuPosition({ top: coords.top + 30, left: coords.left });
          setShowSlashMenu(true);
          setSearchQuery('');
          return false;
        }
        if (event.key === 'Escape' && showSlashMenu) {
          setShowSlashMenu(false);
          return true;
        }
        return false;
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
      
      // Hide slash menu if content changes
      const text = editor.state.doc.textContent;
      if (!text.endsWith('/')) {
        setShowSlashMenu(false);
      }
    },
  });

  const slashCommands = [
    {
      title: 'Text',
      description: 'Start writing with plain text',
      icon: Type,
      command: () => {
        editor?.chain().focus().setParagraph().run();
        setShowSlashMenu(false);
      },
      keywords: ['text', 'paragraph', 'p'],
    },
    {
      title: 'Heading 1',
      description: 'Big heading',
      icon: Heading1,
      command: () => {
        editor?.chain().focus().toggleHeading({ level: 1 }).run();
        setShowSlashMenu(false);
      },
      keywords: ['h1', 'heading', 'title'],
    },
    {
      title: 'Heading 2',
      description: 'Medium heading',
      icon: Heading2,
      command: () => {
        editor?.chain().focus().toggleHeading({ level: 2 }).run();
        setShowSlashMenu(false);
      },
      keywords: ['h2', 'heading', 'subtitle'],
    },
    {
      title: 'Heading 3',
      description: 'Small heading',
      icon: Heading3,
      command: () => {
        editor?.chain().focus().toggleHeading({ level: 3 }).run();
        setShowSlashMenu(false);
      },
      keywords: ['h3', 'heading'],
    },
    {
      title: 'Bullet List',
      description: 'Create a simple bullet list',
      icon: List,
      command: () => {
        editor?.chain().focus().toggleBulletList().run();
        setShowSlashMenu(false);
      },
      keywords: ['bullet', 'list', 'ul'],
    },
    {
      title: 'Numbered List',
      description: 'Create a numbered list',
      icon: ListOrdered,
      command: () => {
        editor?.chain().focus().toggleOrderedList().run();
        setShowSlashMenu(false);
      },
      keywords: ['number', 'list', 'ol', 'ordered'],
    },
    {
      title: 'Quote',
      description: 'Add a quote',
      icon: Quote,
      command: () => {
        editor?.chain().focus().toggleBlockquote().run();
        setShowSlashMenu(false);
      },
      keywords: ['quote', 'blockquote', 'citation'],
    },
    {
      title: 'Code Block',
      description: 'Add a code block',
      icon: CodeSquare,
      command: () => {
        editor?.chain().focus().toggleCodeBlock().run();
        setShowSlashMenu(false);
      },
      keywords: ['code', 'codeblock', 'pre'],
    },
    {
      title: 'Divider',
      description: 'Add a horizontal line',
      icon: Minus,
      command: () => {
        editor?.chain().focus().setHorizontalRule().run();
        setShowSlashMenu(false);
      },
      keywords: ['divider', 'hr', 'line', 'separator'],
    },
    {
      title: 'Image',
      description: 'Upload an image',
      icon: ImageIcon,
      command: () => {
        addImage();
        setShowSlashMenu(false);
      },
      keywords: ['image', 'img', 'picture', 'photo'],
    },
    {
      title: 'Table',
      description: 'Add a table',
      icon: TableIcon,
      command: () => {
        editor?.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run();
        setShowSlashMenu(false);
      },
      keywords: ['table', 'grid'],
    },
  ];

  const filteredCommands = slashCommands.filter(cmd =>
    cmd.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cmd.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cmd.keywords.some(k => k.includes(searchQuery.toLowerCase()))
  );

  const addImage = async () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: 'File too large',
          description: 'Please upload an image smaller than 5MB',
          variant: 'destructive',
        });
        return;
      }

      setIsUploading(true);
      try {
        const { url } = await imageAPI.upload(file);
        editor?.chain().focus().setImage({ src: url }).run();
        toast({
          title: 'Success',
          description: 'Image uploaded successfully',
        });
      } catch (error) {
        toast({
          title: 'Upload failed',
          description: error instanceof Error ? error.message : 'Failed to upload image',
          variant: 'destructive',
        });
      } finally {
        setIsUploading(false);
      }
    };

    input.click();
  };

  const addLink = () => {
    const url = window.prompt('Enter URL:');
    if (url) {
      editor?.chain().focus().setLink({ href: url }).run();
    }
  };

  if (!editor) {
    return null;
  }

  return (
    <div className="relative">
      {/* Editor Container - Clean, no borders */}
      <div className="relative">
        {/* Editor Content */}
        <EditorContent editor={editor} />

        {/* Upload indicator */}
        {isUploading && (
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
              <p className="text-sm text-muted-foreground">Uploading image...</p>
            </div>
          </div>
        )}
      </div>

      {/* Slash Command Menu - Fixed positioning */}
      {showSlashMenu && (
        <div
          className="fixed z-[100] w-80 max-h-96 overflow-y-auto glass border border-border/50 shadow-2xl rounded-xl"
          style={{
            top: `${Math.min(slashMenuPosition.top, window.innerHeight - 400)}px`,
            left: `${Math.min(slashMenuPosition.left, window.innerWidth - 350)}px`,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-2">
            <div className="flex items-center justify-between mb-2 px-2 py-1">
              <span className="text-sm font-medium text-muted-foreground">Add Block</span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowSlashMenu(false);
                }}
                className="h-6 w-6 p-0 hover:bg-accent"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
            
            <div className="space-y-0.5">
              {filteredCommands.map((cmd, index) => {
                const Icon = cmd.icon;
                return (
                  <button
                    key={index}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      cmd.command();
                    }}
                    className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-accent transition-colors text-left group"
                  >
                    <div className="p-1.5 rounded-md bg-secondary/50 group-hover:bg-secondary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">{cmd.title}</div>
                      <div className="text-xs text-muted-foreground truncate">{cmd.description}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            {filteredCommands.length === 0 && (
              <div className="p-4 text-center text-sm text-muted-foreground">
                No commands found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ModernEditor;
