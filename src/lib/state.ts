import { VoicePost, Petition, TimelineEvent, ProtestSite, CitizenReport, Poll, SupportResource, Representative, ExamScandal, WhistleblowerReport } from '../types';
import { 
  INITIAL_VOICE_POSTS, 
  INITIAL_PETITIONS, 
  INITIAL_TIMELINE_EVENTS, 
  INITIAL_PROTEST_SITES, 
  INITIAL_CITIZEN_REPORTS, 
  INITIAL_POLLS, 
  SUPPORT_RESOURCES,
  REPRESENTATIVES_DB,
  INITIAL_SCANDALS,
  INITIAL_WHISTLEBLOWER_REPORTS
} from '../initialData';

// Local storage keys
const KEYS = {
  VOICE_POSTS: 'yuvaswar_voice_posts',
  PETITIONS: 'yuvaswar_petitions',
  TIMELINE: 'yuvaswar_timeline',
  PROTESTS: 'yuvaswar_protests',
  CITIZEN_REPORTS: 'yuvaswar_citizen_reports',
  POLLS: 'yuvaswar_polls',
  VOTED_POLLS: 'yuvaswar_voted_polls',
  SIGNED_PETITIONS: 'yuvaswar_signed_petitions',
  LETTERS_SENT_BY_PIN: 'yuvaswar_letters_sent_by_pin',
  SOLIDARITY_CLICKS: 'yuvaswar_solidarity_clicks',
  SCANDALS: 'yuvaswar_scandals',
  WHISTLEBLOWER_REPORTS: 'yuvaswar_whistleblower_reports'
};

// Initialize DB in localStorage if empty
export function initLocalStorageDB() {
  if (!localStorage.getItem(KEYS.VOICE_POSTS)) {
    localStorage.setItem(KEYS.VOICE_POSTS, JSON.stringify(INITIAL_VOICE_POSTS));
  }
  const storedPetitions = localStorage.getItem(KEYS.PETITIONS);
  if (!storedPetitions || !storedPetitions.includes('Fee Disputes')) {
    localStorage.setItem(KEYS.PETITIONS, JSON.stringify(INITIAL_PETITIONS));
  }
  if (!localStorage.getItem(KEYS.TIMELINE)) {
    localStorage.setItem(KEYS.TIMELINE, JSON.stringify(INITIAL_TIMELINE_EVENTS));
  }
  if (!localStorage.getItem(KEYS.PROTESTS)) {
    localStorage.setItem(KEYS.PROTESTS, JSON.stringify(INITIAL_PROTEST_SITES));
  }
  if (!localStorage.getItem(KEYS.CITIZEN_REPORTS)) {
    localStorage.setItem(KEYS.CITIZEN_REPORTS, JSON.stringify(INITIAL_CITIZEN_REPORTS));
  }
  if (!localStorage.getItem(KEYS.POLLS)) {
    localStorage.setItem(KEYS.POLLS, JSON.stringify(INITIAL_POLLS));
  }
  if (!localStorage.getItem(KEYS.VOTED_POLLS)) {
    localStorage.setItem(KEYS.VOTED_POLLS, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.SIGNED_PETITIONS)) {
    localStorage.setItem(KEYS.SIGNED_PETITIONS, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.LETTERS_SENT_BY_PIN)) {
    localStorage.setItem(KEYS.LETTERS_SENT_BY_PIN, JSON.stringify({}));
  }
  if (!localStorage.getItem(KEYS.SOLIDARITY_CLICKS)) {
    localStorage.setItem(KEYS.SOLIDARITY_CLICKS, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.SCANDALS)) {
    localStorage.setItem(KEYS.SCANDALS, JSON.stringify(INITIAL_SCANDALS));
  }
  if (!localStorage.getItem(KEYS.WHISTLEBLOWER_REPORTS)) {
    localStorage.setItem(KEYS.WHISTLEBLOWER_REPORTS, JSON.stringify(INITIAL_WHISTLEBLOWER_REPORTS));
  }
}

// Getters and setters
export function getVoicePosts(): VoicePost[] {
  initLocalStorageDB();
  return JSON.parse(localStorage.getItem(KEYS.VOICE_POSTS) || '[]');
}

export function saveVoicePosts(posts: VoicePost[]) {
  localStorage.setItem(KEYS.VOICE_POSTS, JSON.stringify(posts));
}

export function getPetitions(): Petition[] {
  initLocalStorageDB();
  return JSON.parse(localStorage.getItem(KEYS.PETITIONS) || '[]');
}

export function savePetitions(petitions: Petition[]) {
  localStorage.setItem(KEYS.PETITIONS, JSON.stringify(petitions));
}

export function getTimelineEvents(): TimelineEvent[] {
  initLocalStorageDB();
  return JSON.parse(localStorage.getItem(KEYS.TIMELINE) || '[]');
}

export function getProtestSites(): ProtestSite[] {
  initLocalStorageDB();
  return JSON.parse(localStorage.getItem(KEYS.PROTESTS) || '[]');
}

export function saveProtestSites(sites: ProtestSite[]) {
  localStorage.setItem(KEYS.PROTESTS, JSON.stringify(sites));
}

export function getCitizenReports(): CitizenReport[] {
  initLocalStorageDB();
  return JSON.parse(localStorage.getItem(KEYS.CITIZEN_REPORTS) || '[]');
}

export function saveCitizenReports(reports: CitizenReport[]) {
  localStorage.setItem(KEYS.CITIZEN_REPORTS, JSON.stringify(reports));
}

export function getPolls(): Poll[] {
  initLocalStorageDB();
  return JSON.parse(localStorage.getItem(KEYS.POLLS) || '[]');
}

export function savePolls(polls: Poll[]) {
  localStorage.setItem(KEYS.POLLS, JSON.stringify(polls));
}

export function getVotedPolls(): string[] {
  initLocalStorageDB();
  return JSON.parse(localStorage.getItem(KEYS.VOTED_POLLS) || '[]');
}

export function addVotedPoll(pollId: string) {
  const voted = getVotedPolls();
  if (!voted.includes(pollId)) {
    voted.push(pollId);
    localStorage.setItem(KEYS.VOTED_POLLS, JSON.stringify(voted));
  }
}

export function getSignedPetitions(): string[] {
  initLocalStorageDB();
  return JSON.parse(localStorage.getItem(KEYS.SIGNED_PETITIONS) || '[]');
}

export function addSignedPetition(petitionId: string) {
  const signed = getSignedPetitions();
  if (!signed.includes(petitionId)) {
    signed.push(petitionId);
    localStorage.setItem(KEYS.SIGNED_PETITIONS, JSON.stringify(signed));
  }
}

export function getLettersSentByPin(): Record<string, number> {
  initLocalStorageDB();
  return JSON.parse(localStorage.getItem(KEYS.LETTERS_SENT_BY_PIN) || '{}');
}

export function incrementLettersSent(pincode: string) {
  const letters = getLettersSentByPin();
  letters[pincode] = (letters[pincode] || 0) + 1;
  localStorage.setItem(KEYS.LETTERS_SENT_BY_PIN, JSON.stringify(letters));
}

export function getSolidarityClicks(): string[] {
  initLocalStorageDB();
  return JSON.parse(localStorage.getItem(KEYS.SOLIDARITY_CLICKS) || '[]');
}

export function registerSolidarityClick(siteId: string): boolean {
  const clicks = getSolidarityClicks();
  if (!clicks.includes(siteId)) {
    clicks.push(siteId);
    localStorage.setItem(KEYS.SOLIDARITY_CLICKS, JSON.stringify(clicks));
    return true;
  }
  return false;
}

export function getScandals(): ExamScandal[] {
  initLocalStorageDB();
  return JSON.parse(localStorage.getItem(KEYS.SCANDALS) || '[]');
}

export function saveScandals(scandals: ExamScandal[]) {
  localStorage.setItem(KEYS.SCANDALS, JSON.stringify(scandals));
}

export function getWhistleblowerReports(): WhistleblowerReport[] {
  initLocalStorageDB();
  return JSON.parse(localStorage.getItem(KEYS.WHISTLEBLOWER_REPORTS) || '[]');
}

export function saveWhistleblowerReports(reports: WhistleblowerReport[]) {
  localStorage.setItem(KEYS.WHISTLEBLOWER_REPORTS, JSON.stringify(reports));
}
