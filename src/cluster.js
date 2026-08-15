import cluster from "cluster";
import os from "os";

const totalCPU = os.cpus().length;

if(cluster.isPrimary) {

    console.log(`Master process berjalan`, {
        pid: process.pid,
        totalCPU
    });

    // Buat satu worker untuk setiap core CPU
    for (let i = 0; i < totalCPU; i++) {
        cluster.fork();
    }

    // Kalau ada worker yang mati, buat worker baru untuk menggantikannya
    cluster.on('exit', (worker, code, signal) => {
        console.log(`Worker ${worker.process.pid} mati`, {code, signal});
        console.log(`Membuat worker baru sebagai pengganti...`);
        cluster.fork();
    });
} else {
    const { default: createServer } = await import("./server/index.js");

    const app = createServer();

    const port = process.env.PORT || 3000;
    const host = process.env.HOST || "localhost";


    const server = app.listen(port, host, () => {
        console.log(`Server running at worker: ${process.pid} http://${host}:${port}`);
    });
}