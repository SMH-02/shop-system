export function queryList(list, { search = "", direction = "all", sort = "newest", page = 1, pageSize = 5 }) {
  const filtered = list
    .filter((t) => t.note.includes(search.trim()))
    .filter((t) => direction === "all" || t.direction === direction)
    .sort((a, b) => (sort === "amount" ? b.amount - a.amount : b.id - a.id));

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, pages);
  const items = filtered.slice((current - 1) * pageSize, current * pageSize);

  return { items, pages, current };
}