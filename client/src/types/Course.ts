export interface Course {
  id?: string; // Firestore doc ID
  name: string;
  mode: string;
  duration: string;
  description: string;
  imageUrl: string;
}
