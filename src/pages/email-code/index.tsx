import EmailCode from './components/EmailCode';
import { EmailCodeProvider } from './components/EmailCode/EmailCodeProvider';

const EmailCodePage = () => {
  return (
    <EmailCodeProvider>
      <EmailCode />
    </EmailCodeProvider>
  );
};

export default EmailCodePage;
