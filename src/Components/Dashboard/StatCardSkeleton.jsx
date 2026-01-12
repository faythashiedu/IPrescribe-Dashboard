import { Card, CardContent, Skeleton } from "@mui/material";

const StatCardSkeleton = () => {
  return (
    <Card elevation={0} sx={{ borderRadius: 2 }}>
      <CardContent>
        <Skeleton width="100%" />
        <Skeleton height={40} />
        <Skeleton width="100%" />
      </CardContent>
    </Card>
  );
};

export default StatCardSkeleton;
