const allNotifications = [
  { id: 1, type: "Placement", title: "TCS Drive on July 5", message: "Register before June 30.", read: false, date: "2025-06-20" },
  { id: 2, type: "Result",    title: "Semester 6 Results Declared", message: "Check your portal.", read: true,  date: "2025-06-18" },
  { id: 3, type: "Event",     title: "Hackathon 2025", message: "Team registrations open.", read: false, date: "2025-06-15" },
  { id: 4, type: "Placement", title: "Infosys Internship", message: "Apply via placement cell.", read: true,  date: "2025-06-10" },
  { id: 5, type: "Event",     title: "Tech Talk: AI/ML", message: "Guest lecture on Friday.", read: false, date: "2025-06-08" },
  { id: 6, type: "Result",    title: "Internal Marks Updated", message: "Check your attendance.", read: true,  date: "2025-06-05" },
];

export async function fetchNotifications({ filter, page = 1, limit = 4 } = {}) {
  const filtered = filter && filter !== "All"
    ? allNotifications.filter((n) => n.type === filter)
    : allNotifications;
  const totalPages = Math.ceil(filtered.length / limit);
  const notifications = filtered.slice((page - 1) * limit, page * limit);
  return { notifications, total: filtered.length, totalPages };
}
