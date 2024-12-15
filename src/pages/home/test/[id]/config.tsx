// import { formatMessage } from '@/utils/i18n';

import { useIntl } from 'react-intl';

const useHooks = () => {
  const { formatMessage } = useIntl();
  return { formatMessage };
};

export const Content = () => {
  const { formatMessage } = useHooks();
  return formatMessage(
    { id: 'WAITING_SEND_JUDGE' },
    {
      value: <span>hehehe</span>,
    },
  );
};
