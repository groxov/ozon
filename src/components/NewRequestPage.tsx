import NewRequestForm from './NewRequestForm';

export default function NewRequestPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2vh' }}>
      <div>
        <h1 className="font-bold text-gray-900" style={{ fontSize: '2.5vw', lineHeight: '1.2' }}>Новая заявка</h1>
        <p className="text-gray-600" style={{ fontSize: '1.2vw', marginTop: '0.8vh' }}>Создание новой заявки на ремонт</p>
      </div>
      <NewRequestForm />
    </div>
  );
}
