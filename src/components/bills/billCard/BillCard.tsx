import { Card, CardContent, Typography } from "@mui/material";

interface props {
  item: {
    accountantComment: string;
    amount: number;
    createdAt: string;
    customerInn: string;
    customerName: string;
    examineeName: string;
    executorInn: string;
    executorName: string;
    id: number;
    paymentComment: string;
    type: string;
  };
}

export const BillCard = ({ item }: props) => {
  return (
    <Card key={item.id} sx={{ margin: "5px auto" }}>
      <CardContent>
        <Typography sx={{ borderBottom: "1px solid black" }}>
          № {item.id}
        </Typography>
        <Typography sx={{ borderBottom: "1px solid black" }}>
          Дата создания: {item.createdAt}
        </Typography>
        <Typography sx={{ borderBottom: "1px solid black" }}>
          Тип: {item.type}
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
          ФИО экзаменуемого: {item.examineeName}
        </Typography>
        <Typography sx={{ borderBottom: "1px solid black" }}>
          Комментарий платежа: {item.paymentComment}
        </Typography>
        <Typography>
          Комментарий бухгалтера: {item.accountantComment}
        </Typography>
      </CardContent>
    </Card>
  );
};
