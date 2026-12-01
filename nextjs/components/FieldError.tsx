export default function FieldError({ messages }: { messages?: string[] }) {
  if (!messages?.length) return null;
  return <p className="text-error text-sm mt-1">{messages[0]}</p>;
}
