const express = require("express");
const client = require("prom-client");

const app = express();
const PORT = 3000;

// Registry which registers the metrics
const register = new client.Registry();

// default label which is added to all metrics
client.collectDefaultMetrics({
    app: 'node_app',
    prefix: 'node_',
    timeout: 10000,
    gcDurationBuckets: [0.001, 0.01, 0.1, 1, 2, 5],
    register
});

app.get("/hello", (req, res) => {
    res.send("Hello");
});

// Metrics endpoint
app.get('/metrics', async (req, res) => {
    res.setHeader('Content-Type', register.contentType);
    res.send(await register.metrics());
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
