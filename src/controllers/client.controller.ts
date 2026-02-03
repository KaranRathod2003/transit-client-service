import {Request, Response,} from 'express';
import {clients} from '../data/clients';

export const getClientsId = (req: Request, res: Response) =>{
    const {clientId} = req.params;

    const client = clients.find(
        (c)=>c.clientId === clientId && c.status === 'ACTIVE'
    );
    if(!client){
        return res.status(404).json({
            error:"CLIENT_NOT FOUND",
            message :"Client not found or inactive."
        })
    }
    return res.json(client);
}