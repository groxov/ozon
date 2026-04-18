import RequestsList from './RequestsList';
import { RepairRequest } from '../types';

interface RequestsPageProps {
  onViewRequest: (request: RepairRequest) => void;
}

export default function RequestsPage({ onViewRequest }: RequestsPageProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2vh' }}>
      <div style={{ marginBottom: '1.5vh' }}>
        <h1 className="font-bold text-gray-900" style={{ fontSize: '2.5vw', lineHeight: '1.2' }}>
          Все заявки
        </h1>
        <p className="text-gray-500" style={{ fontSize: '1.2vw', marginTop: '0.8vh' }}>
          Полный список заявок на ремонт
        </p>
      </div>
      <RequestsList onViewRequest={onViewRequest} />
    </div>
  );
}
