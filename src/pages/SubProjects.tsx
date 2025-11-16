import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Search, Edit, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import { useProjects } from "@/hooks/useProjects";
import { useSubProjects, useCreateSubProject } from "@/hooks/useSubProjects";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function SubProjects() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    project_id: "",
    name: "",
    description: "",
    status: "Planned" as const,
  });
  const { data: projects = [], isLoading: projectsLoading } = useProjects();
  const { data: subProjects = [], isLoading, error } = useSubProjects();
  const createSubProjectMutation = useCreateSubProject();

  console.log("Projects loading:", projectsLoading, "Projects count:", projects.length);
  console.log("Dialog open:", isOpen);

  const filteredSubProjects = subProjects.filter(
    (subProject) =>
      subProject.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    
    if (!formData.project_id) {
      setSubmitError("Please select a project");
      return;
    }
    
    if (!formData.name.trim()) {
      setSubmitError("Sub-project name is required");
      return;
    }
    
    try {
      await createSubProjectMutation.mutateAsync({
        project_id: formData.project_id,
        name: formData.name,
        description: formData.description,
        status: formData.status,
      });
      setFormData({
        project_id: "",
        name: "",
        description: "",
        status: "Planned",
      });
      setIsOpen(false);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to create sub-project";
      setSubmitError(errorMessage);
      console.error("Error creating sub-project:", error);
    }
  };

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <p className="text-destructive mb-2">Error loading sub-projects</p>
          <p className="text-sm text-muted-foreground">{error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Sub-Projects</h1>
          <p className="text-muted-foreground mt-1">Manage project components and activities</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="h-4 w-4 mr-2" />
              New Sub-Project
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl overflow-visible">
            <DialogHeader>
              <DialogTitle>Create New Sub-Project</DialogTitle>
            </DialogHeader>
            {submitError && (
              <div className="p-3 bg-destructive/10 border border-destructive/30 rounded-md">
                <p className="text-sm text-destructive">{submitError}</p>
              </div>
            )}
            {projectsLoading && (
              <div className="p-3 bg-muted border border-border rounded-md">
                <p className="text-sm text-muted-foreground">Loading projects...</p>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="project">Project *</Label>
                {projectsLoading ? (
                  <div className="p-2 border border-border rounded-md bg-muted text-sm text-muted-foreground">
                    Loading projects...
                  </div>
                ) : (
                  <Select value={formData.project_id} onValueChange={(value) => setFormData({ ...formData, project_id: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a project" />
                    </SelectTrigger>
                    <SelectContent side="bottom" sideOffset={5}>
                      {projects && projects.length > 0 ? (
                        projects.map((project) => (
                          <SelectItem key={project.id} value={project.id}>
                            {project.name}
                          </SelectItem>
                        ))
                      ) : (
                        <div className="p-2 text-sm text-muted-foreground">No projects available</div>
                      )}
                    </SelectContent>
                  </Select>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">Sub-Project Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Phase 1 Setup"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select value={formData.status} onValueChange={(value: any) => setFormData({ ...formData, status: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent side="bottom" sideOffset={5}>
                    <SelectItem value="Planned">Planned</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                    <SelectItem value="On Hold">On Hold</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Sub-project details and objectives..."
                  rows={3}
                />
              </div>

              <div className="flex gap-2 justify-end pt-4">
                <DialogClose asChild>
                  <Button type="button" variant="outline" disabled={createSubProjectMutation.isPending}>
                    Cancel
                  </Button>
                </DialogClose>
                <Button type="submit" disabled={createSubProjectMutation.isPending || !formData.project_id}>
                  {createSubProjectMutation.isPending ? "Creating..." : "Create Sub-Project"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by sub-project name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-muted-foreground">Loading sub-projects...</p>
              </div>
            </div>
          ) : filteredSubProjects.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                {subProjects.length === 0 ? "No sub-projects yet. Create one to get started!" : "No sub-projects found matching your search"}
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {filteredSubProjects.map((subProject, index) => (
                <motion.div
                  key={subProject.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-foreground">{subProject.name}</h3>
                        {subProject.status && (
                          <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                            {subProject.status}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{subProject.description}</p>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
