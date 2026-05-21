import app from '@/infra/http';
import { env } from './config';

app.listen(env.PORT, () => {
  console.log(`API server running on port ${env.PORT}`);
});
