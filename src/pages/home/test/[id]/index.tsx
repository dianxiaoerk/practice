import { useRouteFunc } from '@/routes';
import { Button, DatePicker, Space } from '@antd';

import { FC } from 'react';
import { useIntl } from 'react-intl';

const TestId: FC = () => {
  const { goBack } = useRouteFunc();
  const { formatMessage } = useIntl();
  const { RangePicker } = DatePicker;
  return (
    <div
      onClick={() => {
        // const message = getContent();
      }}
    >
      sjfdfhdsffdsfgufgsdfyugfsyufgsdufsufigfsdu<Button onClick={() => goBack()}>回退</Button>
      <RangePicker showTime />
      <Space>{formatMessage({ id: 'WECHAT_TEMPLATE_TIPS' }, { text: <div>4354453</div> })}</Space>
    </div>
  );
};

export default TestId;
