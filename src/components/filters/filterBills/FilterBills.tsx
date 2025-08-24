import { Stack, Typography } from "@mui/material";
import { data } from "../filterData";
import { billData } from "../filterInvoices/fakeData";
import { useState } from "react";
import { FilterStacks } from "../filterCards/FilterStacks";

export const FilterBills = () => {
  const [filters] = useState(billData);
  return (
    <Stack direction={"column"}>
      <Typography>{data.bills.number}</Typography>
      <FilterStacks item={filters.number} />
      <Typography>{data.bills.date}</Typography>
      <FilterStacks item={filters.date} />
      <Typography>{data.bills.type}</Typography>
      <FilterStacks item={filters.type} />
      <Typography>{data.bills.sum}</Typography>
      <Typography>{data.bills.cvalification}</Typography>
      <Typography>{data.bills.customer}</Typography>
      <Typography>{data.bills.customerINN}</Typography>
      <FilterStacks item={filters.customerINN} />
      <Typography>{data.bills.contractor}</Typography>
      <FilterStacks item={filters.contractor} />
      <Typography>{data.bills.contractorINN}</Typography>
      <FilterStacks item={filters.contractorINN} />
      <Typography>{data.bills.paymentPurpose}</Typography>
      <FilterStacks item={filters.paymentPurpose} />
    </Stack>
  );
};
