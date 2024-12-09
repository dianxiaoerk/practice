import { useRouteFunc } from '@/routes';
import { Button } from '@antd';
import { FC } from 'react';
import { renderContent } from './config';

const TestId: FC = () => {
  const { goBack } = useRouteFunc();

  return (
    <div>
      sjfdfhdsffdsfgufgsdfyugfsyufgsdufsufigfsdu<Button onClick={() => goBack()}>回退</Button>
      {renderContent()}
    </div>
  );
};

export default TestId;
