import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Upload, FileText, X, CheckCircle } from "lucide-react";

interface EEGUploadModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  patientId: string;
  patientName: string;
  onUploadComplete?: (sessionId: string) => void;
}

export function EEGUploadModal({
  open,
  onOpenChange,
  patientId,
  patientName,
  onUploadComplete,
}: EEGUploadModalProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [metadata, setMetadata] = useState({
    samplingRate: "256",
    channels: "",
    recordingDate: "",
  });
  const [preprocessing, setPreprocessing] = useState({
    bandpassFilter: true,
    notchFilter: true,
    normalize: true,
    removeArtifacts: false,
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    
    setIsUploading(true);
    
    // todo: remove mock functionality - replace with actual upload
    console.log("Uploading EEG file:", {
      file: selectedFile.name,
      patientId,
      metadata,
      preprocessing,
    });
    
    // Simulate upload progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise((resolve) => setTimeout(resolve, 200));
      setUploadProgress(i);
    }
    
    setIsUploading(false);
    onUploadComplete?.("session-" + Date.now());
    onOpenChange(false);
    resetForm();
  };

  const resetForm = () => {
    setSelectedFile(null);
    setUploadProgress(0);
    setMetadata({ samplingRate: "256", channels: "", recordingDate: "" });
  };

  const removeFile = () => {
    setSelectedFile(null);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Upload EEG Recording</DialogTitle>
          <DialogDescription>
            Upload an EEG file for patient: <strong>{patientName}</strong>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* File Dropzone */}
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              selectedFile
                ? "border-green-500 bg-green-50 dark:bg-green-950/20"
                : "border-border hover:border-primary/50"
            }`}
          >
            {selectedFile ? (
              <div className="flex items-center justify-center gap-3">
                <CheckCircle className="w-8 h-8 text-green-500" />
                <div className="text-left">
                  <p className="font-medium">{selectedFile.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={removeFile}
                  data-testid="button-remove-file"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <>
                <Upload className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                <p className="text-sm font-medium">
                  Drag & drop your EEG file here
                </p>
                <p className="text-xs text-muted-foreground mt-1 mb-3">
                  or click to browse
                </p>
                <Input
                  type="file"
                  accept=".edf,.csv,.mat"
                  onChange={handleFileChange}
                  className="hidden"
                  id="eeg-file-input"
                  data-testid="input-eeg-file"
                />
                <label htmlFor="eeg-file-input">
                  <Button variant="outline" asChild>
                    <span>Browse Files</span>
                  </Button>
                </label>
                <p className="text-xs text-muted-foreground mt-3">
                  Supported formats: <strong>EDF, CSV, MAT</strong> (max 500MB)
                </p>
              </>
            )}
          </div>

          {/* Metadata Fields */}
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="samplingRate">Sampling Rate (Hz)</Label>
              <Select
                value={metadata.samplingRate}
                onValueChange={(v) => setMetadata((prev) => ({ ...prev, samplingRate: v }))}
              >
                <SelectTrigger data-testid="select-sampling-rate">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="128">128 Hz</SelectItem>
                  <SelectItem value="256">256 Hz</SelectItem>
                  <SelectItem value="512">512 Hz</SelectItem>
                  <SelectItem value="1024">1024 Hz</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="channels">Channels</Label>
              <Input
                id="channels"
                value={metadata.channels}
                onChange={(e) => setMetadata((prev) => ({ ...prev, channels: e.target.value }))}
                placeholder="e.g., 21"
                data-testid="input-channels"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="recordingDate">Recording Date</Label>
              <Input
                id="recordingDate"
                type="date"
                value={metadata.recordingDate}
                onChange={(e) => setMetadata((prev) => ({ ...prev, recordingDate: e.target.value }))}
                data-testid="input-recording-date"
              />
            </div>
          </div>

          {/* Preprocessing Options */}
          <div className="space-y-3">
            <Label className="text-base">Preprocessing Options</Label>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center justify-between p-3 rounded-lg border">
                <div>
                  <Label className="font-normal">Bandpass Filter</Label>
                  <p className="text-xs text-muted-foreground">0.5 - 50 Hz</p>
                </div>
                <Switch
                  checked={preprocessing.bandpassFilter}
                  onCheckedChange={(v) => setPreprocessing((prev) => ({ ...prev, bandpassFilter: v }))}
                  data-testid="switch-bandpass"
                />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border">
                <div>
                  <Label className="font-normal">Notch Filter</Label>
                  <p className="text-xs text-muted-foreground">50/60 Hz</p>
                </div>
                <Switch
                  checked={preprocessing.notchFilter}
                  onCheckedChange={(v) => setPreprocessing((prev) => ({ ...prev, notchFilter: v }))}
                  data-testid="switch-notch"
                />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border">
                <div>
                  <Label className="font-normal">Normalize Signals</Label>
                  <p className="text-xs text-muted-foreground">Z-score normalization</p>
                </div>
                <Switch
                  checked={preprocessing.normalize}
                  onCheckedChange={(v) => setPreprocessing((prev) => ({ ...prev, normalize: v }))}
                  data-testid="switch-normalize"
                />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border">
                <div>
                  <Label className="font-normal">Remove Artifacts</Label>
                  <p className="text-xs text-muted-foreground">ICA-based removal</p>
                </div>
                <Switch
                  checked={preprocessing.removeArtifacts}
                  onCheckedChange={(v) => setPreprocessing((prev) => ({ ...prev, removeArtifacts: v }))}
                  data-testid="switch-artifacts"
                />
              </div>
            </div>
          </div>

          {/* Upload Progress */}
          {isUploading && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Uploading & Processing...</span>
                <span className="font-mono">{uploadProgress}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} data-testid="button-cancel-upload">
            Cancel
          </Button>
          <Button
            onClick={handleUpload}
            disabled={!selectedFile || isUploading}
            data-testid="button-upload-process"
          >
            <Upload className="w-4 h-4 mr-2" />
            {isUploading ? "Processing..." : "Upload & Process"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
