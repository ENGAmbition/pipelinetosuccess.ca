import { Nav } from "./Nav";
import { PipeHeader } from "./PipeHeader";

/** The blue part at the top of every page but the home page. */
export function PageHeader({ title }: { title: string }) {
  return (
    <header className="page-header royal">
      <PipeHeader />
      <Nav />
      <h1>{title}</h1>
    </header>
  );
}
