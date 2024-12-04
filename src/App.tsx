import LocaleProvider from './components/LocaleProvider';
import { FCWithChildren } from './types';

const App: FCWithChildren = ({ children }) => {
  return <LocaleProvider>{children}</LocaleProvider>;
};

export default App;
