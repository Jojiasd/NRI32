export interface ImageRecord {
  id: string;
  title: string;
  description: string;
  category: string;
  image_url: string;
  uploaded_by: string;
  created_at: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  department: string;
  designation: string;
  image_url: string;
  description?: string;
}

export interface PlacementStat {
  company: string;
  logo: string;
  highestPackage: string;
  averagePackage: string;
  placementPercentage: number;
}

export interface NoticeItem {
  id: string;
  title: string;
  description: string;
  date: string;
  file_url?: string;
  category: string;
}

export interface DepartmentItem {
  id: string;
  name: string;
  description: string;
  image_url: string;
  slug: string;
}