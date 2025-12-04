import { Header } from "@/components/dashboard/Header";
import { DocumentationPanel } from "@/components/dashboard/DocumentationPanel";

// todo: remove mock functionality
const mockSections = [
  {
    id: "getting-started",
    title: "Getting Started",
    items: [
      {
        id: "intro",
        title: "Introduction",
        content: `
          <p>Welcome to <strong>NeuroGuard</strong>, an AI-powered system for seizure prediction and detection using EEG datasets.</p>
          <h3>Key Features</h3>
          <ul>
            <li>Real-time EEG monitoring with multi-channel visualization</li>
            <li>Machine learning-based seizure prediction with configurable alerts</li>
            <li>Historical analysis and model performance tracking</li>
            <li>Collaborative research tools with team annotations</li>
          </ul>
          <h3>System Requirements</h3>
          <p>NeuroGuard is a web-based application accessible through modern browsers. For optimal performance, we recommend:</p>
          <ul>
            <li>Chrome 90+ or Firefox 88+</li>
            <li>Minimum 8GB RAM</li>
            <li>Stable internet connection for live monitoring</li>
          </ul>
        `,
      },
      {
        id: "quick-start",
        title: "Quick Start Guide",
        content: `
          <h3>Step 1: Upload Your Data</h3>
          <p>Navigate to the Data Manager page and upload your EEG recordings in EDF or CSV format.</p>
          <h3>Step 2: Configure Preprocessing</h3>
          <p>Apply preprocessing filters and normalization to prepare your data for analysis.</p>
          <h3>Step 3: Train or Select a Model</h3>
          <p>Use the Model Lab to train a new model or select an existing one for predictions.</p>
          <h3>Step 4: Start Monitoring</h3>
          <p>Go to Live Monitoring to view real-time predictions and receive alerts.</p>
        `,
      },
    ],
  },
  {
    id: "models",
    title: "Model Training",
    items: [
      {
        id: "training-guide",
        title: "Training a Model",
        content: `
          <h3>Dataset Selection</h3>
          <p>Choose a preprocessed dataset from your uploaded files. The dataset should contain labeled seizure events for supervised learning.</p>
          <h3>Hyperparameters</h3>
          <ul>
            <li><strong>Window Size:</strong> Duration of EEG segments (5-120 seconds)</li>
            <li><strong>Epochs:</strong> Number of training iterations (50-500 recommended)</li>
            <li><strong>Learning Rate:</strong> Model learning speed (0.001 default)</li>
          </ul>
        `,
      },
      {
        id: "evaluation",
        title: "Model Evaluation",
        content: `
          <h3>Performance Metrics</h3>
          <p>Evaluate your model using standard classification metrics:</p>
          <ul>
            <li><strong>Accuracy:</strong> Overall correct predictions</li>
            <li><strong>Precision:</strong> Proportion of positive identifications that were correct</li>
            <li><strong>Recall (Sensitivity):</strong> Proportion of actual positives correctly identified</li>
            <li><strong>F1 Score:</strong> Harmonic mean of precision and recall</li>
          </ul>
        `,
      },
    ],
  },
  {
    id: "alerts",
    title: "Alerts & Notifications",
    items: [
      {
        id: "alert-rules",
        title: "Creating Alert Rules",
        content: `
          <h3>Rule Configuration</h3>
          <p>Alert rules allow you to set up automatic notifications based on prediction thresholds and other conditions.</p>
          <h3>Condition Builder</h3>
          <p>Use the condition builder to create complex rules:</p>
          <ul>
            <li>Select a metric (prediction probability, signal quality, etc.)</li>
            <li>Choose an operator (greater than, less than, equals)</li>
            <li>Set a threshold value</li>
            <li>Define the duration the condition must persist</li>
          </ul>
        `,
      },
    ],
  },
];

const mockLinks = [
  { id: "1", title: "CHB-MIT Database", description: "PhysioNet EEG database for epilepsy research", url: "https://physionet.org/content/chbmit/" },
  { id: "2", title: "EEG Analysis Guide", description: "Comprehensive guide to EEG signal processing", url: "#" },
  { id: "3", title: "ML for Seizure Detection", description: "Research paper on deep learning approaches", url: "#" },
  { id: "4", title: "API Documentation", description: "REST API reference for integrations", url: "#" },
];

export default function DocumentationPage() {
  return (
    <div className="flex flex-col h-full">
      <Header title="Documentation & Help" />
      <main className="flex-1 overflow-auto p-6">
        <DocumentationPanel sections={mockSections} externalLinks={mockLinks} />
      </main>
    </div>
  );
}
