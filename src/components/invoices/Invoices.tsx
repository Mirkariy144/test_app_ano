import { Card, CardContent, Pagination } from "@mui/material";
import { mockInvoices } from "../../mockData/mockData";
import { useState } from "react";
import { InvoiceCard } from "./invoiceCard/invoiceCard";

export const Invoices = () => {
  const [invoices] = useState(mockInvoices);
  const [pagesCount] = useState(invoices.length / 10);
  const [pageNumber, setPageNumber] = useState(1);
  const paginationHandler = (
    _event: React.ChangeEvent<unknown>,
    page: number
  ) => {
    setPageNumber(page);
  };
  const invoicesMap = invoices.map((item, index) => {
    if (pageNumber * 10 >= index + 1 && pageNumber * 10 < index + 1 + 10) {
      return <InvoiceCard item={item} />;
    }
  });

  const width = window.innerWidth;
  return (
    <Card
      sx={{
        position: "relative",
        height: "100vh",
        overflow: "auto",
        width: (width - 315) / 2,
        flexGrow: 2,
        marginRight: "5px",
        backgroundColor: "hsla(215, 75%, 55%, 0.56)",
      }}
    >
      <CardContent>{invoicesMap}</CardContent>
      <Pagination
        sx={{ display: "flex", justifyContent: "center", marginBottom: "15px" }}
        count={pagesCount}
        variant="outlined"
        shape="rounded"
        onChange={paginationHandler}
        color="secondary"
      />
    </Card>
  );
};
