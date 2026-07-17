export interface VoicePost {
  id: string;
  author: string;
  college?: string;
  city: string;
  state: string;
  text: string;
  timestamp: number;
  reactions: {
    upvotes: number;
    support: number;
    angry: number;
  };
  tags: string[];
  audioUrl?: string; // Base64 or objectUrl for recorded notes
  audioDuration?: number;
  attachedImageUrl?: string; // Base64 uploaded image
  attachedVideoUrl?: string; // Base64 or mock-uploaded video
  isAnonymous: boolean;
  status: 'approved' | 'pending';
}

export interface Petition {
  id: string;
  title: string;
  description: string;
  demands: string[];
  creator: string;
  category: string;
  currentSignatures: number;
  targetSignatures: number;
  signaturesByState: Record<string, number>;
  createdAt: number;
  comments: Array<{
    id: string;
    author: string;
    state: string;
    comment: string;
    timestamp: number;
  }>;
}

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  source: string;
  sourceUrl?: string;
  factCheckBadge: 'Verified' | 'Developing' | 'Disputed';
  category: 'leak' | 'statement' | 'protest' | 'reform';
}

export interface ProtestSite {
  id: string;
  city: string;
  state: string;
  location: string;
  description: string;
  liveStatus: 'Active' | 'Planned' | 'Concluded';
  digitalSolidarityCount: number;
  updates: Array<{
    id: string;
    text: string;
    time: string;
  }>;
}

export interface CitizenReport {
  id: string;
  author: string;
  college: string;
  city: string;
  title: string;
  content: string;
  imageUrl?: string;
  timestamp: number;
  upvotes: number;
  isVerified: boolean;
}

export interface Poll {
  id: string;
  question: string;
  options: Array<{
    id: string;
    text: string;
    votes: number;
  }>;
  totalVotes: number;
  category: string;
  createdAt: number;
}

export interface SupportResource {
  id: string;
  title: string;
  description: string;
  category: 'Mental Health' | 'RTI Guide' | 'Legal Aid' | 'Protest Guide' | 'Hostel & Rent Guide' | 'Job Aspirant Guide';
  contactInfo?: string;
  link?: string;
  steps?: string[];
}

export interface Representative {
  pincode: string;
  mpName: string;
  constituency: string;
  state: string;
  email: string;
  phone?: string;
}

export interface ExamScandal {
  id: string;
  title: string;
  examName: string;
  year: number;
  boardName: string;
  affectedAspirants: number; // raw number
  state: string;
  severity: 'Critical' | 'Severe' | 'Medium';
  status: string;
  scamType: string;
  description: string;
  keyDetails: string[];
  investigatingAgency: string;
  outcome: string;
  verificationUrl?: string;
  verificationSource?: string;
}

export interface WhistleblowerReport {
  id: string;
  examName: string;
  year: number;
  location: string;
  state: string;
  description: string;
  proofType: string;
  timestamp: number;
  upvotes: number;
  status: 'Received' | 'Verifying' | 'Sent to Press';
}

