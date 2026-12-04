import { defineConfig } from '@playwright/test';
// Fast by default: spec files run in parallel and WebGL uses the real GPU (Direct3D 11).
// One retry in fast mode: GPU contention can delay the 3D idle state; retried tests are reported as flaky.
// PW_SWIFTSHADER=1 restores the software renderer and one worker (the setup used for the recorded §13 measures).
const soft = process.env.PW_SWIFTSHADER === '1';
export default defineConfig({
  testDir:'./tests',testMatch:'*.spec.js',workers:soft?1:Number(process.env.PW_WORKERS||4),retries:soft?0:1,timeout:60000,expect:{timeout:20000},
  use:{baseURL:'http://127.0.0.1:5173',channel:'msedge',headless:true,viewport:{width:1440,height:1000},
    launchOptions:{args:soft?['--use-angle=swiftshader','--enable-unsafe-swiftshader']:['--use-angle=d3d11','--ignore-gpu-blocklist','--enable-gpu-rasterization']},screenshot:'only-on-failure'},
  reporter:[['list'],['json',{outputFile:'../artifacts/atelier-3d/playwright-results.json'}]],
  outputDir:'../artifacts/atelier-3d/test-output',
  webServer:{command:'npm run dev',url:'http://127.0.0.1:5173',reuseExistingServer:true},
});
