import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function DaynamicTable(obj) {
  if (!obj || !obj.obj) {
    return <h3>No data passed to table</h3>;
  }

  const { actions, columns, data } = obj.obj;
  return (  
    <Table className="min-h-[100vh]  flex-1 rounded-xl bg-muted/50 md:min-h-min max-w-470 ">
      <TableHeader>
        <TableRow>
          {columns.map((col) => (
            <TableHead key={col}>{col}</TableHead>
          ))}

          <TableHead>ACTIONS</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {data.map((item) => (
          <TableRow key={item._id}>
            {columns.map((key) => (
              <TableCell key={key}>
                {typeof item[key] === "boolean" && (
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${
                      item[key]
                        ? "bg-muted text-foreground border border-border"
                        : "bg-muted/50 text-muted-foreground border border-border"
                    }`}
                  >
                    {item[key] ? "Archived" : "Not Archived"}
                  </span>
                )}
                {item[key]}
              </TableCell>
            ))}

            <TableCell>
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant="inline" />}>
                  Open
                </DropdownMenuTrigger>

                <DropdownMenuContent>
                  <DropdownMenuGroup>
                    {actions.map((action) => (
                      <DropdownMenuItem
                        key={action.name}
                        onClick={() => action.action(item)}
                      >
                        {action.name}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

