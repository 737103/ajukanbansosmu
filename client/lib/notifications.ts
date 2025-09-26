export interface NotificationItem {
  id: string;
  nik: string;
  message: string;
  createdAt: string;
  read?: boolean;
}

const KEY = "ubs_notifications";

function read(): NotificationItem[] {
  const raw = localStorage.getItem(KEY);
  return raw ? (JSON.parse(raw) as NotificationItem[]) : [];
}
function write(items: NotificationItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
}
function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function addNotification(nik: string, message: string) {
  const items = read();
  items.unshift({
    id: uid(),
    nik,
    message,
    createdAt: new Date().toISOString(),
    read: false,
  });
  write(items);
}

export function listNotificationsByNik(nik: string): NotificationItem[] {
  return read().filter((n) => n.nik === nik);
}

export function markAllRead(nik: string) {
  const items = read().map((n) => (n.nik === nik ? { ...n, read: true } : n));
  write(items);
}
