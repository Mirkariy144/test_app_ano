import {
  Card,
  CardActionArea,
  CardContent,
  Stack,
  Switch,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { FilterBills } from "./filterBills/FilterBills";
import { FilterInvoices } from "./filterInvoices/FilterInvoices";

export function Filter() {
  const [checked, setChecked] = useState(false);
  const checkHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.checked);
  };
  console.log(window);
  return (
    <Card
      sx={{
        width: 300,
        textAlign: "center",
        position: "sticky",
        height: "100vh",
        overflow: "auto",
        flexGrow: 1,
        marginRight: "5px",
      }}
    >
      <Typography>Фильтры</Typography>
      <CardActionArea>
        <Stack
          direction={"row"}
          spacing={1}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography>Счета</Typography>
          <Switch
            checked={checked}
            onChange={checkHandler}
            slotProps={{ input: { "aria-label": "controlled" } }}
          />
          <Typography>Платежи</Typography>
        </Stack>
      </CardActionArea>
      <CardContent>
        {checked ? <FilterInvoices /> : <FilterBills />}
      </CardContent>
    </Card>
  );
}
