// Renders Drive text as-is, keeping line breaks. Text is plain (no HTML), so it is safe to show directly.
export default function MathText({ text, as: Tag = 'span', className }) {
  if (text === null || text === undefined) return null
  const parts = String(text).split('\n')
  return (
    <Tag className={className ? `math-text ${className}` : 'math-text'}>
      {parts.map((p, i) => (
        <span key={i}>
          {i > 0 && <br />}
          {p}
        </span>
      ))}
    </Tag>
  )
}
