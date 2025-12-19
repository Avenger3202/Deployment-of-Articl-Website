import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAdmin } from '@/contexts/AdminContext';
import AdminHeader from '@/components/admin/AdminHeader';
import GoogleSignIn from '@/components/admin/GoogleSignIn';
import LoadingSpinner from '@/components/admin/LoadingSpinner';

const ManageLearningPaths = () => {
  const navigate = useNavigate();
  const { learningPaths, deleteLearningPath, publishLearningPath, isLoading, isSignedIn } = useAdmin();
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  // Show sign-in if not authenticated
  if (!isSignedIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <GoogleSignIn />
      </div>
    );
  }

  const handleDelete = async (id: string) => {
    if (deleteConfirm === id) {
      try {
        await deleteLearningPath(id);
        setDeleteConfirm(null);
      } catch (error) {
        console.error('Error deleting path:', error);
      }
    } else {
      setDeleteConfirm(id);
      setTimeout(() => setDeleteConfirm(null), 3000);
    }
  };

  const handlePublish = async (id: string) => {
    try {
      await publishLearningPath(id);
    } catch (error) {
      console.error('Error publishing path:', error);
    }
  };

  const getSkillLevelColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'bg-green-500/10 text-green-500';
      case 'intermediate':
        return 'bg-yellow-500/10 text-yellow-500';
      case 'advanced':
        return 'bg-red-500/10 text-red-500';
      default:
        return 'bg-gray-500/10 text-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <AdminHeader 
        title="Learning Paths"
        description="Manage your learning paths and courses"
        actions={
          <Button onClick={() => navigate('/admin/learning-paths/create')}>
            <Plus className="h-4 w-4 mr-2" />
            New Path
          </Button>
        }
      />
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg border bg-card">
              <div className="text-2xl font-bold">{learningPaths.length}</div>
              <div className="text-sm text-muted-foreground">Total Paths</div>
            </div>
            <div className="p-4 rounded-lg border bg-card">
              <div className="text-2xl font-bold">
                {learningPaths.filter(p => p.published).length}
              </div>
              <div className="text-sm text-muted-foreground">Published</div>
            </div>
            <div className="p-4 rounded-lg border bg-card">
              <div className="text-2xl font-bold">
                {learningPaths.filter(p => !p.published).length}
              </div>
              <div className="text-sm text-muted-foreground">Drafts</div>
            </div>
            <div className="p-4 rounded-lg border bg-card">
              <div className="text-2xl font-bold">
                {learningPaths.reduce((acc, p) => acc + p.totalLessons, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Total Lessons</div>
            </div>
          </div>

          {/* Paths List */}
          <div className="space-y-4">
            {isLoading ? (
              <div className="text-center py-12">
                <LoadingSpinner />
                <p className="text-muted-foreground mt-4">Loading paths...</p>
              </div>
            ) : learningPaths.length === 0 ? (
              <div className="text-center py-12 border rounded-lg bg-card">
                <p className="text-muted-foreground mb-4">No learning paths yet</p>
                <Button onClick={() => navigate('/admin/learning-paths/create')}>
                  Create Your First Path
                </Button>
              </div>
            ) : (
              learningPaths
                .sort((a, b) => a.order - b.order)
                .map((path) => (
                  <div
                    key={path.id}
                    className="p-6 rounded-lg border bg-card hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-semibold">{path.title}</h3>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${getSkillLevelColor(
                              path.skillLevel
                            )}`}
                          >
                            {path.skillLevel}
                          </span>
                          {!path.published && (
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-500/10 text-gray-500">
                              Draft
                            </span>
                          )}
                        </div>
                        <p className="text-muted-foreground mb-4">{path.description}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{path.totalLessons} lessons</span>
                          <span>•</span>
                          <span>{path.estimatedHours}h total</span>
                          <span>•</span>
                          <span>Order: {path.order}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 ml-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handlePublish(path.id)}
                          title={path.published ? 'Unpublish' : 'Publish'}
                        >
                          {path.published ? (
                            <Eye className="h-4 w-4" />
                          ) : (
                            <EyeOff className="h-4 w-4" />
                          )}
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => navigate(`/admin/learning-paths/edit/${path.id}`)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(path.id)}
                          className={
                            deleteConfirm === path.id
                              ? 'text-red-500 hover:text-red-600'
                              : ''
                          }
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageLearningPaths;
