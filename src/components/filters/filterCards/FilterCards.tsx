import { Card, CardContent, IconButton, Stack } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

export const FilterCards = ({
  filterValue,
}: {
  filterValue: string | number;
}) => {
  return (
    <Card sx={{ margin: "2px", padding: "1px" }}>
      <Stack direction={"row"}>
        <CardContent sx={{ padding: "0" }}>{filterValue}</CardContent>
        <IconButton aria-label="delete" color="error" sx={{ padding: "0" }}>
          <DeleteIcon />
        </IconButton>
      </Stack>
    </Card>
  );
};
