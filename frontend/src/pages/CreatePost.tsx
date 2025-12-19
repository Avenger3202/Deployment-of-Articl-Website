import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save, Eye, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import ModernEditor from "@/components/admin/ModernEditor";
import GoogleSignIn from "@/components/admin/GoogleSignIn";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAdmin } from "@/contexts/AdminContext";
import { useToast } from "@/hooks/use-toast";

const CreatePost = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { createPost, updatePost, getPost, isLoading, isSignedIn } = useAdmin();
  const { toast } = useToast();
  const isEditing = Boolean(id);

  const [formData, setFormData] = useState({
    title: "",
    summary: "",
    content: "",
    category: "",
    tags: [] as string[],
    status: "draft" as "draft" | "published",
  });

  useEffect(() => {
    if (isEditing && id) {
      const post = getPost(id);
      if (post) {
        setFormData({
          title: post.title,
          summary: post.summary,
          content: post.content,
          category: post.category,
          tags: post.tags || [],
          status: post.status,
        });
      }
    }
  }, [id, isEditing, getPost]);

  if (!isSignedIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <GoogleSignIn />
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.summary || !formData.content) {
      toast({
        title: "Missing fields",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    try {
      const postData = {
        ...formData,
        slug: formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        author: "Admin",
        imageUrl: "",
        sourceUrl: "",
        publishedAt: formData.status === 'published' ? new Date().toISOString() : '',
      };

      if (isEditing && id) {
        await updatePost(id, postData);
        toast({
          title: "Success",
          description: "Post updated successfully",
        });
      } else {
        await createPost(postData);
        toast({
          title: "Success",
          description: "Post created successfully",
        });
      }
      navigate("/admin/dashboard");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save post",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Simple Header */}
      <header className="sticky top-0 z-50 glass border-b border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/admin/dashboard")}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>

            <div className="flex items-center gap-3">
              <Select 
                value={formData.status} 
                onValueChange={(value: "draft" | "published") => 
                  setFormData(prev => ({ ...prev, status: value }))
                }
              >
                <SelectTrigger className="w-32 h-9">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                </SelectContent>
              </Select>

              <Button 
                variant="hero" 
                onClick={handleSubmit}
                disabled={isLoading || !formData.title || !formData.content}
              >
                <Save className="h-4 w-4 mr-2" />
                {isEditing ? 'Update' : 'Save'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - Clean & Spacious */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Title - Large & Prominent */}
          <div>
            <Input
              placeholder="Article title..."
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              className="text-4xl font-bold border-0 px-0 focus-visible:ring-0 placeholder:text-muted-foreground/40"
              style={{ fontSize: '2.5rem', lineHeight: '1.2' }}
            />
          </div>

          {/* Summary - Clean */}
          <div>
            <Textarea
              placeholder="Write a brief summary..."
              value={formData.summary}
              onChange={(e) => setFormData(prev => ({ ...prev, summary: e.target.value }))}
              className="text-lg border-0 px-0 focus-visible:ring-0 placeholder:text-muted-foreground/40 resize-none"
              rows={2}
            />
          </div>

          {/* Metadata - Inline & Minimal */}
          <div className="flex flex-wrap gap-3 py-4 border-y border-border/30">
            <Select 
              value={formData.category} 
              onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
            >
              <SelectTrigger className="w-48 h-9">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="AI">AI</SelectItem>
                <SelectItem value="Web Dev">Web Dev</SelectItem>
                <SelectItem value="Mobile">Mobile</SelectItem>
                <SelectItem value="Hardware">Hardware</SelectItem>
                <SelectItem value="DevTools">DevTools</SelectItem>
                <SelectItem value="Startups">Startups</SelectItem>
              </SelectContent>
            </Select>

            <Input
              placeholder="Tags (comma-separated)"
              value={Array.isArray(formData.tags) ? formData.tags.join(', ') : ''}
              onChange={(e) => setFormData(prev => ({ 
                ...prev, 
                tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean) 
              }))}
              className="flex-1 h-9"
            />
          </div>

          {/* Editor - Full Focus */}
          <div className="pt-8">
            <ModernEditor
              content={formData.content}
              onChange={(content) => setFormData(prev => ({ ...prev, content }))}
              placeholder="Start writing your story..."
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default CreatePost;
