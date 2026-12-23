const pad = (n: number) => String(n).padStart(2, '0');

export const fmtTime = (ts: string | number) => {
  const d = new Date(Number(ts));
  const h = d.getHours() % 12 || 12;
  const ampm = d.getHours() >= 12 ? 'PM' : 'AM';
  return `${pad(h)}:${pad(d.getMinutes())}:${pad(d.getSeconds())} ${ampm}`;
};
