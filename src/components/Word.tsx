/** A huge word. The pipe scene draws it again in 3D, so the pipe can go behind it. */
export function Word({ children }: { children: string }) {
  return (
    <span className="word" data-word={children}>
      {children}
    </span>
  );
}
