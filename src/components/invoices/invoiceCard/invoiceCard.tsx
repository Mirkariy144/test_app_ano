import { Card, CardContent, Typography } from "@mui/material";

interface props {
  item: {
    amount: number;
    customerInn: string;
    customerName: string;
    examineeName: string;
    executorInn: string;
    executorName: string;
    id: number;
    purpose: string;
    qualification: string;
    type: string;
  };
}

export const InvoiceCard = ({ item }: props) => {
  return (
    <Card key={item.id} sx={{ margin: "5px auto" }}>
      <CardContent>
        <Typography sx={{ borderBottom: "1px solid black" }}>
          № {item.id}
        </Typography>
        <Typography sx={{ borderBottom: "1px solid black" }}>
          ФИО экзаменуемого: {item.examineeName}
        </Typography>
        <Typography sx={{ borderBottom: "1px solid black" }}>
          Квалификация: {item.qualification}
        </Typography>
        <Typography sx={{ borderBottom: "1px solid black" }}>
          Сумма: {item.amount} руб.
        </Typography>
        <Typography sx={{ borderBottom: "1px solid black" }}>
          Заказчик: {item.customerName}
        </Typography>
        <Typography sx={{ borderBottom: "1px solid black" }}>
          ИНН заказчика: {item.customerInn}
        </Typography>
        <Typography sx={{ borderBottom: "1px solid black" }}>
          Исполнитель: {item.executorName}
        </Typography>
        <Typography sx={{ borderBottom: "1px solid black" }}>
          ИНН исполнителя: {item.executorInn}
        </Typography>
        <Typography sx={{ borderBottom: "1px solid black" }}>
          Назначение платежа: {item.purpose}
        </Typography>
      </CardContent>
    </Card>
  );
};
