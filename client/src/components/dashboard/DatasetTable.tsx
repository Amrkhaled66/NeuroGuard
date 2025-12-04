import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Eye, Settings, Trash2, Upload } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

interface Dataset {
  id: string;
  name: string;
  size: string;
  subjects: number;
  uploadDate: string;
  owner: string;
  status: "ready" | "processing" | "error";
}

interface DatasetTableProps {
  datasets: Dataset[];
  onView?: (id: string) => void;
  onPreprocess?: (id: string) => void;
  onDelete?: (id: string) => void;
  onUpload?: (file: File, metadata: { name: string; description: string }) => void;
}

export function DatasetTable({
  datasets,
  onView,
  onPreprocess,
  onDelete,
  onUpload,
}: DatasetTableProps) {
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadName, setUploadName] = useState("");
  const [uploadDesc, setUploadDesc] = useState("");

  const handleUpload = () => {
    console.log("Uploading:", { name: uploadName, description: uploadDesc });
    onUpload?.(new File([], "test.edf"), { name: uploadName, description: uploadDesc });
    setUploadOpen(false);
    setUploadName("");
    setUploadDesc("");
  };

  const getStatusBadge = (status: Dataset["status"]) => {
    switch (status) {
      case "ready":
        return <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">Ready</Badge>;
      case "processing":
        return <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300">Processing</Badge>;
      case "error":
        return <Badge variant="destructive">Error</Badge>;
    }
  };

  return (
    <Card data-testid="dataset-table">
      <CardHeader className="flex flex-row items-center justify-between gap-2 pb-3">
        <CardTitle className="text-base font-medium">Datasets</CardTitle>
        <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-upload-dataset">
              <Upload className="w-4 h-4 mr-2" />
              Upload Dataset
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Upload New Dataset</DialogTitle>
              <DialogDescription>
                Upload EDF or CSV files containing EEG recordings
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">
                  Drag & drop files here or click to browse
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Supports: .edf, .csv (max 500MB)
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="dataset-name">Dataset Name</Label>
                <Input
                  id="dataset-name"
                  value={uploadName}
                  onChange={(e) => setUploadName(e.target.value)}
                  placeholder="e.g., CHB-MIT Session 2024-12"
                  data-testid="input-dataset-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dataset-desc">Description</Label>
                <Input
                  id="dataset-desc"
                  value={uploadDesc}
                  onChange={(e) => setUploadDesc(e.target.value)}
                  placeholder="Optional description"
                  data-testid="input-dataset-description"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setUploadOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleUpload} data-testid="button-confirm-upload">
                Upload
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="text-xs font-semibold uppercase">Name</TableHead>
                <TableHead className="text-xs font-semibold uppercase text-center">Size</TableHead>
                <TableHead className="text-xs font-semibold uppercase text-center">Subjects</TableHead>
                <TableHead className="text-xs font-semibold uppercase text-center">Date</TableHead>
                <TableHead className="text-xs font-semibold uppercase">Owner</TableHead>
                <TableHead className="text-xs font-semibold uppercase text-center">Status</TableHead>
                <TableHead className="text-xs font-semibold uppercase text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {datasets.map((dataset, idx) => (
                <TableRow
                  key={dataset.id}
                  className={idx % 2 === 0 ? "bg-background" : "bg-muted/30"}
                  data-testid={`dataset-row-${dataset.id}`}
                >
                  <TableCell className="font-medium">{dataset.name}</TableCell>
                  <TableCell className="text-center font-mono text-sm">{dataset.size}</TableCell>
                  <TableCell className="text-center font-mono">{dataset.subjects}</TableCell>
                  <TableCell className="text-center text-sm text-muted-foreground">
                    {dataset.uploadDate}
                  </TableCell>
                  <TableCell className="text-sm">{dataset.owner}</TableCell>
                  <TableCell className="text-center">{getStatusBadge(dataset.status)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onView?.(dataset.id)}
                        data-testid={`button-view-dataset-${dataset.id}`}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onPreprocess?.(dataset.id)}
                        data-testid={`button-preprocess-${dataset.id}`}
                      >
                        <Settings className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onDelete?.(dataset.id)}
                        data-testid={`button-delete-dataset-${dataset.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
