import { Stack } from "@mui/material";
import { FilterCards } from "./FilterCards";

export const FilterStacks = ({ item }: { item: string[] | number[] }) => {
  return (
    <Stack
      flexWrap={"wrap"}
      direction={"row"}
      sx={{ border: "1px solid grey", borderRadius: "5px", padding: "5px" }}
    >
      {item?.map((item) => {
        return <FilterCards filterValue={item} />;
      })}
    </Stack>
  );
};
