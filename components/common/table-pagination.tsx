import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  buildSearchHref,
  getTotalPages,
  type DataFilters,
} from "@/lib/search-params";

type TablePaginationProps = {
  basePath: string;
  filters: DataFilters;
  total: number;
};

export function TablePagination({
  basePath,
  filters,
  total,
}: TablePaginationProps) {
  const { page, limit } = filters;
  const totalPages = getTotalPages(total, limit);
  const from = total === 0 ? 0 : (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);
  const prevPage = page > 1 ? page - 1 : null;
  const nextPage = page < totalPages ? page + 1 : null;

  return (
    <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-muted-foreground">
        Showing {from}–{to} of {total}
      </p>

      <div className="flex items-center gap-2">
        {prevPage ? (
          <Button variant="outline" size="sm" asChild>
            <Link href={buildSearchHref(basePath, filters, prevPage)}>
              <ChevronLeft className="size-4" />
              Previous
            </Link>
          </Button>
        ) : (
          <Button variant="outline" size="sm" disabled>
            <ChevronLeft className="size-4" />
            Previous
          </Button>
        )}

        <span className="px-2 text-sm text-muted-foreground">
          Page {page} of {totalPages}
        </span>

        {nextPage ? (
          <Button variant="outline" size="sm" asChild>
            <Link href={buildSearchHref(basePath, filters, nextPage)}>
              Next
              <ChevronRight className="size-4" />
            </Link>
          </Button>
        ) : (
          <Button variant="outline" size="sm" disabled>
            Next
            <ChevronRight className="size-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
