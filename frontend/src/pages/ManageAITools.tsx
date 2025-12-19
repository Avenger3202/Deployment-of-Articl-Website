import { useState } from 'react';
import { Plus, Edit, Trash2, ExternalLink, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { mockAITools, AITool } from '@/lib/aiTools';
import { useToast } from '@/hooks/use-toast';
import GoogleSignIn from '@/components/admin/GoogleSignIn';
import AdminHeader from '@/components/admin/AdminHeader';
import { useAdmin } from '@/contexts/AdminContext';

const ManageAITools = () => {
  const { isSignedIn, isAdmin } = useAdmin();
  const { toast } = useToast();
  const [tools, setTools] = useState<AITool[]>(mockAITools);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTool, setEditingTool] = useState<AITool | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    link: '',
    category: '',
    tags: '',
    pricing: 'freemium' as 'free' | 'freemium' | 'paid',
    featured: false,
    imageUrl: '',
  });

  if (!isSignedIn || !isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <GoogleSignIn />
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const toolData: AITool = {
      id: editingTool?.id || Date.now().toString(),
      name: formData.name,
      description: formData.description,
      link: formData.link,
      category: formData.category,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      pricing: formData.pricing,
      featured: formData.featured,
      imageUrl: formData.imageUrl,
      createdAt: editingTool?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (editingTool) {
      setTools(tools.map(t => t.id === editingTool.id ? toolData : t));
      toast({
        title: 'Success',
        description: 'AI tool updated successfully',
      });
    } else {
      setTools([toolData, ...tools]);
      toast({
        title: 'Success',
        description: 'AI tool added successfully',
      });
    }

    resetForm();
    setIsDialogOpen(false);
  };

  const handleEdit = (tool: AITool) => {
    setEditingTool(tool);
    setFormData({
      name: tool.name,
      description: tool.description,
      link: tool.link,
      category: tool.category,
      tags: tool.tags.join(', '),
      pricing: tool.pricing,
      featured: tool.featured,
      imageUrl: tool.imageUrl || '',
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this AI tool?')) {
      setTools(tools.filter(t => t.id !== id));
      toast({
        title: 'Success',
        description: 'AI tool deleted successfully',
      });
    }
  };

  const resetForm = () => {
    setEditingTool(null);
    setFormData({
      name: '',
      description: '',
      link: '',
      category: '',
      tags: '',
      pricing: 'freemium',
      featured: false,
      imageUrl: '',
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <AdminHeader
        title="AI Tools Management"
        description="Manage your AI tools directory"
        actions={
          <Button variant="hero" size="lg" onClick={() => { resetForm(); setIsDialogOpen(true); }}>
            <Plus className="h-5 w-5 mr-2" />
            Add AI Tool
          </Button>
        }
      />

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>
                    {editingTool ? 'Edit AI Tool' : 'Add New AI Tool'}
                  </DialogTitle>
                  <DialogDescription>
                    Fill in the details of the AI tool
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Tool Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description *</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={3}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="link">Tool Link *</Label>
                    <Input
                      id="link"
                      type="url"
                      value={formData.link}
                      onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                      placeholder="https://example.com"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="category">Category *</Label>
                      <Input
                        id="category"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        placeholder="e.g., Chatbot, Image Generation"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="pricing">Pricing *</Label>
                      <Select
                        value={formData.pricing}
                        onValueChange={(value: any) => setFormData({ ...formData, pricing: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="free">Free</SelectItem>
                          <SelectItem value="freemium">Freemium</SelectItem>
                          <SelectItem value="paid">Paid</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tags">Tags (comma-separated)</Label>
                    <Input
                      id="tags"
                      value={formData.tags}
                      onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                      placeholder="AI, Productivity, Writing"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="imageUrl">Image URL (optional)</Label>
                    <Input
                      id="imageUrl"
                      type="url"
                      value={formData.imageUrl}
                      onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="featured"
                      checked={formData.featured}
                      onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                      className="rounded"
                    />
                    <Label htmlFor="featured">Featured Tool</Label>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button type="submit" variant="hero" className="flex-1">
                      {editingTool ? 'Update Tool' : 'Add Tool'}
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => {
                        resetForm();
                        setIsDialogOpen(false);
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-4">
          {tools.map((tool) => (
            <Card key={tool.id} className="glass card-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold">{tool.name}</h3>
                      {tool.featured && (
                        <Badge variant="default">
                          <Sparkles className="h-3 w-3 mr-1" />
                          Featured
                        </Badge>
                      )}
                      <Badge variant="secondary">{tool.category}</Badge>
                      <Badge variant="outline" className="capitalize">
                        {tool.pricing}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground text-sm mb-3">
                      {tool.description}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <ExternalLink className="h-4 w-4" />
                      <a
                        href={tool.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-primary"
                      >
                        {tool.link}
                      </a>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-3">
                      {tool.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 rounded-md bg-secondary/50 text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(tool)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(tool.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ManageAITools;
