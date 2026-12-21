// Courses for students at the intersection of management and computer science.
// Only list courses found on an official page, and record where in `listedIn`.
// Course offerings, instructors and enrollment rules change every term — the page tells students
// to check Yale Course Search before planning around a course.

export type CourseArea = "Technology" | "Data & Analytics" | "Product & Strategy" | "Entrepreneurship" | "Innovation";

export interface Course {
  code: string;
  title: string;
  school: "SOM" | "CS";
  area: CourseArea;
  listedIn: ListingKey[];
}

export type ListingKey = "mmsTm" | "techClub";

export const listings: Record<ListingKey, { label: string; url: string }> = {
  mmsTm: {
    label: "Master's in Technology Management pre-approved electives",
    url: "https://som.yale.edu/programs/masters-technology-management/curriculum",
  },
  techClub: {
    label: "SOM Technology Club recommended electives",
    url: "https://groups.som.yale.edu/tech/experience/",
  },
};

export const courses: Course[] = [
  // Technology
  { code: "MGT 656", title: "Management of Software Development", school: "SOM", area: "Technology", listedIn: ["mmsTm", "techClub"] },
  { code: "MGT 660", title: "Advanced Management of Software Development", school: "SOM", area: "Technology", listedIn: ["techClub"] },
  { code: "MGT 858", title: "Database Systems", school: "SOM", area: "Technology", listedIn: ["mmsTm"] },
  { code: "MGT 857", title: "Digital Strategy", school: "SOM", area: "Technology", listedIn: ["mmsTm", "techClub"] },
  { code: "MGT 853", title: "AI Strategy & Marketing", school: "SOM", area: "Technology", listedIn: ["mmsTm"] },
  { code: "MGT 960", title: "Economic Analysis of High-Tech Industries", school: "SOM", area: "Technology", listedIn: ["mmsTm"] },

  // Data & analytics
  { code: "MGT 556", title: "Big Data and Customer Analytics", school: "SOM", area: "Data & Analytics", listedIn: ["mmsTm", "techClub"] },
  { code: "MGT 819", title: "Big Data", school: "SOM", area: "Data & Analytics", listedIn: ["mmsTm"] },
  { code: "MGT 809", title: "Advanced Business Analytics", school: "SOM", area: "Data & Analytics", listedIn: ["mmsTm"] },
  { code: "MGT 575", title: "Social Media Analytics", school: "SOM", area: "Data & Analytics", listedIn: ["mmsTm"] },

  // Product & strategy
  { code: "MGT 561", title: "Product Management", school: "SOM", area: "Product & Strategy", listedIn: ["mmsTm", "techClub"] },
  { code: "MGT 525", title: "Competitive Strategy", school: "SOM", area: "Product & Strategy", listedIn: ["techClub"] },

  // Entrepreneurship
  { code: "MGT 665", title: "Principles of Entrepreneurship", school: "SOM", area: "Entrepreneurship", listedIn: ["mmsTm"] },
  { code: "MGT 645", title: "Start-up Founder Studies", school: "SOM", area: "Entrepreneurship", listedIn: ["mmsTm"] },
  { code: "MGT 646", title: "Startup Founder Practicum", school: "SOM", area: "Entrepreneurship", listedIn: ["mmsTm"] },
  { code: "MGT 897", title: "Entrepreneurial Finance", school: "SOM", area: "Entrepreneurship", listedIn: ["mmsTm"] },

  // Innovation
  { code: "MGT 693", title: "Intellectual Property", school: "SOM", area: "Innovation", listedIn: ["mmsTm"] },
  { code: "MGT 828", title: "Creativity & Innovation", school: "SOM", area: "Innovation", listedIn: ["mmsTm"] },
];

export const areas: CourseArea[] = ["Technology", "Data & Analytics", "Product & Strategy", "Entrepreneurship", "Innovation"];
