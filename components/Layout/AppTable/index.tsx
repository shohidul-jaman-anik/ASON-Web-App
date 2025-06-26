import {
  CircularProgress,
  Pagination,
  PaginationProps,
  Table,
  TableBody,
  TableCell,
  TableCellProps,
  TableColumn,
  TableHeader,
  TableRow,
} from "@nextui-org/react";
import { ReactNode, FC } from "react";

interface DataModel {
  headings: ReactNode[];
  row: ReactNode[][];
  props?: TableCellProps[];
  loading?: boolean;
  colSpan?: number[];
  paginationProps?: PaginationProps;
}

export const AppTable: FC<DataModel> = ({
  headings,
  row,
  loading,
  props = [],
  colSpan = [],
  paginationProps,
}) => {
  return (
    <>
      <Table
        bottomContent={
          paginationProps ? (
            <div className="flex w-full justify-end sticky left-0">
              <Pagination
                variant="bordered"
                size="sm"
                initialPage={1}
                {...paginationProps}
              />
            </div>
          ) : undefined
        }
      >
        <TableHeader columns={headings}>
          {headings.map((e, key) => (
            <TableColumn
              colSpan={colSpan[key]}
              className="text-sm font-semibold"
              key={key}
            >
              {e}
            </TableColumn>
          ))}
        </TableHeader>
        <TableBody items={row}>
          {row.map((innerRow, index) => (
            <TableRow key={index} className="hover:bg-foreground-50">
              {innerRow.map((e, key) => {
                return (
                  <TableCell
                    className="text-sm"
                    colSpan={colSpan[key]}
                    key={key}
                    {...props[key]}
                  >
                    {e}
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {loading ? (
        <div className="w-full flex items-center justify-center h-64">
          <CircularProgress label="Loading Date..." />
        </div>
      ) : (
        <></>
      )}
    </>
  );
};