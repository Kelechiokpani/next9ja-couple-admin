import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';
import { NEXT_PUBLIC_API_URI } from '../../components/helpers/env';
import cookie from 'cookie';


export default async function handler(req: NextApiRequest, res: NextApiResponse, ) {

    try {
        const url = req.query.url as string;
        if (!url) {
            return res.status(400).json({ message: 'URL is required' });
        }
        // Extract cookies and headers from the incoming request
        const cookies = req.headers.cookie;
        // Parse the cookies from the request headers
        const headers = {
            ...req.headers,
            Cookie: cookies,
            credentials: "include",
        };

        const response = await axios.get(`${NEXT_PUBLIC_API_URI}/api/v1/upload/?key=${url}`, {
            responseType: 'stream',
            headers: headers,
        });

        res.setHeader('Content-Type', response.headers['content-type']);
        res.setHeader('Content-Disposition', `attachment; filename="${url.split('/').pop()}"`);
        response.data.pipe(res);
    } catch (error) {
        console.error(error, "error....");
        res.status(500).json({ message: 'Failed to fetch file' });
    }
}
