import { CollaborationPanel } from "../dashboard/CollaborationPanel";

// todo: remove mock functionality
const mockThreads = [
  {
    id: "1",
    title: "Unusual EEG patterns in CHB-MIT-01",
    category: "patient" as const,
    categoryId: "CHB-MIT-01",
    lastActivity: "2 hours ago",
    comments: [
      {
        id: "c1",
        author: "Dr. Smith",
        authorInitials: "DS",
        content: "I noticed some unusual spikes in the F3-C3 channel around 14:30. Has anyone else observed this pattern?",
        timestamp: "Yesterday at 10:30 AM",
      },
      {
        id: "c2",
        author: "Dr. Johnson",
        authorInitials: "DJ",
        content: "@DrSmith Yes, I've seen similar patterns. This could be related to the medication change on 11/28. Let me pull up the correlation data.",
        timestamp: "Yesterday at 11:45 AM",
        attachments: ["analysis_report.pdf"],
      },
      {
        id: "c3",
        author: "Research Assistant",
        authorInitials: "RA",
        content: "I've updated the patient notes with the new observations. The model seems to be picking up on these patterns as well.",
        timestamp: "2 hours ago",
      },
    ],
  },
  {
    id: "2",
    title: "Model v2.4.1 performance discussion",
    category: "model" as const,
    categoryId: "v2.4.1",
    lastActivity: "5 hours ago",
    comments: [
      {
        id: "c4",
        author: "Data Scientist",
        authorInitials: "DT",
        content: "The new model is showing improved recall but slightly higher false positive rate. Should we adjust the threshold?",
        timestamp: "5 hours ago",
      },
    ],
  },
  {
    id: "3",
    title: "CHB-MIT Dataset preprocessing",
    category: "dataset" as const,
    categoryId: "CHB-MIT Full",
    lastActivity: "1 day ago",
    comments: [
      {
        id: "c5",
        author: "Dr. Williams",
        authorInitials: "DW",
        content: "We should standardize the preprocessing pipeline. I propose using a 0.5-50Hz bandpass filter.",
        timestamp: "1 day ago",
      },
    ],
  },
];

export default function CollaborationPanelExample() {
  return (
    <CollaborationPanel
      threads={mockThreads}
      onAddComment={(threadId, content) => console.log("Adding comment to thread:", threadId, content)}
      onCreateThread={(title, category, categoryId) => console.log("Creating thread:", title, category, categoryId)}
    />
  );
}
