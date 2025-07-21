export interface GalleryItem {
  id?: string;
  title: string;
  description: string;
  type: 'image' | 'video';
  url: string;
  createdAt?: Date;

}