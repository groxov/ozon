import express from 'express';
import * as requestsController from '../controllers/requestsController';
import * as clientsController from '../controllers/clientsController';
import * as employeesController from '../controllers/employeesController';
import * as financeController from '../controllers/financeController';
import * as authController from '../controllers/authController';
import * as statsController from '../controllers/statsController';
import { validateRequest } from '../utils/validation';

const router = express.Router();

// Auth routes
router.post('/auth/login', authController.login);
router.post('/auth/register', authController.register);

// Requests routes
router.get('/requests', requestsController.getRequests);
router.get('/requests/:id', requestsController.getRequestById);
router.post('/requests', validateRequest, requestsController.createRequest);
router.put('/requests/:id', requestsController.updateRequest);
router.delete('/requests/:id', requestsController.deleteRequest);

// Clients routes
router.get('/clients', clientsController.getClients);
router.get('/clients/:id', clientsController.getClientById);
router.post('/clients', clientsController.createClient);
router.put('/clients/:id', clientsController.updateClient);
router.delete('/clients/:id', clientsController.deleteClient);

// Employees routes
router.get('/employees', employeesController.getEmployees);
router.get('/employees/:id', employeesController.getEmployeeById);
router.post('/employees', employeesController.createEmployee);
router.put('/employees/:id', employeesController.updateEmployee);
router.delete('/employees/:id', employeesController.deleteEmployee);

// Finance routes
router.get('/finance/transactions', financeController.getTransactions);
router.get('/finance/stats', financeController.getFinanceStats);
router.post('/finance/transactions', financeController.createTransaction);
router.delete('/finance/transactions/:id', financeController.deleteTransaction);

// Stats routes
router.get('/stats/dashboard', statsController.getDashboardStats);
router.get('/stats/requests', statsController.getRequestStats);

export default router;

