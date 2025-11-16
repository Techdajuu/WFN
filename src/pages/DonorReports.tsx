import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useProjects } from "@/hooks/useProjects";

export default function DonorReports() {
  const { data: projects = [] } = useProjects();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Donor / Fund Reports</h1>
        <p className="text-muted-foreground mt-1">Financial analysis by funding source</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Projects Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="border-border">
              <CardContent className="p-6">
                <div className="text-sm text-muted-foreground">Total Projects</div>
                <div className="text-3xl font-bold text-primary mt-2">{projects.length}</div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-4">All Projects</h3>
            <div className="space-y-2">
              {projects.map((project) => (
                <div key={project.id} className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                  <h4 className="font-medium text-foreground">{project.name}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{project.description}</p>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
