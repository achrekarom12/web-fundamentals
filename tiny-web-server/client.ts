import net from 'node:net';

const client = net.createConnection({
  host: 'localhost',
  port: 3000,
});

client.on('connect', () => {
  console.log('Connected to server');

  client.write('Hello server');
});

client.on('data', (data: Buffer) => {
  console.log('Server says:', data.toString());
});

client.on('end', () => {
  console.log('Disconnected from server');
});

client.on('error', (err: Error) => {
  console.error('Client error:', err);
});