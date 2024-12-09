import { useRouteFunc } from '@/routes';
import { Button } from '@antd';
import { FC } from 'react';

const TestId: FC = () => {
  const { goBack } = useRouteFunc();

  return (
    <div>
      sjfdfhdsffdsfgufgsdfyugfsyufgsdufsufigfsdu<Button onClick={() => goBack()}>回退</Button>
    </div>
  );
};

export default TestId;
