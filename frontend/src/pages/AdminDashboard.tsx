import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  BarChart3, 
  Plus, 
  LogOut, 
  Settings, 
  FileText, 
  Eye, 
  Edit, 
  Trash2,
  Zap,
  Bot,
  Send,
  CheckCircle,
  Clock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAdmin } from "@/contexts/AdminContext";
import LoadingSpinner from "@/components/admin/LoadingSpinner";
import { useToast } from "@/hooks/use-toast";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { posts, isLoading, deletePost, autoGeneratePost, publishPost, isSignedIn, isAdmin, signOut } = useAdmin();
  const { toast } = useToast();
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    // Check authentication
    if (!isSignedIn || !isAdmin) {
      navigate("/admin");
    }
  }, [isSignedIn, isAdmin, navigate]);

  const handleLogout = async () => {
    try {
      await signOut();
      navigate("/admin");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to sign out",
        variant: "destructive",
      });
    }
  };

  const handleDeletePost = async (id: string) => {
    if (confirm("Are you sure you want to delete this post?")) {
      try {
        setActionLoading(id);
        await deletePost(id);
        toast({
          title: "Success",
          description: "Post deleted successfully",
        });
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to delete post",
          variant: "destructive",
        });
      } finally {
        setActionLoading(null);
      }
    }
  };

  const handleAutoGenerate = async () => {
    try {
      setActionLoading('auto-generate');
      await autoGeneratePost();
      toast({
        title: "Success",
        description: "AI post generated successfully",
      });
    } catch (error) {
      toast({
        title: "Error", 
        description: "Failed to generate post",
        variant: "destructive",
      });
    } finally {
      setActionLoading(null);
    }
  };

  const handlePublishPost = async (id: string) => {
    try {
      setActionLoading(id);
      await publishPost(id);
      toast({
        title: "Success",
        description: "Post published successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to publish post", 
        variant: "destructive",
      });
    } finally {
      setActionLoading(null);
    }
  };

  const publishedCount = posts.filter(p => p.status === 'published').length;
  const draftCount = posts.filter(p => p.status === 'draft').length;
  const totalViews = posts.length * 1250; // Simulated view count

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="glass border-b border-border/50 sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-lg gradient-primary">
                  <Zap className="h-5 w-5 text-white" />
                </div>
                <span className="text-lg font-bold">TechPulse Admin</span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={() => navigate("/admin/settings")}>
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <div className="glass rounded-xl p-6 card-shadow sticky top-24">
              <nav className="space-y-2">
                <div className="px-3 py-2 text-sm font-medium text-primary bg-primary/10 rounded-lg">
                  <BarChart3 className="h-4 w-4 inline mr-2" />
                  Dashboard
                </div>
                <button 
                  onClick={() => navigate("/admin/articles")}
                  className="w-full text-left px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-smooth"
                >
                  <FileText className="h-4 w-4 inline mr-2" />
                  Articles
                </button>
                <button 
                  onClick={() => navigate("/admin/ai-tools")}
                  className="w-full text-left px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-smooth"
                >
                  <Bot className="h-4 w-4 inline mr-2" />
                  AI Tools
                </button>
                <button 
                  onClick={() => navigate("/admin/learning-paths")}
                  className="w-full text-left px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-smooth"
                >
                  <FileText className="h-4 w-4 inline mr-2" />
                  Learning Paths
                </button>
                <button 
                  onClick={() => navigate("/admin/settings")}
                  className="w-full text-left px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-smooth"
                >
                  <Settings className="h-4 w-4 inline mr-2" />
                  Settings
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="glass rounded-xl p-6 card-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Published</p>
                    <p className="text-2xl font-bold">{publishedCount}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-green-500/10">
                    <FileText className="h-6 w-6 text-green-500" />
                  </div>
                </div>
              </div>

              <div className="glass rounded-xl p-6 card-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Drafts</p>
                    <p className="text-2xl font-bold">{draftCount}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-yellow-500/10">
                    <Edit className="h-6 w-6 text-yellow-500" />
                  </div>
                </div>
              </div>

              <div className="glass rounded-xl p-6 card-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Views</p>
                    <p className="text-2xl font-bold">{totalViews.toLocaleString()}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-blue-500/10">
                    <Eye className="h-6 w-6 text-blue-500" />
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button
                variant="hero"
                size="lg"
                onClick={() => navigate("/admin/create")}
                disabled={isLoading}
              >
                <Plus className="h-5 w-5 mr-2" />
                Create New Post
              </Button>
              <Button 
                variant="glass" 
                size="lg"
                onClick={handleAutoGenerate}
                disabled={isLoading || actionLoading === 'auto-generate'}
              >
                {actionLoading === 'auto-generate' ? (
                  <LoadingSpinner size="sm" />
                ) : (
                  <Bot className="h-5 w-5 mr-2" />
                )}
                Auto-Generate Post
              </Button>
            </div>

            {/* Loading Overlay */}
            {isLoading && (
              <div className="glass rounded-xl p-8 card-shadow mb-8">
                <LoadingSpinner size="lg" text="Processing..." />
              </div>
            )}

            {/* Posts Table */}
            <div className="glass rounded-xl card-shadow overflow-hidden">
              <div className="p-6 border-b border-border/50">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">All Posts ({posts.length})</h2>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>Last updated: {new Date().toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="text-left p-4 font-medium text-muted-foreground">Title</th>
                      <th className="text-left p-4 font-medium text-muted-foreground">Category</th>
                      <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                      <th className="text-left p-4 font-medium text-muted-foreground">Created</th>
                      <th className="text-left p-4 font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {posts.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="p-8 text-center text-muted-foreground">
                          No posts yet. Create your first post to get started!
                        </td>
                      </tr>
                    ) : (
                      posts.map((post) => (
                        <tr key={post.id} className="border-b border-border/50 hover:bg-accent/50 group">
                          <td className="p-4">
                            <div>
                              <h3 className="font-medium text-sm leading-tight mb-1 group-hover:text-primary transition-smooth">
                                {post.title}
                              </h3>
                              <p className="text-xs text-muted-foreground line-clamp-2">
                                {post.summary}
                              </p>
                            </div>
                          </td>
                          <td className="p-4">
                            <Badge variant="secondary">{post.category}</Badge>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center space-x-2">
                              <Badge variant={post.status === 'published' ? 'default' : 'secondary'}>
                                {post.status === 'published' ? (
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                ) : (
                                  <Clock className="h-3 w-3 mr-1" />
                                )}
                                {post.status}
                              </Badge>
                            </div>
                          </td>
                          <td className="p-4 text-sm text-muted-foreground">
                            {new Date(post.createdAt).toLocaleDateString()}
                          </td>
                          <td className="p-4">
                            <div className="flex items-center space-x-1">
                              <Button variant="ghost" size="sm" asChild>
                                <a href={`/article/${post.id}`} target="_blank">
                                  <Eye className="h-4 w-4" />
                                </a>
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => navigate(`/admin/edit/${post.id}`)}
                                disabled={actionLoading !== null}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              {post.status === 'draft' && (
                                <Button 
                                  variant="ghost" 
                                  size="sm"
                                  onClick={() => handlePublishPost(post.id)}
                                  disabled={actionLoading !== null}
                                  className="text-green-600 hover:text-green-700"
                                >
                                  {actionLoading === post.id ? (
                                    <LoadingSpinner size="sm" />
                                  ) : (
                                    <Send className="h-4 w-4" />
                                  )}
                                </Button>
                              )}
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handleDeletePost(post.id)}
                                disabled={actionLoading !== null}
                                className="text-destructive hover:text-destructive/80"
                              >
                                {actionLoading === post.id ? (
                                  <LoadingSpinner size="sm" />
                                ) : (
                                  <Trash2 className="h-4 w-4" />
                                )}
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;