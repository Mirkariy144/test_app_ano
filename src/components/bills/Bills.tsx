import { Card, CardContent, Pagination } from "@mui/material";
import { mockBills } from "../../mockData/mockData";
import { useState } from "react";
import { BillCard } from "./billCard/BillCard";

export const Bills = () => {
  const [bills] = useState(mockBills);
  const [pagesCount] = useState(bills.length / 10);
  const [pageNumber, setPageNumber] = useState(1);
  const paginationHandler = (
    _event: React.ChangeEvent<unknown>,
    page: number
  ) => {
    setPageNumber(page);
  };
  const billsMap = bills.map((item, index) => {
    if (pageNumber * 10 >= index + 1 && pageNumber * 10 < index + 1 + 10) {
      return <BillCard item={item} />;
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
        backgroundColor: "hsla(215, 75%, 55%, 0.56)",
      }}
    >
      <CardContent>{billsMap}</CardContent>
      <Pagination
        sx={{
          position: "sticky",
          display: "flex",
          justifyContent: "center",
          marginBottom: "15px",
        }}
        count={pagesCount}
        variant="outlined"
        shape="rounded"
        onChange={paginationHandler}
        color="secondary"
      />
    </Card>
  );
};
