import { Stack, Typography } from "@mui/material";
import { data } from "../filterData";
import { invoiceData } from "./fakeData";
import { useState } from "react";
import { FilterStacks } from "../filterCards/FilterStacks";

export const FilterInvoices = () => {
  const [filters] = useState(invoiceData);
  return (
    <Stack direction={"column"}>
      <Typography>{data.invoices.number}</Typography>
      <FilterStacks item={filters.number} />
      <Typography>{data.invoices.date}</Typography>
      <FilterStacks item={filters.date} />
      <Typography>{data.invoices.type}</Typography>
      <Typography>{data.invoices.sum}</Typography>
      <Typography>{data.invoices.customer}</Typography>
      <FilterStacks item={filters.customer} />
      <Typography>{data.invoices.customerINN}</Typography>
      <FilterStacks item={filters.customerINN} />
      <Typography>{data.invoices.contractor}</Typography>
      <FilterStacks item={filters.contractor} />
      <Typography>{data.invoices.contractorINN}</Typography>
      <FilterStacks item={filters.contractorINN} />
      <Typography>{data.invoices.FIOcustomer}</Typography>
      <FilterStacks item={filters.FIOcustomer} />
      <Typography>{data.invoices.comment}</Typography>
      <Typography>{data.invoices.commentBuh}</Typography>
    </Stack>
  );
};
