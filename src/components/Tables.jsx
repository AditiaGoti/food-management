import * as React from "react";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import { Delete, EditDocument } from "@mui/icons-material";
import { Link } from "react-router-dom";

export default function Tables({ columns, rows, url }) {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  return (
    <Paper sx={{ width: "100%", overflow: "hidden" }}>
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={"justify"}
                  style={{
                    minWidth: column.minWidth,
                    fontWeight: 900,
                    color: "white",
                    background:
                      "linear-gradient(180deg, #3b5bdb 0%, #2f4ac0 100%)",
                    fontSize: 15,
                  }}
                >
                  {column.label}
                </TableCell>
              ))}
              <TableCell
                style={{
                  color: "white",
                  fontWeight: 900,
                  background:
                    "linear-gradient(180deg, #3b5bdb 0%, #2f4ac0 100%)",
                  fontSize: 15,
                }}
              >
                Action
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row) => {
                return (
                  <TableRow hover role="checkbox" tabIndex={-1} key={row.id}>
                    {columns.map((column) => {
                      const value = row[column.id];
                      return (
                        <TableCell key={column.id} align={"justify"}>
                          {column.format && typeof value === "number"
                            ? column.format(value)
                            : value}
                        </TableCell>
                      );
                    })}
                    <TableCell>
                      <div className="flex flex-row gap-3">
                        <Link to={`${url}/${row.id}`}>
                          <EditDocument
                            sx={{ width: 20, height: 20, color: "blue" }}
                          />
                        </Link>
                        <Delete sx={{ width: 20, height: 20, color: "red" }} />
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[10, 25, 100]}
        component="div"
        count={rows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
}
