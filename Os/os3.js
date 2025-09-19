// System resources
const os = require("os");

// os.cpus()
// Returns an array of objects containing information about each logical CPU core.

const cpus = os.cpus();
// console.log(cpus);

// console.log(`Number of CPU Cores: ${cpus.length}`);

// Display information about each CPU core
// cpus.forEach((cpu, index) => {
//   console.log(`\nCPU Core ${index + 1}:`);
//   console.log(`- Model: ${cpu.model}`);
//   console.log(`- Speed: ${cpu.speed} MHz`);
//   console.log('- Times (ms):', 
//     {     
//     user: cpu.times.user,
//     nice: cpu.times.nice,
//     sys: cpu.times.sys,
//     idle: cpu.times.idle,
//     irq: cpu.times.irq
//   });
// });

// Calculate total CPU usage (example, requires two measurements)
function calculateCpuUsage(prevCpus) {
  const currentCpus = os.cpus();
  const usage = [];

  for (let i = 0; i < currentCpus.length; i++) {
    const current = currentCpus[i];
    const prev = prevCpus ? prevCpus[i] : { times: { user: 0, nice: 0, sys: 0, idle: 0, irq: 0 } };

    const prevIdle = prev.times.idle;
    const idle = current.times.idle - prevIdle;

    let total = 0;
    for (const type in current.times) {
      total += current.times[type] - (prev.times[type] || 0);
    }

    const usagePercent = ((1 - idle / total) * 100).toFixed(1);
    usage.push(parseFloat(usagePercent));
  }

  return {
    perCore: usage,
    average: (usage.reduce((a, b) => a + b, 0) / usage.length).toFixed(1),
    cpus: currentCpus
  };
}

// Example usage of CPU usage calculation
// console.log('CPU Usage (requires two measurements):');
const firstMeasure = os.cpus();

// Simulate some CPU work
// for (let i = 0; i < 1000000000; i++) {}
// const usage = calculateCpuUsage(firstMeasure);
// console.log(`Average CPU Usage: ${usage.average}%`);


// os.totalmem() and os.freemem()
// Return the total and free system memory in bytes, respectively.

// Get the memory information 
// Get memory information
// const totalMem = os.totalmem();
// const freeMem = os.freemem();
// const usedMem = totalMem - freeMem;

// console.log(totalMem);
// console.log(freeMem);
// console.log(usedMem);

// os.loadavg()
// Returns an array containing the 1, 5, and 15 minute load averages.

const loadAverages = os.loadavg();
console.log('System Load Averages (1, 5, 15 min):', loadAverages);

// On Linux/Unix, load average represents the average system load over the last 1, 5, and 15 minutes
// The values represent the number of processes in the system run queue
const [oneMin, fiveMin, fifteenMin] = loadAverages;
console.log(oneMin,fiveMin,fifteenMin);



