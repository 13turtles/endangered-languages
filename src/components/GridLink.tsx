import { AppLink } from './AppLink';
import { searchFromFilters, type FilterState } from '@/lib/filters';
import { pathFor } from '@/lib/routes';

interface GridLinkProps {
  filters: FilterState;
  onOpen: (filters: FilterState) => void;
  className?: string;
  label?: string;
  children: React.ReactNode;
}

/** A link to the grid with these filters. */
export function GridLink({ filters, onOpen, ...rest }: GridLinkProps) {
  return <AppLink href={pathFor('list', window.location.pathname) + searchFromFilters(filters)} onOpen={() => onOpen(filters)} {...rest} />;
}
