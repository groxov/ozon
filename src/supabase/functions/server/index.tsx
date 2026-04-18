import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import * as kv from './kv_store.tsx';

const app = new Hono();

// CORS setup - открытые заголовки
app.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}));

// Logger
app.use('*', logger(console.log));

// Health check
app.get('/make-server-0c976705/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ==================== REQUESTS API ====================

// Get all requests
app.get('/make-server-0c976705/requests', async (c) => {
  try {
    const requests = await kv.getByPrefix('request:');
    return c.json({ success: true, data: requests });
  } catch (error) {
    console.log('Error fetching requests:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Create new request
app.post('/make-server-0c976705/requests', async (c) => {
  try {
    const body = await c.req.json();
    const requestId = `REQ-${Date.now()}`;
    
    const newRequest = {
      id: requestId,
      ...body,
      status: 'new',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await kv.set(`request:${requestId}`, newRequest);
    
    console.log(`Created new request: ${requestId}`);
    return c.json({ success: true, data: newRequest }, 201);
  } catch (error) {
    console.log('Error creating request:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get request by ID
app.get('/make-server-0c976705/requests/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const request = await kv.get(`request:${id}`);
    
    if (!request) {
      return c.json({ success: false, error: 'Request not found' }, 404);
    }
    
    return c.json({ success: true, data: request });
  } catch (error) {
    console.log('Error fetching request:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Update request
app.put('/make-server-0c976705/requests/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const body = await c.req.json();
    
    const existingRequest = await kv.get(`request:${id}`);
    if (!existingRequest) {
      return c.json({ success: false, error: 'Request not found' }, 404);
    }
    
    const updatedRequest = {
      ...existingRequest,
      ...body,
      updatedAt: new Date().toISOString(),
    };
    
    await kv.set(`request:${id}`, updatedRequest);
    
    console.log(`Updated request: ${id}`);
    return c.json({ success: true, data: updatedRequest });
  } catch (error) {
    console.log('Error updating request:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Delete request
app.delete('/make-server-0c976705/requests/:id', async (c) => {
  try {
    const id = c.req.param('id');
    await kv.del(`request:${id}`);
    
    console.log(`Deleted request: ${id}`);
    return c.json({ success: true });
  } catch (error) {
    console.log('Error deleting request:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ==================== CLIENTS API ====================

// Get all clients
app.get('/make-server-0c976705/clients', async (c) => {
  try {
    const clients = await kv.getByPrefix('client:');
    return c.json({ success: true, data: clients });
  } catch (error) {
    console.log('Error fetching clients:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Create new client
app.post('/make-server-0c976705/clients', async (c) => {
  try {
    const body = await c.req.json();
    const clientId = `CLIENT-${Date.now()}`;
    
    const newClient = {
      id: clientId,
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await kv.set(`client:${clientId}`, newClient);
    
    console.log(`Created new client: ${clientId}`);
    return c.json({ success: true, data: newClient }, 201);
  } catch (error) {
    console.log('Error creating client:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Update client
app.put('/make-server-0c976705/clients/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const body = await c.req.json();
    
    const existingClient = await kv.get(`client:${id}`);
    if (!existingClient) {
      return c.json({ success: false, error: 'Client not found' }, 404);
    }
    
    const updatedClient = {
      ...existingClient,
      ...body,
      updatedAt: new Date().toISOString(),
    };
    
    await kv.set(`client:${id}`, updatedClient);
    
    console.log(`Updated client: ${id}`);
    return c.json({ success: true, data: updatedClient });
  } catch (error) {
    console.log('Error updating client:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Delete client
app.delete('/make-server-0c976705/clients/:id', async (c) => {
  try {
    const id = c.req.param('id');
    await kv.del(`client:${id}`);
    
    console.log(`Deleted client: ${id}`);
    return c.json({ success: true });
  } catch (error) {
    console.log('Error deleting client:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ==================== EMPLOYEES API ====================

// Get all employees
app.get('/make-server-0c976705/employees', async (c) => {
  try {
    const employees = await kv.getByPrefix('employee:');
    return c.json({ success: true, data: employees });
  } catch (error) {
    console.log('Error fetching employees:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Create new employee
app.post('/make-server-0c976705/employees', async (c) => {
  try {
    const body = await c.req.json();
    const employeeId = `EMP-${Date.now()}`;
    
    const newEmployee = {
      id: employeeId,
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await kv.set(`employee:${employeeId}`, newEmployee);
    
    console.log(`Created new employee: ${employeeId}`);
    return c.json({ success: true, data: newEmployee }, 201);
  } catch (error) {
    console.log('Error creating employee:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Update employee
app.put('/make-server-0c976705/employees/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const body = await c.req.json();
    
    const existingEmployee = await kv.get(`employee:${id}`);
    if (!existingEmployee) {
      return c.json({ success: false, error: 'Employee not found' }, 404);
    }
    
    const updatedEmployee = {
      ...existingEmployee,
      ...body,
      updatedAt: new Date().toISOString(),
    };
    
    await kv.set(`employee:${id}`, updatedEmployee);
    
    console.log(`Updated employee: ${id}`);
    return c.json({ success: true, data: updatedEmployee });
  } catch (error) {
    console.log('Error updating employee:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Delete employee
app.delete('/make-server-0c976705/employees/:id', async (c) => {
  try {
    const id = c.req.param('id');
    await kv.del(`employee:${id}`);
    
    console.log(`Deleted employee: ${id}`);
    return c.json({ success: true });
  } catch (error) {
    console.log('Error deleting employee:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Start server
Deno.serve(app.fetch);
