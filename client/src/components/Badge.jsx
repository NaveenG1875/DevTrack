const slug = (text) => text.toLowerCase().replace(/\s+/g, '-');

export default function Badge({ kind, value }) {
  return <span className={`badge badge-${kind}-${slug(value)}`}>{value}</span>;
}
