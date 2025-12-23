import express, { Request, Response } from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import product_routes from './handlers/products';
import user_routes from './handlers/users';
import order_routes from './handlers/orders';

const app: express.Application = express();
const address: string = '0.0.0.0:3000';

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.get('/', function (req: Request, res: Response) {
  res.send('Storefront Backend API');
});

product_routes(app);
user_routes(app);
order_routes(app);

app.listen(3000, function () {
  console.log(`starting app on: ${address}`);
});

export default app;
