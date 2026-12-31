export const transitions = {
  received: ["inspecting"],
  received: ["inspecting"],
  inspecting: ["waiting_approval", "repairing"],
  waiting_approval: ["repairing"],
  repairing: ["waiting_approval", "ready"],
  ready: ["delivered"],
  delivered: [],
};

export function changeStatus(repair, newStatus, user) {
  if (!["admin", "staff"].includes(user.role)) throw new Error("غير مصرح");
  if (!transitions[repair.status].includes(newStatus)) {
    throw new Error("انتقال غير مسموح");
  }
  return { ...repair, status: newStatus };
}