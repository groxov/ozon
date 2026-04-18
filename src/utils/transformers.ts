import { RepairRequest, ApiRequestItem } from '../types';

// Тип для данных из API бекенда
interface ApiRepairRequest {
  id: string;
  client_name: string;
  client_phone: string;
  client_email?: string;
  device_type: string;
  device_model: string;
  serial_number?: string;
  problem: string;
  status: string;
  priority: string;
  created_at: string;
  updated_at: string;
  assigned_to?: string;
  estimated_cost?: number;
  actual_cost?: number;
  notes?: string;
  completed_at?: string;
}

export function transformApiRequestToRepairRequest(item: ApiRequestItem | ApiRepairRequest): RepairRequest {
  // Проверяем, какой формат данных (старый API или новый бекенд)
  const isNewFormat = 'client_name' in item;
  
  if (isNewFormat) {
    const newItem = item as ApiRepairRequest;
    return {
      id: newItem.id,
      clientName: newItem.client_name,
      clientPhone: newItem.client_phone,
      clientEmail: newItem.client_email || '',
      deviceType: newItem.device_type,
      deviceModel: newItem.device_model,
      serialNumber: newItem.serial_number || '',
      problem: newItem.problem,
      status: newItem.status as any || 'new',
      priority: newItem.priority as any || 'medium',
      createdAt: new Date(newItem.created_at),
      assignedTo: newItem.assigned_to || '',
      estimatedCost: newItem.estimated_cost || 0,
      notes: newItem.notes || '',
    };
  } else {
    const oldItem = item as ApiRequestItem;
    return {
      id: oldItem.id,
      clientName: oldItem.clientName,
      clientPhone: oldItem.clientPhone,
      clientEmail: oldItem.clientEmail || '',
      deviceType: oldItem.deviceType,
      deviceModel: oldItem.deviceModel,
      serialNumber: oldItem.serialNumber || '',
      problem: oldItem.description,
      status: oldItem.status || 'new',
      priority: oldItem.priority || 'medium',
      createdAt: new Date(oldItem.createdAt),
      assignedTo: oldItem.assignedTo || '',
      estimatedCost: oldItem.estimatedCost || 0,
      notes: oldItem.notes || '',
    };
  }
}

export function transformApiRequestsToRepairRequests(items: ApiRequestItem[]): RepairRequest[] {
  return items.map(transformApiRequestToRepairRequest);
}


