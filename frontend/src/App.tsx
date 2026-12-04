import { RouterProvider } from 'react-router';
import { ReportFormProvider } from './features/incident-report/state/ReportFormProvider';
import { router } from './router';

export function App() {
  return (
    <ReportFormProvider>
      <RouterProvider router={router} />
    </ReportFormProvider>
  );
}
