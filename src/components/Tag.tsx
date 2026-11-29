export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <li className="border border-fg px-2 py-0.5 font-mono text-xs">{children}</li>
  );
}
