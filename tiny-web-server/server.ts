import net from 'node:net';

const server = net.createServer((socket: net.Socket) => {
  console.log('Client connected');

  socket.write('Hello from server\n');

  socket.on('data', (data: Buffer) => {
    console.log('Received:', data.toString());

    socket.write(`Echo: ${data}`);
  });

  socket.on('end', () => {
    console.log('Client disconnected');
  });

  socket.on('error', (err: Error) => {
    console.error('Socket error:', err);
  });
});

server.listen(3000, () => {
  console.log('TCP server running on port 3000');
});