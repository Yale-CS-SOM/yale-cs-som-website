// People involved in the SOM–CS initiatives. Titles are copied from the official Yale profile pages;
// re-check them when you update `lastChecked` in site.ts.

export interface Person {
  name: string;
  title: string; // official title, as on the profile page
  school: "Yale SOM" | "Computer Science";
  roles: string[]; // roles on this site's programs; strings containing TODO are highlighted
  profile: { label: string; url: string };
}

export const people: Person[] = [
  {
    name: "Kyle Jensen",
    title:
      "Associate Dean, Shanna and Eric Bass ’05 Director of Entrepreneurial Programs, and Professor in the Practice of Entrepreneurship",
    school: "Yale SOM",
    roles: [
      "Program Director, Master’s in Technology Management",
      "Teaches MGT 656 Management of Software Development and MGT 858 Database Systems",
      "TODO: role in the senior projects initiative, if any",
    ],
    profile: { label: "Yale SOM profile", url: "https://som.yale.edu/faculty-research/faculty-directory/kyle-jensen" },
  },
  {
    name: "Timos Antonopoulos",
    title: "Research Scientist and Lecturer of Computer Science",
    school: "Computer Science",
    roles: ["TODO: role in the SOM–CS initiatives (e.g. senior projects contact)"],
    profile: {
      label: "Yale Engineering profile",
      url: "https://engineering.yale.edu/research-and-faculty/faculty-directory/timos-antonopoulos",
    },
  },
];

export const peopleSources = [
  { label: "Kyle Jensen, Yale SOM faculty directory", url: people[0].profile.url },
  {
    label: "Master’s in Technology Management, Contact",
    url: "https://som.yale.edu/programs/masters-technology-management/contact",
  },
  { label: "Timos Antonopoulos, Yale Engineering faculty directory", url: people[1].profile.url },
];
