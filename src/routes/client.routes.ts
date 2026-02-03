import {Router} from 'express';
import {getClientsId} from '../controllers/client.controller';

const router = Router();

router.get('/clients/:clientId', getClientsId);

export default router;