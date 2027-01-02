import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@shared/ui/table';

export function TableDemo() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Этап</TableHead>
          <TableHead>Бюджет</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Монтаж</TableCell>
          <TableCell>34 000 ₽</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}
